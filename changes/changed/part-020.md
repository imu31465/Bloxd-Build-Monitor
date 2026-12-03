# Changed — Bundle Modifications Report (Part 020 / 090)

- **Updated at**: `2026-12-04T01:06 JST`
- **Part**: `20 / 90` (**297** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 019](part-019.md) · [Part 021 →](part-021.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/283.js` (rnibpp.06cc369f → gn1nl.b9ab5dee · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/283.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L4-L7` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/283.js#L4-L8) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/283.js#L4-L7)

```diff
-   39828: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => lU,
-       i: () => eU
+   42590: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       reportShaderPackCouldntRun: () => oU,
+       reportShaderPackFailedInGame: () => WU,
+       reportShaderPackSession: () => KU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9-L26` → after: `L10-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L10-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/283.js#L10-L21) · [Before (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/283.js#L9-L26)

```diff
-     var qU = yU(3489),
-       RU = yU(1793),
-       DU = yU(68),
-       VU = yU(7938),
-       kU = yU(3366),
-       MU = yU(1560),
-       ZU = yU(2335),
-       nU = yU(2306),
-       TU = yU(1799),
-       hU = yU(1440),
-       PU = yU(39831),
-       pU = yU(1350),
-       mU = yU.n(pU),
-       CU = yU(1653),
-       wU = yU(1721),
-       KU = yU(1532),
- ... (2 more removed lines; see GitHub link above)
+     var tU = FU(177),
+       aU = FU(209),
+       gU = FU(1841),
+       pU = FU(2204),
+       nU = FU(1849),
+       NU = FU(39794),
+       dU = FU(763),
+       AU = FU(4578);
+ 
+     function oU(UU) {
+       (0, pU.reportClientError)("matchmake_failed", UU, tU.i[tU.i.SHADER_PACK])
+     }
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L29-L138` → after: `L24-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L24-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/283.js#L24-L44) · [Before (L29-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/283.js#L29-L138)

```diff
-       const {
-         t: UU
-       } = (0, hU.J)(), [oU, yU] = (0, DU.useState)(!1), [pU, lU] = (0, DU.useState)(null), [rU, aU] = (0, DU.useState)(1), [OU, JU] = (0, DU.useState)(!1), [GU, YU] = (0, DU.useState)(!1), QU = (0, DU.useRef)(0), AU = (0, DU.useRef)(!1), HU = (0, DU.useRef)(!1), bU = (0, DU.useRe … [truncated]
- 
-       function NU() {
-         const UU = null !== pU && void 0 !== pU ? pU : "Rested Speed";
-         ZU.gameBridge.send("wakeUp", GU ? UU : null), xU.current = null, yU(!1), lU(null), aU(1), JU(!1), YU(!1)
-       }
- 
-       function zU() {
-         return !OU && (NU(), !0)
-       }
-       return (0, RU.i)("PlayerPhysicsTypeUpdate", (UU => {
-         UU !== xU.current && (xU.current = UU, UU === VU.n.SLEEPING ? (HU.current || (QU.current = ZU.gameBridge.lookup("cameraZoom", null), HU.current = !0), AU.current = !0, ZU.gameBridge.send("setCameraZoom", 3), yU(!0), aU(function() {
-           for (const UU of ZU.gameBridge.lookup("blocksStandingOn", null)) {
-             if (PU.c.leafBeds.includes(UU)) return console.log(`Found leaf bed: ${UU}`), 1;
- ... (94 more removed lines; see GitHub link above)
+       oU("shaderPack:failedToCompile"), AU.shaderPackPage.loadActive().then((async UU => {
+         if (null !== UU && void 0 !== UU && UU.presetCopy) {
+           const {
+             turnOffFailedPreset: uU
+           } = await FU.e(157).then((() => FU(8318)));
+           await uU(UU.presetCopy)
+         }
+       })).catch((UU => {
+         console.error("Failed to turn off the shader pack preset", UU)
+       }))
+     }
+     async function KU(UU, uU) {
+       var FU;
+       const tU = null === (FU = await AU.shaderPackPage.preload()) || void 0 === FU ? void 0 : FU.listing,
+         pU = (0, NU.c)();
+       tU && null !== pU && await nU.e.reportShaderPackSession(UU, {
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L161` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/283.js#L48) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/283.js#L161)

```diff
-   43943: (UU, oU, yU) => {
+   39794: (UU, uU, FU) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L163` → after: `L50-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L50-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/283.js#L50-L53) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/283.js#L163)

```diff
-       b: () => iU
+       c: () => WU,
+       g: () => AU,
+       k: () => KU,
+       o: () => oU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L165-L197` → after: `L55-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L55-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/283.js#L55-L69) · [Before (L165-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/283.js#L165-L197)

```diff
-     var qU = yU(21),
-       RU = yU(28),
-       DU = yU(5533),
-       VU = yU(390),
-       kU = yU(1980),
-       MU = yU(9915),
-       ZU = yU(5557),
-       nU = yU(10459),
-       TU = yU(9940),
-       hU = yU(9923),
-       PU = yU(9949),
-       pU = yU(1744),
-       mU = yU(2037),
-       CU = yU(9958),
-       wU = yU(10419),
-       KU = yU(10562),
- ... (17 more removed lines; see GitHub link above)
+     var tU = FU(384),
+       aU = FU(761),
+       gU = FU(768),
+       pU = FU(34);
+     const nU = {
+         idStorageKey: "playSessionId",
+         lastActivityStorageKey: "playSessionLastActivityMs",
+         expiryMs: 3e5
+       },
+       NU = "playSessionGameNameWithVariation",
+       dU = "wasMatchmakePlayer";
+ 
+     function AU() {
+       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.i;
+       (0, gU.g)(UU, nU)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L199-L219` → after: `L71-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L71-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/283.js#L71-L73) · [Before (L199-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/283.js#L199-L219)

```diff
-     class GU {
-       constructor(UU, oU) {
-         this.press = UU, this.release = oU, this.downAtMs = null, this.token = null, this.latched = !1
-       }
-       update(UU, oU, yU, qU) {
-         if (UU && null === this.downAtMs) return this.downAtMs = yU, this.latched = qU, void(this.token = this.press(qU));
-         null !== this.downAtMs && (this.latched ? UU && this.end() : !oU && yU - this.downAtMs >= 40 && this.end())
-       }
-       isLatched() {
-         return null !== this.downAtMs && this.latched
-       }
-       unlatch() {
-         this.latched = !1
-       }
-       cancel() {
-         null !== this.downAtMs && this.end()
- ... (5 more removed lines; see GitHub link above)
+ 
+     function oU() {
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.i).setItem(dU, !0)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L221-L319` → after: `L75-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L75-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/283.js#L75-L78) · [Before (L221-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/283.js#L221-L319)

```diff
-     const YU = {
-         kind: "specialAction",
-         action: "SpecialAction2"
-       },
-       QU = UU => {
-         let oU = null;
-         const yU = new OU.b,
-           qU = () => {
-             oU && (((UU, oU, yU) => {
-               switch (yU.kind) {
-                 case "reload":
-                   return void oU.specialActionUp("SpecialAction1");
-                 case "specialAction":
-                   return void oU.specialActionUp(yU.action);
-                 case "customButton":
-                   return void lU.gameBridge.send("pressCustomButton", {
- ... (83 more removed lines; see GitHub link above)
+ 
+     function WU() {
+       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.i;
+       return (0, gU.d)(UU, nU)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L321-L575` → after: `L80-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L80-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/283.js#L80-L101) · [Before (L321-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/283.js#L321-L575)

```diff
-     var dU = yU(10423),
-       uU = yU(10475);
-     const XU = () => dU.e[(0, hU.k)().tapHoldTime].wheelMs,
-       EU = () => ((0, nU.e)(), (0, uU.e)("controllerMenuKey")),
-       WU = (UU, oU, yU) => new GU((yU => {
-         const qU = UU.bodies();
-         return {
-           bodies: qU,
-           press: oU(qU, yU)
-         }
-       }), (UU => {
-         let {
-           bodies: oU,
-           press: qU
-         } = UU;
-         yU(oU, qU)
- ... (239 more removed lines; see GitHub link above)
+ 
+     function KU(UU) {
+       let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pU.i;
+       const FU = (0, gU.d)(uU, nU),
+         AU = function(UU) {
+           const uU = UU.getItem(NU);
+           return "string" !== typeof uU ? null : uU
+         }(uU),
+         oU = function() {
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.i).getItem(dU)
+         }(uU);
+       let WU;
+       return WU = null !== FU && null !== AU && (0, gU.f)(uU, nU) && function(UU, uU, FU) {
+           const aU = (0, tU.Yb)(UU),
+             gU = (0, tU.Yb)(uU),
+             pU = (0, tU.Ub)(UU),
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/284.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/284.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/284.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/284.js#L4)

```diff
-   43197: (UU, oU, yU) => {
+   44846: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/284.js#L6) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/284.js#L6-L10)

```diff
-       getBlockFaces: () => hU,
-       getIngameIconUrl: () => mU,
-       getItemIconUrl: () => pU,
-       getItemTextureUrl: () => PU,
-       getParticleTextureUrl: () => CU
+       LobbyManageView: () => Cu
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L12-L18` → after: `L8-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L8-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/284.js#L8-L62) · [Before (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/284.js#L12-L18)

```diff
-     var qU = yU(5835),
-       RU = yU(39906),
-       DU = yU(11117),
-       VU = yU(5004);
-     const kU = new Set,
-       MU = new Set;
-     let ZU = null;
+     var tU = FU(55),
+       aU = FU(1833),
+       gU = FU(40311),
+       pU = FU(3905),
+       nU = FU(3913),
+       NU = FU(3888),
+       dU = FU(39904);
+ 
+     function AU() {
+       const [UU, uU] = (0, tU.useState)(new Map);
+       return {
+         get: uU => UU.get(uU),
+         hold: (0, tU.useCallback)(((UU, FU, tU) => {
+           uU((uU => new Map(uU).set(UU, FU))), tU.then((() => {
+             uU((uU => {
+               const FU = new Map(uU);
+ ... (39 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L21-L23` → after: `L65-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L65-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/284.js#L65-L75) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/284.js#L21-L23)

```diff
-       kU.has(UU) || (kU.add(UU), MU.add(UU), ZU ??= setTimeout((() => {
-         console.warn(`Docs gallery: no default texture for ${MU.size} names`, [...MU]), MU.clear(), ZU = null
-       }), 1e3))
+       let {
+         status: uU
+       } = UU;
+       return (0, SU.jsx)("span", {
+         className: WU()("LobbyManageStatus", {
+           LobbyManageStatusRefused: !uU.ok
+         }),
+         children: (0, SU.jsx)(zU.c, {
+           text: uU.text
+         })
+       })
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L26-L31` → after: `L78-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L78-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/284.js#L78-L524) · [Before (L26-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/284.js#L26-L31)

```diff
-     function TU(UU, oU) {
-       try {
-         return (0, DU.getDefaultTexture)(UU, oU).url
-       } catch {
-         return nU(UU), null
-       }
+     function jU(UU) {
+       let {
+         names: uU,
+         cap: FU,
+         filterFrom: aU,
+         moreLabel: gU,
+         reveal: pU = null,
+         renderRow: nU
+       } = UU;
+       const {
+         t: NU
+       } = (0, KU.C)(), [dU, AU] = (0, tU.useState)(!1), [oU, WU] = (0, tU.useState)(""), LU = dU || null !== pU && uU.indexOf(pU) >= FU, bU = (LU || uU.length <= FU) && null !== aU && uU.length > aU, qU = oU.trim().toLowerCase();
+       let CU = LU ? uU : uU.slice(0, FU);
+       return bU && "" !== qU && (CU = CU.filter((UU => UU.toLowerCase().includes(qU)))), (0, SU.jsxs)(SU.Fragment, {
+         children: [bU && (0, SU.jsx)(JU.c, {
+           className: "LobbyManageFilter",
+ ... (431 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L36-L49` → after: `L529-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L529-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/284.js#L529-L769) · [Before (L36-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/284.js#L36-L49)

```diff
-       const DU = RU.p[UU];
-       if (!DU || DU.itemTexture || !DU.textureInfo) return null;
-       const {
-         textureInfo: kU,
-         texturePerSide: MU
-       } = DU, ZU = UU => {
-         return "string" === typeof(oU = MU && Array.isArray(kU) ? kU[MU[UU]] : kU) ? TU(oU, VU.m.BLOCK) : oU && "object" === typeof oU && "animTextures" in oU ? TU((0, qU.j)(oU), VU.m.BLOCK) : null;
-         var oU
-       }, nU = ZU(2);
-       return nU ? {
-         top: nU,
-         left: null !== (oU = ZU(4)) && void 0 !== oU ? oU : nU,
-         right: null !== (yU = ZU(0)) && void 0 !== yU ? yU : nU
-       } : null
+       let {
+         state: aU,
+         lobbyName: gU,
+         listed: pU,
+         isListed: nU,
+         rC: NU,
+         vy: dU,
+         statusOf: AU
+       } = UU;
+       const {
+         t: oU,
+         selectedLanguage: WU
+       } = (0, KU.C)(), xU = (0, XU.k)(), LU = (0, CU.h)("players"), bU = null === LU.localId ? null : null !== (uU = null === (FU = LU.byId[LU.localId]) || void 0 === FU ? void 0 : FU.name) && void 0 !== uU ? uU : null, qU = (0, tU.useMemo)((() => (0, OU.f)(xU.friends, gU, aU.her … [truncated]
+         let {
+           refused: uU,
+           listed: FU,
+ ... (225 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L54-L55` → after: `L774-L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L774-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/284.js#L774-L910) · [Before (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/284.js#L54-L55)

```diff
-       const yU = RU.p[UU];
-       return TU(null !== (oU = null === yU || void 0 === yU ? void 0 : yU.itemTexture) && void 0 !== oU ? oU : "string" === typeof(null === yU || void 0 === yU ? void 0 : yU.textureInfo) ? yU.textureInfo : UU, VU.m.ITEM)
+       let {
+         manage: FU,
+         lobbyName: gU,
+         worldCode: pU
+       } = UU;
+       const {
+         t: nU
+       } = (0, KU.C)(), {
+         settings: NU,
+         loading: dU,
+         change: AU,
+         retry: oU,
+         refresh: WU
+       } = (0, RU.l)(gU), xU = (0, XU.k)(), {
+         state: bU
+       } = FU, qU = (0, tU.useRef)(NU);
+ ... (121 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L59-L60` → after: `L914-L1335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L914-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/284.js#L914-L1335) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/284.js#L59-L60)

```diff
-       var oU, yU;
-       return RU.p[UU] ? null !== (oU = null === (yU = hU(UU)) || void 0 === yU ? void 0 : yU.top) && void 0 !== oU ? oU : PU(UU) : null
+       var uU;
+       let {
+         manage: FU,
+         lobbyName: tU
+       } = UU;
+       const {
+         t: gU
+       } = (0, KU.C)(), {
+         state: pU
+       } = FU, nU = AU(), NU = null !== (uU = pU.whitelist) && void 0 !== uU ? uU : [];
+       return (0, SU.jsxs)("div", {
+         className: "LobbyManagePage",
+         children: [(0, SU.jsxs)("div", {
+           className: "LobbyManageBox",
+           children: [(0, SU.jsx)(eU.c, {
+             label: gU("worldSocial:whoCanJoin")
+ ... (406 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L64` → after: `L1339-L1491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R1339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L1339-L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/284.js#L1339-L1491) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/284.js#L64)

```diff
-       return TU(UU, VU.m.ICON)
+       var uU;
+       const {
+         t: FU
+       } = (0, KU.C)(), {
+         pages: gU,
+         landing: pU
+       } = UU, NU = (0, tU.useRef)(null), dU = (0, tU.useRef)(null), AU = (0, tU.useRef)(null), oU = (0, tU.useRef)(new Map), [xU, LU] = (0, tU.useState)(null), CU = (0, tU.useRef)(xU), vU = (0, tU.useRef)(0), [iU, sU] = (0, tU.useState)(gU[0]), GU = null !== xU && void 0 !== xU ? … [truncated]
+         const uU = ou(Au(UU.manage.state.rules, (UU => UU.value)));
+         return Math.max(1, Math.ceil(uU.length / xu))
+       })), yU = hU.flatMap((UU => "rules" === UU ? Array(EU).fill(UU) : [UU])), cU = function(UU, uU) {
+         const [FU, aU] = (0, tU.useState)(UU), gU = FU >= uU;
+         return gU && FU !== 1 / 0 && aU(1 / 0), (0, tU.useLayoutEffect)((() => {
+           if (gU) return;
+           let UU = !0;
+           return (0, qU.d)().then((() => {
+             UU && aU((UU => UU + 1))
+ ... (137 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L68-L71` → after: `L1495-L1497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R1495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L1495-L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/284.js#L1495-L1497) · [Before (L68-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/284.js#L68-L71)

```diff
-       try {
-         return yU(5160)(`./${UU}.png`)
-       } catch {
-         return nU(UU), null
+       return void 0 === (null === UU || void 0 === UU ? void 0 : UU.page) ? null : {
+         page: UU.page,
+         seq: UU.seq
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L75` → after: `L1558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R1558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/284.js#L1558) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/284.js#L75)

```diff
-   39933: (UU, oU, yU) => {
+   39904: (UU, uU, FU) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L77` → after: `L1560-L1561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R1560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L1560-L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/284.js#L1560-L1561) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/284.js#L77)

```diff
-       b: () => qU
+       e: () => AU,
+       i: () => NU
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L80-L178` → after: `L1714-L1780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R1714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L1714-L1780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/284.js#L1714-L1780) · [Before (L80-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/284.js#L80-L178)

```diff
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
-         name: "Starcutter",
- ... (83 more removed lines; see GitHub link above)
+       gamemode: !1,
+       roles: [],
+       fixedRole: null,
+       kick: !1,
+       ban: !1,
+       unban: !1
+     };
+ 
+     function dU(UU) {
+       const uU = UU.can.roles.filter((uU => "none" !== uU || "none" !== UU.role));
+       return uU.some((uU => uU !== UU.role)) ? uU : []
+     }
+ 
+     function AU(UU, uU) {
+       if ("banned" === UU.section) return {
+         ...NU,
+ ... (51 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L181-L195` → after: `L1840-L2046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R1840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L1840-L2046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/284.js#L1840-L2046) · [Before (L181-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/284.js#L181-L195)

```diff
-       "skyblock:forged:diamond-moonstone-gold": {
-         name: "Jeweller's Pride",
-         lore: "Too pretty to fight with. Fight with it anyway.",
-         damageMultiplier: 1.24,
-         cooldownMultiplier: .91,
-         ability: "gildedEdge"
-       },
-       "skyblock:forged:gold-gold-gold": {
-         name: "King's Ransom",
-         lore: "Worth more than the treasure it guards.",
-         damageMultiplier: 1.18,
-         cooldownMultiplier: .91,
-         ability: "gildedEdge",
-         traits: {
-           coins: 2.5
+       AU = ["unlisted", "public", "whitelist", "private"];
+ 
+     function oU(UU) {
+       let {
+         visibility: uU,
+         onPick: FU
+       } = UU;
+       const {
+         t: aU
+       } = (0, pU.C)(), oU = (0, tU.useRef)([]);
+       return (0, NU.jsx)("div", {
+         className: "WorldSocialTiles",
+         role: "group",
+         "aria-label": aU("worldSocial:whoCanJoin"),
+         children: AU.map(((UU, tU) => {
+           const pU = UU === uU;
+ ... (191 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L197-L206` → after: `L2048-L2211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R2048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L2048-L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/284.js#L2048-L2211) · [Before (L197-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/284.js#L197-L206)

```diff
-       },
-       "skyblock:forged:gold-moonstone-gold": {
-         name: "Midas Moon",
-         lore: "Mobs it fells seem to rattle with coins.",
-         damageMultiplier: 1.18,
-         cooldownMultiplier: .92,
-         ability: "gildedEdge",
-         traits: {
-           coins: 2,
-           bossBane: .6
+       }
+     }
+ 
+     function WU(UU) {
+       let {
+         player: uU,
+         isFriend: FU = !1,
+         status: tU,
+         showLocation: NU = void 0 === tU,
+         Bo: oU,
+         onSendFriendRequest: WU,
+         actions: KU,
+         zIndex: xU
+       } = UU;
+       const {
+         t: LU
+ ... (148 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/285.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/285.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L4` → after: `L4-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L4-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/285.js#L4-L549) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/285.js#L4)

```diff
-   39979: (UU, oU, yU) => {
+   40232: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => iU,
+       e: () => vU
+     });
+     var tU = FU(3563),
+       aU = FU(1789),
+       gU = FU(55),
+       pU = FU(8141),
+       nU = FU(3438),
+       NU = FU(1565),
+       dU = FU(2400),
+       AU = FU(2363),
+       oU = FU(1796),
+       WU = FU(1424),
+       KU = FU(40237),
+ ... (530 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L8` → after: `L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/285.js#L663) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/285.js#L8)

```diff
-       h: () => RU
+       e: () => tU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L10-L211` → after: `L665-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L665-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/285.js#L665-L703) · [Before (L10-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/285.js#L10-L211)

```diff
-     const qU = 1 / 2.2,
-       RU = 2.2;
-     Math.sqrt(5);
-     let DU = .001
-   },
-   40012: (UU, oU, yU) => {
-     function qU(UU) {
-       return parseInt(UU.toString().replace(/\W/g, ""))
-     }
- 
-     function RU(UU, oU) {
-       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
-       return Math.abs(UU - oU) <= yU
-     }
- 
-     function DU(UU, oU, yU) {
- ... (186 more removed lines; see GitHub link above)
+     const tU = UU => {
+       let {
+         mode: uU,
+         sneakHeld: FU,
+         sneakPressed: tU,
+         sneakTogglePressed: aU,
+         descending: gU,
+         canCrouch: pU,
+         toggled: nU
+       } = UU;
+       return pU ? gU ? {
+         crouchHeld: FU,
+         toggled: !1
+       } : "hold" === uU ? {
+         crouchHeld: FU,
+         toggled: aU ? !nU : nU
+ ... (23 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L215` → after: `L707-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L707-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/285.js#L707-L710) · [Before (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/285.js#L215)

```diff
-   40021: (UU, oU, yU) => {
+   44341: (UU, uU, FU) => {
+     FU(10843)
+   },
+   44344: (UU, uU, FU) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L217-L218` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/285.js#L712) · [Before (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/285.js#L217-L218)

```diff
-       b: () => DU,
-       e: () => RU
+       b: () => CU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L220-L228` → after: `L714-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L714-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/285.js#L714-L801) · [Before (L220-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/285.js#L220-L228)

```diff
-     const qU = {};
- 
-     function RU(UU, oU) {
-       qU[UU] = oU
-     }
- 
-     function DU(UU) {
-       return qU[UU]
-     }
+     var tU = FU(25),
+       aU = FU(10797),
+       gU = FU(10804),
+       pU = FU(10132),
+       nU = FU(10167),
+       NU = FU(10145),
+       dU = FU(44350),
+       AU = FU(44354),
+       oU = FU(10181),
+       WU = FU(10120),
+       KU = FU(10706),
+       xU = FU(10809);
+     const LU = [{
+         isOpen: aU.h,
+         openButton: () => (0, pU.k)("emoteWheel"),
+         aim: UU => {
+ ... (72 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/286.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/286.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/286.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/286.js#L3)

```diff
- export const ids = [286, 293];
+ export const ids = [286];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L5-L25` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/286.js#L4-L10) · [Before (L5-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/286.js#L5-L25)

```diff
-   41221: UU => {
-     UU.exports = function(UU) {
-       return null != UU && null != UU.constructor && "function" === typeof UU.constructor.isBuffer && UU.constructor.isBuffer(UU)
-     }
-   },
-   41204: (UU, oU, yU) => {
-     var qU = yU(41211),
-       RU = yU(41217),
-       DU = yU(41221);
-     yU.g.__TYPEDARRAY_POOL || (yU.g.__TYPEDARRAY_POOL = {
-       UINT8: RU([32, 0]),
-       UINT16: RU([32, 0]),
-       UINT32: RU([32, 0]),
-       INT8: RU([32, 0]),
-       INT16: RU([32, 0]),
-       INT32: RU([32, 0]),
- ... (5 more removed lines; see GitHub link above)
+   43584: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       getBlockFaces: () => WU,
+       getIngameIconUrl: () => LU,
+       getItemIconUrl: () => xU,
+       getItemTextureUrl: () => KU,
+       getParticleTextureUrl: () => eU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L27-L31` → after: `L12-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/286.js#L12-L18) · [Before (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/286.js#L27-L31)

```diff
-     var VU = "undefined" !== typeof Uint8ClampedArray,
-       kU = yU.g.__TYPEDARRAY_POOL;
-     kU.UINT8C || (kU.UINT8C = RU([32, 0])), kU.BUFFER || (kU.BUFFER = RU([32, 0]));
-     var MU = kU.DATA,
-       ZU = kU.BUFFER;
+     var tU = FU(5978),
+       aU = FU(40334),
+       gU = FU(11308),
+       pU = FU(5147);
+     const nU = new Set,
+       NU = new Set;
+     let dU = null;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L34-L38` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/286.js#L21-L23) · [Before (L34-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/286.js#L34-L38)

```diff
-       if (UU) {
-         var oU = UU.length || UU.byteLength,
-           yU = qU.log2(oU);
-         MU[yU].push(UU)
-       }
+       nU.has(UU) || (nU.add(UU), NU.add(UU), dU ??= setTimeout((() => {
+         console.warn(`Docs gallery: no default texture for ${NU.size} names`, [...NU]), NU.clear(), dU = null
+       }), 1e3))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L41-L73` → after: `L26-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L26-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/286.js#L26-L31) · [Before (L41-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/286.js#L41-L73)

```diff
-     function TU(UU) {
-       UU = qU.nextPow2(UU);
-       var oU = qU.log2(UU),
-         yU = MU[oU];
-       return yU.length > 0 ? yU.pop() : new ArrayBuffer(UU)
-     }
- 
-     function hU(UU) {
-       return new Uint8Array(TU(UU), 0, UU)
-     }
- 
-     function PU(UU) {
-       return new Uint16Array(TU(2 * UU), 0, UU)
-     }
- 
-     function pU(UU) {
- ... (17 more removed lines; see GitHub link above)
+     function oU(UU, uU) {
+       try {
+         return (0, gU.getDefaultTexture)(UU, uU).url
+       } catch {
+         return AU(UU), null
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L77` → after: `L35-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L35-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/286.js#L35-L49) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/286.js#L77)

```diff
-       return new Float64Array(TU(8 * UU), 0, UU)
+       var uU, FU;
+       const gU = aU.o[UU];
+       if (!gU || gU.itemTexture || !gU.textureInfo) return null;
+       const {
+         textureInfo: nU,
+         texturePerSide: NU
+       } = gU, dU = UU => {
+         return "string" === typeof(uU = NU && Array.isArray(nU) ? nU[NU[UU]] : nU) ? oU(uU, pU.j.BLOCK) : uU && "object" === typeof uU && "animTextures" in uU ? oU((0, tU.h)(uU), pU.j.BLOCK) : null;
+         var uU
+       }, AU = dU(2);
+       return AU ? {
+         top: AU,
+         left: null !== (uU = dU(4)) && void 0 !== uU ? uU : AU,
+         right: null !== (FU = dU(0)) && void 0 !== FU ? FU : AU
+       } : null
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L81` → after: `L53-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L53-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/286.js#L53-L55) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/286.js#L81)

```diff
-       return VU ? new Uint8ClampedArray(TU(UU), 0, UU) : hU(UU)
+       var uU;
+       const FU = aU.o[UU];
+       return oU(null !== (uU = null === FU || void 0 === FU ? void 0 : FU.itemTexture) && void 0 !== uU ? uU : "string" === typeof(null === FU || void 0 === FU ? void 0 : FU.textureInfo) ? FU.textureInfo : UU, pU.j.ITEM)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L153-L186` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/286.js#L60) · [Before (L153-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/286.js#L153-L186)

```diff
-       return oU = (UU > 65535) << 4, oU |= yU = ((UU >>>= oU) > 255) << 3, oU |= yU = ((UU >>>= yU) > 15) << 2, (oU |= yU = ((UU >>>= yU) > 3) << 1) | (UU >>>= yU) >> 1
-     }, oU.log10 = function(UU) {
-       return UU >= 1e9 ? 9 : UU >= 1e8 ? 8 : UU >= 1e7 ? 7 : UU >= 1e6 ? 6 : UU >= 1e5 ? 5 : UU >= 1e4 ? 4 : UU >= 1e3 ? 3 : UU >= 100 ? 2 : UU >= 10 ? 1 : 0
-     }, oU.popCount = function(UU) {
-       return 16843009 * ((UU = (858993459 & (UU -= UU >>> 1 & 1431655765)) + (UU >>> 2 & 858993459)) + (UU >>> 4) & 252645135) >>> 24
-     }, oU.countTrailingZeros = yU, oU.nextPow2 = function(UU) {
-       return UU += 0 === UU, --UU, UU |= UU >>> 1, UU |= UU >>> 2, UU |= UU >>> 4, UU |= UU >>> 8, (UU |= UU >>> 16) + 1
-     }, oU.prevPow2 = function(UU) {
-       return UU |= UU >>> 1, UU |= UU >>> 2, UU |= UU >>> 4, UU |= UU >>> 8, (UU |= UU >>> 16) - (UU >>> 1)
-     }, oU.parity = function(UU) {
-       return UU ^= UU >>> 16, UU ^= UU >>> 8, UU ^= UU >>> 4, 27030 >>> (UU &= 15) & 1
-     };
-     var qU = new Array(256);
-     ! function(UU) {
-       for (var oU = 0; oU < 256; ++oU) {
-         var yU = oU,
- ... (18 more removed lines; see GitHub link above)
+       return aU.o[UU] ? null !== (uU = null === (FU = WU(UU)) || void 0 === FU ? void 0 : FU.top) && void 0 !== uU ? uU : KU(UU) : null
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L266-L529` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/286.js#L64) · [Before (L266-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/286.js#L266-L529)

```diff
-       var oU = "bruteForce" + (UU ? "Full" : "Partial"),
-         qU = [],
-         VU = hU.slice();
-       UU || VU.splice(3, 0, RU);
-       var kU = ["function " + oU + "(" + VU.join() + "){"];
- 
-       function MU(oU, RU) {
-         var VU = function(UU, oU, qU) {
-           var RU = "bruteForce" + (UU ? "Red" : "Blue") + (oU ? "Flip" : "") + (qU ? "Full" : ""),
-             VU = ["function ", RU, "(", hU.join(), "){", "var ", DU, "=2*", yU, ";"],
-             kU = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
-             MU = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (qU ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
-           return UU ? VU.push(kU, "Q", ":", MU) : VU.push(MU, "Q", ":", kU), qU ? VU.push("if(y1<x0||x1<y0)continue;") : oU ? VU.push("if(y0<=x0||x1<y0)continue;") : VU.push("if(y0<x0||x1<y0)continue;"), VU.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b … [truncated]
-             name: RU,
-             code: VU.join("")
-           }
- ... (248 more removed lines; see GitHub link above)
+       return oU(UU, pU.j.ICON)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L532-L579` → after: `L67-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L67-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/286.js#L67-L71) · [Before (L532-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/286.js#L532-L579)

```diff
-     function RU(UU, oU, yU) {
-       oU *= 2, yU[UU *= 2] = yU[oU], yU[UU + 1] = yU[oU + 1]
-     }
- 
-     function DU(UU, oU, yU, qU) {
-       oU *= 2, yU *= 2;
-       var RU = qU[UU *= 2],
-         DU = qU[UU + 1];
-       qU[UU] = qU[oU], qU[UU + 1] = qU[oU + 1], qU[oU] = qU[yU], qU[oU + 1] = qU[yU + 1], qU[yU] = RU, qU[yU + 1] = DU
-     }
- 
-     function VU(UU, oU, yU, qU, RU) {
-       oU *= 2, RU[UU *= 2] = RU[oU], RU[oU] = yU, RU[UU + 1] = RU[oU + 1], RU[oU + 1] = qU
-     }
- 
-     function kU(UU, oU, yU) {
- ... (32 more removed lines; see GitHub link above)
+     function eU(UU) {
+       try {
+         return FU(5317)(`./${UU}.png`)
+       } catch {
+         return AU(UU), null
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L595-L606` → after: `L75-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L75-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/286.js#L75-L85) · [Before (L595-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/286.js#L595-L606)

```diff
-   41225: (UU, oU, yU) => {
-     UU.exports = {
-       init: function(UU) {
-         var oU = RU.nextPow2(UU);
-         MU.length < oU && (qU.free(MU), MU = qU.mallocInt32(oU));
-         ZU.length < oU && (qU.free(ZU), ZU = qU.mallocInt32(oU));
-         nU.length < oU && (qU.free(nU), nU = qU.mallocInt32(oU));
-         TU.length < oU && (qU.free(TU), TU = qU.mallocInt32(oU));
-         hU.length < oU && (qU.free(hU), hU = qU.mallocInt32(oU));
-         PU.length < oU && (qU.free(PU), PU = qU.mallocInt32(oU));
-         var yU = 8 * oU;
-         pU.length < yU && (qU.free(pU), pU = qU.mallocDouble(yU))
+   40361: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => tU
+     });
+     const tU = {
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L608-L641` → after: `L87-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L87-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/286.js#L87-L92) · [Before (L608-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/286.js#L608-L641)

```diff
-       sweepBipartite: function(UU, oU, yU, qU, RU, kU, hU, PU, wU, KU) {
-         for (var FU = 0, eU = 2 * UU, lU = UU - 1, sU = eU - 1, rU = yU; rU < qU; ++rU) {
-           var aU = kU[rU],
-             OU = eU * rU;
-           pU[FU++] = RU[OU + lU], pU[FU++] = -(aU + 1), pU[FU++] = RU[OU + sU], pU[FU++] = aU
-         }
-         for (rU = hU; rU < PU; ++rU) {
-           aU = KU[rU] + VU;
-           var JU = eU * rU;
-           pU[FU++] = wU[JU + lU], pU[FU++] = -aU, pU[FU++] = wU[JU + sU], pU[FU++] = aU
-         }
-         var GU = FU >>> 1;
-         DU(pU, GU);
-         var YU = 0,
-           QU = 0;
-         for (rU = 0; rU < GU; ++rU) {
- ... (18 more removed lines; see GitHub link above)
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+         damageMultiplier: 1.7,
+         cooldownMultiplier: .81,
+         ability: "eclipseField"
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L643-L680` → after: `L94-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L94-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/286.js#L94-L99) · [Before (L643-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/286.js#L643-L680)

```diff
-       sweepComplete: function(UU, oU, yU, qU, RU, VU, kU, wU, KU, FU) {
-         for (var eU = 0, lU = 2 * UU, sU = UU - 1, rU = lU - 1, aU = yU; aU < qU; ++aU) {
-           var OU = VU[aU] + 1 << 1,
-             JU = lU * aU;
-           pU[eU++] = RU[JU + sU], pU[eU++] = -OU, pU[eU++] = RU[JU + rU], pU[eU++] = OU
-         }
-         for (aU = kU; aU < wU; ++aU) {
-           OU = FU[aU] + 1 << 1;
-           var GU = lU * aU;
-           pU[eU++] = KU[GU + sU], pU[eU++] = 1 | -OU, pU[eU++] = KU[GU + rU], pU[eU++] = 1 | OU
-         }
-         var YU = eU >>> 1;
-         DU(pU, YU);
-         var QU = 0,
-           AU = 0,
-           HU = 0;
- ... (22 more removed lines; see GitHub link above)
+       "skyblock:forged:astral-diamond-moonstone": {
+         name: "Starcutter",
+         lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
+         damageMultiplier: 1.65,
+         cooldownMultiplier: .83,
+         ability: "starfall"
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L682-L725` → after: `L101-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L101-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/286.js#L101-L106) · [Before (L682-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/286.js#L682-L725)

```diff
-       scanBipartite: function(UU, oU, yU, qU, RU, kU, nU, TU, hU, PU, wU, KU) {
-         var FU = 0,
-           eU = 2 * UU,
-           lU = oU,
-           sU = oU + UU,
-           rU = 1,
-           aU = 1;
-         qU ? aU = VU : rU = VU;
-         for (var OU = RU; OU < kU; ++OU) {
-           var JU = OU + rU,
-             GU = eU * OU;
-           pU[FU++] = nU[GU + lU], pU[FU++] = -JU, pU[FU++] = nU[GU + sU], pU[FU++] = JU
-         }
-         for (OU = hU; OU < PU; ++OU) {
-           JU = OU + aU;
-           var YU = eU * OU;
- ... (28 more removed lines; see GitHub link above)
+       "skyblock:forged:astral-sanguine-magmasteel": {
+         name: "Triune Flame",
+         lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
+         damageMultiplier: 1.65,
+         cooldownMultiplier: .83,
+         ability: "magmaWave"
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L727-L1044` → after: `L108-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L108-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/286.js#L108-L178) · [Before (L727-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/286.js#L727-L1044)

```diff
-       scanComplete: function(UU, oU, yU, qU, RU, kU, ZU, nU, TU, hU, PU) {
-         for (var mU = 0, CU = 2 * UU, wU = oU, KU = oU + UU, FU = qU; FU < RU; ++FU) {
-           var eU = FU + VU,
-             lU = CU * FU;
-           pU[mU++] = kU[lU + wU], pU[mU++] = -eU, pU[mU++] = kU[lU + KU], pU[mU++] = eU
-         }
-         for (FU = nU; FU < TU; ++FU) {
-           eU = FU + 1;
-           var sU = CU * FU;
-           pU[mU++] = hU[sU + wU], pU[mU++] = -eU
-         }
-         var rU = mU >>> 1;
-         DU(pU, rU);
-         var aU = 0;
-         for (FU = 0; FU < rU; ++FU) {
-           var OU = 0 | pU[2 * FU + 1];
- ... (302 more removed lines; see GitHub link above)
+       "skyblock:forged:magmasteel-magmasteel-magmasteel": {
+         name: "Vulcan's Bane",
+         lore: "Forged in the heat of his own rift. It remembers the way down.",
+         damageMultiplier: 1.56,
+         cooldownMultiplier: .83,
+         ability: "magmaWave"
+       },
+       "skyblock:forged:magmasteel-astral-sanguine": {
+         name: "Comet's Wake",
+         lore: "It leaves a trail of fire through the air, like something falling from very far up.",
+         damageMultiplier: 1.56,
+         cooldownMultiplier: .83,
+         ability: "starfall"
+       },
+       "skyblock:forged:magmasteel-sanguine-astral": {
+         name: "Vulcan's Ruin",
+ ... (55 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1046-L1316` → after: `L180-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L180-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/286.js#L180-L195) · [Before (L1046-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/286.js#L1046-L1316)

```diff
-         return MU && (MU[0] = oU + nU * RU, MU[1] = yU + nU * DU, MU[2] = qU + nU * VU), ZU && (ZU[0] = ZU[1] = ZU[2] = 0), 0
-       }(UU, VU, kU, MU, ZU /= hU, nU /= hU, TU /= hU, qU = "undefined" === typeof qU ? 64 : +qU, RU, DU)
-     }
-   },
-   40991: (UU, oU, yU) => {
-     UU = yU.nmd(UU);
-     var qU = "__lodash_hash_undefined__",
-       RU = 9007199254740991,
-       DU = "[object Arguments]",
-       VU = "[object Boolean]",
-       kU = "[object Date]",
-       MU = "[object Function]",
-       ZU = "[object GeneratorFunction]",
-       nU = "[object Map]",
-       TU = "[object Number]",
-       hU = "[object Object]",
- ... (255 more removed lines; see GitHub link above)
+       },
+       "skyblock:forged:diamond-moonstone-gold": {
+         name: "Jeweller's Pride",
+         lore: "Too pretty to fight with. Fight with it anyway.",
+         damageMultiplier: 1.24,
+         cooldownMultiplier: .91,
+         ability: "gildedEdge"
+       },
+       "skyblock:forged:gold-gold-gold": {
+         name: "King's Ransom",
+         lore: "Worth more than the treasure it guards.",
+         damageMultiplier: 1.18,
+         cooldownMultiplier: .91,
+         ability: "gildedEdge",
+         traits: {
+           coins: 2.5
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1438-L1523` → after: `L198-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L198-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/286.js#L198-L206) · [Before (L1438-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/286.js#L1438-L1523)

```diff
-       jo = function(UU) {
-         return yo.call(UU)
-       };
- 
-     function So(UU, oU) {
-       return !!(oU = null == oU ? RU : oU) && ("number" == typeof UU || bU.test(UU)) && UU > -1 && UU % 1 == 0 && UU < oU
-     }
- 
-     function uo(UU) {
-       var oU = UU && UU.constructor;
-       return UU === ("function" == typeof oU && oU.prototype || cU)
-     }
- 
-     function Xo(UU) {
-       if (null != UU) {
-         try {
- ... (70 more removed lines; see GitHub link above)
+       "skyblock:forged:gold-moonstone-gold": {
+         name: "Midas Moon",
+         lore: "Mobs it fells seem to rattle with coins.",
+         damageMultiplier: 1.18,
+         cooldownMultiplier: .92,
+         ability: "gildedEdge",
+         traits: {
+           coins: 2,
+           bossBane: .6
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1525-L1793` → after: `L208-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L208-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/286.js#L208-L235) · [Before (L1525-L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/286.js#L1525-L1793)

```diff
-         if (MU < RU || kU > DU) return 1 / 0;
-         kU > RU && (RU = kU), MU < DU && (DU = MU)
-       }
-       return RU > DU ? 1 / 0 : RU
-     }
-     UU.exports = function(UU, yU, qU, RU) {
-       var DU = oU(yU, qU, RU);
-       if (DU === 1 / 0) UU = null;
-       else {
-         UU = UU || [];
-         for (var VU = 0; VU < yU.length; VU++) UU[VU] = yU[VU] + qU[VU] * DU
-       }
-       return UU
-     }, UU.exports.distance = oU
-   },
-   40624: (UU, oU, yU) => {
- ... (253 more removed lines; see GitHub link above)
+       },
+       "skyblock:forged:iron-iron-iron": {
+         name: "Old Faithful",
+         lore: "It has never let anyone down. It never will.",
+         damageMultiplier: 1.15,
+         cooldownMultiplier: .94,
+         ability: "warcry"
+       },
+       "skyblock:forged:iron-wood-wood": {
+         name: "Militia Blade",
+         lore: "Handed out at the outpost gate when the rift first opened.",
+         damageMultiplier: 1.09,
+         cooldownMultiplier: .97,
+         ability: "warcry"
+       },
+       "skyblock:forged:stone-stone-stone": {
+ ... (12 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/287.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/287.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/287.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/287.js#L2)

```diff
- export const ids = [287, 293, 297];
+ export const ids = [287];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/287.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/287.js#L4)

```diff
-   43621: (UU, oU, yU) => {
+   40409: (UU, uU, FU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L6-L335` → after: `L6-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L6-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/287.js#L6-L164) · [Before (L6-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/287.js#L6-L335)

```diff
-       b: () => VU,
-       d: () => kU
-     });
-     var qU = yU(41680),
-       RU = yU(43411),
-       DU = yU(43587),
-       VU = {};
-     class kU {
-       constructor(UU) {
-         this.attachedToElement = !1, this.attached = {}, this.camera = UU, this.checkInputs = () => {}
-       }
-       add(UU) {
-         const oU = UU.getSimpleName();
-         this.attached[oU] ? qU.d.Warn("camera input of type " + oU + " already exists on camera") : (this.attached[oU] = UU, UU.camera = this.camera, UU.checkInputs && (this.checkInputs = this._addCheckInputs(UU.checkInputs.bind(UU))), this.attachedToElement && UU.attachControl(t … [truncated]
-       }
-       remove(UU) {
- ... (314 more removed lines; see GitHub link above)
+       d: () => gU,
+       h: () => tU,
+       k: () => aU
+     });
+     const tU = 1 / 2.2,
+       aU = 2.2;
+     Math.sqrt(5);
+     let gU = .001
+   },
+   40429: (UU, uU, FU) => {
+     function tU(UU) {
+       return parseInt(UU.toString().replace(/\W/g, ""))
+     }
+ 
+     function aU(UU, uU) {
+       let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
+ ... (143 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L339-L426` → after: `L168-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L168-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/287.js#L168-L180) · [Before (L339-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/287.js#L339-L426)

```diff
-       RegisterMathVector: () => qU.i,
-       TmpVectors: () => qU.l,
-       Vector2: () => qU.p,
-       cp: () => qU.q,
-       Vector4: () => qU.u
-     });
-     var qU = yU(39975);
-     (0, qU.i)()
-   },
-   41034: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => qU
-     });
-     class qU {
-       constructor(UU, oU, yU, qU) {
-         this.x = UU, this.y = oU, this.width = yU, this.height = qU
- ... (72 more removed lines; see GitHub link above)
+       RegisterMathVector: () => tU.j,
+       TmpVectors: () => tU.m,
+       Vector2: () => tU.n,
+       tL: () => tU.p,
+       Vector4: () => tU.s
+     });
+     var tU = FU(40401);
+     (0, tU.j)()
+   },
+   40417: (UU, uU, FU) => {
+     function tU(UU, uU) {
+       const FU = [];
+       for (let tU = 0; tU < UU; ++tU) FU.push(uU());
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L430-L588` → after: `L184-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L184-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/287.js#L184-L186) · [Before (L430-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/287.js#L430-L588)

```diff
-     function ZU(UU) {
-       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const qU = new DU.b(UU, yU);
-       oU.sideOrientation = DU.b._GetDefaultSideOrientation(oU.sideOrientation), qU._originalBuilderSideOrientation = oU.sideOrientation;
-       return MU(oU).applyToMesh(qU, oU.updatable), qU
-     }
-     let nU = !1;
-     nU || (nU = !0, VU.e.CreateBox = MU, DU.b.CreateBox = function(UU, oU) {
-       return ZU(UU, {
-         size: oU,
-         sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
-         updatable: arguments.length > 3 ? arguments[3] : void 0
-       }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
-     })
-   },
- ... (143 more removed lines; see GitHub link above)
+     function aU(UU, uU) {
+       return tU(UU, uU)
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L593-L602` → after: `L192-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L192-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/287.js#L192-L211) · [Before (L593-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/287.js#L593-L602)

```diff
-     var qU, RU, DU = yU(40088),
-       VU = yU(43520),
-       kU = yU(43778),
-       MU = yU(43843),
-       ZU = yU(43664),
-       nU = yU(43849),
-       TU = yU(43262);
-     class hU extends kU.b {
-       _isShaderMaterial(UU) {
-         return !!UU && "ShaderMaterial" === UU.getClassName()
+     const gU = ["push", "splice", "pop", "shift", "unshift"];
+ 
+     function pU(UU, uU) {
+       const FU = gU.map((FU => function(UU, uU, FU) {
+         const tU = UU[uU];
+         if ("function" !== typeof tU) return null;
+         const aU = function() {
+           const tU = UU.length,
+             gU = aU.previous.apply(UU, arguments);
+           return FU(uU, tU), gU
+         };
+         return tU.next = aU, aU.previous = tU, UU[uU] = aU, () => {
+           const FU = aU.previous;
+           if (!FU) return;
+           const tU = aU.next;
+           tU ? (FU.next = tU, tU.previous = FU) : (FU.next = void 0, UU[uU] = FU), aU.next = void 0, aU.previous = void 0
+ ... (4 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L604-L708` → after: `L213-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L213-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/287.js#L213-L215) · [Before (L604-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/287.js#L604-L708)

```diff
-       constructor(UU) {
-         let oU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-           qU = arguments.length > 5 ? arguments[5] : void 0,
-           RU = arguments.length > 6 ? arguments[6] : void 0,
-           kU = arguments.length > 7 ? arguments[7] : void 0;
-         super(UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, oU, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = qU, this.useVertexAlpha = RU, this.color = new  … [truncated]
-         const MU = {
-           attributes: [VU.n.PositionKind],
-           uniforms: ["world", "viewProjection"],
-           needAlphaBlending: !0,
-           defines: [],
-           useClipPlane: null,
-           shaderLanguage: 0
-         };
-         if (this.useVertexAlpha ? MU.defines.push("#define VERTEXALPHA") : MU.needAlphaBlending = !1, this.useVertexColor ? (MU.defines.push("#define VERTEXCOLOR"), MU.attributes.push(VU.n.ColorKind)) : (MU.uniforms.push("color"), this._color4 = new DU.e), kU) this.material = kU;
-         else {
- ... (89 more removed lines; see GitHub link above)
+     }
+   },
+   40440: (UU, uU, FU) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L710-L838` → after: `L217-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L217-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/287.js#L217-L228) · [Before (L710-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/287.js#L710-L838)

```diff
-       e: () => DU
-     });
-     var qU = yU(41680);
-     const RU = (UU, oU, yU) => UU ? UU.getClassName && "Mesh" === UU.getClassName() ? null : !UU.getClassName || "SubMesh" !== UU.getClassName() && "PhysicsBody" !== UU.getClassName() ? UU.clone ? UU.clone() : Array.isArray(UU) ? UU.slice() : yU && "object" === typeof UU ? {
-       ...UU
-     } : null : UU.clone(oU) : null;
-     class DU {
-       static DeepCopy(UU, oU, yU, DU) {
-         let VU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const kU = function(UU) {
-           const oU = [];
-           do {
-             const yU = Object.getOwnPropertyNames(UU);
-             for (const UU of yU) - 1 === oU.indexOf(UU) && oU.push(UU)
-           } while (UU = Object.getPrototypeOf(UU));
-           return oU
- ... (113 more removed lines; see GitHub link above)
+       c: () => gU,
+       f: () => aU
+     });
+     const tU = {};
+ 
+     function aU(UU, uU) {
+       tU[UU] = uU
+     }
+ 
+     function gU(UU) {
+       return tU[UU]
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/288.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/288.js` (103 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468)

#### 1. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L2)

```diff
- export const ids = [288, 293];
+ export const ids = [288, 295];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L4-L13666` → after: `L5-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L5-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L5-L7) · [Before (L4-L13666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L4-L13666)

```diff
-   56276: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => VU
-     });
-     var qU = yU(56214),
-       RU = yU(43375);
-     let DU = !1;
- 
-     function VU() {
-       DU || (DU = !0, RU.c.prototype._sphericalPolynomialTargetSize = 0, RU.c.prototype.forceSphericalPolynomialsRecompute = function() {
-         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
-       }, Object.defineProperty(RU.c.prototype, "sphericalPolynomial", {
-         get: function() {
-           if (this._texture) {
-             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
-             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = qU.e.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
- ... (13647 more removed lines; see GitHub link above)
+   41619: UU => {
+     UU.exports = function(UU) {
+       return null != UU && null != UU.constructor && "function" === typeof UU.constructor.isBuffer && UU.constructor.isBuffer(UU)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L13668` → after: `L9-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L9-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L9-L31) · [Before (L13668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L13668)

```diff
-     let fD = !1;
+   },
+   41607: (UU, uU, FU) => {
+     var tU = FU(41612),
+       aU = FU(41617),
+       gU = FU(41619);
+     FU.g.__TYPEDARRAY_POOL || (FU.g.__TYPEDARRAY_POOL = {
+       UINT8: aU([32, 0]),
+       UINT16: aU([32, 0]),
+       UINT32: aU([32, 0]),
+       INT8: aU([32, 0]),
+       INT16: aU([32, 0]),
+       INT32: aU([32, 0]),
+       FLOAT: aU([32, 0]),
+       DOUBLE: aU([32, 0]),
+       DATA: aU([32, 0]),
+       UINT8C: aU([32, 0]),
+ ... (7 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L13670-L13690` → after: `L33-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L33-L37) · [Before (L13670-L13690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L13670-L13690)

```diff
-     function UV() {
-       fD || (fD = !0, zq.RegisterExtension(cD, (UU => new iD(UU))))
-     }
-     UV();
-     const oV = "EXT_texture_webp";
-     class yV {
-       get wasUsed() {
-         return this._wasUsed
-       }
-       constructor(UU) {
-         this.name = oV, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = UU
-       }
-       dispose() {}
-       postExportTexture(UU, oU) {
-         const yU = this._exporter._textures[oU.index],
-           qU = yU.source;
- ... (5 more removed lines; see GitHub link above)
+     function AU(UU) {
+       if (UU) {
+         var uU = UU.length || UU.byteLength,
+           FU = tU.log2(uU);
+         NU[FU].push(UU)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L13695-L13716` → after: `L41-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L41-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L41-L45) · [Before (L13695-L13716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L13695-L13716)

```diff
-     function RV() {
-       qV || (qV = !0, zq.RegisterExtension(oV, (UU => new yV(UU))))
-     }
-     RV();
-     const DV = "EXT_texture_avif";
-     class VV {
-       get wasUsed() {
-         return this._wasUsed
-       }
-       constructor(UU) {
-         this.name = DV, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = UU
-       }
-       dispose() {}
-       postExportTexture(UU, oU) {
-         const yU = this._exporter._textures[oU.index],
-           qU = yU.source;
- ... (6 more removed lines; see GitHub link above)
+     function oU(UU) {
+       UU = tU.nextPow2(UU);
+       var uU = tU.log2(UU),
+         FU = NU[uU];
+       return FU.length > 0 ? FU.pop() : new ArrayBuffer(UU)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L13720-L13792` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L48-L49) · [Before (L13720-L13792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L13720-L13792)

```diff
-     function MV() {
-       kV || (kV = !0, zq.RegisterExtension(DV, (UU => new VV(UU))))
-     }
-     MV();
-     class ZV {
-       static CreateSTL(UU) {
-         let oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "stlmesh",
-           RU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-           DU = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
-           VU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           kU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           MU = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
-         const ZU = function(UU, oU, yU) {
-             const RU = [3 * UU[yU], 3 * UU[yU + 1], 3 * UU[yU + 2]],
-               DU = [new qU.cp(oU[RU[0]], oU[RU[0] + 2], oU[RU[0] + 1]), new qU.cp(oU[RU[1]], oU[RU[1] + 2], oU[RU[1] + 1]), new qU.cp(oU[RU[2]], oU[RU[2] + 2], oU[RU[2] + 1])],
- ... (57 more removed lines; see GitHub link above)
+     function WU(UU) {
+       return new Uint8Array(oU(UU), 0, UU)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L13795-L13805` → after: `L52-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L52-L53) · [Before (L13795-L13805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L13795-L13805)

```diff
-     function nV(UU, oU) {
-       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
-         qU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const RU = [];
-       for (let DU = 0; DU < UU.length / yU; DU++) {
-         const VU = UU[DU * yU] * (qU ? -1 : 1),
-           kU = UU[DU * yU + 1],
-           MU = UU[DU * yU + 2];
-         RU.push(`(${VU.toPrecision(oU.precision)}, ${kU.toPrecision(oU.precision)}, ${MU.toPrecision(oU.precision)})`)
-       }
-       return RU.join(", ")
+     function KU(UU) {
+       return new Uint16Array(oU(2 * UU), 0, UU)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L13808-L13815` → after: `L56-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L56-L57) · [Before (L13808-L13815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L13808-L13815)

```diff
-     function TV(UU, oU) {
-       const yU = [];
-       for (let qU = 0; qU < UU.length / 2; qU++) {
-         const RU = UU[2 * qU],
-           DU = UU[2 * qU + 1];
-         yU.push(`(${RU.toPrecision(oU.precision)}, ${(1-DU).toPrecision(oU.precision)})`)
-       }
-       return yU.join(", ")
+     function xU(UU) {
+       return new Uint32Array(oU(4 * UU), 0, UU)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L13818-L13825` → after: `L60-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L60-L61) · [Before (L13818-L13825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L13818-L13825)

```diff
-     function hV(UU, oU, yU, qU) {
-       const RU = UU.getVerticesData(nU.d.PositionKind),
-         DU = UU.getVerticesData(nU.d.NormalKind);
-       if (RU && DU) return `\n\tdef Mesh "Geometry"\n\t{\n        uniform token orientation = "${yU}"\n\t\tint[] faceVertexCounts = [${function(UU){const oU=UU.IVU()?.length?UU.getTotalIndices():UU.getTotalVertices();return Array(oU/3).fill(3).join(", ")}(UU)}]\n\t\tint[] faceVer … [truncated]
-       n\ tcolor3f[] primvars: displayColor = [$ {
-         nV(qU, oU, qU.length / UU.getTotalVertices())
-       }](\n\ t\ tinterpolation = "vertex"\
-         n\ t\ t)`),yU}(UU,oU)}\n\t\tuniform token subdivisionScheme = "none"\n\t}\n`
+     function LU(UU) {
+       return new Int8Array(oU(UU), 0, UU)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L13828-L13829` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L64-L65) · [Before (L13828-L13829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L13828-L13829)

```diff
-     function PV(UU, oU, yU, qU) {
-       return `\n        def "Geometry"\n        {\n        ${hV(UU,oU,yU,qU)}\n        }\n        `
+     function eU(UU) {
+       return new Int16Array(oU(2 * UU), 0, UU)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L13833-L13834` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L69) · [Before (L13833-L13834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L13833-L13834)

```diff
-       let oU = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
-       return oU += UU, fflate.strToU8(oU)
+       return new Int32Array(oU(4 * UU), 0, UU)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L13838-L13839` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L73) · [Before (L13838-L13839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L13838-L13839)

```diff
-       const oU = UU.m;
-       return `( ${CV(oU,0)}, ${CV(oU,4)}, ${CV(oU,8)}, ${CV(oU,12)} )`
+       return new Float32Array(oU(4 * UU), 0, UU)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L13842-L13843` → after: `L76-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L76-L77) · [Before (L13842-L13843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L13842-L13843)

```diff
-     function CV(UU, oU) {
-       return `(${UU[oU+0]}, ${UU[oU+1]}, ${UU[oU+2]}, ${UU[oU+3]})`
+     function CU(UU) {
+       return new Float64Array(oU(8 * UU), 0, UU)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L13846-L13849` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L80-L81) · [Before (L13846-L13849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L13846-L13849)

```diff
-     function wV(UU, oU) {
-       const yU = "Object_" + UU.uniqueId,
-         qU = mV(oU);
-       return `def Xform "${yU}" (\n\tprepend references = @./geometries/Geometry_${UU.geometry.uniqueId}.usda@</Geometry>\n\tprepend apiSchemas = ["MaterialBindingAPI"]\n)\n{\n\tmatrix4d xformOp:transform = ${qU}\n\tuniform token[] xformOpOrder = ["xformOp:transform"]\t\n\n    re … [truncated]
+     function vU(UU) {
+       return pU ? new Uint8ClampedArray(oU(UU), 0, UU) : WU(UU)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L13854-L13858` → after: `L102-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L102-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L102-L126) · [Before (L13854-L13858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L13854-L13858)

```diff
-         case rU.d.TEXTURE_CLAMP_ADDRESSMODE:
-           return "clamp";
-         case rU.d.TEXTURE_MIRROR_ADDRESSMODE:
-           return "mirror";
-         case rU.d.TEXTURE_WRAP_ADDRESSMODE:
+         case "uint8":
+           return WU(UU);
+         case "uint16":
+           return KU(UU);
+         case "uint32":
+           return xU(UU);
+         case "int8":
+           return LU(UU);
+         case "int16":
+           return eU(UU);
+         case "int32":
+           return bU(UU);
+         case "float":
+         case "float32":
+           return qU(UU);
+         case "double":
+ ... (9 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L13860` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L128) · [Before (L13860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L13860)

```diff
-           return "repeat"
+           return null
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L13863` → after: `L134-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L134-L135) · [Before (L13863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L13863)

```diff
- 
+   },
+   41612: (UU, uU) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L13865` → after: `L137-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L137-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L137-L186) · [Before (L13865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L13865)

```diff
-       return `(${UU.x}, ${UU.y})`
+       var uU = 32;
+       return (UU &= -UU) && uU--, 65535 & UU && (uU -= 16), 16711935 & UU && (uU -= 8), 252645135 & UU && (uU -= 4), 858993459 & UU && (uU -= 2), 1431655765 & UU && (uU -= 1), uU
+     }
+     uU.INT_BITS = 32, uU.INT_MAX = 2147483647, uU.INT_MIN = -1 << 31, uU.sign = function(UU) {
+       return (UU > 0) - (UU < 0)
+     }, uU.abs = function(UU) {
+       var uU = UU >> 31;
+       return (UU ^ uU) - uU
+     }, uU.min = function(UU, uU) {
+       return uU ^ (UU ^ uU) & -(UU < uU)
+     }, uU.max = function(UU, uU) {
+       return UU ^ (UU ^ uU) & -(UU < uU)
+     }, uU.isPow2 = function(UU) {
+       return !(UU & UU - 1) && !!UU
+     }, uU.log2 = function(UU) {
+       var uU, FU;
+ ... (34 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L13868-L13869` → after: `L209-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L209-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L209-L212) · [Before (L13868-L13869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L13868-L13869)

```diff
-     function eV(UU) {
-       return `(${UU.r}, ${UU.g}, ${UU.b})`
+     function nU(UU, uU) {
+       for (var FU = 0; FU < UU; ++FU)
+         if (!(uU[FU] <= uU[FU + UU])) return !0;
+       return !1
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L13872-L13873` → after: `L215-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L215-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L215-L223) · [Before (L13872-L13873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L13872-L13873)

```diff
-     function lV(UU) {
-       return "image/jpeg" === UU || "image/png" === UU
+     function NU(UU, uU, FU, tU) {
+       for (var aU = 0, gU = 0, pU = 0, NU = UU.length; pU < NU; ++pU) {
+         var dU = UU[pU];
+         if (!nU(uU, dU)) {
+           for (var AU = 0; AU < 2 * uU; ++AU) FU[aU++] = dU[AU];
+           tU[gU++] = pU
+         }
+       }
+       return gU
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L13876-L13892` → after: `L226-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L226-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L226-L245) · [Before (L13876-L13892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L13876-L13892)

```diff
-     function sV(UU, oU, yU, RU, DU, VU) {
-       const kU = UU.getInternalTexture().uniqueId + "_" + UU.invertY,
-         ZU = UU.mimeType || (0, MU.b)(UU.getInternalTexture()?.url ?? ""),
-         nU = lV(ZU) ? ZU : "image/png",
-         TU = "image/jpeg" === nU ? "jpg" : "png";
-       DU[kU] = {
-         texture: UU,
-         mimeType: nU,
-         ext: TU
-       };
-       const hU = UU.coordinatesIndex > 0 ? "st" + UU.coordinatesIndex : "st",
-         PU = new qU.Vector2(UU.uScale, UU.vScale),
-         pU = new qU.Vector2(UU.uOffset, UU.vOffset),
-         mU = UU.wAng,
-         CU = Math.sin(mU),
-         wU = Math.cos(mU);
- ... (1 more removed lines; see GitHub link above)
+     function dU(UU, uU, FU, tU) {
+       var nU = UU.length,
+         dU = uU.length;
+       if (!(nU <= 0 || dU <= 0)) {
+         var AU = UU[0].length >>> 1;
+         if (!(AU <= 0)) {
+           var oU, WU = aU.mallocDouble(2 * AU * nU),
+             KU = aU.mallocInt32(nU);
+           if ((nU = NU(UU, AU, WU, KU)) > 0) {
+             if (1 === AU && tU) gU.init(nU), oU = gU.sweepComplete(AU, FU, 0, nU, WU, KU, 0, nU, WU, KU);
+             else {
+               var xU = aU.mallocDouble(2 * AU * dU),
+                 LU = aU.mallocInt32(dU);
+               (dU = NU(uU, AU, xU, LU)) > 0 && (gU.init(nU + dU), oU = 1 === AU ? gU.sweepBipartite(AU, FU, 0, nU, WU, KU, 0, dU, xU, LU) : pU(AU, FU, tU, nU, WU, KU, dU, xU, LU), aU.free(xU), aU.free(LU))
+             }
+             aU.free(WU), aU.free(KU)
+ ... (4 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L13895-L13982` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L248-L249) · [Before (L13895-L13982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L13895-L13982)

```diff
-     function rV(UU, oU, yU) {
-       const qU = "\t\t\t",
-         RU = [],
-         DU = [],
-         {
-           diffuseMap: VU,
-           diffuse: kU,
-           alphaCutOff: MU,
-           emissiveMap: ZU,
-           emissive: nU,
-           normalMap: TU,
-           roughnessMap: hU,
-           roughnessChannel: PU,
-           roughness: pU,
-           metalnessMap: mU,
-           metalnessChannel: wU,
- ... (72 more removed lines; see GitHub link above)
+     function AU(UU, uU) {
+       tU.push([UU, uU])
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L13986-L14002` → after: `L266-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L266-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L266-L283) · [Before (L13986-L14002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L13986-L14002)

```diff
-       UU.computeWorldMatrix(!0);
-       const oU = UU.getWorldMatrix().clone(),
-         yU = UU.iW().useRightHandedSystem;
-       let qU = UU.material?._getEffectiveOrientation(UU) ?? UU.sideOrientation,
-         VU = !yU,
-         kU = UU.parent;
-       for (; kU;) {
-         if (vy(kU, yU) && null === kU.parent) {
-           yU || (oU.multiplyToRef(kU.getWorldMatrix().invert(), oU), qU = qU === DU.d.ClockWiseSideOrientation ? DU.d.CounterClockWiseSideOrientation : DU.d.ClockWiseSideOrientation), VU = !1;
-           break
-         }
-         kU = kU.parent
-       }
-       return oU.determinant() < 0 && RU.Tools.Warn(`Mesh ${UU.name} has a negative scale, which may look incorrect in destinations like QuickLook.`), {
-         matrix: oU,
-         windingOrder: qU === DU.d.ClockWiseSideOrientation ? "leftHanded" : "rightHanded",
- ... (1 more removed lines; see GitHub link above)
+       var uU = "bruteForce" + (UU ? "Full" : "Partial"),
+         tU = [],
+         pU = WU.slice();
+       UU || pU.splice(3, 0, aU);
+       var nU = ["function " + uU + "(" + pU.join() + "){"];
+ 
+       function NU(uU, aU) {
+         var pU = function(UU, uU, tU) {
+           var aU = "bruteForce" + (UU ? "Red" : "Blue") + (uU ? "Flip" : "") + (tU ? "Full" : ""),
+             pU = ["function ", aU, "(", WU.join(), "){", "var ", gU, "=2*", FU, ";"],
+             nU = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
+             NU = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (tU ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
+           return UU ? pU.push(nU, "Q", ":", NU) : pU.push(NU, "Q", ":", nU), tU ? pU.push("if(y1<x0||x1<y0)continue;") : uU ? pU.push("if(y0<=x0||x1<y0)continue;") : pU.push("if(y0<x0||x1<y0)continue;"), pU.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b … [truncated]
+             name: aU,
+             code: pU.join("")
+           }
+ ... (2 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14005-L14040` → after: `L289-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L289-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L289-L336) · [Before (L14005-L14040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L14005-L14040)

```diff
-     async function OV(UU, oU, yU) {
-       const DU = {
-         fflateUrl: "https://unpkg.com/fflate@0.8.2",
-         includeAnchoringProperties: !0,
-         anchoringType: "plane",
-         planeAnchoringAlignment: "horizontal",
-         modelFileName: "model.usda",
-         precision: 5,
-         exportCamera: !1,
-         cameraSensorWidth: 35,
-         ...oU
-       };
-       "undefined" === typeof fflate && await RU.Tools.LoadScriptAsync(DU.fflateUrl);
-       const VU = {};
-       VU[DU.modelFileName] = null;
-       let kU = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
- ... (20 more removed lines; see GitHub link above)
+     uU.partial = KU(!1), uU.full = KU(!0)
+   },
+   41635: (UU, uU, FU) => {
+     UU.exports = function(UU, uU, FU, gU, AU, yU, cU, zU, JU) {
+       ! function(UU, uU) {
+         var FU = 8 * aU.log2(uU + 1) * (UU + 1) | 0,
+           gU = aU.nextPow2(vU * FU);
+         sU.length < gU && (tU.free(sU), sU = tU.mallocInt32(gU));
+         var pU = aU.nextPow2(iU * FU);
+         GU.length < pU && (tU.free(GU), GU = tU.mallocDouble(pU))
+       }(UU, gU + cU);
+       var SU, ZU = 0,
+         jU = 2 * UU;
+       PU(ZU++, 0, 0, gU, 0, cU, FU ? 16 : 0, -1 / 0, 1 / 0), FU || PU(ZU++, 0, 0, cU, 0, gU, 1, -1 / 0, 1 / 0);
+       for (; ZU > 0;) {
+         var QU = (ZU -= 1) * vU,
+ ... (32 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14042-L14088` → after: `L338-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L338-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L338-L361) · [Before (L14042-L14088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L14042-L14088)

```diff
-           ZU.uniqueId in MU || (MU[ZU.uniqueId] = ZU), kU += wV(UU, qU)
-         } else RU.Tools.Warn("USDZExportAsync does not support this material type: " + ZU.getClassName())
-       }
-       UU.activeCamera && DU.exportCamera && (kU += function(UU, oU) {
-         const yU = "Camera_" + UU.uniqueId,
-           RU = mV(qU.Matrix.RotationY(Math.PI).multiply(UU.getWorldMatrix()));
-         if (UU.mode === rU.d.ORTHOGRAPHIC_CAMERA) return `def Camera "${yU}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${RU}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${UU.minZ.toPrecision(oU.precision)}, ${UU.maxZ.toPrecision(o … [truncated]
-         {
-           const qU = UU.Ep().getAspectRatio(UU),
-             DU = oU.cameraSensorWidth || 35;
-           return `def Camera "${yU}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${RU}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${UU.minZ.toPrecision(oU.precision)}, ${UU.maxZ.toPrecision(oU.precision)})\n\t\t\tfloat focalLength  … [truncated]
-         }
-       }(UU.activeCamera, DU)), kU += "\n            }\n        }";
-       const ZU = {};
-       kU += function(UU, oU, yU) {
-         const qU = [];
- ... (31 more removed lines; see GitHub link above)
+           var Uu = xU(UU, rU, IU, kU, HU, mU, fU, lU);
+           if (IU < Uu)
+             if (UU * (Uu - IU) < oU) {
+               if (void 0 !== (SU = nU(UU, rU + 1, uU, IU, Uu, HU, mU, BU, MU, wU, YU))) return SU
+             } else if (rU === UU - 2) {
+             if (void 0 !== (SU = OU ? NU.sweepBipartite(UU, uU, BU, MU, wU, YU, IU, Uu, HU, mU) : NU.sweepBipartite(UU, uU, IU, Uu, HU, mU, BU, MU, wU, YU))) return SU
+           } else PU(ZU++, rU + 1, IU, Uu, BU, MU, OU, -1 / 0, 1 / 0), PU(ZU++, rU + 1, BU, MU, IU, Uu, 1 ^ OU, -1 / 0, 1 / 0);
+           if (Uu < kU) {
+             var uu = dU(UU, rU, BU, MU, wU, YU),
+               Fu = wU[jU * uu + rU],
+               tu = LU(UU, rU, uu, MU, wU, YU, Fu);
+             if (tu < MU && PU(ZU++, rU, Uu, kU, tu, MU, (4 | OU) + (TU ? 16 : 0), Fu, lU), BU < uu && PU(ZU++, rU, Uu, kU, BU, uu, (2 | OU) + (TU ? 16 : 0), fU, Fu), uu + 1 === tu) {
+               if (void 0 !== (SU = TU ? EU(UU, rU, uU, Uu, kU, HU, mU, uu, wU, YU[uu]) : hU(UU, rU, uU, OU, Uu, kU, HU, mU, uu, wU, YU[uu]))) return SU
+             } else if (uu < tu) {
+               var au;
+               if (TU) {
+ ... (8 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14090-L14141` → after: `L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L363) · [Before (L14090-L14141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L14090-L14141)

```diff
-           }]
-         }
-         nU = UU.length
-       }
-       return fflate.zipSync(VU, {
-         level: 0
-       })
-     }
-     var JV = yU(44462);
-     class GV {
-       static Export(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
-           yU = arguments.length > 2 ? arguments[2] : void 0;
-         if (!UU || 0 === UU.bones.length) throw new Error("Invalid or empty skeleton provided");
-         let qU = oU;
-         oU && 0 !== oU.length || (qU = UU.animations.map((UU => UU.name)));
- ... (36 more removed lines; see GitHub link above)
+           }
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14145-L14159` → after: `L366-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L366-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L366-L432) · [Before (L14145-L14159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L14145-L14159)

```diff
-       static _ExportHierarchy(UU, oU) {
-         let yU = "";
-         const qU = "    ".repeat(oU);
-         for (const RU of UU) {
-           const UU = RU.bone;
-           if (this._IsEndSite(RU)) {
-             yU += `${qU}End Site\n`, yU += `${qU}{\n`;
-             const oU = this._GetBoneOffset(UU);
-             yU += `${qU}    OFFSET ${oU.x.toFixed(6)} ${oU.y.toFixed(6)} ${oU.z.toFixed(6)}\n`, yU += `${qU}}\n`
-           } else {
-             yU += `${0===oU?"ROOT":`${qU}JOINT`} ${UU.name}\n`, yU += `${qU}{\n`;
-             const DU = this._GetBoneOffset(UU);
-             yU += `${qU}    OFFSET ${DU.x.toFixed(6)} ${DU.y.toFixed(6)} ${DU.z.toFixed(6)}\n`;
-             const VU = [];
-             RU.hasPositionChannels && VU.push("Xposition", "Yposition", "Zposition"), RU.hasRotationChannels && VU.push("Zrotation", "Xrotation", "Yrotation"), VU.length > 0 && (yU += `${qU}    CHANNELS ${VU.length} ${VU.join(" ")}\n`), RU.children.length > 0 && (yU += this._Expo … [truncated]
+     };
+     var tU = FU(41607),
+       aU = FU(41612),
+       gU = FU(41643),
+       pU = gU.partial,
+       nU = gU.full,
+       NU = FU(41622),
+       dU = FU(41646),
+       AU = FU(41651),
+       oU = 128,
+       WU = 1 << 22,
+       KU = 1 << 22,
+       xU = AU("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
+       LU = AU("lo===p0", ["p0"]),
+       eU = AU("lo<p0", ["p0"]),
+       bU = AU("hi<=p0", ["p0"]),
+ ... (51 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14167-L14172` → after: `L436-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L436-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L436-L450) · [Before (L14167-L14172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L14167-L14172)

```diff
-       static _GetBoneOffset(UU) {
-         try {
-           if (!UU.getParent()) return UU.getRestMatrix().getTranslation();
-           return UU.getLocalMatrix().getTranslation()
-         } catch (oU) {
-           return qU.cp.Zero()
+     }
+   },
+   41646: (UU, uU, FU) => {
+     UU.exports = function(UU, uU, FU, pU, nU, NU) {
+       if (pU <= FU + 1) return FU;
+       var dU = FU,
+         AU = pU,
+         oU = pU + FU >>> 1,
+         WU = 2 * UU,
+         KU = oU,
+         xU = nU[WU * oU + uU];
+       for (; dU < AU;) {
+         if (AU - dU < aU) {
+           gU(UU, uU, dU, AU, nU, NU), xU = nU[WU * oU + uU];
+           break
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14174-L14179` → after: `L452-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L452-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L452-L476) · [Before (L14174-L14179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L14174-L14179)

```diff
-       }
-       static _ExportMotionData(UU, oU, yU, qU) {
-         let RU = "";
-         for (let DU = 0; DU < oU; DU++) {
-           const oU = [];
-           this._CollectFrameValues(UU, DU + yU, oU, qU), RU += oU.map((UU => UU.toFixed(6))).join(" ") + "\n"
+         var LU = AU - dU,
+           eU = Math.random() * LU + dU | 0,
+           bU = nU[WU * eU + uU],
+           qU = Math.random() * LU + dU | 0,
+           CU = nU[WU * qU + uU],
+           vU = Math.random() * LU + dU | 0,
+           iU = nU[WU * vU + uU];
+         bU <= CU ? iU >= CU ? (KU = qU, xU = CU) : bU >= iU ? (KU = eU, xU = bU) : (KU = vU, xU = iU) : CU >= iU ? (KU = qU, xU = CU) : iU >= bU ? (KU = eU, xU = bU) : (KU = vU, xU = iU);
+         for (var sU = WU * (AU - 1), GU = WU * KU, PU = 0; PU < WU; ++PU, ++sU, ++GU) {
+           var hU = nU[sU];
+           nU[sU] = nU[GU], nU[GU] = hU
+         }
+         var EU = NU[AU - 1];
+         NU[AU - 1] = NU[KU], NU[KU] = EU;
+         for (sU = WU * (AU - 1), GU = WU * (KU = tU(UU, uU, dU, AU - 1, nU, NU, xU)), PU = 0; PU < WU; ++PU, ++sU, ++GU) {
+           hU = nU[sU];
+ ... (9 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14230-L14269` → after: `L479-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L479-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L479-L482) · [Before (L14230-L14269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L14230-L14269)

```diff
-     }
- 
-     function xV() {
-       return (UU, oU) => HV(oU, {
-         kind: "none",
-         prop: String(oU.name),
-         ignore: !0
-       })
-     }
- 
-     function NV(UU) {
-       return (oU, yU) => HV(yU, {
-         kind: "attr",
-         prop: String(yU.name),
-         ...UU
-       })
- ... (24 more removed lines; see GitHub link above)
+       return tU(UU, uU, FU, oU, nU, NU, nU[WU * oU + uU])
+     };
+     var tU = FU(41651)("lo<p0", ["p0"]),
+       aU = 8;
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14271-L14272` → after: `L484-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L484-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L484-L493) · [Before (L14271-L14272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L14271-L14272)

```diff
-     function gV(UU) {
-       return /^[A-Za-z_][A-Za-z0-9._-]*$/.test(UU)
+     function gU(UU, uU, FU, tU, aU, gU) {
+       for (var pU = 2 * UU, nU = pU * (FU + 1) + uU, NU = FU + 1; NU < tU; ++NU, nU += pU)
+         for (var dU = aU[nU], AU = NU, oU = pU * (NU - 1); AU > FU && aU[oU + uU] > dU; --AU, oU -= pU) {
+           for (var WU = oU, KU = oU + pU, xU = 0; xU < pU; ++xU, ++WU, ++KU) {
+             var LU = aU[WU];
+             aU[WU] = aU[KU], aU[KU] = LU
+           }
+           var eU = gU[AU];
+           gU[AU] = gU[AU - 1], gU[AU - 1] = eU
+         }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14275-L14294` → after: `L512-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L512-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L512-L521) · [Before (L14275-L14294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L14275-L14294)

```diff
-     function LV(UU) {
-       if (YV(UU)) return UU;
-       const oU = (UU ?? "").trim();
-       if (!oU) return {
-         name: ""
-       };
-       const yU = oU.indexOf(":");
-       if (-1 === yU) return {
-         name: oU
-       };
-       if (-1 !== oU.indexOf(":", yU + 1)) return {
-         name: oU
-       };
-       const qU = oU.slice(0, yU),
-         RU = oU.slice(yU + 1);
-       return gV(qU) && gV(RU) ? {
- ... (4 more removed lines; see GitHub link above)
+     function FU(UU, uU, FU) {
+       for (var tU = 2 * (UU + 1), aU = UU + 1; aU <= uU; ++aU) {
+         for (var gU = FU[tU++], pU = FU[tU++], nU = aU, NU = tU - 2; nU-- > UU;) {
+           var dU = FU[NU - 2],
+             AU = FU[NU - 1];
+           if (dU < gU) break;
+           if (dU === gU && AU < pU) break;
+           FU[NU] = dU, FU[NU + 1] = AU, NU -= 2
+         }
+         FU[NU] = gU, FU[NU + 1] = pU
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14298-L14299` → after: `L525-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L525-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L525-L529) · [Before (L14298-L14299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L14298-L14299)

```diff
-     function IV(UU, oU) {
-       return oU ? `${oU}:${UU}` : UU
+     function tU(UU, uU, FU) {
+       uU *= 2;
+       var tU = FU[UU *= 2],
+         aU = FU[UU + 1];
+       FU[UU] = FU[uU], FU[UU + 1] = FU[uU + 1], FU[uU] = tU, FU[uU + 1] = aU
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14312-L14323` → after: `L532-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L532-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L532-L533) · [Before (L14312-L14323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L14312-L14323)

```diff
-     function SV(UU) {
-       const oU = UU?.eps ?? BV.eps;
-       return {
-         eps: oU,
-         maxDecimalsCap: UU?.maxDecimalsCap ?? BV.maxDecimalsCap,
-         trimTrailingZeros: UU?.trimTrailingZeros ?? BV.trimTrailingZeros,
-         fixedDecimals: UU?.fixedDecimals,
-         allowScientific: UU?.allowScientific ?? BV.allowScientific,
-         snapNearZero: UU?.snapNearZero ?? BV.snapNearZero,
-         zeroThreshold: UU?.zeroThreshold ?? oU,
-         perAttributeEps: UU?.perAttributeEps
-       }
+     function aU(UU, uU, FU) {
+       uU *= 2, FU[UU *= 2] = FU[uU], FU[UU + 1] = FU[uU + 1]
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14326-L14351` → after: `L536-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L536-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L536-L540) · [Before (L14326-L14351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L14326-L14351)

```diff
-     function dV(UU) {
-       return {
-         number: SV(UU?.number)
-       }
-     }
-     class uV {
-       constructor(UU) {
-         if (this.o = UU, this._o = UU.number, !Number.isFinite(this._o.eps) || this._o.eps <= 0) throw new Error("opts.eps must be a finite, positive number")
-       }
-       toString(UU) {
-         if (!Number.isFinite(UU)) throw new Error(`Cannot format non-finite number: ${UU}`);
-         const oU = this._o,
-           yU = this._clampInt(oU.maxDecimalsCap ?? 15, 0, 20),
-           qU = oU.trimTrailingZeros ?? !0,
-           RU = oU.snapNearZero ?? !0,
-           DU = oU.zeroThreshold ?? oU.eps,
- ... (10 more removed lines; see GitHub link above)
+     function gU(UU, uU, FU, tU) {
+       uU *= 2, FU *= 2;
+       var aU = tU[UU *= 2],
+         gU = tU[UU + 1];
+       tU[UU] = tU[uU], tU[UU + 1] = tU[uU + 1], tU[uU] = tU[FU], tU[uU + 1] = tU[FU + 1], tU[FU] = aU, tU[FU + 1] = gU
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14354-L14355` → after: `L543-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L543-L544) · [Before (L14354-L14355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L14354-L14355)

```diff
-     function XV(UU) {
-       return UU instanceof Date
+     function pU(UU, uU, FU, tU, aU) {
+       uU *= 2, aU[UU *= 2] = aU[uU], aU[uU] = FU, aU[UU + 1] = aU[uU + 1], aU[uU + 1] = tU
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14358-L14359` → after: `L547-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L547-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L547-L551) · [Before (L14358-L14359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L14358-L14359)

```diff
-     function EV(UU) {
-       return "string" === typeof UU
+     function nU(UU, uU, FU) {
+       uU *= 2;
+       var tU = FU[UU *= 2],
+         aU = FU[uU];
+       return !(tU < aU) && (tU !== aU || FU[UU + 1] > FU[uU + 1])
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14362-L14363` → after: `L554-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L554-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L554-L556) · [Before (L14362-L14363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L14362-L14363)

```diff
-     function WV(UU) {
-       return "string" === typeof UU || "number" === typeof UU || "boolean" === typeof UU || "bigint" === typeof UU || XV(UU)
+     function NU(UU, uU, FU, tU) {
+       var aU = tU[UU *= 2];
+       return aU < uU || aU === uU && tU[UU + 1] < FU
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14366-L14390` → after: `L559-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L559-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L559-L590) · [Before (L14366-L14390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L14366-L14390)

```diff
-     function cV(UU) {
-       return "number" === typeof UU || "boolean" === typeof UU || "bigint" === typeof UU || XV(UU)
-     }
-     class iV {
-       constructor(UU, oU) {
-         this._ns = new Map, this._prefixCount = 0, this._builder = UU, this._format = dV(oU), this._nFmt = new uV(this._format)
-       }
-       withNamespace() {
-         for (var UU = arguments.length, oU = new Array(UU), yU = 0; yU < UU; yU++) oU[yU] = arguments[yU];
-         for (const qU of oU) this._assignNamespace(qU);
-         return this
-       }
-       serialize(UU, oU) {
-         if (!(oU = oU ?? tV(UU))) throw new Error("can not find name for given object");
-         const yU = LV(oU);
-         yU.ns && this._assignNamespace(yU.ns, "xmlns"), this._gatherNamespaces(UU, new WeakSet);
- ... (9 more removed lines; see GitHub link above)
+     function dU(UU, AU, oU) {
+       var WU = (AU - UU + 1) / 6 | 0,
+         KU = UU + WU,
+         xU = AU - WU,
+         LU = UU + AU >> 1,
+         eU = LU - WU,
+         bU = LU + WU,
+         qU = KU,
+         CU = eU,
+         vU = LU,
+         iU = bU,
+         sU = xU,
+         GU = UU + 1,
+         PU = AU - 1,
+         hU = 0;
+       nU(qU, CU, oU) && (hU = qU, qU = CU, CU = hU), nU(iU, sU, oU) && (hU = iU, iU = sU, sU = hU), nU(qU, vU, oU) && (hU = qU, qU = vU, vU = hU), nU(CU, vU, oU) && (hU = CU, CU = vU, vU = hU), nU(qU, iU, oU) && (hU = qU, qU = iU, iU = hU), nU(vU, iU, oU) && (hU = vU, vU = iU, iU … [truncated]
+ ... (16 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14392-L14402` → after: `L592-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L592-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L592-L640) · [Before (L14392-L14402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L14392-L14402)

```diff
-         const qU = tV(oU);
-         if (!qU) return;
-         const RU = LV(qU),
-           DU = this._getPrefix(RU),
-           VU = IV(RU.name, DU);
-         UU.ele(null, VU), this._writeObjectContent(UU, oU, yU), this._builder.end()
-       }
-       _getPrefix(UU) {
-         if (UU.ns) {
-           const oU = this._ns.get(UU.ns.toLowerCase());
-           if ("xmlns" !== oU) return oU
+       pU(UU, GU - 1, EU, yU, oU), pU(AU, PU + 1, cU, zU, oU), GU - 2 - UU <= uU ? FU(UU, GU - 2, oU) : dU(UU, GU - 2, oU), AU - (PU + 2) <= uU ? FU(PU + 2, AU, oU) : dU(PU + 2, AU, oU), PU - GU <= uU ? FU(GU, PU, oU) : dU(GU, PU, oU)
+     }
+   },
+   41622: (UU, uU, FU) => {
+     UU.exports = {
+       init: function(UU) {
+         var uU = aU.nextPow2(UU);
+         NU.length < uU && (tU.free(NU), NU = tU.mallocInt32(uU));
+         dU.length < uU && (tU.free(dU), dU = tU.mallocInt32(uU));
+         AU.length < uU && (tU.free(AU), AU = tU.mallocInt32(uU));
+         oU.length < uU && (tU.free(oU), oU = tU.mallocInt32(uU));
+         WU.length < uU && (tU.free(WU), WU = tU.mallocInt32(uU));
+         KU.length < uU && (tU.free(KU), KU = tU.mallocInt32(uU));
+         var FU = 8 * uU;
+         xU.length < FU && (tU.free(xU), xU = tU.mallocDouble(FU))
+       },
+ ... (33 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14404-L14410` → after: `L642-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L642-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L642-L679) · [Before (L14404-L14410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L14404-L14410)

```diff
-       }
-       _writeObjectContent(UU, oU, yU) {
-         const qU = vV(oU) ?? [],
-           RU = new Map;
-         for (const VU of qU) {
-           const UU = RU.get(VU.prop) ?? [];
-           UU.push(VU), RU.set(VU.prop, UU)
+       },
+       sweepComplete: function(UU, uU, FU, tU, aU, pU, nU, bU, qU, CU) {
+         for (var vU = 0, iU = 2 * UU, sU = UU - 1, GU = iU - 1, PU = FU; PU < tU; ++PU) {
+           var hU = pU[PU] + 1 << 1,
+             EU = iU * PU;
+           xU[vU++] = aU[EU + sU], xU[vU++] = -hU, xU[vU++] = aU[EU + GU], xU[vU++] = hU
+         }
+         for (PU = nU; PU < bU; ++PU) {
+           hU = CU[PU] + 1 << 1;
+           var yU = iU * PU;
+           xU[vU++] = qU[yU + sU], xU[vU++] = 1 | -hU, xU[vU++] = qU[yU + GU], xU[vU++] = 1 | hU
+         }
+         var cU = vU >>> 1;
+         gU(xU, cU);
+         var zU = 0,
+           JU = 0,
+ ... (22 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14412-L14436` → after: `L681-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L681-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L681-L720) · [Before (L14412-L14436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L14412-L14436)

```diff
-         const DU = Object.keys(oU).sort(((UU, oU) => {
-           const yU = (RU.get(UU) ?? []).some((UU => "attr" === UU.kind));
-           return yU === (RU.get(oU) ?? []).some((UU => "attr" === UU.kind)) ? 0 : yU ? -1 : 1
-         }));
-         for (const VU of DU) {
-           const qU = oU[VU];
-           if (null === qU || void 0 === qU) continue;
-           const DU = RU.get(VU);
-           if (DU) {
-             if (DU.some((UU => !0 === UU.ignore || "none" === UU.kind))) continue;
-             for (const oU of DU) {
-               const yU = oU.name ?? oU.prop.toLowerCase();
-               if (yU) switch (oU.kind) {
-                 case "attr": {
-                   let RU = null;
-                   if ("number" === typeof qU && this._nFmt && (RU = this._nFmt.toString(qU)), oU.formatter) {
- ... (9 more removed lines; see GitHub link above)
+       },
+       scanBipartite: function(UU, uU, FU, tU, aU, nU, AU, oU, WU, KU, bU, qU) {
+         var CU = 0,
+           vU = 2 * UU,
+           iU = uU,
+           sU = uU + UU,
+           GU = 1,
+           PU = 1;
+         tU ? PU = pU : GU = pU;
+         for (var hU = aU; hU < nU; ++hU) {
+           var EU = hU + GU,
+             yU = vU * hU;
+           xU[CU++] = AU[yU + iU], xU[CU++] = -EU, xU[CU++] = AU[yU + sU], xU[CU++] = EU
+         }
+         for (hU = WU; hU < KU; ++hU) {
+           EU = hU + PU;
+ ... (24 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14440-L14455` → after: `L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L724) · [Before (L14440-L14455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L14440-L14455)

```diff
-           } else cV(qU) || (EV(qU) ? this._builder.text(qU) : this._writeObject(UU, qU, yU))
-         }
-       }
-       _gatherNamespaces(UU, oU) {
-         if (oU.has(UU)) return;
-         if (oU.add(UU), Array.isArray(UU)) {
-           for (const yU of UU) WV(yU) || this._gatherNamespaces(yU, oU);
-           return
-         }
-         const yU = tV(UU);
-         yU && this._assignNamespace(yU);
-         const qU = vV(UU) ?? [],
-           RU = new Map;
-         for (const VU of qU) {
-           const UU = RU.get(VU.prop) ?? [];
-           UU.push(VU), RU.set(VU.prop, UU)
+           } else LU(NU, dU, JU--, SU - GU)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14457-L14464` → after: `L726-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L726-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L726-L768) · [Before (L14457-L14464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L14457-L14464)

```diff
-         const DU = [];
-         for (const VU of Object.keys(UU)) {
-           const oU = UU[VU];
-           if (null === oU || void 0 === oU) continue;
-           const yU = RU.get(VU);
-           if (yU) {
-             if (yU.some((UU => !0 === UU.ignore || "none" === UU.kind))) continue;
-             for (const UU of yU) UU.name && this._assignNamespace(UU.name)
+       },
+       scanComplete: function(UU, uU, FU, tU, aU, nU, dU, AU, oU, WU, KU) {
+         for (var LU = 0, eU = 2 * UU, bU = uU, qU = uU + UU, CU = tU; CU < aU; ++CU) {
+           var vU = CU + pU,
+             iU = eU * CU;
+           xU[LU++] = nU[iU + bU], xU[LU++] = -vU, xU[LU++] = nU[iU + qU], xU[LU++] = vU
+         }
+         for (CU = AU; CU < oU; ++CU) {
+           vU = CU + 1;
+           var sU = eU * CU;
+           xU[LU++] = WU[sU + bU], xU[LU++] = -vU
+         }
+         var GU = LU >>> 1;
+         gU(xU, GU);
+         var PU = 0;
+         for (CU = 0; CU < GU; ++CU) {
+ ... (27 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14470-L14490` → after: `L772-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L772-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L772-L817) · [Before (L14470-L14490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L14470-L14490)

```diff
-       _assignNamespace(UU, oU) {
-         const yU = LV(UU);
-         if (yU?.ns) {
-           const UU = yU.ns.toLowerCase();
-           this._ns.get(UU) || this._ns.set(UU, oU ?? this._buildNsPrefix(UU))
-         } else if ("xmlns" === oU) {
-           const UU = yU.name.toLowerCase();
-           this._ns.get(UU) || this._ns.set(UU, oU ?? this._buildNsPrefix(UU))
-         }
-       }
-       _buildNsPrefix(UU) {
-         let oU, yU = !1;
-         do {
-           oU = "ns" + this._prefixCount++;
-           for (const UU of Array.from(this._ns.values()))
-             if (UU === oU) {
- ... (5 more removed lines; see GitHub link above)
+     };
+     var tU = FU(41607),
+       aU = FU(41612),
+       gU = FU(41626),
+       pU = 1 << 28,
+       nU = 1024,
+       NU = tU.mallocInt32(nU),
+       dU = tU.mallocInt32(nU),
+       AU = tU.mallocInt32(nU),
+       oU = tU.mallocInt32(nU),
+       WU = tU.mallocInt32(nU),
+       KU = tU.mallocInt32(nU),
+       xU = tU.mallocDouble(8192);
+ 
+     function LU(UU, uU, FU, tU) {
+       var aU = uU[tU],
+ ... (30 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14493-L14501` → after: `L821-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L821-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L821-L843) · [Before (L14493-L14501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L14493-L14501)

```diff
-     class fV {}
-     var Uk;
-     fV.OpenTag = "<", fV.CloseTag = ">", fV.Slash = "/", fV.Question = "?", fV.Quote = '"', fV.Equal = "=", fV.Space = " ", fV.Semicolon = ":", fV.Dec = "<?xml", fV.Xml = "xml", fV.Xmlns = "xmlns", fV.Xsi = "xsi", fV.VersionKeyword = "version", fV.EncodingKeyword = "encoding", fV … [truncated]
-       function(UU) {
-         UU[UU.Declaration = 0] = "Declaration", UU[UU.Tag = 1] = "Tag", UU[UU.Attribute = 2] = "Attribute", UU[UU.Text = 3] = "Text"
-       }(Uk || (Uk = {}));
-     class yk {
-       constructor(UU) {
-         this._ctxStack = [], this._d = 0, this._w = UU
+   },
+   41571: (UU, uU, FU) => {
+     UU.exports = function() {
+       var UU = this;
+       this.components = {}, this.comps = this.components;
+       var uU = this.components,
+         FU = 1,
+         aU = {},
+         gU = [],
+         pU = [],
+         nU = {
+           timeout: !1,
+           removals: [],
+           multiComps: []
+         };
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14503-L14504` → after: `L845-L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L845-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L845-L847) · [Before (L14503-L14504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L14503-L14504)

```diff
-       dec(UU, oU, yU) {
-         return this._w.write(fV.Dec), this._writeAttStr(fV.VersionKeyword, UU), oU && this._writeAttStr(fV.EncodingKeyword, oU), void 0 !== yU && this._writeAttStr(fV.StandaloneKeyword, yU ? "yes" : "no"), this._w.write(fV.Question, fV.CloseTag), this
+ 
+       function dU() {
+         nU.timeout || (nU.timeout = !0, setTimeout(AU, 1))
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14506-L14523` → after: `L849-L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L849-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L849-L851) · [Before (L14506-L14523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L14506-L14523)

```diff
-       att(UU, oU, yU) {
-         const qU = this._peekContext();
-         if (!qU) throw new Error("att() without open element");
-         if (qU.closed) throw new Error(`att() after start tag closed for <${qU.name}>`);
-         if (this._isXmlnsDecl(UU, oU)) {
-           if (oU === fV.Xmlns) qU.defaultNs = yU, this._registerNamespace(qU, "", yU), this._writeAttStr(fV.Xmlns, yU);
-           else if (UU) this._registerNamespace(qU, oU, yU), this._writeAttStr(`${UU}:${oU}`, yU);
-           else {
-             const UU = oU.slice(6);
-             this._registerNamespace(qU, UU, yU), this._writeAttStr(oU, yU)
-           }
-           return qU.lastToken = Uk.Attribute, this
-         }
-         let RU = oU;
-         if (UU) {
-           RU = `${this._ensurePrefixDeclared(qU,UU)}:${oU}`
- ... (2 more removed lines; see GitHub link above)
+ 
+       function AU() {
+         nU.timeout = !1, oU()
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14525-L14530` → after: `L853-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L853-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L853-L962) · [Before (L14525-L14530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L14525-L14530)

```diff
-       ele(UU, oU) {
-         const yU = this._peekContext();
-         yU && this._closeOpenTagIfNeeded(yU);
-         let qU = oU;
-         if (UU) {
-           qU = `${this._lookupPrefix(UU)??UU}:${oU}`
+ 
+       function oU() {
+         nU.multiComps.length && function(UU) {
+           for (var uU = 0; uU < UU.length; uU++) {
+             var {
+               entID: FU,
+               data: tU
+             } = UU[uU], aU = tU.hash[FU];
+             if (aU) {
+               for (var gU = 0; gU < aU.length; gU++) aU[gU] || (aU.splice(gU, 1), gU--);
+               0 === aU.length && (tU.remove(FU), nU.removals.push(tU))
+             }
+           }
+           UU.length = 0
+         }(nU.multiComps), nU.removals.length && function(UU) {
+           for (var uU = 0; uU < UU.length; uU++) {
+ ... (94 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14532-L14590` → after: `L964-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L964-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L964-L971) · [Before (L14532-L14590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L14532-L14590)

```diff
-         return this._pushContext(qU, ++this._d), this._w.write(fV.OpenTag, qU), this
-       }
-       text(UU) {
-         const oU = this._peekContext();
-         if (!oU) throw new Error("text() without open element");
-         return this._closeOpenTagIfNeeded(oU), oU.lastToken = Uk.Text, this._w.write(this._escText(UU)), this
-       }
-       end() {
-         const UU = this._popContext();
-         return UU && (this._d--, UU.closed ? this._w.write(fV.OpenTag, fV.Slash, UU.name, fV.CloseTag) : this._w.write(fV.Slash, fV.CloseTag)), this
-       }
-       _pushContext(UU, oU) {
-         const yU = new yk.Context(UU, oU);
-         return this._ctxStack.push(yU), yU
-       }
-       _popContext() {
- ... (43 more removed lines; see GitHub link above)
+         return UU
+       }, this.render = function(FU) {
+         oU();
+         for (var tU = 0; tU < pU.length; tU++) {
+           var gU = pU[tU],
+             nU = uU[gU],
+             NU = aU[gU];
+           nU.Py(FU, NU.list), oU()
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14593-L14601` → after: `L990-L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L990-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L990-L1001) · [Before (L14593-L14601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L14593-L14601)

```diff
-       _ensurePrefixDeclared(UU, oU) {
-         const yU = this._lookupPrefix(oU);
-         if (yU) return yU;
-         if (UU.closed) throw new Error(`can not declare namespace after start tag closed for <${UU.name}>`);
-         const qU = this._allocPrefix(UU);
-         return this._writeAttStr(`${fV.Xmlns}:${qU}`, oU), this._registerNamespace(UU, qU, oU), qU
-       }
-       _closeOpenTagIfNeeded(UU) {
-         UU.closed || (this._w.write(fV.CloseTag), UU.closed = !0)
+     };
+     var tU = FU(41579)
+   },
+   41579: UU => {
+     function uU(UU, uU) {
+       var FU = UU._map[uU];
+       if (delete UU.hash[uU], delete UU._map[uU], FU === UU.list.length - 1) UU.list.pop(), UU._idList.pop();
+       else {
+         var tU = UU.list.pop();
+         UU.list[FU] = tU;
+         var aU = UU._idList.pop();
+         UU._idList[FU] = aU, UU._map[aU] = FU
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14604-L14609` → after: `L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1004) · [Before (L14604-L14609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L14604-L14609)

```diff
-     yk.Context = class {
-       constructor(UU, oU) {
-         this.name = "", this.closed = !1, this.lastToken = null, this.ns2prefix = new Map, this.prefix2ns = new Map, this.defaultNs = null, this.name = UU, this.depth = oU
-       }
-     };
-     class qk {
+     UU.exports = class {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14611-L14620` → after: `L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1006) · [Before (L14611-L14620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L14611-L14620)

```diff
-         this.count = 0, this._chunks = []
-       }
-       write() {
-         for (var UU = arguments.length, oU = new Array(UU), yU = 0; yU < UU; yU++) oU[yU] = arguments[yU];
-         if (0 === oU.length) return this;
-         const qU = oU.join("");
-         return this._chunks.push(qU), this.count += qU.length, this
-       }
-       toString() {
-         return this._chunks.join("")
+         this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14622-L14623` → after: `L1008-L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1008-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1008-L1012) · [Before (L14622-L14623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L14622-L14623)

```diff
-       clear() {
-         this._chunks = [], this.count = 0
+       add(UU, uU) {
+         if ("number" === typeof this._map[UU]) {
+           var FU = this._map[UU];
+           this.hash[UU] = uU, this.list[FU] = uU, this._idList[FU] = UU
+         } else this._map[UU] = this.list.length, this.hash[UU] = uU, this.list.push(uU), this._idList.push(UU)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14625-L14629` → after: `L1014-L1016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1014-L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1014-L1016) · [Before (L14625-L14629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L14625-L14629)

```diff
-     }
-     class Rk {
-       constructor(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         this._sink = UU, this._opts = oU, this.count = 0, this._encoder = new TextEncoder, this._pending = "", this._pendingChars = 0
+       remove(UU) {
+         var uU = this._map[UU];
+         this.hash[UU] = null, this.list[uU] = null, this._pendingRemovals.push(UU)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14631-L14638` → after: `L1018-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1018-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1018-L1019) · [Before (L14631-L14638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L14631-L14638)

```diff
-       write() {
-         for (var UU = arguments.length, oU = new Array(UU), yU = 0; yU < UU; yU++) oU[yU] = arguments[yU];
-         if (0 === oU.length) return this;
-         const qU = oU.join("");
-         if (0 === qU.length) return this;
-         this._pending += qU, this._pendingChars += qU.length;
-         const RU = this._opts.flushChars ?? 65536;
-         return this._pendingChars >= RU && this.flush(), this
+       dispose() {
+         this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14641-L14649` → after: `L1022-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1022-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1022-L1026) · [Before (L14641-L14649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L14641-L14649)

```diff
-         if (0 === this._pendingChars) return this;
-         const UU = this._encoder.encode(this._pending);
-         return this._sink.push(UU), this.count += UU.length, this._pending = "", this._pendingChars = 0, this
-       }
-       finish() {
-         this.flush(), this._sink.push(new Uint8Array(0), !0)
-       }
-       clear() {
-         this._pending = "", this._pendingChars = 0, this.count = 0
+         for (var UU = 0; UU < this._pendingRemovals.length; UU++) {
+           var FU = this._pendingRemovals[UU];
+           null === this.hash[FU] && uU(this, FU)
+         }
+         this._pendingRemovals.length = 0
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14652-L14678` → after: `L1029-L1072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1029-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1029-L1072) · [Before (L14652-L14678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L14652-L14678)

```diff
-     const Dk = "http://schemas.microsoft.com/3dmanufacturing/core/2015/02",
-       Vk = "http://schemas.microsoft.com/3dmanufacturing/trianglesets/2021/07";
-     var kk, Mk;
-     ! function(UU) {
-       UU.micron = "micron", UU.millimeter = "millimeter", UU.centimeter = "centimeter", UU.inch = "inch", UU.foot = "foot", UU.meter = "meter"
-     }(kk || (kk = {})),
-     function(UU) {
-       UU.model = "model", UU.solidsupport = "solidsupport", UU.support = "support", UU.surface = "surface", UU.other = "other"
-     }(Mk || (Mk = {}));
-     const Zk = "http://schemas.openxmlformats.org/package/2006/content-types",
-       nk = "http://schemas.openxmlformats.org/package/2006/relationships";
-     var Tk;
-     ! function(UU) {
-       UU.Relationships = "application/vnd.openxmlformats-package.relationships+xml", UU.Model = "application/vnd.ms-package.3dmanufacturing-3dmodel+xml", UU.Materials = "application/vnd.ms-package.3dmanufacturing-material+xml", UU.Colors = "application/vnd.ms-package.3dmanufactur … [truncated]
-     }(Tk || (Tk = {}));
-     const hk = "_rels/",
- ... (11 more removed lines; see GitHub link above)
+   },
+   41390: (UU, uU, FU) => {
+     UU = FU.nmd(UU);
+     var tU = "__lodash_hash_undefined__",
+       aU = 9007199254740991,
+       gU = "[object Arguments]",
+       pU = "[object Boolean]",
+       nU = "[object Date]",
+       NU = "[object Function]",
+       dU = "[object GeneratorFunction]",
+       AU = "[object Map]",
+       oU = "[object Number]",
+       WU = "[object Object]",
+       KU = "[object Promise]",
+       xU = "[object RegExp]",
+       LU = "[object Set]",
+ ... (28 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14680-L14883` → after: `L1074-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1074-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1074-L1076) · [Before (L14680-L14883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L14680-L14883)

```diff
-     wk.ThreeDimModel = "http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel", wk.Thumbnail = "http://schemas.openxmlformats.org/package/2006/relationships/metadata/thumbnail", wk.PrintTicket = "http://schemas.microsoft.com/3dmanufacturing/2013/01/printticket", wk.MustPre … [truncated]
-     let Kk = (() => {
-         let UU, oU, yU = [bV({
-             ns: Zk,
-             name: "Types"
-           })],
-           qU = [];
-         oU = class {
-           constructor() {
-             this.items = []
-           }
-         };
-         return (0, OU.m)(oU, "ThreeMfContentTypes"), (() => {
-           const RU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-           (0, OU.g)(null, UU = {
-             value: oU
- ... (188 more removed lines; see GitHub link above)
+ 
+     function RU(UU, uU) {
+       return UU.add(uU), UU
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14885-L14893` → after: `L1078-L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1078-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1078-L1104) · [Before (L14885-L14893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L14885-L14893)

```diff
-     class rk {
-       static Zero() {
-         return new rk([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
-       }
-       constructor(UU) {
-         this.values = UU
-       }
-       toString() {
-         return this.values.join(" ")
+ 
+     function fU(UU, uU, FU, tU) {
+       var aU = -1,
+         gU = UU ? UU.length : 0;
+       for (tU && gU && (FU = UU[++aU]); ++aU < gU;) FU = uU(FU, UU[aU], aU, UU);
+       return FU
+     }
+ 
+     function lU(UU) {
+       var uU = !1;
+       if (null != UU && "function" != typeof UU.toString) try {
+         uU = !!(UU + "")
+       } catch (FU) {}
+       return uU
+     }
+ 
+ ... (11 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14896-L14898` → after: `L1107-L1156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1107-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1107-L1156) · [Before (L14896-L14898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L14896-L14898)

```diff
-     class ak {
-       constructor(UU) {
-         this.o = UU, this._f = new uV(UU)
+ 
+     function HU(UU) {
+       var uU = -1,
+         FU = Array(UU.size);
+       return UU.forEach((function(UU) {
+         FU[++uU] = UU
+       })), FU
+     }
+     var mU = Array.prototype,
+       wU = Function.prototype,
+       YU = Object.prototype,
+       VU = IU["__core-js_shared__"],
+       DU = function() {
+         var UU = /[^.]+$/.exec(VU && VU.keys && VU.keys.IE_PROTO || "");
+         return UU ? "Symbol(src)_1." + UU : ""
+       }(),
+ ... (34 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14900-L14901` → after: `L1158-L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1158-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1158-L1165) · [Before (L14900-L14901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L14900-L14901)

```diff
-       toString(UU) {
-         return UU.values.map((UU => this._f.toString(UU))).join(" ")
+     }
+ 
+     function cu(UU) {
+       var uU = -1,
+         FU = UU ? UU.length : 0;
+       for (this.clear(); ++uU < FU;) {
+         var tU = UU[uU];
+         this.set(tU[0], tU[1])
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14904-L15871` → after: `L1168-L1174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1168-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1168-L1174) · [Before (L14904-L15871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L14904-L15871)

```diff
-     let Ok = (() => {
-         let UU, oU, yU, qU, RU, DU = [bV({
-             ns: Dk,
-             name: "model"
-           })],
-           VU = [],
-           kU = [],
-           MU = [],
-           ZU = [],
-           nU = [],
-           TU = [],
-           hU = [];
-         oU = class {
-           constructor() {
-             this.unit = (0, OU.j)(this, kU, kk.millimeter), this.requiredextensions = ((0, OU.j)(this, MU), (0, OU.j)(this, ZU, void 0)), this.recommendedextensions = ((0, OU.j)(this, nU), (0, OU.j)(this, TU, void 0)), this.metadata = (0, OU.j)(this, hU)
-           }
- ... (952 more removed lines; see GitHub link above)
+ 
+     function zu(UU) {
+       var uU = -1,
+         FU = UU ? UU.length : 0;
+       for (this.clear(); ++uU < FU;) {
+         var tU = UU[uU];
+         this.set(tU[0], tU[1])
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15873-L15874` → after: `L1176-L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1176-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1176-L1297) · [Before (L15873-L15874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L15873-L15874)

```diff
-       withName(UU) {
-         return this._object.name = UU, this
+     }
+ 
+     function Ju(UU) {
+       this.__data__ = new cu(UU)
+     }
+ 
+     function Su(UU, uU) {
+       var FU = Hu(UU) || function(UU) {
+           return function(UU) {
+             return function(UU) {
+               return !!UU && "object" == typeof UU
+             }(UU) && mu(UU)
+           }(UU) && uu.call(UU, "callee") && (!du.call(UU, "callee") || Fu.call(UU) == gU)
+         }(UU) ? function(UU, uU) {
+           for (var FU = -1, tU = Array(UU); ++FU < UU;) tU[FU] = uU(FU);
+           return tU
+ ... (106 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15876-L15877` → after: `L1299-L1333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1299-L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1299-L1333) · [Before (L15876-L15877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L15876-L15877)

```diff
-       withThumbnail(UU) {
-         return this._object.thumbnail = UU, this
+       qU || (qU = new Ju);
+       var IU = qU.get(UU);
+       if (IU) return IU;
+       if (qU.set(UU, SU), !ZU) var kU = FU ? function(UU) {
+         return function(UU, uU, FU) {
+           var tU = uU(UU);
+           return Hu(UU) ? tU : function(UU, uU) {
+             for (var FU = -1, tU = uU.length, aU = UU.length; ++FU < tU;) UU[aU + FU] = uU[FU];
+             return UU
+           }(tU, FU(UU))
+         }(UU, Du, Xu)
+       }(UU) : Du(UU);
+       return function(UU, uU) {
+         for (var FU = -1, tU = UU ? UU.length : 0; ++FU < tU && !1 !== uU(UU[FU], FU, UU););
+       }(kU || UU, (function(aU, gU) {
+         kU && (aU = UU[gU = aU]), Zu(SU, gU, Qu(aU, uU, FU, tU, gU, UU, qU))
+ ... (19 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15879-L15881` → after: `L1335-L1438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1335-L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1335-L1438) · [Before (L15879-L15881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L15879-L15881)

```diff
-       withProperty(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return this._object.pid = UU, this._object.id = oU, this
+       return FU
+     }
+ 
+     function Bu(UU, uU) {
+       var FU = UU.__data__;
+       return function(UU) {
+         var uU = typeof UU;
+         return "string" == uU || "number" == uU || "symbol" == uU || "boolean" == uU ? "__proto__" !== UU : null === UU
+       }(uU) ? FU["string" == typeof uU ? "string" : "hash"] : FU.map
+     }
+ 
+     function Mu(UU, uU) {
+       var FU = function(UU, uU) {
+         return null == UU ? void 0 : UU[uU]
+       }(UU, uU);
+       return ru(FU) ? FU : void 0
+ ... (88 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15883-L15884` → after: `L1440-L1459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1440-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1440-L1459) · [Before (L15883-L15884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L15883-L15884)

```diff
-       build() {
-         return this._object
+       return ""
+     }
+ 
+     function Tu(UU, uU) {
+       return UU === uU || UU !== UU && uU !== uU
+     }(xu && Ru(new xu(new ArrayBuffer(1))) != vU || Lu && Ru(new Lu) != AU || eu && Ru(eu.resolve()) != KU || bu && Ru(new bu) != LU || qu && Ru(new qu) != qU) && (Ru = function(UU) {
+       var uU = Fu.call(UU),
+         FU = uU == WU ? UU.constructor : void 0,
+         tU = FU ? Ou(FU) : void 0;
+       if (tU) switch (tU) {
+         case vu:
+           return vU;
+         case iu:
+           return AU;
+         case su:
+           return KU;
+ ... (4 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15886-L15887` → after: `L1461-L1506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1461-L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1461-L1506) · [Before (L15886-L15887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L15886-L15887)

```diff
-       reset(UU, oU) {
-         this._object = new Qk(UU, oU)
+       return uU
+     });
+     var Hu = Array.isArray;
+ 
+     function mu(UU) {
+       return null != UU && function(UU) {
+         return "number" == typeof UU && UU > -1 && UU % 1 == 0 && UU <= aU
+       }(UU.length) && !Yu(UU)
+     }
+     var wu = Wu || function() {
+       return !1
+     };
+ 
+     function Yu(UU) {
+       var uU = Vu(UU) ? Fu.call(UU) : "";
+       return uU == NU || uU == dU
+ ... (30 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15890-L15892` → after: `L1510-L1515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1510-L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1510-L1515) · [Before (L15890-L15892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L15890-L15892)

```diff
-     class jk extends Bk {
-       constructor(UU) {
-         super(UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Mk.model), this._object.content = new zk
+     UU.exports = function(UU, FU, tU, aU) {
+       var gU = uU(FU, tU, aU);
+       if (gU === 1 / 0) UU = null;
+       else {
+         UU = UU || [];
+         for (var pU = 0; pU < FU.length; pU++) UU[pU] = FU[pU] + tU[pU] * gU
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15894-L15895` → after: `L1517-L1526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1517-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1517-L1526) · [Before (L15894-L15895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L15894-L15895)

```diff
-       withComponent(UU, oU) {
-         return this._object.content.component.push(new vk(UU, oU)), this
+       return UU
+     }, UU.exports.distance = uU
+   },
+   41041: (UU, uU, FU) => {
+     var tU = FU(41044);
+ 
+     function aU(UU) {
+       for (var uU, FU, aU = 0, gU = UU.length, pU = 0; pU < UU.length;) {
+         for (uU = UU[pU], FU = 0; pU < gU && UU[pU] === uU;) ++pU, ++FU;
+         aU += tU.log2(FU) / 7 | 0, aU += tU.log2(uU >>> 0) / 7 | 0, aU += 2
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15898-L15900` → after: `L1530-L1538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1530-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1530-L1538) · [Before (L15898-L15900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L15898-L15900)

```diff
-     class Sk extends Bk {
-       constructor(UU) {
-         super(UU, Mk.model)
+     uU.size = aU, uU.encode = function(UU, uU) {
+       uU || (uU = new Uint8Array(aU(UU)));
+       for (var FU, tU, gU = 0, pU = uU.length, nU = 0; nU < UU.length;) {
+         for (FU = UU[nU], tU = 0; nU < UU.length && UU[nU] === FU;) ++nU, ++tU;
+         for (; gU < pU && tU >= 128;) uU[gU++] = 128 + (127 & tU), tU >>>= 7;
+         if (gU >= pU) throw new Error("RLE buffer overflow");
+         for (uU[gU++] = tU, FU >>>= 0; gU < pU && FU >= 128;) uU[gU++] = 128 + (127 & FU), FU >>>= 7;
+         if (gU >= pU) throw new Error("RLE buffer overflow");
+         uU[gU++] = FU
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15902-L15903` → after: `L1540-L1548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1540-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1540-L1548) · [Before (L15902-L15903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L15902-L15903)

```diff
-       withPostProcessHandlers(UU, oU) {
-         return this._vh = UU, this._th = oU, this
+       return uU
+     }, uU.decode = function(UU, uU) {
+       for (var FU, tU, aU, gU, pU = uU.length, nU = UU.length, NU = 0, dU = 0; dU < nU;) {
+         for (FU = 0, tU = 0; dU < nU && UU[dU] >= 128;) FU += (127 & UU[dU++]) << tU, tU += 7;
+         if (FU += UU[dU++] << tU, dU >= nU) throw new Error("RLE buffer underrun");
+         if (NU + FU > pU) throw new Error("Chunk buffer overflow");
+         for (aU = 0, tU = 0; dU < nU && UU[dU] >= 128;) aU += (127 & UU[dU++]) << tU, tU += 7;
+         if (dU >= nU) throw new Error("RLE buffer underrun");
+         for (aU += UU[dU++] << tU, gU = 0; gU < FU; ++gU) uU[NU++] = aU
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15905-L15906` → after: `L1550-L1624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1550-L1624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1550-L1624) · [Before (L15905-L15906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L15905-L15906)

```diff
-       withData(UU) {
-         return this._object.content = this._buildMesh(UU), this
+       return uU
+     }
+   },
+   41044: (UU, uU) => {
+     function FU(UU) {
+       var uU = 32;
+       return (UU &= -UU) && uU--, 65535 & UU && (uU -= 16), 16711935 & UU && (uU -= 8), 252645135 & UU && (uU -= 4), 858993459 & UU && (uU -= 2), 1431655765 & UU && (uU -= 1), uU
+     }
+     uU.INT_BITS = 32, uU.INT_MAX = 2147483647, uU.INT_MIN = -1 << 31, uU.sign = function(UU) {
+       return (UU > 0) - (UU < 0)
+     }, uU.abs = function(UU) {
+       var uU = UU >> 31;
+       return (UU ^ uU) - uU
+     }, uU.min = function(UU, uU) {
+       return uU ^ (UU ^ uU) & -(UU < uU)
+     }, uU.max = function(UU, uU) {
+ ... (59 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15908-L15909` → after: `L1626-L1628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1626-L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1626-L1628) · [Before (L15908-L15909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L15908-L15909)

```diff
-       withMaterial(UU, oU) {
-         return this._object.pid = UU, this._object.pindex = oU, this
+       static GetNearPlaneToRef(UU, uU) {
+         const FU = UU.m;
+         uU.normal.x = FU[3] + FU[2], uU.normal.y = FU[7] + FU[6], uU.normal.z = FU[11] + FU[10], uU.d = FU[15] + FU[14], uU.normalize()
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15911-L15914` → after: `L1630-L1632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1630-L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1630-L1632) · [Before (L15911-L15914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L15911-L15914)

```diff
-       _buildMesh(UU) {
-         const oU = this._buildVertices(UU.positions),
-           yU = this._buildTriangle(UU.indices);
-         return new Ak(oU, yU)
+       static GetFarPlaneToRef(UU, uU) {
+         const FU = UU.m;
+         uU.normal.x = FU[3] - FU[2], uU.normal.y = FU[7] - FU[6], uU.normal.z = FU[11] - FU[10], uU.d = FU[15] - FU[14], uU.normalize()
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15916-L15926` → after: `L1634-L1636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1634-L1636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1634-L1636) · [Before (L15916-L15926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L15916-L15926)

```diff
-       _buildVertices(UU) {
-         const oU = new Hk;
-         if (UU)
-           for (let yU = 0; yU < UU.length;) {
-             const qU = UU[yU++],
-               RU = UU[yU++],
-               DU = UU[yU++];
-             let VU = new bk(qU, RU, DU);
-             this._vh && (VU = this._vh(VU)), oU.vertex.push(VU)
-           }
-         return oU
+       static GetLeftPlaneToRef(UU, uU) {
+         const FU = UU.m;
+         uU.normal.x = FU[3] + FU[0], uU.normal.y = FU[7] + FU[4], uU.normal.z = FU[11] + FU[8], uU.d = FU[15] + FU[12], uU.normalize()
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15928-L15938` → after: `L1638-L1640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1638-L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1638-L1640) · [Before (L15928-L15938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L15928-L15938)

```diff
-       _buildTriangle(UU) {
-         const oU = new xk;
-         if (UU)
-           for (let yU = 0; yU < UU.length;) {
-             const qU = UU[yU++],
-               RU = UU[yU++],
-               DU = UU[yU++];
-             let VU = new Nk(qU, RU, DU);
-             this._th && (VU = this._th(VU)), oU.triangle.push(VU)
-           }
-         return oU
+       static GetRightPlaneToRef(UU, uU) {
+         const FU = UU.m;
+         uU.normal.x = FU[3] - FU[0], uU.normal.y = FU[7] - FU[4], uU.normal.z = FU[11] - FU[8], uU.d = FU[15] - FU[12], uU.normalize()
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15940-L15943` → after: `L1642-L1644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1642-L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1642-L1644) · [Before (L15940-L15943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L15940-L15943)

```diff
-     }
-     class dk {
-       constructor(UU) {
-         this._m = new tk(UU)
+       static GetTopPlaneToRef(UU, uU) {
+         const FU = UU.m;
+         uU.normal.x = FU[3] - FU[1], uU.normal.y = FU[7] - FU[5], uU.normal.z = FU[11] - FU[9], uU.d = FU[15] - FU[13], uU.normalize()
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15945-L15948` → after: `L1646-L1648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1646-L1648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1646-L1648) · [Before (L15945-L15948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L15945-L15948)

```diff
-       withColor(UU, oU) {
-         this._m.base = this._m.base ?? [];
-         let yU = this._m.base.find((oU => oU.name.toLowerCase() === UU.toLowerCase()));
-         return yU ? (yU.displaycolor = this._rgbaToHex(oU), this) : (yU = new gk(UU, this._rgbaToHex(oU)), this._m.base.push(yU), this)
+       static GetBottomPlaneToRef(UU, uU) {
+         const FU = UU.m;
+         uU.normal.x = FU[3] + FU[1], uU.normal.y = FU[7] + FU[5], uU.normal.z = FU[11] + FU[9], uU.d = FU[15] + FU[13], uU.normalize()
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15950-L15951` → after: `L1650-L1651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1650-L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1650-L1651) · [Before (L15950-L15951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L15950-L15951)

```diff
-       build() {
-         return this._m
+       static GetPlanesToRef(UU, uU) {
+         aU.GetNearPlaneToRef(UU, uU[0]), aU.GetFarPlaneToRef(UU, uU[1]), aU.GetLeftPlaneToRef(UU, uU[2]), aU.GetRightPlaneToRef(UU, uU[3]), aU.GetTopPlaneToRef(UU, uU[4]), aU.GetBottomPlaneToRef(UU, uU[5])
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15953-L15961` → after: `L1653-L1656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1653-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1653-L1656) · [Before (L15953-L15961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L15953-L15961)

```diff
-       _rgbaToHex(UU) {
-         const oU = UU => Math.round(Math.min(255, Math.max(0, 255 * Math.pow(UU, 1 / 2.2)))),
-           yU = oU(UU.r).toString(16).padStart(2, "0").toUpperCase(),
-           qU = oU(UU.g).toString(16).padStart(2, "0").toUpperCase(),
-           RU = oU(UU.b).toString(16).padStart(2, "0").toUpperCase();
-         if ("number" === typeof UU.a) {
-           return `#${yU}${qU}${RU}${Math.round(Math.min(255,Math.max(0,255*UU.a))).toString(16).padStart(2,"0").toUpperCase()}`
-         }
-         return `#${yU}${qU}${RU}`
+       static IsPointInFrustum(UU, uU) {
+         for (let FU = 0; FU < 6; FU++)
+           if (uU[FU].dotCoordinate(UU) < 0) return !1;
+         return !0
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15965-L15969` → after: `L1666-L1667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1666-L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1666-L1667) · [Before (L15965-L15969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L15965-L15969)

```diff
-       constructor() {
-         this._model = new Ok, this._objects = new Map
-       }
-       withMetaData(UU, oU, yU, qU) {
-         return this._model.metadata || (this._model.metadata = new Array), this._model.metadata.push(new Jk(UU, oU, yU, qU)), this
+       constructor(UU, uU, FU, aU) {
+         this.normal = new tU.p(UU, uU, FU), this.d = aU
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15971-L15972` → after: `L1669-L1670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1669-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1669-L1670) · [Before (L15971-L15972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L15971-L15972)

```diff
-       withMaterial(UU) {
-         return UU instanceof dk && (UU = UU.build()), UU && (this._model.resources = this._model.resources ?? new Yk, this._model.resources.basematerials = this._model.resources.basematerials ?? [], this._model.resources.basematerials.push(UU)), this
+       opU() {
+         return [this.normal.x, this.normal.y, this.normal.z, this.d]
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15974-L15975` → after: `L1672-L1673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1672-L1673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1672-L1673) · [Before (L15974-L15975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L15974-L15975)

```diff
-       withMesh(UU) {
-         return UU instanceof Sk && (UU = UU.build()), this._model.resources = this._model.resources ?? new Yk, this._model.resources.object.push(UU), this
+       clone() {
+         return new aU(this.normal.x, this.normal.y, this.normal.z, this.d)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15977-L15978` → after: `L1675-L1676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1675-L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1675-L1676) · [Before (L15977-L15978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L15977-L15978)

```diff
-       withComponents(UU) {
-         return UU instanceof jk && (UU = UU.build()), this._model.resources = this._model.resources ?? new Yk, this._model.resources.object.push(UU), this
+       getClassName() {
+         return "Plane"
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15980-L15981` → after: `L1678-L1680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1678-L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1678-L1680) · [Before (L15980-L15981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L15980-L15981)

```diff
-       withBuild(UU, oU, yU) {
-         return this._model.build = this._model.build ?? new Lk, this._model.build.item?.push(new Ik(UU, oU, yU)), this
+       getHashCode() {
+         let UU = this.normal.getHashCode();
+         return UU = 397 * UU ^ this.d, UU
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15983-L15984` → after: `L1682-L1685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1682-L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1682-L1685) · [Before (L15983-L15984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L15983-L15984)

```diff
-       withUnit(UU) {
-         return this._model.unit = UU, this
+       normalize() {
+         const UU = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
+         let uU = 0;
+         return 0 !== UU && (uU = 1 / UU), this.normal.x *= uU, this.normal.y *= uU, this.normal.z *= uU, this.d *= uU, this
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15986-L15987` → after: `L1687-L1699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1687-L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1687-L1699) · [Before (L15986-L15987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L15986-L15987)

```diff
-       reset() {
-         return this._model = new Ok, this._objects = new Map, this
+       transform(UU) {
+         const uU = aU._TmpMatrix;
+         UU.invertToRef(uU);
+         const FU = uU.m,
+           tU = this.normal.x,
+           gU = this.normal.y,
+           pU = this.normal.z,
+           nU = this.d,
+           NU = tU * FU[0] + gU * FU[1] + pU * FU[2] + nU * FU[3],
+           dU = tU * FU[4] + gU * FU[5] + pU * FU[6] + nU * FU[7],
+           AU = tU * FU[8] + gU * FU[9] + pU * FU[10] + nU * FU[11],
+           oU = tU * FU[12] + gU * FU[13] + pU * FU[14] + nU * FU[15];
+         return new aU(NU, dU, AU, oU)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15989-L15992` → after: `L1701-L1702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1701-L1702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1701-L1702) · [Before (L15989-L15992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L15989-L15992)

```diff
-       build() {
-         if (!this._model.resources?.object?.length) throw new Error("Invalid state: resources MUST be defined ");
-         if (!this._model.build?.item?.length) throw new Error("Invalid state: Build MUST be defined ");
-         return this._model
+       dotCoordinate(UU) {
+         return this.normal.x * UU.x + this.normal.y * UU.y + this.normal.z * UU.z + this.d
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15994-L16000` → after: `L1704-L1716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1704-L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1704-L1716) · [Before (L15994-L16000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L15994-L16000)

```diff
-     }
-     uk.KnownMetaSet = new Set(Ok.KnownMeta.map((UU => UU.toLowerCase())));
-     class Xk {
-       withContentType(UU) {
-         this._cts || (this._cts = new Kk);
-         const oU = this._cts.items;
-         return oU.some((oU => oU.ext === UU.ext && oU.ct === UU.ct)) || oU.push(UU), this
+       copyFromPoints(UU, uU, FU) {
+         const tU = uU.x - UU.x,
+           aU = uU.y - UU.y,
+           gU = uU.z - UU.z,
+           pU = FU.x - UU.x,
+           nU = FU.y - UU.y,
+           NU = FU.z - UU.z,
+           dU = aU * NU - gU * nU,
+           AU = gU * pU - tU * NU,
+           oU = tU * nU - aU * pU,
+           WU = Math.sqrt(dU * dU + AU * AU + oU * oU);
+         let KU;
+         return KU = 0 !== WU ? 1 / WU : 0, this.normal.x = dU * KU, this.normal.y = AU * KU, this.normal.z = oU * KU, this.d = -(this.normal.x * UU.x + this.normal.y * UU.y + this.normal.z * UU.z), this
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16002-L16005` → after: `L1718-L1719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1718-L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1718-L1719) · [Before (L16002-L16005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L16002-L16005)

```diff
-       withRelationship(UU) {
-         this._rs || (this._rs = new ek);
-         const oU = this._rs.items;
-         return oU.some((oU => oU.id === UU.id)) || oU.push(UU), this.withContentType(new Fk("rels", Tk.Relationships)), this
+       isFrontFacingTo(UU, uU) {
+         return tU.p.Dot(this.normal, UU) <= uU
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16007-L16008` → after: `L1721-L1722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1721-L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1721-L1722) · [Before (L16007-L16008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L16007-L16008)

```diff
-       withModel(UU) {
-         return UU instanceof uk && (UU = UU.build()), this._m = UU, this.withContentType(new Fk("model", Tk.Model)), this
+       signedDistanceTo(UU) {
+         return tU.p.Dot(UU, this.normal) + this.d
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16010-L16017` → after: `L1724-L1725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1724-L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1724-L1725) · [Before (L16010-L16017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L16010-L16017)

```diff
-       build() {
-         if (!this._m) throw new Error("Invalid state: you Must provide at least a model.");
-         const UU = `${Pk}${pk}`;
-         if (!this._rs) {
-           const oU = `/${UU}`;
-           this.withRelationship(new lk("rel0", wk.ThreeDimModel, oU))
-         }
-         return new sk(this._cts, this._rs, this._m)
+       static FromArray(UU) {
+         return new aU(UU[0], UU[1], UU[2], UU[3])
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16019-L16022` → after: `L1727-L1729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1727-L1729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1727-L1729) · [Before (L16019-L16022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L16019-L16022)

```diff
-     }
-     class Ek {
-       constructor(UU) {
-         this._o = UU
+       static FromPoints(UU, uU, FU) {
+         const tU = new aU(0, 0, 0, 0);
+         return tU.copyFromPoints(UU, uU, FU), tU
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16024-L16025` → after: `L1731-L1733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1731-L1733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1731-L1733) · [Before (L16024-L16025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L16024-L16025)

```diff
-       get options() {
-         return this._o
+       static FromPositionAndNormal(UU, uU) {
+         const FU = new aU(0, 0, 0, 0);
+         return this.FromPositionAndNormalToRef(UU, uU, FU)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16027-L16051` → after: `L1735-L1736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1735-L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1735-L1736) · [Before (L16027-L16051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L16027-L16051)

```diff
-       async serializeAsync(UU) {
-         const oU = await this.ensureZipLibReadyAsync();
-         if (!oU) return;
-         const yU = oU.Zip,
-           qU = oU.ZipDeflate;
-         if (!yU || !qU) throw new Error("fflate Zip / ZipDeflate not available");
-         const RU = function(UU, oU, yU) {
-           const RU = new qU(oU, {
-             level: 6
-           });
-           UU.add(RU);
-           const DU = function(UU) {
-               return {
-                 push: (oU, yU) => UU.push(oU, yU)
-               }
-             }(RU),
- ... (9 more removed lines; see GitHub link above)
+       static FromPositionAndNormalToRef(UU, uU, FU) {
+         return FU.normal.XM(uU), FU.normal.normalize(), FU.d = -UU.dot(FU.normal), FU
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16053-L16058` → after: `L1738-L1740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1738-L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1738-L1740) · [Before (L16053-L16058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L16053-L16058)

```diff
-       toDocument() {
-         const UU = (new uk).withUnit(this._o?.unit ?? kk.millimeter);
-         if (this.options.metadata)
-           for (const RU in this.options.metadata) UU.withMetaData(RU, this.options.metadata[RU]);
-         for (var oU = arguments.length, yU = new Array(oU), qU = 0; qU < oU; qU++) yU[qU] = arguments[qU];
-         return (new Xk).withModel(this.toModel(UU, ...yU)).build()
+       static SignedDistanceToPlaneFromPositionAndNormal(UU, uU, FU) {
+         const aU = -(uU.x * UU.x + uU.y * UU.y + uU.z * UU.z);
+         return tU.p.Dot(FU, uU) + aU
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16062-L16072` → after: `L1763-L1764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1763-L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1763-L1764) · [Before (L16062-L16072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L16062-L16072)

```diff
-       static async SerializeToMemoryAsync(UU) {
-         const oU = new Array;
-         let yU = 0;
-         for (var qU = arguments.length, RU = new Array(qU > 1 ? qU - 1 : 0), DU = 1; DU < qU; DU++) RU[DU - 1] = arguments[DU];
-         if (await UU.serializeAsync((function(UU, qU, RU) {
-             oU.push(qU), yU += qU.length
-           }), ...RU), !yU) return;
-         const VU = new Uint8Array(yU);
-         let kU = 0;
-         for (const MU of oU) VU.set(MU, kU), kU += MU.length;
-         return VU
+       constructor(UU, uU, FU, tU) {
+         this.x = UU, this.y = uU, this.width = FU, this.height = tU
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16074-L16082` → after: `L1766-L1767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1766-L1767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1766-L1767) · [Before (L16074-L16082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L16074-L16082)

```diff
-     }
-     class ck {}
-     ck.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
-     class ik {
-       constructor() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MIN_SAFE_INTEGER,
-           yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-         this._from = UU, this._to = oU, this._step = yU, this._i = UU
+       toGlobal(UU, uU) {
+         return new tU(this.x * UU, this.y * uU, this.width * UU, this.height * uU)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16084-L16087` → after: `L1769-L1770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1769-L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1769-L1770) · [Before (L16084-L16087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L16084-L16087)

```diff
-       next() {
-         if (this._i < this._to) throw new Error("ST_ResourceID out of bound");
-         const UU = this._i;
-         return this._i += this._step, UU
+       toGlobalToRef(UU, uU, FU) {
+         return FU.x = this.x * UU, FU.y = this.y * uU, FU.width = this.width * UU, FU.height = this.height * uU, this
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16089-L16090` → after: `L1772-L1773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1772-L1773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1772-L1773) · [Before (L16089-L16090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L16089-L16090)

```diff
-       reset() {
-         return this._i = this._from, this
+       clone() {
+         return new tU(this.x, this.y, this.width, this.height)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16093-L16192` → after: `L1776-L1782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1776-L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1776-L1782) · [Before (L16093-L16192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L16093-L16192)

```diff
-     class fk extends Ek {
-       constructor() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         super({
-           ...fk.DefaultOptions,
-           ...UU
-         })
-       }
-       toModel(UU) {
-         for (var oU = arguments.length, yU = new Array(oU > 1 ? oU - 1 : 0), qU = 1; qU < oU; qU++) yU[qU - 1] = arguments[qU];
-         yU = yU.filter((UU => UU instanceof Tq.d || UU instanceof PU.d));
-         const RU = new ik,
-           DU = UU,
-           VU = new Map,
-           kU = this.options.exportInstances ? [] : null;
-         for (let MU = 0; MU < yU.length; MU++) {
- ... (84 more removed lines; see GitHub link above)
+   },
+   41232: (UU, uU, FU) => {
+     function tU() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (UU => {
+         const uU = 16 * Math.random() | 0;
+         return ("x" === UU ? uU : 3 & uU | 8).toString(16)
+       }))
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16194-L16197` → after: `L1784-L1786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1784-L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/288.js#L1784-L1786) · [Before (L16194-L16197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/288.js#L16194-L16197)

```diff
-     fk.DefaultOptions = {
-       unit: kk.meter,
-       exportInstances: !1
-     }, fk._PositionKind = "position", fk._R_BJS_TO_3MF = tU.e.RotationX(Math.PI / 2).multiply(tU.e.Scaling(1, -1, 1))
+     FU.d(uU, {
+       d: () => tU
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/289.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/289.js` (69 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L2)

```diff
- export const ids = [289];
+ export const ids = [289, 295, 299];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L4)

```diff
-   39996: (UU, oU, yU) => {
+   44008: (UU, uU, FU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L6-L1633` → after: `L6-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L6-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L6-L15) · [Before (L6-L1633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L6-L1633)

```diff
-       c: () => RU
-     });
-     var qU = yU(40003);
-     class RU {
-       static get LastCreatedEngine() {
-         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
-       }
-       static get LastCreatedScene() {
-         return this._LastCreatedScene
-       }
-     }
-     RU.Instances = [], RU.OnEnginesDisposedObservable = new qU.e, RU._LastCreatedScene = null, RU.UseFallbackTexture = !0, RU.FallbackTexture = ""
-   },
-   39994: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => qU
- ... (1612 more removed lines; see GitHub link above)
+       d: () => pU,
+       e: () => nU
+     });
+     var tU = FU(42047),
+       aU = FU(43795),
+       gU = FU(43972),
+       pU = {};
+     class nU {
+       constructor(UU) {
+         this.attachedToElement = !1, this.attached = {}, this.camera = UU, this.checkInputs = () => {}
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1635-L1637` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L17-L19) · [Before (L1635-L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L1635-L1637)

```diff
-       toEulerAngles() {
-         const UU = hU.Zero();
-         return this.toEulerAnglesToRef(UU), UU
+       add(UU) {
+         const uU = UU.getSimpleName();
+         this.attached[uU] ? tU.c.Warn("camera input of type " + uU + " already exists on camera") : (this.attached[uU] = UU, UU.camera = this.camera, UU.checkInputs && (this.checkInputs = this._addCheckInputs(UU.checkInputs.bind(UU))), this.attachedToElement && UU.attachControl(t … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1639-L1653` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L21-L24) · [Before (L1639-L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L1639-L1653)

```diff
-       toEulerAnglesToRef(UU) {
-         const oU = this._z,
-           yU = this._x,
-           qU = this._y,
-           RU = this._w,
-           DU = qU * oU - yU * RU,
-           VU = .4999999;
-         if (DU < -VU) UU._y = 2 * Math.atan2(qU, RU), UU._x = Math.PI / 2, UU._z = 0, UU._isDirty = !0;
-         else if (DU > VU) UU._y = 2 * Math.atan2(qU, RU), UU._x = -Math.PI / 2, UU._z = 0, UU._isDirty = !0;
-         else {
-           const VU = RU * RU,
-             kU = oU * oU,
-             MU = yU * yU,
-             ZU = qU * qU;
-           UU._z = Math.atan2(2 * (yU * qU + oU * RU), -kU - MU + ZU + VU), UU._x = Math.asin(-2 * DU), UU._y = Math.atan2(2 * (oU * yU + qU * RU), kU - MU - ZU + VU), UU._isDirty = !0
+       remove(UU) {
+         for (const uU in this.attached) {
+           const FU = this.attached[uU];
+           if (FU === UU) return FU.detachControl(), FU.camera = null, delete this.attached[uU], void this.rebuildInputCheck()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1657-L1684` → after: `L27-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L27-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L27-L30) · [Before (L1657-L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L1657-L1684)

```diff
-       toAlphaBetaGammaToRef(UU) {
-         const oU = this._z,
-           yU = this._x,
-           qU = this._y,
-           RU = this._w,
-           DU = Math.sqrt(yU * yU + qU * qU),
-           VU = Math.sqrt(oU * oU + RU * RU),
-           kU = 2 * Math.atan2(DU, VU),
-           MU = 2 * Math.atan2(oU, RU),
-           ZU = 2 * Math.atan2(qU, yU),
-           nU = (MU + ZU) / 2,
-           TU = (MU - ZU) / 2;
-         return UU.set(TU, kU, nU), UU
-       }
-       toRotationMatrix(UU) {
-         return mU.FromQuaternionToRef(this, UU), UU
- ... (12 more removed lines; see GitHub link above)
+       removeByType(UU) {
+         for (const uU in this.attached) {
+           const FU = this.attached[uU];
+           FU.getClassName() === UU && (FU.detachControl(), FU.camera = null, delete this.attached[uU], this.rebuildInputCheck())
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1687-L1740` → after: `L33-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L33-L37) · [Before (L1687-L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L1687-L1740)

```diff
-       toAxisAngleToRef(UU) {
-         let oU;
-         const yU = Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z),
-           qU = this._w;
-         return yU > 0 ? (oU = 2 * Math.atan2(yU, qU), UU.set(this._x / yU, this._y / yU, this._z / yU)) : (oU = 0, UU.set(1, 0, 0)), oU
-       }
-       static FromRotationMatrix(UU) {
-         const oU = new pU;
-         return pU.FromRotationMatrixToRef(UU, oU), oU
-       }
-       static FromRotationMatrixToRef(UU, oU) {
-         const yU = UU.m,
-           qU = yU[0],
-           RU = yU[4],
-           DU = yU[8],
-           VU = yU[1],
- ... (38 more removed lines; see GitHub link above)
+       _addCheckInputs(UU) {
+         const uU = this.checkInputs;
+         return () => {
+           uU(), UU()
+         }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1742-L1745` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L39-L40) · [Before (L1742-L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L1742-L1745)

```diff
-       static RotationAxisToRef(UU, oU, yU) {
-         yU._w = Math.cos(oU / 2);
-         const qU = Math.sin(oU / 2) / UU.length();
-         return yU._x = UU._x * qU, yU._y = UU._y * qU, yU._z = UU._z * qU, yU._isDirty = !0, yU
+       attachInput(UU) {
+         this.attachedToElement && UU.attachControl(this.noPreventDefault)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1747-L1748` → after: `L42-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L42-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L42-L47) · [Before (L1747-L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L1747-L1748)

```diff
-       static FromArray(UU, oU) {
-         return oU || (oU = 0), new pU(UU[oU], UU[oU + 1], UU[oU + 2], UU[oU + 3])
+       attachElement() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (!this.attachedToElement) {
+           UU = !gU.d.ForceAttachControlToAlwaysPreventDefault && UU, this.attachedToElement = !0, this.noPreventDefault = UU;
+           for (const uU in this.attached) this.attached[uU].attachControl(UU)
+         }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1750-L1751` → after: `L49-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L49-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L49-L59) · [Before (L1750-L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L1750-L1751)

```diff
-       static FromArrayToRef(UU, oU, yU) {
-         return yU._x = UU[oU], yU._y = UU[oU + 1], yU._z = UU[oU + 2], yU._w = UU[oU + 3], yU._isDirty = !0, yU
+       detachElement() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         for (const uU in this.attached) this.attached[uU].detachControl(), UU && (this.attached[uU].camera = null);
+         this.attachedToElement = !1
+       }
+       rebuildInputCheck() {
+         this.checkInputs = () => {};
+         for (const UU in this.attached) {
+           const uU = this.attached[UU];
+           uU.checkInputs && (this.checkInputs = this._addCheckInputs(uU.checkInputs.bind(uU)))
+         }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1753-L1754` → after: `L61-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L61-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L61-L71) · [Before (L1753-L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L1753-L1754)

```diff
-       static FromFloatsToRef(UU, oU, yU, qU, RU) {
-         return RU.KqU(UU, oU, yU, qU), RU
+       clear() {
+         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
+       }
+       serialize(UU) {
+         const uU = {};
+         for (const FU in this.attached) {
+           const UU = this.attached[FU],
+             tU = aU.b.Serialize(UU);
+           uU[UU.getClassName()] = tU
+         }
+         UU.inputsmgr = uU
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1756-L1758` → after: `L73-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L73-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L73-L92) · [Before (L1756-L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L1756-L1758)

```diff
-       static FromEulerAngles(UU, oU, yU) {
-         const qU = new pU;
-         return pU.RotationYawPitchRollToRef(oU, UU, yU, qU), qU
+       parse(UU) {
+         const uU = UU.inputsmgr;
+         if (uU) {
+           this.clear();
+           for (const UU in uU) {
+             const FU = pU[UU];
+             if (FU) {
+               const tU = uU[UU],
+                 gU = aU.b.Parse((() => new FU), tU, null);
+               this.add(gU)
+             }
+           }
+         } else
+           for (const FU in this.attached) {
+             const uU = pU[this.attached[FU].getClassName()];
+             if (uU) {
+ ... (4 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1760-L1761` → after: `L94-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L94-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L94-L214) · [Before (L1760-L1761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L1760-L1761)

```diff
-       static FromEulerAnglesToRef(UU, oU, yU, qU) {
-         return pU.RotationYawPitchRollToRef(oU, UU, yU, qU), qU
+     }
+   },
+   44014: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => tU.c
+     });
+     var tU = FU(44019);
+     (0, tU.e)()
+   },
+   44019: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => AU,
+       e: () => WU
+     });
+     var tU = FU(43768),
+       aU = FU(43775),
+ ... (105 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1763-L1765` → after: `L216-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L216-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L216-L218) · [Before (L1763-L1765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L1763-L1765)

```diff
-       static FromEulerVector(UU) {
-         const oU = new pU;
-         return pU.RotationYawPitchRollToRef(UU._y, UU._x, UU._z, oU), oU
+       static GetNearPlaneToRef(UU, uU) {
+         const FU = UU.m;
+         uU.normal.x = FU[3] + FU[2], uU.normal.y = FU[7] + FU[6], uU.normal.z = FU[11] + FU[10], uU.d = FU[15] + FU[14], uU.normalize()
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1767-L1768` → after: `L220-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L220-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L220-L222) · [Before (L1767-L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L1767-L1768)

```diff
-       static FromEulerVectorToRef(UU, oU) {
-         return pU.RotationYawPitchRollToRef(UU._y, UU._x, UU._z, oU), oU
+       static GetFarPlaneToRef(UU, uU) {
+         const FU = UU.m;
+         uU.normal.x = FU[3] - FU[2], uU.normal.y = FU[7] - FU[6], uU.normal.z = FU[11] - FU[10], uU.d = FU[15] - FU[14], uU.normalize()
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1770-L1773` → after: `L224-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L224-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L224-L226) · [Before (L1770-L1773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L1770-L1773)

```diff
-       static FromUnitVectorsToRef(UU, oU, yU) {
-         let RU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : qU.b;
-         const DU = hU.Dot(UU, oU) + 1;
-         return DU < RU ? Math.abs(UU.x) > Math.abs(UU.z) ? yU.set(-UU.y, UU.x, 0, 0) : yU.set(0, -UU.z, UU.y, 0) : (hU.CrossToRef(UU, oU, wU.cp[0]), yU.set(wU.cp[0].x, wU.cp[0].y, wU.cp[0].z, DU)), yU.normalize()
+       static GetLeftPlaneToRef(UU, uU) {
+         const FU = UU.m;
+         uU.normal.x = FU[3] + FU[0], uU.normal.y = FU[7] + FU[4], uU.normal.z = FU[11] + FU[8], uU.d = FU[15] + FU[12], uU.normalize()
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1775-L1777` → after: `L228-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L228-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L228-L230) · [Before (L1775-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L1775-L1777)

```diff
-       static RotationYawPitchRoll(UU, oU, yU) {
-         const qU = new pU;
-         return pU.RotationYawPitchRollToRef(UU, oU, yU, qU), qU
+       static GetRightPlaneToRef(UU, uU) {
+         const FU = UU.m;
+         uU.normal.x = FU[3] - FU[0], uU.normal.y = FU[7] - FU[4], uU.normal.z = FU[11] - FU[8], uU.d = FU[15] - FU[12], uU.normalize()
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1779-L1789` → after: `L232-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L232-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L232-L234) · [Before (L1779-L1789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L1779-L1789)

```diff
-       static RotationYawPitchRollToRef(UU, oU, yU, qU) {
-         const RU = .5 * yU,
-           DU = .5 * oU,
-           VU = .5 * UU,
-           kU = Math.sin(RU),
-           MU = Math.cos(RU),
-           ZU = Math.sin(DU),
-           nU = Math.cos(DU),
-           TU = Math.sin(VU),
-           hU = Math.cos(VU);
-         return qU._x = hU * ZU * MU + TU * nU * kU, qU._y = TU * nU * MU - hU * ZU * kU, qU._z = hU * nU * kU - TU * ZU * MU, qU._w = hU * nU * MU + TU * ZU * kU, qU._isDirty = !0, qU
+       static GetTopPlaneToRef(UU, uU) {
+         const FU = UU.m;
+         uU.normal.x = FU[3] - FU[1], uU.normal.y = FU[7] - FU[5], uU.normal.z = FU[11] - FU[9], uU.d = FU[15] - FU[13], uU.normalize()
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1791-L1793` → after: `L236-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L236-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L236-L238) · [Before (L1791-L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L1791-L1793)

```diff
-       static RotationAlphaBetaGamma(UU, oU, yU) {
-         const qU = new pU;
-         return pU.RotationAlphaBetaGammaToRef(UU, oU, yU, qU), qU
+       static GetBottomPlaneToRef(UU, uU) {
+         const FU = UU.m;
+         uU.normal.x = FU[3] + FU[1], uU.normal.y = FU[7] + FU[5], uU.normal.z = FU[11] + FU[9], uU.d = FU[15] + FU[13], uU.normalize()
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1795-L1799` → after: `L240-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L240-L241) · [Before (L1795-L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L1795-L1799)

```diff
-       static RotationAlphaBetaGammaToRef(UU, oU, yU, qU) {
-         const RU = .5 * (yU + UU),
-           DU = .5 * (yU - UU),
-           VU = .5 * oU;
-         return qU._x = Math.cos(DU) * Math.sin(VU), qU._y = Math.sin(DU) * Math.sin(VU), qU._z = Math.sin(RU) * Math.cos(VU), qU._w = Math.cos(RU) * Math.cos(VU), qU._isDirty = !0, qU
+       static GetPlanesToRef(UU, uU) {
+         aU.GetNearPlaneToRef(UU, uU[0]), aU.GetFarPlaneToRef(UU, uU[1]), aU.GetLeftPlaneToRef(UU, uU[2]), aU.GetRightPlaneToRef(UU, uU[3]), aU.GetTopPlaneToRef(UU, uU[4]), aU.GetBottomPlaneToRef(UU, uU[5])
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1801-L1803` → after: `L243-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L243-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L243-L246) · [Before (L1801-L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L1801-L1803)

```diff
-       static RotationQuaternionFromAxis(UU, oU, yU) {
-         const qU = new pU(0, 0, 0, 0);
-         return pU.RotationQuaternionFromAxisToRef(UU, oU, yU, qU), qU
+       static IsPointInFrustum(UU, uU) {
+         for (let FU = 0; FU < 6; FU++)
+           if (uU[FU].dotCoordinate(UU) < 0) return !1;
+         return !0
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1805-L1807` → after: `L248-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L248-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L248-L257) · [Before (L1805-L1807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L1805-L1807)

```diff
-       static RotationQuaternionFromAxisToRef(UU, oU, yU, qU) {
-         const RU = CU.Matrix[0];
-         return UU = UU.normalizeToRef(CU.cp[0]), oU = oU.normalizeToRef(CU.cp[1]), yU = yU.normalizeToRef(CU.cp[2]), mU.FromXYZAxesToRef(UU, oU, yU, RU), pU.FromRotationMatrixToRef(RU, qU), qU
+     }
+   },
+   41083: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => aU
+     });
+     var tU = FU(40401);
+     class aU {
+       constructor(UU, uU, FU, aU) {
+         this.normal = new tU.p(UU, uU, FU), this.d = aU
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1809-L1811` → after: `L259-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L259-L260) · [Before (L1809-L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L1809-L1811)

```diff
-       static FromLookDirectionLH(UU, oU) {
-         const yU = new pU;
-         return pU.FromLookDirectionLHToRef(UU, oU, yU), yU
+       opU() {
+         return [this.normal.x, this.normal.y, this.normal.z, this.d]
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1813-L1815` → after: `L262-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L262-L263) · [Before (L1813-L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L1813-L1815)

```diff
-       static FromLookDirectionLHToRef(UU, oU, yU) {
-         const qU = CU.Matrix[0];
-         return mU.LookDirectionLHToRef(UU, oU, qU), pU.FromRotationMatrixToRef(qU, yU), yU
+       clone() {
+         return new aU(this.normal.x, this.normal.y, this.normal.z, this.d)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1817-L1819` → after: `L265-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L265-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L265-L266) · [Before (L1817-L1819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L1817-L1819)

```diff
-       static FromLookDirectionRH(UU, oU) {
-         const yU = new pU;
-         return pU.FromLookDirectionRHToRef(UU, oU, yU), yU
+       getClassName() {
+         return "Plane"
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1821-L1823` → after: `L268-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L268-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L268-L270) · [Before (L1821-L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L1821-L1823)

```diff
-       static FromLookDirectionRHToRef(UU, oU, yU) {
-         const qU = CU.Matrix[0];
-         return mU.LookDirectionRHToRef(UU, oU, qU), pU.FromRotationMatrixToRef(qU, yU)
+       getHashCode() {
+         let UU = this.normal.getHashCode();
+         return UU = 397 * UU ^ this.d, UU
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1825-L1827` → after: `L272-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L272-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L272-L275) · [Before (L1825-L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L1825-L1827)

```diff
-       static Slerp(UU, oU, yU) {
-         const qU = pU.Identity();
-         return pU.SlerpToRef(UU, oU, yU, qU), qU
+       normalize() {
+         const UU = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
+         let uU = 0;
+         return 0 !== UU && (uU = 1 / UU), this.normal.x *= uU, this.normal.y *= uU, this.normal.z *= uU, this.d *= uU, this
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1829-L1850` → after: `L277-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L277-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L277-L288) · [Before (L1829-L1850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L1829-L1850)

```diff
-       static SlerpToRef(UU, oU, yU, qU) {
-         let RU, DU, VU = UU._x * oU._x + UU._y * oU._y + UU._z * oU._z + UU._w * oU._w,
-           kU = !1;
-         if (VU < 0 && (kU = !0, VU = -VU), VU > .999999) DU = 1 - yU, RU = kU ? -yU : yU;
-         else {
-           const UU = Math.acos(VU),
-             oU = 1 / Math.sin(UU);
-           DU = Math.sin((1 - yU) * UU) * oU, RU = kU ? -Math.sin(yU * UU) * oU : Math.sin(yU * UU) * oU
-         }
-         return qU._x = DU * UU._x + RU * oU._x, qU._y = DU * UU._y + RU * oU._y, qU._z = DU * UU._z + RU * oU._z, qU._w = DU * UU._w + RU * oU._w, qU._isDirty = !0, qU
-       }
-       static Hermite(UU, oU, yU, qU, RU) {
-         const DU = RU * RU,
-           VU = RU * DU,
-           kU = 2 * VU - 3 * DU + 1,
-           MU = -2 * VU + 3 * DU,
- ... (6 more removed lines; see GitHub link above)
+       transform(UU) {
+         const uU = aU._TmpMatrix;
+         UU.invertToRef(uU);
+         const FU = uU.m,
+           tU = this.normal.x,
+           gU = this.normal.y,
+           pU = this.normal.z,
+           nU = this.d,
+           NU = tU * FU[0] + gU * FU[1] + pU * FU[2] + nU * FU[3],
+           dU = tU * FU[4] + gU * FU[5] + pU * FU[6] + nU * FU[7],
+           AU = tU * FU[8] + gU * FU[9] + pU * FU[10] + nU * FU[11],
+           oU = tU * FU[12] + gU * FU[13] + pU * FU[14] + nU * FU[15];
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1853-L1889` → after: `L291-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L291-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L291-L292) · [Before (L1853-L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L1853-L1889)

```diff
-       static Hermite1stDerivative(UU, oU, yU, qU, RU) {
-         const DU = new pU;
-         return this.Hermite1stDerivativeToRef(UU, oU, yU, qU, RU, DU), DU
-       }
-       static Hermite1stDerivativeToRef(UU, oU, yU, qU, RU, DU) {
-         const VU = RU * RU;
-         return DU._x = 6 * (VU - RU) * UU._x + (3 * VU - 4 * RU + 1) * oU._x + 6 * (-VU + RU) * yU._x + (3 * VU - 2 * RU) * qU._x, DU._y = 6 * (VU - RU) * UU._y + (3 * VU - 4 * RU + 1) * oU._y + 6 * (-VU + RU) * yU._y + (3 * VU - 2 * RU) * qU._y, DU._z = 6 * (VU - RU) * UU._z + ( … [truncated]
-       }
-       static Normalize(UU) {
-         const oU = pU.Zero();
-         return pU.NormalizeToRef(UU, oU), oU
-       }
-       static NormalizeToRef(UU, oU) {
-         return UU.normalizeToRef(oU), oU
-       }
-       static Clamp(UU, oU, yU) {
- ... (21 more removed lines; see GitHub link above)
+       dotCoordinate(UU) {
+         return this.normal.x * UU.x + this.normal.y * UU.y + this.normal.z * UU.z + this.d
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1891-L1894` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L294) · [Before (L1891-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L1891-L1894)

```diff
-       static Distance(UU, oU) {
-         return Math.sqrt(pU.DistanceSquared(UU, oU))
-       }
-       static DistanceSquared(UU, oU) {
+       copyFromPoints(UU, uU, FU) {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1898-L1959` → after: `L298-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L298-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L298-L300) · [Before (L1898-L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L1898-L1959)

```diff
-           DU = UU.w - oU.w;
-         return yU * yU + qU * qU + RU * RU + DU * DU
-       }
-       static Center(UU, oU) {
-         return pU.CenterToRef(UU, oU, pU.Zero())
-       }
-       static CenterToRef(UU, oU, yU) {
-         return yU.KqU((UU.x + oU.x) / 2, (UU.y + oU.y) / 2, (UU.z + oU.z) / 2, (UU.w + oU.w) / 2)
-       }
-     }
-     pU._V8PerformanceHack = new pU(.5, .5, .5, .5);
-     class mU {
-       static get Use64Bits() {
-         return DU.d.MatrixUse64Bits
-       }
-       get m() {
- ... (46 more removed lines; see GitHub link above)
+           pU = FU.x - UU.x,
+           nU = FU.y - UU.y,
+           NU = FU.z - UU.z,
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1963-L1986` → after: `L304-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L304-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L304-L306) · [Before (L1963-L1986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L1963-L1986)

```diff
-           sU = ZU * pU - PU * nU;
-         return oU * +(VU * wU - kU * KU + MU * FU) + yU * -(DU * wU - kU * eU + MU * lU) + qU * +(DU * KU - VU * eU + MU * sU) + RU * -(DU * FU - VU * lU + kU * sU)
-       }
-       toString() {
-         return `{${this.m[0]}, ${this.m[1]}, ${this.m[2]}, ${this.m[3]}\n${this.m[4]}, ${this.m[5]}, ${this.m[6]}, ${this.m[7]}\n${this.m[8]}, ${this.m[9]}, ${this.m[10]}, ${this.m[11]}\n${this.m[12]}, ${this.m[13]}, ${this.m[14]}, ${this.m[15]}}`
-       }
-       toArray() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-           oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         if (!UU) return this._m;
-         const yU = this._m;
-         for (let qU = 0; qU < 16; qU++) UU[oU + qU] = yU[qU];
-         return this
-       }
-       LVU() {
-         return this._m
- ... (8 more removed lines; see GitHub link above)
+           WU = Math.sqrt(dU * dU + AU * AU + oU * oU);
+         let KU;
+         return KU = 0 !== WU ? 1 / WU : 0, this.normal.x = dU * KU, this.normal.y = AU * KU, this.normal.z = oU * KU, this.d = -(this.normal.x * UU.x + this.normal.y * UU.y + this.normal.z * UU.z), this
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1988-L1991` → after: `L308-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L308-L309) · [Before (L1988-L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L1988-L1991)

```diff
-       set() {
-         const UU = this._m;
-         for (let oU = 0; oU < 16; oU++) UU[oU] = oU < 0 || arguments.length <= oU ? void 0 : arguments[oU];
-         return this.markAsUpdated(), this
+       isFrontFacingTo(UU, uU) {
+         return tU.p.Dot(this.normal, UU) <= uU
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1993-L1996` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L311-L312) · [Before (L1993-L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L1993-L1996)

```diff
-       jyU(UU) {
-         const oU = this._m;
-         for (let yU = 0; yU < 16; yU++) oU[yU] = UU;
-         return this.markAsUpdated(), this
+       signedDistanceTo(UU) {
+         return tU.p.Dot(UU, this.normal) + this.d
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1998-L1999` → after: `L314-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L314-L315) · [Before (L1998-L1999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L1998-L1999)

```diff
-       invert() {
-         return this.invertToRef(this), this
+       static FromArray(UU) {
+         return new aU(UU[0], UU[1], UU[2], UU[3])
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L2001-L2002` → after: `L317-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L317-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L317-L319) · [Before (L2001-L2002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L2001-L2002)

```diff
-       reset() {
-         return mU.FromValuesToRef(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, this), this._updateIdentityStatus(!1), this
+       static FromPoints(UU, uU, FU) {
+         const tU = new aU(0, 0, 0, 0);
+         return tU.copyFromPoints(UU, uU, FU), tU
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L2004-L2196` → after: `L321-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L321-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L321-L323) · [Before (L2004-L2196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L2004-L2196)

```diff
-       add(UU) {
-         const oU = new mU;
-         return this.addToRef(UU, oU), oU
-       }
-       addToRef(UU, oU) {
-         const yU = this._m,
-           qU = oU._m,
-           RU = UU.m;
-         for (let DU = 0; DU < 16; DU++) qU[DU] = yU[DU] + RU[DU];
-         return oU.markAsUpdated(), oU
-       }
-       addToSelf(UU) {
-         const oU = this._m,
-           yU = UU.m;
-         return oU[0] += yU[0], oU[1] += yU[1], oU[2] += yU[2], oU[3] += yU[3], oU[4] += yU[4], oU[5] += yU[5], oU[6] += yU[6], oU[7] += yU[7], oU[8] += yU[8], oU[9] += yU[9], oU[10] += yU[10], oU[11] += yU[11], oU[12] += yU[12], oU[13] += yU[13], oU[14] += yU[14], oU[15] += yU[15 … [truncated]
-       }
- ... (177 more removed lines; see GitHub link above)
+       static FromPositionAndNormal(UU, uU) {
+         const FU = new aU(0, 0, 0, 0);
+         return this.FromPositionAndNormalToRef(UU, uU, FU)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L2198-L2202` → after: `L325-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L325-L326) · [Before (L2198-L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L2198-L2202)

```diff
-       PnU() {
-         const UU = this._m;
-         for (let oU = 0; oU < 16; oU++)
-           if (UU[oU] != (oU < 0 || arguments.length <= oU ? void 0 : arguments[oU])) return !1;
-         return !0
+       static FromPositionAndNormalToRef(UU, uU, FU) {
+         return FU.normal.XM(uU), FU.normal.normalize(), FU.d = -UU.dot(FU.normal), FU
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L2204-L2205` → after: `L328-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L328-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L328-L330) · [Before (L2204-L2205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L2204-L2205)

```diff
-       floor() {
-         return this.floorToRef(new mU)
+       static SignedDistanceToPlaneFromPositionAndNormal(UU, uU, FU) {
+         const aU = -(uU.x * UU.x + uU.y * UU.y + uU.z * UU.z);
+         return tU.p.Dot(FU, uU) + aU
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L2207-L2211` → after: `L332-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L332-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L332-L354) · [Before (L2207-L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L2207-L2211)

```diff
-       floorToRef(UU) {
-         const oU = this._m,
-           yU = UU._m;
-         for (let qU = 0; qU < 16; qU++) yU[qU] = Math.floor(oU[qU]);
-         return UU.markAsUpdated(), UU
+     }
+     aU._TmpMatrix = tU.e.Identity()
+   },
+   40392: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       Matrix: () => tU.e,
+       Quaternion: () => tU.h,
+       RegisterMathVector: () => tU.j,
+       TmpVectors: () => tU.m,
+       Vector2: () => tU.n,
+       tL: () => tU.p,
+       Vector4: () => tU.s
+     });
+     var tU = FU(40401);
+     (0, tU.j)()
+   },
+ ... (7 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L2213-L2214` → after: `L356-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L356-L357) · [Before (L2213-L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L2213-L2214)

```diff
-       fract() {
-         return this.fractToRef(new mU)
+       toGlobal(UU, uU) {
+         return new tU(this.x * UU, this.y * uU, this.width * UU, this.height * uU)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L2216-L2220` → after: `L359-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L359-L360) · [Before (L2216-L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L2216-L2220)

```diff
-       fractToRef(UU) {
-         const oU = this._m,
-           yU = UU._m;
-         for (let qU = 0; qU < 16; qU++) yU[qU] = oU[qU] - Math.floor(oU[qU]);
-         return UU.markAsUpdated(), UU
+       toGlobalToRef(UU, uU, FU) {
+         return FU.x = this.x * UU, FU.y = this.y * uU, FU.width = this.width * UU, FU.height = this.height * uU, this
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L2223-L2232` → after: `L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L363) · [Before (L2223-L2232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L2223-L2232)

```diff
-         const UU = new mU;
-         return UU.Av(this), UU
-       }
-       getClassName() {
-         return "Matrix"
-       }
-       getHashCode() {
-         let UU = nU(this._m[0]);
-         for (let oU = 1; oU < 16; oU++) UU = 397 * UU ^ nU(this._m[oU]);
-         return UU
+         return new tU(this.x, this.y, this.width, this.height)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L2234-L2252` → after: `L365-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L365-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L365-L482) · [Before (L2234-L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L2234-L2252)

```diff
-       decomposeToTransformNode(UU) {
-         return UU.rotationQuaternion = UU.rotationQuaternion || new pU, this.decompose(UU.AT, UU.rotationQuaternion, UU.position)
-       }
-       decompose(UU, oU, yU, qU) {
-         let RU = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
-         if (this._isIdentity) return yU && yU.jyU(0), UU && UU.jyU(1), oU && oU.KqU(0, 0, 0, 1), !0;
-         const DU = this._m;
-         if (yU && yU.KqU(DU[12], DU[13], DU[14]), (UU = UU || CU.cp[0]).x = Math.sqrt(DU[0] * DU[0] + DU[1] * DU[1] + DU[2] * DU[2]), UU.y = Math.sqrt(DU[4] * DU[4] + DU[5] * DU[5] + DU[6] * DU[6]), UU.z = Math.sqrt(DU[8] * DU[8] + DU[9] * DU[9] + DU[10] * DU[10]), qU) {
-           const oU = (RU ? qU.absoluteScaling.x : qU.AT.x) < 0 ? -1 : 1,
-             yU = (RU ? qU.absoluteScaling.y : qU.AT.y) < 0 ? -1 : 1,
-             DU = (RU ? qU.absoluteScaling.z : qU.AT.z) < 0 ? -1 : 1;
-           UU.x *= oU, UU.y *= yU, UU.z *= DU
-         } else this.determinant() <= 0 && (UU.y *= -1);
-         if (0 === UU._x || 0 === UU._y || 0 === UU._z) return oU && oU.KqU(0, 0, 0, 1), !1;
-         if (oU) {
-           const yU = 1 / UU._x,
- ... (3 more removed lines; see GitHub link above)
+     }
+   },
+   44174: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => dU
+     });
+     var tU = FU(40401),
+       aU = FU(40516),
+       gU = FU(44183),
+       pU = FU(44188),
+       nU = FU(44207);
+ 
+     function NU(UU) {
+       let uU = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
+       const FU = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
+         gU = [],
+ ... (102 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L2256-L2264` → after: `L485-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L485-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L485-L523) · [Before (L2256-L2264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L2256-L2264)

```diff
-       getRow(UU) {
-         if (UU < 0 || UU > 3) return null;
-         const oU = 4 * UU;
-         return new PU(this._m[oU + 0], this._m[oU + 1], this._m[oU + 2], this._m[oU + 3])
-       }
-       getRowToRef(UU, oU) {
-         if (UU >= 0 && UU <= 3) {
-           const yU = 4 * UU;
-           oU.x = this._m[yU + 0], oU.y = this._m[yU + 1], oU.z = this._m[yU + 2], oU.w = this._m[yU + 3]
+       const NU = new gU.e;
+       return NU.indices = uU, NU.positions = FU, aU && (NU.colors = pU), NU
+     }
+ 
+     function AU(UU) {
+       const uU = UU.dashSize || 3,
+         FU = UU.gapSize || 1,
+         aU = UU.dashNb || 200,
+         pU = UU.points,
+         nU = [],
+         NU = [],
+         dU = tU.p.Zero();
+       let AU, oU, WU, KU = 0,
+         xU = 0;
+       for (WU = 0; WU < pU.length - 1; WU++) pU[WU + 1].subtractToRef(pU[WU], dU), KU += dU.length();
+       const LU = KU / aU,
+ ... (23 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L2266-L2269` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L525) · [Before (L2266-L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L2266-L2269)

```diff
-         return oU
-       }
-       setRow(UU, oU) {
-         return this.setRowFromFloats(UU, oU.x, oU.y, oU.z, oU.w)
+         return tU.updateVerticesData(nU.n.PositionKind, UU, !1, !1), gU && uU && tU.updateVerticesData(nU.n.ColorKind, uU, !1, !1), tU.refreshBoundingInfo(), tU
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L2271-L2276` → after: `L527-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L527-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L527-L565) · [Before (L2271-L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L2271-L2276)

```diff
-       transpose() {
-         const UU = new mU;
-         return mU.TransposeToRef(this, UU), UU
-       }
-       transposeToRef(UU) {
-         return mU.TransposeToRef(this, UU), UU
+       const NU = !!gU,
+         AU = new pU.d(UU, FU, null, void 0, void 0, NU, uU.useVertexAlpha, uU.material);
+       return dU(uU).applyToMesh(AU, uU.updatable), AU
+     }
+ 
+     function WU(UU, uU) {
+       let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const tU = uU.colors ? [uU.colors] : null;
+       return oU(UU, {
+         lines: [uU.points],
+         updatable: uU.updatable,
+         instance: uU.instance,
+         colors: tU,
+         useVertexAlpha: uU.useVertexAlpha,
+         material: uU.material
+       }, FU)
+ ... (23 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L2278-L2281` → after: `L567-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L567-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L567-L602) · [Before (L2278-L2281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L2278-L2281)

```diff
-       setRowFromFloats(UU, oU, yU, qU, RU) {
-         if (UU < 0 || UU > 3) return this;
-         const DU = 4 * UU;
-         return this._m[DU + 0] = oU, this._m[DU + 1] = yU, this._m[DU + 2] = qU, this._m[DU + 3] = RU, this.markAsUpdated(), this
+       const WU = new pU.d(UU, FU, null, void 0, void 0, void 0, uU.useVertexAlpha, uU.material);
+       return AU(uU).applyToMesh(WU, uU.updatable), WU._creationDataStorage = new aU.i, WU._creationDataStorage.dashSize = oU, WU._creationDataStorage.gapSize = dU, WU
+     }
+     let xU = !1;
+     xU || (xU = !0, gU.e.CreateLineSystem = dU, gU.e.CreateDashedLines = AU, aU.e.CreateLines = function(UU, uU) {
+       return WU(UU, {
+         points: uU,
+         updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+         instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
+       }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
+     }, aU.e.CreateDashedLines = function(UU, uU, FU, tU, aU) {
+       return KU(UU, {
+         points: uU,
+         dashSize: FU,
+         gapSize: tU,
+         dashNb: aU,
+ ... (20 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L2283-L2285` → after: `L604-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L604-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L604-L625) · [Before (L2283-L2285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L2283-L2285)

```diff
-       scale(UU) {
-         const oU = new mU;
-         return this.scaleToRef(UU, oU), oU
+       constructor(UU) {
+         let uU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+           tU = arguments.length > 5 ? arguments[5] : void 0,
+           aU = arguments.length > 6 ? arguments[6] : void 0,
+           nU = arguments.length > 7 ? arguments[7] : void 0;
+         super(UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, uU, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = tU, this.useVertexAlpha = aU, this.color = new  … [truncated]
+         const NU = {
+           attributes: [pU.n.PositionKind],
+           uniforms: ["world", "viewProjection"],
+           needAlphaBlending: !0,
+           defines: [],
+           useClipPlane: null,
+           shaderLanguage: 0
+         };
+         if (this.useVertexAlpha ? NU.defines.push("#define VERTEXALPHA") : NU.needAlphaBlending = !1, this.useVertexColor ? (NU.defines.push("#define VERTEXCOLOR"), NU.attributes.push(pU.n.ColorKind)) : (NU.uniforms.push("color"), this._color4 = new gU.e), nU) this.material = nU;
+         else {
+ ... (6 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L2287-L2289` → after: `L627-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L627-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L627-L628) · [Before (L2287-L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L2287-L2289)

```diff
-       scaleToRef(UU, oU) {
-         for (let yU = 0; yU < 16; yU++) oU._m[yU] = this._m[yU] * UU;
-         return oU.markAsUpdated(), oU
+       getClassName() {
+         return "LinesMesh"
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L2291-L2293` → after: `L630-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L630-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L630-L631) · [Before (L2291-L2293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L2291-L2293)

```diff
-       scaleAndAddToRef(UU, oU) {
-         for (let yU = 0; yU < 16; yU++) oU._m[yU] += this._m[yU] * UU;
-         return oU.markAsUpdated(), oU
+       get material() {
+         return this._internalAbstractMeshDataInfo._material
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L2295-L2298` → after: `L633-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L633-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L633-L637) · [Before (L2295-L2298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L2295-L2298)

```diff
-       scaleInPlace(UU) {
-         const oU = this._m;
-         for (let yU = 0; yU < 16; yU++) oU[yU] *= UU;
-         return this.markAsUpdated(), this
+       set material(UU) {
+         const uU = this.material;
+         if (uU === UU) return;
+         const FU = uU && this._ownsMaterial;
+         this._ownsMaterial = !1, this._setInternalMaterial(UU), FU && uU?.dispose()
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L2300-L2304` → after: `L639-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L639-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L639-L640) · [Before (L2300-L2304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L2300-L2304)

```diff
-       toNormalMatrix(UU) {
-         const oU = CU.Matrix[0];
-         this.invertToRef(oU), oU.transposeToRef(UU);
-         const yU = UU._m;
-         return mU.FromValuesToRef(yU[0], yU[1], yU[2], 0, yU[4], yU[5], yU[6], 0, yU[8], yU[9], yU[10], 0, 0, 0, 0, 1, UU), UU
+       _setInternalMaterial(UU) {
+         this._setMaterial(UU), this.material && (this.material.fillMode = dU.c.LineListDrawMode, this.material.disableLighting = !0)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L2306-L2308` → after: `L642-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L642-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L642-L643) · [Before (L2306-L2308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L2306-L2308)

```diff
-       getRotationMatrix() {
-         const UU = new mU;
-         return this.getRotationMatrixToRef(UU), UU
+       get checkCollisions() {
+         return !1
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L2310-L2317` → after: `L645-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L645-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L645-L657) · [Before (L2310-L2317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L2310-L2317)

```diff
-       getRotationMatrixToRef(UU) {
-         const oU = CU.cp[0];
-         if (!this.decompose(oU)) return mU.IdentityToRef(UU), UU;
-         const yU = this._m,
-           qU = 1 / oU._x,
-           RU = 1 / oU._y,
-           DU = 1 / oU._z;
-         return mU.FromValuesToRef(yU[0] * qU, yU[1] * qU, yU[2] * qU, 0, yU[4] * RU, yU[5] * RU, yU[6] * RU, 0, yU[8] * DU, yU[9] * DU, yU[10] * DU, 0, 0, 0, 0, 1, UU), UU
+       set checkCollisions(UU) {}
+       _bind(UU, uU) {
+         if (!this._geometry) return this;
+         const FU = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
+         if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(uU, FU) : this._geometry._bind(uU, FU, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMate … [truncated]
+           const {
+             r: UU,
+             g: uU,
+             b: FU
+           } = this.color;
+           this._color4.set(UU, uU, FU, this.alpha), this.material.setColor4("color", this._color4)
+         }
+         return this
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L2319-L2321` → after: `L659-L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L659-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L659-L662) · [Before (L2319-L2321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L2319-L2321)

```diff
-       toggleModelMatrixHandInPlace() {
-         const UU = this._m;
-         return UU[2] *= -1, UU[6] *= -1, UU[8] *= -1, UU[9] *= -1, UU[14] *= -1, this.markAsUpdated(), this
+       _draw(UU, uU, FU) {
+         if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
+         const tU = this.vY().uL();
+         return this._unIndexed ? tU.drawArraysType(dU.c.LineListDrawMode, UU.verticesStart, UU.verticesCount, FU) : tU.drawElementsType(dU.c.LineListDrawMode, UU.indexStart, UU.indexCount, FU), this
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L2323-L2325` → after: `L664-L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L664-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L664-L666) · [Before (L2323-L2325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L2323-L2325)

```diff
-       toggleProjectionMatrixHandInPlace() {
-         const UU = this._m;
-         return UU[8] *= -1, UU[9] *= -1, UU[10] *= -1, UU[11] *= -1, this.markAsUpdated(), this
+       dispose(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || uU) && this.material?.dispose(!1, !1, !0), super.dispose(UU)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L2327-L2328` → after: `L668-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L668-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L668-L675) · [Before (L2327-L2328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L2327-L2328)

```diff
-       _convertProjectionToHalfZRangeInPlace() {
-         return this.multiplyToRef(KU, this), this
+       clone(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           FU = arguments.length > 2 ? arguments[2] : void 0;
+         if (uU && void 0 === uU._addToSceneRootNodes) {
+           const FU = uU;
+           return FU.source = this, new WU(UU, this.vY(), FU.parent, FU.source, FU.doNotCloneChildren)
+         }
+         return new WU(UU, this.vY(), uU, this, FU)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L2330-L2443` → after: `L677-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L677-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L677-L681) · [Before (L2330-L2443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L2330-L2443)

```diff
-       static FromArray(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const yU = new mU;
-         return mU.FromArrayToRef(UU, oU, yU), yU
-       }
-       static FromArrayToRef(UU, oU, yU) {
-         for (let qU = 0; qU < 16; qU++) yU._m[qU] = UU[qU + oU];
-         return yU.markAsUpdated(), yU
-       }
-       static FromFloat32ArrayToRefScaled(UU, oU, yU, qU) {
-         return qU._m[0] = UU[0 + oU] * yU, qU._m[1] = UU[1 + oU] * yU, qU._m[2] = UU[2 + oU] * yU, qU._m[3] = UU[3 + oU] * yU, qU._m[4] = UU[4 + oU] * yU, qU._m[5] = UU[5 + oU] * yU, qU._m[6] = UU[6 + oU] * yU, qU._m[7] = UU[7 + oU] * yU, qU._m[8] = UU[8 + oU] * yU, qU._m[9] = UU … [truncated]
-       }
-       static get IdentityReadOnly() {
-         return mU._IdentityReadOnly
-       }
-       static FromValuesToRef(UU, oU, yU, qU, RU, DU, VU, kU, MU, ZU, nU, TU, hU, PU, pU, mU, CU) {
- ... (98 more removed lines; see GitHub link above)
+       createInstance(UU) {
+         const uU = new KU(UU, this);
+         if (this.pD) {
+           uU.pD = {};
+           for (const UU in this.pD) uU.pD[UU] = this.pD[UU]
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L2445-L2674` → after: `L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L683) · [Before (L2445-L2674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L2445-L2674)

```diff
-         return VU[12] = 0, VU[13] = 0, VU[14] = 0, VU[15] = 1, yU.markAsUpdated(), yU
-       }
-       static RotationYawPitchRoll(UU, oU, yU) {
-         const qU = new mU;
-         return mU.RotationYawPitchRollToRef(UU, oU, yU, qU), qU
-       }
-       static RotationYawPitchRollToRef(UU, oU, yU, qU) {
-         return pU.RotationYawPitchRollToRef(UU, oU, yU, CU.Quaternion[0]), CU.Quaternion[0].toRotationMatrix(qU), qU
-       }
-       static Scaling(UU, oU, yU) {
-         const qU = new mU;
-         return mU.ScalingToRef(UU, oU, yU, qU), qU
-       }
-       static ScalingToRef(UU, oU, yU, qU) {
-         return mU.FromValuesToRef(UU, 0, 0, 0, 0, oU, 0, 0, 0, 0, yU, 0, 0, 0, 0, 1, qU), qU._updateIdentityStatus(1 === UU && 1 === oU && 1 === yU), qU
-       }
- ... (214 more removed lines; see GitHub link above)
+         return uU
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L2676-L2679` → after: `L685-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L685-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L685-L686) · [Before (L2676-L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L2676-L2679)

```diff
-       static GetAsMatrix3x3(UU) {
-         const oU = UU.m,
-           yU = [oU[0], oU[1], oU[2], oU[4], oU[5], oU[6], oU[8], oU[9], oU[10]];
-         return DU.d.MatrixUse64Bits ? yU : new Float32Array(yU)
+       serialize(UU) {
+         super.serialize(UU), UU.color = this.color.opU(), UU.alpha = this.alpha
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L2681-L2683` → after: `L688-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L688-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L688-L690) · [Before (L2681-L2683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L2681-L2683)

```diff
-       static Transpose(UU) {
-         const oU = new mU;
-         return mU.TransposeToRef(UU, oU), oU
+       static Parse(UU, uU) {
+         const FU = new WU(UU.name, uU);
+         return FU.color = gU.c.FromArray(UU.color), FU.alpha = UU.alpha, FU
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L2685-L2733` → after: `L692-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L692-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L692-L699) · [Before (L2685-L2733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L2685-L2733)

```diff
-       static TransposeToRef(UU, oU) {
-         const yU = UU.m,
-           qU = yU[0],
-           RU = yU[4],
-           DU = yU[8],
-           VU = yU[12],
-           kU = yU[1],
-           MU = yU[5],
-           ZU = yU[9],
-           nU = yU[13],
-           TU = yU[2],
-           hU = yU[6],
-           PU = yU[10],
-           pU = yU[14],
-           mU = yU[3],
-           CU = yU[7],
- ... (33 more removed lines; see GitHub link above)
+     }
+     WU.ForceGLSL = !1;
+     class KU extends NU.e {
+       constructor(UU, uU) {
+         super(UU, uU), this.intersectionThreshold = uU.intersectionThreshold
+       }
+       getClassName() {
+         return "InstancedLinesMesh"
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L2745-L2781` → after: `L705-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L705-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L705-L706) · [Before (L2745-L2781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L2745-L2781)

```diff
-       FU || (FU = !0, Object.defineProperties(TU.prototype, {
-         dimension: {
-           value: [2]
-         },
-         rank: {
-           value: 1
-         }
-       }), Object.defineProperties(hU.prototype, {
-         dimension: {
-           value: [3]
-         },
-         rank: {
-           value: 1
-         }
-       }), Object.defineProperties(PU.prototype, {
-         dimension: {
- ... (21 more removed lines; see GitHub link above)
+       xU || (xU = !0, nU.e._LinesMeshParser = (UU, uU) => WU.Parse(UU, uU))
+     }(tU = WU.prototype).enableEdgesRendering ?? (tU.enableEdgesRendering = (0, oU.g)("LinesMesh", "enableEdgesRendering")), (aU = KU.prototype).enableEdgesRendering ?? (aU.enableEdgesRendering = (0, oU.g)("InstancedLinesMesh", "enableEdgesRendering"))
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L2783` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L708) · [Before (L2783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L2783)

```diff
-   40003: (UU, oU, yU) => {
+   42042: (UU, uU, FU) => {
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L2787` → after: `L712-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L712-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L712-L715) · [Before (L2787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L2787)

```diff
-     const qU = "undefined" !== typeof WeakRef;
+     var tU = FU(42047);
+     const aU = (UU, uU, FU) => UU ? UU.getClassName && "Mesh" === UU.getClassName() ? null : !UU.getClassName || "SubMesh" !== UU.getClassName() && "PhysicsBody" !== UU.getClassName() ? UU.clone ? UU.clone() : Array.isArray(UU) ? UU.slice() : FU && "object" === typeof UU ? {
+       ...UU
+     } : null : UU.clone(uU) : null;
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L2789-L2799` → after: `L717-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L717-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L717-L747) · [Before (L2789-L2799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L2789-L2799)

```diff
-       constructor(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           yU = arguments.length > 2 ? arguments[2] : void 0,
-           qU = arguments.length > 3 ? arguments[3] : void 0;
-         this.initialize(UU, oU, yU, qU)
-       }
-       initialize(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           yU = arguments.length > 2 ? arguments[2] : void 0,
-           qU = arguments.length > 3 ? arguments[3] : void 0;
-         return this.mask = UU, this.skipNextObservers = oU, this.target = yU, this.currentTarget = qU, this
+       static DeepCopy(UU, uU, FU, gU) {
+         let pU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const nU = function(UU) {
+           const uU = [];
+           do {
+             const FU = Object.getOwnPropertyNames(UU);
+             for (const UU of FU) - 1 === uU.indexOf(UU) && uU.push(UU)
+           } while (UU = Object.getPrototypeOf(UU));
+           return uU
+         }(UU);
+         for (const dU of nU) {
+           if ("_" === dU[0] && (!gU || -1 === gU.indexOf(dU))) continue;
+           if (dU.endsWith("Observable")) continue;
+           if (FU && -1 !== FU.indexOf(dU)) continue;
+           const nU = UU[dU],
+             AU = typeof nU;
+ ... (15 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L2802-L2810` → after: `L750-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L750-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L750-L756) · [Before (L2802-L2810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L2802-L2810)

```diff
-     class DU {
-       constructor(UU, oU) {
-         let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         this.callback = UU, this.mask = oU, this.scope = yU, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
-       }
-       remove() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         this._remove && this._remove(UU)
-       }
+   },
+   41232: (UU, uU, FU) => {
+     function tU() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (UU => {
+         const uU = 16 * Math.random() | 0;
+         return ("x" === UU ? uU : 3 & uU | 8).toString(16)
+       }))
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L2813-L2915` → after: `L767-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L767-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/289.js#L767-L816) · [Before (L2813-L2915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/289.js#L2813-L2915)

```diff
-       static FromPromise(UU, oU) {
-         const yU = new VU;
-         return UU.then((UU => {
-           yU.notifyObservers(UU)
-         })).catch((UU => {
-           if (!oU) throw UU;
-           oU.notifyObservers(UU)
-         })), yU
-       }
-       get observers() {
-         return this._observers
-       }
-       constructor(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         this.notifyIfTriggered = oU, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new RU(0), UU && (this._onObserverAdded = UU)
-       }
- ... (87 more removed lines; see GitHub link above)
+       static _CheckLimit(UU, uU) {
+         let FU = tU._LogLimitOutputs[UU];
+         return FU ? FU.current++ : (FU = {
+           limit: uU,
+           current: 1
+         }, tU._LogLimitOutputs[UU] = FU), FU.current <= FU.limit
+       }
+       static _GenerateLimitMessage(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         const FU = tU._LogLimitOutputs[UU];
+         if (!FU || !tU.MessageLimitReached) return;
+         const aU = this._Levels[uU];
+         FU.current === FU.limit && tU[aU.name](tU.MessageLimitReached.replace(/%LIMIT%/g, "" + FU.limit).replace(/%TYPE%/g, aU.name ?? ""))
+       }
+       static _AddLogEntry(UU) {
+         tU._LogCache = UU + tU._LogCache, tU.OnNewCacheEntry && tU.OnNewCacheEntry(UU)
+ ... (34 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/290.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/290.js` (125 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L2)

```diff
- export const ids = [290];
+ export const ids = [290, 295];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L4)

```diff
-   40088: (UU, oU, yU) => {
+   56891: (UU, uU, FU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L6) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L6-L9)

```diff
-       d: () => TU,
-       e: () => hU,
-       g: () => mU,
-       j: () => PU
+       c: () => pU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L11-L26` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L8-L10) · [Before (L11-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L11-L26)

```diff
-     var qU = yU(39985),
-       RU = yU(39979),
-       DU = yU(40012),
-       VU = yU(40021);
- 
-     function kU(UU) {
-       return Math.pow(UU, RU.h)
-     }
- 
-     function MU(UU) {
-       return UU <= .04045 ? .0773993808 * UU : Math.pow(.947867299 * (UU + .055), 2.4)
-     }
- 
-     function ZU(UU) {
-       return Math.pow(UU, RU.d)
-     }
+     var tU = FU(56837),
+       aU = FU(43761);
+     let gU = !1;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L28-L29` → after: `L12-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L12-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L12-L30) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L28-L29)

```diff
-     function nU(UU) {
-       return UU <= .0031308 ? 12.92 * UU : 1.055 * Math.pow(UU, .41666) - .055
+     function pU() {
+       gU || (gU = !0, aU.e.prototype._sphericalPolynomialTargetSize = 0, aU.e.prototype.forceSphericalPolynomialsRecompute = function() {
+         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
+       }, Object.defineProperty(aU.e.prototype, "sphericalPolynomial", {
+         get: function() {
+           if (this._texture) {
+             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
+             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = tU.e.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
+               this._texture._sphericalPolynomial = UU, this._texture._sphericalPolynomialComputed = !0
+             }))), null
+           }
+           return null
+         },
+         set: function(UU) {
+           this._texture && (this._texture._sphericalPolynomial = UU)
+         },
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L32-L50` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L47-L50) · [Before (L32-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L32-L50)

```diff
-       constructor() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         this.r = UU, this.g = oU, this.b = yU
-       }
-       toString() {
-         return "{R: " + this.r + " G:" + this.g + " B:" + this.b + "}"
-       }
-       getClassName() {
-         return "Color3"
-       }
-       getHashCode() {
-         let UU = 255 * this.r | 0;
-         return UU = 397 * UU ^ 255 * this.g, UU = 397 * UU ^ 255 * this.b, UU
-       }
- ... (3 more removed lines; see GitHub link above)
+       static GetPlanes(UU) {
+         const uU = [];
+         for (let FU = 0; FU < 6; FU++) uU.push(new tU.b(0, 0, 0, 0));
+         return aU.GetPlanesToRef(UU, uU), uU
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L52-L149` → after: `L52-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L52-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L52-L54) · [Before (L52-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L52-L149)

```diff
-       nT(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return TU.FromArrayToRef(UU, oU, this), this
-       }
-       toColor4() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
-         return new hU(this.r, this.g, this.b, UU)
-       }
-       LVU() {
-         return [this.r, this.g, this.b]
-       }
-       toLuminance() {
-         return .3 * this.r + .59 * this.g + .11 * this.b
-       }
-       multiply(UU) {
-         return new TU(this.r * UU.r, this.g * UU.g, this.b * UU.b)
- ... (82 more removed lines; see GitHub link above)
+       static GetNearPlaneToRef(UU, uU) {
+         const FU = UU.m;
+         uU.normal.x = FU[3] + FU[2], uU.normal.y = FU[7] + FU[6], uU.normal.z = FU[11] + FU[10], uU.d = FU[15] + FU[14], uU.normalize()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L151-L152` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L56-L58) · [Before (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L151-L152)

```diff
-       add(UU) {
-         return new TU(this.r + UU.r, this.g + UU.g, this.b + UU.b)
+       static GetFarPlaneToRef(UU, uU) {
+         const FU = UU.m;
+         uU.normal.x = FU[3] - FU[2], uU.normal.y = FU[7] - FU[6], uU.normal.z = FU[11] - FU[10], uU.d = FU[15] - FU[14], uU.normalize()
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L154-L155` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L60-L62) · [Before (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L154-L155)

```diff
-       addInPlace(UU) {
-         return this.r += UU.r, this.g += UU.g, this.b += UU.b, this
+       static GetLeftPlaneToRef(UU, uU) {
+         const FU = UU.m;
+         uU.normal.x = FU[3] + FU[0], uU.normal.y = FU[7] + FU[4], uU.normal.z = FU[11] + FU[8], uU.d = FU[15] + FU[12], uU.normalize()
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L157-L158` → after: `L64-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L64-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L64-L66) · [Before (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L157-L158)

```diff
-       addInPlaceFromFloats(UU, oU, yU) {
-         return this.r += UU, this.g += oU, this.b += yU, this
+       static GetRightPlaneToRef(UU, uU) {
+         const FU = UU.m;
+         uU.normal.x = FU[3] - FU[0], uU.normal.y = FU[7] - FU[4], uU.normal.z = FU[11] - FU[8], uU.d = FU[15] - FU[12], uU.normalize()
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L160-L161` → after: `L68-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L68-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L68-L70) · [Before (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L160-L161)

```diff
-       addToRef(UU, oU) {
-         return oU.r = this.r + UU.r, oU.g = this.g + UU.g, oU.b = this.b + UU.b, oU
+       static GetTopPlaneToRef(UU, uU) {
+         const FU = UU.m;
+         uU.normal.x = FU[3] - FU[1], uU.normal.y = FU[7] - FU[5], uU.normal.z = FU[11] - FU[9], uU.d = FU[15] - FU[13], uU.normalize()
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L163-L164` → after: `L72-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L72-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L72-L74) · [Before (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L163-L164)

```diff
-       subtract(UU) {
-         return new TU(this.r - UU.r, this.g - UU.g, this.b - UU.b)
+       static GetBottomPlaneToRef(UU, uU) {
+         const FU = UU.m;
+         uU.normal.x = FU[3] + FU[1], uU.normal.y = FU[7] + FU[5], uU.normal.z = FU[11] + FU[9], uU.d = FU[15] + FU[13], uU.normalize()
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L166-L167` → after: `L76-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L76-L77) · [Before (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L166-L167)

```diff
-       subtractToRef(UU, oU) {
-         return oU.r = this.r - UU.r, oU.g = this.g - UU.g, oU.b = this.b - UU.b, oU
+       static GetPlanesToRef(UU, uU) {
+         aU.GetNearPlaneToRef(UU, uU[0]), aU.GetFarPlaneToRef(UU, uU[1]), aU.GetLeftPlaneToRef(UU, uU[2]), aU.GetRightPlaneToRef(UU, uU[3]), aU.GetTopPlaneToRef(UU, uU[4]), aU.GetBottomPlaneToRef(UU, uU[5])
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L169-L170` → after: `L79-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L79-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L79-L82) · [Before (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L169-L170)

```diff
-       zZU(UU) {
-         return this.r -= UU.r, this.g -= UU.g, this.b -= UU.b, this
+       static IsPointInFrustum(UU, uU) {
+         for (let FU = 0; FU < 6; FU++)
+           if (uU[FU].dotCoordinate(UU) < 0) return !1;
+         return !0
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L172-L173` → after: `L84-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L84-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L84-L93) · [Before (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L172-L173)

```diff
-       subtractFromFloats(UU, oU, yU) {
-         return new TU(this.r - UU, this.g - oU, this.b - yU)
+     }
+   },
+   41083: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => aU
+     });
+     var tU = FU(40401);
+     class aU {
+       constructor(UU, uU, FU, aU) {
+         this.normal = new tU.p(UU, uU, FU), this.d = aU
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L175-L176` → after: `L95-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L95-L96) · [Before (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L175-L176)

```diff
-       subtractFromFloatsToRef(UU, oU, yU, qU) {
-         return qU.r = this.r - UU, qU.g = this.g - oU, qU.b = this.b - yU, qU
+       opU() {
+         return [this.normal.x, this.normal.y, this.normal.z, this.d]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L179` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L99) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L179)

```diff
-         return new TU(this.r, this.g, this.b)
+         return new aU(this.normal.x, this.normal.y, this.normal.z, this.d)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L181-L185` → after: `L101-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L101-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L101-L102) · [Before (L181-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L181-L185)

```diff
-       Av(UU) {
-         return this.r = UU.r, this.g = UU.g, this.b = UU.b, this
-       }
-       KqU(UU, oU, yU) {
-         return this.r = UU, this.g = oU, this.b = yU, this
+       getClassName() {
+         return "Plane"
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L187-L188` → after: `L104-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L104-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L104-L125) · [Before (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L187-L188)

```diff
-       set(UU, oU, yU) {
-         return this.KqU(UU, oU, yU)
+       getHashCode() {
+         let UU = this.normal.getHashCode();
+         return UU = 397 * UU ^ this.d, UU
+       }
+       normalize() {
+         const UU = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
+         let uU = 0;
+         return 0 !== UU && (uU = 1 / UU), this.normal.x *= uU, this.normal.y *= uU, this.normal.z *= uU, this.d *= uU, this
+       }
+       transform(UU) {
+         const uU = aU._TmpMatrix;
+         UU.invertToRef(uU);
+         const FU = uU.m,
+           tU = this.normal.x,
+           gU = this.normal.y,
+           pU = this.normal.z,
+ ... (6 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L190-L191` → after: `L127-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L127-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L127-L148) · [Before (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L190-L191)

```diff
-       jyU(UU) {
-         return this.r = this.g = this.b = UU, this
+       dotCoordinate(UU) {
+         return this.normal.x * UU.x + this.normal.y * UU.y + this.normal.z * UU.z + this.d
+       }
+       copyFromPoints(UU, uU, FU) {
+         const tU = uU.x - UU.x,
+           aU = uU.y - UU.y,
+           gU = uU.z - UU.z,
+           pU = FU.x - UU.x,
+           nU = FU.y - UU.y,
+           NU = FU.z - UU.z,
+           dU = aU * NU - gU * nU,
+           AU = gU * pU - tU * NU,
+           oU = tU * nU - aU * pU,
+           WU = Math.sqrt(dU * dU + AU * AU + oU * oU);
+         let KU;
+         return KU = 0 !== WU ? 1 / WU : 0, this.normal.x = dU * KU, this.normal.y = AU * KU, this.normal.z = oU * KU, this.d = -(this.normal.x * UU.x + this.normal.y * UU.y + this.normal.z * UU.z), this
+ ... (6 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L193-L197` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L150-L151) · [Before (L193-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L193-L197)

```diff
-       toHexString() {
-         const UU = Math.round(255 * this.r),
-           oU = Math.round(255 * this.g),
-           yU = Math.round(255 * this.b);
-         return "#" + (0, DU.ToHex)(UU) + (0, DU.ToHex)(oU) + (0, DU.ToHex)(yU)
+       static FromArray(UU) {
+         return new aU(UU[0], UU[1], UU[2], UU[3])
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L199-L200` → after: `L153-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L153-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L153-L155) · [Before (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L199-L200)

```diff
-       fromHexString(UU) {
-         return "#" !== UU.substring(0, 1) || 7 !== UU.length || (this.r = parseInt(UU.substring(1, 3), 16) / 255, this.g = parseInt(UU.substring(3, 5), 16) / 255, this.b = parseInt(UU.substring(5, 7), 16) / 255), this
+       static FromPoints(UU, uU, FU) {
+         const tU = new aU(0, 0, 0, 0);
+         return tU.copyFromPoints(UU, uU, FU), tU
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L202-L203` → after: `L157-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L157-L159) · [Before (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L202-L203)

```diff
-       toHSV() {
-         return this.toHSVToRef(new TU)
+       static FromPositionAndNormal(UU, uU) {
+         const FU = new aU(0, 0, 0, 0);
+         return this.FromPositionAndNormalToRef(UU, uU, FU)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L205-L215` → after: `L161-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L161-L162) · [Before (L205-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L205-L215)

```diff
-       toHSVToRef(UU) {
-         const oU = this.r,
-           yU = this.g,
-           qU = this.b,
-           RU = Math.max(oU, yU, qU),
-           DU = Math.min(oU, yU, qU);
-         let VU = 0,
-           kU = 0;
-         const MU = RU,
-           ZU = RU - DU;
-         return 0 !== RU && (kU = ZU / RU), RU != DU && (RU == oU ? (VU = (yU - qU) / ZU, yU < qU && (VU += 6)) : RU == yU ? VU = (qU - oU) / ZU + 2 : RU == qU && (VU = (oU - yU) / ZU + 4), VU *= 60), UU.r = VU, UU.g = kU, UU.b = MU, UU
+       static FromPositionAndNormalToRef(UU, uU, FU) {
+         return FU.normal.XM(uU), FU.normal.normalize(), FU.d = -UU.dot(FU.normal), FU
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L217-L220` → after: `L164-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L164-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L164-L166) · [Before (L217-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L217-L220)

```diff
-       toLinearSpace() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const oU = new TU;
-         return this.toLinearSpaceToRef(oU, UU), oU
+       static SignedDistanceToPlaneFromPositionAndNormal(UU, uU, FU) {
+         const aU = -(uU.x * UU.x + uU.y * UU.y + uU.z * UU.z);
+         return tU.p.Dot(FU, uU) + aU
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L222-L223` → after: `L168-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L168-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L168-L190) · [Before (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L222-L223)

```diff
-       toLinearSpaceToRef(UU) {
-         return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (UU.r = MU(this.r), UU.g = MU(this.g), UU.b = MU(this.b)) : (UU.r = kU(this.r), UU.g = kU(this.g), UU.b = kU(this.b)), this
+     }
+     aU._TmpMatrix = tU.e.Identity()
+   },
+   40392: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       Matrix: () => tU.e,
+       Quaternion: () => tU.h,
+       RegisterMathVector: () => tU.j,
+       TmpVectors: () => tU.m,
+       Vector2: () => tU.n,
+       tL: () => tU.p,
+       Vector4: () => tU.s
+     });
+     var tU = FU(40401);
+     (0, tU.j)()
+   },
+ ... (7 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L225-L228` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L192-L193) · [Before (L225-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L225-L228)

```diff
-       toGammaSpace() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const oU = new TU;
-         return this.toGammaSpaceToRef(oU, UU), oU
+       toGlobal(UU, uU) {
+         return new tU(this.x * UU, this.y * uU, this.width * UU, this.height * uU)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L230-L231` → after: `L195-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L195-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L195-L196) · [Before (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L230-L231)

```diff
-       toGammaSpaceToRef(UU) {
-         return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (UU.r = nU(this.r), UU.g = nU(this.g), UU.b = nU(this.b)) : (UU.r = ZU(this.r), UU.g = ZU(this.g), UU.b = ZU(this.b)), this
+       toGlobalToRef(UU, uU, FU) {
+         return FU.x = this.x * UU, FU.y = this.y * uU, FU.width = this.width * UU, FU.height = this.height * uU, this
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L233-L242` → after: `L198-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L198-L199) · [Before (L233-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L233-L242)

```diff
-       static HSVtoRGBToRef(UU, oU, yU, qU) {
-         const RU = yU * oU,
-           DU = UU / 60,
-           VU = RU * (1 - Math.abs(DU % 2 - 1));
-         let kU = 0,
-           MU = 0,
-           ZU = 0;
-         DU >= 0 && DU <= 1 ? (kU = RU, MU = VU) : DU >= 1 && DU <= 2 ? (kU = VU, MU = RU) : DU >= 2 && DU <= 3 ? (MU = RU, ZU = VU) : DU >= 3 && DU <= 4 ? (MU = VU, ZU = RU) : DU >= 4 && DU <= 5 ? (kU = VU, ZU = RU) : DU >= 5 && DU <= 6 && (kU = RU, ZU = VU);
-         const nU = yU - RU;
-         return qU.r = kU + nU, qU.g = MU + nU, qU.b = ZU + nU, qU
+       clone() {
+         return new tU(this.x, this.y, this.width, this.height)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L244-L246` → after: `L201-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L201-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L201-L214) · [Before (L244-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L244-L246)

```diff
-       static FromHSV(UU, oU, yU) {
-         const qU = new TU(0, 0, 0);
-         return TU.HSVtoRGBToRef(UU, oU, yU, qU), qU
+     }
+   },
+   56837: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => dU
+     });
+     var tU = FU(40401),
+       aU = FU(40429),
+       gU = FU(43759),
+       pU = FU(40409),
+       nU = FU(40516);
+     class NU {
+       constructor(UU, uU, FU, tU) {
+         this.name = UU, this.worldAxisForNormal = uU, this.worldAxisForFileX = FU, this.worldAxisForFileY = tU
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L248-L249` → after: `L216-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L216-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L216-L289) · [Before (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L248-L249)

```diff
-       static FromHexString(UU) {
-         return new TU(0, 0, 0).fromHexString(UU)
+     }
+     class dU {
+       static _NearestPow2Floor(UU) {
+         return UU <= 1 ? 1 : 1 << Math.floor(Math.log2(UU))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(UU) {
+         if (!UU.isCube) return null;
+         UU.vY()?.uL().flushFramebuffer();
+         const uU = UU.getSize().width,
+           FU = UU._sphericalPolynomialTargetSize,
+           tU = FU > 0 ? this._NearestPow2Floor(FU) : 0,
+           aU = !UU.noMipmap && !0 === UU._texture?.generateMipMaps,
+           gU = tU > 0 && tU < uU && aU,
+           pU = gU ? Math.max(0, Math.round(Math.log2(uU / tU))) : 0,
+           nU = gU ? Math.max(1, Math.floor(uU / Math.pow(2, pU))) : uU,
+           NU = UU.readPixels(0, pU, void 0, !1),
+ ... (58 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L251` → after: `L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L291) · [Before (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L251)

```diff
-       static FromArray(UU) {
+       static ConvertCubeMapToSphericalPolynomial(UU) {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L253-L306` → after: `L293-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L293-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L293-L341) · [Before (L253-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L253-L306)

```diff
-         return new TU(UU[oU], UU[oU + 1], UU[oU + 2])
-       }
-       static FromArrayToRef(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           yU = arguments.length > 2 ? arguments[2] : void 0;
-         yU.r = UU[oU], yU.g = UU[oU + 1], yU.b = UU[oU + 2]
-       }
-       static FromInts(UU, oU, yU) {
-         return new TU(UU / 255, oU / 255, yU / 255)
-       }
-       static Lerp(UU, oU, yU) {
-         const qU = new TU(0, 0, 0);
-         return TU.LerpToRef(UU, oU, yU, qU), qU
-       }
-       static LerpToRef(UU, oU, yU, qU) {
-         qU.r = UU.r + (oU.r - UU.r) * yU, qU.g = UU.g + (oU.g - UU.g) * yU, qU.b = UU.b + (oU.b - UU.b) * yU
- ... (38 more removed lines; see GitHub link above)
+         const FU = uU > 0 ? this._NearestPow2Floor(uU) : 0;
+         if (FU > 0 && UU.size > FU) {
+           const uU = 5 === UU.format ? 4 : 3,
+             tU = ["right", "left", "up", "down", "front", "back"],
+             aU = {};
+           for (const gU of tU) aU[gU] = this._DownsampleFace(UU[gU], UU.size, FU, uU);
+           UU = {
+             ...UU,
+             ...aU,
+             size: FU
+           }
+         }
+         const tU = new gU.b;
+         let NU = 0;
+         const dU = 2 / UU.size,
+           AU = dU,
+ ... (33 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L308-L309` → after: `L343-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L343-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L343-L402) · [Before (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L308-L309)

```diff
-       static Purple() {
-         return new TU(.5, 0, .5)
+     }
+     dU._FileFaces = [new NU("right", new tU.p(1, 0, 0), new tU.p(0, 0, -1), new tU.p(0, -1, 0)), new NU("left", new tU.p(-1, 0, 0), new tU.p(0, 0, 1), new tU.p(0, -1, 0)), new NU("up", new tU.p(0, 1, 0), new tU.p(1, 0, 0), new tU.p(0, 0, 1)), new NU("down", new tU.p(0, -1, 0), ne … [truncated]
+   },
+   56723: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => tU.g,
+       d: () => tU.o
+     });
+     var tU = FU(43811);
+     (0, tU.t)()
+   },
+   41232: (UU, uU, FU) => {
+     function tU() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (UU => {
+         const uU = 16 * Math.random() | 0;
+         return ("x" === UU ? uU : 3 & uU | 8).toString(16)
+ ... (44 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L311-L312` → after: `L404-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L404-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L404-L406) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L311-L312)

```diff
-       static Magenta() {
-         return new TU(1, 0, 1)
+       static async EncodeTextureToRGBD(UU, uU) {
+         let tU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         return uU.uL().isWebGPU ? await FU.e(696).then((() => FU(67478))) : await FU.e(678).then((() => FU(67472))), await (0, aU.c)("rgbdEncode", UU, uU, tU, 1, 5)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L314-L315` → after: `L408-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L408-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L408-L451) · [Before (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L314-L315)

```diff
-       static Yellow() {
-         return new TU(1, 1, 0)
+     }
+   },
+   67270: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       AsyncLoop: () => tU.d,
+       RegisterTools: () => tU.f,
+       Tools: () => tU.i,
+       className: () => tU.m
+     });
+     var tU = FU(43859);
+     (0, tU.f)()
+   },
+   56909: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => aU
+     });
+ ... (28 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L317-L318` → after: `L453-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L453-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L453-L479) · [Before (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L317-L318)

```diff
-       static Gray() {
-         return new TU(.5, .5, .5)
+     }
+     class aU extends tU {
+       constructor(UU, uU) {
+         let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aU.DefaultOptions;
+         super([]), this._maxWorkers = UU, this._createWorkerAsync = uU, this._options = FU
+       }
+       push(UU) {
+         if (!this._executeOnIdleWorker(UU))
+           if (this._workerInfos.length < this._maxWorkers) {
+             const uU = {
+               workerPromise: this._createWorkerAsync(),
+               idle: !1
+             };
+             this._workerInfos.push(uU), this._execute(uU, UU)
+           } else this._pendingActions.push(UU)
+       }
+ ... (11 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L320-L321` → after: `L481-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L481-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L481-L671) · [Before (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L320-L321)

```diff
-       static Teal() {
-         return new TU(0, 1, 1)
+     }
+     aU.DefaultOptions = {
+       idleTimeElapsedBeforeRelease: 1e3
+     }
+   },
+   67306: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       AbstractThreeMfSerializer: () => Yn,
+       BVHExporter: () => yp,
+       ContentTypeFileName: () => en,
+       DefaultXmlSerializerFormatOptions: () => fp,
+       DefaultXmlSerializerNumberOptions: () => Rp,
+       EXT_lights_area: () => ba,
+       EXT_mesh_gpu_instancing: () => Bt,
+       EXT_texture_avif: () => pp,
+       EXT_texture_webp: () => Fp,
+ ... (175 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L323-L324` → after: `L673-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L673-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L673-L679) · [Before (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L323-L324)

```diff
-       static Random() {
-         return new TU(Math.random(), Math.random(), Math.random())
+       static MTL(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "mat1";
+         const FU = [],
+           tU = UU.material;
+         FU.push("newmtl " + uU), FU.push("  Ns " + tU.specularPower.toFixed(4)), FU.push("  Ni 1.5000"), FU.push("  d " + tU.alpha.toFixed(4)), FU.push("  Tr 0.0000"), FU.push("  Tf 1.0000 1.0000 1.0000"), FU.push("  illum 2"), FU.push("  Ka " + tU.ambientColor.r.toFixed(4) + " " … [truncated]
+         tU.ambientTexture && FU.push("  map_Ka " + tU.ambientTexture.name), tU.diffuseTexture && FU.push("  map_Kd " + tU.diffuseTexture.name), tU.specularTexture && FU.push("  map_Ks " + tU.specularTexture.name), tU.bumpTexture && FU.push("  map_bump -imfchan z " + tU.bumpTextur … [truncated]
+         return FU.join("\n")
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L327` → after: `L682-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L682-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L682-L683) · [Before (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L327)

```diff
-     TU._V8PerformanceHack = new TU(.5, .5, .5), TU._BlackReadOnly = TU.Black();
+     var nU = 0,
+       NU = FU(56723);
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L330-L351` → after: `L686-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L686-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L686-L698) · [Before (L330-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L330-L351)

```diff
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
-         this.r = UU, this.g = oU, this.b = yU, this.a = qU
-       }
-       LVU() {
-         return [this.r, this.g, this.b, this.a]
-       }
-       toArray(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return UU[oU] = this.r, UU[oU + 1] = this.g, UU[oU + 2] = this.b, UU[oU + 3] = this.a, this
-       }
-       nT(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return this.r = UU[oU], this.g = UU[oU + 1], this.b = UU[oU + 2], this.a = UU[oU + 3], this
- ... (6 more removed lines; see GitHub link above)
+         this.files = {}
+       }
+       get glTFFiles() {
+         return this.files
+       }
+       downloadFiles() {
+         for (const UU in this.files) {
+           const uU = this.files[UU],
+             FU = new Blob([uU], {
+               type: (0, NU.c)(UU)
+             });
+           aU.Tools.Download(FU, UU)
+         }
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L353-L354` → after: `L700-L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L700-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L700-L762) · [Before (L353-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L353-L354)

```diff
-       addToRef(UU, oU) {
-         return oU.r = this.r + UU.r, oU.g = this.g + UU.g, oU.b = this.b + UU.b, oU.a = this.a + UU.a, oU
+     }
+     var AU = FU(44914),
+       oU = FU(44877),
+       WU = FU(56714),
+       KU = FU(44883),
+       xU = FU(43605),
+       LU = FU(40425),
+       eU = FU(40512),
+       bU = FU(40429);
+     const qU = bU.HighestCommonFactor,
+       CU = {
+         ...bU,
+         TwoPi: 2 * Math.PI,
+         Sign: Math.sign,
+         Log2: Math.log2,
+         HCF: qU
+ ... (47 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L356-L357` → after: `L764-L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L764-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L764-L994) · [Before (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L356-L357)

```diff
-       addInPlace(UU) {
-         return this.r += UU.r, this.g += UU.g, this.b += UU.b, this.a += UU.a, this
+     }
+     let fU = (() => {
+       var UU, uU, FU, tU, aU, gU, pU, nU, NU, dU;
+       let AU, oU, WU, KU, xU, LU, eU, bU, qU, CU = XU.e,
+         vU = [],
+         iU = [],
+         sU = [],
+         GU = [],
+         PU = [],
+         yU = [],
+         cU = [],
+         zU = [],
+         JU = [],
+         SU = [],
+         ZU = [],
+         jU = [],
+ ... (215 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L359-L360` → after: `L996-L1392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L996-L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L996-L1392) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L359-L360)

```diff
-       addInPlaceFromFloats(UU, oU, yU, qU) {
-         return this.r += UU, this.g += oU, this.b += yU, this.a += qU, this
+     }
+     let Uu = (() => {
+       var UU, uU, FU, tU, aU, gU, pU, nU, NU, dU;
+       let AU, oU, WU, KU, xU, LU, eU, bU, qU, CU, vU, iU, sU, GU, PU = XU.e,
+         yU = [],
+         cU = [],
+         zU = [],
+         JU = [],
+         SU = [],
+         ZU = [],
+         jU = [],
+         QU = [],
+         rU = [],
+         IU = [],
+         kU = [],
+         BU = [],
+ ... (381 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L362-L363` → after: `L1394-L1602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1394-L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L1394-L1602) · [Before (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L362-L363)

```diff
-       subtract(UU) {
-         return new hU(this.r - UU.r, this.g - UU.g, this.b - UU.b, this.a - UU.a)
+     }
+     let Fu = (() => {
+       var UU, uU, FU, tU;
+       let aU, gU, pU, nU, NU, dU, AU, oU = XU.e,
+         WU = [],
+         KU = [],
+         xU = [],
+         LU = [],
+         eU = [],
+         bU = [],
+         qU = [],
+         CU = [],
+         vU = [],
+         iU = [],
+         sU = [],
+         GU = [],
+ ... (193 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L365-L366` → after: `L1604-L2844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1604-L2844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L1604-L2844) · [Before (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L365-L366)

```diff
-       subtractToRef(UU, oU) {
-         return oU.r = this.r - UU.r, oU.g = this.g - UU.g, oU.b = this.b - UU.b, oU.a = this.a - UU.a, oU
+     }
+     let au = (() => {
+       var UU, uU, FU, tU;
+       let aU, gU, pU, nU, NU, dU = XU.e,
+         AU = [],
+         oU = [],
+         WU = [],
+         KU = [],
+         xU = [],
+         LU = [],
+         eU = [],
+         bU = [],
+         qU = [],
+         CU = [];
+       return UU = class extends dU {
+         get isEnabled() {
+ ... (1225 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L368-L369` → after: `L2846-L3409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2846-L3409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L2846-L3409) · [Before (L368-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L368-L369)

```diff
-       zZU(UU) {
-         return this.r -= UU.r, this.g -= UU.g, this.b -= UU.b, this.a -= UU.a, this
+     }
+     class iu extends((0, eu.d)(mU.e)) {}
+     let su = (() => {
+       var UU, uU;
+       let tU, aU = iu,
+         pU = [],
+         nU = [];
+       return UU = class extends aU {
+         get realTimeFiltering() {
+           return this._realTimeFiltering
+         }
+         set realTimeFiltering(UU) {
+           this._realTimeFiltering = UU, this.SaU(1)
+         }
+         get realTimeFilteringQuality() {
+           return this._realTimeFilteringQuality
+ ... (548 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L371-L372` → after: `L3411-L3423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R3411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L3411-L3423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L3411-L3423) · [Before (L371-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L371-L372)

```diff
-       subtractFromFloats(UU, oU, yU, qU) {
-         return new hU(this.r - UU, this.g - oU, this.b - yU, this.a - qU)
+       _rebuild() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           FU = arguments.length > 2 ? arguments[2] : void 0;
+         if (this._count < 1 || UU) return;
+         const tU = this._createInternaTextureIndexMapping();
+         this.releaseInternalTextures(), this._createInternalTextures(), uU && (this._releaseTextures(), this._createTextures(FU));
+         const aU = this._renderTarget.textures;
+         for (let gU = 0; gU < aU.length; gU++) {
+           const UU = this._textures[gU];
+           void 0 !== tU[gU] && this._renderTarget.setTexture(aU[tU[gU]], gU), UU._texture = aU[gU], UU._texture && (UU._noMipmap = !UU._texture.useMipMaps, UU._useSRGBBuffer = UU._texture._useSRGBBuffer)
+         }
+         1 !== this.samples && this._renderTarget.setSamples(this.samples, !this._drawOnlyOnFirstAttachmentByDefault, !0)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L374-L375` → after: `L3425-L3426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R3425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L3425-L3426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L3425-L3426) · [Before (L374-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L374-L375)

```diff
-       subtractFromFloatsToRef(UU, oU, yU, qU, RU) {
-         return RU.r = this.r - UU, RU.g = this.g - oU, RU.b = this.b - yU, RU.a = this.a - qU, RU
+       _createInternalTextures() {
+         this._renderTarget = this._getEngine().createMultipleRenderTarget(this._size, this._multiRenderTargetOptions, !this._drawOnlyOnFirstAttachmentByDefault), this._texture = this._renderTarget.texture
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L377-L378` → after: `L3428-L3430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R3428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L3428-L3430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L3428-L3430) · [Before (L377-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L377-L378)

```diff
-       scale(UU) {
-         return new hU(this.r * UU, this.g * UU, this.b * UU, this.a * UU)
+       _releaseTextures() {
+         if (this._textures)
+           for (let UU = 0; UU < this._textures.length; UU++) this._textures[UU]._texture = null, this._textures[UU].dispose()
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L380-L381` → after: `L3432-L3438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R3432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L3432-L3438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L3432-L3438) · [Before (L380-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L380-L381)

```diff
-       scaleInPlace(UU) {
-         return this.r *= UU, this.g *= UU, this.b *= UU, this.a *= UU, this
+       _createTextures(UU) {
+         const uU = this._renderTarget.textures;
+         this._textures = [];
+         for (let FU = 0; FU < uU.length; FU++) {
+           const tU = new zU.h(null, this.vY());
+           UU?.[FU] && (tU.name = UU[FU]), tU._texture = uU[FU], tU._texture && (tU._noMipmap = !tU._texture.useMipMaps, tU._useSRGBBuffer = tU._texture._useSRGBBuffer), this._textures.push(tU)
+         }
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L383-L384` → after: `L3440-L3445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R3440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L3440-L3445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L3440-L3445) · [Before (L383-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L383-L384)

```diff
-       scaleToRef(UU, oU) {
-         return oU.r = this.r * UU, oU.g = this.g * UU, oU.b = this.b * UU, oU.a = this.a * UU, oU
+       setInternalTexture(UU, uU) {
+         let FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         if (this.renderTarget && (0 === uU && (this._texture = UU), this.renderTarget.setTexture(UU, uU, FU), this.textures[uU] || (this.textures[uU] = new zU.h(null, this.vY()), this.textures[uU].name = this._textureNames?.[uU] ?? this.textures[uU].name), this.textures[uU]._text … [truncated]
+           let FU;
+           FU = UU.is2DArray ? 35866 : UU.isCube ? 34067 : UU.is3D ? 32879 : 3553, this._multiRenderTargetOptions.targetTypes[uU] = FU
+         }
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L386-L387` → after: `L3447-L3483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R3447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L3447-L3483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L3447-L3483) · [Before (L386-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L386-L387)

```diff
-       scaleAndAddToRef(UU, oU) {
-         return oU.r += this.r * UU, oU.g += this.g * UU, oU.b += this.b * UU, oU.a += this.a * UU, oU
+       setLayerAndFaceIndex(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
+           FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
+         this.textures[UU] && this.renderTarget && (this._multiRenderTargetOptions.layerIndex && (this._multiRenderTargetOptions.layerIndex[UU] = uU), this._multiRenderTargetOptions.faceIndex && (this._multiRenderTargetOptions.faceIndex[UU] = FU), this.renderTarget.setLayerAndFace … [truncated]
+       }
+       setLayerAndFaceIndices(UU, uU) {
+         this.renderTarget && (this._multiRenderTargetOptions.layerIndex = UU, this._multiRenderTargetOptions.faceIndex = uU, this.renderTarget.setLayerAndFaceIndices(UU, uU))
+       }
+       get samples() {
+         return this._samples
+       }
+       set samples(UU) {
+         this._renderTarget ? this._samples = this._renderTarget.setSamples(UU) : this._samples = UU
+       }
+       resize(UU) {
+         this._processSizeParameter(UU), this._rebuild(!1, void 0, this._textureNames)
+ ... (21 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L389-L393` → after: `L3485-L3490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R3485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L3485-L3490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L3485-L3490) · [Before (L389-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L389-L393)

```diff
-       clampToRef() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           yU = arguments.length > 2 ? arguments[2] : void 0;
-         return yU.r = (0, DU.Clamp)(this.r, UU, oU), yU.g = (0, DU.Clamp)(this.g, UU, oU), yU.b = (0, DU.Clamp)(this.b, UU, oU), yU.a = (0, DU.Clamp)(this.a, UU, oU), yU
+       releaseInternalTextures() {
+         const UU = this._renderTarget?.textures;
+         if (UU) {
+           for (let uU = UU.length - 1; uU >= 0; uU--) this._textures[uU]._texture = null;
+           this._renderTarget?.dispose(), this._renderTarget = null
+         }
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L395-L396` → after: `L3492-L3496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R3492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L3492-L3496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L3492-L3496) · [Before (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L395-L396)

```diff
-       multiply(UU) {
-         return new hU(this.r * UU.r, this.g * UU.g, this.b * UU.b, this.a * UU.a)
+     }
+     var ju = FU(43929);
+     class Qu {
+       constructor(UU) {
+         this.name = ju.e.NAME_GEOMETRYBUFFERRENDERER, this.de = UU
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L398-L399` → after: `L3498-L3499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R3498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L3498-L3499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L3498-L3499) · [Before (L398-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L398-L399)

```diff
-       multiplyToRef(UU, oU) {
-         return oU.r = this.r * UU.r, oU.g = this.g * UU.g, oU.b = this.b * UU.b, oU.a = this.a * UU.a, oU
+       register() {
+         this.de._gatherRenderTargetsStage.registerStep(ju.e.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER, this, this._gatherRenderTargets)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L401-L402` → after: `L3501-L3504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R3501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L3501-L3504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L3501-L3504) · [Before (L401-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L401-L402)

```diff
-       multiplyInPlace(UU) {
-         return this.r *= UU.r, this.g *= UU.g, this.b *= UU.b, this.a *= UU.a, this
+       rebuild() {}
+       dispose() {}
+       _gatherRenderTargets(UU) {
+         this.de._geometryBufferRenderer && UU.push(this.de._geometryBufferRenderer.getGBuffer())
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L404-L405` → after: `L3506-L3577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R3506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L3506-L3577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L3506-L3577) · [Before (L404-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L404-L405)

```diff
-       multiplyByFloats(UU, oU, yU, qU) {
-         return new hU(this.r * UU, this.g * oU, this.b * yU, this.a * qU)
+     }
+     let ru = !1;
+     var Iu;
+     ! function(UU) {
+       UU[UU.Small = 0] = "Small", UU[UU.Medium = 1] = "Medium", UU[UU.Large = 2] = "Large", UU[UU.ExtraLarge = 3] = "ExtraLarge"
+     }(Iu || (Iu = {}));
+     const ku = ["diffuseSampler", "bumpSampler", "reflectivitySampler", "albedoSampler", "morphTargets", "boneSampler", "transmissionWeightSampler", "subsurfaceWeightSampler", "iblShadowSampler"],
+       Bu = ["world", "mBones", "viewProjection", "diffuseMatrix", "alphaCutOff", "view", "previousWorld", "previousViewProjection", "mPreviousBones", "bumpMatrix", "reflectivityMatrix", "albedoMatrix", "reflectivityColor", "albedoColor", "reflectionMatrix", "vTransmissionWeight", … [truncated]
+     class Mu {
+       get renderTransparentMeshes() {
+         return this._renderTransparentMeshes
+       }
+       set renderTransparentMeshes(UU) {
+         if (UU && this._enableMeshBlendTag && !this._scene.uL().getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
+         this._renderTransparentMeshes = UU
+       }
+ ... (56 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L407-L408` → after: `L3579-L3580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R3579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L3579-L3580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L3579-L3580) · [Before (L407-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L407-L408)

```diff
-       divide(UU) {
-         throw new ReferenceError("Can not divide a color")
+       get enableDepth() {
+         return this._enableDepth
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L410-L411` → after: `L3582-L3583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R3582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L3582-L3583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L3582-L3583) · [Before (L410-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L410-L411)

```diff
-       divideToRef(UU, oU) {
-         throw new ReferenceError("Can not divide a color")
+       set enableDepth(UU) {
+         this._enableDepth = UU, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L413-L414` → after: `L3585-L3586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R3585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L3585-L3586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L3585-L3586) · [Before (L413-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L413-L414)

```diff
-       divideInPlace(UU) {
-         throw new ReferenceError("Can not divide a color")
+       get enableNormal() {
+         return this._enableNormal
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L416-L417` → after: `L3588-L3589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R3588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L3588-L3589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L3588-L3589) · [Before (L416-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L416-L417)

```diff
-       minimizeInPlace(UU) {
-         return this.r = Math.min(this.r, UU.r), this.g = Math.min(this.g, UU.g), this.b = Math.min(this.b, UU.b), this.a = Math.min(this.a, UU.a), this
+       set enableNormal(UU) {
+         this._enableNormal = UU, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L419-L420` → after: `L3591-L3592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R3591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L3591-L3592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L3591-L3592) · [Before (L419-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L419-L420)

```diff
-       maximizeInPlace(UU) {
-         return this.r = Math.max(this.r, UU.r), this.g = Math.max(this.g, UU.g), this.b = Math.max(this.b, UU.b), this.a = Math.max(this.a, UU.a), this
+       get enablePosition() {
+         return this._enablePosition
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L422-L423` → after: `L3594-L3595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R3594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L3594-L3595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L3594-L3595) · [Before (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L422-L423)

```diff
-       minimizeInPlaceFromFloats(UU, oU, yU, qU) {
-         return this.r = Math.min(UU, this.r), this.g = Math.min(oU, this.g), this.b = Math.min(yU, this.b), this.a = Math.min(qU, this.a), this
+       set enablePosition(UU) {
+         this._enablePosition = UU, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L425-L426` → after: `L3597-L3598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R3597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L3597-L3598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L3597-L3598) · [Before (L425-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L425-L426)

```diff
-       maximizeInPlaceFromFloats(UU, oU, yU, qU) {
-         return this.r = Math.max(UU, this.r), this.g = Math.max(oU, this.g), this.b = Math.max(yU, this.b), this.a = Math.max(qU, this.a), this
+       get enableVelocity() {
+         return this._enableVelocity
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L428-L429` → after: `L3600-L3601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R3600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L3600-L3601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L3600-L3601) · [Before (L428-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L428-L429)

```diff
-       floorToRef(UU) {
-         throw new ReferenceError("Can not floor a color")
+       set enableVelocity(UU) {
+         this._enableVelocity = UU, UU || (this._previousTransformationMatrices = {}), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets()), this._scene.needsPreviousWorldMatrices = UU
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L431-L432` → after: `L3603-L3604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R3603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L3603-L3604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L3603-L3604) · [Before (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L431-L432)

```diff
-       floor() {
-         throw new ReferenceError("Can not floor a color")
+       get enableVelocityLinear() {
+         return this._enableVelocityLinear
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L434-L435` → after: `L3606-L3607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R3606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L3606-L3607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L3606-L3607) · [Before (L434-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L434-L435)

```diff
-       fractToRef(UU) {
-         throw new ReferenceError("Can not fract a color")
+       set enableVelocityLinear(UU) {
+         this._enableVelocityLinear = UU, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L437-L438` → after: `L3609-L3610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R3609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L3609-L3610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/290.js#L3609-L3610) · [Before (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/290.js#L437-L438)

```diff
-       fract() {
-         throw new ReferenceError("Can not fract a color")
+       get enableReflectivity() {
+         return this._enableReflectivity
```
