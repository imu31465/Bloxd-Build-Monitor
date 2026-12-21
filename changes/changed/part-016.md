# Changed — Bundle Modifications Report (Part 016 / 073)

- **Updated at**: `2026-12-22T01:01 JST`
- **Part**: `16 / 73` (**315** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 015](part-015.md) · [Part 017 →](part-017.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/329.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a · continued)

- **File**: `bundles/bloxd.io/chunks/js/329.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab)

#### 9. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L65` → after: `L1910-L1913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR1910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L1910-L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/329.js#L1910-L1913) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/329.js#L65)

```diff
-       return jk === Rk.pageAccountId && null !== Qk && (Qk === rk.d.ANONYMOUS || (0, Yk.b)(Qk)) && !(0, Tk.f)(Tk.c.get("gameState"))
+       return (0, AE.jsx)("span", {
+         className: `brv-key${XE?" brv-key-held":""}${uE?" brv-key-wide":""}`,
+         children: mE
+       })
```

#### 10. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L68` → after: `L1926-L2074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR1926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L1926-L2074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/329.js#L1926-L2074) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/329.js#L68)

```diff
-     function Lk(kk, Rk) {
+     function JX(EE) {
+       const [mE, XE] = (0, uE.useState)({
+         bits: 0,
+         presses: []
+       });
+       return (0, uE.useEffect)((() => {
+         let mE = 0,
+           uE = "";
+         const OE = () => {
+           mE = requestAnimationFrame(OE);
+           const pE = EE.timeline.toTime(EE.getPositionMs()),
+             {
+               actions: lE,
+               keys: UE
+             } = EE.input,
+             cE = function(EE, mE) {
+ ... (133 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L70-L72` → after: `L2076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR2076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L2076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/329.js#L2076) · [Before (L70-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/329.js#L70-L72)

```diff
-         unread: jk,
-         pageAccountId: rk,
-         backup: Yk
+         path: mE
```

#### 12. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L74-L78` → after: `L2078-L2709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR2078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L2078-L2709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/329.js#L2078-L2709) · [Before (L74-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/329.js#L74-L78)

```diff
-       (0, Qk.logClientLineFromEveryPage)("guest_backup_conflict", {
-         outcome: kk,
-         unread: jk ? "1" : "0",
-         page: rk,
-         backup: Yk.accountId
+       return (0, AE.jsx)("svg", {
+         viewBox: "0 0 24 24",
+         "aria-hidden": !0,
+         children: (0, AE.jsx)("path", {
+           d: mE
+         })
+       })
+     }
+     const HX = {
+       play: "M7 4v16l13-8z",
+       pause: "M6 4h4v16H6zm8 0h4v16h-4z",
+       fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
+     };
+ 
+     function hX(EE) {
+       let {
+ ... (616 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/330.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/330.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2)

#### 1. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L4-L9` → after: `L5-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L5-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/330.js#L5-L10) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/330.js#L4-L9)

```diff
-   44022: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       reportLowDroppedToClassic: () => Ek,
-       reportShaderPackCouldntRun: () => Ak,
-       reportShaderPackFailedInGame: () => Ck,
-       reportShaderPackSession: () => Gk
+   43467: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => il,
+       d: () => sl,
+       f: () => Rl,
+       h: () => qD
```

#### 2. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L11-L18` → after: `L12-L7036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L12-L7036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/330.js#L12-L7036) · [Before (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/330.js#L11-L18)

```diff
-     var rk = jk(761),
-       Yk = jk(920),
-       Qk = jk(2005),
-       wk = jk(2421),
-       Tk = jk(2015),
-       ck = jk(41976),
-       yk = jk(1245),
-       Uk = jk(5713);
+     var uE, OE = Object.defineProperty,
+       pE = (EE, mE, XE) => ((EE, mE, XE) => mE in EE ? OE(EE, mE, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: XE
+       }) : EE[mE] = XE)(EE, "symbol" !== typeof mE ? mE + "" : mE, XE),
+       lE = Object.defineProperty,
+       UE = (EE, mE, XE) => ((EE, mE, XE) => mE in EE ? lE(EE, mE, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: XE
+       }) : EE[mE] = XE)(EE, "symbol" !== typeof mE ? mE + "" : mE, XE),
+       DE = (EE => (EE[EE.Document = 0] = "Document", EE[EE.DocumentType = 1] = "DocumentType", EE[EE.Element = 2] = "Element", EE[EE.Text = 3] = "Text", EE[EE.CDATA = 4] = "CDATA", EE[EE.Comment = 5] = "Comment", EE))(DE || {});
+     const qE = {
+ ... (7009 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L21` → after: `L7039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R7039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L7039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/330.js#L7039) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/330.js#L21)

```diff
-       (0, wk.reportClientError)("matchmake_failed", kk, rk.k[rk.k.SHADER_PACK])
+       return Boolean(EE.changedTouches)
```

#### 4. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L25-L26` → after: `L7043-L8590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R7043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L7043-L8590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/330.js#L7043-L8590) · [Before (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/330.js#L25-L26)

```diff
-       Ak("shaderPack:failedToCompile"), Uk.shaderPackPage.loadActivePreset().then((async kk => {
-         if (null !== kk && void 0 !== kk && kk.presetCopy) {
+       let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
+       "NodeList" in EE && !EE.NodeList.prototype.forEach && (EE.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in EE && !EE.DOMTokenList.prototype.forEach && (EE.DOMTokenList.prototype.forEach = Array.prototype.forEach)
+     }
+ 
+     function el(EE) {
+       const mE = {},
+         XE = (EE, XE) => {
+           const uE = {
+             value: EE,
+             parent: XE,
+             children: []
+           };
+           return mE[EE.node.id] = uE, uE
+         },
+         uE = [];
+       for (const OE of EE) {
+ ... (1532 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L28-L31` → after: `L8592-L8594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R8592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L8592-L8594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/330.js#L8592-L8594) · [Before (L28-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/330.js#L28-L31)

```diff
-             turnOffFailedPreset: Rk
-           } = await jk.e(196).then((() => jk(10138)));
-           await Rk(kk.presetCopy)
-         } else if (null !== kk && void 0 !== kk && kk.fromTestArm) {
+             id: mE
+           } = EE.data;
+           if (lE.set(mE, !1), !("base64" in EE.data)) return;
```

#### 6. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L33-L35` → after: `L8596-L8651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R8596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L8596-L8651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/330.js#L8596-L8651) · [Before (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/330.js#L33-L35)

```diff
-             noteShaderPackPresetV2LowFailed: kk
-           } = await Promise.resolve().then((() => jk(5802)));
-           kk()
+             base64: XE,
+             type: uE,
+             width: OE,
+             height: pE
+           } = EE.data;
+           this.mutationCb({
+             id: mE,
+             type: fl["2D"],
+             commands: [{
+               property: "clearRect",
+               args: [0, 0, OE, pE]
+             }, {
+               property: "drawImage",
+               args: [{
+                 rr_type: "ImageBitmap",
+                 args: [{
+ ... (40 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L37-L39` → after: `L8653-L8794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R8653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L8653-L8794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/330.js#L8653-L8794) · [Before (L37-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/330.js#L37-L39)

```diff
-       })).catch((kk => {
-         console.error("Failed to turn off the shader pack preset", kk)
-       }))
+       }
+       initCanvasMutationObserver(EE, mE, XE) {
+         this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
+         const uE = AU(EE, mE, XE, !1),
+           OE = function(EE, mE, XE, uE) {
+             const OE = [],
+               pE = Object.getOwnPropertyNames(mE.CanvasRenderingContext2D.prototype);
+             for (const lE of pE) try {
+               if ("function" !== typeof mE.CanvasRenderingContext2D.prototype[lE]) continue;
+               const pE = ap(mE.CanvasRenderingContext2D.prototype, lE, (function(OE) {
+                 return function() {
+                   for (var pE = arguments.length, UE = new Array(pE), DE = 0; DE < pE; DE++) UE[DE] = arguments[DE];
+                   return ql(this.canvas, XE, uE, !0) || setTimeout((() => {
+                     const XE = MU(UE, mE, this);
+                     EE(this.canvas, {
+                       type: fl["2D"],
+ ... (126 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L43-L49` → after: `L8808-L8995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R8808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L8808-L8995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/330.js#L8808-L8995) · [Before (L43-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/330.js#L43-L49)

```diff
-       Ak("shaderPack:lowDroppedToClassic"), Uk.shaderPackPage.loadActivePreset().then((async kk => {
-         if (null !== kk && void 0 !== kk && kk.presetCopy) {
-           const {
-             turnOffFailedPreset: Rk
-           } = await jk.e(196).then((() => jk(10138)));
-           await Rk(kk.presetCopy)
-         } else if (null !== kk && void 0 !== kk && kk.fromTestArm) {
+       let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       const {
+         emit: mE,
+         checkoutEveryNms: XE,
+         checkoutEveryNth: uE,
+         blockClass: OE = "rr-block",
+         blockSelector: pE = null,
+         ignoreClass: lE = "rr-ignore",
+         ignoreSelector: UE = null,
+         maskTextClass: DE = "rr-mask",
+         maskTextSelector: qE = null,
+         inlineStylesheet: CE = !0,
+         maskAllInputs: IE,
+         maskInputOptions: cE,
+         slimDOMOptions: LE,
+         maskInputFn: ME,
+ ... (172 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L51-L53` → after: `L8997-L9245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R8997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L8997-L9245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/330.js#L8997-L9245) · [Before (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/330.js#L51-L53)

```diff
-             noteShaderPackPresetV2LowDroppedOnGl: kk
-           } = await Promise.resolve().then((() => jk(5802)));
-           kk()
+             mirror: XE = new jE,
+             blockClass: uE = "rr-block",
+             blockSelector: OE = null,
+             maskTextClass: pE = "rr-mask",
+             maskTextSelector: lE = null,
+             inlineStylesheet: UE = !0,
+             inlineImages: DE = !1,
+             recordCanvas: qE = !1,
+             maskAllInputs: CE = !1,
+             maskTextFn: IE,
+             maskInputFn: cE,
+             slimDOM: LE = !1,
+             dataURLOptions: ME,
+             preserveWhiteSpace: eE,
+             onSerialize: AE,
+             onIframeLoad: PE,
+ ... (233 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L55-L57` → after: `L9247-L9249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R9247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L9247-L9249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/330.js#L9247-L9249) · [Before (L55-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/330.js#L55-L57)

```diff
-       })).catch((kk => {
-         console.error("Failed to turn off the Low WebGL2 dropped", kk)
-       }))
+       } catch (ZE) {
+         console.warn(ZE)
+       }
```

#### 11. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L59` → after: `L9251-L9264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R9251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L9251-L9264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/330.js#L9251-L9264) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/330.js#L59)

```diff
-     async function Gk(kk, Rk) {
+ 
+     function sU() {
+       let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
+         mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
+       if ("scrollBehavior" in mE.documentElement.style && !0 !== EE.__forceSmoothScrollPolyfill__) return;
+       const XE = EE.HTMLElement || EE.Element,
+         uE = {
+           scroll: EE.scroll || EE.scrollTo,
+           scrollBy: EE.scrollBy,
+           elementScroll: XE.prototype.scroll || UE,
+           scrollIntoView: XE.prototype.scrollIntoView
+         },
+         OE = EE.performance && EE.performance.now ? EE.performance.now.bind(EE.performance) : Date.now;
+       const pE = (lE = EE.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(lE) ? 1 : 0);
```

#### 12. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L61-L68` → after: `L9266-L9356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R9266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L9266-L9356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/330.js#L9266-L9356) · [Before (L61-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/330.js#L61-L68)

```diff
-       const rk = null === (jk = await Uk.shaderPackPage.preload()) || void 0 === jk ? void 0 : jk.listing,
-         wk = (0, ck.d)();
-       rk && null !== wk && await Tk.d.reportShaderPackSession(kk, {
-         packId: rk.packId,
-         sourceHash: rk.sourceHash,
-         game: (0, Qk.f)(Rk, Yk.C, "other"),
-         playSessionId: wk,
-         visitSessionId: (0, yk.getVisitSessionId)()
+ 
+       function UE(EE, mE) {
+         this.scrollLeft = EE, this.scrollTop = mE
+       }
+ 
+       function DE(EE) {
+         if (null === EE || "object" !== typeof EE || void 0 === EE.behavior || "auto" === EE.behavior || "instant" === EE.behavior) return !0;
+         if ("object" === typeof EE && "smooth" === EE.behavior) return !1;
+         throw new TypeError("behavior member of ScrollOptions " + EE.behavior + " is not a valid value for enumeration ScrollBehavior.")
+       }
+ 
+       function qE(EE, mE) {
+         return "Y" === mE ? EE.clientHeight + pE < EE.scrollHeight : "X" === mE ? EE.clientWidth + pE < EE.scrollWidth : void 0
+       }
+ 
+       function CE(mE, XE) {
+ ... (75 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L91-L93` → after: `L9418-L9424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R9418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L9418-L9424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/330.js#L9418-L9424) · [Before (L91-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/330.js#L91-L93)

```diff
-     function Uk() {
-       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.m;
-       (0, Qk.f)(kk, Tk)
+     function BU(EE, mE) {
+       if (EE.type === il.IncrementalSnapshot && EE.data.source === sl.MouseMove && EE.data.positions && EE.data.positions.length) {
+         const XE = EE.data.positions[0].timeOffset,
+           uE = EE.timestamp + XE;
+         return EE.delay = uE - mE, uE - mE
+       }
+       return EE.delay = EE.timestamp - mE, EE.delay
```

#### 14. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L96-L97` → after: `L9427-L9446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R9427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L9427-L9446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/330.js#L9427-L9446) · [Before (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/330.js#L96-L97)

```diff
-     function Ak() {
-       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.m).setItem(yk, !0)
+     function fU(EE, mE) {
+       var XE = "function" == typeof Symbol && EE[Symbol.iterator];
+       if (!XE) return EE;
+       var uE, OE, pE = XE.call(EE),
+         lE = [];
+       try {
+         for (;
+           (void 0 === mE || mE-- > 0) && !(uE = pE.next()).done;) lE.push(uE.value)
+       } catch (UE) {
+         OE = {
+           error: UE
+         }
+       } finally {
+         try {
+           uE && !uE.done && (XE = pE.return) && XE.call(pE)
+         } finally {
+ ... (4 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L100-L102` → after: `L9454-L9455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R9454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L9454-L9455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/330.js#L9454-L9455) · [Before (L100-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/330.js#L100-L102)

```diff
-     function Ck() {
-       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.m;
-       return (0, Qk.b)(kk, Tk)
+     function xU(EE) {
+       return void 0 === EE ? [] : [].concat(EE)
```

#### 16. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L106-L125` → after: `L9459-L11241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R9459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L9459-L11241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/330.js#L9459-L11241) · [Before (L106-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/330.js#L106-L125)

```diff
-       let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wk.m;
-       const jk = (0, Qk.b)(Rk, Tk),
-         Uk = function(kk) {
-           const Rk = kk.getItem(ck);
-           return "string" !== typeof Rk ? null : Rk
-         }(Rk),
-         Ak = function() {
-           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.m).getItem(yk)
-         }(Rk);
-       let Ck;
-       return Ck = null !== jk && null !== Uk && (0, Qk.c)(Rk, Tk) && function(kk, Rk, jk) {
-           const Yk = (0, rk.Tb)(kk),
-             Qk = (0, rk.Tb)(Rk),
-             wk = (0, rk.Qb)(kk),
-             Tk = (0, rk.Qb)(Rk);
-           return !(Yk !== Qk || !jk) || Yk === Qk && wk === Tk
- ... (4 more removed lines; see GitHub link above)
+       return {
+         type: "xstate.assign",
+         assignment: EE
+       }
+     }
+ 
+     function FU(EE, mE) {
+       return "string" == typeof(EE = "string" == typeof EE && mE && mE[EE] ? mE[EE] : EE) ? {
+         type: EE
+       } : "function" == typeof EE ? {
+         type: EE.name,
+         exec: EE
+       } : EE
+     }
+ 
+     function wU(EE) {
+ ... (1767 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/331.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/331.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430)

#### 1. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/331.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/331.js#L4)

```diff
-   55211: (kk, Rk, jk) => {
+   43471: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L6-L136` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/331.js#L6) · [Before (L6-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/331.js#L6-L136)

```diff
-       CLASSIC_MAX_PLAYERS: () => Xk.d,
-       DOCS_AGENT_PART_CHARS: () => fR.d,
-       DOCS_LLMS_FULL_TXT_PATH: () => fR.g,
-       DOCS_LLMS_TXT_PATH: () => fR.i,
-       DOCS_LLMS_TXT_URL: () => fR.m,
-       DOCS_SLUG_PATTERN: () => fR.q,
-       ROOT_LLMS_TXT_PATH: () => fR.r,
-       allGamemodeSettings: () => rk.c,
-       arcadeModeStaticConfig: () => Dk.e,
-       arenaStaticConfig: () => cR,
-       backroomsStaticConfig: () => TR.b,
-       battleBoxStaticConfig: () => CR,
-       bedwarsStaticConfig: () => Hk.b,
-       bloxdAggregatorConfig: () => ck.c,
-       bloxdPreprodAggregatorConfig: () => yk.e,
-       bloxdStagingAggregatorConfig: () => Uk.b,
- ... (115 more removed lines; see GitHub link above)
+       default: () => Lm
```

#### 3. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L138-L193` → after: `L8-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L8-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/331.js#L8-L206) · [Before (L138-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/331.js#L138-L193)

```diff
-     var rk = jk(147),
-       Yk = jk(1331),
-       Qk = jk(41995),
-       wk = jk(1348),
-       Tk = jk(1363),
-       ck = jk(1344),
-       yk = jk(1326),
-       Uk = jk(1339),
-       Ak = jk(1322),
-       Ck = jk(1315),
-       Ek = jk(166),
-       Gk = jk(184),
-       Lk = jk(172),
-       Dk = jk(175),
-       bk = jk(177),
-       Bk = jk(182),
- ... (40 more removed lines; see GitHub link above)
+     XE(7955), XE(9659), XE(9642);
+     var uE = XE(86),
+       OE = XE(1530),
+       pE = XE(7869),
+       lE = XE(1897),
+       UE = XE(2001),
+       DE = XE(2050),
+       qE = XE(1991),
+       CE = XE(2071),
+       IE = XE(9657),
+       cE = XE(7944),
+       LE = XE(9674),
+       ME = XE(1607),
+       eE = XE(1859),
+       AE = XE(1441),
+       PE = XE(1392),
+ ... (183 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L195-L205` → after: `L208-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L208-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/331.js#L208-L211) · [Before (L195-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/331.js#L195-L205)

```diff
-         type: "Arena",
-         title: "Battle Arena",
-         description: "Fight for glory in a 2v2v2v2v2v2v2v2 arena!",
-         smallPicture: "battle_arena",
-         thumbnailUseLongRatio: !1,
-         badges: [{
-           type: "limitedTimeGame"
-         }],
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+       product: {
+         promptMethod: "api.promptProductPurchase",
+         callback: "onPlayerProductPurchased = (playerId, productId, promptId, isTest) => {",
+         idParam: "productId"
```

#### 5. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L207-L247` → after: `L213-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L213-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/331.js#L213-L511) · [Before (L207-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/331.js#L207-L247)

```diff
-       yR = {
-         type: "Arena",
-         title: "Goldrush",
-         description: "Who is the best miner?\nMine gold and deposit it at your spawn, but beware of others killing you",
-         smallPicture: "goldrushThumbnail",
-         largePicture: "goldrushThumbnailLarge",
-         thumbnailUseLongRatio: !1,
-         badges: [{
-           type: "limitedTimeGame"
-         }],
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
-       },
-       UR = {
-         type: "Arena",
- ... (25 more removed lines; see GitHub link above)
+       membership: {
+         promptMethod: "api.promptMembershipPurchase",
+         callback: "onPlayerMembershipChanged = (playerId, membershipId, isActive, isTest) => {",
+         idParam: "membershipId"
+       }
+     };
+ 
+     function vE(EE, mE, XE) {
+       const uE = JSON.stringify(mE),
+         {
+           promptMethod: OE,
+           callback: pE,
+           idParam: lE
+         } = GE[EE];
+       return [`// ${XE.prompt}`, `// ${OE}(playerId, ${uE})`, "", pE, `\tif (${lE} === ${uE}) {`, `\t\t// ${XE.grant}`, "\t}", "}"].join("\n")
+     }
+ ... (283 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L249-L265` → after: `L513-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L513-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/331.js#L513-L520) · [Before (L249-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/331.js#L249-L265)

```diff
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
-       },
-       CR = {
-         type: "Arena",
-         title: "BattleBox",
-         description: "Battle other teams in rounds!",
-         largePicture: "bloxd_battlebox_thumbnail_large",
-         smallPicture: "bloxd_battlebox_thumbnail_small",
-         thumbnailUseLongRatio: !1,
-         badges: [{
-           type: "limitedTimeGame"
-         }],
-         countdownInformation: {
-           type: "releaseCountdown",
-           previewText: "general:comingSoon",
-           countdownStartTime: new Date("2025-08-13T12:00:00Z"),
- ... (1 more removed lines; see GitHub link above)
+         cancel: TE ? {
+           text: "general:back",
+           onClick: () => {
+             yE(!1)
+           }
+         } : {
+           text: "general:cancel",
+           onClick: DE
```

#### 7. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L267-L467` → after: `L522-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L522-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/331.js#L522-L888) · [Before (L267-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/331.js#L267-L467)

```diff
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
-         gameMonId: ""
-       },
-       ER = {
-         type: "Simulator",
-         title: "game:petSim",
-         description: "game:petSimDescription",
-         smallPicture: "bloxd_pet_sim_thumbnail_small_1",
-         largePicture: "bloxd_pet_sim_thumbnail_large_1",
-         thumbnailUseLongRatio: !1,
-         badges: [{
-           type: "limitedTimeGame"
-         }],
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
- ... (185 more removed lines; see GitHub link above)
+         footer: NE,
+         children: [TE && (0, SE.jsx)(BE, {
+           picked: cE.icon,
+           assets: lE,
+           onPick: EE => {
+             KE({
+               icon: EE
+             }), yE(!1)
+           }
+         }), !TE && (0, SE.jsx)(kE, {
+           kind: mE,
+           product: pE,
+           form: cE,
+           assets: lE,
+           skuFollowsName: IE && !oE,
+           showCode: void 0 === iE.sku,
+ ... (351 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/332.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/332.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1)

#### 1. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L4-L12` → after: `L5-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L5-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/332.js#L5-L24) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/332.js#L4-L12)

```diff
-   42236: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => Dk,
-       f: () => Bk,
-       j: () => Ek,
-       l: () => dk,
-       m: () => Ck,
-       o: () => Ik,
-       p: () => bk
+   43486: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       FirebaseError: () => uE.b,
+       SDK_VERSION: () => uE.d,
+       _DEFAULT_ENTRY_NAME: () => uE.f,
+       vY: () => uE.g,
+       _addOrOverwriteComponent: () => uE.k,
+       _apps: () => uE.o,
+       _clearComponents: () => uE.p,
+       _components: () => uE.t,
+       _getProvider: () => uE.w,
+       _registerComponent: () => uE.y,
+       _removeServiceInstance: () => uE.B,
+       deleteApp: () => uE.D,
+       getApp: () => uE.K,
+       getApps: () => uE.G,
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L14-L757` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/332.js#L26-L27) · [Before (L14-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/332.js#L14-L757)

```diff
-     var rk = jk(39079),
-       Yk = jk(4343),
-       Qk = jk(4349),
-       wk = jk(12575),
-       Tk = jk(1963),
-       ck = jk(6672),
-       yk = jk(76),
-       Uk = jk(94),
-       Ak = jk(1413);
- 
-     function Ck() {
-       var kk;
-       return (0, Tk.h)(Yk.d, (0, Yk.D)()), (0, Ak.jsx)(Ak.Fragment, {
-         children: null === (kk = (0, Yk.D)()) || void 0 === kk ? void 0 : kk.content
-       })
-     }
- ... (728 more removed lines; see GitHub link above)
+     var uE = XE(43489);
+     (0, uE.S)("firebase", "9.23.0", "app")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/333.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/333.js` (74 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613)

#### 1. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4-L6` → after: `L5-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L5-L30) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L4-L6)

```diff
-   44755: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       LobbyManageView: () => nR
+   43498: (EE, mE, XE) => {
+     XE.d(mE, {
+       C: () => sE,
+       G: () => IE,
+       H: () => CE,
+       J: () => cE,
+       L: () => FE,
+       N: () => ME,
+       Q: () => AE,
+       T: () => jE,
+       W: () => oE,
+       _: () => JE,
+       cb: () => eE,
+       e: () => LE,
+       gb: () => PE,
+       h: () => HE,
+ ... (10 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8-L83` → after: `L32-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L32-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L32-L69) · [Before (L8-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L8-L83)

```diff
-     var rk = jk(76),
-       Yk = jk(1995),
-       Qk = jk(42588),
-       wk = jk(4334),
-       Tk = jk(4337),
-       ck = jk(42446),
-       yk = jk(1383),
-       Uk = jk.n(yk),
-       Ak = jk(1528),
-       Ck = jk(39140),
-       Ek = jk(1867),
-       Gk = jk(1982),
-       Lk = jk(2177);
-     var Dk = jk(2663),
-       bk = jk(5503),
-       Bk = jk(1970),
- ... (60 more removed lines; see GitHub link above)
+     const uE = function(EE) {
+         const mE = [];
+         let XE = 0;
+         for (let uE = 0; uE < EE.length; uE++) {
+           let OE = EE.charCodeAt(uE);
+           OE < 128 ? mE[XE++] = OE : OE < 2048 ? (mE[XE++] = OE >> 6 | 192, mE[XE++] = 63 & OE | 128) : 55296 === (64512 & OE) && uE + 1 < EE.length && 56320 === (64512 & EE.charCodeAt(uE + 1)) ? (OE = 65536 + ((1023 & OE) << 10) + (1023 & EE.charCodeAt(++uE)), mE[XE++] = OE >> 1 … [truncated]
+         }
+         return mE
+       },
+       OE = {
+         byteToCharMap_: null,
+         charToByteMap_: null,
+         byteToCharMapWebSafe_: null,
+         charToByteMapWebSafe_: null,
+         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
+         get ENCODED_VALS() {
+ ... (22 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L85-L97` → after: `L71-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L71-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L71-L94) · [Before (L85-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L85-L97)

```diff
-         }), Ik.length > 0 && (0, Zk.jsx)("div", {
-           className: "PlayerRows",
-           children: Ik.map(((kk, Rk) => Tk(kk, Ik.length - Rk)))
-         }), !Lk && Rk.length > jk && (0, Zk.jsx)("div", {
-           className: "LobbyManageMore",
-           children: (0, Zk.jsx)(bk.f, {
-             label: (0, Zk.jsxs)(Zk.Fragment, {
-               children: [Qk, " ", (0, Zk.jsx)(Ek.e, {
-                 name: "angle-down"
-               })]
-             }),
-             onClick: () => {
-               Uk(!0)
+           return uE.join("")
+         },
+         encodeString(EE, mE) {
+           return this.HAS_NATIVE_SUPPORT && !mE ? btoa(EE) : this.encodeByteArray(uE(EE), mE)
+         },
+         decodeString(EE, mE) {
+           return this.HAS_NATIVE_SUPPORT && !mE ? atob(EE) : function(EE) {
+             const mE = [];
+             let XE = 0,
+               uE = 0;
+             for (; XE < EE.length;) {
+               const OE = EE[XE++];
+               if (OE < 128) mE[uE++] = String.fromCharCode(OE);
+               else if (OE > 191 && OE < 224) {
+                 const pE = EE[XE++];
+                 mE[uE++] = String.fromCharCode((31 & OE) << 6 | 63 & pE)
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L99-L129` → after: `L96-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L96-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L96-L127) · [Before (L99-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L99-L129)

```diff
-           })
-         })]
-       })
-     }
- 
-     function xk(kk) {
-       let {
-         value: Rk,
-         placeholder: jk,
-         ariaLabel: Yk,
-         maxLength: Qk,
-         wide: wk = !1,
-         onSave: Tk
-       } = kk;
-       const ck = (0, rk.useRef)(null),
-         [yk, Ak] = (0, rk.useState)(0),
- ... (15 more removed lines; see GitHub link above)
+             return mE.join("")
+           }(this.decodeStringToByteArray(EE, mE))
+         },
+         decodeStringToByteArray(EE, mE) {
+           this.init_();
+           const XE = mE ? this.charToByteMapWebSafe_ : this.charToByteMap_,
+             uE = [];
+           for (let OE = 0; OE < EE.length;) {
+             const mE = XE[EE.charAt(OE++)],
+               lE = OE < EE.length ? XE[EE.charAt(OE)] : 0;
+             ++OE;
+             const UE = OE < EE.length ? XE[EE.charAt(OE)] : 64;
+             ++OE;
+             const DE = OE < EE.length ? XE[EE.charAt(OE)] : 64;
+             if (++OE, null == mE || null == lE || null == UE || null == DE) throw new pE;
+             const qE = mE << 2 | lE >> 4;
+ ... (16 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L131-L151` → after: `L129-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L129-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L129-L132) · [Before (L131-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L131-L151)

```diff
-       return (0, rk.useEffect)((() => {
-         null === Ek.current && ck.current && (ck.current.value = Rk)
-       }), [Rk, yk]), (0, rk.useEffect)((() => () => {
-         Ck.current = !1, Lk()
-       }), []), (0, Zk.jsx)("div", {
-         className: Uk()("LobbyManageRuleInput", {
-           LobbyManageRuleInputWide: wk
-         }),
-         onBlur: Lk,
-         children: (0, Zk.jsx)(Hk.d, {
-           domRef: ck,
-           defaultValue: Rk,
-           placeholderText: jk,
-           ariaLabel: Yk,
-           maxLength: Qk,
-           onValueChange: kk => {
- ... (5 more removed lines; see GitHub link above)
+     class pE extends Error {
+       constructor() {
+         super(...arguments), this.name = "DecodeBase64StringError"
+       }
```

#### 6. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L153-L158` → after: `L134-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L134-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L134-L146) · [Before (L153-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L153-L158)

```diff
-     const Jk = ["mod", "coOwner"],
-       Nk = {
-         coOwner: "lobbyManage:roleCanCoOwner",
-         mod: "lobbyManage:roleCanMod",
-         coder: "lobbyManage:roleCanCoder",
-         builder: "lobbyManage:roleCanBuilder"
+     const lE = function(EE) {
+         return function(EE) {
+           const mE = uE(EE);
+           return OE.encodeByteArray(mE, !0)
+         }(EE).replace(/\./g, "")
+       },
+       UE = function(EE) {
+         try {
+           return OE.decodeString(EE, !0)
+         } catch (mE) {
+           console.error("base64Decode failed: ", mE)
+         }
+         return null
```

#### 7. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L160-L177` → after: `L148-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L148-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L148-L173) · [Before (L160-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L160-L177)

```diff
- 
-     function vk(kk) {
-       var Rk, jk, Qk, wk;
-       let {
-         name: Tk,
-         place: yk,
-         openedIn: Uk,
-         isYou: Ck,
-         manage: Gk,
-         hiddenNames: Lk,
-         zIndex: Dk
-       } = kk;
-       const {
-         t: bk,
-         selectedLanguage: ak
-       } = (0, Ak.D)(), [Fk, Hk] = (0, rk.useState)(null), {
- ... (2 more removed lines; see GitHub link above)
+     const DE = () => function() {
+         if ("undefined" !== typeof self) return self;
+         if ("undefined" !== typeof window) return window;
+         if ("undefined" !== typeof XE.g) return XE.g;
+         throw new Error("Unable to locate global object.")
+       }().__FIREBASE_DEFAULTS__,
+       qE = () => {
+         try {
+           return DE() || (() => {
+             if ("undefined" === typeof process) return
+           })() || (() => {
+             if ("undefined" === typeof document) return;
+             let EE;
+             try {
+               EE = document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)
+             } catch (XE) {
+ ... (10 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L179-L196` → after: `L175-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L175-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L175-L177) · [Before (L179-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L179-L196)

```diff
-         return null !== (Rk = null === (jk = (kk => Xk.roles.find((Rk => Rk.role === kk)))(kk)) || void 0 === jk ? void 0 : jk.label) && void 0 !== Rk ? Rk : kk
-       }, Pk = kk => {
-         const Rk = Nk[kk];
-         return void 0 === Rk ? void 0 : bk(Rk)
-       }, mk = "here" === yk.section || "away" === yk.section ? yk.player : null, hk = null !== (Rk = Vk.get("role")) && void 0 !== Rk ? Rk : null === mk || void 0 === mk ? void 0 : mk.role, gk = "here" === yk.section ? yk.player.id : null, ek = (0, Sk.b)(Tk), Wk = null === gk ? n … [truncated]
-         Gk.send(...arguments)
-       }, Mk = (kk, Rk) => {
-         Vk.hold("role", kk, Gk.send({
-           type: "setRole",
-           name: Tk,
-           role: kk
-         }, xk, Rk))
-       };
-       let kR = null;
-       if ("ban" === (null === Fk || void 0 === Fk ? void 0 : Fk.kind)) kR = bk("lobbyManageEntry:banConfirm", {
-         playerName: Tk
- ... (2 more removed lines; see GitHub link above)
+         return null === (XE = null === (mE = qE()) || void 0 === mE ? void 0 : mE.emulatorHosts) || void 0 === XE ? void 0 : XE[EE]
+       },
+       IE = () => {
```

#### 9. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L198-L207` → after: `L179-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L179-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L179-L193) · [Before (L198-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L198-L207)

```diff
-         kR = `${bk("lobbyManage:roleConfirm",{playerName:Tk,role:uk(Fk.role)})} ${null!==(RR=Pk(Fk.role))&&void 0!==RR?RR:""}`
-       } else if (fk) kR = (0, Zk.jsx)(tk, {
-         status: fk
-       });
-       else if (Ck) kR = bk("lobbyManage:you");
-       else if ("here" === yk.section) "none" === yk.player.role && sk - yk.player.at < 6e5 && (kR = zk(bk, ak.code, "lobbyManage:joinedAgo", yk.player.at, sk));
-       else if ("away" === yk.section) {
-         if (yk.player.at > 0) {
-           const kk = "kicked" === yk.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
-           kR = zk(bk, ak.code, kk, yk.player.at, sk)
+         return null === (EE = qE()) || void 0 === EE ? void 0 : EE.config
+       },
+       cE = EE => {
+         var mE;
+         return null === (mE = qE()) || void 0 === mE ? void 0 : mE[`_${EE}`]
+       };
+     class LE {
+       constructor() {
+         this.reject = () => {}, this.resolve = () => {}, this.promise = new Promise(((EE, mE) => {
+           this.resolve = EE, this.reject = mE
+         }))
+       }
+       wrapCallback(EE) {
+         return (mE, XE) => {
+           mE ? this.reject(mE) : this.resolve(XE), "function" === typeof EE && (this.promise.catch((() => {})), 1 === EE.length ? EE(mE) : EE(mE, XE))
```

#### 10. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L209-L507` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L195) · [Before (L209-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L209-L507)

```diff
-       } else "banned" === yk.section ? null !== yk.bannedAt && (kR = zk(bk, ak.code, "lobbyManage:bannedAgo", yk.bannedAt, sk)) : "banned" === Uk && (kR = bk("lobbyManageEntry:unbanned"));
-       return (0, Zk.jsx)("div", {
-         className: "LobbyManagePlayerRow",
-         "data-lobby-manage-row": Tk,
-         children: (0, Zk.jsxs)(dk.d, {
-           playerSocialPreview: Wk,
-           isFriend: ek,
-           onFriendRemoved: kk => {
-             nk.d.removeFriendFromState(kk)
-           },
-           status: kR,
-           opensProfileCard: !Ck && (0, lk.l)(!0, Tk, Lk),
-           zIndex: Dk,
-           children: [null !== Fk && (0, Zk.jsxs)("div", {
-             className: "LobbyManageButtons",
-             children: ["ban" === Fk.kind && (0, Zk.jsxs)(Bk.T, {
- ... (283 more removed lines; see GitHub link above)
+       }
```

#### 11. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L510-L621` → after: `L198-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L198-L199) · [Before (L510-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L510-L621)

```diff
-     function Ok(kk) {
-       var Rk, jk;
-       let {
-         state: Yk,
-         lobbyName: Qk,
-         listed: wk,
-         isListed: Tk,
-         xI: ck,
-         SF: yk,
-         statusOf: Uk
-       } = kk;
-       const {
-         t: Ck,
-         selectedLanguage: Ek
-       } = (0, Ak.D)(), Gk = (0, nk.k)(), Lk = (0, Dk.i)("players"), Bk = null === Lk.localId ? null : null !== (Rk = null === (jk = Lk.byId[Lk.localId]) || void 0 === jk ? void 0 : jk.name) && void 0 !== Rk ? Rk : null, Ik = (0, rk.useMemo)((() => (0, mk.h)(Gk.friends, Qk, Yk.her … [truncated]
-         let {
- ... (96 more removed lines; see GitHub link above)
+     function ME() {
+       return "undefined" !== typeof navigator && "string" === typeof navigator.userAgent ? navigator.userAgent : ""
```

#### 12. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L624-L685` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L202-L203) · [Before (L624-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L624-L685)

```diff
-     function Mk(kk) {
-       let {
-         manage: Rk,
-         listing: jk
-       } = kk;
-       const {
-         t: rk
-       } = (0, Ak.D)(), Qk = (kk, jk) => ((0, Yk.reportAnalyticsClick)({
-         id: "lobby_manage.set_listing",
-         value: kk
-       }), Rk.send({
-         type: "setListing",
-         field: kk,
-         value: jk
-       }, `listing:${kk}`)), wk = kk => {
-         const jk = Rk.statusOf(`listing:${kk}`);
- ... (46 more removed lines; see GitHub link above)
+     function eE() {
+       return "undefined" !== typeof window && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(ME())
```

#### 13. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L688-L730` → after: `L206-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L206-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L206-L208) · [Before (L688-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L688-L730)

```diff
-     function kR(kk) {
-       let {
-         value: Rk,
-         ariaLabel: jk,
-         onSave: Yk
-       } = kk;
-       const Qk = (0, rk.useRef)(null),
-         wk = (0, rk.useRef)({
-           value: Rk,
-           onSave: Yk
-         });
-       wk.current = {
-         value: Rk,
-         onSave: Yk
-       };
-       const Tk = (0, rk.useRef)(null),
- ... (27 more removed lines; see GitHub link above)
+     function AE() {
+       const EE = "object" === typeof chrome ? chrome.runtime : "object" === typeof browser ? browser.runtime : void 0;
+       return "object" === typeof EE && void 0 !== EE.id
```

#### 14. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L733-L748` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L211-L212) · [Before (L733-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L733-L748)

```diff
-     function RR(kk) {
-       let {
-         manage: Rk
-       } = kk;
-       const {
-         lobbyName: jk,
-         shownLobbyName: rk
-       } = (0, Dk.i)("connectedGame");
-       return Rk.state.you.canSetVisibility && null !== jk ? (0, Zk.jsx)(rR, {
-         manage: Rk,
-         lobbyName: jk,
-         worldCode: null !== rk && void 0 !== rk ? rk : jk
-       }, jk) : (0, Zk.jsx)(YR, {
-         manage: Rk,
-         lobbyName: null !== jk && void 0 !== jk ? jk : ""
-       })
+     function PE() {
+       return "object" === typeof navigator && "ReactNative" === navigator.product
```

#### 15. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L751-L752` → after: `L215-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L215-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L215-L217) · [Before (L751-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L751-L752)

```diff
-     function jR(kk) {
-       return kk.map((kk => kk.toLowerCase())).sort().join(",")
+     function oE() {
+       const EE = ME();
+       return EE.indexOf("MSIE ") >= 0 || EE.indexOf("Trident/") >= 0
```

#### 16. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L755-L894` → after: `L220-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L220-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L220-L225) · [Before (L755-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L755-L894)

```diff
-     function rR(kk) {
-       var Rk;
-       let {
-         manage: jk,
-         lobbyName: Qk,
-         worldCode: wk
-       } = kk;
-       const {
-         t: Tk
-       } = (0, Ak.D)(), {
-         settings: ck,
-         loading: yk,
-         change: Uk,
-         retry: Ck,
-         refresh: Ek
-       } = (0, sk.i)(Qk), Lk = (0, nk.k)(), {
- ... (124 more removed lines; see GitHub link above)
+     function JE() {
+       try {
+         return "object" === typeof indexedDB
+       } catch (EE) {
+         return !1
+       }
```

#### 17. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L897-L922` → after: `L228-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L228-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L228-L238) · [Before (L897-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L897-L922)

```diff
-     function YR(kk) {
-       var Rk;
-       let {
-         manage: jk,
-         lobbyName: rk
-       } = kk;
-       const {
-         t: Qk
-       } = (0, Ak.D)(), {
-         state: wk
-       } = jk, Tk = (0, ck.g)(), yk = null !== (Rk = wk.whitelist) && void 0 !== Rk ? Rk : [];
-       return (0, Zk.jsxs)("div", {
-         className: "LobbyManagePage",
-         children: [(0, Zk.jsxs)(fk.c, {
-           className: "LobbyManageBox",
-           children: [(0, Zk.jsx)(bk.f, {
- ... (10 more removed lines; see GitHub link above)
+     function TE() {
+       return new Promise(((EE, mE) => {
+         try {
+           let XE = !0;
+           const uE = "validate-browser-context-for-indexeddb-analytics-module",
+             OE = self.indexedDB.open(uE);
+           OE.onsuccess = () => {
+             OE.result.close(), XE || self.indexedDB.deleteDatabase(uE), EE(!0)
+           }, OE.onupgradeneeded = () => {
+             XE = !1
+           }, OE.onerror = () => {
```

#### 18. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L924-L1151` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L240) · [Before (L924-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L924-L1151)

```diff
-             return null !== (Rk = Tk.get(kk.toLowerCase())) && void 0 !== Rk ? Rk : (0, mk.k)(yk, kk)
-           },
-           xI: (kk, Rk) => {
-             (0, Yk.reportAnalyticsClick)(Rk ? {
-               id: "lobby_manage.whitelist_add",
-               value: "vA"
-             } : {
-               id: "lobby_manage.whitelist_remove"
-             });
-             const rk = kk.toLowerCase();
-             Tk.hold(rk, Rk, jk.send(Rk ? {
-               type: "whitelistAdd",
-               names: [kk]
-             } : {
-               type: "whitelistRemove",
-               name: kk
- ... (212 more removed lines; see GitHub link above)
+             mE((null === (EE = OE.error) || void 0 === EE ? void 0 : EE.message) || "")
```

#### 19. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1153-L1157` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L242-L243) · [Before (L1153-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L1153-L1157)

```diff
-         }));
-         return {
-           group: rk,
-           title: Yk,
-           items: Qk
+         } catch (XE) {
+           mE(XE)
```

#### 20. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1162-L1174` → after: `L248-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L248-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L248-L272) · [Before (L1162-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L1162-L1174)

```diff
-     function CR(kk) {
-       return kk.flatMap((kk => {
-         let {
-           items: Rk
-         } = kk;
-         return Rk.flatMap((kk => {
-           let {
-             rule: Rk,
-             children: jk
-           } = kk;
-           return [Rk, ...jk]
-         }))
-       }))
+     function yE() {
+       return !("undefined" === typeof navigator || !navigator.cookieEnabled)
+     }
+     class bE extends Error {
+       constructor(EE, mE, XE) {
+         super(mE), this.code = EE, this.customData = XE, this.name = "FirebaseError", Object.setPrototypeOf(this, bE.prototype), Error.captureStackTrace && Error.captureStackTrace(this, HE.prototype.create)
+       }
+     }
+     class HE {
+       constructor(EE, mE, XE) {
+         this.service = EE, this.serviceName = mE, this.errors = XE
+       }
+       create(EE) {
+         const mE = (arguments.length <= 1 ? void 0 : arguments[1]) || {},
+           XE = `${this.service}/${EE}`,
+           uE = this.errors[EE],
+ ... (9 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1178-L1257` → after: `L277-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L277-L279) · [Before (L1178-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L1178-L1257)

```diff
-       let {
-         manage: Rk,
-         rowsShown: jk
-       } = kk;
-       const {
-         t: Qk
-       } = (0, Ak.D)(), wk = (0, Dk.i)("hiddenPlayerNames"), {
-         rules: Tk
-       } = Rk.state, yk = (0, ck.g)(), Uk = kk => {
-         const Rk = yk.get(kk.key);
-         return void 0 === Rk ? kk.value : Rk
-       }, Ck = AR(Tk, Uk), [Ek] = (0, rk.useState)((() => CR(Ck).map((kk => kk.key)))), Gk = jk === 1 / 0 ? null : new Set(Ek.slice(0, jk)), Lk = kk => null === Gk || Gk.has(kk.key), {
-         hold: Bk
-       } = yk, Ik = (0, rk.useCallback)(((kk, jk) => {
-         (0, Yk.reportAnalyticsClick)({
-           id: "lobby_manage.set_rule",
- ... (64 more removed lines; see GitHub link above)
+       for (const mE in EE)
+         if (Object.prototype.hasOwnProperty.call(EE, mE)) return !1;
+       return !0
```

#### 22. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1262-L1281` → after: `L282-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L282-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L282-L296) · [Before (L1262-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L1262-L1281)

```diff
-     function DR(kk) {
-       let {
-         sectionRef: Rk,
-         held: jk,
-         heading: rk,
-         children: Yk
-       } = kk;
-       return (0, Zk.jsxs)("section", {
-         ref: Rk,
-         className: "ScrollSection",
-         "data-pad-initial-area": jk || void 0,
-         children: [rk && (0, Zk.jsx)("div", {
-           className: "ScrollSectionHeading",
-           "data-pad-focusable": jk || void 0,
-           "data-pad-unavailable": jk || void 0,
-           children: (0, Zk.jsx)(bk.f, {
- ... (4 more removed lines; see GitHub link above)
+     function zE(EE, mE) {
+       if (EE === mE) return !0;
+       const XE = Object.keys(EE),
+         uE = Object.keys(mE);
+       for (const OE of XE) {
+         if (!uE.includes(OE)) return !1;
+         const XE = EE[OE],
+           pE = mE[OE];
+         if (QE(XE) && QE(pE)) {
+           if (!zE(XE, pE)) return !1
+         } else if (XE !== pE) return !1
+       }
+       for (const OE of uE)
+         if (!XE.includes(OE)) return !1;
+       return !0
```

#### 23. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1331-L1341` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L300) · [Before (L1331-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L1331-L1341)

```diff
-       let {
-         page: Rk
-       } = kk;
-       const {
-         t: jk
-       } = (0, Ak.D)(), rk = BR[Rk];
-       return (0, Zk.jsxs)(Zk.Fragment, {
-         children: [(0, Zk.jsx)(Ek.e, {
-           name: rk.icon
-         }), " ", jk(rk.title)]
-       })
+       return null !== EE && "object" === typeof EE
```

#### 24. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1345-L1437` → after: `L304-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L304-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L304-L308) · [Before (L1345-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L1345-L1437)

```diff
-       var Rk;
-       const {
-         t: jk
-       } = (0, Ak.D)(), {
-         pages: Qk,
-         landing: wk
-       } = kk, Tk = (0, rk.useRef)(null), ck = (0, rk.useRef)(null), yk = (0, rk.useRef)(null), [Ek] = (0, rk.useState)(null !== (Rk = null === wk || void 0 === wk ? void 0 : wk.page) && void 0 !== Rk ? Rk : null), Gk = null !== Ek && Qk.includes(Ek) ? [Ek, ...Qk.filter((kk => kk  … [truncated]
-         const Rk = CR(AR(kk.manage.state.rules, (kk => kk.value)));
-         return Math.max(1, Math.ceil(Rk.length / IR))
-       })), bk = Gk.flatMap((kk => "rules" === kk ? Array(Dk).fill(kk) : [kk])), Bk = function(kk, Rk) {
-         const [jk, Yk] = (0, rk.useState)(kk), Qk = jk >= Rk;
-         return Qk && jk !== 1 / 0 && Yk(1 / 0), (0, rk.useLayoutEffect)((() => {
-           if (Qk) return;
-           let kk = !0;
-           return (0, Lk.i)().then((() => {
-             kk && Yk((kk => kk + 1))
- ... (77 more removed lines; see GitHub link above)
+       const mE = [];
+       for (const [XE, uE] of Object.entries(EE)) Array.isArray(uE) ? uE.forEach((EE => {
+         mE.push(encodeURIComponent(XE) + "=" + encodeURIComponent(EE))
+       })) : mE.push(encodeURIComponent(XE) + "=" + encodeURIComponent(uE));
+       return mE.length ? "&" + mE.join("&") : ""
```

#### 25. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1441-L1444` → after: `L312-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L312-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L312-L318) · [Before (L1441-L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L1441-L1444)

```diff
-       return void 0 === (null === kk || void 0 === kk ? void 0 : kk.page) ? null : {
-         page: kk.page,
-         seq: kk.seq
-       }
+       const mE = {};
+       return EE.replace(/^\?/, "").split("&").forEach((EE => {
+         if (EE) {
+           const [XE, uE] = EE.split("=");
+           mE[decodeURIComponent(XE)] = decodeURIComponent(uE)
+         }
+       })), mE
```

#### 26. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1448-L1473` → after: `L322-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L322-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L322-L325) · [Before (L1448-L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L1448-L1473)

```diff
-       let {
-         leaderboard: Rk
-       } = kk;
-       const jk = (0, ck.d)(),
-         yk = (0, Tk.m)((0, Qk.e)()),
-         Uk = (0, wk.m)(),
-         [Ak, Ck] = (0, rk.useState)((() => qR(Uk))),
-         [Ek, Gk] = (0, rk.useState)(null);
-       return (0, rk.useEffect)((() => {
-         null === Uk && (0, Yk.reportAnalyticsClick)({
-           id: "lobby_manage.open",
-           value: "menu_tab"
-         })
-       }), []), (0, rk.useEffect)((() => {
-         null !== Uk && (Ck((kk => (null === kk || void 0 === kk ? void 0 : kk.seq) === Uk.seq ? kk : qR(Uk))), void 0 !== Uk.focusName && "players" === Uk.page ? Gk({
-           name: Uk.focusName,
- ... (10 more removed lines; see GitHub link above)
+       const mE = EE.indexOf("?");
+       if (!mE) return "";
+       const XE = EE.indexOf("#", mE);
+       return EE.substring(mE, XE > 0 ? XE : void 0)
```

#### 27. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1487-L1510` → after: `L328-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L328-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L328-L330) · [Before (L1487-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L1487-L1510)

```diff
-     function ck(kk) {
-       const Rk = ++Tk;
-       return new Promise((jk => {
-         const Tk = Rk => {
-             ck(), clearTimeout(yk), !1 === (null === Rk || void 0 === Rk ? void 0 : Rk.ok) && (0, rk.reportAnalyticsClick)({
-               id: "lobby_manage.refused",
-               value: kk.type
-             }), jk(Rk)
-           },
-           ck = Yk.c.subscribe("lobbyManage", (kk => {
-             const jk = function(kk, Rk) {
-               var jk;
-               return null !== (jk = null === kk || void 0 === kk ? void 0 : kk.results.find((kk => kk.requestId === Rk))) && void 0 !== jk ? jk : null
-             }(kk, Rk);
-             null !== jk && Tk(jk)
-           })),
- ... (8 more removed lines; see GitHub link above)
+     function RE(EE, mE) {
+       const XE = new BE(EE, mE);
+       return XE.subscribe.bind(XE)
```

#### 28. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1516-L1518` → after: `L333-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L333-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L333-L338) · [Before (L1516-L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L1516-L1518)

```diff
-       constructor(kk) {
-         let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ck;
-         this.onChange = kk, this.sendAction = Rk, this.pending = new Map, this.statuses = new Map
+       constructor(EE, mE) {
+         this.observers = [], this.unsubscribes = [], this.observerCount = 0, this.task = Promise.resolve(), this.finalized = !1, this.onNoObservers = mE, this.task.then((() => {
+           EE(this)
+         })).catch((EE => {
+           this.error(EE)
+         }))
```

#### 29. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1520-L1536` → after: `L340-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L340-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L340-L342) · [Before (L1520-L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L1520-L1536)

```diff
-       send(kk, Rk, jk) {
-         var rk;
-         return this.statuses.delete(Rk), this.pending.set(Rk, (null !== (rk = this.pending.get(Rk)) && void 0 !== rk ? rk : 0) + 1), this.sendAction(kk).then((kk => {
-           var rk;
-           const Yk = null !== kk && void 0 !== kk ? kk : {
-               requestId: -1,
-               ok: !1,
-               message: yk
-             },
-             Qk = (null !== (rk = this.pending.get(Rk)) && void 0 !== rk ? rk : 1) - 1;
-           Qk > 0 ? this.pending.set(Rk, Qk) : this.pending.delete(Rk);
-           const wk = !Yk.ok || Yk.message.length > 0 ? Yk.message : null === jk ? null : [jk];
-           return null !== wk && this.statuses.set(Rk, {
-             ok: Yk.ok,
-             text: wk,
-             until: Date.now() + 4e3
- ... (1 more removed lines; see GitHub link above)
+       next(EE) {
+         this.forEachObserver((mE => {
+           mE.next(EE)
```

#### 30. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1539-L1543` → after: `L345-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L345-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L345-L348) · [Before (L1539-L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L1539-L1543)

```diff
-       show(kk, Rk) {
-         this.statuses.set(kk, {
-           ...Rk,
-           until: Date.now() + 4e3
-         }), this.onChange()
+       error(EE) {
+         this.forEachObserver((mE => {
+           mE.error(EE)
+         })), this.close(EE)
```

#### 31. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1545-L1546` → after: `L350-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L350-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L350-L353) · [Before (L1545-L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L1545-L1546)

```diff
-       expire(kk) {
-         for (const [Rk, jk] of this.statuses) jk.until <= kk && this.statuses.delete(Rk)
+       complete() {
+         this.forEachObserver((EE => {
+           EE.complete()
+         })), this.close()
```

#### 32. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1548-L1554` → after: `L355-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L355-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L355-L373) · [Before (L1548-L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L1548-L1554)

```diff
-       nextDeadline() {
-         let kk = null;
-         for (const jk of this.statuses.values()) {
-           var Rk;
-           kk = Math.min(null !== (Rk = kk) && void 0 !== Rk ? Rk : 1 / 0, jk.until)
-         }
-         return kk
+       subscribe(EE, mE, XE) {
+         let uE;
+         if (void 0 === EE && void 0 === mE && void 0 === XE) throw new Error("Missing Observer.");
+         uE = function(EE, mE) {
+           if ("object" !== typeof EE || null === EE) return !1;
+           for (const XE of mE)
+             if (XE in EE && "function" === typeof EE[XE]) return !0;
+           return !1
+         }(EE, ["next", "error", "complete"]) ? EE : {
+           next: EE,
+           error: mE,
+           complete: XE
+         }, void 0 === uE.next && (uE.next = fE), void 0 === uE.error && (uE.error = fE), void 0 === uE.complete && (uE.complete = fE);
+         const OE = this.unsubscribeOne.bind(this, this.observers.length);
+         return this.finalized && this.task.then((() => {
+           try {
+ ... (3 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1556-L1561` → after: `L375-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L375-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L375-L376) · [Before (L1556-L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L1556-L1561)

```diff
-       statusOf(kk, Rk) {
-         const jk = this.statuses.get(kk);
-         return !jk || jk.until <= Rk ? null : {
-           ok: jk.ok,
-           text: jk.text
-         }
+       unsubscribeOne(EE) {
+         void 0 !== this.observers && void 0 !== this.observers[EE] && (delete this.observers[EE], this.observerCount -= 1, 0 === this.observerCount && void 0 !== this.onNoObservers && this.onNoObservers(this))
```

#### 34. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1563-L1564` → after: `L378-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L378-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L378-L380) · [Before (L1563-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L1563-L1564)

```diff
-       isPending(kk) {
-         return this.pending.has(kk)
+       forEachObserver(EE) {
+         if (!this.finalized)
+           for (let mE = 0; mE < this.observers.length; mE++) this.sendOne(mE, EE)
```

#### 35. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1568` → after: `L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L415) · [Before (L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L1568)

```diff
-   42081: (kk, Rk, jk) => {
+   43489: (EE, mE, XE) => {
```

#### 36. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1570-L1573` → after: `L417-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L417-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L417-L422) · [Before (L1570-L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L1570-L1573)

```diff
-       b: () => Tk,
-       e: () => Ak,
-       i: () => Uk,
-       l: () => yk,
+       b: () => pE.i,
+       d: () => Im,
+       f: () => aE,
+       g: () => Xm,
+       k: () => um,
+       o: () => Em,
```

#### 37. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1576` → after: `L425-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L425-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L425-L434) · [Before (L1576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L1576)

```diff
-       w: () => Qk
+       w: () => pm,
+       y: () => Om,
+       B: () => lm,
+       D: () => em,
+       K: () => Lm,
+       G: () => Mm,
+       M: () => cm,
+       Q: () => Pm,
+       S: () => Am,
+       W: () => om
```

#### 38. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1578-L1595` → after: `L436-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L436-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L436-L456) · [Before (L1578-L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L1578-L1595)

```diff
-     const rk = 2;
- 
-     function Yk(kk, Rk, jk) {
-       const rk = kk.filter((kk => kk.name !== Rk)),
-         Yk = rk.filter((kk => "none" === kk.role)).sort(((kk, Rk) => Rk.at - kk.at)),
-         Qk = rk.filter((kk => "none" !== kk.role)).sort(((kk, Rk) => jk.indexOf(kk.role) - jk.indexOf(Rk.role) || Rk.at - kk.at));
-       return [...kk.some((kk => kk.name === Rk)) && null !== Rk ? [Rk] : [], ...[...Yk, ...Qk].map((kk => kk.name))]
-     }
- 
-     function Qk(kk, Rk) {
-       const jk = kk.banned.map((kk => kk.name)),
-         rk = new Set(jk);
-       return {
-         here: Yk(kk.here, Rk, kk.roles.map((kk => kk.role))),
-         away: kk.away.filter((kk => !rk.has(kk.name))).map((kk => kk.name)),
-         banned: jk
- ... (2 more removed lines; see GitHub link above)
+     var uE = XE(43493),
+       OE = XE(43501),
+       pE = XE(43498);
+     let lE, UE;
+     const DE = new WeakMap,
+       qE = new WeakMap,
+       CE = new WeakMap,
+       IE = new WeakMap,
+       cE = new WeakMap;
+     let LE = {
+       get(EE, mE, XE) {
+         if (EE instanceof IDBTransaction) {
+           if ("done" === mE) return qE.get(EE);
+           if ("objectStoreNames" === mE) return EE.objectStoreNames || CE.get(EE);
+           if ("store" === mE) return XE.objectStoreNames[1] ? void 0 : XE.objectStore(XE.objectStoreNames[0])
+         }
+ ... (5 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1597-L1608` → after: `L458-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L458-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L458-L468) · [Before (L1597-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L1597-L1608)

```diff
-     function wk(kk, Rk, jk) {
-       const rk = new Set([...kk.here, ...kk.away, ...kk.banned]),
-         Yk = Qk(Rk, jk),
-         wk = Rk => {
-           const jk = Yk[Rk].filter((kk => !rk.has(kk)));
-           for (const kk of jk) rk.add(kk);
-           return [...kk[Rk], ...jk]
-         };
-       return {
-         here: wk("here"),
-         away: wk("away"),
-         banned: wk("banned")
+     function ME(EE) {
+       return EE !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (UE || (UE = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(EE) ? function() {
+         for (var mE = arguments.length, XE = new Array(mE), uE = 0; uE < mE; uE++) XE[uE] = arguments[uE];
+         return EE.apply(PE(this), XE), AE(DE.get(this))
+       } : function() {
+         for (var mE = arguments.length, XE = new Array(mE), uE = 0; uE < mE; uE++) XE[uE] = arguments[uE];
+         return AE(EE.apply(PE(this), XE))
+       } : function(mE) {
+         for (var XE = arguments.length, uE = new Array(XE > 1 ? XE - 1 : 0), OE = 1; OE < XE; OE++) uE[OE - 1] = arguments[OE];
+         const pE = EE.call(PE(this), mE, ...uE);
+         return CE.set(pE, mE.sort ? mE.sort() : [mE]), AE(pE)
```

#### 40. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1612-L1629` → after: `L472-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L472-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L472-L489) · [Before (L1612-L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L1612-L1629)

```diff
-     function Tk(kk, Rk) {
-       const jk = kk.here.find((kk => kk.name === Rk));
-       if (jk) return {
-         section: "here",
-         player: jk
-       };
-       const rk = kk.banned.find((kk => kk.name === Rk));
-       if (rk) return {
-         section: "banned",
-         bannedAt: rk.at
-       };
-       const Yk = kk.away.find((kk => kk.name === Rk));
-       return Yk ? {
-         section: "away",
-         player: Yk
-       } : {
- ... (2 more removed lines; see GitHub link above)
+     function eE(EE) {
+       return "function" === typeof EE ? ME(EE) : (EE instanceof IDBTransaction && function(EE) {
+         if (qE.has(EE)) return;
+         const mE = new Promise(((mE, XE) => {
+           const uE = () => {
+               EE.removeEventListener("complete", OE), EE.removeEventListener("error", pE), EE.removeEventListener("abort", pE)
+             },
+             OE = () => {
+               mE(), uE()
+             },
+             pE = () => {
+               XE(EE.error || new DOMException("AbortError", "AbortError")), uE()
+             };
+           EE.addEventListener("complete", OE), EE.addEventListener("error", pE), EE.addEventListener("abort", pE)
+         }));
+         qE.set(EE, mE)
+ ... (2 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1641-L1642` → after: `L493-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L493-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L493-L512) · [Before (L1641-L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L1641-L1642)

```diff
-       const Rk = kk.can.roles.filter((Rk => "none" !== Rk || "none" !== kk.role));
-       return Rk.some((Rk => Rk !== kk.role)) ? Rk : []
+       if (EE instanceof IDBRequest) return function(EE) {
+         const mE = new Promise(((mE, XE) => {
+           const uE = () => {
+               EE.removeEventListener("success", OE), EE.removeEventListener("error", pE)
+             },
+             OE = () => {
+               mE(AE(EE.result)), uE()
+             },
+             pE = () => {
+               XE(EE.error), uE()
+             };
+           EE.addEventListener("success", OE), EE.addEventListener("error", pE)
+         }));
+         return mE.then((mE => {
+           mE instanceof IDBCursor && DE.set(mE, EE)
+         })).catch((() => {})), cE.set(mE, EE), mE
+ ... (4 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1646-L1648` → after: `L520-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L520-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L520-L530) · [Before (L1646-L1648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L1646-L1648)

```diff
-       if ("banned" === kk.section) return {
-         ...ck,
-         unban: !0
+       if (!(EE instanceof IDBDatabase) || mE in EE || "string" !== typeof mE) return;
+       if (TE.get(mE)) return TE.get(mE);
+       const XE = mE.replace(/FromIndex$/, ""),
+         uE = mE !== XE,
+         OE = JE.includes(XE);
+       if (!(XE in (uE ? IDBIndex : IDBObjectStore).prototype) || !OE && !oE.includes(XE)) return;
+       const pE = async function(EE) {
+         const mE = this.transaction(EE, OE ? "readwrite" : "readonly");
+         let pE = mE.store;
+         for (var lE = arguments.length, UE = new Array(lE > 1 ? lE - 1 : 0), DE = 1; DE < lE; DE++) UE[DE - 1] = arguments[DE];
+         return uE && (pE = pE.index(UE.shift())), (await Promise.all([pE[XE](...UE), OE && mE.done]))[0]
```

#### 43. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1650-L1661` → after: `L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L532) · [Before (L1650-L1661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L1650-L1661)

```diff
-       if ("gone" === kk.section) return ck;
-       const {
-         player: jk
-       } = kk, rk = "here" === kk.section, Yk = yk(jk), Qk = rk && Rk && null !== jk.gamemode && jk.can.gamemode;
-       return {
-         gamemode: Qk,
-         roles: Yk,
-         fixedRole: 0 !== Yk.length || "none" === jk.role && !Qk ? null : jk.role,
-         kick: rk && jk.can.kick,
-         ban: jk.can.ban,
-         unban: !1
-       }
+       return TE.set(mE, pE), pE
```

#### 44. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1663-L1715` → after: `L534-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L534-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L534-L541) · [Before (L1663-L1715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L1663-L1715)

```diff
- 
-     function Ak(kk, Rk) {
-       return kk.here.filter((kk => kk.name !== Rk && "none" === kk.role && kk.can.kick)).length
-     }
-   },
-   42446: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => wk,
-       g: () => Tk
-     });
-     var rk = jk(76),
-       Yk = jk(4311),
-       Qk = jk(42072);
- 
-     function wk() {
-       const kk = (0, Yk.i)("lobbyManage"),
- ... (37 more removed lines; see GitHub link above)
+     LE = (EE => ({
+       ...EE,
+       get: (mE, XE, uE) => yE(mE, XE) || EE.get(mE, XE, uE),
+       has: (mE, XE) => !!yE(mE, XE) || EE.has(mE, XE)
+     }))(LE);
+     class bE {
+       constructor(EE) {
+         this.container = EE
```

#### 45. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1717-L1810` → after: `L543-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L543-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L543-L550) · [Before (L1717-L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L1717-L1810)

```diff
-     }
-   },
-   44684: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => Yk
-     });
-     var rk = jk(76);
- 
-     function Yk(kk) {
-       let {
-         pages: Rk,
-         bodyRef: jk,
-         innerRef: Yk,
-         tabsRef: Qk,
-         mountedCount: wk,
-         lastMounted: Tk,
- ... (78 more removed lines; see GitHub link above)
+       getPlatformInfoString() {
+         return this.container.getProviders().map((EE => {
+           if (function(EE) {
+               const mE = EE.getComponent();
+               return "VERSION" === (null === mE || void 0 === mE ? void 0 : mE.type)
+             }(EE)) {
+             const mE = EE.getImmediate();
+             return `${mE.library}/${mE.version}`
```

#### 46. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1812` → after: `L552-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L552-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L552-L553) · [Before (L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L1812)

```diff
-         }
+           return null
+         })).filter((EE => EE)).join(" ")
```

#### 47. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1815-L1827` → after: `L556-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L556-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L556-L613) · [Before (L1815-L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L1815-L1827)

```diff
-   },
-   42339: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => Ak
-     });
-     var rk = jk(76),
-       Yk = jk(1383),
-       Qk = jk.n(Yk),
-       wk = jk(2307),
-       Tk = jk(1970),
-       ck = jk(1982),
-       yk = jk(1867),
-       Uk = jk(1413);
+     const HE = "@firebase/app",
+       hE = "0.9.13",
+       jE = new OE.d("@firebase/app"),
+       zE = "@firebase/app-compat",
+       QE = "@firebase/analytics-compat",
+       SE = "@firebase/analytics",
+       iE = "@firebase/app-check-compat",
+       sE = "@firebase/app-check",
+       RE = "@firebase/auth",
+       BE = "@firebase/auth-compat",
+       fE = "@firebase/database",
+       KE = "@firebase/database-compat",
+       gE = "@firebase/functions",
+       WE = "@firebase/functions-compat",
+       xE = "@firebase/installations",
+       NE = "@firebase/installations-compat",
+ ... (42 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1829-L1887` → after: `L615-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L615-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L615-L620) · [Before (L1829-L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L1829-L1887)

```diff
-     function Ak(kk) {
-       let {
-         label: Rk,
-         icon: jk,
-         placeholder: Yk,
-         onSubmit: Ak
-       } = kk;
-       const Ck = (0, rk.useRef)(null),
-         [Ek, Gk] = (0, rk.useState)(""),
-         [Lk, Dk] = (0, rk.useState)("Enter"),
-         [bk, Bk] = (0, rk.useState)(null);
-       (0, rk.useEffect)((() => {
-         if ("Success" !== Lk && "Error" !== Lk) return;
-         const kk = setTimeout((() => {
-           "Success" === Lk && Ck.current && (Ck.current.value = "", Gk("")), Dk("Enter")
-         }), "Success" === Lk ? 1e3 : 4e3);
- ... (43 more removed lines; see GitHub link above)
+     function Xm(EE, mE) {
+       try {
+         EE.container.kXE(mE)
+       } catch (XE) {
+         jE.debug(`Component ${mE.name} failed to register with FirebaseApp ${EE.name}`, XE)
+       }
```

#### 49. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1908-L1959` → after: `L623-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L623-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L623-L624) · [Before (L1908-L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L1908-L1959)

```diff
-     function Ak(kk) {
-       let {
-         visibility: Rk,
-         onPick: jk
-       } = kk;
-       const {
-         t: Yk
-       } = (0, wk.D)(), Ak = (0, rk.useRef)([]);
-       return (0, ck.jsx)("div", {
-         className: "WorldSocialTiles",
-         role: "group",
-         "aria-label": Yk("worldSocial:whoCanJoin"),
-         children: Uk.map(((kk, rk) => {
-           const wk = kk === Rk;
-           return (0, ck.jsxs)("button", {
-             ref: kk => {
- ... (36 more removed lines; see GitHub link above)
+     function um(EE, mE) {
+       EE.container.addOrOverwriteComponent(mE)
```

#### 50. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1972-L2008` → after: `L628-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L628-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L628-L632) · [Before (L1972-L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L1972-L2008)

```diff
-       let {
-         vA: Rk,
-         children: jk,
-         ...Tk
-       } = kk;
-       const {
-         t: ck
-       } = (0, rk.D)();
-       return (0, wk.jsx)("div", {
-         className: "WhitelistTickRow",
-         onClick: () => {
-           Rk.onChange(!Rk.on)
-         },
-         children: (0, wk.jsx)(Yk.d, {
-           ...Tk,
-           opensProfileCard: !1,
- ... (21 more removed lines; see GitHub link above)
+       const mE = EE.name;
+       if (mm.has(mE)) return jE.debug(`There were multiple attempts to register component ${mE}.`), !1;
+       mm.set(mE, EE);
+       for (const XE of Em.values()) Xm(XE, EE);
+       return !0
```

#### 51. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2029-L2046` → after: `L635-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L635-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L635-L637) · [Before (L2029-L2046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L2029-L2046)

```diff
-     function Dk(kk) {
-       let {
-         worldCode: Rk,
-         message: jk,
-         discordInvite: Dk
-       } = kk;
-       const {
-         t: bk
-       } = (0, Yk.D)(), {
-         isTouchScreen: Bk
-       } = (0, Tk.p)(["isTouchScreen"]), Ik = wk.featureFlags.canUseInviteLinks || (0, yk.d)(), dk = (0, Ak.g)(Ik && null === jk), [lk, Sk] = (0, yk.j)(), qk = (0, rk.useRef)(null);
-       if (null !== jk) return (0, Lk.jsxs)("div", {
-         className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
-         children: [(0, Lk.jsx)(Ek.e, {
-           name: "lock"
-         }), (0, Lk.jsx)("span", {
- ... (2 more removed lines; see GitHub link above)
+     function pm(EE, mE) {
+       const XE = EE.container.getProvider("heartbeat").getImmediate({
+         optional: !0
```

#### 52. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2048-L2097` → after: `L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L639) · [Before (L2048-L2097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L2048-L2097)

```diff
-       const nk = Ik ? dk : Rk,
-         Kk = Bk && Ik && (0, yk.e)();
-       return (0, Lk.jsxs)("div", {
-         className: "WorldSocialLinkRow",
-         children: [!Ik && (0, Lk.jsx)("span", {
-           className: "WorldSocialCodeLabel",
-           children: bk("worldSocial:worldCode")
-         }), (0, Lk.jsx)(Gk.b, {
-           as: "input",
-           level: 2,
-           surface: "input",
-           ref: qk,
-           className: "WorldSocialLink",
-           readOnly: !0,
-           value: null !== nk && void 0 !== nk ? nk : "",
-           "aria-label": bk(Ik ? "worldSocial:worldLink" : "worldSocial:worldCode"),
- ... (34 more removed lines; see GitHub link above)
+       return XE && XE.triggerHeartbeat(), EE.container.getProvider(mE)
```

#### 53. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2116-L2126` → after: `L643-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L643-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L643-L644) · [Before (L2116-L2126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L2116-L2126)

```diff
-       var jk;
-       return {
-         isError: !1,
-         name: kk,
-         ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
-         cosmetics: null !== Rk && void 0 !== Rk ? Rk : {},
-         nameColour: null !== (jk = null === Rk || void 0 === Rk ? void 0 : Rk.nameColour) && void 0 !== jk ? jk : rk.e,
-         location: {
-           status: "offline"
-         }
-       }
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aE;
+       pm(EE, mE).clearInstance(XE)
```

#### 54. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2129-L2172` → after: `L647-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L647-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L647-L648) · [Before (L2129-L2172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L2129-L2172)

```diff
-     function Ck(kk) {
-       let {
-         player: Rk,
-         isFriend: jk = !1,
-         status: rk,
-         showLocation: ck = void 0 === rk,
-         vA: Ak,
-         onSendFriendRequest: Ck,
-         actions: Ek,
-         zIndex: Gk
-       } = kk;
-       const {
-         t: Lk
-       } = (0, Yk.D)();
-       let Dk = rk;
-       null !== Ak && void 0 !== Ak && Ak.on && (Dk = (0, Uk.jsxs)(Uk.Fragment, {
- ... (28 more removed lines; see GitHub link above)
+     function Um() {
+       mm.clear()
```

#### 55. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2176-L2199` → after: `L701-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L701-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L701-L721) · [Before (L2176-L2199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L2176-L2199)

```diff
-       let {
-         row: Rk,
-         vA: jk,
-         canInvite: rk,
-         invited: Qk,
-         onInvite: wk,
-         zIndex: Tk
-       } = kk;
-       const {
-         t: yk
-       } = (0, Yk.D)(), Ak = "online" === Rk.place ? ck.d : ck.e;
-       return (0, Uk.jsx)(Ck, {
-         player: Rk.friend,
-         isFriend: !0,
-         status: "here" === Rk.place ? yk("worldSocial:inThisWorld") : void 0,
-         showLocation: !0,
- ... (8 more removed lines; see GitHub link above)
+       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         XE = EE;
+       if ("object" !== typeof mE) {
+         mE = {
+           name: mE
+         }
+       }
+       const OE = Object.assign({
+           name: aE,
+           automaticDataCollectionEnabled: !1
+         }, mE),
+         lE = OE.name;
+       if ("string" !== typeof lE || !lE) throw qm.create("bad-app-name", {
+         appName: String(lE)
+       });
+       if (XE || (XE = (0, pE.G)()), !XE) throw qm.create("no-options");
+ ... (5 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2201` → after: `L723-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L723-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L723-L727) · [Before (L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L2201)

```diff
-       })
+       }
+       const DE = new uE.c(lE);
+       for (const uE of mm.values()) DE.kXE(uE);
+       const qE = new Cm(XE, OE, DE);
+       return Em.set(lE, qE), qE
```

#### 57. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2214-L2222` → after: `L730-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L730-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L730-L737) · [Before (L2214-L2222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L2214-L2222)

```diff
-     function wk(kk) {
-       const Rk = {
-         lobbyName: kk,
-         answer: null,
-         response: Yk.c.getSocialSettings(kk)
-       };
-       return Rk.response.then((kk => {
-         Rk.answer = kk
-       })), Rk
+     function Lm() {
+       let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aE;
+       const mE = Em.get(EE);
+       if (!mE && EE === aE && (0, pE.G)()) return cm();
+       if (!mE) throw qm.create("no-app", {
+         appName: EE
+       });
+       return mE
```

#### 58. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2226-L2227` → after: `L740-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L740-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L740-L745) · [Before (L2226-L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L2226-L2227)

```diff
-     function ck(kk) {
-       Tk.set(kk.lobbyName, kk)
+     function Mm() {
+       return Array.from(Em.values())
+     }
+     async function em(EE) {
+       const mE = EE.name;
+       Em.has(mE) && (Em.delete(mE), await Promise.all(EE.container.getProviders().map((EE => EE.delete()))), EE.isDeleted = !0)
```

#### 59. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2230-L2290` → after: `L748-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L748-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L748-L756) · [Before (L2230-L2290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L2230-L2290)

```diff
-     function yk(kk) {
-       const [Rk] = (0, rk.useState)((() => function(kk) {
-         var Rk;
-         const jk = null !== (Rk = Tk.get(kk)) && void 0 !== Rk ? Rk : null;
-         return null !== jk && void 0 !== jk && jk.answer && "error" in jk.answer ? null : jk
-       }(kk))), [jk, wk] = (0, rk.useState)((() => null !== Rk && void 0 !== Rk && Rk.answer && "settings" in Rk.answer ? Rk.answer.settings : null)), [ck, yk] = (0, rk.useState)(!0), [Uk, Ak] = (0, rk.useState)(null !== jk), Ck = (0, rk.useRef)(jk);
-       Ck.current = jk;
-       const Ek = (0, rk.useRef)(0),
-         Gk = (0, rk.useRef)(0),
-         Lk = (0, rk.useRef)(!1),
-         Dk = (0, rk.useRef)(!0),
-         bk = (0, rk.useCallback)((async Rk => {
-           const jk = ++Ek.current,
-             rk = await (null !== Rk && void 0 !== Rk ? Rk : Yk.c.getSocialSettings(kk));
-           Dk.current && jk === Ek.current && (Ak(!0), yk(!1), "error" in rk || wk(rk.settings))
-         }), [kk]),
- ... (45 more removed lines; see GitHub link above)
+     function Am(EE, mE, XE) {
+       var OE;
+       let pE = null !== (OE = tE[EE]) && void 0 !== OE ? OE : EE;
+       XE && (pE += `-${XE}`);
+       const lE = pE.match(/\s|\//),
+         UE = mE.match(/\s|\//);
+       if (lE || UE) {
+         const EE = [`Unable to register library "${pE}" with version "${mE}":`];
+         return lE && EE.push(`library name "${pE}" contains illegal characters (whitespace or "/")`), lE && UE && EE.push("and"), UE && EE.push(`version name "${mE}" contains illegal characters (whitespace or "/")`), void jE.warn(EE.join(" "))
```

#### 60. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2293-L2294` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L763) · [Before (L2293-L2294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L2293-L2294)

```diff
-   },
-   42308: (kk, Rk, jk) => {
+ 
```

#### 61. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2296-L2299` → after: `L765-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L765-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L765-L766) · [Before (L2296-L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L2296-L2299)

```diff
-       const jk = Rk.toLowerCase();
-       for (const rk of kk)
-         if (rk.toLowerCase() === jk) return !0;
-       return !1
+       if (null !== EE && "function" !== typeof EE) throw qm.create("invalid-log-argument");
+       (0, OE.l)(EE, mE)
```

#### 62. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2302-L2316` → after: `L769-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L769-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L769-L770) · [Before (L2302-L2316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L2302-L2316)

```diff
-     function Yk(kk, Rk, jk) {
-       const Yk = [],
-         Qk = [],
-         wk = [];
-       for (const Tk of kk) !Tk.isError && Tk.name && ("inGame" === Tk.location.status && Tk.location.inLobbyName === Rk || rk(jk, Tk.name) ? Qk.push({
-         friend: Tk,
-         place: "here"
-       }) : "offline" === Tk.location.status ? wk.push({
-         friend: Tk,
-         place: "offline"
-       }) : Yk.push({
-         friend: Tk,
-         place: "online"
-       }));
-       return [...Yk, ...Qk, ...wk]
+     function om(EE) {
+       (0, OE.h)(EE)
```

#### 63. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2319-L2323` → after: `L775-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L775-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L775-L798) · [Before (L2319-L2323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L2319-L2323)

```diff
-     function Qk(kk, Rk, jk) {
-       const Yk = [],
-         Qk = kk.flatMap((kk => "here" === kk.place ? [kk.friend.name] : []));
-       for (const wk of [...Qk, ...Rk]) rk(Yk, wk) || rk(jk, wk) || Yk.push(wk);
-       return Yk
+     function ym() {
+       return Tm || (Tm = function(EE, mE) {
+         let {
+           blocked: XE,
+           upgrade: uE,
+           blocking: OE,
+           terminated: pE
+         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         const lE = indexedDB.open(EE, mE),
+           UE = AE(lE);
+         return uE && lE.addEventListener("upgradeneeded", (EE => {
+           uE(AE(lE.result), EE.oldVersion, EE.newVersion, AE(lE.transaction), EE)
+         })), XE && lE.addEventListener("blocked", (EE => XE(EE.oldVersion, EE.newVersion, EE))), UE.then((EE => {
+           pE && EE.addEventListener("close", (() => pE())), OE && EE.addEventListener("versionchange", (EE => OE(EE.oldVersion, EE.newVersion, EE)))
+         })).catch((() => {})), UE
+       }("firebase-heartbeat-database", 1, {
+ ... (8 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2325-L2327` → after: `L800-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L800-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L800-L813) · [Before (L2325-L2327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L2325-L2327)

```diff
- 
-     function wk(kk, Rk) {
-       return null === kk || void 0 === kk || !kk.canManage || rk(kk.whitelist, Rk) ? "none" : "whitelist" === kk.visibility ? "required" : "quiet"
+     async function bm(EE, mE) {
+       try {
+         const XE = (await ym()).transaction(Jm, "readwrite"),
+           uE = XE.objectStore(Jm);
+         await uE.put(mE, Hm(EE)), await XE.done
+       } catch (XE) {
+         if (XE instanceof pE.i) jE.warn(XE.message);
+         else {
+           const EE = qm.create("idb-set", {
+             originalErrorMessage: null === XE || void 0 === XE ? void 0 : XE.message
+           });
+           jE.warn(EE.message)
+         }
+       }
```

#### 65. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2331-L2335` → after: `L817-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L817-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L817-L872) · [Before (L2331-L2335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L2331-L2335)

```diff
-       if (null === kk) return !0;
-       const {
-         visibility: Rk
-       } = kk;
-       return "public" === Rk || "unlisted" === Rk || "whitelist" === Rk && kk.canManage
+       return `${EE.name}!${EE.options.appId}`
+     }
+     class hm {
+       constructor(EE) {
+         this.container = EE, this._heartbeatsCache = null;
+         const mE = this.container.getProvider("app").getImmediate();
+         this.Nk = new zm(mE), this._heartbeatsCachePromise = this.Nk.read().then((EE => (this._heartbeatsCache = EE, EE)))
+       }
+       async triggerHeartbeat() {
+         const EE = this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),
+           mE = jm();
+         if (null === this._heartbeatsCache && (this._heartbeatsCache = await this._heartbeatsCachePromise), this._heartbeatsCache.lastSentHeartbeatDate !== mE && !this._heartbeatsCache.heartbeats.some((EE => EE.date === mE))) return this._heartbeatsCache.heartbeats.push({
+           date: mE,
+           agent: EE
+         }), this._heartbeatsCache.heartbeats = this._heartbeatsCache.heartbeats.filter((EE => {
+           const mE = new Date(EE.date).valueOf();
+ ... (40 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2338-L2340` → after: `L875-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L875-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L875-L903) · [Before (L2338-L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L2338-L2340)

```diff
-     function ck(kk, Rk, jk) {
-       if (jk) {
-         const jk = Rk.filter((Rk => !rk(kk.whitelist, Rk)));
+     function jm() {
+       return (new Date).toISOString().substring(0, 10)
+     }
+     class zm {
+       constructor(EE) {
+         this.app = EE, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
+       }
+       async runIndexedDBEnvironmentCheck() {
+         return !!(0, pE._)() && (0, pE.lb)().then((() => !0)).catch((() => !1))
+       }
+       async read() {
+         if (await this._canUseIndexedDBPromise) {
+           return await async function(EE) {
+             try {
+               const mE = await ym();
+               return await mE.transaction(Jm).objectStore(Jm).get(Hm(EE))
+ ... (13 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2342-L2343` → after: `L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L905) · [Before (L2342-L2343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L2342-L2343)

```diff
-           ...kk,
-           whitelist: [...kk.whitelist, ...jk]
+           heartbeats: []
```

#### 68. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2346-L2348` → after: `L908-L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L908-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L908-L926) · [Before (L2346-L2348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L2346-L2348)

```diff
-       return {
-         ...kk,
-         whitelist: kk.whitelist.filter((kk => !rk(Rk, kk)))
+       async overwrite(EE) {
+         var mE;
+         if (await this._canUseIndexedDBPromise) {
+           const XE = await this.read();
+           return bm(this.app, {
+             lastSentHeartbeatDate: null !== (mE = EE.lastSentHeartbeatDate) && void 0 !== mE ? mE : XE.lastSentHeartbeatDate,
+             heartbeats: EE.heartbeats
+           })
+         }
+       }
+       async add(EE) {
+         var mE;
+         if (await this._canUseIndexedDBPromise) {
+           const XE = await this.read();
+           return bm(this.app, {
+             lastSentHeartbeatDate: null !== (mE = EE.lastSentHeartbeatDate) && void 0 !== mE ? mE : XE.lastSentHeartbeatDate,
+ ... (3 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2352-L2355` → after: `L930-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L930-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L930-L934) · [Before (L2352-L2355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L2352-L2355)

```diff
-     function yk(kk, Rk) {
-       const jk = [];
-       for (let rk = 0; rk < kk.length; rk += Rk) jk.push(kk.slice(rk, rk + Rk));
-       return jk
+     function Qm(EE) {
+       return (0, pE.s)(JSON.stringify({
+         version: 2,
+         heartbeats: EE
+       })).length
```

#### 70. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2359-L2365` → after: `L942-L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L942-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L942-L1116) · [Before (L2359-L2365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L2359-L2365)

```diff
-       g: () => Qk,
-       h: () => Yk,
-       k: () => rk,
-       o: () => yk,
-       q: () => wk,
-       t: () => ck
-     })
+       e: () => OE
+     });
+     var uE = XE(43498);
+     class OE {
+       constructor(EE, mE, XE) {
+         this.name = EE, this.instanceFactory = mE, this.type = XE, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null
+       }
+       setInstantiationMode(EE) {
+         return this.instantiationMode = EE, this
+       }
+       setMultipleInstances(EE) {
+         return this.multipleInstances = EE, this
+       }
+       setServiceProps(EE) {
+         return this.serviceProps = EE, this
+       }
+ ... (159 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2367` → after: `L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L1118) · [Before (L2367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L2367)

```diff
-   42588: (kk, Rk, jk) => {
+   43501: (EE, mE, XE) => {
```

#### 72. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2369` → after: `L1120-L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1120-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L1120-L1123) · [Before (L2369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L2369)

```diff
-       e: () => Qk
+       b: () => OE,
+       d: () => qE,
+       h: () => CE,
+       l: () => IE
```

#### 73. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2371-L2372` → after: `L1125-L1201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1125-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L1125-L1201) · [Before (L2371-L2372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L2371-L2372)

```diff
-     var rk = jk(76),
-       Yk = jk(4311);
+     const uE = [];
+     var OE;
+     ! function(EE) {
+       EE[EE.DEBUG = 0] = "DEBUG", EE[EE.VERBOSE = 1] = "VERBOSE", EE[EE.INFO = 2] = "INFO", EE[EE.WARN = 3] = "WARN", EE[EE.ERROR = 4] = "ERROR", EE[EE.SILENT = 5] = "SILENT"
+     }(OE || (OE = {}));
+     const pE = {
+         debug: OE.DEBUG,
+         verbose: OE.VERBOSE,
+         info: OE.INFO,
+         warn: OE.WARN,
+         error: OE.ERROR,
+         silent: OE.SILENT
+       },
+       lE = OE.INFO,
+       UE = {
+         [OE.DEBUG]: "log",
+ ... (61 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2374-L2387` → after: `L1203-L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1203-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/333.js#L1203-L1232) · [Before (L2374-L2387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/333.js#L2374-L2387)

```diff
-     function Qk() {
-       const kk = (0, Yk.i)("lobbyLeaderboardInfo");
-       return (0, rk.useMemo)((() => function(kk) {
-         if (null === kk) return null;
-         const Rk = Object.entries(kk),
-           jk = Rk.filter((kk => {
-             let [, Rk] = kk;
-             return void 0 !== Rk
-           }));
-         if (jk.length === Rk.length) return kk;
-         const rk = Object.fromEntries(jk),
-           Yk = Object.keys(kk).filter((kk => !Object.hasOwn(rk, kk)));
-         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${Yk.join(", ")}`), rk
-       }(kk)), [kk])
+     function CE(EE) {
+       uE.forEach((mE => {
+         mE.setLogLevel(EE)
+       }))
+     }
+ 
+     function IE(EE, mE) {
+       for (const XE of uE) {
+         let uE = null;
+         mE && mE.level && (uE = pE[mE.level]), XE.userLogHandler = null === EE ? null : function(mE, XE) {
+           for (var pE = arguments.length, lE = new Array(pE > 2 ? pE - 2 : 0), UE = 2; UE < pE; UE++) lE[UE - 2] = arguments[UE];
+           const DE = lE.map((EE => {
+             if (null == EE) return null;
+             if ("string" === typeof EE) return EE;
+             if ("number" === typeof EE || "boolean" === typeof EE) return EE.toString();
+             if (EE instanceof Error) return EE.message;
+ ... (14 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/334.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/334.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069)

#### 1. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/334.js#L5) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/334.js#L4)

```diff
-   43157: (kk, Rk, jk) => {
+   43503: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L6` → after: `L7-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L7-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/334.js#L7-L18) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/334.js#L6)

```diff
-       default: () => UR
+       getAnalytics: () => km,
+       getGoogleAnalyticsClientId: () => am,
+       initializeAnalytics: () => rm,
+       isSupported: () => Zm,
+       logEvent: () => uX,
+       setAnalyticsCollectionEnabled: () => mX,
+       setConsent: () => OX,
+       setCurrentScreen: () => dm,
+       setDefaultEventParameters: () => XX,
+       setUserId: () => tm,
+       setUserProperties: () => EX,
+       settings: () => Vm
```

#### 3. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L8-L21` → after: `L20-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/334.js#L20-L41) · [Before (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/334.js#L8-L21)

```diff
-     jk(9481);
-     var rk = jk(76),
-       Yk = jk(43159),
-       Qk = jk(43413),
-       wk = jk(43547),
-       Tk = jk(43583),
-       ck = jk(43588),
-       yk = jk(43684),
-       Uk = jk(43688),
-       Ak = jk(43312),
-       Ck = jk(43378),
-       Ek = jk(43696),
-       Gk = jk(43711),
-       Lk = jk(43729);
+     var uE = XE(43489),
+       OE = XE(43501),
+       pE = XE(43498),
+       lE = XE(43493);
+     let UE, DE;
+     const qE = new WeakMap,
+       CE = new WeakMap,
+       IE = new WeakMap,
+       cE = new WeakMap,
+       LE = new WeakMap;
+     let ME = {
+       get(EE, mE, XE) {
+         if (EE instanceof IDBTransaction) {
+           if ("done" === mE) return CE.get(EE);
+           if ("objectStoreNames" === mE) return EE.objectStoreNames || IE.get(EE);
+           if ("store" === mE) return XE.objectStoreNames[1] ? void 0 : XE.objectStore(XE.objectStoreNames[0])
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L24-L55` → after: `L44-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L44-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/334.js#L44-L53) · [Before (L24-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/334.js#L24-L55)

```diff
-       let Rk = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
-       const jk = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
-         rk = [],
-         Yk = kk.width || kk.size || 1,
-         Qk = kk.height || kk.size || 1,
-         wk = kk.depth || kk.size || 1,
-         Tk = kk.wrap || !1;
-       let ck = void 0 === kk.topBaseAt ? 1 : kk.topBaseAt,
-         yk = void 0 === kk.bottomBaseAt ? 0 : kk.bottomBaseAt;
-       ck = (ck + 4) % 4, yk = (yk + 4) % 4;
-       let Uk = [2, 0, 3, 1][ck],
-         Ek = [2, 0, 1, 3][yk],
-         Dk = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
-       if (Tk) {
-         Rk = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], Dk = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
-         let kk = [
- ... (16 more removed lines; see GitHub link above)
+       return EE !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (DE || (DE = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(EE) ? function() {
+         for (var mE = arguments.length, XE = new Array(mE), uE = 0; uE < mE; uE++) XE[uE] = arguments[uE];
+         return EE.apply(oE(this), XE), PE(qE.get(this))
+       } : function() {
+         for (var mE = arguments.length, XE = new Array(mE), uE = 0; uE < mE; uE++) XE[uE] = arguments[uE];
+         return PE(EE.apply(oE(this), XE))
+       } : function(mE) {
+         for (var XE = arguments.length, uE = new Array(XE > 1 ? XE - 1 : 0), OE = 1; OE < XE; OE++) uE[OE - 1] = arguments[OE];
+         const pE = EE.call(oE(this), mE, ...uE);
+         return IE.set(pE, mE.sort ? mE.sort() : [mE]), PE(pE)
```

#### 5. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L77-L93` → after: `L58-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L58-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/334.js#L58-L75) · [Before (L77-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/334.js#L77-L93)

```diff
-       let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const rk = new Ek.b(kk, jk);
-       Rk.sideOrientation = Ek.b._GetDefaultSideOrientation(Rk.sideOrientation), rk._originalBuilderSideOrientation = Rk.sideOrientation;
-       return Dk(Rk).applyToMesh(rk, Rk.updatable), rk
-     }
-     let Bk = !1;
-     Bk || (Bk = !0, Gk.c.CreateBox = Dk, Ek.b.CreateBox = function(kk, Rk) {
-       return bk(kk, {
-         size: Rk,
-         sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
-         updatable: arguments.length > 3 ? arguments[3] : void 0
-       }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
-     });
-     var Ik = jk(43750),
-       dk = jk(43466),
- ... (1 more removed lines; see GitHub link above)
+       return "function" === typeof EE ? eE(EE) : (EE instanceof IDBTransaction && function(EE) {
+         if (CE.has(EE)) return;
+         const mE = new Promise(((mE, XE) => {
+           const uE = () => {
+               EE.removeEventListener("complete", OE), EE.removeEventListener("error", pE), EE.removeEventListener("abort", pE)
+             },
+             OE = () => {
+               mE(), uE()
+             },
+             pE = () => {
+               XE(EE.error || new DOMException("AbortError", "AbortError")), uE()
+             };
+           EE.addEventListener("complete", OE), EE.addEventListener("error", pE), EE.addEventListener("abort", pE)
+         }));
+         CE.set(EE, mE)
+       }(EE), mE = EE, (UE || (UE = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((EE => mE instanceof EE)) ? new Proxy(EE, ME) : EE);
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L96-L124` → after: `L78-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L78-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/334.js#L78-L97) · [Before (L96-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/334.js#L96-L124)

```diff
-       const Rk = [],
-         jk = [],
-         rk = kk.lines,
-         Yk = kk.colors,
-         Qk = [];
-       let wk = 0;
-       for (let ck = 0; ck < rk.length; ck++) {
-         const kk = rk[ck];
-         for (let rk = 0; rk < kk.length; rk++) {
-           const {
-             x: Tk,
-             y: yk,
-             z: Uk
-           } = kk[rk];
-           if (jk.push(Tk, yk, Uk), Yk) {
-             const kk = Yk[ck],
- ... (13 more removed lines; see GitHub link above)
+       if (EE instanceof IDBRequest) return function(EE) {
+         const mE = new Promise(((mE, XE) => {
+           const uE = () => {
+               EE.removeEventListener("success", OE), EE.removeEventListener("error", pE)
+             },
+             OE = () => {
+               mE(PE(EE.result)), uE()
+             },
+             pE = () => {
+               XE(EE.error), uE()
+             };
+           EE.addEventListener("success", OE), EE.addEventListener("error", pE)
+         }));
+         return mE.then((mE => {
+           mE instanceof IDBCursor && qE.set(mE, EE)
+         })).catch((() => {})), LE.set(mE, EE), mE
+ ... (4 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L128-L145` → after: `L141-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L141-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/334.js#L141-L178) · [Before (L128-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/334.js#L128-L145)

```diff
-       const Rk = kk.dashSize || 3,
-         jk = kk.gapSize || 1,
-         rk = kk.dashNb || 200,
-         Yk = kk.points,
-         Qk = [],
-         wk = [],
-         Tk = Ak.q.Zero();
-       let ck, yk, Uk, Ck = 0,
-         Ek = 0;
-       for (Uk = 0; Uk < Yk.length - 1; Uk++) Yk[Uk + 1].subtractToRef(Yk[Uk], Tk), Ck += Tk.length();
-       const Lk = Ck / rk,
-         Dk = Rk * Lk / (Rk + jk);
-       for (Uk = 0; Uk < Yk.length - 1; Uk++) {
-         Yk[Uk + 1].subtractToRef(Yk[Uk], Tk), ck = Math.floor(Tk.length() / Lk), Tk.normalize();
-         for (let kk = 0; kk < ck; kk++) yk = Lk * kk, Qk.push(Yk[Uk].x + yk * Tk.x, Yk[Uk].y + yk * Tk.y, Yk[Uk].z + yk * Tk.z), Qk.push(Yk[Uk].x + (yk + Dk) * Tk.x, Yk[Uk].y + (yk + Dk) * Tk.y, Yk[Uk].z + (yk + Dk) * Tk.z), wk.push(Ek, Ek + 1), Ek += 2
-       }
- ... (2 more removed lines; see GitHub link above)
+       return EE instanceof pE.i && EE.code.includes("request-failed")
+     }
+ 
+     function BE(EE) {
+       let {
+         projectId: mE
+       } = EE;
+       return `https://firebaseinstallations.googleapis.com/v1/projects/${mE}/installations`
+     }
+ 
+     function fE(EE) {
+       return {
+         token: EE.token,
+         requestStatus: 2,
+         expiresIn: (mE = EE.expiresIn, Number(mE.replace("s", "000"))),
+         creationTime: Date.now()
+ ... (22 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L149-L163` → after: `L182-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L182-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/334.js#L182-L213) · [Before (L149-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/334.js#L149-L163)

```diff
-       let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const rk = Rk.instance,
-         Yk = Rk.lines,
-         Qk = Rk.colors;
-       if (rk) {
-         const kk = rk.getVerticesData(dk.i.PositionKind);
-         let Rk, jk;
-         Qk && (Rk = rk.getVerticesData(dk.i.ColorKind));
-         let wk = 0,
-           Tk = 0;
-         for (let rk = 0; rk < Yk.length; rk++) {
-           const ck = Yk[rk];
-           for (let Yk = 0; Yk < ck.length; Yk++) kk[wk] = ck[Yk].x, kk[wk + 1] = ck[Yk].y, kk[wk + 2] = ck[Yk].z, Qk && Rk && (jk = Qk[rk], Rk[Tk] = jk[Yk].r, Rk[Tk + 1] = jk[Yk].g, Rk[Tk + 2] = jk[Yk].b, Rk[Tk + 3] = jk[Yk].a, Tk += 4), wk += 3
-         }
-         return rk.updateVerticesData(dk.i.PositionKind, kk, !1, !1), Qk && Rk && rk.updateVerticesData(dk.i.ColorKind, Rk, !1, !1), rk.refreshBoundingInfo(), rk
+       let {
+         refreshToken: XE
+       } = mE;
+       const uE = gE(EE);
+       return uE.append("Authorization", function(EE) {
+         return `${QE} ${EE}`
+       }(XE)), uE
+     }
+     async function xE(EE) {
+       const mE = await EE();
+       return mE.status >= 500 && mE.status < 600 ? EE() : mE
+     }
+ 
+     function NE(EE) {
+       return new Promise((mE => {
+         setTimeout(mE, EE)
+ ... (16 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L171-L180` → after: `L223-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L223-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/334.js#L223-L232) · [Before (L171-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/334.js#L171-L180)

```diff
-       let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const rk = Rk.colors ? [Rk.colors] : null;
-       return nk(kk, {
-         lines: [Rk.points],
-         updatable: Rk.updatable,
-         instance: Rk.instance,
-         colors: rk,
-         useVertexAlpha: Rk.useVertexAlpha,
-         material: Rk.material
-       }, jk)
+       const XE = GE(EE);
+       VE(XE, mE),
+         function(EE, mE) {
+           const XE = kE();
+           XE && XE.postMessage({
+             key: EE,
+             fid: mE
+           });
+           rE()
+         }(XE, mE)
```

#### 10. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L184-L273` → after: `L236-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L236-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/334.js#L236-L240) · [Before (L184-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/334.js#L184-L273)

```diff
-       let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const rk = Rk.points,
-         Yk = Rk.instance,
-         Qk = Rk.gapSize || 1,
-         wk = Rk.dashSize || 3;
-       if (Yk) {
-         const kk = kk => {
-           const Rk = Ak.q.Zero(),
-             jk = kk.length / 6;
-           let Qk, wk, Tk, ck, yk = 0,
-             Uk = 0;
-           for (Tk = 0; Tk < rk.length - 1; Tk++) rk[Tk + 1].subtractToRef(rk[Tk], Rk), yk += Rk.length();
-           const Ck = yk / jk,
-             Ek = Yk._creationDataStorage.dashSize,
-             Gk = Ek * Ck / (Ek + Yk._creationDataStorage.gapSize);
-           for (Tk = 0; Tk < rk.length - 1; Tk++)
- ... (74 more removed lines; see GitHub link above)
+       const XE = vE.get(EE);
+       if (XE)
+         for (const uE of XE) uE(mE)
+     }
+     let YE = null;
```

#### 11. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L275-L351` → after: `L242-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L242-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/334.js#L242-L310) · [Before (L275-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/334.js#L275-L351)

```diff
-     function UR(kk) {
-       let {
-         heatmap: Rk,
-         scale: jk,
-         fullyOpaqueFrom: Ak,
-         bounds: Ck,
-         fitBounds: Ek,
-         schematic: Gk,
-         controls: Lk,
-         onStepTime: Dk,
-         onShowAllTime: Bk,
-         onTogglePlaying: Ik,
-         getReadout: dk = null
-       } = kk;
-       const {
-         t: lk
- ... (61 more removed lines; see GitHub link above)
+     function kE() {
+       return !YE && "BroadcastChannel" in self && (YE = new BroadcastChannel("[Firebase] FID Change"), YE.onmessage = EE => {
+         VE(EE.data.key, EE.data.fid)
+       }), YE
+     }
+ 
+     function rE() {
+       0 === vE.size && YE && (YE.close(), YE = null)
+     }
+     const ZE = "firebase-installations-store";
+     let dE = null;
+ 
+     function aE() {
+       return dE || (dE = function(EE, mE) {
+         let {
+           blocked: XE,
+ ... (53 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L374-L390` → after: `L313-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L313-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/334.js#L313-L366) · [Before (L374-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/334.js#L374-L390)

```diff
-             }(vR.position, DR(vR), oR, ((Rk, rk, Yk) => (0, Jk.t)(kk(Rk, rk, Yk), jk, Ak)));
-           return null === rk ? null : {
-             x: rk[0] + FR[0],
-             y: rk[1] + FR[1],
-             z: rk[2] + FR[2],
-             value: kk(rk[0], rk[1], rk[2])
-           }
-         }), [UR, Rk, FR, vR, oR, jk, Ak]),
-         {
-           keyHandlers: VR
-         } = (0, Nk.f)({
-           isEnabled: UR,
-           claimedKeyCodes: hk,
-           nG: kk => {
-             zR((Rk => function(kk, Rk) {
-               const jk = [Math.sin(kk.heading), 0, Math.cos(kk.heading)],
- ... (1 more removed lines; see GitHub link above)
+               const XE = {
+                   fid: mE.fid,
+                   registrationStatus: 1,
+                   registrationTime: Date.now()
+                 },
+                 uE = async function(EE, mE) {
+                   try {
+                     const XE = await async function(EE, mE) {
+                       let {
+                         appConfig: XE,
+                         heartbeatServiceProvider: uE
+                       } = EE, {
+                         fid: OE
+                       } = mE;
+                       const pE = BE(XE),
+                         lE = gE(XE),
+ ... (38 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L392-L393` → after: `L368-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L368-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/334.js#L368-L369) · [Before (L392-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/334.js#L392-L393)

```diff
-                 ...kk,
-                 position: SR(kk.position, rk)
+                 installationEntry: XE,
+                 registrationPromise: uE
```

#### 14. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L454-L533` → after: `L372-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L372-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/334.js#L372-L376) · [Before (L454-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/334.js#L454-L533)

```diff
-           }(kk, fR.current.fieldOfView)
-         } catch (jk) {
-           return console.error("Failed to start the 3D heatmap", jk), void RR(!0)
-         }
-         return ak.current = Rk, Rk.engine.runRenderLoop((() => {
-           const kk = Rk.camera;
-           kk.fov !== Rk.targetFieldOfView && (kk.fov += (Rk.targetFieldOfView - kk.fov) * (kk.fov > Rk.targetFieldOfView ? .3 : .2), Math.abs(Rk.targetFieldOfView - kk.fov) < 5e-4 && (kk.fov = Rk.targetFieldOfView), Rk.needsRender = !0), Rk.needsRender && (Rk.OR.render(), Rk.need … [truncated]
-         })), () => {
-           ak.current = null, Rk.engine.dispose()
-         }
-       }), []), (0, rk.useEffect)((() => {
-         const kk = Kk.current;
-         if (!kk) return;
-         const Rk = () => {
-             wR.current = !1, rR(document.pointerLockElement === kk)
-           },
- ... (64 more removed lines; see GitHub link above)
+             return 1 === mE.registrationStatus ? {
+               installationEntry: mE,
+               registrationPromise: um(EE)
+             } : {
+               installationEntry: mE
```

#### 15. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L535-L654` → after: `L378-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L378-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/334.js#L378-L398) · [Before (L535-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/334.js#L535-L654)

```diff
-           }
-           ER(kk.schematicBlocks, Float32Array.from(rk), Float32Array.from(Yk), Yk.length / 4), kk.needsRender = !0
-         }(kk, Gk, Ck)
-       }), [Gk, Ck]), (0, rk.useEffect)((() => {
-         const kk = ak.current;
-         null !== kk && null !== kk.chunkGrid && (kk.chunkGrid.isVisible = KR, kk.needsRender = !0)
-       }), [KR, Ck]), (0, rk.useEffect)((() => {
-         const kk = ak.current;
-         null !== kk && function(kk, Rk, jk) {
-           const {
-             camera: rk
-           } = kk;
-           rk.position.set(Rk.position[0], Rk.position[1], Rk.position[2]), rk.rotation.set(Rk.pitch, Rk.heading, 0);
-           const Yk = (Wk + 1) * Fk.e.zA * Math.sqrt(3);
-           rk.maxZ = Math.max(Yk, Math.hypot(...SR(Rk.position, qR(dR({
-             min: [0, 0, 0],
- ... (104 more removed lines; see GitHub link above)
+           }(EE, uE);
+         return mE = OE.registrationPromise, OE.installationEntry
+       }));
+       return "" === XE.fid ? {
+         installationEntry: await mE
+       } : {
+         installationEntry: XE,
+         registrationPromise: mE
+       }
+     }
+     async function um(EE) {
+       let mE = await Om(EE.appConfig);
+       for (; 1 === mE.registrationStatus;) await NE(100), mE = await Om(EE.appConfig);
+       if (0 === mE.registrationStatus) {
+         const {
+           installationEntry: mE,
+ ... (5 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L659-L663` → after: `L417-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/334.js#L417-L418) · [Before (L659-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/334.js#L659-L663)

```diff
-         heading: Rk,
-         pitch: jk,
-         onViewFrom: Yk,
-         onTurn: Qk,
-         onFlip: wk
+         appConfig: XE,
+         heartbeatServiceProvider: uE
```

#### 17. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L665-L697` → after: `L420-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L420-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/334.js#L420-L437) · [Before (L665-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/334.js#L665-L697)

```diff
-       const {
-         t: Tk
-       } = (0, Hk.D)(), ck = (0, rk.useRef)(null), yk = DR({
-         heading: Rk,
-         pitch: jk
-       }), Uk = bR(Rk), Ak = KR(yk, Uk), Ck = QR + wR + 2, Ek = YR.flatMap((kk => [1, -1].map((Rk => {
-         const jk = qR(kk.direction, Rk);
-         return {
-           ...kk,
-           sign: Rk,
-           direction: jk,
-           endX: Ck + nR(jk, Uk) * QR,
-           endY: Ck - nR(jk, Ak) * QR,
-           depth: nR(jk, yk)
-         }
-       })))).sort(((kk, Rk) => Rk.depth - kk.depth));
- ... (17 more removed lines; see GitHub link above)
+       const OE = function(EE, mE) {
+           let {
+             fid: XE
+           } = mE;
+           return `${BE(EE)}/${XE}/authTokens:generate`
+         }(XE, mE),
+         pE = WE(XE, mE),
+         lE = uE.getImmediate({
+           optional: !0
+         });
+       if (lE) {
+         const EE = await lE.getHeartbeatsHeader();
+         EE && pE.append("x-firebase-client", EE)
+       }
+       const UE = {
+           installation: {
+ ... (2 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L700-L705` → after: `L440-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L440-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/334.js#L440-L443) · [Before (L700-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/334.js#L700-L705)

```diff
-         onPointerMove: kk => {
-           const Rk = ck.current;
-           if (null === Rk || Rk.pointerId !== kk.pointerId) return;
-           const jk = kk.clientX - Rk.x,
-             rk = kk.clientY - Rk.y;
-           Rk.x = kk.clientX, Rk.y = kk.clientY, Rk.travel += Math.abs(jk) + Math.abs(rk), Rk.travel >= yR && Qk(jk, rk)
+         DE = {
+           method: "POST",
+           headers: pE,
+           body: JSON.stringify(UE)
```

#### 19. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L707-L763` → after: `L445-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L445-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/334.js#L445-L500) · [Before (L707-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/334.js#L707-L763)

```diff
-         onPointerUp: kk => {
-           const Rk = ck.current;
-           ck.current = null, null === Rk || Rk.pointerId !== kk.pointerId || Rk.travel >= yR || (null !== Rk.side ? Yk(Rk.side) : Rk.isOnMiddle && wk())
-         },
-         onPointerCancel: () => {
-           ck.current = null
-         },
-         children: [Ek.map(((kk, Rk) => {
-           const jk = kk.sign > 0;
-           return (0, ik.jsxs)("g", {
-             children: [(0, ik.jsx)("line", {
-               x1: Ck,
-               y1: Ck,
-               x2: kk.endX,
-               y2: kk.endY,
-               stroke: kk.colour,
- ... (41 more removed lines; see GitHub link above)
+         qE = await xE((() => fetch(OE, DE)));
+       if (qE.ok) {
+         return fE(await qE.json())
+       }
+       throw await KE("Generate Auth Token", qE)
+     }
+     async function Um(EE) {
+       let mE, XE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const uE = await mm(EE.appConfig, (uE => {
+         if (!qm(uE)) throw sE.create("not-registered");
+         const OE = uE.authToken;
+         if (!XE && function(EE) {
+             return 2 === EE.requestStatus && ! function(EE) {
+               const mE = Date.now();
+               return mE < EE.creationTime || EE.creationTime + EE.expiresIn < mE + SE
+             }(EE)
+ ... (40 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L767-L789` → after: `L504-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L504-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/334.js#L504-L513) · [Before (L767-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/334.js#L767-L789)

```diff
-       var Rk, jk, rk;
-       const {
-         chunkGridOrigin: Yk,
-         camera: Qk
-       } = kk;
-       if (null === Yk) return;
-       const wk = [Qk.position.x, Qk.position.y, Qk.position.z],
-         Tk = [0, 2].map((kk => Math.floor((wk[kk] + Yk[kk]) / Fk.e.zA))),
-         ck = kk.chunkGridCentre;
-       if (null !== ck && ck.every(((kk, Rk) => kk === Tk[Rk]))) return;
-       const Ak = null === (Rk = null === (jk = kk.chunkGrid) || void 0 === jk ? void 0 : jk.isVisible) || void 0 === Rk || Rk;
-       null === (rk = kk.chunkGrid) || void 0 === rk || rk.dispose();
-       const [Ck, Ek] = [0, 2].map(((kk, Rk) => {
-         const jk = [];
-         for (let rk = Tk[Rk] - Wk; rk <= Tk[Rk] + Wk + 1; rk++) jk.push(rk * Fk.e.zA - Yk[kk]);
-         return jk
- ... (7 more removed lines; see GitHub link above)
+       return mm(EE, (EE => {
+         if (!qm(EE)) throw sE.create("not-registered");
+         const mE = EE.authToken;
+         return 1 === (XE = mE).requestStatus && XE.requestTime + jE < Date.now() ? Object.assign(Object.assign({}, EE), {
+           authToken: {
+             requestStatus: 0
+           }
+         }) : EE;
+         var XE
+       }))
```

#### 21. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L792-L800` → after: `L516-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L516-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/334.js#L516-L528) · [Before (L792-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/334.js#L792-L800)

```diff
-     function ER(kk, Rk, jk, rk) {
-       kk.mN("matrix", function(kk, Rk) {
-         const jk = new Float32Array(16 * Rk);
-         for (let rk = 0; rk < Rk; rk++) {
-           const Rk = 16 * rk;
-           jk[Rk] = 1, jk[Rk + 5] = 1, jk[Rk + 10] = 1, jk[Rk + 12] = kk[3 * rk], jk[Rk + 13] = kk[3 * rk + 1], jk[Rk + 14] = kk[3 * rk + 2], jk[Rk + 15] = 1
-         }
-         return jk
-       }(Rk, rk), 16, !0), kk.mN("color", jk, 4, !0), kk.isVisible = rk > 0
+     function qm(EE) {
+       return void 0 !== EE && 2 === EE.registrationStatus
+     }
+     async function Cm(EE) {
+       let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const XE = EE;
+       await async function(EE) {
+         const {
+           registrationPromise: mE
+         } = await Xm(EE);
+         mE && await mE
+       }(XE);
+       return (await Um(XE, mE)).token
```

#### 22. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L804-L823` → after: `L532-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L532-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/334.js#L532-L534) · [Before (L804-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/334.js#L804-L823)

```diff
-       const {
-         camera: Rk,
-         translucent: jk
-       } = kk, rk = [Rk.position.x, Rk.position.y, Rk.position.z], Yk = kk.translucentSortedFrom;
-       if (null !== Yk && Math.hypot(rk[0] - Yk[0], rk[1] - Yk[1], rk[2] - Yk[2]) < ek) return;
-       kk.translucentSortedFrom = rk;
-       const Qk = new Float64Array(jk.count),
-         wk = new Uint32Array(jk.count);
-       for (let yk = 0; yk < jk.count; yk++) {
-         const kk = jk.EE[3 * yk] - rk[0],
-           Rk = jk.EE[3 * yk + 1] - rk[1],
-           Yk = jk.EE[3 * yk + 2] - rk[2];
-         Qk[yk] = kk * kk + Rk * Rk + Yk * Yk, wk[yk] = yk
-       }
-       wk.sort(((kk, Rk) => Qk[Rk] - Qk[kk]));
-       const Tk = new Float32Array(3 * jk.count),
- ... (4 more removed lines; see GitHub link above)
+       return sE.create("missing-app-config-values", {
+         valueName: EE
+       })
```

#### 23. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L826-L830` → after: `L594-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L594-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/334.js#L594-L600) · [Before (L826-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/334.js#L826-L830)

```diff
-     function LR(kk, Rk) {
-       const jk = (jk, rk, Yk) => new Uk.j(0 === jk ? kk[0] : Rk[0], 0 === rk ? kk[1] : Rk[1], 0 === Yk ? kk[2] : Rk[2]),
-         rk = [];
-       for (const Yk of [0, 1])
-         for (const kk of [0, 1]) rk.push([jk(0, Yk, kk), jk(1, Yk, kk)], [jk(Yk, 0, kk), jk(Yk, 1, kk)], [jk(Yk, kk, 0), jk(Yk, kk, 1)]);
+     function Tm(EE) {
+       if (!EE.startsWith(Am)) {
+         const mE = Jm.create("invalid-gtag-resource", {
+           gtagURL: EE
+         });
+         return Pm.warn(mE.message), ""
+       }
```

#### 24. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L835` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/334.js#L605) · [Before (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/334.js#L835)

```diff
-       return [Math.sin(kk.heading) * Math.cos(kk.pitch), -Math.sin(kk.pitch), Math.cos(kk.heading) * Math.cos(kk.pitch)]
+       return Promise.all(EE.map((EE => EE.catch((EE => EE)))))
```

#### 25. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L838-L839` → after: `L608-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L608-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/334.js#L608-L617) · [Before (L838-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/334.js#L838-L839)

```diff
-     function bR(kk) {
-       return [Math.cos(kk), 0, -Math.sin(kk)]
+     function bm(EE, mE) {
+       const XE = function(EE, mE) {
+           let XE;
+           return window.trustedTypes && (XE = window.trustedTypes.createPolicy(EE, mE)), XE
+         }("firebase-js-sdk-policy", {
+           createScriptURL: Tm
+         }),
+         uE = document.createElement("script"),
+         OE = `${Am}?l=${EE}&id=${mE}`;
+       uE.src = XE ? null === XE || void 0 === XE ? void 0 : XE.createScriptURL(OE) : OE, uE.async = !0, document.head.appendChild(uE)
```

#### 26. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L842-L864` → after: `L620-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L620-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/334.js#L620-L675) · [Before (L842-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/334.js#L842-L864)

```diff
-     function BR(kk, Rk, jk) {
-       let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
-         heading: RR,
-         pitch: jR
-       };
-       const Yk = [kk.max[0] - kk.min[0], kk.max[1] - kk.min[1], kk.max[2] - kk.min[2]],
-         Qk = DR(rk),
-         wk = bR(rk.heading),
-         Tk = KR(Qk, wk),
-         ck = Math.tan(jk / 2),
-         yk = ck * Rk;
-       let Uk = 1;
-       for (const Ak of [-Yk[0] / 2, Yk[0] / 2])
-         for (const kk of [-Yk[1] / 2, Yk[1] / 2])
-           for (const Rk of [-Yk[2] / 2, Yk[2] / 2]) {
-             const jk = [Ak, kk, Rk],
- ... (7 more removed lines; see GitHub link above)
+     function Hm(EE, mE, XE, uE) {
+       return async function(OE) {
+         try {
+           for (var pE = arguments.length, lE = new Array(pE > 1 ? pE - 1 : 0), UE = 1; UE < pE; UE++) lE[UE - 1] = arguments[UE];
+           if ("event" === OE) {
+             const [uE, OE] = lE;
+             await async function(EE, mE, XE, uE, OE) {
+               try {
+                 let pE = [];
+                 if (OE && OE.send_to) {
+                   let EE = OE.send_to;
+                   Array.isArray(EE) || (EE = [EE]);
+                   const uE = await ym(XE);
+                   for (const XE of EE) {
+                     const EE = uE.find((EE => EE.measurementId === XE)),
+                       OE = EE && mE[EE.appId];
+ ... (40 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L868-L876` → after: `L695-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L695-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/334.js#L695-L715) · [Before (L868-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/334.js#L868-L876)

```diff
-     function IR(kk, Rk, jk) {
-       const rk = lR(kk),
-         Yk = lR(jk),
-         Qk = SR(kk.position, qR(Rk, -1)),
-         wk = [0, 1, 2].reduce(((kk, Rk) => SR(kk, qR(Yk[Rk], nR(Qk, rk[Rk])))), [0, 0, 0]);
-       return {
-         position: SR(Rk, wk),
-         heading: jk.heading,
-         pitch: jk.pitch
+     function jm(EE) {
+       return new Headers({
+         Accept: "application/json",
+         "x-goog-api-key": EE
+       })
+     }
+     async function zm(EE) {
+       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hm,
+         XE = arguments.length > 2 ? arguments[2] : void 0;
+       const {
+         appId: uE,
+         apiKey: OE,
+         measurementId: pE
+       } = EE.options;
+       if (!uE) throw Jm.create("no-app-id");
+       if (!OE) {
+ ... (5 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L881` → after: `L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/334.js#L819) · [Before (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/334.js#L881)

```diff
-       return qR(SR(kk.min, kk.max), .5)
+       sm = EE
```

#### 29. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L885-L887` → after: `L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/334.js#L823) · [Before (L885-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/334.js#L885-L887)

```diff
-       const Rk = DR(kk),
-         jk = bR(kk.heading);
-       return [Rk, jk, KR(Rk, jk)]
+       im = EE
```

#### 30. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L889-L891` → after: `L825-L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L825-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/334.js#L825-L851) · [Before (L889-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/334.js#L889-L891)

```diff
- 
-     function SR(kk, Rk) {
-       return [kk[0] + Rk[0], kk[1] + Rk[1], kk[2] + Rk[2]]
+     async function fm(EE, mE, XE, uE, OE, lE, UE) {
+       var DE;
+       const qE = zm(EE);
+       qE.then((mE => {
+         XE[mE.measurementId] = mE.appId, EE.options.measurementId && mE.measurementId !== EE.options.measurementId && Pm.warn(`The measurement ID in the local Firebase config (${EE.options.measurementId}) does not match the measurement ID fetched from the server (${mE.measurement … [truncated]
+       })).catch((EE => Pm.error(EE))), mE.push(qE);
+       const CE = async function() {
+         if (!(0, pE._)()) return Pm.warn(Jm.create("indexeddb-unavailable", {
+           errorInfo: "IndexedDB is not available in this environment."
+         }).message), !1;
+         try {
+           await (0, pE.lb)()
+         } catch (EE) {
+           return Pm.warn(Jm.create("indexeddb-unavailable", {
+             errorInfo: null === EE || void 0 === EE ? void 0 : EE.toString()
+           }).message), !1
+ ... (11 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L893-L895` → after: `L853-L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L853-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/334.js#L853-L859) · [Before (L893-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/334.js#L893-L895)

```diff
- 
-     function qR(kk, Rk) {
-       return [kk[0] * Rk, kk[1] * Rk, kk[2] * Rk]
+     class Km {
+       constructor(EE) {
+         this.app = EE
+       }
+       _delete() {
+         return delete gm[this.app.options.appId], Promise.resolve()
+       }
```

#### 32. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L898-L899` → after: `L868-L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L868-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/334.js#L868-L870) · [Before (L898-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/334.js#L898-L899)

```diff
-     function nR(kk, Rk) {
-       return kk[0] * Rk[0] + kk[1] * Rk[1] + kk[2] * Rk[2]
+     function Vm(EE) {
+       if (nm) throw Jm.create("already-initialized");
+       EE.dataLayerName && (wm = EE.dataLayerName), EE.gtagName && (Gm = EE.gtagName)
```

#### 33. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L902-L925` → after: `L873-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L873-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/334.js#L873-L914) · [Before (L902-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/334.js#L902-L925)

```diff
-     function KR(kk, Rk) {
-       return [kk[1] * Rk[2] - kk[2] * Rk[1], kk[2] * Rk[0] - kk[0] * Rk[2], kk[0] * Rk[1] - kk[1] * Rk[0]]
-     }
-   },
-   42283: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       D: () => ck,
-       F: () => Uk,
-       e: () => rk,
-       g: () => Yk,
-       j: () => Ck,
-       l: () => Ak,
-       o: () => Tk,
-       s: () => Gk,
-       v: () => Lk,
-       z: () => yk
- ... (8 more removed lines; see GitHub link above)
+     function Ym(EE, mE, XE) {
+       ! function() {
+         const EE = [];
+         if ((0, pE.Q)() && EE.push("This is a browser extension environment."), (0, pE.m)() || EE.push("Cookies are not available."), EE.length > 0) {
+           const mE = EE.map(((EE, mE) => `(${mE+1}) ${EE}`)).join(" "),
+             XE = Jm.create("invalid-analytics-context", {
+               errorInfo: mE
+             });
+           Pm.warn(XE.message)
+         }
+       }();
+       const uE = EE.options.appId;
+       if (!uE) throw Jm.create("no-app-id");
+       if (!EE.options.apiKey) {
+         if (!EE.options.measurementId) throw Jm.create("no-api-key");
+         Pm.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${EE.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
+ ... (26 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L928-L930` → after: `L917-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L917-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/334.js#L917-L921) · [Before (L928-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/334.js#L928-L930)

```diff
-     function ck(kk, Rk) {
-       const jk = Rk - kk;
-       return jk - Qk * Math.floor((jk + Math.PI) / Qk)
+     function km() {
+       let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, uE.K)();
+       EE = (0, pE.L)(EE);
+       const mE = (0, uE.w)(EE, em);
+       return mE.isInitialized() ? mE.getImmediate() : rm(EE)
```

#### 35. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L934-L936` → after: `L925-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L925-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/334.js#L925-L934) · [Before (L934-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/334.js#L934-L936)

```diff
-       if (!Number.isFinite(kk)) return kk;
-       const Rk = kk - Qk * Math.floor(kk / Qk);
-       return Rk < Qk ? Rk : 0
+       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const XE = (0, uE.w)(EE, em);
+       if (XE.isInitialized()) {
+         const EE = XE.getImmediate();
+         if ((0, pE.z)(mE, XE.getOptions())) return EE;
+         throw Jm.create("already-initialized")
+       }
+       return XE.initialize({
+         options: mE
+       })
```

#### 36. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L938-L940` → after: `L936-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L936-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/334.js#L936-L944) · [Before (L938-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/334.js#L938-L940)

```diff
- 
-     function Uk(kk, Rk) {
-       return kk + ck(kk, Rk)
+     async function Zm() {
+       if ((0, pE.Q)()) return !1;
+       if (!(0, pE.m)()) return !1;
+       if (!(0, pE._)()) return !1;
+       try {
+         return await (0, pE.lb)()
+       } catch (EE) {
+         return !1
+       }
```

#### 37. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L943-L944` → after: `L947-L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L947-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/334.js#L947-L966) · [Before (L943-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/334.js#L943-L944)

```diff
-     function Ak(kk) {
-       return Math.max(-rk, Math.min(rk, kk))
+     function dm(EE, mE, XE) {
+       EE = (0, pE.L)(EE), async function(EE, mE, XE, uE) {
+         if (uE && uE.global) return EE("set", {
+           screen_name: XE
+         }), Promise.resolve();
+         EE("config", await mE, {
+           update: !0,
+           screen_name: XE
+         })
+       }(Fm, gm[EE.app.options.appId], mE, XE).catch((EE => Pm.error(EE)))
+     }
+     async function am(EE) {
+       return EE = (0, pE.L)(EE), async function(EE, mE) {
+         const XE = await mE;
+         return new Promise(((mE, uE) => {
+           EE("get", XE, "client_id", (EE => {
+ ... (4 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L948-L949` → after: `L970-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L970-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/334.js#L970-L978) · [Before (L948-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/334.js#L948-L949)

```diff
-       const rk = Math.cos(Rk);
-       return jk[0] = rk * Math.sin(kk), jk[1] = -Math.sin(Rk), jk[2] = rk * Math.cos(kk), jk
+       EE = (0, pE.L)(EE), async function(EE, mE, XE, uE) {
+         if (uE && uE.global) return EE("set", {
+           user_id: XE
+         }), Promise.resolve();
+         EE("config", await mE, {
+           update: !0,
+           user_id: XE
+         })
+       }(Fm, gm[EE.app.options.appId], mE, XE).catch((EE => Pm.error(EE)))
```

#### 39. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L952-L954` → after: `L981-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L981-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/334.js#L981-L992) · [Before (L952-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/334.js#L952-L954)

```diff
-     function Ek(kk, Rk, jk, rk) {
-       const Yk = Math.sqrt(kk * kk + jk * jk);
-       return Yk < wk && Math.abs(Rk) < wk || (Yk >= wk && (rk.heading = Math.atan2(kk, jk)), rk.pitch = Ak(Math.atan2(-Rk, Yk) + 0)), rk
+     function EX(EE, mE, XE) {
+       EE = (0, pE.L)(EE), async function(EE, mE, XE, uE) {
+         if (uE && uE.global) {
+           const mE = {};
+           for (const EE of Object.keys(XE)) mE[`user_properties.${EE}`] = XE[EE];
+           return EE("set", mE), Promise.resolve()
+         }
+         EE("config", await mE, {
+           update: !0,
+           user_properties: XE
+         })
+       }(Fm, gm[EE.app.options.appId], mE, XE).catch((EE => Pm.error(EE)))
```

#### 40. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L958` → after: `L996-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L996-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/334.js#L996-L999) · [Before (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/334.js#L958)

```diff
-       return Ek(kk[0], kk[1], kk[2], Rk)
+       EE = (0, pE.L)(EE), async function(EE, mE) {
+         const XE = await EE;
+         window[`ga-disable-${XE}`] = !mE
+       }(gm[EE.app.options.appId], mE).catch((EE => Pm.error(EE)))
```

#### 41. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L961-L962` → after: `L1002-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1002-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/334.js#L1002-L1003) · [Before (L961-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/334.js#L961-L962)

```diff
-     function Lk(kk, Rk, jk) {
-       return Ek(Rk[0] - kk[0], Rk[1] - kk[1], Rk[2] - kk[2], jk)
+     function XX(EE) {
+       Fm ? Fm("set", EE) : Bm(EE)
```

#### 42. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L972-L973` → after: `L1006-L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1006-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/334.js#L1006-L1015) · [Before (L972-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/334.js#L972-L973)

```diff
-     function Qk() {
-       document.pointerLockElement && document.exitPointerLock()
+     function uX(EE, mE, XE, uE) {
+       EE = (0, pE.L)(EE), async function(EE, mE, XE, uE, OE) {
+         if (OE && OE.global) EE("event", XE, uE);
+         else {
+           const OE = await mE;
+           EE("event", XE, Object.assign(Object.assign({}, uE), {
+             send_to: OE
+           }))
+         }
+       }(Fm, gm[EE.app.options.appId], mE, XE, uE).catch((EE => Pm.error(EE)))
```

#### 43. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L976-L978` → after: `L1018-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1018-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/334.js#L1018-L1019) · [Before (L976-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/334.js#L976-L978)

```diff
-     function wk() {
-       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Qk;
-       (0, Yk.t)(rk.j.PointerLock, rk.m.Releasing, 0, 0, 0), kk()
+     function OX(EE) {
+       Fm ? Fm("consent", "update", EE) : Rm(EE)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/335.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/335.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6)

#### 1. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4-L62` → after: `L5-L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/335.js#L5-L4026) · [Before (L4-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/335.js#L4-L62)

```diff
-   42618: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       default: () => Dk
-     });
-     jk(42611);
-     var rk = jk(76),
-       Yk = jk(2075),
-       Qk = jk(1528),
-       wk = jk(1828),
-       Tk = jk(1525),
-       ck = jk(7341),
-       yk = jk(2034),
-       Uk = jk(1606);
-     let Ak;
- 
-     function Ck() {
- ... (43 more removed lines; see GitHub link above)
+     43506: (EE, mE, XE) => {
+         XE.r(mE), XE.d(mE, {
+           ActionCodeOperation: () => cE,
+           ActionCodeURL: () => am,
+           AuthCredential: () => xm,
+           AuthErrorCodes: () => PE,
+           EmailAuthCredential: () => Ym,
+           EmailAuthProvider: () => EX,
+           FacebookAuthProvider: () => OX,
+           FactorId: () => DE,
+           GithubAuthProvider: () => lX,
+           GoogleAuthProvider: () => pX,
+           OAuthCredential: () => rm,
+           OAuthProvider: () => uX,
+           OperationType: () => IE,
+           PhoneAuthCredential: () => dm,
+ ... (4006 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/336.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/336.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028)

#### 1. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L4-L6` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/336.js#L4-L9) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/336.js#L4-L6)

```diff
-   42748: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => yk
+   43511: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       VenatusHashedEmailId: () => IE,
+       hashEmailForVenatus: () => CE,
+       normaliseEmailForVenatus: () => qE,
+       startVenatusHashedEmailId: () => cE
```

#### 2. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L8-L9` → after: `L11-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L11-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/336.js#L11-L16) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/336.js#L8-L9)

```diff
-     var rk = jk(7327);
-     const Yk = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];
+     var uE = XE(1109),
+       OE = XE(1225),
+       pE = XE(1806),
+       lE = XE(6256),
+       UE = XE(33),
+       DE = XE(1448);
```

#### 3. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L12-L18` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/336.js#L19-L21) · [Before (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/336.js#L12-L18)

```diff
-       return new Promise(((Rk, jk) => {
-         kk.onsuccess = () => {
-           Rk(kk.result)
-         }, kk.onerror = () => {
-           jk(kk.error)
-         }
-       }))
+       const mE = EE.trim().toLowerCase(),
+         XE = mE.lastIndexOf("@");
+       return "gmail.com" !== mE.slice(XE + 1) ? mE : `${mE.slice(0,XE).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
```

#### 4. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L20-L39` → after: `L23-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/336.js#L23-L25) · [Before (L20-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/336.js#L20-L39)

```diff
- 
-     function wk(kk) {
-       return new Promise(((Rk, jk) => {
-         kk.oncomplete = () => {
-           Rk()
-         }, kk.onerror = () => {
-           jk(kk.error)
-         }, kk.onabort = () => {
-           var Rk;
-           jk(null !== (Rk = kk.error) && void 0 !== Rk ? Rk : new Error("IndexedDB transaction aborted"))
-         }
-       }))
-     }
- 
-     function Tk(kk) {
-       return IDBKeyRange.bound([kk], [kk, []])
- ... (4 more removed lines; see GitHub link above)
+     async function CE(EE) {
+       const mE = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(qE(EE)));
+       return (0, lE.f)(new Uint8Array(mE))
```

#### 5. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L42-L43` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/336.js#L28-L29) · [Before (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/336.js#L42-L43)

```diff
-       constructor() {
-         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
+       constructor(EE, mE, XE) {
+         this.firebaseSdk = EE, this.setHashedEmail = mE, this.clearHashedEmail = XE, this.sentHash = null, this.latestUpdate = 0
```

#### 6. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L45-L46` → after: `L31-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L31-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/336.js#L31-L35) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/336.js#L45-L46)

```diff
-       get working() {
-         return !this.failed
+       async onLogin(EE) {
+         const mE = ++this.latestUpdate,
+           XE = (0, uE.i)(OE.o, EE) ? await this.emailOf(EE) : null,
+           pE = null === XE ? null : await CE(XE);
+         mE === this.latestUpdate && pE !== this.sentHash && (this.sentHash = pE, null === pE ? this.clearHashedEmail() : this.setHashedEmail(pE))
```

#### 7. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L48-L321` → after: `L37-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L37-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/336.js#L37-L40) · [Before (L48-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/336.js#L48-L321)

```diff
-       static get supported() {
-         try {
-           return "undefined" !== typeof indexedDB
-         } catch {
-           return !1
-         }
-       }
-       putRecording(kk) {
-         this.write(["recordings"], (Rk => {
-           Rk.objectStore("recordings").put(kk)
-         }))
-       }
-       putVideoSequence(kk, Rk, jk) {
-         this.write(["recordings", "videoSequences"], (rk => {
-           rk.objectStore("recordings").put(kk), rk.objectStore("videoSequences").put({
-             recordingId: kk.recordingId,
- ... (258 more removed lines; see GitHub link above)
+       async emailOf(EE) {
+         var mE, XE;
+         const uE = null !== (mE = await (null === (XE = await this.firebaseSdk()) || void 0 === XE ? void 0 : XE.getCurrentUserEmail(EE))) && void 0 !== mE ? mE : null;
+         return null === uE && console.warn(`AD: The ${EE} login has no email to hash for Venatus`), uE
```

#### 8. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L325-L326` → after: `L44-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L44-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/336.js#L44-L60) · [Before (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/336.js#L325-L326)

```diff
-     function Tk(kk) {
-       return void 0 === (null === kk || void 0 === kk ? void 0 : kk.relay) ? null : new wk(kk.token, kk.relay)
+     function cE() {
+       const EE = new IE((() => pE.bloxdSdkManager.firebase()), (EE => {
+           window.__VM.push(((mE, XE) => {
+             XE.Instances.userIdentityManager.setUserHashedUserEmail(EE), console.log("AD: Gave Venatus the hashed email ID", EE)
+           }))
+         }), (() => {
+           window.__VM.push(((EE, mE) => {
+             mE.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
+           }))
+         })),
+         mE = mE => {
+           EE.onLogin(mE.type).catch((EE => {
+             console.error("AD: Failed to give Venatus the hashed email ID:", EE)
+           }))
+         },
+         XE = DE.userContextManager.peekCurrentUserContext();
+ ... (1 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/337.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/337.js` (58 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557)

#### 1. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L4)

```diff
-   44058: (kk, Rk, jk) => {
+   43524: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L6-L8` → after: `L6-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L6-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L6-L33) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L6-L8)

```diff
-       C: () => xk,
-       E: () => kR,
-       I: () => ik,
+       $d: () => Zm,
+       $f: () => lu,
+       Ae: () => MX,
+       Af: () => sX,
+       Ag: () => rX,
+       B: () => km,
+       Bc: () => Vm,
+       Bd: () => bE,
+       Be: () => ZX,
+       Bg: () => JX,
+       Cb: () => Lm,
+       Cg: () => YX,
+       D: () => cE,
+       Df: () => SX,
+       Eb: () => Um,
+       F: () => Om,
+ ... (12 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L10-L12` → after: `L35-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L35-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L35-L57) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L10-L12)

```diff
-       L: () => vk,
-       O: () => Nk,
-       R: () => Hk,
+       Kb: () => om,
+       Kc: () => rm,
+       Kg: () => eX,
+       Lc: () => um,
+       Ld: () => gE,
+       M: () => SE,
+       Md: () => KE,
+       N: () => Gm,
+       Nb: () => ZE,
+       Nd: () => Mm,
+       Ne: () => gX,
+       Nf: () => Du,
+       Oc: () => Im,
+       Q: () => LE,
+       Qc: () => zE,
+       Qd: () => DE,
+ ... (7 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L14` → after: `L59-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L59-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L59-L70) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L14)

```diff
-       Y: () => hk,
+       Uf: () => pu,
+       Vc: () => Dm,
+       Vd: () => Am,
+       Ve: () => BX,
+       W: () => Cu,
+       Wb: () => aE,
+       Xc: () => Xm,
+       Xd: () => Ym,
+       Xf: () => Xu,
+       Yd: () => FE,
+       Ye: () => FX,
+       Yf: () => Ou,
```

#### 5. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L16-L17` → after: `L72-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L72-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L72-L80) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L16-L17)

```diff
-       b: () => ek,
-       c: () => sk,
+       Zc: () => jE,
+       _b: () => dE,
+       _d: () => cm,
+       _e: () => RX,
+       ab: () => rE,
+       bd: () => TE,
+       be: () => Fm,
+       cc: () => mm,
+       cf: () => vX,
```

#### 6. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L22-L25` → after: `L118-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L118-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L118-L145) · [Before (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L22-L25)

```diff
-       r: () => pk,
-       v: () => Vk,
-       x: () => tk,
-       z: () => Jk
+       oc: () => oE,
+       od: () => eE,
+       pb: () => pX,
+       qe: () => Uu,
+       qg: () => VX,
+       rc: () => JE,
+       rf: () => jX,
+       s: () => wm,
+       sb: () => NE,
+       sd: () => ME,
+       se: () => Eu,
+       sg: () => AX,
+       td: () => lX,
+       tg: () => WX,
+       uf: () => iX,
+       vc: () => Cm,
+ ... (12 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L27-L72` → after: `L147-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L147-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L147-L861) · [Before (L27-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L27-L72)

```diff
-     var rk = jk(1888),
-       Yk = jk(29),
-       Qk = jk(1650),
-       wk = jk(4281),
-       Tk = jk(7683),
-       ck = jk(7786),
-       yk = jk(6451);
-     let Uk, Ak = !1,
-       Ck = !1,
-       Ek = !1,
-       Gk = !1;
-     const Lk = 1300,
-       Dk = 3e3;
-     let bk = 0,
-       Bk = !1,
-       Ik = !1,
- ... (30 more removed lines; see GitHub link above)
+     const uE = -2147483648,
+       OE = 12,
+       pE = 12,
+       lE = 4095,
+       UE = {
+         Lifeform: 1,
+         Throwable: 2,
+         Mesh: 3,
+         Audio: 4,
+         Item: 5
+       },
+       DE = {
+         Alive: 1,
+         Crouching: 2,
+         OnGround: 4,
+         InFluid: 8,
+ ... (699 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L77-L102` → after: `L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L923) · [Before (L77-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L77-L102)

```diff
-       return ak.add(kk), () => {
-         ak.delete(kk)
-       }
-     }
- 
-     function Xk() {
-       (0, Tk.e)(wk.w.Menu, (0, Qk.A)() ? 0 : wk.w.Menu)
-     }
- 
-     function xk() {
-       Ik = !1, dk = 0, Xk(), hk()
-     }
- 
-     function Jk(kk) {
-       return Kk.add(kk), () => {
-         Kk.delete(kk)
- ... (10 more removed lines; see GitHub link above)
+       return IX.buffer !== EE.buffer && (IX = new Uint8Array(EE.buffer)), IX
```

#### 9. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L105-L106` → after: `L926-L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L926-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L926-L929) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L105-L106)

```diff
-     function fk() {
-       return qk
+     function LX(EE, mE, XE) {
+       const uE = EE.zI(66, mE, 4);
+       if (uE < 0) return !1;
+       return EE.view.setUint8(uE + 0, XE), !0
```

#### 10. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L109-L110` → after: `L932-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L932-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L932-L935) · [Before (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L109-L110)

```diff
-     function ik(kk) {
-       kk !== Bk && (Bk = kk, kk || hk())
+     function MX(EE, mE, XE) {
+       const uE = EE.zI(67, mE, 4);
+       if (uE < 0) return !1;
+       return EE.view.setUint32(uE + 0, XE, !0), !0
```

#### 11. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L113-L114` → after: `L938-L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L938-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L938-L941) · [Before (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L113-L114)

```diff
-     function Vk() {
-       Ck = !1, Gk || !0 !== (0, yk.f)() || (Gk = !0, clearTimeout(Uk), Uk = setTimeout(uk, Lk))
+     function eX(EE, mE, XE) {
+       const uE = EE.zI(68, mE, 4);
+       if (uE < 0) return !1;
+       return EE.view.setUint8(uE + 0, XE), !0
```

#### 12. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L117-L118` → after: `L944-L948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L944-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L944-L948) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L117-L118)

```diff
-     function sk() {
-       return (!Ck || performance.now() - bk > Dk) && (Ck = (0, ck.L)().lockPointer(), bk = performance.now()), Ck
+     function AX(EE, mE, XE, uE) {
+       const OE = EE.zI(69, mE, 4 + uE.length);
+       if (OE < 0) return !1;
+       const pE = EE.view;
+       return pE.setUint8(OE + 0, XE), cX(pE).set(uE, pE.byteOffset + OE + 4), !0
```

#### 13. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L121-L122` → after: `L951-L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L951-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L951-L955) · [Before (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L121-L122)

```diff
-     function uk() {
-       Pk() && mk() && sk()
+     function PX(EE, mE, XE, uE, OE) {
+       const pE = EE.zI(128, mE, 4 + OE.length);
+       if (pE < 0) return !1;
+       const lE = EE.view;
+       return lE.setUint8(pE + 0, XE), lE.setUint16(pE + 2, uE, !0), cX(lE).set(OE, lE.byteOffset + pE + 4), !0
```

#### 14. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L125-L126` → after: `L958-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L958-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L958-L961) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L125-L126)

```diff
-     function Pk() {
-       return Hk() && !Ak && !Bk && !qk && !(0, rk.l)()
+     function oX(EE, mE, XE) {
+       const uE = EE.zI(131, mE, 4);
+       if (uE < 0) return !1;
+       return EE.view.setInt32(uE + 0, XE, !0), !0
```

#### 15. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L129-L130` → after: `L964-L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L964-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L964-L967) · [Before (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L129-L130)

```diff
-     function mk() {
-       return Ek && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, yk.d)()
+     function JX(EE, mE, XE) {
+       const uE = EE.zI(132, mE, 4);
+       if (uE < 0) return !1;
+       return EE.view.setUint32(uE + 0, XE, !0), !0
```

#### 16. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L133-L134` → after: `L970-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L970-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L970-L973) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L133-L134)

```diff
-     function hk() {
-       Hk() ? Pk() && !Ik && mk() && sk() : Ak && !Sk && Mk()
+     function TX(EE, mE, XE) {
+       const uE = EE.zI(133, mE, 4);
+       if (uE < 0) return !1;
+       return EE.view.setUint32(uE + 0, XE, !0), !0
```

#### 17. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L137-L138` → after: `L976-L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L976-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L976-L979) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L137-L138)

```diff
-     function gk() {
-       Ik ? (0, yk.e)() ? Ok() : dk = lk : hk()
+     function yX(EE, mE, XE) {
+       const uE = EE.zI(144, mE, 4);
+       if (uE < 0) return !1;
+       return EE.view.setUint8(uE + 0, XE), !0
```

#### 18. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L141-L142` → after: `L982-L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L982-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L982-L986) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L141-L142)

```diff
-     function ek() {
-       dk > 0 && 0 === --dk && Ok()
+     function bX(EE, mE, XE, uE, OE) {
+       const pE = EE.zI(145, mE, 12);
+       if (pE < 0) return !1;
+       const lE = EE.view;
+       return lE.setInt32(pE + 0, XE, !0), lE.setInt32(pE + 4, uE, !0), lE.setInt32(pE + 8, OE, !0), !0
```

#### 19. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L145-L146` → after: `L989-L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L989-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L989-L993) · [Before (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L145-L146)

```diff
-     function Wk() {
-       dk = 0
+     function HX(EE, mE, XE, uE) {
+       const OE = EE.zI(256, mE, 4 + uE.length);
+       if (OE < 0) return !1;
+       const pE = EE.view;
+       return pE.setUint16(OE + 0, XE, !0), cX(pE).set(uE, pE.byteOffset + OE + 4), !0
```

#### 20. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L149-L150` → after: `L996-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L996-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L996-L999) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L149-L150)

```diff
-     function Ok() {
-       Pk() && !0 === (0, yk.f)() && sk()
+     function hX(EE, mE, XE) {
+       const uE = EE.zI(258, mE, 4);
+       if (uE < 0) return !1;
+       return EE.view.setUint8(uE + 0, XE), !0
```

#### 21. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L153-L154` → after: `L1002-L1009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1002-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L1002-L1009) · [Before (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L153-L154)

```diff
-     function Mk() {
-       Sk = !0, (0, ck.L)().unlockPointer()
+     function jX(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
+       const qE = EE.zI(320, mE, 48 + DE.length);
+       if (qE < 0) return !1;
+       const CE = EE.view;
+       CE.setUint32(qE + 0, XE, !0), CE.setUint16(qE + 4, uE, !0), CE.setUint16(qE + 6, OE, !0), CE.setUint32(qE + 8, pE, !0);
+       for (let IE = 0; IE < 3; IE++) CE.setFloat64(qE + 12 + 8 * IE, lE[IE], !0);
+       for (let IE = 0; IE < 3; IE++) CE.setFloat32(qE + 36 + 4 * IE, UE[IE], !0);
+       return cX(CE).set(DE, CE.byteOffset + qE + 48), !0
```

#### 22. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L157-L160` → after: `L1012-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1012-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L1012-L1019) · [Before (L157-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L157-L160)

```diff
-     function kR() {
-       Ck = !1, Ek = !1, Gk = !1, clearTimeout(Uk), Bk = !1, qk = !1, Ik = !1, dk = 0, Sk = !1;
-       const kk = Ak;
-       Ak = !1, kk && RR(performance.now())
+     function zX(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
+       const qE = EE.zI(321, mE, 48 + DE.length);
+       if (qE < 0) return !1;
+       const CE = EE.view;
+       CE.setUint32(qE + 0, XE, !0), CE.setInt32(qE + 4, uE, !0), CE.setUint16(qE + 8, OE, !0), CE.setUint16(qE + 10, pE, !0);
+       for (let IE = 0; IE < 3; IE++) CE.setFloat64(qE + 12 + 8 * IE, lE[IE], !0);
+       for (let IE = 0; IE < 3; IE++) CE.setFloat32(qE + 36 + 4 * IE, UE[IE], !0);
+       return cX(CE).set(DE, CE.byteOffset + qE + 48), !0
```

#### 23. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L163-L165` → after: `L1022-L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1022-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L1022-L1029) · [Before (L163-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L163-L165)

```diff
-     function RR(kk) {
-       for (const Rk of [...Kk]) Rk(Ak, kk);
-       Yk.l.EA("pointerLockUpdate", Ak)
+     function QX(EE, mE, XE, uE, OE, pE, lE) {
+       const UE = EE.zI(322, mE, 44 + lE.length);
+       if (UE < 0) return !1;
+       const DE = EE.view;
+       DE.setUint32(UE + 0, XE, !0), DE.setUint32(UE + 4, uE, !0);
+       for (let qE = 0; qE < 3; qE++) DE.setFloat64(UE + 8 + 8 * qE, OE[qE], !0);
+       for (let qE = 0; qE < 3; qE++) DE.setFloat32(UE + 32 + 4 * qE, pE[qE], !0);
+       return cX(DE).set(lE, DE.byteOffset + UE + 44), !0
```

#### 24. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L190-L191` → after: `L1032-L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1032-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L1032-L1035) · [Before (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L190-L191)

```diff
-     function yk(kk) {
-       Qk = kk
+     function SX(EE, mE, XE) {
+       const uE = EE.zI(323, mE, 4);
+       if (uE < 0) return !1;
+       return EE.view.setUint32(uE + 0, XE, !0), !0
```

#### 25. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L194-L195` → after: `L1038-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1038-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L1038-L1044) · [Before (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L194-L195)

```diff
-     function Uk() {
-       return Qk
+     function iX(EE, mE, XE, uE, OE, pE) {
+       const lE = EE.zI(324, mE, 32 + pE.length);
+       if (lE < 0) return !1;
+       const UE = EE.view;
+       UE.setUint32(lE + 0, XE, !0), UE.setUint32(lE + 4, uE, !0);
+       for (let DE = 0; DE < 3; DE++) UE.setFloat64(lE + 8 + 8 * DE, OE[DE], !0);
+       return cX(UE).set(pE, UE.byteOffset + lE + 32), !0
```

#### 26. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L198-L199` → after: `L1047-L1048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1047-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L1047-L1048) · [Before (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L198-L199)

```diff
-     function Ak(kk) {
-       wk = kk, ck = null === kk ? Yk : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yk
+     function sX(EE, mE) {
+       return !(EE.zI(325, mE, 0) < 0)
```

#### 27. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L202-L203` → after: `L1051-L1055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1051-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L1051-L1055) · [Before (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L202-L203)

```diff
-     function Ck() {
-       return wk
+     function RX(EE, mE, XE, uE, OE, pE) {
+       const lE = EE.zI(384, mE, 16);
+       if (lE < 0) return !1;
+       const UE = EE.view;
+       return UE.setUint32(lE + 0, XE, !0), UE.setUint32(lE + 4, uE, !0), UE.setFloat32(lE + 8, OE, !0), UE.setFloat32(lE + 12, pE, !0), !0
```

#### 28. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L206-L207` → after: `L1058-L1064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1058-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L1058-L1064) · [Before (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L206-L207)

```diff
-     function Ek(kk) {
-       Tk = kk
+     function BX(EE, mE, XE, uE, OE, pE, lE) {
+       const UE = EE.zI(385, mE, 36 + lE.length);
+       if (UE < 0) return !1;
+       const DE = EE.view;
+       DE.setUint32(UE + 0, XE, !0), DE.setUint32(UE + 4, uE, !0);
+       for (let qE = 0; qE < 3; qE++) DE.setFloat64(UE + 8 + 8 * qE, OE[qE], !0);
+       return DE.setUint32(UE + 32, pE, !0), cX(DE).set(lE, DE.byteOffset + UE + 36), !0
```

#### 29. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L210-L211` → after: `L1067-L1074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1067-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L1067-L1074) · [Before (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L210-L211)

```diff
-     function Gk() {
-       return Tk
+     function fX(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
+       const qE = EE.zI(386, mE, 56 + DE.length);
+       if (qE < 0) return !1;
+       const CE = EE.view;
+       CE.setUint32(qE + 0, XE, !0), CE.setUint8(qE + 4, uE);
+       for (let IE = 0; IE < 4; IE++) CE.setFloat32(qE + 8 + 4 * IE, OE[IE], !0);
+       for (let IE = 0; IE < 3; IE++) CE.setFloat64(qE + 24 + 8 * IE, pE[IE], !0);
+       return CE.setUint32(qE + 48, lE, !0), CE.setUint32(qE + 52, UE, !0), cX(CE).set(DE, CE.byteOffset + qE + 56), !0
```

#### 30. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L214-L216` → after: `L1077-L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1077-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L1077-L1086) · [Before (L214-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L214-L216)

```diff
-     function Lk() {
-       var kk, Rk;
-       return !0 === (null === (kk = wk) || void 0 === kk || null === (Rk = kk.currentViewer) || void 0 === Rk ? void 0 : Rk.inPlayback)
+     function KX(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
+       const qE = EE.zI(387, mE, 56);
+       if (qE < 0) return !1;
+       const CE = EE.view;
+       CE.setUint32(qE + 0, XE, !0), CE.setUint16(qE + 4, uE, !0), CE.setUint8(qE + 6, OE);
+       for (let IE = 0; IE < 3; IE++) CE.setFloat64(qE + 8 + 8 * IE, pE[IE], !0);
+       for (let IE = 0; IE < 2; IE++) CE.setFloat32(qE + 32 + 4 * IE, lE[IE], !0);
+       CE.setFloat32(qE + 40, UE, !0);
+       for (let IE = 0; IE < 3; IE++) CE.setFloat32(qE + 44 + 4 * IE, DE[IE], !0);
+       return !0
```

#### 31. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L220-L303` → after: `L1090-L1092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1090-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L1090-L1092) · [Before (L220-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L220-L303)

```diff
-       let Yk = "off";
-       return !0 === (null === kk || void 0 === kk ? void 0 : kk.recording) ? Yk = "rec" : Rk ? Yk = "busy" : !0 === (null === kk || void 0 === kk ? void 0 : kk.clipping) && (Yk = "clip"), "off" === Yk && 0 === jk ? null : {
-         recState: Yk,
-         recorderMiB: Math.round(jk / rk.d)
-       }
-     }
- 
-     function bk() {
-       var kk, Rk;
-       return Dk(null !== (kk = null === (Rk = wk) || void 0 === Rk ? void 0 : Rk.recorder.current) && void 0 !== kk ? kk : null, ck.busy(), ck.memoryBytes())
-     }
-   },
-   43867: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       C: () => dk,
-       E: () => lk,
- ... (68 more removed lines; see GitHub link above)
+       const uE = EE.zI(388, mE, 4);
+       if (uE < 0) return !1;
+       return EE.view.setUint32(uE + 0, XE, !0), !0
```

#### 32. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L308-L309` → after: `L1095-L1099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1095-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L1095-L1099) · [Before (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L308-L309)

```diff
-     function yk(kk) {
-       return kk
+     function WX(EE, mE, XE, uE) {
+       const OE = EE.zI(389, mE, 8);
+       if (OE < 0) return !1;
+       const pE = EE.view;
+       return pE.setInt32(OE + 0, XE, !0), pE.setFloat32(OE + 4, uE, !0), !0
```

#### 33. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L313-L314` → after: `L1102-L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1102-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L1102-L1106) · [Before (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L313-L314)

```diff
-     function Ak(kk) {
-       return null === kk || "object" !== typeof kk ? kk : [wk(kk.policy), wk(kk.jw)]
+     function xX(EE, mE, XE, uE) {
+       const OE = EE.zI(390, mE, 8);
+       if (OE < 0) return !1;
+       const pE = EE.view;
+       return pE.setInt32(OE + 0, XE, !0), pE.setFloat32(OE + 4, uE, !0), !0
```

#### 34. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L317-L318` → after: `L1109-L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1109-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L1109-L1113) · [Before (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L317-L318)

```diff
-     function Ck(kk) {
-       return null === kk || "object" !== typeof kk ? kk : [Qk(kk.BR, yk), Qk(kk.Cw, yk)]
+     function NX(EE, mE, XE, uE, OE, pE) {
+       const lE = EE.zI(391, mE, 12);
+       if (lE < 0) return !1;
+       const UE = EE.view;
+       return UE.setFloat32(lE + 0, XE, !0), UE.setFloat32(lE + 4, uE, !0), UE.setUint8(lE + 8, OE), UE.setUint8(lE + 9, pE), !0
```

#### 35. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L321-L323` → after: `L1116-L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1116-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L1116-L1119) · [Before (L321-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L321-L323)

```diff
-     function Ek(kk) {
-       return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [wk(Rk.TT), wk(Rk.cT)];
-       var Rk
+     function FX(EE, mE, XE) {
+       const uE = EE.zI(392, mE, 4);
+       if (uE < 0) return !1;
+       return EE.view.setUint32(uE + 0, XE, !0), !0
```

#### 36. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L326-L328` → after: `L1122-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1122-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L1122-L1126) · [Before (L326-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L326-L328)

```diff
-     function Gk(kk) {
-       return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [Rk.id, Rk.accepted];
-       var Rk
+     function wX(EE, mE, XE, uE, OE) {
+       const pE = EE.zI(393, mE, 12);
+       if (pE < 0) return !1;
+       const lE = EE.view;
+       return lE.setUint32(pE + 0, XE, !0), lE.setUint16(pE + 4, uE, !0), lE.setFloat32(pE + 8, OE, !0), !0
```

#### 37. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L331-L333` → after: `L1129-L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1129-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L1129-L1137) · [Before (L331-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L331-L333)

```diff
-     function Lk(kk) {
-       return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [Rk.HY, wk(Rk.ZY), Rk.oY, wk(Rk.xY), Rk.fY, Rk.iY, Rk.dT, wk(Rk.lT), wk(Rk.ST)];
-       var Rk
+     function GX(EE, mE, XE, uE, OE, pE, lE, UE, DE, qE, CE, IE, cE) {
+       const LE = EE.zI(394, mE, 60 + cE.length);
+       if (LE < 0) return !1;
+       const ME = EE.view;
+       ME.setUint32(LE + 0, XE, !0), ME.setUint16(LE + 4, uE, !0), ME.setUint8(LE + 6, OE), ME.setUint8(LE + 7, pE);
+       for (let eE = 0; eE < 3; eE++) ME.setFloat64(LE + 8 + 8 * eE, lE[eE], !0);
+       ME.setFloat32(LE + 32, UE, !0), ME.setInt32(LE + 36, DE, !0);
+       for (let eE = 0; eE < 3; eE++) ME.setFloat32(LE + 40 + 4 * eE, qE[eE], !0);
+       return ME.setFloat32(LE + 52, CE, !0), ME.setFloat32(LE + 56, IE, !0), cX(ME).set(cE, ME.byteOffset + LE + 60), !0
```

#### 38. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L336-L338` → after: `L1140-L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1140-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L1140-L1143) · [Before (L336-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L336-L338)

```diff
-     function Dk(kk) {
-       return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [Qk(Rk.QT, yk), Rk.wT];
-       var Rk
+     function vX(EE, mE, XE) {
+       const uE = EE.zI(398, mE, 4);
+       if (uE < 0) return !1;
+       return EE.view.setUint32(uE + 0, XE, !0), !0
```

#### 39. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L341-L343` → after: `L1146-L1150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1146-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L1146-L1150) · [Before (L341-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L341-L343)

```diff
-     function bk(kk) {
-       return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [Qk(Rk.rA, (kk => wk(kk))), wk(Rk.YA), Rk.QA];
-       var Rk
+     function nX(EE, mE, XE, uE, OE) {
+       const pE = EE.zI(399, mE, 12);
+       if (pE < 0) return !1;
+       const lE = EE.view;
+       return lE.setUint32(pE + 0, XE, !0), lE.setUint32(pE + 4, uE, !0), lE.setFloat32(pE + 8, OE, !0), !0
```

#### 40. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L346-L348` → after: `L1153-L1158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1153-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L1153-L1158) · [Before (L346-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L346-L348)

```diff
-     function Bk(kk) {
-       return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [Qk(Rk.vT, yk), wk(Rk.fT), wk(Rk.iT), Rk.VT];
-       var Rk
+     function VX(EE, mE, XE) {
+       const uE = EE.zI(400, mE, 128);
+       if (uE < 0) return !1;
+       const OE = EE.view;
+       for (let pE = 0; pE < 32; pE++) OE.setFloat32(uE + 0 + 4 * pE, XE[pE], !0);
+       return !0
```

#### 41. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L351-L353` → after: `L1161-L1164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1161-L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L1161-L1164) · [Before (L351-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L351-L353)

```diff
-     function Ik(kk) {
-       return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [wk(Rk.lj), wk(Rk.Sj)];
-       var Rk
+     function YX(EE, mE, XE) {
+       const uE = EE.zI(448, mE, 4);
+       if (uE < 0) return !1;
+       return EE.view.setFloat32(uE + 0, XE, !0), !0
```

#### 42. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L356-L358` → after: `L1167-L1172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1167-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L1167-L1172) · [Before (L356-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L356-L358)

```diff
-     function dk(kk) {
-       return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [wk(Rk.UA)];
-       var Rk
+     function kX(EE, mE, XE, uE) {
+       const OE = EE.zI(450, mE, 12);
+       if (OE < 0) return !1;
+       const pE = EE.view;
+       for (let lE = 0; lE < 2; lE++) pE.setFloat32(OE + 0 + 4 * lE, XE[lE], !0);
+       return pE.setUint8(OE + 8, uE), !0
```

#### 43. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L361-L362` → after: `L1175-L1179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1175-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L1175-L1179) · [Before (L361-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L361-L362)

```diff
-     function lk(kk) {
-       return wk(kk)
+     function rX(EE, mE, XE, uE) {
+       const OE = EE.zI(452, mE, 8);
+       if (OE < 0) return !1;
+       const pE = EE.view;
+       return pE.setFloat32(OE + 0, XE, !0), pE.setUint8(OE + 4, uE), !0
```

#### 44. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L365-L367` → after: `L1182-L1186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1182-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L1182-L1186) · [Before (L365-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L365-L367)

```diff
-     function Sk(kk) {
-       return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [wk(Rk.Yw), wk(Rk.Qw), wk(Rk.policy), wk(Rk.jw), Qk(Rk.ww, (kk => wk(kk)))];
-       var Rk
+     function ZX(EE, mE, XE, uE, OE) {
+       const pE = EE.zI(454, mE, 4);
+       if (pE < 0) return !1;
+       const lE = EE.view;
+       return lE.setUint8(pE + 0, XE), lE.setUint8(pE + 1, uE), lE.setUint8(pE + 2, OE), !0
```

#### 45. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L370-L371` → after: `L1189-L1194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1189-L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L1189-L1194) · [Before (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L370-L371)

```diff
-     function qk(kk) {
-       return Ak(kk)
+     function dX(EE, mE, XE, uE) {
+       const OE = EE.zI(455, mE, 40);
+       if (OE < 0) return !1;
+       const pE = EE.view;
+       for (let lE = 0; lE < 9; lE++) pE.setInt32(OE + 0 + 4 * lE, XE[lE], !0);
+       return pE.setUint32(OE + 36, uE, !0), !0
```

#### 46. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L374-L375` → after: `L1197-L1201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1197-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L1197-L1201) · [Before (L374-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L374-L375)

```diff
-     function nk(kk) {
-       return Ak(kk)
+     function aX(EE, mE, XE, uE) {
+       const OE = EE.zI(456, mE, 8);
+       if (OE < 0) return !1;
+       const pE = EE.view;
+       return pE.setFloat32(OE + 0, XE, !0), pE.setUint8(OE + 4, uE), !0
```

#### 47. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L378-L380` → after: `L1204-L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1204-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L1204-L1210) · [Before (L378-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L378-L380)

```diff
-     function Kk(kk) {
-       return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [wk(Rk.dU)];
-       var Rk
+     function tX(EE, mE, XE, uE, OE) {
+       const pE = EE.zI(457, mE, 16);
+       if (pE < 0) return !1;
+       const lE = EE.view;
+       for (let UE = 0; UE < 3; UE++) lE.setInt32(pE + 0 + 4 * UE, XE[UE], !0);
+       for (let UE = 0; UE < 3; UE++) lE.setInt8(pE + 12 + 1 * UE, uE[UE]);
+       return lE.setUint8(pE + 15, OE), !0
```

#### 48. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L383-L384` → after: `L1213-L1218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1213-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L1213-L1218) · [Before (L383-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L383-L384)

```diff
-     function ak(kk) {
-       return kk
+     function Eu(EE, mE, XE, uE) {
+       const OE = EE.zI(458, mE, 16);
+       if (OE < 0) return !1;
+       const pE = EE.view;
+       for (let lE = 0; lE < 3; lE++) pE.setFloat32(OE + 0 + 4 * lE, XE[lE], !0);
+       return pE.setFloat32(OE + 12, uE, !0), !0
```

#### 49. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L387-L389` → after: `L1221-L1225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1221-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L1221-L1225) · [Before (L387-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L387-L389)

```diff
-     function pk(kk) {
-       return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [wk(Rk.AA), wk(Rk.CA)];
-       var Rk
+     function mu(EE, mE, XE, uE, OE) {
+       const pE = EE.zI(459, mE, 12);
+       if (pE < 0) return !1;
+       const lE = EE.view;
+       return lE.setInt32(pE + 0, XE, !0), lE.setUint32(pE + 4, uE, !0), lE.setUint8(pE + 8, OE), !0
```

#### 50. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L392-L393` → after: `L1228-L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1228-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L1228-L1232) · [Before (L392-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L392-L393)

```diff
-     function zk(kk) {
-       return wk(kk)
+     function Xu(EE, mE, XE, uE) {
+       const OE = EE.zI(530, mE, 4 + uE.length);
+       if (OE < 0) return !1;
+       const pE = EE.view;
+       return pE.setUint8(OE + 0, XE), cX(pE).set(uE, pE.byteOffset + OE + 4), !0
```

#### 51. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L396-L397` → after: `L1235-L1239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1235-L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L1235-L1239) · [Before (L396-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L396-L397)

```diff
-     function Fk(kk) {
-       return Ck(kk)
+     function uu(EE, mE, XE, uE, OE, pE) {
+       const lE = EE.zI(531, mE, 12 + pE.length);
+       if (lE < 0) return !1;
+       const UE = EE.view;
+       return UE.setFloat32(lE + 0, XE, !0), UE.setFloat32(lE + 4, uE, !0), UE.setUint32(lE + 8, OE, !0), cX(UE).set(pE, UE.byteOffset + lE + 12), !0
```

#### 52. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L400-L401` → after: `L1242-L1246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1242-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L1242-L1246) · [Before (L400-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L400-L401)

```diff
-     function Hk(kk) {
-       return Ck(kk)
+     function Ou(EE, mE, XE, uE, OE, pE) {
+       const lE = EE.zI(532, mE, 12 + pE.length);
+       if (lE < 0) return !1;
+       const UE = EE.view;
+       return UE.setInt32(lE + 0, XE, !0), UE.setInt32(lE + 4, uE, !0), UE.setUint32(lE + 8, OE, !0), cX(UE).set(pE, UE.byteOffset + lE + 12), !0
```

#### 53. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L404-L406` → after: `L1249-L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1249-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L1249-L1253) · [Before (L404-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L404-L406)

```diff
-     function Zk(kk) {
-       return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [wk(Rk.pU)];
-       var Rk
+     function pu(EE, mE, XE, uE, OE) {
+       const pE = EE.zI(533, mE, 8 + OE.length);
+       if (pE < 0) return !1;
+       const lE = EE.view;
+       return lE.setInt32(pE + 0, XE, !0), lE.setInt32(pE + 4, uE, !0), cX(lE).set(OE, lE.byteOffset + pE + 8), !0
```

#### 54. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L409-L413` → after: `L1256-L1257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1256-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L1256-L1257) · [Before (L409-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L409-L413)

```diff
-     function tk(kk) {
-       return (Uk ??= (0, rk.e)().map((kk => kk.name)), Uk).map((Rk => {
-         return "string" === typeof(jk = kk[Rk]) ? wk(jk) : Qk(jk, yk);
-         var jk
-       }))
+     function lu(EE, mE) {
+       return !(EE.zI(576, mE, 0) < 0)
```

#### 55. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L416-L417` → after: `L1260-L1267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1260-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L1260-L1267) · [Before (L416-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L416-L417)

```diff
-     function Xk(kk) {
-       return wk(kk)
+     function Uu(EE, mE, XE, uE, OE, pE) {
+       const lE = EE.zI(577, mE, 36 + pE.length);
+       if (lE < 0) return !1;
+       const UE = EE.view;
+       UE.setUint8(lE + 0, XE);
+       for (let DE = 0; DE < 16; DE++) UE.setUint8(lE + 4 + 1 * DE, uE[DE]);
+       for (let DE = 0; DE < 16; DE++) UE.setUint8(lE + 20 + 1 * DE, OE[DE]);
+       return cX(UE).set(pE, UE.byteOffset + lE + 36), !0
```

#### 56. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L420-L422` → after: `L1270-L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1270-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L1270-L1274) · [Before (L420-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L420-L422)

```diff
-     function xk(kk) {
-       return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [wk(Rk.Rc), wk(Rk.jc)];
-       var Rk
+     function Du(EE, mE, XE, uE) {
+       const OE = EE.zI(578, mE, 4 + uE.length);
+       if (OE < 0) return !1;
+       const pE = EE.view;
+       return pE.setUint8(OE + 0, XE), cX(pE).set(uE, pE.byteOffset + OE + 4), !0
```

#### 57. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L425-L427` → after: `L1277-L1281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1277-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L1277-L1281) · [Before (L425-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L425-L427)

```diff
-     function Jk(kk) {
-       return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [wk(Rk.lU), Rk.accepted, Rk.SU];
-       var Rk
+     function qu(EE, mE, XE, uE, OE, pE, lE, UE) {
+       const DE = EE.zI(579, mE, 36);
+       if (DE < 0) return !1;
+       const qE = EE.view;
+       return qE.setFloat64(DE + 0, XE, !0), qE.setFloat64(DE + 8, uE, !0), qE.setFloat64(DE + 16, OE, !0), qE.setFloat64(DE + 24, pE, !0), qE.setUint16(DE + 32, lE, !0), qE.setUint8(DE + 34, UE), !0
```

#### 58. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L429-L432` → after: `L1283-L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1283-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/337.js#L1283-L1430) · [Before (L429-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/337.js#L429-L432)

```diff
- 
-     function Nk(kk) {
-       return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [Rk.eU, Rk.WU, Rk.OU];
-       var Rk
+     class Cu {
+       constructor(EE, mE) {
+         this.core = EE, this.afterCall = mE
+       }
+       canModify(EE, mE, XE) {
+         const uE = this.core.v_(EE, mE, XE);
+         return this.afterCall(), uE
+       }
+       terrainBlocked(EE, mE, XE, uE, OE) {
+         const pE = this.core.mmE(EE, mE, XE, uE, OE);
+         return this.afterCall(), pE
+       }
+       cc(EE, mE, XE, uE) {
+         const OE = this.core.KEE(EE, mE, XE, uE);
+         return this.afterCall(), OE
+       }
+ ... (132 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/338.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/338.js` (104 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07)

#### 1. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L4)

```diff
-   42769: (kk, Rk, jk) => {
+   43553: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L7-L8) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L7)

```diff
-       c: () => sE
+       f: () => UE,
+       g: () => lE
```

#### 3. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9-L131` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L10-L12) · [Before (L9-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L9-L131)

```diff
-     const rk = "0.9.4",
-       Yk = {
-         DEBUG: !1,
-         LIB_VERSION: "1.438.7",
-         LIB_NAME: "web",
-         JS_SDK_VERSION: rk
-       };
-     var Qk = Yk;
-     const wk = "$early_access_features",
-       Tk = "$active_feature_flags",
-       ck = "$feature_flag_details",
-       yk = "$feature_flag_errors",
-       Uk = "$feature_flag_evaluated_at",
-       Ak = "$feature_flag_request_id",
-       Ck = "$minimal_flag_called_events",
-       Ek = "$enabled_feature_flags",
- ... (107 more removed lines; see GitHub link above)
+     var uE = XE(43559),
+       OE = XE(7843),
+       pE = XE(43562);
```

#### 4. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L133-L134` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L14-L15) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L133-L134)

```diff
-     function Ej(kk, Rk) {
-       return -1 !== kk.indexOf(Rk)
+     function lE(EE) {
+       return EE.payloadKind === OE.xc.Msgpack ? (0, uE.e)(EE.payload) : void 0
```

#### 5. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L143-L161` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L18-L19) · [Before (L143-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L143-L161)

```diff
-     function Dj(kk) {
-       var Rk;
-       const jk = [];
-       return null !== (Rk = JSON.stringify(kk, (function(kk, Rk) {
-         if ("bigint" == typeof Rk) return Rk.toString();
-         if ("function" != typeof Rk && "symbol" != typeof Rk) {
-           if (Rk instanceof Error) return {
-             name: Rk.name,
-             message: Rk.message,
-             stack: Rk.stack
-           };
-           if (Rk && "object" == typeof Rk) {
-             for (; jk.length > 0 && jk[jk.length - 1] !== this;) jk.pop();
-             if (jk.includes(Rk)) return "[Circular]";
-             jk.push(Rk)
-           }
- ... (3 more removed lines; see GitHub link above)
+     function UE(EE, mE) {
+       if (mE.payloadKind === OE.xc.Bytes || mE.payloadKind === OE.xc.MsgpackBin) return (0, pE.e)(EE, mE.payload)
```

#### 6. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L191` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L23) · [Before (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L191)

```diff
-       return null === kk || "object" != typeof kk
+       return null !== EE && "object" === typeof EE
```

#### 7. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L195` → after: `L43-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L43-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L43-L46) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L195)

```diff
-       return {}.toString.call(kk) === `[object ${Rk}]`
+       let XE = pE.get(EE);
+       return XE || (XE = new Set, pE.set(EE, XE)), XE.add(mE), () => {
+         XE.delete(mE)
+       }
```

#### 8. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L198-L208` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L49-L50) · [Before (L198-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L198-L208)

```diff
-     function Jj(kk) {
-       switch ({}.toString.call(kk)) {
-         case "[object Error]":
-         case "[object Exception]":
-         case "[object DOMException]":
-         case "[object DOMError]":
-         case "[object WebAssembly.Exception]":
-           return !0;
-         default:
-           return vj(kk, Error)
-       }
+     function IE() {
+       return 0 !== DE
```

#### 9. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L212` → after: `L54-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L54-L56) · [Before (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L212)

```diff
-       return "u" > typeof Event && vj(kk, Event)
+       return lE.add(EE), () => {
+         lE.delete(EE)
+       }
```

#### 10. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L215-L219` → after: `L59-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L59-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L59-L61) · [Before (L215-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L215-L219)

```diff
-     function vj(kk, Rk) {
-       try {
-         return kk instanceof Rk
-       } catch (kk) {
-         return !1
+     function LE(EE) {
+       return UE.add(EE), () => {
+         UE.delete(EE)
```

#### 11. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L222-L224` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L64) · [Before (L222-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L222-L224)

```diff
-     const fj = [!0, "true", 1, "1", "yes"],
-       ij = kk => Ej(fj, kk),
-       Vj = [!1, "false", 0, "0", "no"];
+     const ME = "A raw message listener threw";
```

#### 12. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L226-L229` → after: `L66-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L66-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L66-L69) · [Before (L226-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L226-L229)

```diff
-     function sj(kk, Rk, jk, rk, Yk, Qk, wk) {
-       try {
-         var Tk = kk[Qk](wk),
-           ck = Tk.value
+     function eE(EE) {
+       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lE;
+       for (const uE of mE) try {
+         uE()
```

#### 13. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L231` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L71) · [Before (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L231)

```diff
-         return void jk(kk)
+         EE ? (0, OE.l)(XE, ME) : console.error(ME, XE)
```

#### 14. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L235-L248` → after: `L74-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L74-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L74-L86) · [Before (L235-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L235-L248)

```diff
- 
-     function uj(kk) {
-       return function() {
-         var Rk = this,
-           jk = arguments;
-         return new Promise((function(rk, Yk) {
-           var Qk = kk.apply(Rk, jk);
- 
-           function wk(kk) {
-             sj(Qk, rk, Yk, wk, Tk, "next", kk)
-           }
- 
-           function Tk(kk) {
-             sj(Qk, rk, Yk, wk, Tk, "throw", kk)
+     const AE = {
+       fire: function(EE) {
+         if ("connection" === EE.type) {
+           const mE = EE.phase === uE.R.Activated && EE.conn !== DE && EE.conn > qE,
+             XE = (EE.phase === uE.R.Left || EE.phase === uE.R.Closed) && EE.conn === DE;
+           return void(mE || XE ? (DE = mE ? EE.conn : 0, eE(!0)) : EE.phase === uE.R.Resumed && 0 !== DE && EE.conn > qE && (DE = EE.conn, eE(!0, UE)))
+         }
+         const mE = pE.get(EE.iD);
+         if (mE && EE.conn === DE && 0 !== DE)
+           for (const uE of mE) try {
+             uE(EE)
+           } catch (XE) {
+             (0, OE.l)(XE, ME)
```

#### 15. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L250-L251` → after: `L88-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L88-L90) · [Before (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L250-L251)

```diff
-           wk(void 0)
-         }))
+       },
+       close: function(EE) {
+         qE = Math.max(qE, EE, DE), 0 !== DE && (DE = 0, eE(!1))
```

#### 16. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L254-L272` → after: `L93-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L93-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L93-L99) · [Before (L254-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L254-L272)

```diff
-     const Pj = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
-       mj = new Map,
-       hj = function(kk) {
-         let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
-         if (!kk) return !1;
-         const jk = function(kk, Rk) {
-             let jk = "";
-             for (let rk = 0; Rk.length > rk; rk++) {
-               const kk = Rk[rk];
-               jk += kk.length + ":" + kk
-             }
-             return kk.length + ":" + kk + "|" + Rk.length + ":" + jk
-           }(kk, Rk),
-           rk = mj.get(jk);
-         if (void 0 !== rk) return rk;
-         const Yk = kk.toLowerCase(),
- ... (3 more removed lines; see GitHub link above)
+   },
+   43559: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => OE,
+       f: () => CE
+     });
+     const uE = new TextDecoder;
```

#### 17. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L274-L275` → after: `L101-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L101-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L101-L105) · [Before (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L274-L275)

```diff
-     function gj(kk, Rk, jk, rk, Yk) {
-       return Rk > jk && (rk.warn("min cannot be greater than max."), Rk = jk), Fj(kk) ? kk > jk ? (rk.warn(" cannot be  greater than max: " + jk + ". Using max value instead."), jk) : Rk > kk ? (rk.warn(" cannot be less than min: " + Rk + ". Using min value instead."), Rk) : kk : … [truncated]
+     function OE(EE) {
+       const mE = new pE(EE),
+         XE = mE.value();
+       if (mE.at !== EE.length) throw new Error(`msgpack: ${EE.length-mE.at} bytes after the value`);
+       return XE
```

#### 18. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L277` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L107) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L277)

```diff
-     var ej = class {
+     class pE {
```

#### 19. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L279` → after: `L109-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L109-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L109-L215) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L279)

```diff
-         this._buckets = {}, this._onBucketRateLimited = kk._onBucketRateLimited, this._bucketSize = gj(kk.bucketSize, 0, 100, kk._logger), this._refillRate = gj(kk.refillRate, 0, this._bucketSize, kk._logger), this._refillInterval = gj(kk.refillInterval, 0, 864e5, kk._logger)
+         this.bytes = EE, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(EE.buffer, EE.byteOffset, EE.byteLength)
+       }
+       value() {
+         const EE = this.u8();
+         if (EE <= 127) return EE;
+         if (EE >= 224) return EE - 256;
+         if (EE >= 128 && EE <= 143) return this.map(15 & EE);
+         if (EE >= 144 && EE <= 159) return this.array(15 & EE);
+         if (EE >= 160 && EE <= 191) return this.str(31 & EE);
+         switch (EE) {
+           case 192:
+             return null;
+           case 194:
+             return !1;
+           case 195:
+             return !0;
+ ... (91 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L281-L283` → after: `L217-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L217-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L217-L219) · [Before (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L281-L283)

```diff
-       _applyRefill(kk, Rk) {
-         const jk = Math.floor((Rk - kk.lastAccess) / this._refillInterval);
-         jk > 0 && (kk.tokens = Math.min(kk.tokens + jk * this._refillRate, this._bucketSize), kk.lastAccess = kk.lastAccess + jk * this._refillInterval)
+       bin(EE) {
+         const mE = this.take(EE);
+         return this.bytes.subarray(mE, mE + EE)
```

#### 21. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L285-L293` → after: `L221-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L221-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L221-L222) · [Before (L285-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L285-L293)

```diff
-       consumeRateLimit(kk) {
-         var Rk;
-         const jk = Date.now(),
-           rk = String(kk);
-         let Yk = this._buckets[rk];
-         return Yk ? this._applyRefill(Yk, jk) : (Yk = {
-           tokens: this._bucketSize,
-           lastAccess: jk
-         }, this._buckets[rk] = Yk), 0 === Yk.tokens || (Yk.tokens--, 0 === Yk.tokens && (null === (Rk = this._onBucketRateLimited) || void 0 === Rk || Rk.call(this, kk)), 0 === Yk.tokens)
+       enter() {
+         if (++this.depth > 512) throw new Error("msgpack: nested too deep")
```

#### 22. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L295-L296` → after: `L224-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L224-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L224-L228) · [Before (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L295-L296)

```diff
-       stop() {
-         this._buckets = {}
+       array(EE) {
+         this.enter();
+         const mE = [];
+         for (let XE = 0; XE < EE; XE++) mE.push(this.value());
+         return this.depth--, mE
```

#### 23. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L298-L404` → after: `L230-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L230-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L230-L236) · [Before (L298-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L298-L404)

```diff
-     };
-     const Wj = "Mobile",
-       Oj = "Android",
-       Mj = "Tablet",
-       kr = "Android Tablet",
-       Rr = "iPad",
-       jr = "Apple Watch",
-       rr = "Safari",
-       Yr = "BlackBerry",
-       Qr = "Samsung Internet",
-       wr = "Chrome",
-       Tr = "Chrome iOS",
-       cr = "Internet Explorer",
-       yr = "Internet Explorer Mobile",
-       Ur = "Opera",
-       Ar = "Microsoft Edge",
- ... (91 more removed lines; see GitHub link above)
+       map(EE) {
+         this.enter();
+         const mE = {};
+         for (let XE = 0; XE < EE; XE++) {
+           const EE = this.value(),
+             XE = this.value();
+           mE["__proto__" === EE ? "__proto_" : String(EE)] = XE
```

#### 24. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L406-L419` → after: `L238-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L238-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L238-L257) · [Before (L406-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L406-L419)

```diff
-         return null
-       },
-       er = [
-         [new RegExp("Xbox; Xbox (.*?)[);]", "i"), kk => [Dr, kk && kk[1] || ""]],
-         [new RegExp(Gr, "i"), [Gr, ""]],
-         [new RegExp(Lr, "i"), [Lr, ""]],
-         [ur, [Yr, ""]],
-         [new RegExp(Ir, "i"), (kk, Rk) => {
-           if (/Phone/.test(Rk) || /WPDesktop/.test(Rk)) return [dr, ""];
-           if (new RegExp(Wj).test(Rk) && !/IEMobile\b/.test(Rk)) return ["Windows Mobile", ""];
-           const jk = /Windows NT ([0-9.]+)/i.exec(Rk);
-           if (jk && jk[1]) {
-             let kk = Pr[jk[1]] || "";
-             return /arm/i.test(Rk) && (kk = "RT"), [Ir, kk]
+         return this.depth--, mE
+       }
+       ext(EE) {
+         const mE = this.view.getInt8(this.take(1)),
+           XE = this.take(EE);
+         if (0 !== mE) {
+           if (-1 === mE) {
+             if (1 === EE) return new Date(NaN);
+             if (4 === EE) return new Date(1e3 * this.view.getUint32(XE, !1));
+             if (8 === EE) {
+               const EE = this.view.getUint32(XE, !1),
+                 mE = EE >>> 2,
+                 uE = 4294967296 * (3 & EE) + this.view.getUint32(XE + 4, !1);
+               return new Date(1e3 * uE + mE / 1e6)
+             }
+             if (12 === EE) {
+ ... (4 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L421-L440` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L259) · [Before (L421-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L421-L440)

```diff
-           return [Ir, ""]
-         }],
-         [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, kk => kk && kk[3] ? ["iOS", [kk[3], kk[4], kk[5] || "0"].join(".")] : ["iOS", ""]],
-         [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, kk => {
-           let Rk = "";
-           return kk && kk.length >= 3 && (Rk = nj(kk[2]) ? kk[3] : kk[2]), ["watchOS", Rk]
-         }],
-         [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), kk => kk && kk[2] ? [Oj, [kk[2], kk[3], kk[4] || "0"].join(".")] : [Oj, ""]],
-         [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, kk => {
-           const Rk = ["Mac OS X", ""];
-           return kk && kk[1] && (Rk[1] = [kk[1], kk[2], kk[3] || "0"].join(".")), Rk
-         }],
-         [/Mac/i, ["Mac OS X", ""]],
-         [/CrOS/, ["Chrome OS", ""]],
-         [/Linux|debian/i, ["Linux", ""]]
-       ],
- ... (4 more removed lines; see GitHub link above)
+           throw new Error(`msgpack: ext type ${mE} of ${EE} bytes`)
```

#### 26. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L442-L474` → after: `L261-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L261-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L261-L266) · [Before (L442-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L442-L474)

```diff
-         return ["", ""]
-       },
-       Or = function(kk) {
-         return sr.test(kk) ? Gr : Vr.test(kk) ? Lr : ir.test(kk) ? Dr : new RegExp(Sr, "i").test(kk) ? Sr : new RegExp("(Windows Phone|WPDesktop)", "i").test(kk) ? dr : /iPad/.test(kk) ? Rr : /iPod/.test(kk) ? "iPod Touch" : /iPhone/.test(kk) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\ … [truncated]
-       },
-       Mr = function(kk, Rk) {
-         var jk;
-         const rk = Or(kk);
-         return rk === Rr || rk === kr || "Kobo" === rk || "Kindle Fire" === rk || rk === nr ? Mj : rk === Gr || rk === Dr || rk === Lr || rk === Sr ? "Console" : rk === jr ? "Wearable" : rk ? Wj : "Android" === (null == Rk ? void 0 : Rk.userAgentDataPlatform) && (null !== (jk = n … [truncated]
-         var Yk, Qk, wk
-       },
-       kY = /\bFBAV\/(\d+(?:\.\d+)*)/i,
-       RY = [
-         [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
-         [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
-         [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", kY],
- ... (17 more removed lines; see GitHub link above)
+       }
+     }
+     const lE = new TextEncoder,
+       UE = -(2n ** 63n),
+       DE = 2n ** 63n - 1n,
+       qE = 2n ** 64n - 1n;
```

#### 27. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L477-L483` → after: `L269-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L269-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L269-L309) · [Before (L477-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L477-L483)

```diff
-       let Rk = "";
-       for (let jk = 0; kk.length > jk; jk++) {
-         const rk = kk.charCodeAt(jk);
-         if (55296 > rk || rk > 56319) Rk += 56320 > rk || rk > 57343 ? kk[jk] : "\ufffd";
-         else {
-           const rk = kk.charCodeAt(jk + 1);
-           56320 > rk || rk > 57343 ? Rk += "\ufffd" : (Rk += kk[jk] + kk[jk + 1], jk++)
+       const mE = new IE;
+       return mE.value(EE, 0), mE.bytes()
+     }
+     class IE {
+       constructor() {
+         this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
+       }
+       bytes() {
+         return this.buf.subarray(0, this.at)
+       }
+       value(EE, mE) {
+         if (mE > 512) throw new Error("msgpack: nested too deep");
+         switch (typeof EE) {
+           case "undefined":
+             return this.u8(212), this.u8(0), void this.u8(0);
+           case "boolean":
+ ... (25 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L486` → after: `L312-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L312-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L312-L342) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L486)

```diff
-       return Rk
+       number(EE) {
+         Number.isInteger(EE) && EE >= -2147483648 && EE <= 4294967295 ? EE >= 0 ? EE < 128 ? this.u8(EE) : EE < 256 ? (this.u8(204), this.u8(EE)) : EE < 65536 ? (this.u8(205), this.u16(EE)) : (this.u8(206), this.u32(EE)) : EE >= -32 ? this.u8(EE + 256) : EE >= -128 ? (this.u8(208 … [truncated]
+       }
+       bigint(EE) {
+         const mE = EE >= UE && EE <= DE;
+         if (!mE && (EE < 0n || EE > qE)) throw new Error("msgpack: a BigInt past 64 bits");
+         this.u8(mE ? 211 : 207), this.room(8), mE ? this.view.setBigInt64(this.at, EE, !1) : this.view.setBigUint64(this.at, EE, !1), this.at += 8
+       }
+       string(EE) {
+         const mE = lE.encode(EE);
+         this.head(mE.length, 217, 160, 218, 219), this.room(mE.length), this.buf.set(mE, this.at), this.at += mE.length
+       }
+       head(EE, mE, XE, uE, OE) {
+         XE >= 0 && EE < (160 === XE ? 32 : 16) ? this.u8(XE | EE) : mE !== uE && EE < 256 ? (this.u8(mE), this.u8(EE)) : EE < 65536 ? (this.u8(uE), this.u16(EE)) : (this.u8(OE), this.u32(EE))
+       }
+       room(EE) {
+ ... (15 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L488-L495` → after: `L344-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L344-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L344-L391) · [Before (L488-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L488-L495)

```diff
- 
-     function QY(kk, Rk) {
-       if (!Rk) return kk;
-       let jk = [];
-       try {
-         jk = Object.keys(Rk)
-       } catch (kk) {
-         jk = []
+   },
+   43562: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => lE
+     });
+     var uE = XE(43546);
+     const OE = new TextDecoder("utf-8", {
+       ignoreBOM: !0
+     });
+     class pE {
+       constructor(EE) {
+         this.buf = EE, this.at = 0, this.view = null
+       }
+       bool() {
+         return 0 !== this.u8()
+       }
+ ... (32 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L497-L502` → after: `L393-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L393-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L393-L409) · [Before (L497-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L497-L502)

```diff
-       for (const rk of jk) {
-         let jk;
-         try {
-           jk = Rk[rk]
-         } catch (kk) {
-           jk = rY
+       bytes() {
+         return this.fixed(this.size())
+       }
+       fixed(EE) {
+         const mE = this.take(EE);
+         return this.buf.slice(mE, mE + EE)
+       }
+       index(EE) {
+         const mE = this.long();
+         if (!(mE >= 0 && mE < EE)) throw new RangeError(`avro: index ${mE} of ${EE}`);
+         return mE
+       }
+       MI(EE) {
+         const mE = [];
+         for (let XE = this.long(); 0 !== XE; XE = this.long()) {
+           XE = this.block(XE);
+ ... (1 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L504-L509` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L411) · [Before (L504-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L504-L509)

```diff
-         Object.defineProperty(kk, rk, {
-           value: jk,
-           enumerable: !0,
-           writable: !0,
-           configurable: !0
-         })
+         return mE
```

#### 32. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L511-L524` → after: `L413-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L413-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L413-L421) · [Before (L511-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L511-L524)

```diff
-       return kk
-     }
-     Date, Date;
-     const wY = 3e5;
-     var TY = class {
-       record(kk) {
-         if ("too-large" === kk.kind) return;
-         if ("retry-later" !== kk.kind) return void this.reset();
-         if (!kk.retryAfterMs) return;
-         const Rk = this.isOpen(),
-           jk = Date.now(),
-           rk = Math.min(kk.retryAfterMs, wY);
-         if (!Rk) return this._installedAt = jk, void(this._until = jk + rk);
-         this._until = Math.max(this._until, Math.min(jk + rk, this._installedAt + wY))
+       map(EE) {
+         const mE = {};
+         for (let XE = this.long(); 0 !== XE; XE = this.long()) {
+           XE = this.block(XE);
+           for (let uE = 0; uE < XE; uE++) {
+             mE[this.str()] = EE(this)
+           }
+         }
+         return mE
```

#### 33. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L526-L530` → after: `L423-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L423-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L423-L424) · [Before (L526-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L526-L530)

```diff
-       remainingMs() {
-         const kk = Date.now();
-         if (this._installedAt - 5e3 > kk) return this.reset(), 0;
-         const Rk = Math.min(wY, Math.max(0, this._until - kk));
-         return 0 === Rk && this.reset(), Rk
+       end() {
+         if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
```

#### 34. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L532-L533` → after: `L426-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L426-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L426-L429) · [Before (L532-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L532-L533)

```diff
-       isOpen() {
-         return this.remainingMs() > 0
+       block(EE) {
+         let mE = EE;
+         if (mE < 0 && (mE = -mE, this.long()), mE > this.buf.length - this.at) throw new RangeError(`avro: block of ${mE} items in ${this.buf.length-this.at} bytes`);
+         return mE
```

#### 35. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L535-L536` → after: `L431-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L431-L432) · [Before (L535-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L535-L536)

```diff
-       reset() {
-         this._until = 0, this._installedAt = 0
+       floats() {
+         return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
```

#### 36. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L538-L539` → after: `L434-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L434-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L434-L447) · [Before (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L538-L539)

```diff
-       constructor() {
-         this._until = 0, this._installedAt = 0
+       size() {
+         const EE = this.long();
+         if (EE < 0) throw new RangeError(`avro: length ${EE}`);
+         return EE
+       }
+       u8() {
+         const EE = this.buf[this.at];
+         if (void 0 === EE) throw new RangeError("avro: truncated");
+         return this.at++, EE
+       }
+       take(EE) {
+         const mE = this.at;
+         if (EE > this.buf.length - mE) throw new RangeError("avro: truncated");
+         return this.at = mE + EE, mE
```

#### 37. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L550-L559` → after: `L452-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L452-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L452-L454) · [Before (L550-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L550-L559)

```diff
-       const jk = new Error(Rk);
-       try {
-         Object.defineProperty(jk, "name", {
-           value: kk,
-           writable: !0,
-           enumerable: !0,
-           configurable: !0
-         })
-       } catch (kk) {}
-       return jk
+       const XE = new pE(mE),
+         OE = (0, uE.sb)(EE, XE);
+       return XE.end(), OE
```

#### 38. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L562-L563` → after: `L512-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L512-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L512-L682) · [Before (L562-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L562-L563)

```diff
-     function AY(kk) {
-       return kk ? kk.split("#")[0] : kk
+     function SE(EE, mE) {
+       switch (EE) {
+         case uE:
+           return function(EE) {
+             return {
+               WE: rE(EE),
+               FE: EE.float(),
+               wE: EE.long()
+             }
+           }(mE);
+         case OE:
+           return function(EE) {
+             return {
+               rE: fE(EE),
+               ZE: fE(EE)
+             }
+ ... (155 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L567-L570` → after: `L686-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L686-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L686-L687) · [Before (L567-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L567-L570)

```diff
-       try {
-         return kk()
-       } catch (kk) {
-         return
+       return {
+         entityName: EE.str()
```

#### 40. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L574-L576` → after: `L691-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L691-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L691-L693) · [Before (L574-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L574-L576)

```diff
-     function EY(kk, Rk) {
-       const jk = setTimeout(kk, Rk);
-       return null != jk && jk.unref && (null == jk || jk.unref()), jk
+     function sE(EE) {
+       const mE = EE.index(4);
+       return 0 === mE ? EE.str() : 1 === mE ? EE.long() : 2 === mE ? EE.bool() : iE(EE)
```

#### 41. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L579-L580` → after: `L696-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L696-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L696-L699) · [Before (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L579-L580)

```diff
-     function GY(kk, Rk, jk) {
-       return LY.apply(this, arguments)
+     function RE(EE) {
+       return 0 === EE.index(2) ? null : function(EE) {
+         return EE.map(sE)
+       }(EE)
```

#### 42. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L583-L599` → after: `L702-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L702-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L702-L706) · [Before (L583-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L583-L599)

```diff
-     function LY() {
-       return (LY = uj((function*(kk, Rk, jk) {
-         let rk;
-         try {
-           return yield Promise.race([kk, new Promise(((kk, Yk) => {
-             rk = EY((() => {
-               try {
-                 null == jk || jk(), kk()
-               } catch (kk) {
-                 Yk(kk)
-               }
-             }), Rk)
-           }))])
-         } finally {
-           clearTimeout(rk)
-         }
- ... (1 more removed lines; see GitHub link above)
+     function BE(EE) {
+       return {
+         translationKey: EE.str(),
+         params: RE(EE)
+       }
```

#### 43. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L603-L607` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L710) · [Before (L603-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L603-L607)

```diff
-       return DY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
-         return typeof kk
-       } : function(kk) {
-         return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
-       }, DY(kk)
+       return 0 === EE.index(2) ? null : EE.str()
```

#### 44. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L610-L628` → after: `L713-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L713-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L713-L720) · [Before (L610-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L610-L628)

```diff
-     function bY(kk, Rk, jk) {
-       return (Rk = function(kk) {
-         var Rk = function(kk) {
-           if ("object" != DY(kk) || !kk) return kk;
-           var Rk = kk[Symbol.toPrimitive];
-           if (void 0 !== Rk) {
-             var jk = Rk.call(kk, "string");
-             if ("object" != DY(jk)) return jk;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return String(kk)
-         }(kk);
-         return "symbol" == DY(Rk) ? Rk : Rk + ""
-       }(Rk)) in kk ? Object.defineProperty(kk, Rk, {
-         value: jk,
-         enumerable: !0,
- ... (3 more removed lines; see GitHub link above)
+     function KE(EE) {
+       return 0 === EE.index(2) ? null : function(EE) {
+         return {
+           color: fE(EE),
+           colour: fE(EE),
+           fontSize: fE(EE)
+         }
+       }(EE)
```

#### 45. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L631-L637` → after: `L723-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L723-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L723-L726) · [Before (L631-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L631-L637)

```diff
-     function BY(kk, Rk) {
-       var jk = Object.keys(kk);
-       if (Object.getOwnPropertySymbols) {
-         var rk = Object.getOwnPropertySymbols(kk);
-         Rk && (rk = rk.filter((function(Rk) {
-           return Object.getOwnPropertyDescriptor(kk, Rk).enumerable
-         }))), jk.push.apply(jk, rk)
+     function gE(EE) {
+       return {
+         icon: EE.str(),
+         style: KE(EE)
```

#### 46. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L643-L649` → after: `L731-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L731-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L731-L737) · [Before (L643-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L643-L649)

```diff
-       for (var Rk = 1; arguments.length > Rk; Rk++) {
-         var jk = null != arguments[Rk] ? arguments[Rk] : {};
-         Rk % 2 ? BY(Object(jk), !0).forEach((function(Rk) {
-           bY(kk, Rk, jk[Rk])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(jk)) : BY(Object(jk)).forEach((function(Rk) {
-           Object.defineProperty(kk, Rk, Object.getOwnPropertyDescriptor(jk, Rk))
-         }))
+       const mE = EE.index(3);
+       return 0 === mE ? {
+         string: EE.str()
+       } : 1 === mE ? {
+         styledEntityName: iE(EE)
+       } : {
+         styledTranslatedText: BE(EE)
```

#### 47. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L656-L684` → after: `L742-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L742-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L742-L743) · [Before (L656-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L656-L684)

```diff
-       var Rk;
-       const jk = globalThis._posthogChunkIds,
-         rk = globalThis._debugIds;
-       if (!jk && !rk) return;
-       const Yk = jk ? Object.keys(jk) : [],
-         Qk = rk ? Object.keys(rk) : [];
-       if (qY && KY(jk, Yk, lY) && KY(rk, Qk, SY)) return qY;
-       lY = jk ? IY({}, jk) : void 0, SY = rk ? IY({}, rk) : void 0, qY = {}, null !== (Rk = dY) && void 0 !== Rk || (dY = {});
-       const wk = (Rk, jk) => {
-         for (const Yk of Rk) {
-           const Rk = jk[Yk];
-           if (!Rk) continue;
-           const Qk = null == dY ? void 0 : dY[Yk];
-           if (Qk) {
-             qY[Qk] = Rk;
-             continue
- ... (13 more removed lines; see GitHub link above)
+       const mE = EE.index(3);
+       return 0 === mE ? null : 1 === mE ? EE.str() : EE.long()
```

#### 48. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L687-L688` → after: `L746-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L746-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L746-L747) · [Before (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L687-L688)

```diff
-     function KY(kk, Rk, jk) {
-       return kk && jk ? Rk.length === Object.keys(jk).length && Rk.every((Rk => kk[Rk] === jk[Rk])) : kk === jk
+     function NE(EE) {
+       return 0 === EE.index(2) ? null : EE.float()
```

#### 49. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L690-L788` → after: `L749-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L749-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L749-L751) · [Before (L690-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L690-L788)

```diff
-     var aY = class {
-       constructor(kk, Rk) {
-         let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-         this.coercers = kk, this.stackParser = Rk, this.modifiers = jk
-       }
-       buildFromUnknown(kk) {
-         let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         const jk = Rk && Rk.mechanism || {
-             handled: !0,
-             type: "generic"
-           },
-           rk = this.buildCoercingContext(jk, Rk, 0).apply(kk),
-           Yk = this.buildParsingContext(Rk),
-           Qk = this.parseStacktrace(rk, Yk);
-         return {
-           $exception_list: this.convertToExceptionList(Qk, jk),
- ... (83 more removed lines; see GitHub link above)
+ 
+     function FE(EE) {
+       return 0 === EE.index(2) ? null : function(EE) {
```

#### 50. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L790-L791` → after: `L753-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L753-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L753-L758) · [Before (L790-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L790-L791)

```diff
-           chunkIdMap: nY(this.stackParser),
-           skipFirstLines: null !== (Rk = kk.skipFirstLines) && void 0 !== Rk ? Rk : 1
+           color: fE(EE),
+           colour: fE(EE),
+           fontWeight: xE(EE),
+           fontStyle: fE(EE),
+           fontSize: fE(EE),
+           opacity: NE(EE)
```

#### 51. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L794-L889` → after: `L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L769) · [Before (L794-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L794-L889)

```diff
-       getAggregateErrors(kk) {
-         try {
-           if (Jj(kk)) {
-             let jk = Object.getPrototypeOf(kk);
-             for (let rk = 0; jk && 100 > rk; rk++) {
-               var Rk;
-               const rk = null === (Rk = Object.getOwnPropertyDescriptor(jk, "constructor")) || void 0 === Rk ? void 0 : Rk.value;
-               if ("function" == typeof rk && "AggregateError" === rk.name) {
-                 const Rk = kk.errors;
-                 return dj(Rk) ? Rk : void 0
-               }
-               jk = Object.getPrototypeOf(jk)
-             }
-           }
-         } catch (kk) {}
-       }
- ... (80 more removed lines; see GitHub link above)
+     }
```

#### 52. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L892-L894` → after: `L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L772) · [Before (L892-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L892-L894)

```diff
-       if (!kk || "<anonymous>" === kk) return !1;
-       const Rk = pY.exec(kk);
-       return !Rk || zY.includes(Rk[1].toLowerCase())
+       return EE.str()
```

#### 53. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L897-L904` → after: `L775-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L775-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L775-L776) · [Before (L897-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L897-L904)

```diff
-     function HY(kk, Rk, jk, rk, Yk) {
-       const Qk = {
-         platform: kk,
-         filename: Rk,
-         function: "<anonymous>" === jk ? "?" : jk,
-         in_app: FY(Rk)
-       };
-       return nj(rk) || (Qk.lineno = rk), nj(Yk) || (Qk.colno = Yk), Qk
+     function vE(EE) {
+       return EE.MI(GE)
```

#### 54. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L946-L947` → after: `L779-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L779-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L779-L780) · [Before (L946-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L946-L947)

```diff
-     function iY(kk, Rk) {
-       return kk.filename === Rk.filename && kk.function === Rk.function && kk.module === Rk.module && kk.lineno === Rk.lineno && kk.colno === Rk.colno
+     function nE(EE) {
+       return 0 === EE.index(2) ? null : vE(EE)
```

#### 55. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L951-L965` → after: `L784-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L784-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L784-L790) · [Before (L951-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L951-L965)

```diff
-       for (let Rk = 1; 10 >= Rk; Rk++) {
-         const jk = kk.length - 2 * Rk;
-         if (0 > jk) break;
-         let rk = !0;
-         for (let Yk = 0; Rk > Yk; Yk++)
-           if (!iY(kk[jk + Yk], kk[jk + Rk + Yk])) {
-             rk = !1;
-             break
-           } if (rk) {
-           for (let rk = 0; Rk > rk; rk++) kk[jk + rk] = kk[jk + Rk + rk];
-           return kk.length = jk + Rk, {
-             start: jk,
-             length: Rk
-           }
-         }
+       return {
+         type: EE.str(),
+         progress: EE.float(),
+         width: fE(EE),
+         height: fE(EE),
+         colours: nE(EE),
+         backgroundColour: fE(EE)
```

#### 56. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L969-L972` → after: `L794-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L794-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L794-L799) · [Before (L969-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L969-L972)

```diff
-     function sY(kk, Rk) {
-       const jk = Rk.start + Rk.length,
-         rk = PY(kk, Rk);
-       rk && kk.splice(jk + rk === kk.length ? jk : Rk.start, rk)
+     function YE(EE) {
+       return {
+         type: EE.str(),
+         action: EE.str(),
+         style: FE(EE)
+       }
```

#### 57. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L975-L978` → after: `L802-L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L802-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L802-L818) · [Before (L975-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L975-L978)

```diff
-     function uY(kk, Rk) {
-       let jk = Rk.start;
-       for (; jk > 0 && iY(kk[jk - 1], kk[jk - 1 + Rk.length]);) jk--;
-       return Rk.start - jk
+     function kE(EE) {
+       const mE = EE.index(7);
+       return 0 === mE ? {
+         string: EE.str()
+       } : 1 === mE ? {
+         entityName: iE(EE)
+       } : 2 === mE ? {
+         translatedText: BE(EE)
+       } : 3 === mE ? {
+         styledIcon: gE(EE)
+       } : 4 === mE ? {
+         xE: wE(EE)
+       } : 5 === mE ? {
+         styledProgressBar: VE(EE)
+       } : {
+         styledKeyBinding: YE(EE)
+ ... (1 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L981-L985` → after: `L821-L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L821-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L821-L822) · [Before (L981-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L981-L985)

```diff
-     function PY(kk, Rk) {
-       const jk = Rk.start + Rk.length;
-       let rk = jk;
-       for (; kk.length > rk && iY(kk[rk], kk[rk - Rk.length]);) rk++;
-       return rk - jk
+     function rE(EE) {
+       return EE.MI(kE)
```

#### 59. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L988-L992` → after: `L826-L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L826-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L826-L827) · [Before (L988-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L988-L992)

```diff
-     function mY(kk, Rk) {
-       const jk = Rk[0];
-       let rk = kk.length - (jk ? uY(kk, jk) : 0);
-       for (const Yk of Rk) rk -= PY(kk, Yk);
-       return rk
+     function dE(EE) {
+       return ZE[EE.index(5)]
```

#### 60. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L995-L1001` → after: `L830-L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L830-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L830-L831) · [Before (L995-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L995-L1001)

```diff
-     function hY(kk, Rk, jk) {
-       for (let rk = 0; kk.length > rk; rk++) {
-         const Yk = kk[(Rk + rk) % kk.length],
-           Qk = kk[(jk + rk) % kk.length];
-         if (Yk !== Qk) return Qk > Yk
-       }
-       return !1
+     function aE(EE) {
+       return 0 === EE.index(2) ? null : EE.double()
```

#### 61. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1003-L1025` → after: `L833-L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L833-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L833-L844) · [Before (L1003-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L1003-L1025)

```diff
-     var gY = class {
-         match(kk) {
-           return this.isDOMException(kk) || this.isDOMError(kk)
-         }
-         coerce(kk, Rk) {
-           const jk = Kj(kk.stack);
-           return {
-             type: this.getType(kk),
-             value: this.getValue(kk),
-             stack: jk ? kk.stack : void 0,
-             cause: kk.cause ? Rk.next(kk.cause) : void 0,
-             synthetic: !1
-           }
-         }
-         getType(kk) {
-           return this.isDOMError(kk) ? "DOMError" : "DOMException"
- ... (7 more removed lines; see GitHub link above)
+ 
+     function tE(EE) {
+       return 0 === EE.index(2) ? null : function(EE) {
+         return {
+           vu: aE(EE),
+           nu: EE.double(),
+           Vu: EE.double(),
+           Yu: EE.bool(),
+           description: rE(EE),
+           ku: EE.str(),
+           scale: aE(EE),
+           rotation: aE(EE)
```

#### 62. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1027-L1028` → after: `L846-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L846-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L846-L862) · [Before (L1027-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L1027-L1028)

```diff
-         isDOMError(kk) {
-           return xj(kk, "DOMError")
+       }(EE)
+     }
+ 
+     function Em(EE) {
+       return 0 === EE.index(2) ? null : EE.bool()
+     }
+ 
+     function mm(EE) {
+       return 0 === EE.index(2) ? null : function(EE) {
+         return {
+           Zu: EE.double(),
+           icon: EE.str(),
+           label: rE(EE),
+           du: EE.bool(),
+           scale: aE(EE),
+           rotation: aE(EE),
+ ... (1 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1030-L1033` → after: `L864-L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L864-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L864-L880) · [Before (L1030-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L1030-L1033)

```diff
-       },
-       eY = class {
-         match(kk) {
-           return Jj(kk)
+       }(EE)
+     }
+ 
+     function Xm(EE) {
+       return 0 === EE.index(2) ? null : function(EE) {
+         return {
+           vu: aE(EE),
+           EO: EE.double(),
+           mO: EE.double(),
+           XO: EE.double(),
+           gravity: EE.double(),
+           uO: EE.double(),
+           OO: EE.double(),
+           pO: EE.double(),
+           Yu: EE.bool(),
+           description: rE(EE),
+ ... (1 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1035-L1046` → after: `L882-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L882-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L882-L893) · [Before (L1035-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L1035-L1046)

```diff
-         coerce(kk, Rk) {
-           var jk;
-           const rk = this.getStack(kk),
-             Yk = void 0 === rk ? null === (jk = Rk.syntheticException) || void 0 === jk ? void 0 : jk.stack : void 0,
-             Qk = !!Yk;
-           return {
-             type: this.getType(kk),
-             value: this.getMessage(kk, Rk),
-             stack: null != rk ? rk : Yk,
-             cause: kk.cause ? Rk.next(kk.cause) : void 0,
-             synthetic: Qk
-           }
+       }(EE)
+     }
+ 
+     function um(EE) {
+       return 0 === EE.index(2) ? null : function(EE) {
+         return {
+           speed: EE.double(),
+           UO: EE.double(),
+           label: rE(EE),
+           icon: fE(EE),
+           scale: aE(EE),
+           rotation: aE(EE)
```

#### 65. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1048-L1318` → after: `L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L895) · [Before (L1048-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L1048-L1318)

```diff
-         getType(kk) {
-           return kk.name || kk.constructor.name
-         }
-         getMessage(kk, Rk) {
-           const jk = kk.message;
-           return String(jk.error && "string" == typeof jk.error.message ? jk.error.message : jk)
-         }
-         getStack(kk) {
-           try {
-             const Rk = kk.stacktrace;
-             if ("string" == typeof Rk && Rk.length > 0) return Rk;
-             const jk = kk.stack;
-             return "string" == typeof jk && jk.length > 0 ? jk : void 0
-           } catch (kk) {
-             return
-           }
- ... (255 more removed lines; see GitHub link above)
+       }(EE)
```

#### 66. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1330` → after: `L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L899) · [Before (L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L1330)

```diff
-       return "string" == typeof kk || kk
+       return 0 === EE.index(2) ? null : EE.long()
```

#### 67. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1334-L1393` → after: `L903-L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L903-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L903-L910) · [Before (L1334-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L1334-L1393)

```diff
-       return "string" == typeof kk ? kk : void 0
-     }
-     const DQ = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$proce … [truncated]
-       bQ = "NativeGzipValidationError",
-       BQ = kk => kk.length >= 2 && 31 === kk[0] && 139 === kk[1],
-       IQ = (kk, Rk) => kk === Uj.GZipJS || Rk === Uj.GZipJS || "gzip" === Rk,
-       dQ = kk => !(!kk || "object" != typeof kk) && "NotReadableError" === ("name" in kk ? String(kk.name) : "");
-     let lQ;
-     const SQ = kk => {
-         throw UY(bQ, `Native gzip produced invalid output: ${kk}`)
-       },
-       qQ = (nQ = uj((function*(kk, Rk) {
-         18 > kk.size && SQ("too-short");
-         const jk = new Uint8Array(yield kk.slice(0, 10).arrayBuffer());
-         BQ(jk) && 8 === jk[2] || SQ("invalid-header");
-         const rk = new DataView(yield kk.slice(kk.size - 8).arrayBuffer());
- ... (44 more removed lines; see GitHub link above)
+       return 0 === EE.index(2) ? null : function(EE) {
+         return {
+           qO: EE.long(),
+           CO: EE.double(),
+           IO: EE.double(),
+           cO: Om(EE),
+           label: rE(EE),
+           icon: fE(EE)
```

#### 68. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1395-L1396` → after: `L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L912) · [Before (L1395-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L1395-L1396)

```diff
-         var rk
-       })), KQ.apply(this, arguments)
+       }(EE)
```

#### 69. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1399-L1412` → after: `L915-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L915-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L915-L922) · [Before (L1399-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L1399-L1412)

```diff
-     function aQ(kk, Rk) {
-       if (null == kk) return {};
-       var jk, rk, Yk = function(kk, Rk) {
-         if (null == kk) return {};
-         var jk = {};
-         for (var rk in kk)
-           if ({}.hasOwnProperty.call(kk, rk)) {
-             if (Rk.includes(rk)) continue;
-             jk[rk] = kk[rk]
-           } return jk
-       }(kk, Rk);
-       if (Object.getOwnPropertySymbols) {
-         var Qk = Object.getOwnPropertySymbols(kk);
-         for (rk = 0; Qk.length > rk; rk++) Rk.includes(jk = Qk[rk]) || {}.propertyIsEnumerable.call(kk, jk) && (Yk[jk] = kk[jk])
+     function lm(EE) {
+       return {
+         type: dE(EE),
+         progressBar: tE(EE),
+         timedClick: mm(EE),
+         gravityBar: Xm(EE),
+         precisionBar: um(EE),
+         rhythmClick: pm(EE)
```

#### 70. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1416-L1440` → after: `L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L925) · [Before (L1416-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L1416-L1440)

```diff
-     const pQ = "[redacted]",
-       zQ = /^[A-Za-z0-9+/\n\r]+=*$/,
-       FQ = /^[A-Za-z0-9_-]+={0,2}$/,
-       HQ = /[-_]/,
-       ZQ = /^data:[^,\s]*;base64,/i,
-       oQ = /^[A-Za-z0-9+/_-]+={0,2}$/,
-       tQ = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
-       XQ = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
-       xQ = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
-       JQ = /[\s<>"]/,
-       NQ = new RegExp(xQ.source, "i"),
-       vQ = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
-       fQ = new RegExp(`^${vQ.source}`, "i"),
-       iQ = new RegExp(vQ.source, "gi"),
-       VQ = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
-       sQ = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
- ... (9 more removed lines; see GitHub link above)
+     const Um = ["playerGone", "rateLimited"];
```

#### 71. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1443-L1445` → after: `L928-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L928-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L928-L930) · [Before (L1443-L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L1443-L1445)

```diff
-       return function(kk) {
-         return XQ.test(kk)
-       }(kk) || VQ.test(kk) || sQ.test(kk)
+       return 0 === EE.index(2) ? null : function(EE) {
+         return Um[EE.index(2)]
+       }(EE)
```

#### 72. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1449` → after: `L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L934) · [Before (L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L1449)

```diff
-       return kk.split("&", 129).length > 128
+       return EE.float()
```

#### 73. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1452-L1458` → after: `L937-L938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L937-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L937-L938) · [Before (L1452-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L1452-L1458)

```diff
-     function jw(kk, Rk, jk) {
-       return kw(kk) || Rk.includes(";") && function(kk) {
-         return kk.split(";").some((kk => kw(kk.split("=", 1)[0])))
-       }(Rk) ? pQ : NQ.test(Rk) ? jk ? yw(Rk, {
-         allowNestedUrls: !1,
-         stripPunctuation: !0
-       }) : pQ : Rk
+     function Cm(EE) {
+       return EE.MI(qm)
```

#### 74. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1461-L1476` → after: `L941-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L941-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L941-L942) · [Before (L1461-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L1461-L1476)

```diff
-     function rw(kk, Rk) {
-       const jk = new URLSearchParams;
-       let rk = !1,
-         Yk = !1;
-       for (const [Qk, wk] of new URLSearchParams(kk)) {
-         const kk = Uw(Qk),
-           Tk = Uw(wk);
-         rk || (rk = kk !== Qk || Tk !== wk);
-         const ck = jw(kk, Tk, Rk);
-         rk || (rk = ck !== Tk), Yk = kw(kk) || ck !== Tk, jk.append(kk, ck)
-       }
-       return {
-         changed: rk,
-         lastFieldSensitive: Yk,
-         serialized: jk.toString()
-       }
+     function Im(EE) {
+       return 0 === EE.index(2) ? null : Cm(EE)
```

#### 75. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1479-L1488` → after: `L945-L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L945-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L945-L946) · [Before (L1479-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L1479-L1488)

```diff
-     function Yw(kk, Rk) {
-       if (!kk.includes("=")) return {
-         value: Qw(kk, Rk),
-         lastFieldSensitive: !1
-       };
-       const jk = rw(kk, Rk);
-       return {
-         value: jk.changed ? jk.serialized : kk,
-         lastFieldSensitive: jk.lastFieldSensitive
-       }
+     function cm(EE) {
+       return 0 === EE.index(2) ? null : rE(EE)
```

#### 76. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1491-L1495` → after: `L949-L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L949-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L949-L950) · [Before (L1491-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L1491-L1495)

```diff
-     function Qw(kk, Rk) {
-       return Rk ? yw(kk, {
-         allowNestedUrls: !1,
-         stripPunctuation: !0
-       }) : NQ.test(kk) ? pQ : kk
+     function Lm(EE) {
+       return EE.long()
```

#### 77. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1498-L1499` → after: `L953-L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L953-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L953-L956) · [Before (L1498-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L1498-L1499)

```diff
-     function ww(kk, Rk, jk) {
-       return "#" === kk ? !Rk.fragment && (Rk.fragment = !0) : "?" === kk && (Rk.fragment ? "=" !== jk && !Rk.fragmentQuery && (Rk.fragmentQuery = !0) : !Rk.query && (Rk.query = !0))
+     function Mm(EE) {
+       return 0 === EE.index(2) ? null : function(EE) {
+         return EE.MI(Lm)
+       }(EE)
```

#### 78. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1502-L1510` → after: `L959-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L959-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L959-L960) · [Before (L1502-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L1502-L1510)

```diff
-     function Tw(kk, Rk) {
-       var jk;
-       if (kk.length > 8192 && fQ.test(kk)) return pQ;
-       const {
-         address: rk,
-         suffix: Yk
-       } = Rk.stripPunctuation ? function(kk) {
-         let Rk = kk.length;
-         for (; Rk > 0 && ".,;:!?)]}'".includes(kk[Rk - 1]);) Rk--;
+     function em(EE) {
+       return 0 === EE.index(2) ? null : function(EE) {
```

#### 79. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1512-L1513` → after: `L962-L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L962-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L962-L963) · [Before (L1512-L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L1512-L1513)

```diff
-           address: kk.slice(0, Rk),
-           suffix: kk.slice(Rk)
+           wm: EE.str(),
+           Gm: EE.long()
```

#### 80. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1515-L1585` → after: `L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L965) · [Before (L1515-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L1515-L1585)

```diff
-       }(kk) : {
-         address: kk,
-         suffix: ""
-       };
-       let Qk;
-       try {
-         Qk = new URL(rk)
-       } catch (kk) {
-         return pQ + Yk
-       }
-       const wk = Qk.search.slice(1),
-         Tk = "" !== Qk.hash,
-         ck = function(kk) {
-           const Rk = kk.slice(1),
-             jk = Rk.indexOf("?");
-           return 0 > jk ? {
- ... (55 more removed lines; see GitHub link above)
+       }(EE)
```

#### 81. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1589` → after: `L969-L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L969-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L969-L970) · [Before (L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L1589)

```diff
-       return kk.replace(tQ, pQ)
+       const mE = EE.index(3);
+       return 0 === mE ? null : 1 === mE ? EE.str() : BE(EE)
```

#### 82. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1593-L1598` → after: `L974-L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L974-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L974-L977) · [Before (L1593-L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L1593-L1598)

```diff
-       let Rk = 0,
-         jk = !1;
-       for (let rk = kk.length - 1; rk >= 0; rk--) {
-         let Yk = kk.charCodeAt(rk) - 48;
-         if (0 > Yk || Yk > 9) return !1;
-         jk && (Yk *= 2, Yk > 9 && (Yk -= 9)), Rk += Yk, jk = !jk
+       return {
+         nm: EE.str(),
+         Vm: EE.str(),
+         Ym: EE.str()
```

#### 83. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1604-L1617` → after: `L982-L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L982-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L982-L986) · [Before (L1604-L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L1604-L1617)

```diff
-       const Rk = [];
-       for (let Qk = WQ.exec(kk); null !== Qk; Qk = WQ.exec(kk)) Rk.push({
-         digits: Qk[0],
-         start: Qk.index,
-         end: Qk.index + Qk[0].length
-       });
-       let jk = "",
-         rk = 0,
-         Yk = 0;
-       for (; Rk.length > Yk;) {
-         let Qk = "",
-           wk = -1;
-         for (let kk = Yk; Rk.length > kk && (Qk += Rk[kk].digits, 19 >= Qk.length); kk++) Qk.length >= 13 && Aw(Qk) && (wk = kk);
-         0 > wk ? Yk++ : (jk += kk.slice(rk, Rk[Yk].start) + pQ, rk = Rk[wk].end, Yk = wk + 1)
+       return {
+         jE: EE.str(),
+         zE: fE(EE),
+         QE: fE(EE),
+         SE: vE(EE)
```

#### 84. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1623-L1631` → after: `L990-L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L990-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L990-L991) · [Before (L1623-L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L1623-L1631)

```diff
-     function Gw(kk, Rk) {
-       try {
-         return bw(kk, Rk, {
-           ancestors: new WeakSet,
-           remainingNodes: 1e4
-         }, 0)
-       } catch (kk) {
-         return []
-       }
+     function Jm(EE) {
+       return EE.MI(om)
```

#### 85. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1634-L1713` → after: `L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L994) · [Before (L1634-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L1634-L1713)

```diff
-     function Lw(kk, Rk, jk, rk) {
-       if (0 >= jk.remainingNodes) return {
-         stringValue: jY
-       };
-       if (jk.remainingNodes--, Zj(kk)) return {
-         boolValue: kk
-       };
-       if ("bigint" == typeof kk) return function(kk, Rk) {
-         const jk = kk.toString(),
-           rk = BigInt("9223372036854775808");
-         return kk >= rk || -rk > kk ? (null == Rk || Rk.debug(`Attribute ${jk} is outside the int64 range; encoding it as a string`), {
-           stringValue: jk
-         }) : {
-           intValue: jk
-         }
-       }(kk, Rk);
- ... (64 more removed lines; see GitHub link above)
+     function Tm(EE) {
```

#### 86. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1715` → after: `L996-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L996-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L996-L999) · [Before (L1715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L1715)

```diff
-         stringValue: YY(String(kk))
+         dm: EE.str(),
+         x: EE.long(),
+         y: EE.long(),
+         z: EE.long()
```

#### 87. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1719-L1734` → after: `L1003-L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1003-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L1003-L1004) · [Before (L1719-L1734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L1719-L1734)

```diff
-     function Dw(kk, Rk, jk, rk) {
-       const Yk = [],
-         Qk = Math.min(kk.length, 1e3);
-       let wk = 0;
-       for (; Qk > wk && jk.remainingNodes > 0; wk++) try {
-         const Qk = wk in kk ? kk[wk] : void 0;
-         if (zj(Qk)) continue;
-         Yk.push(Lw(Qk, Rk, jk, rk))
-       } catch (kk) {
-         Yk.push({
-           stringValue: rY
-         })
-       }
-       return kk.length > wk && Yk.push({
-         stringValue: jY
-       }), Yk
+     function ym(EE) {
+       return EE.MI(Tm)
```

#### 88. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1737-L1764` → after: `L1007-L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1007-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L1007-L1014) · [Before (L1737-L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L1737-L1764)

```diff
-     function bw(kk, Rk, jk, rk) {
-       const Yk = [];
-       for (const Qk in kk)
-         if (Ew.call(kk, Qk)) {
-           if (!Qk) {
-             null == Rk || Rk.debug("Dropping an attribute with an empty key");
-             continue
-           }
-           if (Yk.length >= 1e3 || 0 >= jk.remainingNodes) {
-             null == Rk || Rk.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
-             break
-           }
-           try {
-             const wk = kk[Qk];
-             if (pj(wk) || nj(wk)) continue;
-             Yk.push({
- ... (12 more removed lines; see GitHub link above)
+     function bm(EE) {
+       return 0 === EE.index(2) ? null : function(EE) {
+         return {
+           oX: EE.float(),
+           JX: EE.long(),
+           TX: EE.long()
+         }
+       }(EE)
```

#### 89. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1767-L1777` → after: `L1017-L1027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1017-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L1017-L1027) · [Before (L1767-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L1767-L1777)

```diff
-     function Bw(kk, Rk, jk) {
-       return IY(IY(IY(IY({}, QY({}, kk.resourceAttributes)), {}, {
-         "service.name": kk.serviceName || "unknown_service"
-       }, kk.environment && {
-         "deployment.environment": kk.environment
-       }), kk.serviceVersion && {
-         "service.version": kk.serviceVersion
-       }), {}, {
-         "telemetry.sdk.name": Rk,
-         "telemetry.sdk.version": jk
-       })
+     function Hm(EE) {
+       return {
+         blockName: EE.str(),
+         CX: EE.bool(),
+         IX: EE.bool(),
+         cX: EE.bool(),
+         LX: EE.float(),
+         MX: EE.float(),
+         eX: EE.long(),
+         AX: bm(EE)
+       }
```

#### 90. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1781-L1785` → after: `L1030-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1030-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L1030-L1033) · [Before (L1781-L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L1781-L1785)

```diff
-     function dw(kk, Rk) {
-       const jk = QY({}, kk),
-         rk = {};
-       for (const Yk of Iw)({}).hasOwnProperty.call(jk, Yk) && (rk[Yk] = jk[Yk], delete jk[Yk]);
-       return [...Gw(jk, Rk), ...Gw(rk, Rk)]
+     function hm(EE) {
+       return 0 === EE.index(2) ? null : function(EE) {
+         return EE.MI(Hm)
+       }(EE)
```

#### 91. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1830-L1833` → after: `L1037-L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1037-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L1037-L1039) · [Before (L1830-L1833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L1830-L1833)

```diff
-       try {
-         return YY(String(kk))
-       } catch (kk) {
-         return rY
+       return {
+         UX: EE.str(),
+         DX: hm(EE)
```

#### 92. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1837-L1871` → after: `L1043-L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1043-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L1043-L1046) · [Before (L1837-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L1837-L1871)

```diff
-     function Kw(kk, Rk, jk, rk) {
-       const Yk = kk.level || "info",
-         {
-           text: Qk,
-           number: wk
-         } = Sw[Yk] || qw,
-         Tk = function() {
-           let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
-           return String(kk) + "000000"
-         }(Fj(rk) ? rk : void 0),
-         ck = {};
-       Rk.distinctId && (ck.posthogDistinctId = Rk.distinctId), Rk.sessionId && (ck.sessionId = Rk.sessionId), Rk.windowId && (ck["window.id"] = Rk.windowId), zj(Rk.sessionStartTimestamp) || (ck.sessionStartTimestamp = String(Rk.sessionStartTimestamp)), zj(Rk.lastActivityTimestamp … [truncated]
-       const yk = IY({}, ck),
-         Uk = kk.attributes;
-       if (Uk) {
-         let kk = [];
- ... (19 more removed lines; see GitHub link above)
+     function zm(EE) {
+       return {
+         blockName: EE.str(),
+         frequency: EE.float()
```

#### 93. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1886-L1887` → after: `L1050-L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1050-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L1050-L1051) · [Before (L1886-L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L1886-L1887)

```diff
-     function aw(kk, Rk, jk) {
-       return Bw(kk, Rk, jk)
+     function Qm(EE) {
+       return EE.MI(zm)
```

#### 94. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1890` → after: `L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L1054) · [Before (L1890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L1890)

```diff
-     function pw(kk, Rk, jk, rk) {
+     function Sm(EE) {
```

#### 95. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1892-L1922` → after: `L1056-L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1056-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L1056-L1059) · [Before (L1892-L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L1892-L1922)

```diff
-         resourceLogs: [{
-           resource: {
-             attributes: dw(Rk)
-           },
-           scopeLogs: [{
-             scope: {
-               name: jk,
-               version: rk
-             },
-             logRecords: kk
-           }]
-         }]
-       }
-     }
-     var zw = class {
-       constructor(kk) {
- ... (15 more removed lines; see GitHub link above)
+         HX: EE.str(),
+         hX: EE.str(),
+         frequency: EE.float(),
+         jX: Qm(EE)
```

#### 96. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2077` → after: `L1064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L1064) · [Before (L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L2077)

```diff
-       return String(kk) + "000000"
+       return EE.MI(Sm)
```

#### 97. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2080-L2329` → after: `L1067-L1074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1067-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L1067-L1074) · [Before (L2080-L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L2080-L2329)

```diff
-     function Xw(kk, Rk, jk, rk) {
-       let Yk = "";
-       return rk && (Yk = Object.keys(rk).sort().map((kk => `${JSON.stringify(kk)}:${JSON.stringify(rk[kk])}`)).join(",")), `${kk}\0${Rk}\0${null!=jk?jk:""}\0${Yk}`
-     }
-     var xw = class {
-       constructor(kk, Rk, jk) {
-         this._instance = kk, this._config = Rk, this._logger = jk, this._series = new Map, this._flushTimer = new zw((() => this.flush().catch((kk => {
-           this._logger.error("Metrics flush failed:", kk)
-         })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new TY, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
-       }
-       count(kk) {
-         let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           jk = arguments.length > 2 ? arguments[2] : void 0;
-         this._capture({
-           name: kk,
-           type: "count",
- ... (234 more removed lines; see GitHub link above)
+     function sm(EE) {
+       return {
+         blockName: EE.str(),
+         radius: EE.long(),
+         iX: EE.long(),
+         mX: EE.long(),
+         XX: EE.long(),
+         sX: EE.float()
```

#### 98. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2381-L2386` → after: `L1078-L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1078-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L1078-L1079) · [Before (L2381-L2386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L2381-L2386)

```diff
-     function iw(kk, Rk) {
-       if (!zj(kk))
-         if (dj(kk)) kk.forEach(Rk);
-         else if ((kk => kk instanceof FormData)(kk)) kk.forEach(((kk, jk) => Rk(kk, jk)));
-       else
-         for (const jk in kk) Bj.call(kk, jk) && Rk(kk[jk], jk)
+     function Rm(EE) {
+       return EE.MI(sm)
```

#### 99. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2396-L2400` → after: `L1083-L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1083-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L1083-L1091) · [Before (L2396-L2400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L2396-L2400)

```diff
-       const Rk = Object.keys(kk);
-       let jk = Rk.length;
-       const rk = new Array(jk);
-       for (; jk--;) rk[jk] = [Rk[jk], kk[Rk[jk]]];
-       return rk
+       return {
+         mX: EE.long(),
+         XX: EE.long(),
+         uX: EE.long(),
+         OX: EE.bool(),
+         pX: jm(EE),
+         yX: im(EE),
+         QX: Rm(EE)
+       }
```

#### 100. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2420-L2424` → after: `L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L1095) · [Before (L2420-L2424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L2420-L2424)

```diff
-       const Rk = IY({}, kk);
-       for (const jk of ["name", "message", "stack", "cause", "errors"]) try {
-         jk in kk && (Rk[jk] = kk[jk])
-       } catch (kk) {}
-       return Rk
+       return EE.MI(Bm)
```

#### 101. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2429-L2434` → after: `L1099-L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1099-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L1099-L1104) · [Before (L2429-L2434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L2429-L2434)

```diff
-       const Rk = null == kk ? void 0 : kk.hostname;
-       if (!Kj(Rk)) return !1;
-       const jk = Rk.split(".").slice(-2).join(".");
-       for (const rk of hw)
-         if (jk === rk) return !1;
-       return !0
+       return 0 === EE.index(2) ? null : function(EE) {
+         return {
+           name: EE.str(),
+           KX: fE(EE)
+         }
+       }(EE)
```

#### 102. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2437-L2445` → after: `L1107-L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1107-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L1107-L1113) · [Before (L2437-L2445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L2437-L2445)

```diff
-     function ew(kk, Rk, jk, rk) {
-       const {
-         capture: Yk = !1,
-         passive: Qk = !0
-       } = null != rk ? rk : {};
-       null == kk || kk.addEventListener(Rk, jk, {
-         capture: Yk,
-         passive: Qk
-       })
+     function gm(EE) {
+       return 0 === EE.index(2) ? null : function(EE) {
+         return {
+           terrain: Km(EE),
+           gX: Rm(EE)
+         }
+       }(EE)
```
