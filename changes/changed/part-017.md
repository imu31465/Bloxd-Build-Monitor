# Changed — Bundle Modifications Report (Part 017 / 080)

- **Updated at**: `2026-12-17T01:00 JST`
- **Part**: `17 / 80` (**287** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 016](part-016.md) · [Part 018 →](part-018.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/337.js` (f5x29.8b65fa83 → kqlyxh.90a31328 · continued)

- **File**: `bundles/bloxd.io/chunks/js/337.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557)

#### 1. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L5-L8395` → after: `L4-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/337.js#L4-L19) · [Before (L5-L8395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/337.js#L5-L8395)

```diff
-   43765: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => Tx,
-       d: () => ix,
-       f: () => mx,
-       j: () => tu
-     });
-     var kD, sD = Object.defineProperty,
-       UD = (DD, JD, FD) => ((DD, JD, FD) => JD in DD ? sD(DD, JD, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: FD
-       }) : DD[JD] = FD)(DD, "symbol" !== typeof JD ? JD + "" : JD, FD),
-       xD = Object.defineProperty,
-       dD = (DD, JD, FD) => ((DD, JD, FD) => JD in DD ? xD(DD, JD, {
- ... (8375 more removed lines; see GitHub link above)
+   43091: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       getBlockFaces: () => kI,
+       getBlockTextureUrl: () => eI,
+       getIngameIconUrl: () => LI,
+       getItemIconUrl: () => DI,
+       getItemTextureUrl: () => PI,
+       getParticleTextureUrl: () => XI
+     });
+     var pI = iI(13073),
+       rI = iI(43099),
+       mI = iI(12984),
+       EI = iI(6179);
+     const gI = new Set,
+       wI = new Set;
+     let MI = null;
```

#### 2. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L8397-L8452` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/337.js#L21-L24) · [Before (L8397-L8452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/337.js#L8397-L8452)

```diff
-     function yd(DD, JD, FD) {
-       if (DD instanceof Array) return DD.map((DD => yd(DD, JD, FD)));
-       if (null === DD) return DD;
-       if (DD instanceof Float32Array || DD instanceof Float64Array || DD instanceof Int32Array || DD instanceof Uint32Array || DD instanceof Uint8Array || DD instanceof Uint16Array || DD instanceof Int16Array || DD instanceof Int8Array || DD instanceof Uint8ClampedArray) {
-         return {
-           rr_type: DD.constructor.name,
-           args: [Object.values(DD)]
-         }
-       }
-       if (DD instanceof ArrayBuffer) {
-         return {
-           rr_type: DD.constructor.name,
-           base64: function(DD) {
-             var JD, FD = new Uint8Array(DD),
-               kD = FD.length,
-               sD = "";
- ... (40 more removed lines; see GitHub link above)
+     function uI(II) {
+       gI.has(II) || (gI.add(II), wI.add(II), MI ??= setTimeout((() => {
+         console.warn(`Docs gallery: no default texture for ${wI.size} names`, [...wI]), wI.clear(), MI = null
+       }), 1e3))
```

#### 3. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L8460-L8461` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/337.js#L27) · [Before (L8460-L8461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/337.js#L8460-L8461)

```diff
-     function Gd(DD, JD, FD, kD) {
-       const sD = [];
+     function xI(II, JI) {
```

#### 4. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L8463-L8481` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/337.js#L29) · [Before (L8463-L8481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/337.js#L8463-L8481)

```diff
-         const UD = AU(DD.HTMLCanvasElement.prototype, "getContext", (function(DD) {
-           return function(sD) {
-             for (var UD = arguments.length, xD = new Array(UD > 1 ? UD - 1 : 0), dD = 1; dD < UD; dD++) xD[dD - 1] = arguments[dD];
-             if (!zx(this, JD, FD, !0)) {
-               const DD = function(DD) {
-                 return "experimental-webgl" === DD ? "webgl" : DD
-               }(sD);
-               if ("__context" in this || (this.__context = DD), kD && ["webgl", "webgl2"].includes(DD))
-                 if (xD[0] && "object" === typeof xD[0]) {
-                   const DD = xD[0];
-                   DD.preserveDrawingBuffer || (DD.preserveDrawingBuffer = !0)
-                 } else xD.splice(0, 1, {
-                   preserveDrawingBuffer: !0
-                 })
-             }
-             return DD.apply(this, [sD, ...xD])
- ... (3 more removed lines; see GitHub link above)
+         return (0, mI.getDefaultTexture)(II, JI).url
```

#### 5. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L8483` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/337.js#L31) · [Before (L8483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/337.js#L8483)

```diff
-         console.error("failed to patch HTMLCanvasElement.prototype.getContext")
+         return uI(II), null
```

#### 6. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L8534-L8808` → after: `L36-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L36-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/337.js#L36-L38) · [Before (L8534-L8808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/337.js#L8534-L8808)

```diff
-       let JD;
-       try {
-         if (JD = Sd && (self.URL || self.webkitURL).createObjectURL(Sd), !JD) throw "";
-         const FD = new Worker(JD, {
-           name: null == DD ? void 0 : DD.name
-         });
-         return FD.addEventListener("error", (() => {
-           (self.URL || self.webkitURL).revokeObjectURL(JD)
-         })), FD
-       } catch (FD) {
-         return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(Ld), {
-           name: null == DD ? void 0 : DD.name
-         })
-       } finally {
-         JD && (self.URL || self.webkitURL).revokeObjectURL(JD)
-       }
- ... (259 more removed lines; see GitHub link above)
+       var JI, iI;
+       const mI = rI.l[II];
+       if (!mI || mI.itemTexture || !mI.textureInfo) return null;
```

#### 7. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L8810-L9446` → after: `L40-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L40-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/337.js#L40-L50) · [Before (L8810-L9446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/337.js#L8810-L9446)

```diff
-         emit: JD,
-         checkoutEveryNms: FD,
-         checkoutEveryNth: kD,
-         blockClass: sD = "rr-block",
-         blockSelector: UD = null,
-         ignoreClass: xD = "rr-ignore",
-         ignoreSelector: dD = null,
-         maskTextClass: uD = "rr-mask",
-         maskTextSelector: pD = null,
-         inlineStylesheet: zD = !0,
-         maskAllInputs: jD,
-         maskInputOptions: tD,
-         slimDOMOptions: eD,
-         maskInputFn: yD,
-         maskTextFn: hD,
-         hooks: rD,
- ... (621 more removed lines; see GitHub link above)
+         textureInfo: gI,
+         texturePerSide: wI
+       } = mI, MI = II => {
+         return "string" === typeof(JI = wI && Array.isArray(gI) ? gI[wI[II]] : gI) ? xI(JI, EI.g.BLOCK) : JI && "object" === typeof JI && "animTextures" in JI ? xI((0, pI.i)(JI), EI.g.BLOCK) : null;
+         var JI
+       }, uI = MI(2);
+       return uI ? {
+         top: uI,
+         left: null !== (JI = MI(4)) && void 0 !== JI ? JI : uI,
+         right: null !== (iI = MI(0)) && void 0 !== iI ? iI : uI
+       } : null
```

#### 8. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L9455` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/337.js#L54) · [Before (L9455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/337.js#L9455)

```diff
-       return void 0 === DD ? [] : [].concat(DD)
+       return xI(II.replace(/\.png$/, ""), EI.g.BLOCK)
```

#### 9. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L9459-L9471` → after: `L58-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L58-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/337.js#L58-L60) · [Before (L9459-L9471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/337.js#L9459-L9471)

```diff
-       return {
-         type: "xstate.assign",
-         assignment: DD
-       }
-     }
- 
-     function gd(DD, JD) {
-       return "string" == typeof(DD = "string" == typeof DD && JD && JD[DD] ? JD[DD] : DD) ? {
-         type: DD
-       } : "function" == typeof DD ? {
-         type: DD.name,
-         exec: DD
-       } : DD
+       var JI;
+       const iI = rI.l[II];
+       return xI(null !== (JI = null === iI || void 0 === iI ? void 0 : iI.itemTexture) && void 0 !== JI ? JI : "string" === typeof(null === iI || void 0 === iI ? void 0 : iI.textureInfo) ? iI.textureInfo : II, EI.g.ITEM)
```

#### 10. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L9475-L9477` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/337.js#L64-L65) · [Before (L9475-L9477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/337.js#L9475-L9477)

```diff
-       return function(JD) {
-         return DD === JD
-       }
+       var JI, iI;
+       return rI.l[II] ? null !== (JI = null === (iI = kI(II)) || void 0 === iI ? void 0 : iI.top) && void 0 !== JI ? JI : PI(II) : null
```

#### 11. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L9481-L9603` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/337.js#L69) · [Before (L9481-L9603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/337.js#L9481-L9603)

```diff
-       return "string" == typeof DD ? {
-         type: DD
-       } : DD
-     }
- 
-     function ld(DD, JD) {
-       return {
-         value: DD,
-         context: JD,
-         actions: [],
-         changed: !1,
-         matches: vd(DD)
-       }
-     }
- 
-     function Od(DD, JD, FD) {
- ... (107 more removed lines; see GitHub link above)
+       return xI(II, EI.g.ICON)
```

#### 12. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L9919-L10106` → after: `L74-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L74-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/337.js#L74-L76) · [Before (L9919-L10106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/337.js#L9919-L10106)

```diff
-         const DD = UD.get(JD) || FD,
-           dD = "commands" in DD ? DD.commands : [DD];
-         if ([Ex.WebGL, Ex.WebGL2].includes(FD.type)) {
-           for (let DD = 0; DD < dD.length; DD++) {
-             const JD = dD[DD];
-             await ku({
-               mutation: JD,
-               type: FD.type,
-               target: kD,
-               imageMap: sD,
-               errorHandler: xD
-             })
-           }
-           return
-         }
-         await async function(DD) {
- ... (172 more removed lines; see GitHub link above)
+         return iI(6364)(`./${II}.png`)
+       } catch {
+         return uI(II), null
```

#### 13. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L10109-L11240` → after: `L79-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L79-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/337.js#L79-L240) · [Before (L10109-L11240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/337.js#L10109-L11240)

```diff
- 
-     function xu(DD, JD) {
-       if ("DIALOG" !== DD.nodeName || DD instanceof kU) return;
-       const FD = DD,
-         kD = FD.open,
-         sD = kD && FD.matches("dialog:modal"),
-         UD = FD.getAttribute("rr_open_mode"),
-         xD = "string" === typeof(null == JD ? void 0 : JD.attributes.open) || "string" === typeof FD.getAttribute("open"),
-         dD = "modal" === UD;
-       kD && !(sD && "non-modal" === UD || !sD && dD) || (FD.isConnected ? (kD && FD.close(), xD && (dD ? FD.showModal() : FD.show())) : console.warn("dialog is not attached to the dom", FD))
-     }
- 
-     function du(DD, JD) {
-       if ("DIALOG" !== DD.nodeName || DD instanceof kU) return;
-       const FD = DD;
-       FD.isConnected ? null === JD.attributes.open && (FD.removeAttribute("open"), FD.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", FD)
- ... (1116 more removed lines; see GitHub link above)
+   },
+   43125: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => pI
+     });
+     const pI = {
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
+ ... (146 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/338.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/338.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07)

#### 1. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/338.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/338.js#L5)

```diff
-   43775: (DD, JD, FD) => {
+   43144: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7-L24` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/338.js#L6) · [Before (L7-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/338.js#L7-L24)

```diff
-       FirebaseError: () => kD.b,
-       SDK_VERSION: () => kD.e,
-       _DEFAULT_ENTRY_NAME: () => kD.h,
-       oN: () => kD.l,
-       _addOrOverwriteComponent: () => kD.m,
-       _apps: () => kD.q,
-       _clearComponents: () => kD.u,
-       _components: () => kD.v,
-       _getProvider: () => kD.y,
-       _registerComponent: () => kD.z,
-       _removeServiceInstance: () => kD.D,
-       deleteApp: () => kD.H,
-       getApp: () => kD.O,
-       getApps: () => kD.L,
-       initializeApp: () => kD.P,
-       onLog: () => kD.T,
- ... (2 more removed lines; see GitHub link above)
+       playDocsSound: () => wI
```

#### 3. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L26-L27` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/338.js#L8-L74) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/338.js#L26-L27)

```diff
-     var kD = FD(43784);
-     (0, kD.W)("firebase", "9.23.0", "app")
+     var pI = iI(7927),
+       rI = iI(12961),
+       mI = iI(1574),
+       EI = iI(12952);
+     const gI = new Map;
+ 
+     function wI(II, JI, iI, wI, MI) {
+       let uI, xI = 0;
+       if (JI) uI = new pI.Howl({
+         src: [`${mI.clientSideServerUrls.staticUrl}/sounds/music/${II}.mp3`],
+         html5: !0,
+         volume: iI
+       });
+       else {
+         const JI = (0, rI.w)(II);
+         xI = JI.ms / 1e3, uI = gI.get(II), uI || (uI = new pI.Howl({
+ ... (51 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/339.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/339.js` (91 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2)

#### 1. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L1)

```diff
- /*! For license information please see f5x29.339.f4dba512.chunk.js.LICENSE.txt */
+ /*! For license information please see kqlyxh.339.0d255c2d.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L5-L208` → after: `L5-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L5-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L5-L7) · [Before (L5-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L5-L208)

```diff
-   43793: (DD, JD, FD) => {
-     FD.d(JD, {
-       A: () => jD,
-       C: () => zD,
-       F: () => tD,
-       I: () => RD,
-       J: () => yD,
-       N: () => rD,
-       Q: () => cD,
-       T: () => BD,
-       X: () => LD,
-       Y: () => hD,
-       _: () => GD,
-       cb: () => bD,
-       d: () => eD,
-       db: () => VD,
- ... (188 more removed lines; see GitHub link above)
+   46011: II => {
+     II.exports = function(II) {
+       return null != II && null != II.constructor && "function" === typeof II.constructor.isBuffer && II.constructor.isBuffer(II)
```

#### 3. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L211-L212` → after: `L33-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L33-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L33-L38) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L211-L212)

```diff
-     function GD() {
-       return "object" === typeof navigator && "ReactNative" === navigator.product
+     function uI(II) {
+       if (II) {
+         var JI = II.length || II.byteLength,
+           iI = pI.log2(JI);
+         wI[iI].push(II)
+       }
```

#### 4. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L215-L217` → after: `L41-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L41-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L41-L45) · [Before (L215-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L215-L217)

```diff
-     function BD() {
-       const DD = yD();
-       return DD.indexOf("MSIE ") >= 0 || DD.indexOf("Trident/") >= 0
+     function xI(II) {
+       II = pI.nextPow2(II);
+       var JI = pI.log2(II),
+         iI = wI[JI];
+       return iI.length > 0 ? iI.pop() : new ArrayBuffer(II)
```

#### 5. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L220-L225` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L48-L49) · [Before (L220-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L220-L225)

```diff
-     function LD() {
-       try {
-         return "object" === typeof indexedDB
-       } catch (DD) {
-         return !1
-       }
+     function kI(II) {
+       return new Uint8Array(xI(II), 0, II)
```

#### 6. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L228-L245` → after: `L52-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L52-L53) · [Before (L228-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L228-L245)

```diff
-     function SD() {
-       return new Promise(((DD, JD) => {
-         try {
-           let FD = !0;
-           const kD = "validate-browser-context-for-indexeddb-analytics-module",
-             sD = self.indexedDB.open(kD);
-           sD.onsuccess = () => {
-             sD.result.close(), FD || self.indexedDB.deleteDatabase(kD), DD(!0)
-           }, sD.onupgradeneeded = () => {
-             FD = !1
-           }, sD.onerror = () => {
-             var DD;
-             JD((null === (DD = sD.error) || void 0 === DD ? void 0 : DD.message) || "")
-           }
-         } catch (FD) {
-           JD(FD)
- ... (2 more removed lines; see GitHub link above)
+     function eI(II) {
+       return new Uint16Array(xI(2 * II), 0, II)
```

#### 7. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L248-L272` → after: `L56-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L56-L57) · [Before (L248-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L248-L272)

```diff
-     function fD() {
-       return !("undefined" === typeof navigator || !navigator.cookieEnabled)
-     }
-     class nD extends Error {
-       constructor(DD, JD, FD) {
-         super(JD), this.code = DD, this.customData = FD, this.name = "FirebaseError", Object.setPrototypeOf(this, nD.prototype), Error.captureStackTrace && Error.captureStackTrace(this, qD.prototype.create)
-       }
-     }
-     class qD {
-       constructor(DD, JD, FD) {
-         this.service = DD, this.serviceName = JD, this.errors = FD
-       }
-       create(DD) {
-         const JD = (arguments.length <= 1 ? void 0 : arguments[1]) || {},
-           FD = `${this.service}/${DD}`,
-           kD = this.errors[DD],
- ... (9 more removed lines; see GitHub link above)
+     function PI(II) {
+       return new Uint32Array(xI(4 * II), 0, II)
```

#### 8. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L277-L279` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L61) · [Before (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L277-L279)

```diff
-       for (const JD in DD)
-         if (Object.prototype.hasOwnProperty.call(DD, JD)) return !1;
-       return !0
+       return new Int8Array(xI(II), 0, II)
```

#### 9. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L282-L296` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L64-L65) · [Before (L282-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L282-L296)

```diff
-     function CD(DD, JD) {
-       if (DD === JD) return !0;
-       const FD = Object.keys(DD),
-         kD = Object.keys(JD);
-       for (const sD of FD) {
-         if (!kD.includes(sD)) return !1;
-         const FD = DD[sD],
-           UD = JD[sD];
-         if (ZD(FD) && ZD(UD)) {
-           if (!CD(FD, UD)) return !1
-         } else if (FD !== UD) return !1
-       }
-       for (const sD of kD)
-         if (!FD.includes(sD)) return !1;
-       return !0
+     function LI(II) {
+       return new Int16Array(xI(2 * II), 0, II)
```

#### 10. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L300` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L69) · [Before (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L300)

```diff
-       return null !== DD && "object" === typeof DD
+       return new Int32Array(xI(4 * II), 0, II)
```

#### 11. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L304-L308` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L73) · [Before (L304-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L304-L308)

```diff
-       const JD = [];
-       for (const [FD, kD] of Object.entries(DD)) Array.isArray(kD) ? kD.forEach((DD => {
-         JD.push(encodeURIComponent(FD) + "=" + encodeURIComponent(DD))
-       })) : JD.push(encodeURIComponent(FD) + "=" + encodeURIComponent(kD));
-       return JD.length ? "&" + JD.join("&") : ""
+       return new Float32Array(xI(4 * II), 0, II)
```

#### 12. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L312-L318` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L77) · [Before (L312-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L312-L318)

```diff
-       const JD = {};
-       return DD.replace(/^\?/, "").split("&").forEach((DD => {
-         if (DD) {
-           const [FD, kD] = DD.split("=");
-           JD[decodeURIComponent(FD)] = decodeURIComponent(kD)
-         }
-       })), JD
+       return new Float64Array(xI(8 * II), 0, II)
```

#### 13. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L322-L325` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L81) · [Before (L322-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L322-L325)

```diff
-       const JD = DD.indexOf("?");
-       if (!JD) return "";
-       const FD = DD.indexOf("#", JD);
-       return DD.substring(JD, FD > 0 ? FD : void 0)
+       return EI ? new Uint8ClampedArray(xI(II), 0, II) : kI(II)
```

#### 14. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L328-L330` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L84-L85) · [Before (L328-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L328-L330)

```diff
-     function iD(DD, JD) {
-       const FD = new mD(DD, JD);
-       return FD.subscribe.bind(FD)
+     function ZI(II) {
+       return new DataView(xI(II), 0, II)
```

#### 15. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L332-L389` → after: `L87-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L87-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L87-L93) · [Before (L332-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L332-L389)

```diff
-     class mD {
-       constructor(DD, JD) {
-         this.observers = [], this.unsubscribes = [], this.observerCount = 0, this.task = Promise.resolve(), this.finalized = !1, this.onNoObservers = JD, this.task.then((() => {
-           DD(this)
-         })).catch((DD => {
-           this.error(DD)
-         }))
-       }
-       next(DD) {
-         this.forEachObserver((JD => {
-           JD.next(DD)
-         }))
-       }
-       error(DD) {
-         this.forEachObserver((JD => {
-           JD.error(DD)
- ... (42 more removed lines; see GitHub link above)
+     JI.free = function(II) {
+       if (mI(II)) MI[pI.log2(II.length)].push(II);
+       else {
+         if ("[object ArrayBuffer]" !== Object.prototype.toString.call(II) && (II = II.buffer), !II) return;
+         var JI = II.length || II.byteLength,
+           iI = 0 | pI.log2(JI);
+         wI[iI].push(II)
```

#### 16. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L391-L394` → after: `L95-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L95-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L95-L128) · [Before (L391-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L391-L394)

```diff
-       close(DD) {
-         this.finalized || (this.finalized = !0, void 0 !== DD && (this.finalError = DD), this.task.then((() => {
-           this.observers = void 0, this.onNoObservers = void 0
-         })))
+     }, JI.freeUint8 = JI.freeUint16 = JI.freeUint32 = JI.freeInt8 = JI.freeInt16 = JI.freeInt32 = JI.freeFloat32 = JI.freeFloat = JI.freeFloat64 = JI.freeDouble = JI.freeUint8Clamped = JI.freeDataView = function(II) {
+       uI(II.buffer)
+     }, JI.freeArrayBuffer = uI, JI.freeBuffer = function(II) {
+       MI[pI.log2(II.length)].push(II)
+     }, JI.malloc = function(II, JI) {
+       if (void 0 === JI || "arraybuffer" === JI) return xI(II);
+       switch (JI) {
+         case "uint8":
+           return kI(II);
+         case "uint16":
+           return eI(II);
+         case "uint32":
+           return PI(II);
+         case "int8":
+           return DI(II);
+         case "int16":
+ ... (18 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L397-L410` → after: `L134-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L134-L135) · [Before (L397-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L397-L410)

```diff
- 
-     function KD() {}
-     const ED = 1e3,
-       YD = 2,
-       MD = 144e5,
-       ND = .5;
- 
-     function aD(DD) {
-       let JD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : YD;
-       const FD = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ED) * Math.pow(JD, DD),
-         kD = Math.round(ND * FD * (Math.random() - .5) * 2);
-       return Math.min(MD, FD + kD)
-     }
- 
+   },
+   45999: (II, JI) => {
```

#### 18. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L412` → after: `L137-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L137-L138) · [Before (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L412)

```diff
-       return DD && DD._delegate ? DD._delegate : DD
+       var JI = 32;
+       return (II &= -II) && JI--, 65535 & II && (JI -= 16), 16711935 & II && (JI -= 8), 252645135 & II && (JI -= 4), 858993459 & II && (JI -= 2), 1431655765 & II && (JI -= 1), JI
```

#### 19. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L414-L455` → after: `L140-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L140-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L140-L163) · [Before (L414-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L414-L455)

```diff
-   },
-   43784: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => UD.i,
-       e: () => jJ,
-       h: () => WD,
-       l: () => FJ,
-       m: () => kJ,
-       q: () => DJ,
-       u: () => dJ,
-       v: () => JJ,
-       y: () => UJ,
-       z: () => sJ,
-       D: () => xJ,
-       H: () => hJ,
-       O: () => eJ,
- ... (26 more removed lines; see GitHub link above)
+     JI.INT_BITS = 32, JI.INT_MAX = 2147483647, JI.INT_MIN = -1 << 31, JI.sign = function(II) {
+       return (II > 0) - (II < 0)
+     }, JI.abs = function(II) {
+       var JI = II >> 31;
+       return (II ^ JI) - JI
+     }, JI.min = function(II, JI) {
+       return JI ^ (II ^ JI) & -(II < JI)
+     }, JI.max = function(II, JI) {
+       return II ^ (II ^ JI) & -(II < JI)
+     }, JI.isPow2 = function(II) {
+       return !(II & II - 1) && !!II
+     }, JI.log2 = function(II) {
+       var JI, iI;
+       return JI = (II > 65535) << 4, JI |= iI = ((II >>>= JI) > 255) << 3, JI |= iI = ((II >>>= iI) > 15) << 2, (JI |= iI = ((II >>>= iI) > 3) << 1) | (II >>>= iI) >> 1
+     }, JI.log10 = function(II) {
+       return II >= 1e9 ? 9 : II >= 1e8 ? 8 : II >= 1e7 ? 7 : II >= 1e6 ? 6 : II >= 1e5 ? 5 : II >= 1e4 ? 4 : II >= 1e3 ? 3 : II >= 100 ? 2 : II >= 10 ? 1 : 0
+ ... (8 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L457-L468` → after: `L165-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L165-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L165-L172) · [Before (L457-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L457-L468)

```diff
- 
-     function yD(DD) {
-       return DD !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (dD || (dD = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(DD) ? function() {
-         for (var JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
-         return DD.apply(GD(this), FD), rD(uD.get(this))
-       } : function() {
-         for (var JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
-         return rD(DD.apply(GD(this), FD))
-       } : function(JD) {
-         for (var FD = arguments.length, kD = new Array(FD > 1 ? FD - 1 : 0), sD = 1; sD < FD; sD++) kD[sD - 1] = arguments[sD];
-         const UD = DD.call(GD(this), JD, ...kD);
-         return zD.set(UD, JD.sort ? JD.sort() : [JD]), rD(UD)
+     var pI = new Array(256);
+     ! function(II) {
+       for (var JI = 0; JI < 256; ++JI) {
+         var iI = JI,
+           pI = JI,
+           rI = 7;
+         for (iI >>>= 1; iI; iI >>>= 1) pI <<= 1, pI |= 1 & iI, --rI;
+         II[JI] = pI << rI & 255
```

#### 21. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L471-L488` → after: `L188-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L188-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L188-L202) · [Before (L471-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L471-L488)

```diff
- 
-     function hD(DD) {
-       return "function" === typeof DD ? yD(DD) : (DD instanceof IDBTransaction && function(DD) {
-         if (pD.has(DD)) return;
-         const JD = new Promise(((JD, FD) => {
-           const kD = () => {
-               DD.removeEventListener("complete", sD), DD.removeEventListener("error", UD), DD.removeEventListener("abort", UD)
-             },
-             sD = () => {
-               JD(), kD()
-             },
-             UD = () => {
-               FD(DD.error || new DOMException("AbortError", "AbortError")), kD()
-             };
-           DD.addEventListener("complete", sD), DD.addEventListener("error", UD), DD.addEventListener("abort", UD)
-         }));
- ... (2 more removed lines; see GitHub link above)
+   },
+   45991: (II, JI, iI) => {
+     II.exports = function(II, JI, iI) {
+       switch (arguments.length) {
+         case 1:
+           return pI = [], MI(rI = II, rI, uI, !0), pI;
+         case 2:
+           return "function" === typeof JI ? MI(II, II, JI, !0) : function(II, JI) {
+             return pI = [], MI(II, JI, uI, !1), pI
+           }(II, JI);
+         case 3:
+           return MI(II, JI, iI, !1);
+         default:
+           throw new Error("box-intersect: Invalid arguments")
+       }
```

#### 22. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L490-L517` → after: `L204-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L204-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L204-L207) · [Before (L490-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L490-L517)

```diff
-     }
- 
-     function rD(DD) {
-       if (DD instanceof IDBRequest) return function(DD) {
-         const JD = new Promise(((JD, FD) => {
-           const kD = () => {
-               DD.removeEventListener("success", sD), DD.removeEventListener("error", UD)
-             },
-             sD = () => {
-               JD(rD(DD.result)), kD()
-             },
-             UD = () => {
-               FD(DD.error), kD()
-             };
-           DD.addEventListener("success", sD), DD.addEventListener("error", UD)
-         }));
- ... (12 more removed lines; see GitHub link above)
+     };
+     var pI, rI = iI(45997),
+       mI = iI(46019),
+       EI = iI(46026);
```

#### 23. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L520-L532` → after: `L210-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L210-L212) · [Before (L520-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L520-L532)

```diff
-       if (!(DD instanceof IDBDatabase) || JD in DD || "string" !== typeof JD) return;
-       if (SD.get(JD)) return SD.get(JD);
-       const FD = JD.replace(/FromIndex$/, ""),
-         kD = JD !== FD,
-         sD = LD.includes(FD);
-       if (!(FD in (kD ? IDBIndex : IDBObjectStore).prototype) || !sD && !BD.includes(FD)) return;
-       const UD = async function(DD) {
-         const JD = this.transaction(DD, sD ? "readwrite" : "readonly");
-         let UD = JD.store;
-         for (var xD = arguments.length, dD = new Array(xD > 1 ? xD - 1 : 0), uD = 1; uD < xD; uD++) dD[uD - 1] = arguments[uD];
-         return kD && (UD = UD.index(dD.shift())), (await Promise.all([UD[FD](...dD), sD && JD.done]))[0]
-       };
-       return SD.set(JD, UD), UD
+       for (var iI = 0; iI < II; ++iI)
+         if (!(JI[iI] <= JI[iI + II])) return !0;
+       return !1
```

#### 24. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L534-L541` → after: `L214-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L214-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L214-L221) · [Before (L534-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L534-L541)

```diff
-     eD = (DD => ({
-       ...DD,
-       get: (JD, FD, kD) => fD(JD, FD) || DD.get(JD, FD, kD),
-       has: (JD, FD) => !!fD(JD, FD) || DD.has(JD, FD)
-     }))(eD);
-     class nD {
-       constructor(DD) {
-         this.container = DD
+ 
+     function wI(II, JI, iI, pI) {
+       for (var rI = 0, mI = 0, EI = 0, wI = II.length; EI < wI; ++EI) {
+         var MI = II[EI];
+         if (!gI(JI, MI)) {
+           for (var uI = 0; uI < 2 * JI; ++uI) iI[rI++] = MI[uI];
+           pI[mI++] = EI
+         }
```

#### 25. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L543-L613` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L223-L224) · [Before (L543-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L543-L613)

```diff
-       getPlatformInfoString() {
-         return this.container.getProviders().map((DD => {
-           if (function(DD) {
-               const JD = DD.getComponent();
-               return "VERSION" === (null === JD || void 0 === JD ? void 0 : JD.type)
-             }(DD)) {
-             const JD = DD.getImmediate();
-             return `${JD.library}/${JD.version}`
-           }
-           return null
-         })).filter((DD => DD)).join(" ")
-       }
-     }
-     const qD = "@firebase/app",
-       ID = "0.9.13",
-       cD = new sD.e("@firebase/app"),
- ... (55 more removed lines; see GitHub link above)
+       return mI
+     }
```

#### 26. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L615-L619` → after: `L226-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L226-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L226-L244) · [Before (L615-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L615-L619)

```diff
-     function FJ(DD, JD) {
-       try {
-         DD.container.fW(JD)
-       } catch (FD) {
-         cD.debug(`Component ${JD.name} failed to register with FirebaseApp ${DD.name}`, FD)
+     function MI(II, JI, iI, pI) {
+       var gI = II.length,
+         MI = JI.length;
+       if (!(gI <= 0 || MI <= 0)) {
+         var uI = II[0].length >>> 1;
+         if (!(uI <= 0)) {
+           var xI, kI = rI.mallocDouble(2 * uI * gI),
+             eI = rI.mallocInt32(gI);
+           if ((gI = wI(II, uI, kI, eI)) > 0) {
+             if (1 === uI && pI) mI.init(gI), xI = mI.sweepComplete(uI, iI, 0, gI, kI, eI, 0, gI, kI, eI);
+             else {
+               var PI = rI.mallocDouble(2 * uI * MI),
+                 DI = rI.mallocInt32(MI);
+               (MI = wI(JI, uI, PI, DI)) > 0 && (mI.init(gI + MI), xI = 1 === uI ? mI.sweepBipartite(uI, iI, 0, gI, kI, eI, 0, MI, PI, DI) : EI(uI, iI, pI, gI, kI, eI, MI, PI, DI), rI.free(PI), rI.free(DI))
+             }
+             rI.free(kI), rI.free(eI)
+ ... (3 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L624` → after: `L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L249) · [Before (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L624)

```diff
-       DD.container.addOrOverwriteComponent(JD)
+       pI.push([II, JI])
```

#### 28. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L628-L633` → after: `L266-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L266-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L266-L270) · [Before (L628-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L628-L633)

```diff
-       const JD = DD.name;
-       if (JJ.has(JD)) return cD.debug(`There were multiple attempts to register component ${JD}.`), !1;
-       JJ.set(JD, DD);
-       for (const FD of DJ.values()) FJ(FD, DD);
-       return !0
-     }
+       var JI = "bruteForce" + (II ? "Full" : "Partial"),
+         pI = [],
+         EI = kI.slice();
+       II || EI.splice(3, 0, rI);
+       var gI = ["function " + JI + "(" + EI.join() + "){"];
```

#### 29. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L635-L639` → after: `L272-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L272-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L272-L287) · [Before (L635-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L635-L639)

```diff
-     function UJ(DD, JD) {
-       const FD = DD.container.getProvider("heartbeat").getImmediate({
-         optional: !0
-       });
-       return FD && FD.triggerHeartbeat(), DD.container.getProvider(JD)
+       function wI(JI, rI) {
+         var EI = function(II, JI, pI) {
+           var rI = "bruteForce" + (II ? "Red" : "Blue") + (JI ? "Flip" : "") + (pI ? "Full" : ""),
+             EI = ["function ", rI, "(", kI.join(), "){", "var ", mI, "=2*", iI, ";"],
+             gI = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
+             wI = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (pI ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
+           return II ? EI.push(gI, "Q", ":", wI) : EI.push(wI, "Q", ":", gI), pI ? EI.push("if(y1<x0||x1<y0)continue;") : JI ? EI.push("if(y0<=x0||x1<y0)continue;") : EI.push("if(y0<x0||x1<y0)continue;"), EI.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b … [truncated]
+             name: rI,
+             code: EI.join("")
+           }
+         }(JI, rI, II);
+         pI.push(EI.code), gI.push("return " + EI.name + "(" + kI.join() + ");")
+       }
+       gI.push("if(re-rs>be-bs){"), II ? (wI(!0, !1), gI.push("}else{"), wI(!1, !1)) : (gI.push("if(fp){"), wI(!0, !0), gI.push("}else{"), wI(!0, !1), gI.push("}}else{if(fp){"), wI(!1, !0), gI.push("}else{"), wI(!1, !1), gI.push("}")), gI.push("}}return " + JI);
+       var MI = pI.join("") + gI.join("");
+       return new Function(MI)()
```

#### 30. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L642-L644` → after: `L389-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L389-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L389-L393) · [Before (L642-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L642-L644)

```diff
-     function xJ(DD, JD) {
-       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : WD;
-       UJ(DD, JD).clearInstance(FD)
+     function cI(II, JI, iI, pI, rI, mI, EI, gI, wI) {
+       var MI = hI * II;
+       KI[MI] = JI, KI[MI + 1] = iI, KI[MI + 2] = pI, KI[MI + 3] = rI, KI[MI + 4] = mI, KI[MI + 5] = EI;
+       var uI = ZI * II;
+       yI[uI] = gI, yI[uI + 1] = wI
```

#### 31. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L647-L695` → after: `L396-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L396-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L396-L411) · [Before (L647-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L647-L695)

```diff
-     function dJ() {
-       JJ.clear()
-     }
-     const uJ = {
-         "no-app": "No Firebase App '{$appName}' has been created - call initializeApp() first",
-         "bad-app-name": "Illegal App name: '{$appName}",
-         "duplicate-app": "Firebase App named '{$appName}' already exists with different options or config",
-         "app-deleted": "Firebase App named '{$appName}' already deleted",
-         "no-options": "Need to provide options, when not being deployed to hosting via source.",
-         "invalid-app-argument": "firebase.{$appName}() takes either no argument or a Firebase App instance.",
-         "invalid-log-argument": "First argument to `onLog` must be null or a function.",
-         "idb-open": "Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.",
-         "idb-get": "Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.",
-         "idb-set": "Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.",
-         "idb-delete": "Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}."
-       },
- ... (33 more removed lines; see GitHub link above)
+     function nI(II, JI, iI, pI, rI, mI, EI, gI, wI, MI, uI) {
+       var xI = 2 * II,
+         kI = wI * xI,
+         eI = MI[kI + JI];
+       II: for (var PI = rI, DI = rI * xI; PI < mI; ++PI, DI += xI) {
+         var LI = EI[DI + JI],
+           XI = EI[DI + JI + II];
+         if (!(eI < LI || XI < eI) && (!pI || eI !== LI)) {
+           for (var HI, qI = gI[PI], hI = JI + 1; hI < II; ++hI) {
+             LI = EI[DI + hI], XI = EI[DI + hI + II];
+             var ZI = MI[kI + hI],
+               KI = MI[kI + hI + II];
+             if (XI < ZI || KI < LI) continue II
+           }
+           if (void 0 !== (HI = pI ? iI(uI, qI) : iI(qI, uI))) return HI
+         }
```

#### 32. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L700-L722` → after: `L415-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L415-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L415-L434) · [Before (L700-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L700-L722)

```diff
-     function tJ(DD) {
-       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         FD = DD;
-       if ("object" !== typeof JD) {
-         JD = {
-           name: JD
-         }
-       }
-       const sD = Object.assign({
-           name: WD,
-           automaticDataCollectionEnabled: !1
-         }, JD),
-         xD = sD.name;
-       if ("string" !== typeof xD || !xD) throw pJ.create("bad-app-name", {
-         appName: String(xD)
-       });
- ... (7 more removed lines; see GitHub link above)
+     function CI(II, JI, iI, pI, rI, mI, EI, gI, wI, MI) {
+       var uI = 2 * II,
+         xI = gI * uI,
+         kI = wI[xI + JI];
+       II: for (var eI = pI, PI = pI * uI; eI < rI; ++eI, PI += uI) {
+         var DI = EI[eI];
+         if (DI !== MI) {
+           var LI = mI[PI + JI],
+             XI = mI[PI + JI + II];
+           if (!(kI < LI || XI < kI)) {
+             for (var HI = JI + 1; HI < II; ++HI) {
+               LI = mI[PI + HI], XI = mI[PI + HI + II];
+               var qI = wI[xI + HI],
+                 hI = wI[xI + HI + II];
+               if (XI < qI || hI < LI) continue II
+             }
+ ... (4 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L730-L737` → after: `L484-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L484-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L484-L493) · [Before (L730-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L730-L737)

```diff
-     function eJ() {
-       let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WD;
-       const JD = DJ.get(DD);
-       if (!JD && DD === WD && (0, UD.A)()) return tJ();
-       if (!JD) throw pJ.create("no-app", {
-         appName: DD
-       });
-       return JD
+     function mI(II, JI, iI, pI, rI, mI) {
+       for (var EI = 2 * II, gI = EI * (iI + 1) + JI, wI = iI + 1; wI < pI; ++wI, gI += EI)
+         for (var MI = rI[gI], uI = wI, xI = EI * (wI - 1); uI > iI && rI[xI + JI] > MI; --uI, xI -= EI) {
+           for (var kI = xI, eI = xI + EI, PI = 0; PI < EI; ++PI, ++kI, ++eI) {
+             var DI = rI[kI];
+             rI[kI] = rI[eI], rI[eI] = DI
+           }
+           var LI = mI[uI];
+           mI[uI] = mI[uI - 1], mI[uI - 1] = LI
+         }
```

#### 34. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L740-L745` → after: `L512-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L512-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L512-L522) · [Before (L740-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L740-L745)

```diff
-     function yJ() {
-       return Array.from(DJ.values())
-     }
-     async function hJ(DD) {
-       const JD = DD.name;
-       DJ.has(JD) && (DJ.delete(JD), await Promise.all(DD.container.getProviders().map((DD => DD.delete()))), DD.isDeleted = !0)
+     function iI(II, JI, iI) {
+       for (var pI = 2 * (II + 1), rI = II + 1; rI <= JI; ++rI) {
+         for (var mI = iI[pI++], EI = iI[pI++], gI = rI, wI = pI - 2; gI-- > II;) {
+           var MI = iI[wI - 2],
+             uI = iI[wI - 1];
+           if (MI < mI) break;
+           if (MI === mI && uI < EI) break;
+           iI[wI] = MI, iI[wI + 1] = uI, wI -= 2
+         }
+         iI[wI] = mI, iI[wI + 1] = EI
+       }
```

#### 35. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L749-L761` → after: `L526-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L526-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L526-L529) · [Before (L749-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L749-L761)

```diff
-       var sD;
-       let UD = null !== (sD = AD[DD]) && void 0 !== sD ? sD : DD;
-       FD && (UD += `-${FD}`);
-       const xD = UD.match(/\s|\//),
-         dD = JD.match(/\s|\//);
-       if (xD || dD) {
-         const DD = [`Unable to register library "${UD}" with version "${JD}":`];
-         return xD && DD.push(`library name "${UD}" contains illegal characters (whitespace or "/")`), xD && dD && DD.push("and"), dD && DD.push(`version name "${JD}" contains illegal characters (whitespace or "/")`), void cD.warn(DD.join(" "))
-       }
-       sJ(new kD.e(`${UD}-version`, (() => ({
-         library: UD,
-         version: JD
-       })), "VERSION"))
+       JI *= 2;
+       var pI = iI[II *= 2],
+         rI = iI[II + 1];
+       iI[II] = iI[JI], iI[II + 1] = iI[JI + 1], iI[JI] = pI, iI[JI + 1] = rI
```

#### 36. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L764-L766` → after: `L532-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L532-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L532-L533) · [Before (L764-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L764-L766)

```diff
-     function GJ(DD, JD) {
-       if (null !== DD && "function" !== typeof DD) throw pJ.create("invalid-log-argument");
-       (0, sD.j)(DD, JD)
+     function rI(II, JI, iI) {
+       JI *= 2, iI[II *= 2] = iI[JI], iI[II + 1] = iI[JI + 1]
```

#### 37. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L769-L770` → after: `L536-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L536-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L536-L540) · [Before (L769-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L769-L770)

```diff
-     function BJ(DD) {
-       (0, sD.i)(DD)
+     function mI(II, JI, iI, pI) {
+       JI *= 2, iI *= 2;
+       var rI = pI[II *= 2],
+         mI = pI[II + 1];
+       pI[II] = pI[JI], pI[II + 1] = pI[JI + 1], pI[JI] = pI[iI], pI[JI + 1] = pI[iI + 1], pI[iI] = rI, pI[iI + 1] = mI
```

#### 38. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L775-L813` → after: `L543-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L543-L544) · [Before (L775-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L775-L813)

```diff
-     function fJ() {
-       return SJ || (SJ = function(DD, JD) {
-         let {
-           blocked: FD,
-           upgrade: kD,
-           blocking: sD,
-           terminated: UD
-         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const xD = indexedDB.open(DD, JD),
-           dD = rD(xD);
-         return kD && xD.addEventListener("upgradeneeded", (DD => {
-           kD(rD(xD.result), DD.oldVersion, DD.newVersion, rD(xD.transaction), DD)
-         })), FD && xD.addEventListener("blocked", (DD => FD(DD.oldVersion, DD.newVersion, DD))), dD.then((DD => {
-           UD && DD.addEventListener("close", (() => UD())), sD && DD.addEventListener("versionchange", (DD => sD(DD.oldVersion, DD.newVersion, DD)))
-         })).catch((() => {})), dD
-       }("firebase-heartbeat-database", 1, {
- ... (23 more removed lines; see GitHub link above)
+     function EI(II, JI, iI, pI, rI) {
+       JI *= 2, rI[II *= 2] = rI[JI], rI[JI] = iI, rI[II + 1] = rI[JI + 1], rI[JI + 1] = pI
```

#### 39. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L816-L817` → after: `L547-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L547-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L547-L551) · [Before (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L816-L817)

```diff
-     function qJ(DD) {
-       return `${DD.name}!${DD.options.appId}`
+     function gI(II, JI, iI) {
+       JI *= 2;
+       var pI = iI[II *= 2],
+         rI = iI[JI];
+       return !(pI < rI) && (pI !== rI || iI[II + 1] > iI[JI + 1])
```

#### 40. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L819-L872` → after: `L553-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L553-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L553-L556) · [Before (L819-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L819-L872)

```diff
-     class IJ {
-       constructor(DD) {
-         this.container = DD, this._heartbeatsCache = null;
-         const JD = this.container.getProvider("app").getImmediate();
-         this.dsD = new CJ(JD), this._heartbeatsCachePromise = this.dsD.read().then((DD => (this._heartbeatsCache = DD, DD)))
-       }
-       async triggerHeartbeat() {
-         const DD = this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),
-           JD = cJ();
-         if (null === this._heartbeatsCache && (this._heartbeatsCache = await this._heartbeatsCachePromise), this._heartbeatsCache.lastSentHeartbeatDate !== JD && !this._heartbeatsCache.heartbeats.some((DD => DD.date === JD))) return this._heartbeatsCache.heartbeats.push({
-           date: JD,
-           agent: DD
-         }), this._heartbeatsCache.heartbeats = this._heartbeatsCache.heartbeats.filter((DD => {
-           const JD = new Date(DD.date).valueOf();
-           return Date.now() - JD <= 2592e6
-         })), this.dsD.overwrite(this._heartbeatsCache)
- ... (38 more removed lines; see GitHub link above)
+ 
+     function wI(II, JI, iI, pI) {
+       var rI = pI[II *= 2];
+       return rI < JI || rI === JI && pI[II + 1] < iI
```

#### 41. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L875-L876` → after: `L559-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L559-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L559-L592) · [Before (L875-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L875-L876)

```diff
-     function cJ() {
-       return (new Date).toISOString().substring(0, 10)
+     function MI(II, uI, xI) {
+       var kI = (uI - II + 1) / 6 | 0,
+         eI = II + kI,
+         PI = uI - kI,
+         DI = II + uI >> 1,
+         LI = DI - kI,
+         XI = DI + kI,
+         HI = eI,
+         qI = LI,
+         hI = DI,
+         ZI = XI,
+         KI = PI,
+         yI = II + 1,
+         cI = uI - 1,
+         nI = 0;
+       gI(HI, qI, xI) && (nI = HI, HI = qI, qI = nI), gI(ZI, KI, xI) && (nI = ZI, ZI = KI, KI = nI), gI(HI, hI, xI) && (nI = HI, HI = hI, hI = nI), gI(qI, hI, xI) && (nI = qI, qI = hI, hI = nI), gI(HI, ZI, xI) && (nI = HI, HI = ZI, ZI = nI), gI(hI, ZI, xI) && (nI = hI, hI = ZI, ZI … [truncated]
+ ... (18 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L878-L898` → after: `L594-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L594-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L594-L630) · [Before (L878-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L878-L898)

```diff
-     class CJ {
-       constructor(DD) {
-         this.app = DD, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
-       }
-       async runIndexedDBEnvironmentCheck() {
-         return !!(0, UD.X)() && (0, UD.fb)().then((() => !0)).catch((() => !1))
-       }
-       async read() {
-         if (await this._canUseIndexedDBPromise) {
-           return await async function(DD) {
-             try {
-               const JD = await fJ();
-               return await JD.transaction(LJ).objectStore(LJ).get(qJ(DD))
-             } catch (JD) {
-               if (JD instanceof UD.i) cD.warn(JD.message);
-               else {
- ... (5 more removed lines; see GitHub link above)
+   },
+   46019: (II, JI, iI) => {
+     II.exports = {
+       init: function(II) {
+         var JI = rI.nextPow2(II);
+         wI.length < JI && (pI.free(wI), wI = pI.mallocInt32(JI));
+         MI.length < JI && (pI.free(MI), MI = pI.mallocInt32(JI));
+         uI.length < JI && (pI.free(uI), uI = pI.mallocInt32(JI));
+         xI.length < JI && (pI.free(xI), xI = pI.mallocInt32(JI));
+         kI.length < JI && (pI.free(kI), kI = pI.mallocInt32(JI));
+         eI.length < JI && (pI.free(eI), eI = pI.mallocInt32(JI));
+         var iI = 8 * JI;
+         PI.length < iI && (pI.free(PI), PI = pI.mallocDouble(iI))
+       },
+       sweepBipartite: function(II, JI, iI, pI, rI, gI, kI, eI, XI, HI) {
+         for (var qI = 0, hI = 2 * II, ZI = II - 1, KI = hI - 1, yI = iI; yI < pI; ++yI) {
+ ... (21 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L900-L901` → after: `L632-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L632-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L632-L639) · [Before (L900-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L900-L901)

```diff
-           }(this.app) || {
-             heartbeats: []
+             LI(uI, xI, AI++, VI)
+           } else {
+             VI = -VI - 1 | 0;
+             for (bI = 0; bI < AI; ++bI) {
+               var WI;
+               if (void 0 !== (WI = JI(VI, uI[bI]))) return WI
+             }
+             LI(wI, MI, NI++, VI)
```

#### 44. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L904-L905` → after: `L642-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L642-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L642-L647) · [Before (L904-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L904-L905)

```diff
-         return {
-           heartbeats: []
+       },
+       sweepComplete: function(II, JI, iI, pI, rI, EI, gI, XI, HI, qI) {
+         for (var hI = 0, ZI = 2 * II, KI = II - 1, yI = ZI - 1, cI = iI; cI < pI; ++cI) {
+           var nI = EI[cI] + 1 << 1,
+             CI = ZI * cI;
+           PI[hI++] = rI[CI + KI], PI[hI++] = -nI, PI[hI++] = rI[CI + yI], PI[hI++] = nI
```

#### 45. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L907-L915` → after: `L649-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L649-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L649-L652) · [Before (L907-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L907-L915)

```diff
-       }
-       async overwrite(DD) {
-         var JD;
-         if (await this._canUseIndexedDBPromise) {
-           const FD = await this.read();
-           return nJ(this.app, {
-             lastSentHeartbeatDate: null !== (JD = DD.lastSentHeartbeatDate) && void 0 !== JD ? JD : FD.lastSentHeartbeatDate,
-             heartbeats: DD.heartbeats
-           })
+         for (cI = gI; cI < XI; ++cI) {
+           nI = qI[cI] + 1 << 1;
+           var FI = ZI * cI;
+           PI[hI++] = HI[FI + KI], PI[hI++] = 1 | -nI, PI[hI++] = HI[FI + yI], PI[hI++] = 1 | nI
```

#### 46. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L917-L925` → after: `L654-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L654-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L654-L769) · [Before (L917-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L917-L925)

```diff
-       }
-       async add(DD) {
-         var JD;
-         if (await this._canUseIndexedDBPromise) {
-           const FD = await this.read();
-           return nJ(this.app, {
-             lastSentHeartbeatDate: null !== (JD = DD.lastSentHeartbeatDate) && void 0 !== JD ? JD : FD.lastSentHeartbeatDate,
-             heartbeats: [...FD.heartbeats, ...DD.heartbeats]
-           })
+         var NI = hI >>> 1;
+         mI(PI, NI);
+         var AI = 0,
+           VI = 0,
+           bI = 0;
+         for (cI = 0; cI < NI; ++cI) {
+           var WI = 0 | PI[2 * cI + 1],
+             GI = 1 & WI;
+           if (cI < NI - 1 && WI >> 1 === PI[2 * cI + 3] >> 1 && (GI = 2, cI += 1), WI < 0) {
+             for (var jI = -(WI >> 1) - 1, oI = 0; oI < bI; ++oI) {
+               if (void 0 !== (fI = JI(kI[oI], jI))) return fI
+             }
+             if (0 !== GI)
+               for (oI = 0; oI < AI; ++oI) {
+                 if (void 0 !== (fI = JI(wI[oI], jI))) return fI
+               }
+ ... (100 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L930-L934` → after: `L792-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L792-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L792-L793) · [Before (L930-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L930-L934)

```diff
-     function ZJ(DD) {
-       return (0, UD.m)(JSON.stringify({
-         version: 2,
-         heartbeats: DD
-       })).length
+     function LI(II, JI, iI, pI) {
+       II[iI] = pI, JI[pI] = iI
```

#### 48. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L939-L947` → after: `L796-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L796-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L796-L817) · [Before (L939-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L939-L947)

```diff
-   43788: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => dD,
-       e: () => sD
-     });
-     var kD = FD(43793);
-     class sD {
-       constructor(DD, JD, FD) {
-         this.name = DD, this.instanceFactory = JD, this.type = FD, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null
+   46005: II => {
+     function JI(II, iI, pI) {
+       var rI = 0 | II[pI];
+       if (rI <= 0) return [];
+       var mI, EI = new Array(rI);
+       if (pI === II.length - 1)
+         for (mI = 0; mI < rI; ++mI) EI[mI] = iI;
+       else
+         for (mI = 0; mI < rI; ++mI) EI[mI] = JI(II, iI, pI + 1);
+       return EI
+     }
+     II.exports = function(II, iI) {
+       switch ("undefined" === typeof iI && (iI = 0), typeof II) {
+         case "number":
+           if (II > 0) return function(II, JI) {
+             var iI, pI;
+ ... (6 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L949-L950` → after: `L819-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L819-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L819-L843) · [Before (L949-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L949-L950)

```diff
-       setInstantiationMode(DD) {
-         return this.instantiationMode = DD, this
+       return []
+     }
+   },
+   45962: (II, JI, iI) => {
+     II.exports = function() {
+       var II = this;
+       this.components = {}, this.comps = this.components;
+       var JI = this.components,
+         iI = 1,
+         rI = {},
+         mI = [],
+         EI = [],
+         gI = {
+           timeout: !1,
+           removals: [],
+           multiComps: []
+ ... (9 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L952-L953` → after: `L845-L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L845-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L845-L847) · [Before (L952-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L952-L953)

```diff
-       setMultipleInstances(DD) {
-         return this.multipleInstances = DD, this
+ 
+       function MI() {
+         gI.timeout || (gI.timeout = !0, setTimeout(uI, 1))
```

#### 51. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L955-L956` → after: `L849-L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L849-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L849-L851) · [Before (L955-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L955-L956)

```diff
-       setServiceProps(DD) {
-         return this.serviceProps = DD, this
+ 
+       function uI() {
+         gI.timeout = !1, xI()
```

#### 52. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L958-L959` → after: `L853-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L853-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L853-L872) · [Before (L958-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L958-L959)

```diff
-       setInstanceCreatedCallback(DD) {
-         return this.onInstanceCreated = DD, this
+ 
+       function xI() {
+         gI.multiComps.length && function(II) {
+           for (var JI = 0; JI < II.length; JI++) {
+             var {
+               entID: iI,
+               data: pI
+             } = II[JI], rI = pI.hash[iI];
+             if (rI) {
+               for (var mI = 0; mI < rI.length; mI++) rI[mI] || (rI.splice(mI, 1), mI--);
+               0 === rI.length && (pI.remove(iI), gI.removals.push(pI))
+             }
+           }
+           II.length = 0
+         }(gI.multiComps), gI.removals.length && function(II) {
+           for (var JI = 0; JI < II.length; JI++) {
+ ... (4 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L961-L976` → after: `L874-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L874-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L874-L962) · [Before (L961-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L961-L976)

```diff
-     }
-     const UD = "[DEFAULT]";
-     class xD {
-       constructor(DD, JD) {
-         this.name = DD, this.container = JD, this.component = null, this.instances = new Map, this.instancesDeferred = new Map, this.instancesOptions = new Map, this.onInitCallbacks = new Map
-       }
-       get(DD) {
-         const JD = this.normalizeInstanceIdentifier(DD);
-         if (!this.instancesDeferred.has(JD)) {
-           const DD = new kD.d;
-           if (this.instancesDeferred.set(JD, DD), this.isInitialized(JD) || this.shouldAutoInitialize()) try {
-             const FD = this.getOrInitializeService({
-               instanceIdentifier: JD
-             });
-             FD && DD.resolve(FD)
-           } catch (FD) {}
+       this.LrI = rI, this._systems = mI, this._renderSystems = EI, this.HrI = function(JI) {
+         var pI = iI++;
+         return Array.isArray(JI) && JI.forEach((JI => II.q_(pI, JI))), pI
+       }, this.deleteEntity = function(JI) {
+         return Object.keys(rI).forEach((II => {
+           rI[II].hash[JI] && wI(JI, II)
+         })), II
+       }, this.XrI = function(II) {
+         if (!II) throw new Error("Missing component definition");
+         var iI = II.name;
+         if (!iI) throw new Error("Component definition must have a name property.");
+         if ("string" !== typeof iI) throw new Error("Component name must be a string.");
+         if ("" === iI) throw new Error("Component name must be a non-empty string.");
+         if (rI[iI]) throw new Error(`Component ${iI} already exists.`);
+         var gI = {};
+         return gI.name = iI, gI.multi = !!II.multi, gI.order = isNaN(II.order) ? 99 : II.order, gI.stateConstructor = II.stateConstructor || null, gI.state = II.state || {}, gI.mC = II.mC || null, gI.QV = II.QV || null, gI.system = II.system || null, gI.bC = II.bC || null, JI[iI] … [truncated]
+ ... (73 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L978-L986` → after: `L964-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L964-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L964-L971) · [Before (L978-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L978-L986)

```diff
-         return this.instancesDeferred.get(JD).promise
-       }
-       getImmediate(DD) {
-         var JD;
-         const FD = this.normalizeInstanceIdentifier(null === DD || void 0 === DD ? void 0 : DD.identifier),
-           kD = null !== (JD = null === DD || void 0 === DD ? void 0 : DD.optional) && void 0 !== JD && JD;
-         if (!this.isInitialized(FD) && !this.shouldAutoInitialize()) {
-           if (kD) return null;
-           throw Error(`Service ${this.name} is not available`)
+         return II
+       }, this.render = function(iI) {
+         xI();
+         for (var pI = 0; pI < EI.length; pI++) {
+           var mI = EI[pI],
+             gI = JI[mI],
+             wI = rI[mI];
+           gI.bC(iI, wI.list), xI()
```

#### 55. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L988-L1018` → after: `L973-L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L973-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L973-L986) · [Before (L988-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L988-L1018)

```diff
-         try {
-           return this.getOrInitializeService({
-             instanceIdentifier: FD
-           })
-         } catch (sD) {
-           if (kD) return null;
-           throw sD
-         }
-       }
-       getComponent() {
-         return this.component
-       }
-       setComponent(DD) {
-         if (DD.name !== this.name) throw Error(`Mismatching Component ${DD.name} for Provider ${this.name}.`);
-         if (this.component) throw Error(`Component for ${this.name} has already been provided`);
-         if (this.component = DD, this.shouldAutoInitialize()) {
- ... (15 more removed lines; see GitHub link above)
+         return II
+       }, this.removeMultiComponent = function(iI, pI, mI) {
+         var EI = JI[pI],
+           wI = rI[pI];
+         if (!wI) throw new Error(`Unknown component: ${pI}.`);
+         if (!EI.multi) throw new Error("removeMultiComponent called on non-multi component");
+         return function(II, JI, iI, pI) {
+           var rI = iI.hash[II];
+           if (rI) {
+             var mI = rI[pI];
+             mI && (rI[pI] = null, JI.QV && JI.QV(II, mI), gI.multiComps.push({
+               entID: II,
+               data: iI
+             }), MI())
```

#### 56. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1020` → after: `L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L988) · [Before (L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L1020)

```diff
-         }
+         }(iI, EI, wI, mI), II
```

#### 57. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1022-L1024` → after: `L990-L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L990-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L990-L1001) · [Before (L1022-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L1022-L1024)

```diff
-       clearInstance() {
-         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : UD;
-         this.instancesDeferred.delete(DD), this.instancesOptions.delete(DD), this.instances.delete(DD)
+     };
+     var pI = iI(45965)
+   },
+   45965: II => {
+     function JI(II, JI) {
+       var iI = II._map[JI];
+       if (delete II.hash[JI], delete II._map[JI], iI === II.list.length - 1) II.list.pop(), II._idList.pop();
+       else {
+         var pI = II.list.pop();
+         II.list[iI] = pI;
+         var rI = II._idList.pop();
+         II._idList[iI] = rI, II._map[rI] = iI
```

#### 58. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1026-L1028` → after: `L1003-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1003-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L1003-L1006) · [Before (L1026-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L1026-L1028)

```diff
-       async delete() {
-         const DD = Array.from(this.instances.values());
-         await Promise.all([...DD.filter((DD => "INTERNAL" in DD)).map((DD => DD.INTERNAL.delete())), ...DD.filter((DD => "_delete" in DD)).map((DD => DD._delete()))])
+     }
+     II.exports = class {
+       constructor() {
+         this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
```

#### 59. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1030-L1031` → after: `L1008-L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1008-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L1008-L1012) · [Before (L1030-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L1030-L1031)

```diff
-       isComponentSet() {
-         return null != this.component
+       add(II, JI) {
+         if ("number" === typeof this._map[II]) {
+           var iI = this._map[II];
+           this.hash[II] = JI, this.list[iI] = JI, this._idList[iI] = II
+         } else this._map[II] = this.list.length, this.hash[II] = JI, this.list.push(JI), this._idList.push(II)
```

#### 60. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1033-L1035` → after: `L1014-L1016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1014-L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L1014-L1016) · [Before (L1033-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L1033-L1035)

```diff
-       isInitialized() {
-         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : UD;
-         return this.instances.has(DD)
+       remove(II) {
+         var JI = this._map[II];
+         this.hash[II] = null, this.list[JI] = null, this._pendingRemovals.push(II)
```

#### 61. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1037-L1039` → after: `L1018-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1018-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L1018-L1019) · [Before (L1037-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L1037-L1039)

```diff
-       getOptions() {
-         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : UD;
-         return this.instancesOptions.get(DD) || {}
+       dispose() {
+         this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
```

#### 62. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1041-L1053` → after: `L1021-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1021-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L1021-L1024) · [Before (L1041-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L1041-L1053)

```diff
-       initialize() {
-         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         const {
-           options: JD = {}
-         } = DD, FD = this.normalizeInstanceIdentifier(DD.instanceIdentifier);
-         if (this.isInitialized(FD)) throw Error(`${this.name}(${FD}) has already been initialized`);
-         if (!this.isComponentSet()) throw Error(`Component ${this.name} has not been registered yet`);
-         const kD = this.getOrInitializeService({
-           instanceIdentifier: FD,
-           options: JD
-         });
-         for (const [sD, UD] of this.instancesDeferred.entries()) {
-           FD === this.normalizeInstanceIdentifier(sD) && UD.resolve(kD)
+       flush() {
+         for (var II = 0; II < this._pendingRemovals.length; II++) {
+           var iI = this._pendingRemovals[II];
+           null === this.hash[iI] && JI(this, iI)
```

#### 63. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1055` → after: `L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L1026) · [Before (L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L1055)

```diff
-         return kD
+         this._pendingRemovals.length = 0
```

#### 64. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1057-L1083` → after: `L1028-L1450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1028-L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L1028-L1450) · [Before (L1057-L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L1057-L1083)

```diff
-       aj(DD, JD) {
-         var FD;
-         const kD = this.normalizeInstanceIdentifier(JD),
-           sD = null !== (FD = this.onInitCallbacks.get(kD)) && void 0 !== FD ? FD : new Set;
-         sD.add(DD), this.onInitCallbacks.set(kD, sD);
-         const UD = this.instances.get(kD);
-         return UD && DD(UD, kD), () => {
-           sD.delete(DD)
-         }
-       }
-       invokeOnInitCallbacks(DD, JD) {
-         const FD = this.onInitCallbacks.get(JD);
-         if (FD)
-           for (const sD of FD) try {
-             sD(DD, JD)
-           } catch (kD) {}
- ... (11 more removed lines; see GitHub link above)
+     }
+   },
+   45919: II => {
+     II.exports = function(II) {
+       for (var JI = new Array(II), iI = 0; iI < II; ++iI) JI[iI] = iI;
+       return JI
+     }
+   },
+   45923: II => {
+     function JI(II) {
+       return !!II.constructor && "function" === typeof II.constructor.isBuffer && II.constructor.isBuffer(II)
+     }
+     II.exports = function(II) {
+       return null != II && (JI(II) || function(II) {
+         return "function" === typeof II.readFloatLE && "function" === typeof II.slice && JI(II.slice(0, 0))
+       }(II) || !!II._isBuffer)
+ ... (407 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1085-L1086` → after: `L1452-L1537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1452-L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L1452-L1537) · [Before (L1085-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L1085-L1086)

```diff
-         var sD;
-         return kD || null
+         try {
+           return II + ""
+         } catch (JI) {}
+       }
+       return ""
+     }
+ 
+     function RJ(II, JI) {
+       return II === JI || II !== II && JI !== JI
+     }(PJ && dJ(new PJ(new ArrayBuffer(1))) != hI || DJ && dJ(new DJ) != uI || LJ && dJ(LJ.resolve()) != eI || XJ && dJ(new XJ) != DI || HJ && dJ(new HJ) != HI) && (dJ = function(II) {
+       var JI = iJ.call(II),
+         iI = JI == kI ? II.constructor : void 0,
+         pI = iI ? YJ(iI) : void 0;
+       if (pI) switch (pI) {
+         case hJ:
+           return hI;
+ ... (70 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1088-L1090` → after: `L1539-L1622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1539-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L1539-L1622) · [Before (L1088-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L1088-L1090)

```diff
-       normalizeInstanceIdentifier() {
-         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : UD;
-         return this.component ? this.component.multipleInstances ? DD : UD : DD
+       if (0 === JI) {
+         mI = "function " + iI + "(a,d) {this.data = a;this.offset = d};var proto=" + iI + ".prototype;proto.dtype='" + II + "';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto … [truncated]
+         return new Function("TrivialArray", mI)(MI[II][0])
+       }
+       mI = ["'use strict'"];
+       var EI = pI(JI),
+         wI = EI.map((function(II) {
+           return "i" + II
+         })),
+         uI = "this.offset+" + EI.map((function(II) {
+           return "this.stride[" + II + "]*i" + II
+         })).join("+"),
+         xI = EI.map((function(II) {
+           return "b" + II
+         })).join(","),
+         kI = EI.map((function(II) {
+ ... (68 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1092-L1093` → after: `L1624-L1626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1624-L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L1624-L1626) · [Before (L1092-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L1092-L1093)

```diff
-       shouldAutoInitialize() {
-         return !!this.component && "EXPLICIT" !== this.component.instantiationMode
+       if (void 0 === pI) {
+         pI = 0;
+         for (gI = 0; gI < EI; ++gI) iI[gI] < 0 && (pI -= (JI[gI] - 1) * iI[gI])
```

#### 68. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1096-L1098` → after: `L1658-L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1658-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L1658-L1669) · [Before (L1096-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L1096-L1098)

```diff
-     class dD {
-       constructor(DD) {
-         this.name = DD, this.providers = new Map
+   },
+   46123: II => {
+     function JI(II, JI, iI) {
+       for (var pI = II.length, rI = -1 / 0, mI = 1 / 0, EI = 0; EI < pI; EI++) {
+         var gI = (iI[0][EI] - II[EI]) / JI[EI],
+           wI = (iI[1][EI] - II[EI]) / JI[EI];
+         if (gI > wI) {
+           var MI = gI;
+           gI = wI, wI = MI
+         }
+         if (wI < rI || gI > mI) return 1 / 0;
+         gI > rI && (rI = gI), wI < mI && (mI = wI)
```

#### 69. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1100-L1103` → after: `L1671-L1689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1671-L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L1671-L1689) · [Before (L1100-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L1100-L1103)

```diff
-       fW(DD) {
-         const JD = this.getProvider(DD.name);
-         if (JD.isComponentSet()) throw new Error(`Component ${DD.name} has already been registered with ${this.name}`);
-         JD.setComponent(DD)
+       return rI > mI ? 1 / 0 : rI
+     }
+     II.exports = function(II, iI, pI, rI) {
+       var mI = JI(iI, pI, rI);
+       if (mI === 1 / 0) II = null;
+       else {
+         II = II || [];
+         for (var EI = 0; EI < iI.length; EI++) II[EI] = iI[EI] + pI[EI] * mI
+       }
+       return II
+     }, II.exports.distance = JI
+   },
+   43403: (II, JI, iI) => {
+     var pI = iI(43405);
+ 
+     function rI(II) {
+ ... (3 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1105-L1106` → after: `L1691-L1701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1691-L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L1691-L1701) · [Before (L1105-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L1105-L1106)

```diff
-       addOrOverwriteComponent(DD) {
-         this.getProvider(DD.name).isComponentSet() && this.providers.delete(DD.name), this.fW(DD)
+       return rI
+     }
+     JI.size = rI, JI.encode = function(II, JI) {
+       JI || (JI = new Uint8Array(rI(II)));
+       for (var iI, pI, mI = 0, EI = JI.length, gI = 0; gI < II.length;) {
+         for (iI = II[gI], pI = 0; gI < II.length && II[gI] === iI;) ++gI, ++pI;
+         for (; mI < EI && pI >= 128;) JI[mI++] = 128 + (127 & pI), pI >>>= 7;
+         if (mI >= EI) throw new Error("RLE buffer overflow");
+         for (JI[mI++] = pI, iI >>>= 0; mI < EI && iI >= 128;) JI[mI++] = 128 + (127 & iI), iI >>>= 7;
+         if (mI >= EI) throw new Error("RLE buffer overflow");
+         JI[mI++] = iI
```

#### 71. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1108-L1111` → after: `L1703-L1711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1703-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L1703-L1711) · [Before (L1108-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L1108-L1111)

```diff
-       getProvider(DD) {
-         if (this.providers.has(DD)) return this.providers.get(DD);
-         const JD = new xD(DD, this);
-         return this.providers.set(DD, JD), JD
+       return JI
+     }, JI.decode = function(II, JI) {
+       for (var iI, pI, rI, mI, EI = JI.length, gI = II.length, wI = 0, MI = 0; MI < gI;) {
+         for (iI = 0, pI = 0; MI < gI && II[MI] >= 128;) iI += (127 & II[MI++]) << pI, pI += 7;
+         if (iI += II[MI++] << pI, MI >= gI) throw new Error("RLE buffer underrun");
+         if (wI + iI > EI) throw new Error("Chunk buffer overflow");
+         for (rI = 0, pI = 0; MI < gI && II[MI] >= 128;) rI += (127 & II[MI++]) << pI, pI += 7;
+         if (MI >= gI) throw new Error("RLE buffer underrun");
+         for (rI += II[MI++] << pI, mI = 0; mI < iI; ++mI) JI[wI++] = rI
```

#### 72. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1113-L1114` → after: `L1713-L1753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1713-L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L1713-L1753) · [Before (L1113-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L1113-L1114)

```diff
-       getProviders() {
-         return Array.from(this.providers.values())
+       return JI
+     }
+   },
+   43405: (II, JI) => {
+     function iI(II) {
+       var JI = 32;
+       return (II &= -II) && JI--, 65535 & II && (JI -= 16), 16711935 & II && (JI -= 8), 252645135 & II && (JI -= 4), 858993459 & II && (JI -= 2), 1431655765 & II && (JI -= 1), JI
+     }
+     JI.INT_BITS = 32, JI.INT_MAX = 2147483647, JI.INT_MIN = -1 << 31, JI.sign = function(II) {
+       return (II > 0) - (II < 0)
+     }, JI.abs = function(II) {
+       var JI = II >> 31;
+       return (II ^ JI) - JI
+     }, JI.min = function(II, JI) {
+       return JI ^ (II ^ JI) & -(II < JI)
+     }, JI.max = function(II, JI) {
+ ... (25 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1118` → after: `L1770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L1770) · [Before (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L1118)

```diff
-   43798: (DD, JD, FD) => {
+   45239: (II, JI, iI) => {
```

#### 74. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1120-L1123` → after: `L1772-L1778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1772-L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L1772-L1778) · [Before (L1120-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L1120-L1123)

```diff
-       b: () => sD,
-       e: () => pD,
-       i: () => zD,
-       j: () => jD
+       c: () => DI,
+       f: () => kI,
+       g: () => eI,
+       k: () => wI,
+       n: () => xI,
+       o: () => uI,
+       p: () => MI
```

#### 75. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1125-L1138` → after: `L1780-L1797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1780-L1797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L1780-L1797) · [Before (L1125-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L1125-L1138)

```diff
-     const kD = [];
-     var sD;
-     ! function(DD) {
-       DD[DD.DEBUG = 0] = "DEBUG", DD[DD.VERBOSE = 1] = "VERBOSE", DD[DD.INFO = 2] = "INFO", DD[DD.WARN = 3] = "WARN", DD[DD.ERROR = 4] = "ERROR", DD[DD.SILENT = 5] = "SILENT"
-     }(sD || (sD = {}));
-     const UD = {
-         debug: sD.DEBUG,
-         verbose: sD.VERBOSE,
-         info: sD.INFO,
-         warn: sD.WARN,
-         error: sD.ERROR,
-         silent: sD.SILENT
-       },
-       xD = sD.INFO,
+     var pI = iI(43596),
+       rI = iI(43672),
+       mI = iI(43620);
+     class EI {
+       constructor(II, JI, iI) {
+         this.name = II, this.from = JI, this.to = iI
+       }
+       clone() {
+         return new EI(this.name, this.from, this.to)
+       }
+     }
+     var gI = iI(43660);
+     const wI = Object.freeze(new pI.i(0, 0, 0, 0)),
+       MI = Object.freeze(pI.v.Zero()),
+       uI = Object.freeze(pI.t.Zero()),
+       xI = Object.freeze(gI.e.Zero()),
+ ... (2 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1140-L1152` → after: `L1799-L1801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1799-L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L1799-L1801) · [Before (L1140-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L1140-L1152)

```diff
-         [sD.DEBUG]: "log",
-         [sD.VERBOSE]: "log",
-         [sD.INFO]: "info",
-         [sD.WARN]: "warn",
-         [sD.ERROR]: "error"
-       },
-       uD = function(DD, JD) {
-         if (JD < DD.logLevel) return;
-         const FD = (new Date).toISOString(),
-           kD = dD[JD];
-         if (!kD) throw new Error(`Attempted to log a message with an invalid logType (value: ${JD})`);
-         for (var sD = arguments.length, UD = new Array(sD > 2 ? sD - 2 : 0), xD = 2; xD < sD; xD++) UD[xD - 2] = arguments[xD];
-         console[kD](`[${FD}]  ${DD.name}:`, ...UD)
+         key: 0,
+         repeatCount: 0,
+         qi: 2
```

#### 77. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1155-L1156` → after: `L1804-L1815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1804-L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L1804-L1815) · [Before (L1155-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L1155-L1156)

```diff
-       constructor(DD) {
-         this.name = DD, this._logLevel = xD, this._logHandler = uD, this._userLogHandler = null, kD.push(this)
+       static _PrepareAnimation(II, JI, iI, mI, EI, wI, MI, uI) {
+         let xI;
+         if (!isNaN(parseFloat(EI)) && isFinite(EI) ? xI = DI.ANIMATIONTYPE_FLOAT : EI instanceof pI.i ? xI = DI.ANIMATIONTYPE_QUATERNION : EI instanceof pI.v ? xI = DI.ANIMATIONTYPE_VECTOR3 : EI instanceof pI.t ? xI = DI.ANIMATIONTYPE_VECTOR2 : EI instanceof rI.b ? xI = DI.ANIMAT … [truncated]
+         const kI = new DI(II, JI, iI, xI, MI),
+           eI = [{
+             frame: 0,
+             value: EI
+           }, {
+             frame: mI,
+             value: wI
+           }];
+         return kI.setKeys(eI), void 0 !== uI && kI.setEasingFunction(uI), kI
```

#### 78. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1158-L1159` → after: `L1817-L1818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1817-L1818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L1817-L1818) · [Before (L1158-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L1158-L1159)

```diff
-       get logLevel() {
-         return this._logLevel
+       get runtimeAnimations() {
+         return this._runtimeAnimations
```

#### 79. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1161-L1163` → after: `L1820-L1823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1820-L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L1820-L1823) · [Before (L1161-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L1161-L1163)

```diff
-       set logLevel(DD) {
-         if (!(DD in sD)) throw new TypeError(`Invalid value "${DD}" assigned to \`logLevel\``);
-         this._logLevel = DD
+       get hasRunningRuntimeAnimations() {
+         for (const II of this._runtimeAnimations)
+           if (!II.isStopped()) return !0;
+         return !1
```

#### 80. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1165-L1166` → after: `L1825-L1826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1825-L1826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L1825-L1826) · [Before (L1165-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L1165-L1166)

```diff
-       setLogLevel(DD) {
-         this._logLevel = "string" === typeof DD ? UD[DD] : DD
+       constructor(II, JI, iI, pI, rI, mI) {
+         this.name = II, this.targetProperty = JI, this.framePerSecond = iI, this.dataType = pI, this.qi = rI, this.enableBlending = mI, this._easingFunction = null, this._runtimeAnimations = new Array, this._events = new Array, this.blendingSpeed = .01, this._ranges = {}, this._c … [truncated]
```

#### 81. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1168-L1169` → after: `L1828-L1836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1828-L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L1828-L1836) · [Before (L1168-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L1168-L1169)

```diff
-       get logHandler() {
-         return this._logHandler
+       toString(II) {
+         let JI = "Name: " + this.name + ", property: " + this.targetProperty;
+         if (JI += ", datatype: " + ["Float", "pC", "Quaternion", "Matrix", "Color3", "Vector2"][this.dataType], JI += ", nKeys: " + (this._keys ? this._keys.length : "none"), JI += ", nRanges: " + (this._ranges ? Object.keys(this._ranges).length : "none"), II) {
+           JI += ", Ranges: {";
+           let II = !0;
+           for (const iI in this._ranges) II || (JI += ", "), II = !1, JI += iI;
+           JI += "}"
+         }
+         return JI
```

#### 82. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1171-L1173` → after: `L1838-L1839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1838-L1839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L1838-L1839) · [Before (L1171-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L1171-L1173)

```diff
-       set logHandler(DD) {
-         if ("function" !== typeof DD) throw new TypeError("Value assigned to `logHandler` must be a function");
-         this._logHandler = DD
+       addEvent(II) {
+         this._events.push(II), this._events.sort(((II, JI) => II.frame - JI.frame))
```

#### 83. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1175-L1176` → after: `L1841-L1842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1841-L1842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L1841-L1842) · [Before (L1175-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L1175-L1176)

```diff
-       get userLogHandler() {
-         return this._userLogHandler
+       removeEvents(II) {
+         for (let JI = 0; JI < this._events.length; JI++) this._events[JI].frame === II && (this._events.splice(JI, 1), JI--)
```

#### 84. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1178-L1179` → after: `L1844-L1845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1844-L1845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L1844-L1845) · [Before (L1178-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L1178-L1179)

```diff
-       set userLogHandler(DD) {
-         this._userLogHandler = DD
+       getEvents() {
+         return this._events
```

#### 85. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1181-L1183` → after: `L1847-L1848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1847-L1848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L1847-L1848) · [Before (L1181-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L1181-L1183)

```diff
-       debug() {
-         for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
-         this._userLogHandler && this._userLogHandler(this, sD.DEBUG, ...JD), this._logHandler(this, sD.DEBUG, ...JD)
+       createRange(II, JI, iI) {
+         this._ranges[II] || (this._ranges[II] = new EI(II, JI, iI))
```

#### 86. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1185-L1187` → after: `L1850-L1860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1850-L1860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L1850-L1860) · [Before (L1185-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L1185-L1187)

```diff
-       log() {
-         for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
-         this._userLogHandler && this._userLogHandler(this, sD.VERBOSE, ...JD), this._logHandler(this, sD.VERBOSE, ...JD)
+       deleteRange(II) {
+         let JI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         const iI = this._ranges[II];
+         if (iI) {
+           if (JI) {
+             const II = iI.from,
+               JI = iI.to;
+             for (let iI = this._keys.length - 1; iI >= 0; iI--) this._keys[iI].frame >= II && this._keys[iI].frame <= JI && this._keys.splice(iI, 1)
+           }
+           this._ranges[II] = null
+         }
```

#### 87. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1189-L1191` → after: `L1862-L1863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1862-L1863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L1862-L1863) · [Before (L1189-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L1189-L1191)

```diff
-       info() {
-         for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
-         this._userLogHandler && this._userLogHandler(this, sD.INFO, ...JD), this._logHandler(this, sD.INFO, ...JD)
+       getRange(II) {
+         return this._ranges[II]
```

#### 88. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1193-L1195` → after: `L1865-L1866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1865-L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L1865-L1866) · [Before (L1193-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L1193-L1195)

```diff
-       warn() {
-         for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
-         this._userLogHandler && this._userLogHandler(this, sD.WARN, ...JD), this._logHandler(this, sD.WARN, ...JD)
+       getKeys() {
+         return this._keys
```

#### 89. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1197-L1199` → after: `L1868-L1871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1868-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L1868-L1871) · [Before (L1197-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L1197-L1199)

```diff
-       error() {
-         for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
-         this._userLogHandler && this._userLogHandler(this, sD.ERROR, ...JD), this._logHandler(this, sD.ERROR, ...JD)
+       getHighestFrame() {
+         let II = 0;
+         for (let JI = 0, iI = this._keys.length; JI < iI; JI++) II < this._keys[JI].frame && (II = this._keys[JI].frame);
+         return II
```

#### 90. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1201-L1222` → after: `L1873-L4443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1873-L4443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L1873-L4443) · [Before (L1201-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L1201-L1222)

```diff
-     }
- 
-     function zD(DD) {
-       kD.forEach((JD => {
-         JD.setLogLevel(DD)
-       }))
-     }
- 
-     function jD(DD, JD) {
-       for (const FD of kD) {
-         let kD = null;
-         JD && JD.level && (kD = UD[JD.level]), FD.userLogHandler = null === DD ? null : function(JD, FD) {
-           for (var UD = arguments.length, xD = new Array(UD > 2 ? UD - 2 : 0), dD = 2; dD < UD; dD++) xD[dD - 2] = arguments[dD];
-           const uD = xD.map((DD => {
-             if (null == DD) return null;
-             if ("string" === typeof DD) return DD;
- ... (6 more removed lines; see GitHub link above)
+       getEasingFunction() {
+         return this._easingFunction
+       }
+       setEasingFunction(II) {
+         this._easingFunction = II
+       }
+       floatInterpolateFunction(II, JI, iI) {
+         return (0, mI.l)(II, JI, iI)
+       }
+       floatInterpolateFunctionWithTangents(II, JI, iI, pI, rI) {
+         return (0, mI.h)(II, JI, iI, pI, rI)
+       }
+       quaternionInterpolateFunction(II, JI, iI) {
+         return pI.i.Slerp(II, JI, iI)
+       }
+       quaternionInterpolateFunctionWithTangents(II, JI, iI, rI, mI) {
+ ... (2555 more added lines; see GitHub link above)
```

#### 91. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1224-L1229` → after: `L4445-L4609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4445-L4609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/339.js#L4445-L4609) · [Before (L1224-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/339.js#L1224-L1229)

```diff
-           })).filter((DD => DD)).join(" ");
-           FD >= (null !== kD && void 0 !== kD ? kD : JD.logLevel) && DD({
-             level: sD[FD].toLowerCase(),
-             message: uD,
-             args: xD,
-             type: JD.name
+             this._buffer = wI, EI ? (this.delayLoadState = 4, this._delayedOnLoad = iI, this._delayedOnError = rI) : this._loadTexture(iI, rI)
+           }
+           delayLoad(II) {
+             4 === this.delayLoadState && (II && (this._forcedExtension = II), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
+           }
+           getReflectionTextureMatrix() {
+             return this._textureMatrix
+           }
+           setReflectionTextureMatrix(II) {
+             if (II.updateFlag === this._textureMatrix.updateFlag) return;
+             if (II.isIdentity() !== this._textureMatrix.isIdentity() && this.k_()?.markAllMaterialsAsDirty(1, (II => -1 !== II.getActiveTextures().indexOf(this))), this._textureMatrix = II, !this.k_()?.useRightHandedSystem) return;
+             const JI = EI.p.pC[0],
+               iI = EI.p.Quaternion[0],
+               pI = EI.p.pC[1];
+             this._textureMatrix.decompose(JI, iI, pI), iI.z *= -1, iI.w *= -1, EI.e.ComposeToRef(JI, iI, pI, this._textureMatrixRefraction)
+           }
+ ... (149 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/340.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/340.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f)

#### 1. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5-L53` → after: `L4-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L4-L70) · [Before (L5-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L5-L53)

```diff
-   43800: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       getAnalytics: () => lJ,
-       getGoogleAnalyticsClientId: () => wJ,
-       initializeAnalytics: () => OJ,
-       isSupported: () => QJ,
-       logEvent: () => FF,
-       setAnalyticsCollectionEnabled: () => DF,
-       setConsent: () => kF,
-       setCurrentScreen: () => XJ,
-       setDefaultEventParameters: () => JF,
-       setUserId: () => WJ,
-       setUserProperties: () => AJ,
-       settings: () => vJ
-     });
-     var kD = FD(43784),
- ... (33 more removed lines; see GitHub link above)
+   43780: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => gI,
+       g: () => DI,
+       k: () => MI,
+       l: () => wI
+     });
+     var pI = iI(43551),
+       rI = iI(43461),
+       mI = iI(43701),
+       EI = iI(43576);
+     class gI {
+       get pB() {
+         return this._isDisposed
+       }
+       constructor(II, JI, iI) {
+ ... (51 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L56-L74` → after: `L73-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L73-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L73-L180) · [Before (L56-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L56-L74)

```diff
- 
-     function rD(DD) {
-       return "function" === typeof DD ? hD(DD) : (DD instanceof IDBTransaction && function(DD) {
-         if (zD.has(DD)) return;
-         const JD = new Promise(((JD, FD) => {
-           const kD = () => {
-               DD.removeEventListener("complete", sD), DD.removeEventListener("error", UD), DD.removeEventListener("abort", UD)
-             },
-             sD = () => {
-               JD(), kD()
-             },
-             UD = () => {
-               FD(DD.error || new DOMException("AbortError", "AbortError")), kD()
-             };
-           DD.addEventListener("complete", sD), DD.addEventListener("error", UD), DD.addEventListener("abort", UD)
-         }));
- ... (3 more removed lines; see GitHub link above)
+     class wI {
+       get pB() {
+         return this._isDisposed
+       }
+       get instanceDivisor() {
+         return this._instanceDivisor
+       }
+       set instanceDivisor(II) {
+         const JI = 0 != II;
+         this._instanceDivisor = II, JI !== this._instanced && (this._instanced = JI, this._computeHashCode())
+       }
+       get _maxVerticesCount() {
+         const II = this.getData();
+         return II ? Array.isArray(II) ? II.length / (this.byteStride / 4) - this.byteOffset / 4 : (II.byteLength - this.byteOffset) / this.byteStride : 0
+       }
+       constructor(II, JI, iI, pI, rI, EI, xI, kI, eI, PI) {
+ ... (92 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L78-L97` → after: `L184-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L184-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L184-L205) · [Before (L78-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L78-L97)

```diff
-       if (DD instanceof IDBRequest) return function(DD) {
-         const JD = new Promise(((JD, FD) => {
-           const kD = () => {
-               DD.removeEventListener("success", sD), DD.removeEventListener("error", UD)
-             },
-             sD = () => {
-               JD(GD(DD.result)), kD()
-             },
-             UD = () => {
-               FD(DD.error), kD()
-             };
-           DD.addEventListener("success", sD), DD.addEventListener("error", UD)
-         }));
-         return JD.then((JD => {
-           JD instanceof IDBCursor && pD.set(JD, DD)
-         })).catch((() => {})), eD.set(JD, DD), JD
- ... (4 more removed lines; see GitHub link above)
+       switch (II) {
+         case wI.UVKind:
+         case wI.UV2Kind:
+         case wI.UV3Kind:
+         case wI.UV4Kind:
+         case wI.UV5Kind:
+         case wI.UV6Kind:
+           return 2;
+         case wI.NormalKind:
+         case wI.PositionKind:
+           return 3;
+         case wI.ColorKind:
+         case wI.ColorInstanceKind:
+         case wI.MatricesIndicesKind:
+         case wI.MatricesIndicesExtraKind:
+         case wI.MatricesWeightsKind:
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L141` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L209) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L141)

```diff
-       return DD instanceof UD.i && DD.code.includes("request-failed")
+       return II instanceof Int8Array ? wI.BYTE : II instanceof Uint8Array ? wI.UNSIGNED_BYTE : II instanceof Int16Array ? wI.SHORT : II instanceof Uint16Array ? wI.UNSIGNED_SHORT : II instanceof Int32Array ? wI.INT : II instanceof Uint32Array ? wI.UNSIGNED_INT : wI.FLOAT
```

#### 5. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L145-L148` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L213) · [Before (L145-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L145-L148)

```diff
-       let {
-         projectId: JD
-       } = DD;
-       return `https://firebaseinstallations.googleapis.com/v1/projects/${JD}/installations`
+       return (0, mI.l)(II)
```

#### 6. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L151-L167` → after: `L216-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L216-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L216-L219) · [Before (L151-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L151-L167)

```diff
-     function KD(DD) {
-       return {
-         token: DD.token,
-         requestStatus: 2,
-         expiresIn: (JD = DD.expiresIn, Number(JD.replace("s", "000"))),
-         creationTime: Date.now()
-       };
-       var JD
-     }
-     async function ED(DD, JD) {
-       const FD = (await JD.json()).error;
-       return TD.create("request-failed", {
-         requestName: DD,
-         serverCode: FD.code,
-         serverMessage: FD.message,
-         serverStatus: FD.status
- ... (1 more removed lines; see GitHub link above)
+     function kI(II, JI, iI, pI, rI, EI, gI, wI) {
+       (0, mI.f)(II, JI, iI, pI, rI, EI, gI, ((II, JI) => {
+         for (let iI = 0; iI < pI; iI++) wI(II[iI], JI + iI)
+       }))
```

#### 7. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L170-L178` → after: `L222-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L222-L223) · [Before (L170-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L170-L178)

```diff
-     function YD(DD) {
-       let {
-         apiKey: JD
-       } = DD;
-       return new Headers({
-         "Content-Type": "application/json",
-         Accept: "application/json",
-         "x-goog-api-key": JD
-       })
+     function eI(II, JI, iI, pI, rI, EI, gI, wI) {
+       return (0, mI.k)(II, JI, iI, pI, rI, EI, gI, wI)
```

#### 8. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L181-L192` → after: `L228-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L228-L229) · [Before (L181-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L181-L192)

```diff
-     function MD(DD, JD) {
-       let {
-         refreshToken: FD
-       } = JD;
-       const kD = YD(DD);
-       return kD.append("Authorization", function(DD) {
-         return `${ZD} ${DD}`
-       }(FD)), kD
-     }
-     async function ND(DD) {
-       const JD = await DD();
-       return JD.status >= 500 && JD.status < 600 ? DD() : JD
+     function DI() {
+       PI || (PI = !0, wI.DeduceStride = MI, wI.GetDataType = uI, wI.GetTypeByteLength = xI, wI.ForEach = kI, wI.GetFloatData = eI)
```

#### 9. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L195-L198` → after: `L244-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L244-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L244-L272) · [Before (L195-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L195-L198)

```diff
-     function aD(DD) {
-       return new Promise((JD => {
-         setTimeout(JD, DD)
-       }))
+     function mI(II, JI, iI, pI) {
+       switch (JI) {
+         case 5120: {
+           let JI = II.getInt8(iI);
+           return pI && (JI = Math.max(JI / 127, -1)), JI
+         }
+         case 5121: {
+           let JI = II.getUint8(iI);
+           return pI && (JI /= 255), JI
+         }
+         case 5122: {
+           let JI = II.getInt16(iI, !0);
+           return pI && (JI = Math.max(JI / 32767, -1)), JI
+         }
+         case 5123: {
+           let JI = II.getUint16(iI, !0);
+ ... (13 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L202-L213` → after: `L275-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L275-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L275-L302) · [Before (L202-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L202-L213)

```diff
-     function HD() {
-       try {
-         const DD = new Uint8Array(17);
-         (self.crypto || self.msCrypto).getRandomValues(DD), DD[0] = 112 + DD[0] % 16;
-         const JD = function(DD) {
-           const JD = (FD = DD, btoa(String.fromCharCode(...FD)).replace(/\+/g, "-").replace(/\//g, "_"));
-           var FD;
-           return JD.substr(0, 22)
-         }(DD);
-         return RD.test(JD) ? JD : ""
-       } catch (DD) {
-         return ""
+     function EI(II, JI, iI, pI, mI) {
+       switch (JI) {
+         case 5120:
+           pI && (mI = Math.round(127 * mI)), II.setInt8(iI, mI);
+           break;
+         case 5121:
+           pI && (mI = Math.round(255 * mI)), II.setUint8(iI, mI);
+           break;
+         case 5122:
+           pI && (mI = Math.round(32767 * mI)), II.setInt16(iI, mI, !0);
+           break;
+         case 5123:
+           pI && (mI = Math.round(65535 * mI)), II.setUint16(iI, mI, !0);
+           break;
+         case 5131:
+           II.setUint16(iI, (0, rI.h)(mI), !0);
+ ... (12 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L218-L249` → after: `L307-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L307-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L307-L321) · [Before (L218-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L218-L249)

```diff
-       return `${DD.appName}!${DD.appId}`
-     }
-     const gD = new Map;
- 
-     function vD(DD, JD) {
-       const FD = oD(DD);
-       PD(FD, JD),
-         function(DD, JD) {
-           const FD = OD();
-           FD && FD.postMessage({
-             key: DD,
-             fid: JD
-           });
-           QD()
-         }(FD, JD)
-     }
- ... (16 more removed lines; see GitHub link above)
+       switch (II) {
+         case 5120:
+         case 5121:
+           return 1;
+         case 5122:
+         case 5123:
+         case 5131:
+           return 2;
+         case 5124:
+         case 5125:
+         case 5126:
+           return 4;
+         default:
+           throw new Error(`Invalid type '${II}'`)
+       }
```

#### 12. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L254-L262` → after: `L324-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L324-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L324-L337) · [Before (L254-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L254-L262)

```diff
-     function WD() {
-       return wD || (wD = function(DD, JD) {
-         let {
-           blocked: FD,
-           upgrade: kD,
-           blocking: sD,
-           terminated: UD
-         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const xD = indexedDB.open(DD, JD),
+     function wI(II, JI, iI, pI, rI, wI, MI, uI) {
+       const xI = new Array(pI),
+         kI = new Array(pI);
+       if (II instanceof Array) {
+         let rI = JI / 4;
+         const mI = iI / 4;
+         for (let JI = 0; JI < wI; JI += pI) {
+           for (let JI = 0; JI < pI; JI++) xI[JI] = kI[JI] = II[rI + JI];
+           uI(kI, JI);
+           for (let JI = 0; JI < pI; JI++) xI[JI] !== kI[JI] && (II[rI + JI] = kI[JI]);
+           rI += mI
+         }
+       } else {
+         const eI = ArrayBuffer.isView(II) ? new DataView(II.buffer, II.byteOffset, II.byteLength) : new DataView(II),
```

#### 13. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L264-L271` → after: `L339-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L339-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L339-L343) · [Before (L264-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L264-L271)

```diff
-         return kD && xD.addEventListener("upgradeneeded", (DD => {
-           kD(GD(xD.result), DD.oldVersion, DD.newVersion, GD(xD.transaction))
-         })), FD && xD.addEventListener("blocked", (() => FD())), dD.then((DD => {
-           UD && DD.addEventListener("close", (() => UD())), sD && DD.addEventListener("versionchange", (() => sD()))
-         })).catch((() => {})), dD
-       }("firebase-installations-database", 1, {
-         upgrade: (DD, JD) => {
-           if (0 === JD) DD.createObjectStore(XD)
+         for (let II = 0; II < wI; II += pI) {
+           for (let II = 0, iI = JI; II < pI; II++, iI += PI) xI[II] = kI[II] = mI(eI, rI, iI, MI);
+           uI(kI, II);
+           for (let II = 0, iI = JI; II < pI; II++, iI += PI) xI[II] !== kI[II] && EI(eI, rI, iI, MI, kI[II]);
+           JI += iI
```

#### 14. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L408-L432` → after: `L348-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L348-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L348-L355) · [Before (L408-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L408-L432)

```diff
-     function UJ(DD) {
-       return 1 === (JD = DD).registrationStatus && JD.registrationTime + cD < Date.now() ? {
-         fid: DD.fid,
-         registrationStatus: 0
-       } : DD;
-       var JD
-     }
-     async function xJ(DD, JD) {
-       let {
-         appConfig: FD,
-         heartbeatServiceProvider: kD
-       } = DD;
-       const sD = function(DD, JD) {
-           let {
-             fid: FD
-           } = JD;
- ... (9 more removed lines; see GitHub link above)
+     function MI(II, JI, iI, rI, mI, EI, MI, uI) {
+       const xI = JI * gI(iI),
+         kI = MI * JI;
+       if (5126 !== iI || mI !== xI) {
+         const pI = new Float32Array(kI);
+         return wI(II, rI, mI, JI, iI, kI, EI, ((II, iI) => {
+           for (let rI = 0; rI < JI; rI++) pI[iI + rI] = II[rI]
+         })), pI
```

#### 15. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L434-L497` → after: `L357-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L357-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L357-L360) · [Before (L434-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L434-L497)

```diff
-       const dD = {
-           installation: {
-             sdkVersion: CD,
-             appId: FD.appId
-           }
-         },
-         uD = {
-           method: "POST",
-           headers: UD,
-           body: JSON.stringify(dD)
-         },
-         pD = await ND((() => fetch(sD, uD)));
-       if (pD.ok) {
-         return KD(await pD.json())
-       }
-       throw await ED("Generate Auth Token", pD)
- ... (48 more removed lines; see GitHub link above)
+       if (!(II instanceof Array || II instanceof Float32Array) || 0 !== rI || II.length !== kI) {
+         if (II instanceof Array) {
+           const JI = rI / 4;
+           return II.slice(JI, JI + kI)
```

#### 16. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L499-L528` → after: `L362-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L362-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L362-L368) · [Before (L499-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L499-L528)

```diff
-       }));
-       return JD ? await JD : kD.authToken
-     }
- 
-     function uJ(DD) {
-       return JJ(DD, (DD => {
-         if (!pJ(DD)) throw TD.create("not-registered");
-         const JD = DD.authToken;
-         return 1 === (FD = JD).requestStatus && FD.requestTime + cD < Date.now() ? Object.assign(Object.assign({}, DD), {
-           authToken: {
-             requestStatus: 0
-           }
-         }) : DD;
-         var FD
-       }))
-     }
- ... (14 more removed lines; see GitHub link above)
+         if (ArrayBuffer.isView(II)) {
+           const JI = II.byteOffset + rI;
+           return 0 !== (3 & JI) && (pI.e.Warn("Float array must be aligned to 4-bytes border"), uI = !0), uI ? new Float32Array(II.buffer.slice(JI, JI + kI * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(II.buffer, JI, kI)
+         }
+         return new Float32Array(II, rI, kI)
+       }
+       return uI ? II.slice() : II
```

#### 17. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L531-L571` → after: `L371-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L371-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L371-L405) · [Before (L531-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L531-L571)

```diff
-     function jJ(DD) {
-       return TD.create("missing-app-config-values", {
-         valueName: DD
-       })
-     }
-     const tJ = "installations",
-       eJ = DD => {
-         const JD = DD.getProvider("app").getImmediate(),
-           FD = function(DD) {
-             if (!DD || !DD.options) throw jJ("App Configuration");
-             if (!DD.name) throw jJ("App Name");
-             const JD = ["projectId", "apiKey", "appId"];
-             for (const FD of JD)
-               if (!DD.options[FD]) throw jJ(FD);
-             return {
-               appName: DD.name,
- ... (25 more removed lines; see GitHub link above)
+     function uI(II, JI, iI, rI, mI, EI, MI) {
+       const uI = gI(iI),
+         xI = function(II) {
+           switch (II) {
+             case 5120:
+               return Int8Array;
+             case 5121:
+               return Uint8Array;
+             case 5122:
+               return Int16Array;
+             case 5123:
+             case 5131:
+               return Uint16Array;
+             case 5124:
+               return Int32Array;
+             case 5125:
+ ... (19 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L573-L599` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L407) · [Before (L573-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L573-L599)

```diff
-       };
-     (0, kD.z)(new xD.e(tJ, eJ, "PUBLIC")), (0, kD.z)(new xD.e("installations-internal", yJ, "PRIVATE")), (0, kD.W)(qD, ID), (0, kD.W)(qD, ID, "esm2017");
-     const hJ = "analytics",
-       rJ = "https://www.googletagmanager.com/gtag/js",
-       GJ = new sD.e("@firebase/analytics"),
-       BJ = {
-         "already-exists": "A Firebase Analytics instance with the appId {$id}  already exists. Only one Firebase Analytics instance can be created for each appId.",
-         "already-initialized": "initializeAnalytics() cannot be called again with different options than those it was initially called with. It can be called again with the same options to return the existing instance, or getAnalytics() can be used to get a reference to the alrea … [truncated]
-         "already-initialized-settings": "Firebase Analytics has already been initialized.settings() must be called before initializing any Analytics instanceor it will have no effect.",
-         "interop-component-reg-failed": "Firebase Analytics Interop Component failed to instantiate: {$reason}",
-         "invalid-analytics-context": "Firebase Analytics is not supported in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}",
-         "indexeddb-unavailable": "IndexedDB unavailable or restricted in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}",
-         "fetch-throttle": "The config fetch request timed out while in an exponential backoff state. Unix timestamp in milliseconds when fetch request throttling ends: {$throttleEndTimeMillis}.",
-         "config-fetch-failed": "Dynamic config fetch failed: [{$httpStatus}] {$responseMessage}",
-         "no-api-key": 'The "apiKey" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid API key.',
-         "no-app-id": 'The "appId" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid app ID.',
- ... (11 more removed lines; see GitHub link above)
+         return new xI(II.slice(pI, pI + kI))
```

#### 19. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L601` → after: `L409-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L409-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L409-L422) · [Before (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L601)

```diff
-       return DD
+       let eI, PI = rI;
+       ArrayBuffer.isView(II) ? (eI = II.buffer, PI += II.byteOffset) : eI = II;
+       if (PI + (EI - 1) * mI + JI * uI > eI.byteLength) throw new Error("Last accessed byte is out of bounds.");
+       const DI = JI * uI;
+       if (mI < DI) throw new Error("Byte stride cannot be smaller than the component's byte size.");
+       if (mI !== DI) {
+         const II = new xI(kI),
+           iI = new Uint8Array(eI, PI),
+           pI = new Uint8Array(II.buffer),
+           rI = JI * uI;
+         for (let JI = 0, gI = 0, wI = 0; JI < EI; JI++, gI += mI, wI += rI) pI.set(iI.subarray(gI, gI + rI), wI);
+         return II
+       }
+       return 1 !== uI && 0 !== (PI & uI - 1) && (pI.e.Warn("Array must be aligned to border of element size. Data will be copied."), MI = !0), MI ? new xI(eI.slice(PI, PI + kI * uI)) : new xI(eI, PI, kI)
```

#### 20. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L604-L605` → after: `L425-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L425-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L425-L443) · [Before (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L604-L605)

```diff
-     function fJ(DD) {
-       return Promise.all(DD.map((DD => DD.catch((DD => DD)))))
+     function xI(II, JI, iI, rI, mI, EI, MI, uI) {
+       const xI = JI * gI(iI),
+         kI = MI * JI;
+       if (uI.length !== kI) throw new Error("Output length is not valid");
+       if (5126 === iI && mI === xI)
+         if (II instanceof Array) {
+           const JI = rI / 4;
+           uI.set(II, JI)
+         } else if (ArrayBuffer.isView(II)) {
+         const JI = II.byteOffset + rI;
+         if (0 !== (3 & JI)) return pI.e.Warn("Float array must be aligned to 4-bytes border"), void uI.set(new Float32Array(II.buffer.slice(JI, JI + kI * Float32Array.BYTES_PER_ELEMENT)));
+         const iI = new Float32Array(II.buffer, JI, kI);
+         uI.set(iI)
+       } else {
+         const JI = new Float32Array(II, rI, kI);
+         uI.set(JI)
+ ... (3 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L608-L617` → after: `L446-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L446-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L446-L450) · [Before (L608-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L608-L617)

```diff
-     function nJ(DD, JD) {
-       const FD = function(DD, JD) {
-           let FD;
-           return window.trustedTypes && (FD = window.trustedTypes.createPolicy(DD, JD)), FD
-         }("firebase-js-sdk-policy", {
-           createScriptURL: SJ
-         }),
-         kD = document.createElement("script"),
-         sD = `${rJ}?l=${DD}&id=${JD}`;
-       kD.src = FD ? null === FD || void 0 === FD ? void 0 : FD.createScriptURL(sD) : sD, kD.async = !0, document.head.appendChild(kD)
+     function kI(II) {
+       const JI = II.buffer;
+       if (JI instanceof ArrayBuffer) return II;
+       const iI = new ArrayBuffer(II.byteLength);
+       return new Uint8Array(iI).set(new Uint8Array(JI, II.byteOffset, II.byteLength)), iI
```

#### 22. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L619-L675` → after: `L452-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L452-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L452-L459) · [Before (L619-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L619-L675)

```diff
- 
-     function qJ(DD, JD, FD, kD) {
-       return async function(sD) {
-         try {
-           for (var UD = arguments.length, xD = new Array(UD > 1 ? UD - 1 : 0), dD = 1; dD < UD; dD++) xD[dD - 1] = arguments[dD];
-           if ("event" === sD) {
-             const [kD, sD] = xD;
-             await async function(DD, JD, FD, kD, sD) {
-               try {
-                 let UD = [];
-                 if (sD && sD.send_to) {
-                   let DD = sD.send_to;
-                   Array.isArray(DD) || (DD = [DD]);
-                   const kD = await fJ(FD);
-                   for (const FD of DD) {
-                     const DD = kD.find((DD => DD.measurementId === FD)),
- ... (41 more removed lines; see GitHub link above)
+   },
+   43551: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => pI
+     });
+     class pI {
+       get underlyingResource() {
+         return null
```

#### 23. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L680-L715` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L462) · [Before (L680-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L680-L715)

```diff
-         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-           JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
-         this.throttleMetadata = DD, this.intervalMillis = JD
-       }
-       getThrottleMetadata(DD) {
-         return this.throttleMetadata[DD]
-       }
-       setThrottleMetadata(DD, JD) {
-         this.throttleMetadata[DD] = JD
-       }
-       deleteThrottleMetadata(DD) {
-         delete this.throttleMetadata[DD]
-       }
-     };
- 
-     function cJ(DD) {
- ... (20 more removed lines; see GitHub link above)
+         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = pI._Counter++
```

#### 24. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L730-L734` → after: `L465-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L465-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L465-L483) · [Before (L730-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L730-L734)

```diff
-     async function ZJ(DD, JD, FD) {
-       let {
-         throttleEndTimeMillis: kD,
-         backoffCount: sD
-       } = JD, xD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : IJ;
+     pI._Counter = 0
+   },
+   43870: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => DI
+     });
+     var pI = iI(43640),
+       rI = iI(43642),
+       mI = iI(43747),
+       EI = iI(43440),
+       gI = iI(43596),
+       wI = iI(43879),
+       MI = iI(43461),
+       uI = iI(43498),
+       xI = iI(43884),
+       kI = iI(43836),
+ ... (3 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L736-L739` → after: `L485-L25814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L485-L25814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L485-L25814) · [Before (L736-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L736-L739)

```diff
-       const {
-         appId: uD,
-         measurementId: pD
-       } = DD;
+       let JI, iI, DI, LI, XI, HI, qI, hI, ZI, KI, yI, cI, nI, CI, FI, NI, AI, VI, bI = wI.c,
+         WI = [],
+         GI = [],
+         jI = [],
+         oI = [],
+         fI = [],
+         sI = [],
+         tI = [],
+         SI = [],
+         TI = [],
+         dI = [],
+         aI = [],
+         OI = [],
+         YI = [],
+         RI = [],
+         QI = [],
+ ... (25314 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L741-L750` → after: `L25816-L28981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25816-L28981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L25816-L28981) · [Before (L741-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L741-L750)

```diff
-         await
-         function(DD, JD) {
-           return new Promise(((FD, kD) => {
-             const sD = Math.max(JD - Date.now(), 0),
-               UD = setTimeout(FD, sD);
-             DD.addEventListener((() => {
-               clearTimeout(UD), kD(LJ.create("fetch-throttle", {
-                 throttleEndTimeMillis: JD
-               }))
-             }))
+         if (II()) return JI(), !0
+       } catch (pI) {
+         return iI?.(pI), !0
+       }
+       return !1
+     }
+     const EI = function(II, JI, iI) {
+       let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16,
+         rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3e4,
+         EI = arguments.length > 6 ? arguments[6] : void 0;
+       if ((!(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5]) && mI(II, JI, iI)) return null;
+       const gI = setInterval((() => {
+         mI(II, JI, iI) ? clearInterval(gI) : (rI -= pI, rI < 0 && (clearInterval(gI), iI?.(new Error("Operation timed out after maximum retries. " + (EI || "")), !0)))
+       }), pI);
+       return () => clearInterval(gI)
+     }
+ ... (3150 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L758` → after: `L28984-L29571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28984-L29571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L28984-L29571) · [Before (L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L758)

```diff
-         throw zD
+         this.registerBeforeRender(JI)
+       }
+       executeOnceBeforeRender(II, JI) {
+         void 0 !== JI ? setTimeout((() => {
+           this._executeOnceBeforeRender(II)
+         }), JI) : this._executeOnceBeforeRender(II)
+       }
+       addPendingData(II) {
+         this._pendingData.push(II)
+       }
+       removePendingData(II) {
+         const JI = this.isLoading,
+           iI = this._pendingData.indexOf(II); - 1 !== iI && this._pendingData.splice(iI, 1), JI && !this.isLoading && this.onDataLoadedObservable.notifyObservers(this)
+       }
+       getWaitingItemsCount() {
+         return this._pendingData.length
+ ... (572 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L760-L779` → after: `L29573-L29576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29573-L29576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L29573-L29576) · [Before (L760-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L760-L779)

```diff
-       try {
-         const JD = await async function(DD) {
-           var JD;
-           const {
-             appId: FD,
-             apiKey: kD
-           } = DD, sD = {
-             method: "GET",
-             headers: cJ(kD)
-           }, UD = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", FD), xD = await fetch(UD, sD);
-           if (200 !== xD.status && 304 !== xD.status) {
-             let DD = "";
-             try {
-               const FD = await xD.json();
-               (null === (JD = FD.error) || void 0 === JD ? void 0 : JD.message) && (DD = FD.error.message)
-             } catch (dD) {}
- ... (4 more removed lines; see GitHub link above)
+       _evaluateSubMesh(II, JI, iI, pI) {
+         if (pI || II.isInFrustum(this._frustumPlanes)) {
+           for (let pI = 0, rI = this._evaluateSubMeshStage; pI < rI.length; pI++) {
+             rI[pI].action(JI, II)
```

#### 29. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L781-L795` → after: `L29578-L29579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29578-L29579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L29578-L29579) · [Before (L781-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L781-L795)

```diff
-           return xD.json()
-         }(DD);
-         return xD.deleteThrottleMetadata(uD), JD
-       } catch (zD) {
-         const JD = zD;
-         if (! function(DD) {
-             if (!(DD instanceof UD.i) || !DD.customData) return !1;
-             const JD = Number(DD.customData.httpStatus);
-             return 429 === JD || 500 === JD || 503 === JD || 504 === JD
-           }(JD)) {
-           if (xD.deleteThrottleMetadata(uD), pD) return GJ.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${pD} provided in the "measurementId" field in the local Firebase config. [${null===JD||void 0===JD?void 0:JD.me … [truncated]
-             appId: uD,
-             measurementId: pD
-           };
-           throw zD
+           const iI = II.ziI();
+           null !== iI && void 0 !== iI && (iI.hasRenderTargetTextures && null != iI.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(iI) && (this._processedMaterials.push(iI), this._materialsRenderTargets.concatWithNoDuplicate(iI.getRenderTargetTextures())), thi … [truncated]
```

#### 30. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L804-L807` → after: `L29582-L29583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29582-L29583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L29582-L29583) · [Before (L804-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L804-L807)

```diff
-     }
-     class VJ {
-       constructor() {
-         this.listeners = []
+       freeProcessedMaterials() {
+         this._processedMaterials.dispose()
```

#### 31. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L809-L810` → after: `L29585-L29586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29585-L29586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L29585-L29586) · [Before (L809-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L809-L810)

```diff
-       addEventListener(DD) {
-         this.listeners.push(DD)
+       get blockfreeActiveMeshesAndRenderingGroups() {
+         return this._preventFreeActiveMeshesAndRenderingGroups
```

#### 32. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L812-L813` → after: `L29588-L29589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29588-L29589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L29588-L29589) · [Before (L812-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L812-L813)

```diff
-       abort() {
-         this.listeners.forEach((DD => DD()))
+       set blockfreeActiveMeshesAndRenderingGroups(II) {
+         this._preventFreeActiveMeshesAndRenderingGroups !== II && (II && (this.freeActiveMeshes(), this.freeRenderingGroups()), this._preventFreeActiveMeshesAndRenderingGroups = II)
```

#### 33. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L815-L834` → after: `L29591-L30025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29591-L30025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L29591-L30025) · [Before (L815-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L815-L834)

```diff
-     }
-     let bJ, TJ;
- 
-     function iJ(DD) {
-       TJ = DD
-     }
- 
-     function mJ(DD) {
-       bJ = DD
-     }
-     async function KJ(DD, JD, FD, kD, sD, xD, dD) {
-       var uD;
-       const pD = CJ(DD);
-       pD.then((JD => {
-         FD[JD.measurementId] = JD.appId, DD.options.measurementId && JD.measurementId !== DD.options.measurementId && GJ.warn(`The measurement ID in the local Firebase config (${DD.options.measurementId}) does not match the measurement ID fetched from the server (${JD.measurement … [truncated]
-       })).catch((DD => GJ.error(DD))), JD.push(pD);
- ... (4 more removed lines; see GitHub link above)
+       freeActiveMeshes() {
+         if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._activeMeshes.dispose(), this.activeCamera && this.activeCamera._activeMeshes && this.activeCamera._activeMeshes.dispose(), this.activeCameras))
+           for (let II = 0; II < this.activeCameras.length; II++) {
+             const JI = this.activeCameras[II];
+             JI && JI._activeMeshes && JI._activeMeshes.dispose()
+           }
+       }
+       freeRenderingGroups() {
+         if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._renderingManager && this._renderingManager.freeRenderingGroups(), this.textures))
+           for (let II = 0; II < this.textures.length; II++) {
+             const JI = this.textures[II];
+             JI && JI.renderList && JI.freeRenderingGroups()
+           }
+       }
+       _isInIntermediateRendering() {
+         return this._intermediateRendering
+ ... (419 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L836` → after: `L30027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L30027) · [Before (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L836)

```diff
-           await (0, UD.fb)()
+           this.y_.notifyObservers(this)
```

#### 35. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L838-L840` → after: `L30029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L30029) · [Before (L838-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L838-L840)

```diff
-           return GJ.warn(LJ.create("indexeddb-unavailable", {
-             errorInfo: null === DD || void 0 === DD ? void 0 : DD.toString()
-           }).message), !1
+           Ii.e.Error("An error occurred while calling onDisposeObservable!", rI)
```

#### 36. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L842-L855` → after: `L30031-L30051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30031-L30051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L30031-L30051) · [Before (L842-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L842-L855)

```diff
-         return !0
-       }().then((DD => DD ? kD.getId() : void 0)), [jD, tD] = await Promise.all([pD, zD]);
-       (function(DD) {
-         const JD = window.document.getElementsByTagName("script");
-         for (const FD of Object.values(JD))
-           if (FD.src && FD.src.includes(rJ) && FD.src.includes(DD)) return FD;
-         return null
-       })(xD) || nJ(xD, jD.measurementId), TJ && (sD("consent", "default", TJ), iJ(void 0)), sD("js", new Date);
-       const eD = null !== (uD = null === dD || void 0 === dD ? void 0 : dD.config) && void 0 !== uD ? uD : {};
-       return eD.origin = "firebase", eD.update = !0, null != tD && (eD.firebase_id = tD), sD("config", jD.measurementId, eD), bJ && (sD("set", bJ), mJ(void 0)), jD.measurementId
-     }
-     class EJ {
-       constructor(DD) {
-         this.app = DD
+         this.detachControl();
+         const JI = this._engine.getInputElement?.();
+         if (JI)
+           for (let mI = 0; mI < this.cameras.length; mI++) this.cameras[mI].detachControl();
+         this._disposeList(this.animationGroups), this._disposeList(this.lights), this._defaultMaterial && this._defaultMaterial.dispose(), this._disposeList(this.multiMaterials), this._disposeList(this.materials), this._disposeList(this.meshes, (II => II.dispose(!0))), this._disp … [truncated]
+         const iI = this.cameras;
+         this._disposeList(iI), this._disposeList(this.uC), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multivi … [truncated]
+         let pI = this._engine.scenes.indexOf(this);
+         if (pI > -1 && this._engine.scenes.splice(pI, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, LI.h)(), hI.c._LastCreatedScene === this) {
+           hI.c._LastCreatedScene = null;
+           let II = hI.c.Instances.length - 1;
+           for (; II >= 0;) {
+             const JI = hI.c.Instances[II];
+             if (JI.scenes.length > 0) {
+               hI.c._LastCreatedScene = JI.scenes[this._engine.scenes.length - 1];
+               break
+ ... (5 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L857-L858` → after: `L30053-L30057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30053-L30057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L30053-L30057) · [Before (L857-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L857-L858)

```diff
-       _delete() {
-         return delete YJ[this.app.options.appId], Promise.resolve()
+       _disposeList(II, JI) {
+         const iI = II.slice(0);
+         JI = JI ?? (II => II.dispose());
+         for (const pI of iI) JI(pI);
+         II.length = 0
```

#### 38. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L860-L874` → after: `L30059-L30142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30059-L30142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L30059-L30142) · [Before (L860-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L860-L874)

```diff
-     }
-     let YJ = {},
-       MJ = [];
-     const NJ = {};
-     let aJ, RJ, HJ = "dataLayer",
-       oJ = "gtag",
-       gJ = !1;
- 
-     function vJ(DD) {
-       if (gJ) throw LJ.create("already-initialized");
-       DD.dataLayerName && (HJ = DD.dataLayerName), DD.gtagName && (oJ = DD.gtagName)
-     }
- 
-     function PJ(DD, JD, FD) {
-       ! function() {
+       get pB() {
+         return this._isDisposed
+       }
+       clearCachedVertexData() {
+         for (let II = 0; II < this.meshes.length; II++) {
+           const JI = this.meshes[II].geometry;
+           JI && JI.clearCachedData()
+         }
+       }
+       cleanCachedTextureBuffer() {
+         for (const II of this.textures) {
+           II._buffer && (II._buffer = null)
+         }
+       }
+       getWorldExtends(II) {
+         const JI = new uI.v(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+ ... (68 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L876-L911` → after: `L30144-L30148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30144-L30148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L30144-L30148) · [Before (L876-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L876-L911)

```diff
-         if ((0, UD.N)() && DD.push("This is a browser extension environment."), (0, UD.j)() || DD.push("Cookies are not available."), DD.length > 0) {
-           const JD = DD.map(((DD, JD) => `(${JD+1}) ${DD}`)).join(" "),
-             FD = LJ.create("invalid-analytics-context", {
-               errorInfo: JD
-             });
-           GJ.warn(FD.message)
-         }
-       }();
-       const kD = DD.options.appId;
-       if (!kD) throw LJ.create("no-app-id");
-       if (!DD.options.apiKey) {
-         if (!DD.options.measurementId) throw LJ.create("no-api-key");
-         GJ.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${DD.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
-       }
-       if (null != YJ[kD]) throw LJ.create("already-exists", {
-         id: kD
- ... (20 more removed lines; see GitHub link above)
+         for (const rI in II) {
+           const mI = II[rI];
+           MI.e && MI.e.MatchesQuery(mI, JI) && (!iI || iI(mI)) && pI.push(mI)
+         }
+         return pI
```

#### 40. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L913-L943` → after: `L30150-L30151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30150-L30151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L30150-L30151) · [Before (L913-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L913-L943)

```diff
-       YJ[kD] = KJ(DD, MJ, NJ, JD, aJ, HJ, FD);
-       return new EJ(DD)
-     }
- 
-     function lJ() {
-       let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kD.O)();
-       DD = (0, UD.I)(DD);
-       const JD = (0, kD.y)(DD, hJ);
-       return JD.isInitialized() ? JD.getImmediate() : OJ(DD)
-     }
- 
-     function OJ(DD) {
-       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const FD = (0, kD.y)(DD, hJ);
-       if (FD.isInitialized()) {
-         const DD = FD.getImmediate();
- ... (15 more removed lines; see GitHub link above)
+       getMeshesByTags(II, JI) {
+         return this._getByTags(this.meshes, II, JI)
```

#### 41. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L945-L963` → after: `L30153-L30249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30153-L30249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L30153-L30249) · [Before (L945-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L945-L963)

```diff
-     }
- 
-     function XJ(DD, JD, FD) {
-       DD = (0, UD.I)(DD), async function(DD, JD, FD, kD) {
-         if (kD && kD.global) return DD("set", {
-           screen_name: FD
-         }), Promise.resolve();
-         DD("config", await JD, {
-           update: !0,
-           screen_name: FD
-         })
-       }(RJ, YJ[DD.app.options.appId], JD, FD).catch((DD => GJ.error(DD)))
-     }
-     async function wJ(DD) {
-       return DD = (0, UD.I)(DD), async function(DD, JD) {
-         const FD = await JD;
- ... (3 more removed lines; see GitHub link above)
+       getCamerasByTags(II, JI) {
+         return this._getByTags(this.cameras, II, JI)
+       }
+       getLightsByTags(II, JI) {
+         return this._getByTags(this.lights, II, JI)
+       }
+       getMaterialByTags(II, JI) {
+         return this._getByTags(this.materials, II, JI).concat(this._getByTags(this.multiMaterials, II, JI))
+       }
+       getTransformNodesByTags(II, JI) {
+         return this._getByTags(this.transformNodes, II, JI)
+       }
+       setRenderingOrder(II) {
+         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+ ... (81 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L966-L978` → after: `L30252-L30318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30252-L30318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L30252-L30318) · [Before (L966-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L966-L978)

```diff
-       }(RJ, YJ[DD.app.options.appId])
-     }
- 
-     function WJ(DD, JD, FD) {
-       DD = (0, UD.I)(DD), async function(DD, JD, FD, kD) {
-         if (kD && kD.global) return DD("set", {
-           user_id: FD
-         }), Promise.resolve();
-         DD("config", await JD, {
-           update: !0,
-           user_id: FD
-         })
-       }(RJ, YJ[DD.app.options.appId], JD, FD).catch((DD => GJ.error(DD)))
+       }
+       getPerfCollector() {
+         throw (0, ZI.j)("performanceViewerSceneExtension")
+       }
+       setActiveCameraByID(II) {
+         return this.setActiveCameraById(II)
+       }
+       getMaterialByID(II) {
+         return this.getMaterialById(II)
+       }
+       getLastMaterialByID(II) {
+         return this.getLastMaterialById(II)
+       }
+       getTextureByUniqueID(II) {
+         return this.getTextureByUniqueId(II)
+       }
+ ... (51 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L981-L986` → after: `L30323-L30344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30323-L30344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L30323-L30344) · [Before (L981-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L981-L986)

```diff
-     function AJ(DD, JD, FD) {
-       DD = (0, UD.I)(DD), async function(DD, JD, FD, kD) {
-         if (kD && kD.global) {
-           const JD = {};
-           for (const DD of Object.keys(FD)) JD[`user_properties.${DD}`] = FD[DD];
-           return DD("set", JD), Promise.resolve()
+     function wi() {
+       gi || (gi = !0, (0, Ji.g)("BABYLON.Scene", Ei))
+     }(BI = Ei.prototype).sortActiveAnimatables ?? (BI.sortActiveAnimatables = (0, ZI.g)("Scene", "sortActiveAnimatables")), (IJ = Ei.prototype).beginWeightedAnimation ?? (IJ.beginWeightedAnimation = (0, ZI.g)("Scene", "beginWeightedAnimation")), (JJ = Ei.prototype).beginAnimation … [truncated]
+   },
+   43805: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => pI,
+       d: () => rI
+     });
+     class pI {}
+     pI.NAME_EFFECTLAYER = "EffectLayer", pI.NAME_LAYER = "Layer", pI.NAME_LENSFLARESYSTEM = "LensFlareSystem", pI.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", pI.NAME_PARTICLESYSTEM = "ParticleSystem", pI.NAME_GAMEPAD = "Gamepad", pI.NAME_SIMPLIFICATIONQUEUE = "Simplificatio … [truncated]
+     class rI extends Array {
+       constructor(II) {
+         super(...II)
+       }
+       static Create() {
+ ... (6 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L988-L990` → after: `L30346-L30349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30346-L30349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L30346-L30349) · [Before (L988-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L988-L990)

```diff
-         DD("config", await JD, {
-           update: !0,
-           user_properties: FD
+         this.splice(rI, 0, {
+           index: II,
+           component: JI,
+           action: iI.bind(JI)
```

#### 45. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L992` → after: `L30351-L30354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30351-L30354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L30351-L30354) · [Before (L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L992)

```diff
-       }(RJ, YJ[DD.app.options.appId], JD, FD).catch((DD => GJ.error(DD)))
+       }
+       clear() {
+         this.length = 0
+       }
```

#### 46. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L995-L999` → after: `L30365-L30388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30365-L30388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L30365-L30388) · [Before (L995-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L995-L999)

```diff
-     function DF(DD, JD) {
-       DD = (0, UD.I)(DD), async function(DD, JD) {
-         const FD = await DD;
-         window[`ga-disable-${FD}`] = !JD
-       }(YJ[DD.app.options.appId], JD).catch((DD => GJ.error(DD)))
+     function pI(II, JI, iI, pI, rI, mI) {
+       function EI(II) {
+         if (void 0 !== II && "function" !== typeof II) throw new TypeError("Function expected");
+         return II
+       }
+       for (var gI, wI = pI.kind, MI = "getter" === wI ? "get" : "setter" === wI ? "set" : "value", uI = !JI && II ? pI.static ? II : II.prototype : null, xI = JI || (uI ? Object.getOwnPropertyDescriptor(uI, pI.name) : {}), kI = !1, eI = iI.length - 1; eI >= 0; eI--) {
+         var PI = {};
+         for (var DI in pI) PI[DI] = "access" === DI ? {} : pI[DI];
+         for (var DI in pI.access) PI.access[DI] = pI.access[DI];
+         PI.addInitializer = function(II) {
+           if (kI) throw new TypeError("Cannot add initializers after decoration has completed");
+           mI.push(EI(II || null))
+         };
+         var LI = (0, iI[eI])("accessor" === wI ? {
+           get: xI.get,
+           set: xI.set
+ ... (8 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1002-L1003` → after: `L30391-L30393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30391-L30393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L30391-L30393) · [Before (L1002-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L1002-L1003)

```diff
-     function JF(DD) {
-       RJ ? RJ("set", DD) : mJ(DD)
+     function rI(II, JI, iI) {
+       for (var pI = arguments.length > 2, rI = 0; rI < JI.length; rI++) iI = pI ? JI[rI].call(II, iI) : JI[rI].call(II);
+       return pI ? iI : void 0
```

#### 48. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1007-L1015` → after: `L30399-L30401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30399-L30401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L30399-L30401) · [Before (L1007-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L1007-L1015)

```diff
-       DD = (0, UD.I)(DD), async function(DD, JD, FD, kD, sD) {
-         if (sD && sD.global) DD("event", FD, kD);
-         else {
-           const sD = await JD;
-           DD("event", FD, Object.assign(Object.assign({}, kD), {
-             send_to: sD
-           }))
-         }
-       }(RJ, YJ[DD.app.options.appId], JD, FD, kD).catch((DD => GJ.error(DD)))
+       if ("a" === iI && !pI) throw new TypeError("Private accessor was defined without a getter");
+       if ("function" === typeof JI ? II !== JI || !pI : !JI.has(II)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
+       return "m" === iI ? pI : "a" === iI ? pI.call(II) : pI ? pI.value : JI.get(II)
```

#### 49. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1018-L1039` → after: `L30404-L30410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30404-L30410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/340.js#L30404-L30410) · [Before (L1018-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/340.js#L1018-L1039)

```diff
-     function kF(DD) {
-       RJ ? RJ("consent", "update", DD) : iJ(DD)
-     }
-     const sF = "@firebase/analytics",
-       UF = "0.10.0";
-     (0, kD.z)(new xD.e(hJ, ((DD, JD) => {
-       let {
-         options: FD
-       } = JD;
-       return PJ(DD.getProvider("app").getImmediate(), DD.getProvider("installations-internal").getImmediate(), FD)
-     }), "PUBLIC")), (0, kD.z)(new xD.e("analytics-internal", (function(DD) {
-       try {
-         const JD = DD.getProvider(hJ).getImmediate();
-         return {
-           logEvent: (DD, FD, kD) => FF(JD, DD, FD, kD)
-         }
- ... (6 more removed lines; see GitHub link above)
+     function EI(II, JI, iI, pI, rI) {
+       if ("m" === pI) throw new TypeError("Private method is not writable");
+       if ("a" === pI && !rI) throw new TypeError("Private accessor was defined without a setter");
+       if ("function" === typeof JI ? II !== JI || !rI : !JI.has(II)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
+       return "a" === pI ? rI.call(II, iI) : rI ? rI.value = iI : JI.set(II, iI), iI
+     }
+     "function" === typeof SuppressedError && SuppressedError
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/341.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/341.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450)

#### 1. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L5-L3005` → after: `L4-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/341.js#L4-L51) · [Before (L5-L3005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/341.js#L5-L3005)

```diff
-     43802: (DD, JD, FD) => {
-         FD.r(JD), FD.d(JD, {
-           ActionCodeOperation: () => tD,
-           ActionCodeURL: () => wJ,
-           AuthCredential: () => NJ,
-           AuthErrorCodes: () => GD,
-           EmailAuthCredential: () => PJ,
-           EmailAuthProvider: () => AJ,
-           FacebookAuthProvider: () => kF,
-           FactorId: () => uD,
-           GithubAuthProvider: () => UF,
-           GoogleAuthProvider: () => sF,
-           OAuthCredential: () => OJ,
-           OAuthProvider: () => FF,
-           OperationType: () => jD,
-           PhoneAuthCredential: () => XJ,
- ... (2985 more removed lines; see GitHub link above)
+   43857: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => CI
+     });
+     var pI = iI(43640),
+       rI = iI(43642),
+       mI = iI(43596),
+       EI = iI(43861),
+       gI = iI(43907),
+       wI = iI(43816),
+       MI = iI(43740);
+     let uI = (() => {
+       var II;
+       let JI, iI, EI, gI, uI, xI, kI, eI, PI, DI, LI, XI = [],
+         HI = [],
+         qI = [],
+ ... (32 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3007-L3014` → after: `L53-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L53-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/341.js#L53-L76) · [Before (L3007-L3014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/341.js#L3007-L3014)

```diff
-               }, this.handlers.add(UD), kD.port1.addEventListener("message", UD.Ut), this.target.postMessage({
-                 eventType: DD,
-                 eventId: uD,
-                 data: JD
-               }, [kD.port2])
-             })).finally((() => {
-               UD && this.removeMessageHandler(UD)
-             }))
+               } else if (-1 !== this.keysUp.indexOf(iI.keyCode) || -1 !== this.keysDown.indexOf(iI.keyCode) || -1 !== this.keysLeft.indexOf(iI.keyCode) || -1 !== this.keysRight.indexOf(iI.keyCode) || -1 !== this.keysUpward.indexOf(iI.keyCode) || -1 !== this.keysDownward.indexOf(i … [truncated]
+               const JI = this._keys.indexOf(iI.keyCode);
+               JI >= 0 && this._keys.splice(JI, 1), II || iI.preventDefault()
+             }
+           })))
+         }
+         detachControl() {
+           this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserv … [truncated]
+         }
+         checkInputs() {
+           if (this._onKeyboardObserver) {
+             const II = this.camera,
+               JI = II.movement.input,
+               iI = JI.getEntry("keyboard", "translate"),
+               pI = JI.getEntry("keyboard", "rotate"),
+               rI = pI?.sensitivity ?? 1,
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3017-L3040` → after: `L79-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/341.js#L79-L80) · [Before (L3017-L3040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/341.js#L3017-L3040)

```diff
- 
-         function ck() {
-           return window
-         }
- 
-         function Ck() {
-           return "undefined" !== typeof ck().WorkerGlobalScope && "function" === typeof ck().importScripts
-         }
-         const Zk = "firebaseLocalStorageDb",
-           Vk = "firebaseLocalStorage",
-           bk = "fbase_key";
-         class Tk {
-           constructor(DD) {
-             this.request = DD
-           }
-           toPromise() {
- ... (8 more removed lines; see GitHub link above)
+         getClassName() {
+           return "FreeCameraKeyboardMoveInput"
```

#### 4. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3042-L3044` → after: `L82-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/341.js#L82-L83) · [Before (L3042-L3044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/341.js#L3042-L3044)

```diff
- 
-         function ik(DD, JD) {
-           return DD.transaction([Vk], JD ? "readwrite" : "readonly").objectStore(Vk)
+         _onLostFocus() {
+           this._keys.length = 0
```

#### 5. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3046-L3076` → after: `L85-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/341.js#L85-L86) · [Before (L3046-L3076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/341.js#L3046-L3076)

```diff
- 
-         function mk() {
-           const DD = indexedDB.open(Zk, 1);
-           return new Promise(((JD, FD) => {
-             DD.addEventListener("error", (() => {
-               FD(DD.error)
-             })), DD.addEventListener("upgradeneeded", (() => {
-               const JD = DD.result;
-               try {
-                 JD.createObjectStore(Vk, {
-                   keyPath: bk
-                 })
-               } catch (kD) {
-                 FD(kD)
-               }
-             })), DD.addEventListener("success", (async () => {
- ... (15 more removed lines; see GitHub link above)
+         getSimpleName() {
+           return "keyboard"
```

#### 6. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3078-L3081` → after: `L88-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/341.js#L88-L90) · [Before (L3078-L3081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/341.js#L3078-L3081)

```diff
- 
-         function Ek(DD, JD) {
-           const FD = ik(DD, !0).delete(JD);
-           return new Tk(FD).toPromise()
+         _getLocalRotation() {
+           const II = this.camera._calculateHandednessMultiplier();
+           return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * II
```

#### 7. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3083-L3097` → after: `L92-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L92-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/341.js#L92-L103) · [Before (L3083-L3097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/341.js#L3083-L3097)

```diff
-         class Yk {
-           constructor() {
-             this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._w … [truncated]
-           }
-           async _openDb() {
-             return this.db || (this.db = await mk()), this.db
-           }
-           async _withRetries(DD) {
-             let JD = 0;
-             for (;;) try {
-               const JD = await this._openDb();
-               return await DD(JD)
-             } catch (FD) {
-               if (JD++ > 3) throw FD;
-               this.db && (this.db.close(), this.db = void 0)
+       }, (() => {
+         const mI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         JI = [(0, rI.L)()], iI = [(0, rI.L)()], EI = [(0, rI.L)()], gI = [(0, rI.L)()], uI = [(0, rI.L)()], xI = [(0, rI.L)()], kI = [(0, rI.L)()], eI = [(0, rI.L)()], PI = [(0, rI.L)()], DI = [(0, rI.L)()], LI = [(0, rI.L)()], (0, pI.g)(null, null, JI, {
+           kind: "field",
+           name: "keysUp",
+           static: !1,
+           private: !1,
+           access: {
+             has: II => "keysUp" in II,
+             get: II => II.keysUp,
+             set: (II, JI) => {
+               II.keysUp = JI
```

#### 8. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3099-L3145` → after: `L105-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L105-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/341.js#L105-L116) · [Before (L3099-L3145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/341.js#L3099-L3145)

```diff
-           }
-           async initializeServiceWorkerMessaging() {
-             return Ck() ? this.initializeReceiver() : this.initializeSender()
-           }
-           async initializeReceiver() {
-             this.receiver = nk._getInstance(Ck() ? self : null), this.receiver._subscribe("keyChanged", (async (DD, JD) => ({
-               keyProcessed: (await this._poll()).includes(JD.key)
-             }))), this.receiver._subscribe("ping", (async (DD, JD) => ["keyChanged"]))
-           }
-           async initializeSender() {
-             var DD, JD;
-             if (this.activeServiceWorker = await async function() {
-                 if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
-                 try {
-                   return (await navigator.serviceWorker.ready).active
-                 } catch (DD) {
- ... (31 more removed lines; see GitHub link above)
+           },
+           metadata: mI
+         }, XI, HI), (0, pI.g)(null, null, iI, {
+           kind: "field",
+           name: "keysUpward",
+           static: !1,
+           private: !1,
+           access: {
+             has: II => "keysUpward" in II,
+             get: II => II.keysUpward,
+             set: (II, JI) => {
+               II.keysUpward = JI
```

#### 9. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3147-L3254` → after: `L118-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L118-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/341.js#L118-L289) · [Before (L3147-L3254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/341.js#L3147-L3254)

```diff
-           }
-           async _set(DD, JD) {
-             return this._withPendingWrite((async () => (await this._withRetries((FD => Kk(FD, DD, JD))), this.localCache[DD] = JD, this.notifyServiceWorker(DD))))
-           }
-           async _get(DD) {
-             const JD = await this._withRetries((JD => async function(DD, JD) {
-               const FD = ik(DD, !1).get(JD),
-                 kD = await new Tk(FD).toPromise();
-               return void 0 === kD ? null : kD.value
-             }(JD, DD)));
-             return this.localCache[DD] = JD, JD
-           }
-           async _remove(DD) {
-             return this._withPendingWrite((async () => (await this._withRetries((JD => Ek(JD, DD))), delete this.localCache[DD], this.notifyServiceWorker(DD))))
-           }
-           async _poll() {
- ... (92 more removed lines; see GitHub link above)
+           },
+           metadata: mI
+         }, qI, hI), (0, pI.g)(null, null, EI, {
+           kind: "field",
+           name: "keysDown",
+           static: !1,
+           private: !1,
+           access: {
+             has: II => "keysDown" in II,
+             get: II => II.keysDown,
+             set: (II, JI) => {
+               II.keysDown = JI
+             }
+           },
+           metadata: mI
+         }, ZI, KI), (0, pI.g)(null, null, gI, {
+ ... (156 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3256-L3341` → after: `L291-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L291-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/341.js#L291-L304) · [Before (L3256-L3341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/341.js#L3256-L3341)

```diff
-               this.timerId = window.setTimeout((() => {
-                 if (this.timerId = null, this.responseToken = null, JD) try {
-                   JD()
-                 } catch (FD) {}
-                 this.isVisible && this.execute()
-               }), 6e4)
-             }), 500))
-           }
-           checkIfDeleted() {
-             if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
-           }
-         }
-         const Hk = CJ("rcb"),
-           gk = new iD(3e4, 6e4);
-         class vk {
-           constructor() {
- ... (70 more removed lines; see GitHub link above)
+               this._currentActiveButton = -1, this._previousPosition = null, II || rI.preventDefault(), this._activePointerId = -1
+             } else if (pI.type === kI.b.POINTERMOVE && (this._activePointerId === rI.pointerId || !mI))
+               if (JI.isPointerLock && this._onMouseMove) this._onMouseMove(pI.event);
+               else if (this._previousPosition) {
+               const JI = this.camera._calculateHandednessMultiplier(),
+                 iI = (rI.clientX - this._previousPosition.x) * JI,
+                 pI = (rI.clientY - this._previousPosition.y) * JI;
+               this._allowCameraRotation && this._applyPointerRotation(iI, pI), this.onPointerMovedObservable.notifyObservers({
+                 offsetX: iI,
+                 offsetY: pI
+               }), this._previousPosition = {
+                 x: rI.clientX,
+                 y: rI.clientY
+               }, II || rI.preventDefault()
```

#### 11. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3343-L3364` → after: `L306-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L306-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/341.js#L306-L319) · [Before (L3343-L3364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/341.js#L3343-L3364)

```diff
-             return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((DD => {
-               throw this.renderPromise = null, DD
-             }))), this.renderPromise
-           }
-           _reset() {
-             this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
-           }
-           clear() {
-             this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((DD => {
-               this.container.removeChild(DD)
-             }))
-           }
-           validateStartingState() {
-             cD(!this.parameters.sitekey, this.auth, "argument-error"), cD(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), cD("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
-           }
-           makeTokenCallback(DD) {
- ... (6 more removed lines; see GitHub link above)
+           }), this._onMouseMove = iI => {
+             if (!JI.isPointerLock) return;
+             const pI = this.camera._calculateHandednessMultiplier();
+             this._applyPointerRotation(iI.movementX * pI, iI.movementY * pI), this._previousPosition = null, II || iI.preventDefault()
+           }, this._observer = this.camera.k_()._inputManager._addCameraPointerObserver(this._pointerInput, kI.b.POINTERDOWN | kI.b.POINTERUP | kI.b.POINTERMOVE), iI && (this._contextMenuBind = II => this.onContextMenu(II), iI.addEventListener("contextmenu", this._contextMenuBind, … [truncated]
+         }
+         onContextMenu(II) {
+           II.preventDefault()
+         }
+         detachControl() {
+           if (this._observer) {
+             if (this.camera.k_()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
+               const II = this.camera.DH().getInputElement();
+               II && II.removeEventListener("contextmenu", this._contextMenuBind)
```

#### 12. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3366-L3377` → after: `L321-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L321-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/341.js#L321-L342) · [Before (L3366-L3377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/341.js#L3366-L3377)

```diff
-           }
-           assertNotDestroyed() {
-             cD(!this.destroyed, this.auth, "internal-error")
-           }
-           async makeRenderPromise() {
-             if (await this.init(), !this.widgetId) {
-               let DD = this.container;
-               if (!this.isInvisible) {
-                 const JD = document.createElement("div");
-                 DD.appendChild(JD), DD = JD
-               }
-               this.widgetId = this.getAssertedRecaptcha().render(DD, this.parameters)
+             this.onPointerMovedObservable && this.onPointerMovedObservable.clear(), this._observer = null, this._onMouseMove = null, this._previousPosition = null
+           }
+           this._activePointerId = -1, this._currentActiveButton = -1
+         }
+         getClassName() {
+           return "FreeCameraMouseInput"
+         }
+         getSimpleName() {
+           return "mouse"
+         }
+       }, (() => {
+         const MI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         JI = [(0, rI.L)()], iI = [(0, rI.L)()], (0, pI.g)(null, null, JI, {
+           kind: "field",
+           name: "buttons",
+           static: !1,
+ ... (6 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3379-L3406` → after: `L344-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L344-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/341.js#L344-L546) · [Before (L3379-L3406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/341.js#L3379-L3406)

```diff
-             return this.widgetId
-           }
-           async init() {
-             cD(bD() && !Ck(), this.auth, "internal-error"), await
-             function() {
-               let DD = null;
-               return new Promise((JD => {
-                 "complete" !== document.readyState ? (DD = () => JD(), window.addEventListener("load", DD)) : JD()
-               })).catch((JD => {
-                 throw DD && window.removeEventListener("load", DD), JD
-               }))
-             }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
-             const DD = await async function(DD) {
-               return (await ND(DD, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
-             }(this.auth);
-             cD(DD, this.auth, "internal-error"), this.parameters.sitekey = DD
- ... (12 more removed lines; see GitHub link above)
+           },
+           metadata: MI
+         }, mI, EI), (0, pI.g)(null, null, iI, {
+           kind: "field",
+           name: "angularSensibility",
+           static: !1,
+           private: !1,
+           access: {
+             has: II => "angularSensibility" in II,
+             get: II => II.angularSensibility,
+             set: (II, JI) => {
+               II.angularSensibility = JI
+             }
+           },
+           metadata: MI
+         }, gI, wI), MI && Object.defineProperty(II, Symbol.metadata, {
+ ... (187 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3408-L3458` → after: `L548-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L548-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/341.js#L548-L702) · [Before (L3408-L3458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/341.js#L3408-L3458)

```diff
-         }
-         async function wk(DD, JD, FD) {
-           const sD = iJ(DD),
-             UD = await Ds(sD, JD, (0, kD.I)(FD));
-           return new Xk(UD, (DD => fF(sD, DD)))
-         }
-         async function Wk(DD, JD, FD) {
-           const sD = (0, kD.I)(DD);
-           await BF(!1, sD, "phone");
-           const UD = await Ds(sD.auth, JD, (0, kD.I)(FD));
-           return new Xk(UD, (DD => nF(sD, DD)))
-         }
-         async function Ak(DD, JD, FD) {
-           const sD = (0, kD.I)(DD),
-             UD = await Ds(sD.auth, JD, (0, kD.I)(FD));
-           return new Xk(UD, (DD => qF(sD, DD)))
- ... (35 more removed lines; see GitHub link above)
+           switch (iI) {
+             case 0:
+               pI.set(II, 0, 0);
+               break;
+             case 1:
+               pI.set(0, II, 0);
+               break;
+             case 2:
+               pI.set(0, 0, II)
+           }
+         }
+       }, (() => {
+         const mI = "function" === typeof Symbol && Symbol.metadata ? Object.create(eI[Symbol.metadata] ?? null) : void 0;
+         JI = [(0, rI.L)()], iI = [(0, rI.L)()], EI = [(0, rI.L)()], gI = [(0, rI.L)()], wI = [(0, rI.L)()], MI = [(0, rI.L)()], uI = [(0, rI.L)()], xI = [(0, rI.L)()], kI = [(0, rI.L)()], (0, pI.g)(II, null, JI, {
+           kind: "setter",
+           name: "wheelXMoveRelative",
+ ... (139 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3460-L3461` → after: `L704-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L704-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/341.js#L704-L713) · [Before (L3460-L3461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/341.js#L3460-L3461)

```diff
-                 });
-                 return xD.phoneResponseInfo.sessionInfo
+                 } else if (iI.type === kI.b.POINTERUP) {
+                 II || pI.preventDefault();
+                 const iI = this._pointerPressed.indexOf(pI.pointerId);
+                 if (-1 === iI) return;
+                 if (this._pointerPressed.splice(iI, 1), 0 != iI) return;
+                 JI = null, this._offsetX = null, this._offsetY = null
+               } else if (iI.type === kI.b.POINTERMOVE) {
+                 if (II || pI.preventDefault(), !JI) return;
+                 if (0 != this._pointerPressed.indexOf(pI.pointerId)) return;
+                 this._offsetX = pI.clientX - JI.x, this._offsetY = -(pI.clientY - JI.y)
```

#### 16. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3463-L3493` → after: `L715-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L715-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/341.js#L715-L717) · [Before (L3463-L3493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/341.js#L3463-L3493)

```diff
-             } {
-               const {
-                 sessionInfo: JD
-               } = await async function(DD, JD) {
-                 return ND(DD, "POST", "/v1/accounts:sendVerificationCode", MD(DD, JD))
-               }(DD, {
-                 phoneNumber: UD.phoneNumber,
-                 recaptchaToken: sD
-               });
-               return JD
-             }
-           } finally {
-             FD._reset()
-           }
-         }
-         async function Fs(DD, JD) {
- ... (15 more removed lines; see GitHub link above)
+             }), this._observer = this.camera.k_()._inputManager._addCameraPointerObserver(this._pointerInput, kI.b.POINTERDOWN | kI.b.POINTERUP | kI.b.POINTERMOVE), this._onLostFocus) {
+             const II = this.camera.DH().getInputElement();
+             II && II.addEventListener("blur", this._onLostFocus)
```

#### 17. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3545-L3600` → after: `L720-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L720-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/341.js#L720-L724) · [Before (L3545-L3600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/341.js#L3545-L3600)

```diff
- 
-         function ds(DD) {
-           const {
-             auth: JD,
-             user: FD
-           } = DD;
-           return cD(FD, JD, "internal-error"), LF(FD, new Us(DD), DD.bypassAuthState)
-         }
-         async function us(DD) {
-           const {
-             auth: JD,
-             user: FD
-           } = DD;
-           return cD(FD, JD, "internal-error"), GF(FD, new Us(DD), DD.bypassAuthState)
-         }
-         class ps {
- ... (40 more removed lines; see GitHub link above)
+         detachControl() {
+           if (this._pointerInput) {
+             if (this._observer && (this.camera.k_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
+               const II = this.camera.DH().getInputElement();
+               II && II.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
```

#### 18. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3602-L3618` → after: `L726-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L726-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/341.js#L726-L766) · [Before (L3602-L3618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/341.js#L3602-L3618)

```diff
-           }
-           onError(DD) {
-             this.reject(DD)
-           }
-           getIdpTask(DD) {
-             switch (DD) {
-               case "signInViaPopup":
-               case "signInViaRedirect":
-                 return xs;
-               case "linkViaPopup":
-               case "linkViaRedirect":
-                 return us;
-               case "reauthViaPopup":
-               case "reauthViaRedirect":
-                 return ds;
-               default:
- ... (1 more removed lines; see GitHub link above)
+             this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
+           }
+         }
+         checkInputs() {
+           if (null === this._offsetX || null === this._offsetY) return;
+           if (0 === this._offsetX && 0 === this._offsetY) return;
+           const II = this.camera,
+             JI = II.movement.input,
+             iI = JI.getEntry("touch", "rotate"),
+             pI = JI.getEntry("touch", "translate"),
+             rI = II._calculateHandednessMultiplier(),
+             EI = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
+           if (iI) {
+             const JI = iI.sensitivity ?? 1 / this.touchAngularSensibility;
+             II.cameraRotation.y = this._offsetX * rI * JI, EI && (II.cameraRotation.x = -this._offsetY * rI * JI)
+           }
+ ... (25 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3621-L3667` → after: `L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/341.js#L922) · [Before (L3621-L3667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/341.js#L3621-L3667)

```diff
-           resolve(DD) {
-             ZD(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(DD), this.unregisterAndCleanUp()
-           }
-           reject(DD) {
-             ZD(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(DD), this.unregisterAndCleanUp()
-           }
-           unregisterAndCleanUp() {
-             this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
-           }
-         }
-         const zs = new iD(2e3, 1e4);
-         async function ts(DD, JD, FD) {
-           const kD = iJ(DD);
-           qD(DD, JD, DF);
-           const sD = ss(kD, FD);
-           return new hs(kD, "signInViaPopup", JD, sD).executeNotNull()
- ... (31 more removed lines; see GitHub link above)
+           constructor(II, JI, iI) {
```

#### 20. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3669-L3672` → after: `L924-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L924-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/341.js#L924-L927) · [Before (L3669-L3672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/341.js#L3669-L3672)

```diff
-             return (null === (DD = this.authWindow) || void 0 === DD ? void 0 : DD.associatedEvent) || null
-           }
-           cancel() {
-             this.reject(fD(this.auth, "cancelled-popup-request"))
+             super(II, JI, iI, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), rI = this, this.ellipsoid = (0, pI.i)(this, xI, new mI.v(.5, 1, .5)), this.ellipsoidOffset = ((0, pI.i)(this, kI), (0, pI.i)(this, eI, new mI.v(0, 0, 0))), this.checkCollisions = (( … [truncated]
+               let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+               rI._newPosition.WU(JI), rI._newPosition.subtractToRef(rI._oldPosition, rI._diffPosition), rI._diffPosition.length() > cI.d.CollisionsEpsilon && (rI.position.addToRef(rI._diffPosition, rI._deferredPositionUpdate), rI._deferOnly ? rI._deferredUpdated = !0 : rI.positio … [truncated]
+             }, this.inputs = new yI(this), this.inputs.addKeyboard().addMouse()
```

#### 21. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3674-L3675` → after: `L929-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L929-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/341.js#L929-L930) · [Before (L3674-L3675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/341.js#L3674-L3675)

```diff
-           cleanUp() {
-             this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, hs.currentPopupAction = null
+           attachControl(II, JI) {
+             JI = MI.c.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(JI)
```

#### 22. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3677-L3684` → after: `L932-L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L932-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/341.js#L932-L933) · [Before (L3677-L3684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/341.js#L3677-L3684)

```diff
-           pollUserCancellation() {
-             const DD = () => {
-               var JD, FD;
-               (null === (FD = null === (JD = this.authWindow) || void 0 === JD ? void 0 : JD.window) || void 0 === FD ? void 0 : FD.closed) ? this.pollId = window.setTimeout((() => {
-                 this.pollId = null, this.reject(fD(this.auth, "popup-closed-by-user"))
-               }), 8e3): this.pollId = window.setTimeout(DD, zs.get())
-             };
-             DD()
+           detachControl() {
+             this.inputs.detachElement(), this.cameraDirection = new mI.v(0, 0, 0), this.cameraRotation = new mI.t(0, 0)
```

#### 23. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3686-L3692` → after: `L935-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L935-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/341.js#L935-L936) · [Before (L3686-L3692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/341.js#L3686-L3692)

```diff
-         }
-         hs.currentPopupAction = null;
-         const rs = "pendingRedirect",
-           Gs = new Map;
-         class Bs extends ps {
-           constructor(DD, JD) {
-             super(DD, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], JD, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
+           get collisionMask() {
+             return this._collisionMask
```

#### 24. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3694-L3711` → after: `L938-L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L938-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/341.js#L938-L939) · [Before (L3694-L3711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/341.js#L3694-L3711)

```diff
-           async execute() {
-             let DD = Gs.get(this.auth._key());
-             if (!DD) {
-               try {
-                 const JD = await async function(DD, JD) {
-                   const FD = ns(JD),
-                     kD = fs(DD);
-                   if (!await kD._isAvailable()) return !1;
-                   const sD = "true" === await kD._get(FD);
-                   return await kD._remove(FD), sD
-                 }(this.resolver, this.auth) ? await super.execute() : null;
-                 DD = () => Promise.resolve(JD)
-               } catch (JD) {
-                 DD = () => Promise.reject(JD)
-               }
-               Gs.set(this.auth._key(), DD)
- ... (2 more removed lines; see GitHub link above)
+           set collisionMask(II) {
+             this._collisionMask = isNaN(II) ? -1 : II
```

#### 25. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3713-L3719` → after: `L941-L981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L941-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/341.js#L941-L981) · [Before (L3713-L3719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/341.js#L3713-L3719)

```diff
-           async onAuthEvent(DD) {
-             if ("signInViaRedirect" === DD.type) return super.onAuthEvent(DD);
-             if ("unknown" !== DD.type) {
-               if (DD.eventId) {
-                 const JD = await this.auth._redirectUserForId(DD.eventId);
-                 if (JD) return this.user = JD, super.onAuthEvent(DD);
-                 this.resolve(null)
+           _collideWithWorld(II) {
+             let JI;
+             JI = this.parent ? mI.v.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, JI.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
+             const iI = this.k_().collisionCoordinator;
+             this._collider || (this._collider = iI.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
+             let pI = II;
+             this.applyGravity && (pI = II.add(this.k_().gravity)), iI.getNewPosition(this._oldPosition, pI, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
+           }
+           _checkInputs() {
+             this._localDirection || (this._localDirection = mI.v.Zero(), this._transformedDirection = mI.v.Zero()), this.inputs.checkInputs(), super._checkInputs()
+           }
+           set needMoveForGravity(II) {
+             this._needMoveForGravity = II
+           }
+           get needMoveForGravity() {
+             return this._needMoveForGravity
+ ... (25 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3721-L3811` → after: `L983-L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L983-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/341.js#L983-L994) · [Before (L3721-L3811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/341.js#L3721-L3811)

```diff
-             } else this.resolve(null)
-           }
-           async onExecution() {}
-           cleanUp() {}
-         }
-         async function Ls(DD, JD) {
-           return fs(DD)._set(ns(JD), "true")
-         }
- 
-         function Ss(DD, JD) {
-           Gs.set(DD._key(), JD)
-         }
- 
-         function fs(DD) {
-           return UJ(DD._redirectPersistence)
-         }
- ... (75 more removed lines; see GitHub link above)
+             },
+             metadata: mI
+           }, xI, kI), (0, pI.g)(null, null, iI, {
+             kind: "field",
+             name: "ellipsoidOffset",
+             static: !1,
+             private: !1,
+             access: {
+               has: II => "ellipsoidOffset" in II,
+               get: II => II.ellipsoidOffset,
+               set: (II, JI) => {
+                 II.ellipsoidOffset = JI
```

#### 27. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3813-L3900` → after: `L996-L1007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L996-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/341.js#L996-L1007) · [Before (L3813-L3900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/341.js#L3813-L3900)

```diff
-             }(DD) || (this.hasHandledPotentialRedirect = !0, JD || (this.queuedRedirectEvent = DD, JD = !0)), JD
-           }
-           sendToConsumer(DD, JD) {
-             var FD;
-             if (DD.error && !is(DD)) {
-               const kD = (null === (FD = DD.error.code) || void 0 === FD ? void 0 : FD.split("auth/")[1]) || "internal-error";
-               JD.onError(fD(this.auth, kD))
-             } else JD.onAuthEvent(DD)
-           }
-           isEventForConsumer(DD, JD) {
-             const FD = null === JD.eventId || !!DD.eventId && DD.eventId === JD.eventId;
-             return JD.filter.includes(DD.type) && FD
-           }
-           hasEventBeenHandled(DD) {
-             return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(Ts(DD))
-           }
- ... (72 more removed lines; see GitHub link above)
+             },
+             metadata: mI
+           }, eI, PI), (0, pI.g)(null, null, gI, {
+             kind: "field",
+             name: "checkCollisions",
+             static: !1,
+             private: !1,
+             access: {
+               has: II => "checkCollisions" in II,
+               get: II => II.checkCollisions,
+               set: (II, JI) => {
+                 II.checkCollisions = JI
```

#### 28. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3902-L3910` → after: `L1009-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1009-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/341.js#L1009-L1020) · [Before (L3902-L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/341.js#L3902-L3910)

```diff
-               if (null === (sD = null === (kD = ck().gapi) || void 0 === kD ? void 0 : kD.iframes) || void 0 === sD ? void 0 : sD.Iframe) JD(gapi.iframes.getContext());
-               else {
-                 if (!(null === (UD = ck().gapi) || void 0 === UD ? void 0 : UD.load)) {
-                   const JD = CJ("iframefcb");
-                   return ck()[JD] = () => {
-                     gapi.load ? xD() : FD(fD(DD, "network-request-failed"))
-                   }, cJ(`https://apis.google.com/js/api.js?onload=${JD}`).catch((DD => FD(DD)))
-                 }
-                 xD()
+             },
+             metadata: mI
+           }, DI, LI), (0, pI.g)(null, null, wI, {
+             kind: "field",
+             name: "applyGravity",
+             static: !1,
+             private: !1,
+             access: {
+               has: II => "applyGravity" in II,
+               get: II => II.applyGravity,
+               set: (II, JI) => {
+                 II.applyGravity = JI
```

#### 29. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3925-L3926` → after: `L1023-L1266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1023-L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/341.js#L1023-L1266) · [Before (L3925-L3926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/341.js#L3925-L3926)

```diff
-             "aria-hidden": "true",
-             tabindex: "-1"
+             metadata: mI
+           }, XI, HI), mI && Object.defineProperty(II, Symbol.metadata, {
+             enumerable: !0,
+             configurable: !0,
+             writable: !0,
+             value: mI
+           })
+         })(), II
+       })(),
+       FI = !1;
+     FI || (FI = !0, (0, nI.g)("BABYLON.FreeCamera", CI))
+   },
+   44070: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => ZI,
+       g: () => cI
+ ... (228 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3928-L3947` → after: `L1268-L1488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1268-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/341.js#L1268-L1488) · [Before (L3928-L3947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/341.js#L3928-L3947)

```diff
-           gs = new Map([
-             ["identitytoolkit.googleapis.com", "p"],
-             ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
-             ["test-identitytoolkit.sandbox.googleapis.com", "t"]
-           ]);
- 
-         function vs(DD) {
-           const JD = DD.config;
-           cD(JD.authDomain, DD, "auth-domain-config-required");
-           const FD = JD.emulator ? mD(JD, "emulator/auth/iframe") : `https://${DD.config.authDomain}/__/auth/iframe`,
-             UD = {
-               apiKey: JD.apiKey,
-               appName: DD.name,
-               v: sD.e
-             },
-             xD = gs.get(DD.config.apiHost);
- ... (4 more removed lines; see GitHub link above)
+           shaderLanguage: this._options.shaderLanguage,
+           extraInitializationsAsync: this._options.extraInitializationsAsync
+         }, EI), pI ? iI.setEffect(FI, CI, this._materialContext) : yI && yI.setEffect(FI, CI), this._onEffectCreatedObservable && (LI.effect = FI, LI.subMesh = iI ?? II?.gC[0] ?? null, this._onEffectCreatedObservable.notifyObservers(LI))), yI._wasPreviouslyUsingInstances = !!JI,  … [truncated]
+       }
+       bindOnlyWorldMatrix(II, JI) {
+         const iI = JI ?? this.getEffect();
+         if (!iI) return;
+         const pI = this._options.uniforms; - 1 !== pI.indexOf("world") && iI.setMatrix("world", II);
+         const rI = this.k_(); - 1 !== pI.indexOf("worldView") && (II.multiplyToRef(rI.getViewMatrix(), this._cachedWorldViewMatrix), iI.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== pI.indexOf("worldViewProjection") && (II.multiplyToRef(rI.getTransformMatrix(), thi … [truncated]
+       }
+       bindForSubMesh(II, JI, iI) {
+         this.bind(II, JI, iI._drawWrapperOverride?.effect, iI)
+       }
+       bind(II, JI, iI, pI) {
+         const rI = pI && this._storeEffectOnSubMeshes,
+           mI = iI ?? (rI ? pI.effect : this.getEffect());
+ ... (205 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3949-L3952` → after: `L1490-L1495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1490-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/341.js#L1490-L1495) · [Before (L3949-L3952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/341.js#L3949-L3952)

```diff
-           location: "yes",
-           resizable: "yes",
-           statusbar: "yes",
-           toolbar: "no"
+           attributes: [rI.l.PositionKind],
+           uniforms: ["world", "viewProjection"],
+           needAlphaBlending: !0,
+           defines: [],
+           useClipPlane: null,
+           shaderLanguage: 0
```

#### 32. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3954-L4026` → after: `L1497-L1589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1497-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/341.js#L1497-L1589) · [Before (L3954-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/341.js#L3954-L4026)

```diff
-         class ls {
-           constructor(DD) {
-             this.window = DD, this.associatedEvent = null
-           }
-           close() {
-             if (this.window) try {
-               this.window.close()
-             } catch (DD) {}
-           }
-         }
- 
-         function Os(DD, JD, FD) {
-           let sD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
-             UD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
-           const xD = Math.max((window.screen.availHeight - UD) / 2, 0).toString(),
-             dD = Math.max((window.screen.availWidth - sD) / 2, 0).toString();
- ... (57 more removed lines; see GitHub link above)
+         if (this.useVertexAlpha ? wI.defines.push("#define VERTEXALPHA") : wI.needAlphaBlending = !1, this.useVertexColor ? (wI.defines.push("#define VERTEXCOLOR"), wI.attributes.push(rI.l.ColorKind)) : (wI.uniforms.push("color"), this._color4 = new pI.e), gI) this.material = gI;
+         else {
+           this.k_().DH().isWebGPU && !ZI.ForceGLSL && (this._shaderLanguage = 1), wI.shaderLanguage = this._shaderLanguage, wI.extraInitializationsAsync = async () => {
+             1 === this._shaderLanguage ? await Promise.all([iI.e(404).then((() => iI(57114))), iI.e(407).then((() => iI(57116)))]) : await Promise.all([iI.e(394).then((() => iI(57120))), iI.e(397).then((() => iI(57128)))])
+           };
+           const II = new XI("colorShader", this.k_(), "color", wI, !1);
+           II.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(II)
+         }
+       }
+       getClassName() {
+         return "LinesMesh"
+       }
+       get material() {
+         return this._internalAbstractMeshDataInfo._material
+       }
+       set material(II) {
+ ... (77 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/342.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/342.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2)

#### 1. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/342.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/342.js#L4)

```diff
-   43811: (DD, JD, FD) => {
+   44102: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/342.js#L6) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/342.js#L6-L9)

```diff
-       VenatusHashedEmailId: () => jD,
-       hashEmailForVenatus: () => zD,
-       normaliseEmailForVenatus: () => pD,
-       startVenatusHashedEmailId: () => tD
+       default: () => Si
```

#### 3. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L11-L16` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/342.js#L8-L12) · [Before (L11-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/342.js#L11-L16)

```diff
-     var kD = FD(1055),
-       sD = FD(1158),
-       UD = FD(1710),
-       xD = FD(5965),
-       dD = FD(22),
-       uD = FD(1393);
+     var pI = iI(66),
+       rI = iI(1427),
+       mI = iI.n(rI);
+     const EI = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
+       gI = 3e3;
```

#### 4. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L19-L21` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/342.js#L15) · [Before (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/342.js#L19-L21)

```diff
-       const JD = DD.trim().toLowerCase(),
-         FD = JD.lastIndexOf("@");
-       return "gmail.com" !== JD.slice(FD + 1) ? JD : `${JD.slice(0,FD).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
+       return II.down && II.inPlay && !II.bound
```

#### 5. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L23-L25` → after: `L17-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L17-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/342.js#L17-L710) · [Before (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/342.js#L23-L25)

```diff
-     async function zD(DD) {
-       const JD = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(pD(DD)));
-       return (0, xD.g)(new Uint8Array(JD))
+ 
+     function MI(II, JI) {
+       let iI = 0,
+         pI = II.length;
+       for (; iI < pI;) {
+         const rI = iI + pI >> 1;
+         II[rI].atMs <= JI ? iI = rI + 1 : pI = rI
+       }
+       return iI - 1
+     }
+ 
+     function uI(II) {
+       let {
+         code: JI,
+         unbound: iI
+       } = II;
+ ... (678 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L28-L29` → after: `L713-L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L713-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/342.js#L713-L814) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/342.js#L28-L29)

```diff
-       constructor(DD, JD, FD) {
-         this.firebaseSdk = DD, this.setHashedEmail = JD, this.clearHashedEmail = FD, this.sentHash = null, this.latestUpdate = 0
+       constructor(II, JI, iI, pI) {
+         let rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+           mI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
+           EI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : iJ;
+         this.load = JI, this.onLoaded = iI, this.onFailed = pI, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = EJ([]), this.hidden = [], this.destroyed = !1, this.chunks = [...II].sort(((II, JI) => II.startMs - JI.startMs)).map((II => ({
+           chunk: II,
+           status: "idle",
+           attempts: 0,
+           telemetry: null
+         }))), this.urls = new rJ(rI, "telemetry URLs", mI, EI), this.urls.reset(MJ(II))
+       }
+       get telemetry() {
+         return this.merged
+       }
+       get hiddenRanges() {
+         return this.hidden
+ ... (86 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L31-L35` → after: `L816-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L816-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/342.js#L816-L838) · [Before (L31-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/342.js#L31-L35)

```diff
-       async onLogin(DD) {
-         const JD = ++this.latestUpdate,
-           FD = (0, kD.g)(sD.i, DD) ? await this.emailOf(DD) : null,
-           UD = null === FD ? null : await zD(FD);
-         JD === this.latestUpdate && UD !== this.sentHash && (this.sentHash = UD, null === UD ? this.clearHashedEmail() : this.setHashedEmail(UD))
+     }
+ 
+     function EJ(II) {
+       return {
+         inputRecorded: II.some((II => II.keys.length > 0)),
+         frames: II.flatMap((II => II.frames)),
+         states: II.flatMap((II => II.states)),
+         events: II.flatMap((II => II.events)),
+         actions: II.flatMap((II => II.actions)),
+         keys: II.flatMap((II => II.keys))
+       }
+     }
+ 
+     function gJ(II, JI) {
+       const {
+         actions: iI
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L37` → after: `L840-L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L840-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/342.js#L840-L910) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/342.js#L37)

```diff
-       async emailOf(DD) {
+     }
+ 
+     function wJ(II, JI) {
+       const iI = II.actions.at(-1);
+       return void 0 === iI || 0 === iI.bits ? II : {
+         ...II,
+         actions: [...II.actions, {
+           atMs: JI,
+           bits: 0
+         }]
+       }
+     }
+ 
+     function MJ(II) {
+       return II.flatMap((II => {
+         let {
+ ... (55 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L39-L40` → after: `L912-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L912-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/342.js#L912-L960) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/342.js#L39-L40)

```diff
-         const kD = null !== (JD = await (null === (FD = await this.firebaseSdk()) || void 0 === FD ? void 0 : FD.getCurrentUserEmail(DD))) && void 0 !== JD ? JD : null;
-         return null === kD && console.warn(`AD: The ${DD} login has no email to hash for Venatus`), kD
+         this.videoGapRanges = QI(II.frames, this.data.videoSegments, JI), null !== this.activity && (iI = this.activity.hidden, pI = JI, iI.length === pI.length && iI.every(((II, JI) => II.startMs === pI[JI].startMs && II.endMs === pI[JI].endMs))) || (this.activity = {
+           hidden: JI,
+           Lk: IJ(this.data.domEvents, this.domClock, JI)
+         }), this.inactiveRangeList = function(II, JI, iI, pI) {
+           const rI = [...JI];
+           if (II.length > 0) {
+             let JI = iI.startMs;
+             for (const mI of [...II, {
+                 startMs: iI.endMs,
+                 endMs: iI.endMs
+               }]) {
+               const II = mI.startMs - 1e3;
+               II - JI >= pI && rI.push({
+                 startMs: JI,
+                 endMs: II
+               }), JI = Math.max(JI, mI.endMs)
+ ... (33 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L44-L47` → after: `L964-L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L964-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/342.js#L964-L1087) · [Before (L44-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/342.js#L44-L47)

```diff
-     function tD() {
-       const DD = new jD((() => UD.bloxdSdkManager.firebase()), (DD => {
-           window.__VM.push(((JD, FD) => {
-             FD.Instances.userIdentityManager.setUserHashedUserEmail(DD), console.log("AD: Gave Venatus the hashed email ID", DD)
+     function kJ(II) {
+       return JI => II >= JI.startMs && II < JI.endMs
+     }
+     class eJ {
+       constructor() {
+         this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
+           handler: (II, JI, iI) => {
+             let {
+               replayer: pI
+             } = iI;
+             this.record(II), JI && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
+               this.settleQueued = !1, this.settle(pI)
+             })))
+           }
+         }
+       }
+ ... (108 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L49-L51` → after: `L1089-L1272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1089-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/342.js#L1089-L1272) · [Before (L49-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/342.js#L49-L51)

```diff
-         }), (() => {
-           window.__VM.push(((DD, JD) => {
-             JD.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
+         }(JI, iI) ? JI : null;
+         if (LJ.has(pI)) {
+           return JI.split(";").every((II => nJ(II, iI))) ? bJ("", JI, iI) : null
+         }
+         return PJ.has(pI) ? nJ(JI, iI) ? JI : null : "_csstext" === pI ? VJ(JI, iI) : qJ.test(JI) ? AJ(JI, iI) : JI
+       }
+       if (Array.isArray(JI)) return JI.map((II => bJ("", II, iI)));
+       if (null !== JI && "object" === typeof JI) {
+         const pI = "style" === II.toLowerCase(),
+           rI = {};
+         for (const [II, EI] of Object.entries(JI)) rI[II] = bJ(pI ? "" : II, EI, iI);
+         const {
+           id: mI
+         } = rI;
+         if ("number" === typeof mI && iI.styleTextIds.has(mI))
+           for (const II of ["textContent", "value"]) {
+ ... (168 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L53-L56` → after: `L1274-L1281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1274-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/342.js#L1274-L1281) · [Before (L53-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/342.js#L53-L56)

```diff
-         })),
-         JD = JD => {
-           DD.onLogin(JD.type).catch((DD => {
-             console.error("AD: Failed to give Venatus the hashed email ID:", DD)
+         }(function(II, JI) {
+           const iI = {
+             hosts: JI,
+             styleTextIds: GJ(II)
+           };
+           return II.map((II => II.type === GI.d.Meta ? II : {
+             ...II,
+             data: bJ("data", II.data, iI)
```

#### 13. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L59-L60` → after: `L1437-L2710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1437-L2710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/342.js#L1437-L2710) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/342.js#L59-L60)

```diff
-         FD = uD.userContextManager.peekCurrentUserContext();
-       null !== FD && JD(FD), dD.h.subscribe("userContextUpdated", JD)
+         mI = II => rI(II) * 2 ** 24 + 65536 * rI(II + 1) + 256 * rI(II + 2) + rI(II + 3);
+       let EI = 0,
+         gI = !1,
+         wI = !1,
+         MI = 0;
+       for (; EI + 8 <= iI;) {
+         const II = String.fromCharCode(rI(EI + 4), rI(EI + 5), rI(EI + 6), rI(EI + 7));
+         let JI = mI(EI);
+         if (1 === JI) {
+           if (EI + 16 > iI) break;
+           JI = mI(EI + 8) * 2 ** 32 + mI(EI + 12)
+         } else 0 === JI && (JI = iI - EI);
+         if (JI < 8 || EI + JI > iI) break;
+         EI += JI, "moov" === II ? gI = !0 : "moof" === II ? wI = !0 : "mdat" === II && wI ? (wI = !1, MI = EI) : !wI && MI > 0 && (MI = EI)
+       }
+       return gI && MI > 0 ? MI : null
+ ... (1258 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/343.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/343.js` (107 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2)

#### 1. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L5) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L4)

```diff
-   43822: (DD, JD, FD) => {
+   44106: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L80-L96` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L8) · [Before (L80-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L80-L96)

```diff
-       dc: () => wD,
-       dg: () => NF,
-       ed: () => pJ,
-       ee: () => QJ,
-       ef: () => iF,
-       fb: () => gD,
-       g: () => xD,
-       gb: () => uk,
-       gc: () => JJ,
-       gg: () => LF,
-       hb: () => AJ,
-       hd: () => uJ,
-       he: () => RJ,
-       hg: () => vF,
-       i: () => qD,
-       if: () => aF,
- ... (1 more removed lines; see GitHub link above)
+       h: () => WE,
```

#### 3. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L98-L144` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L10) · [Before (L98-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L98-L144)

```diff
-       jb: () => QD,
-       jc: () => hJ,
-       jd: () => FJ,
-       jg: () => YF,
-       kf: () => TF,
-       ld: () => cD,
-       le: () => DJ,
-       lf: () => oF,
-       mb: () => wJ,
-       md: () => SD,
-       mg: () => qF,
-       n: () => pF,
-       nb: () => WJ,
-       nc: () => lD,
-       oe: () => AD,
-       of: () => HF,
- ... (31 more removed lines; see GitHub link above)
+       n: () => xw
```

#### 4. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L146-L571` → after: `L12-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L12-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L12-L31) · [Before (L146-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L146-L571)

```diff
-     const kD = -2147483648,
-       sD = 12,
-       UD = 12,
-       xD = 4095,
-       dD = {
-         Lifeform: 1,
-         Throwable: 2,
-         Mesh: 3,
-         Audio: 4,
-         Item: 5
-       },
-       uD = {
-         Alive: 1,
-         Crouching: 2,
-         OnGround: 4,
-         InFluid: 8,
- ... (410 more removed lines; see GitHub link above)
+     var pI, rI = Object.defineProperty,
+       mI = (II, JI, iI) => ((II, JI, iI) => JI in II ? rI(II, JI, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: iI
+       }) : II[JI] = iI)(II, "symbol" !== typeof JI ? JI + "" : JI, iI),
+       EI = Object.defineProperty,
+       gI = (II, JI, iI) => ((II, JI, iI) => JI in II ? EI(II, JI, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: iI
+       }) : II[JI] = iI)(II, "symbol" !== typeof JI ? JI + "" : JI, iI),
+       wI = (II => (II[II.Document = 0] = "Document", II[II.DocumentType = 1] = "DocumentType", II[II.Element = 2] = "Element", II[II.Text = 3] = "Text", II[II.CDATA = 4] = "CDATA", II[II.Comment = 5] = "Comment", II))(wI || {});
+     const MI = {
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L574-L575` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L34-L37) · [Before (L574-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L574-L575)

```diff
-         BYTES: 4,
-         au: (DD, JD) => DD.getUint16(JD + 0, !0)
+         Node: ["contains", "getRootNode"],
+         ShadowRoot: ["getSelection"],
+         Element: [],
+         MutationObserver: ["constructor"]
```

#### 6. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L577-L629` → after: `L39-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L39-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L39-L92) · [Before (L577-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L577-L629)

```diff
-       HJ = {
-         BYTES: 360,
-         eye: (DD, JD, FD) => DD.getFloat64(JD + 0 + 8 * FD, !0),
-         localPos: (DD, JD, FD) => DD.getFloat64(JD + 24 + 8 * FD, !0),
-         KJD: (DD, JD, FD) => DD.getFloat64(JD + 48 + 8 * FD, !0),
-         viewProj: (DD, JD, FD) => DD.getFloat32(JD + 72 + 4 * FD, !0),
-         origin: (DD, JD, FD) => DD.getInt32(JD + 136 + 4 * FD, !0),
-         heading: (DD, JD) => DD.getFloat32(JD + 148, !0),
-         pitch: (DD, JD) => DD.getFloat32(JD + 152, !0),
-         tanHalfFovX: (DD, JD) => DD.getFloat32(JD + 156, !0),
-         tanHalfFovY: (DD, JD) => DD.getFloat32(JD + 160, !0),
-         viewportCss: (DD, JD, FD) => DD.getFloat32(JD + 164 + 4 * FD, !0),
-         localVel: (DD, JD, FD) => DD.getFloat32(JD + 172 + 4 * FD, !0),
-         actionDir: (DD, JD, FD) => DD.getFloat32(JD + 184 + 4 * FD, !0),
-         localId: (DD, JD) => DD.getInt32(JD + 196, !0),
-         playerFlags: (DD, JD) => DD.getUint32(JD + 200, !0),
- ... (37 more removed lines; see GitHub link above)
+       xI = {},
+       kI = {};
+ 
+     function eI(II) {
+       if (xI[II]) return xI[II];
+       const JI = globalThis[II],
+         iI = JI.prototype,
+         pI = II in MI ? MI[II] : void 0,
+         rI = Boolean(pI && pI.every((II => {
+           var JI, pI;
+           return Boolean(null == (pI = null == (JI = Object.getOwnPropertyDescriptor(iI, II)) ? void 0 : JI.get) ? void 0 : pI.toString().includes("[native code]"))
+         }))),
+         mI = II in uI ? uI[II] : void 0,
+         EI = Boolean(mI && mI.every((II => {
+           var JI;
+           return "function" === typeof iI[II] && (null == (JI = iI[II]) ? void 0 : JI.toString().includes("[native code]"))
+ ... (38 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L631-L636` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L94-L95) · [Before (L631-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L631-L636)

```diff
-       oJ = {
-         BYTES: 16,
-         voxelsPtr: (DD, JD) => DD.getUint32(JD + 0, !0),
-         version: (DD, JD) => DD.getUint32(JD + 4, !0),
-         generation: (DD, JD) => DD.getUint32(JD + 8, !0),
-         held: (DD, JD) => DD.getUint32(JD + 12, !0)
+       childNodes: function(II) {
+         return DI("Node", II, "childNodes")
```

#### 8. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L638-L646` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L97-L98) · [Before (L638-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L638-L646)

```diff
-       gJ = {
-         BYTES: 64,
-         listener: (DD, JD, FD) => DD.getFloat64(JD + 0 + 8 * FD, !0),
-         forward: (DD, JD, FD) => DD.getFloat32(JD + 24 + 4 * FD, !0),
-         up: (DD, JD, FD) => DD.getFloat32(JD + 36 + 4 * FD, !0),
-         dropped: (DD, JD) => DD.getUint32(JD + 48, !0),
-         unfollowed: (DD, JD) => DD.getUint32(JD + 52, !0),
-         underwater: (DD, JD) => DD.getUint32(JD + 56, !0),
-         waterNear: (DD, JD) => DD.getUint32(JD + 60, !0)
+       parentNode: function(II) {
+         return DI("Node", II, "parentNode")
```

#### 9. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L648-L652` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L100-L101) · [Before (L648-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L648-L652)

```diff
-       vJ = {
-         BYTES: 8,
-         item: (DD, JD) => DD.getUint16(JD + 0, !0),
-         amount: (DD, JD) => DD.getUint16(JD + 2, !0),
-         attrVersion: (DD, JD) => DD.getUint32(JD + 4, !0)
+       parentElement: function(II) {
+         return DI("Node", II, "parentElement")
```

#### 10. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L654-L665` → after: `L103-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L103-L104) · [Before (L654-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L654-L665)

```diff
-       PJ = {
-         BYTES: 76,
-         version: (DD, JD) => DD.getUint32(JD + 0, !0),
-         state: (DD, JD) => DD.getUint8(JD + 4),
-         cameraMode: (DD, JD) => DD.getUint8(JD + 5),
-         Yj: (DD, JD) => DD.getUint32(JD + 8, !0),
-         totalTicks: (DD, JD) => DD.getUint32(JD + 12, !0),
-         speed: (DD, JD) => DD.getFloat32(JD + 16, !0),
-         markIn: (DD, JD) => DD.getUint32(JD + 20, !0),
-         markOut: (DD, JD) => DD.getUint32(JD + 24, !0),
-         editVersion: (DD, JD) => DD.getUint32(JD + 28, !0),
-         drops: (DD, JD, FD) => DD.getUint32(JD + 32 + 4 * FD, !0)
+       textContent: function(II) {
+         return DI("Node", II, "textContent")
```

#### 11. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L667-L672` → after: `L106-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L106-L107) · [Before (L667-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L667-L672)

```diff
-       lJ = {
-         BYTES: 6,
-         flags: (DD, JD) => DD.getUint8(JD + 0),
-         harvestType: (DD, JD) => DD.getUint8(JD + 1),
-         harvestLevel: (DD, JD) => DD.getUint8(JD + 2),
-         attachedTop: (DD, JD) => DD.getUint16(JD + 4, !0)
+       firstChild: function(II) {
+         return DI("Node", II, "firstChild")
```

#### 12. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L674-L678` → after: `L109-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L109-L110) · [Before (L674-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L674-L678)

```diff
-       OJ = {
-         BYTES: 3,
-         flags: (DD, JD) => DD.getUint8(JD + 0),
-         harvests: (DD, JD) => DD.getUint8(JD + 1),
-         level: (DD, JD) => DD.getUint8(JD + 2)
+       lastChild: function(II) {
+         return DI("Node", II, "lastChild")
```

#### 13. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L680-L683` → after: `L112-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L112-L113) · [Before (L680-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L680-L683)

```diff
-       QJ = {
-         BYTES: 12,
-         item: (DD, JD) => DD.getUint32(JD + 0, !0),
-         amount: (DD, JD) => DD.getFloat64(JD + 4, !0)
+       nextSibling: function(II) {
+         return DI("Node", II, "nextSibling")
```

#### 14. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L685-L690` → after: `L115-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L115-L116) · [Before (L685-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L685-L690)

```diff
-       XJ = {
-         BYTES: 16,
-         recipes: (DD, JD) => DD.getUint32(JD + 0, !0),
-         ingredients: (DD, JD) => DD.getUint32(JD + 4, !0),
-         craftAllTimes: (DD, JD) => DD.getUint32(JD + 8, !0),
-         flags: (DD, JD) => DD.getUint32(JD + 12, !0)
+       previousSibling: function(II) {
+         return DI("Node", II, "previousSibling")
```

#### 15. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L692-L698` → after: `L118-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L118-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L118-L119) · [Before (L692-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L692-L698)

```diff
-       wJ = {
-         BYTES: 10,
-         item: (DD, JD) => DD.getUint16(JD + 0, !0),
-         recipe: (DD, JD) => DD.getUint16(JD + 2, !0),
-         produces: (DD, JD) => DD.getUint16(JD + 4, !0),
-         requires: (DD, JD) => DD.getUint16(JD + 6, !0),
-         flags: (DD, JD) => DD.getUint8(JD + 8)
+       contains: function(II, JI) {
+         return XI("Node", II, "contains")(JI)
```

#### 16. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L700-L703` → after: `L121-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L121-L122) · [Before (L700-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L700-L703)

```diff
-       WJ = {
-         BYTES: 4,
-         amount: (DD, JD) => DD.getUint16(JD + 0, !0),
-         items: (DD, JD) => DD.getUint16(JD + 2, !0)
+       getRootNode: function(II) {
+         return XI("Node", II, "getRootNode")()
```

#### 17. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L705-L709` → after: `L124-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L124-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L124-L125) · [Before (L705-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L705-L709)

```diff
-       AJ = {
-         BYTES: 8,
-         amount: (DD, JD) => DD.getUint32(JD + 0, !0),
-         item: (DD, JD) => DD.getUint16(JD + 4, !0),
-         from: (DD, JD) => DD.getUint16(JD + 6, !0)
+       host: function(II) {
+         return II && "host" in II ? DI("ShadowRoot", II, "host") : null
```

#### 18. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L711-L720` → after: `L127-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L127-L128) · [Before (L711-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L711-L720)

```diff
-       DF = {
-         BYTES: 16,
-         serverId: (DD, JD) => DD.getInt32(JD + 0, !0),
-         len: (DD, JD) => DD.getUint32(JD + 4, !0),
-         kind: (DD, JD) => DD.getUint16(JD + 8, !0),
-         variation: (DD, JD) => DD.getUint16(JD + 10, !0),
-         pose: (DD, JD) => DD.getUint8(JD + 12),
-         meta: (DD, JD) => DD.getUint8(JD + 13),
-         mesh: (DD, JD) => DD.getUint8(JD + 14),
-         flags: (DD, JD) => DD.getUint8(JD + 15)
+       styleSheets: function(II) {
+         return II.styleSheets
```

#### 19. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L722-L749` → after: `L130-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L130-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L130-L131) · [Before (L722-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L722-L749)

```diff
-       JF = {
-         BYTES: 104,
-         terrainOpaque: (DD, JD) => DD.getUint32(JD + 0, !0),
-         terrainTransparent: (DD, JD) => DD.getUint32(JD + 4, !0),
-         terrainPack: (DD, JD) => DD.getUint32(JD + 8, !0),
-         earthSky: (DD, JD) => DD.getUint32(JD + 12, !0),
-         skyMeshes: (DD, JD) => DD.getUint32(JD + 16, !0),
-         regular: (DD, JD) => DD.getUint32(JD + 20, !0),
-         thin: (DD, JD) => DD.getUint32(JD + 24, !0),
-         line: (DD, JD) => DD.getUint32(JD + 28, !0),
-         text: (DD, JD) => DD.getUint32(JD + 32, !0),
-         particles: (DD, JD) => DD.getUint32(JD + 36, !0),
-         terrainParts: (DD, JD) => DD.getUint32(JD + 40, !0),
-         terrainCompiling: (DD, JD) => DD.getUint32(JD + 44, !0),
-         ringCopiesMax: (DD, JD) => DD.getUint32(JD + 48, !0),
-         ringBusyWrites: (DD, JD) => DD.getUint32(JD + 52, !0),
- ... (12 more removed lines; see GitHub link above)
+       shadowRoot: function(II) {
+         return II && "shadowRoot" in II ? DI("Element", II, "shadowRoot") : null
```

#### 20. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L751-L756` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L133-L134) · [Before (L751-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L751-L756)

```diff
-       FF = {
-         BYTES: 16,
-         fov: (DD, JD) => DD.getFloat32(JD + 0, !0),
-         baseFov: (DD, JD) => DD.getFloat32(JD + 4, !0),
-         aspect: (DD, JD) => DD.getFloat32(JD + 8, !0),
-         bodyHeading: (DD, JD) => DD.getFloat32(JD + 12, !0)
+       querySelector: function(II, JI) {
+         return DI("Element", II, "querySelector")(JI)
```

#### 21. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L758-L762` → after: `L136-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L136-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L136-L137) · [Before (L758-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L758-L762)

```diff
-       kF = {
-         BYTES: 32,
-         eye: (DD, JD, FD) => DD.getFloat64(JD + 0 + 8 * FD, !0),
-         heading: (DD, JD) => DD.getFloat32(JD + 24, !0),
-         pitch: (DD, JD) => DD.getFloat32(JD + 28, !0)
+       querySelectorAll: function(II, JI) {
+         return DI("Element", II, "querySelectorAll")(JI)
```

#### 22. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L764-L772` → after: `L139-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L139-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L139-L141) · [Before (L764-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L764-L772)

```diff
-       sF = {
-         BYTES: 48,
-         feet: (DD, JD, FD) => DD.getFloat64(JD + 0 + 8 * FD, !0),
-         eyeHeight: (DD, JD) => DD.getFloat32(JD + 24, !0),
-         heading: (DD, JD) => DD.getFloat32(JD + 28, !0),
-         headingIsDrawn: (DD, JD) => DD.getUint32(JD + 32, !0),
-         pitch: (DD, JD) => DD.getFloat32(JD + 36, !0),
-         lookHeading: (DD, JD) => DD.getFloat32(JD + 40, !0),
-         armourWorn: (DD, JD) => DD.getUint32(JD + 44, !0)
+       nowTimestamp: HI,
+       mutationObserverCtor: function() {
+         return [eI("MutationObserver").constructor, kI.MutationObserver ?? (() => {})]
```

#### 23. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L774-L858` → after: `L143-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L143-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L143-L158) · [Before (L774-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L774-L858)

```diff
-       UF = 32,
-       xF = 63,
-       dF = {
-         TickEnd: 32,
-         EntitySpawned: 33,
-         EntityDespawned: 34,
-         ChangeBlockFail: 39,
-         ChangeBlockFailEnd: 46,
-         InventoryEvent: 48,
-         HeldItemChanged: 49,
-         ShotDamage: 50,
-         EnchantOffer: 51,
-         UiEvent: 52,
-         EntityInfoChanged: 53,
-         ChunkSlot: 55,
-         PlaySound: 40,
- ... (69 more removed lines; see GitHub link above)
+       patch: function(II, JI, iI) {
+         try {
+           if (!(JI in II)) return () => {};
+           const pI = II[JI],
+             rI = iI(pI);
+           return "function" === typeof rI && (rI.prototype = rI.prototype || {}, Object.defineProperties(rI, {
+             __rrweb_original__: {
+               enumerable: !1,
+               value: pI
+             }
+           })), II[JI] = rI, () => {
+             II[JI] = pI
+           }
+         } catch {
+           return () => {}
+         }
```

#### 24. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L919` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L163) · [Before (L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L919)

```diff
-       return zF.buffer !== DD.buffer && (zF = new Uint8Array(DD.buffer)), zF
+       return II.nodeType === II.ELEMENT_NODE
```

#### 25. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L922-L925` → after: `L166-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L166-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L166-L168) · [Before (L922-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L922-L925)

```diff
-     function tF(DD, JD, FD) {
-       const kD = DD.Zj(66, JD, 4);
-       if (kD < 0) return !1;
-       return DD.view.setUint8(kD + 0, FD), !0
+     function ZI(II) {
+       const JI = II && "host" in II && "mode" in II && qI.host(II) || null;
+       return Boolean(JI && "shadowRoot" in JI && qI.shadowRoot(JI) === II)
```

#### 26. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L928-L931` → after: `L171-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L171-L172) · [Before (L928-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L928-L931)

```diff
-     function eF(DD, JD, FD) {
-       const kD = DD.Zj(67, JD, 4);
-       if (kD < 0) return !1;
-       return DD.view.setUint32(kD + 0, FD, !0), !0
+     function KI(II) {
+       return "[object ShadowRoot]" === Object.prototype.toString.call(II)
```

#### 27. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L934-L937` → after: `L175-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L175-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L175-L186) · [Before (L934-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L934-L937)

```diff
-     function yF(DD, JD, FD) {
-       const kD = DD.Zj(68, JD, 4);
-       if (kD < 0) return !1;
-       return DD.view.setUint8(kD + 0, FD), !0
+     function yI(II) {
+       try {
+         const iI = II.rules || II.cssRules;
+         if (!iI) return null;
+         let pI = II.href;
+         !pI && II.ownerNode && (pI = II.ownerNode.baseURI);
+         const rI = Array.from(iI, (II => cI(II, pI))).join("");
+         return (JI = rI).includes(" background-clip: text;") && !JI.includes(" -webkit-background-clip: text;") && (JI = JI.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), JI
+       } catch (iI) {
+         return null
+       }
+       var JI
```

#### 28. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L940-L944` → after: `L189-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L189-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L189-L215) · [Before (L940-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L940-L944)

```diff
-     function hF(DD, JD, FD, kD) {
-       const sD = DD.Zj(69, JD, 4 + kD.length);
-       if (sD < 0) return !1;
-       const UD = DD.view;
-       return UD.setUint8(sD + 0, FD), jF(UD).set(kD, UD.byteOffset + sD + 4), !0
+     function cI(II, JI) {
+       if (function(II) {
+           return "styleSheet" in II
+         }(II)) {
+         let JI;
+         try {
+           JI = yI(II.styleSheet) || function(II) {
+             const {
+               cssText: JI
+             } = II;
+             if (JI.split('"').length < 3) return JI;
+             const iI = ["@import", `url(${JSON.stringify(II.href)})`];
+             return "" === II.layerName ? iI.push("layer") : II.layerName && iI.push(`layer(${II.layerName})`), II.supportsText && iI.push(`supports(${II.supportsText})`), II.media.length && iI.push(II.media.mediaText), iI.join(" ") + ";"
+           }(II)
+         } catch (iI) {
+           JI = II.cssText
+ ... (11 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L946-L951` → after: `L217-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L217-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L217-L259) · [Before (L946-L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L946-L951)

```diff
- 
-     function rF(DD, JD, FD, kD, sD) {
-       const UD = DD.Zj(128, JD, 4 + sD.length);
-       if (UD < 0) return !1;
-       const xD = DD.view;
-       return xD.setUint8(UD + 0, FD), xD.setUint16(UD + 2, kD, !0), jF(xD).set(sD, xD.byteOffset + UD + 4), !0
+     class nI {
+       constructor() {
+         gI(this, "idNodeMap", new Map), gI(this, "nodeMetaMap", new WeakMap)
+       }
+       getId(II) {
+         var JI;
+         if (!II) return -1;
+         return (null == (JI = this.getMeta(II)) ? void 0 : JI.id) ?? -1
+       }
+       YG(II) {
+         return this.idNodeMap.get(II) || null
+       }
+       getIds() {
+         return Array.from(this.idNodeMap.keys())
+       }
+       getMeta(II) {
+ ... (27 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L954-L957` → after: `L262-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L262-L263) · [Before (L954-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L954-L957)

```diff
-     function GF(DD, JD, FD) {
-       const kD = DD.Zj(131, JD, 4);
-       if (kD < 0) return !1;
-       return DD.view.setInt32(kD + 0, FD, !0), !0
+     function CI() {
+       return new nI
```

#### 31. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L960-L963` → after: `L266-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L266-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L266-L276) · [Before (L960-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L960-L963)

```diff
-     function BF(DD, JD, FD) {
-       const kD = DD.Zj(132, JD, 4);
-       if (kD < 0) return !1;
-       return DD.view.setUint32(kD + 0, FD, !0), !0
+     function FI(II) {
+       let {
+         element: JI,
+         maskInputOptions: iI,
+         tagName: pI,
+         type: rI,
+         value: mI,
+         maskInputFn: EI
+       } = II, gI = mI || "";
+       const wI = rI && NI(rI);
+       return (iI[pI.toLowerCase()] || wI && iI[wI]) && (gI = EI ? EI(gI, JI) : "*".repeat(gI.length)), gI
```

#### 32. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L966-L969` → after: `L279-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L279-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L279-L280) · [Before (L966-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L966-L969)

```diff
-     function LF(DD, JD, FD) {
-       const kD = DD.Zj(133, JD, 4);
-       if (kD < 0) return !1;
-       return DD.view.setUint32(kD + 0, FD, !0), !0
+     function NI(II) {
+       return II.toLowerCase()
```

#### 33. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L972-L975` → after: `L284-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L284-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L284-L286) · [Before (L972-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L972-L975)

```diff
-     function SF(DD, JD, FD) {
-       const kD = DD.Zj(144, JD, 4);
-       if (kD < 0) return !1;
-       return DD.view.setUint8(kD + 0, FD), !0
+     function VI(II) {
+       const JI = II.type;
+       return II.hasAttribute("data-rr-is-password") ? "password" : JI ? NI(JI) : null
```

#### 34. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L978-L982` → after: `L289-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L289-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L289-L297) · [Before (L978-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L978-L982)

```diff
-     function fF(DD, JD, FD, kD, sD) {
-       const UD = DD.Zj(145, JD, 12);
-       if (UD < 0) return !1;
-       const xD = DD.view;
-       return xD.setInt32(UD + 0, FD, !0), xD.setInt32(UD + 4, kD, !0), xD.setInt32(UD + 8, sD, !0), !0
+     function bI(II, JI) {
+       let iI;
+       try {
+         iI = new URL(II, JI ?? window.location.href)
+       } catch (rI) {
+         return null
+       }
+       const pI = iI.pathname.match(/\.([0-9a-z]+)(?:$)/i);
+       return (null == pI ? void 0 : pI[1]) ?? null
```

#### 35. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L985-L989` → after: `L304-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L304-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L304-L319) · [Before (L985-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L985-L989)

```diff
-     function nF(DD, JD, FD, kD) {
-       const sD = DD.Zj(256, JD, 4 + kD.length);
-       if (sD < 0) return !1;
-       const UD = DD.view;
-       return UD.setUint16(sD + 0, FD, !0), jF(UD).set(kD, UD.byteOffset + sD + 4), !0
+     function fI(II, JI) {
+       return (II || "").replace(WI, ((II, iI, pI, rI, mI, EI) => {
+         const gI = pI || mI || EI,
+           wI = iI || rI || "";
+         if (!gI) return II;
+         if (GI.test(gI) || jI.test(gI)) return `url(${wI}${gI}${wI})`;
+         if (oI.test(gI)) return `url(${wI}${gI}${wI})`;
+         if ("/" === gI[0]) return `url(${wI}${function(II){let JI="";return JI=II.indexOf("//")>-1?II.split("/").slice(0,3).join("/"):II.split("/")[0],JI=JI.split("?")[0],JI}(JI)+gI}${wI})`;
+         const MI = gI.split("#")[0],
+           uI = gI.substring(MI.length),
+           xI = JI.split("#")[0].split("/"),
+           kI = MI.split("/");
+         xI.pop();
+         for (const JI of kI) "." !== JI && (".." === JI ? xI.pop() : xI.push(JI));
+         return `url(${wI}${xI.join("/")}${uI}${wI})`
+       }))
```

#### 36. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L992-L995` → after: `L325-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L325-L326) · [Before (L992-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L992-L995)

```diff
-     function qF(DD, JD, FD) {
-       const kD = DD.Zj(258, JD, 4);
-       if (kD < 0) return !1;
-       return DD.view.setUint8(kD + 0, FD), !0
+     function TI(II) {
+       return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? II.replace(SI, "") : II.replace(tI, "$1")
```

#### 37. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L998-L1005` → after: `L329-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L329-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L329-L378) · [Before (L998-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L998-L1005)

```diff
-     function IF(DD, JD, FD, kD, sD, UD, xD, dD, uD) {
-       const pD = DD.Zj(320, JD, 48 + uD.length);
-       if (pD < 0) return !1;
-       const zD = DD.view;
-       zD.setUint32(pD + 0, FD, !0), zD.setUint16(pD + 4, kD, !0), zD.setUint16(pD + 6, sD, !0), zD.setUint32(pD + 8, UD, !0);
-       for (let jD = 0; jD < 3; jD++) zD.setFloat64(pD + 12 + 8 * jD, xD[jD], !0);
-       for (let jD = 0; jD < 3; jD++) zD.setFloat32(pD + 36 + 4 * jD, dD[jD], !0);
-       return jF(zD).set(uD, zD.byteOffset + pD + 48), !0
+     function dI(II, JI) {
+       return function(II, JI) {
+         let iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const pI = Array.from(JI.childNodes),
+           rI = [];
+         let mI = 0;
+         if (pI.length > 1 && II && "string" === typeof II) {
+           let JI = TI(II, iI);
+           const EI = JI.length / II.length;
+           for (let gI = 1; gI < pI.length; gI++)
+             if (pI[gI].textContent && "string" === typeof pI[gI].textContent) {
+               const wI = TI(pI[gI].textContent, iI),
+                 MI = 100;
+               let uI = 3;
+               for (; uI < wI.length && (wI[uI].match(/[a-zA-Z0-9]/) || -1 !== wI.indexOf(wI.substring(0, uI), 1)); uI++);
+               for (; uI < wI.length; uI++) {
+ ... (34 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1008-L1015` → after: `L383-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L383-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L383-L384) · [Before (L1008-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1008-L1015)

```diff
-     function cF(DD, JD, FD, kD, sD, UD, xD, dD, uD) {
-       const pD = DD.Zj(321, JD, 48 + uD.length);
-       if (pD < 0) return !1;
-       const zD = DD.view;
-       zD.setUint32(pD + 0, FD, !0), zD.setInt32(pD + 4, kD, !0), zD.setUint16(pD + 8, sD, !0), zD.setUint16(pD + 10, UD, !0);
-       for (let jD = 0; jD < 3; jD++) zD.setFloat64(pD + 12 + 8 * jD, xD[jD], !0);
-       for (let jD = 0; jD < 3; jD++) zD.setFloat32(pD + 36 + 4 * jD, dD[jD], !0);
-       return jF(zD).set(uD, zD.byteOffset + pD + 48), !0
+     function YI() {
+       return aI++
```

#### 39. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1018-L1025` → after: `L391-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L391-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L391-L392) · [Before (L1018-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1018-L1025)

```diff
-     function CF(DD, JD, FD, kD, sD, UD, xD) {
-       const dD = DD.Zj(322, JD, 44 + xD.length);
-       if (dD < 0) return !1;
-       const uD = DD.view;
-       uD.setUint32(dD + 0, FD, !0), uD.setUint32(dD + 4, kD, !0);
-       for (let pD = 0; pD < 3; pD++) uD.setFloat64(dD + 8 + 8 * pD, sD[pD], !0);
-       for (let pD = 0; pD < 3; pD++) uD.setFloat32(dD + 32 + 4 * pD, UD[pD], !0);
-       return jF(uD).set(xD, uD.byteOffset + dD + 44), !0
+     function zI(II, JI) {
+       return JI && "" !== JI.trim() ? IJ(II, JI) : JI
```

#### 40. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1028-L1031` → after: `L395-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L395-L396) · [Before (L1028-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1028-L1031)

```diff
-     function ZF(DD, JD, FD) {
-       const kD = DD.Zj(323, JD, 4);
-       if (kD < 0) return !1;
-       return DD.view.setUint32(kD + 0, FD, !0), !0
+     function BI(II) {
+       return Boolean("svg" === II.tagName || II.ownerSVGElement)
```

#### 41. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1034-L1040` → after: `L399-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L399-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L399-L404) · [Before (L1034-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1034-L1040)

```diff
-     function VF(DD, JD, FD, kD, sD, UD) {
-       const xD = DD.Zj(324, JD, 32 + UD.length);
-       if (xD < 0) return !1;
-       const dD = DD.view;
-       dD.setUint32(xD + 0, FD, !0), dD.setUint32(xD + 4, kD, !0);
-       for (let uD = 0; uD < 3; uD++) dD.setFloat64(xD + 8 + 8 * uD, sD[uD], !0);
-       return jF(dD).set(UD, dD.byteOffset + xD + 32), !0
+     function IJ(II, JI) {
+       let iI = vI.get(II);
+       if (iI || (iI = II.createElement("a"), vI.set(II, iI)), JI) {
+         if (JI.startsWith("blob:") || JI.startsWith("data:")) return JI
+       } else JI = "";
+       return iI.setAttribute("href", JI), iI.href
```

#### 42. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1043-L1044` → after: `L407-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L407-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L407-L444) · [Before (L1043-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1043-L1044)

```diff
-     function bF(DD, JD) {
-       return !(DD.Zj(325, JD, 0) < 0)
+     function JJ(II, JI, iI, pI) {
+       return pI ? "src" === iI || "href" === iI && ("use" !== JI || "#" !== pI[0]) || "xlink:href" === iI && "#" !== pI[0] || "background" === iI && ["table", "td", "th"].includes(JI) ? zI(II, pI) : "srcset" === iI ? function(II, JI) {
+         if ("" === JI.trim()) return JI;
+         let iI = 0;
+ 
+         function pI(II) {
+           let pI;
+           const rI = II.exec(JI.substring(iI));
+           return rI ? (pI = rI[0], iI += pI.length, pI) : ""
+         }
+         const rI = [];
+         for (; pI(lI), !(iI >= JI.length);) {
+           let mI = pI(UI);
+           if ("," === mI.slice(-1)) mI = zI(II, mI.substring(0, mI.length - 1)), rI.push(mI);
+           else {
+             let pI = "";
+ ... (22 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1047-L1082` → after: `L447-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L447-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L447-L448) · [Before (L1047-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1047-L1082)

```diff
-     function TF(DD, JD, FD, kD, sD, UD) {
-       const xD = DD.Zj(384, JD, 16);
-       if (xD < 0) return !1;
-       const dD = DD.view;
-       return dD.setUint32(xD + 0, FD, !0), dD.setUint32(xD + 4, kD, !0), dD.setFloat32(xD + 8, sD, !0), dD.setFloat32(xD + 12, UD, !0), !0
-     }
- 
-     function iF(DD, JD, FD, kD, sD, UD, xD) {
-       const dD = DD.Zj(385, JD, 36 + xD.length);
-       if (dD < 0) return !1;
-       const uD = DD.view;
-       uD.setUint32(dD + 0, FD, !0), uD.setUint32(dD + 4, kD, !0);
-       for (let pD = 0; pD < 3; pD++) uD.setFloat64(dD + 8 + 8 * pD, sD[pD], !0);
-       return uD.setUint32(dD + 32, UD, !0), jF(uD).set(xD, uD.byteOffset + dD + 36), !0
-     }
- 
- ... (20 more removed lines; see GitHub link above)
+     function iJ(II, JI, iI) {
+       return ["video", "audio"].includes(II) && "autoplay" === NI(JI)
```

#### 44. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1086-L1088` → after: `L452-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L452-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L452-L458) · [Before (L1086-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1086-L1088)

```diff
-       const kD = DD.Zj(388, JD, 4);
-       if (kD < 0) return !1;
-       return DD.view.setUint32(kD + 0, FD, !0), !0
+       if (!II) return !1;
+       if (II.nodeType !== II.ELEMENT_NODE) return !!iI && pJ(qI.parentNode(II), JI, iI);
+       for (let pI = II.classList.length; pI--;) {
+         const iI = II.classList[pI];
+         if (JI.test(iI)) return !0
+       }
+       return !!iI && pJ(qI.parentNode(II), JI, iI)
```

#### 45. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1092-L1095` → after: `L462-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L462-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L462-L480) · [Before (L1092-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1092-L1095)

```diff
-       const sD = DD.Zj(389, JD, 8);
-       if (sD < 0) return !1;
-       const UD = DD.view;
-       return UD.setInt32(sD + 0, FD, !0), UD.setFloat32(sD + 4, kD, !0), !0
+       let rI;
+       if (hI(II)) {
+         if (rI = II, !qI.childNodes(rI).length) return !1
+       } else {
+         if (null === qI.parentElement(II)) return !1;
+         rI = qI.parentElement(II)
+       }
+       try {
+         if ("string" === typeof JI) {
+           if (pI) {
+             if (rI.closest(`.${JI}`)) return !0
+           } else if (rI.classList.contains(JI)) return !0
+         } else if (pJ(rI, JI, pI)) return !0;
+         if (iI)
+           if (pI) {
+             if (rI.closest(iI)) return !0
+ ... (3 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1098-L1102` → after: `L483-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L483-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L483-L695) · [Before (L1098-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1098-L1102)

```diff
-     function MF(DD, JD, FD, kD) {
-       const sD = DD.Zj(390, JD, 8);
-       if (sD < 0) return !1;
-       const UD = DD.view;
-       return UD.setInt32(sD + 0, FD, !0), UD.setFloat32(sD + 4, kD, !0), !0
+     function mJ(II, JI) {
+       const {
+         doc: iI,
+         mirror: pI,
+         blockClass: rI,
+         blockSelector: mI,
+         needsMask: EI,
+         inlineStylesheet: gI,
+         maskInputOptions: MI = {},
+         maskTextFn: uI,
+         maskInputFn: xI,
+         dataURLOptions: kI = {},
+         inlineImages: eI,
+         recordCanvas: PI,
+         keepIframeSrcFn: DI,
+         newlyAddedElement: LI = !1,
+ ... (197 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1105-L1109` → after: `L698-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L698-L699) · [Before (L1105-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1105-L1109)

```diff
-     function NF(DD, JD, FD, kD, sD, UD) {
-       const xD = DD.Zj(391, JD, 12);
-       if (xD < 0) return !1;
-       const dD = DD.view;
-       return dD.setFloat32(xD + 0, FD, !0), dD.setFloat32(xD + 4, kD, !0), dD.setUint8(xD + 8, sD), dD.setUint8(xD + 9, UD), !0
+     function EJ(II) {
+       return void 0 === II || null === II ? "" : II.toLowerCase()
```

#### 48. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1112-L1115` → after: `L702-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L702-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L702-L715) · [Before (L1112-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1112-L1115)

```diff
-     function aF(DD, JD, FD) {
-       const kD = DD.Zj(392, JD, 4);
-       if (kD < 0) return !1;
-       return DD.view.setUint32(kD + 0, FD, !0), !0
+     function gJ(II) {
+       return !0 === II || "all" === II ? {
+         script: !0,
+         comment: !0,
+         headFavicon: !0,
+         headWhitespace: !0,
+         headMetaSocial: !0,
+         headMetaRobots: !0,
+         headMetaHttpEquiv: !0,
+         headMetaVerification: !0,
+         headMetaAuthorship: "all" === II,
+         headMetaDescKeywords: "all" === II,
+         headTitleMutations: "all" === II
+       } : II || {}
```

#### 49. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1118-L1122` → after: `L718-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L718-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L718-L935) · [Before (L1118-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1118-L1122)

```diff
-     function RF(DD, JD, FD, kD, sD) {
-       const UD = DD.Zj(393, JD, 12);
-       if (UD < 0) return !1;
-       const xD = DD.view;
-       return xD.setUint32(UD + 0, FD, !0), xD.setUint16(UD + 4, kD, !0), xD.setFloat32(UD + 8, sD, !0), !0
+     function wJ(II, JI) {
+       const {
+         doc: iI,
+         mirror: pI,
+         blockClass: rI,
+         blockSelector: mI,
+         maskTextClass: EI,
+         maskTextSelector: gI,
+         skipChild: MI = !1,
+         inlineStylesheet: uI = !0,
+         maskInputOptions: xI = {},
+         maskTextFn: kI,
+         maskInputFn: eI,
+         slimDOMOptions: PI,
+         dataURLOptions: DI = {},
+         inlineImages: LI = !1,
+ ... (202 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1125-L1133` → after: `L961-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L961-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L961-L962) · [Before (L1125-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1125-L1133)

```diff
-     function HF(DD, JD, FD, kD, sD, UD, xD, dD, uD, pD, zD, jD) {
-       const tD = DD.Zj(394, JD, 56 + jD.length);
-       if (tD < 0) return !1;
-       const eD = DD.view;
-       eD.setUint32(tD + 0, FD, !0), eD.setUint16(tD + 4, kD, !0), eD.setUint8(tD + 6, sD), eD.setUint8(tD + 7, UD);
-       for (let yD = 0; yD < 3; yD++) eD.setFloat64(tD + 8 + 8 * yD, xD[yD], !0);
-       eD.setFloat32(tD + 32, dD, !0), eD.setInt32(tD + 36, uD, !0);
-       for (let yD = 0; yD < 3; yD++) eD.setFloat32(tD + 40 + 4 * yD, pD[yD], !0);
-       return eD.setFloat32(tD + 52, zD, !0), jF(eD).set(jD, eD.byteOffset + tD + 56), !0
+     function kJ(II) {
+       return II && II.__esModule && Object.prototype.hasOwnProperty.call(II, "default") ? II.default : II
```

#### 51. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1136-L1139` → after: `L965-L984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L965-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L965-L984) · [Before (L1136-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1136-L1139)

```diff
-     function oF(DD, JD, FD) {
-       const kD = DD.Zj(398, JD, 4);
-       if (kD < 0) return !1;
-       return DD.view.setUint32(kD + 0, FD, !0), !0
+     function eJ(II) {
+       if (II.__esModule) return II;
+       var JI = II.default;
+       if ("function" == typeof JI) {
+         var iI = function II() {
+           return this instanceof II ? Reflect.construct(JI, arguments, this.constructor) : JI.apply(this, arguments)
+         };
+         iI.prototype = JI.prototype
+       } else iI = {};
+       return Object.defineProperty(iI, "__esModule", {
+         value: !0
+       }), Object.keys(II).forEach((function(JI) {
+         var pI = Object.getOwnPropertyDescriptor(II, JI);
+         Object.defineProperty(iI, JI, pI.get ? pI : {
+           enumerable: !0,
+           get: function() {
+ ... (4 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1142-L1146` → after: `L990-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L990-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L990-L1024) · [Before (L1142-L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1142-L1146)

```diff
-     function gF(DD, JD, FD, kD, sD) {
-       const UD = DD.Zj(399, JD, 12);
-       if (UD < 0) return !1;
-       const xD = DD.view;
-       return xD.setUint32(UD + 0, FD, !0), xD.setUint32(UD + 4, kD, !0), xD.setFloat32(UD + 8, sD, !0), !0
+     function LJ() {
+       if (PJ) return DJ.exports;
+       PJ = 1;
+       var II = String,
+         JI = function() {
+           return {
+             isColorSupported: !1,
+             reset: II,
+             bold: II,
+             dim: II,
+             italic: II,
+             underline: II,
+             inverse: II,
+             hidden: II,
+             strikethrough: II,
+             black: II,
+ ... (19 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1149-L1154` → after: `L1034-L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1034-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L1034-L1077) · [Before (L1149-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1149-L1154)

```diff
-     function vF(DD, JD, FD) {
-       const kD = DD.Zj(400, JD, 128);
-       if (kD < 0) return !1;
-       const sD = DD.view;
-       for (let UD = 0; UD < 32; UD++) sD.setFloat32(kD + 0 + 4 * UD, FD[UD], !0);
-       return !0
+     function hJ() {
+       if (qJ) return HJ;
+       qJ = 1;
+       let II = LJ(),
+         JI = XJ;
+       class iI extends Error {
+         constructor(II, JI, pI, rI, mI, EI) {
+           super(II), this.name = "CssSyntaxError", this.reason = II, mI && (this.file = mI), rI && (this.source = rI), EI && (this.plugin = EI), "undefined" !== typeof JI && "undefined" !== typeof pI && ("number" === typeof JI ? (this.line = JI, this.column = pI) : (this.line = J … [truncated]
+         }
+         setMessage() {
+           this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
+         }
+         showSourceCode(iI) {
+           if (!this.source) return "";
+           let pI = this.source;
+           null == iI && (iI = II.isColorSupported), JI && iI && (pI = JI(pI));
+ ... (28 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1157-L1160` → after: `L1081-L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1081-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L1081-L1082) · [Before (L1157-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1157-L1160)

```diff
-     function PF(DD, JD, FD) {
-       const kD = DD.Zj(448, JD, 4);
-       if (kD < 0) return !1;
-       return DD.view.setFloat32(kD + 0, FD, !0), !0
+     function ni() {
+       return ZJ || (ZJ = 1, ci.isClean = Symbol("isClean"), ci.my = Symbol("my")), ci
```

#### 55. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1163-L1168` → after: `L1085-L1251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1085-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L1085-L1251) · [Before (L1163-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1163-L1168)

```diff
-     function lF(DD, JD, FD, kD) {
-       const sD = DD.Zj(450, JD, 12);
-       if (sD < 0) return !1;
-       const UD = DD.view;
-       for (let xD = 0; xD < 2; xD++) UD.setFloat32(sD + 0 + 4 * xD, FD[xD], !0);
-       return UD.setUint8(sD + 8, kD), !0
+     function Ci() {
+       if (yJ) return KJ;
+       yJ = 1;
+       const II = {
+         after: "\n",
+         beforeClose: "\n",
+         beforeComment: "\n",
+         beforeDecl: "\n",
+         beforeOpen: " ",
+         beforeRule: "\n",
+         colon: ": ",
+         commentLeft: " ",
+         commentRight: " ",
+         emptyBody: "",
+         indent: "    ",
+         semicolon: !1
+ ... (151 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1171-L1175` → after: `L1254-L1262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1254-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L1254-L1262) · [Before (L1171-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1171-L1175)

```diff
-     function OF(DD, JD, FD, kD) {
-       const sD = DD.Zj(452, JD, 8);
-       if (sD < 0) return !1;
-       const UD = DD.view;
-       return UD.setFloat32(sD + 0, FD, !0), UD.setUint8(sD + 4, kD), !0
+     function Fi() {
+       if (nJ) return cJ;
+       nJ = 1;
+       let II = Ci();
+ 
+       function JI(JI, iI) {
+         new II(iI).stringify(JI)
+       }
+       return cJ = JI, JI.default = JI, cJ
```

#### 57. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1178-L1182` → after: `L1265-L1484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1265-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L1265-L1484) · [Before (L1178-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1178-L1182)

```diff
-     function QF(DD, JD, FD, kD, sD) {
-       const UD = DD.Zj(454, JD, 4);
-       if (UD < 0) return !1;
-       const xD = DD.view;
-       return xD.setUint8(UD + 0, FD), xD.setUint8(UD + 1, kD), xD.setUint8(UD + 2, sD), !0
+     function Ni() {
+       if (FJ) return CJ;
+       FJ = 1;
+       let {
+         isClean: II,
+         my: JI
+       } = ni(), iI = hJ(), pI = Ci(), rI = Fi();
+ 
+       function mI(II, JI) {
+         let iI = new II.constructor;
+         for (let pI in II) {
+           if (!Object.prototype.hasOwnProperty.call(II, pI)) continue;
+           if ("proxyCache" === pI) continue;
+           let rI = II[pI],
+             EI = typeof rI;
+           "parent" === pI && "object" === EI ? JI && (iI[pI] = JI) : "source" === pI ? iI[pI] = rI : Array.isArray(rI) ? iI[pI] = rI.map((II => mI(II, iI))) : ("object" === EI && null !== rI && (rI = mI(rI)), iI[pI] = rI)
+ ... (204 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1185-L1190` → after: `L1487-L1502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1487-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L1487-L1502) · [Before (L1185-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1185-L1190)

```diff
-     function XF(DD, JD, FD, kD) {
-       const sD = DD.Zj(455, JD, 40);
-       if (sD < 0) return !1;
-       const UD = DD.view;
-       for (let xD = 0; xD < 9; xD++) UD.setInt32(sD + 0 + 4 * xD, FD[xD], !0);
-       return UD.setUint32(sD + 36, kD, !0), !0
+     function Ai() {
+       if (AJ) return NJ;
+       AJ = 1;
+       let II = Ni();
+       class JI extends II {
+         constructor(II) {
+           II && "undefined" !== typeof II.value && "string" !== typeof II.value && (II = {
+             ...II,
+             value: String(II.value)
+           }), super(II), this.type = "decl"
+         }
+         get variable() {
+           return this.prop.startsWith("--") || "$" === this.prop[0]
+         }
+       }
+       return NJ = JI, JI.default = JI, NJ
```

#### 59. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1193-L1197` → after: `L1505-L1524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1505-L1524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L1505-L1524) · [Before (L1193-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1193-L1197)

```diff
-     function wF(DD, JD, FD, kD) {
-       const sD = DD.Zj(456, JD, 8);
-       if (sD < 0) return !1;
-       const UD = DD.view;
-       return UD.setFloat32(sD + 0, FD, !0), UD.setUint8(sD + 4, kD), !0
+     function Vi() {
+       if (bJ) return VJ;
+       bJ = 1;
+       return VJ = {
+         nanoid: function() {
+           let II = "",
+             JI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
+           for (; JI--;) II += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
+           return II
+         },
+         customAlphabet: function(II) {
+           let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
+           return function() {
+             let iI = "",
+               pI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : JI;
+             for (; pI--;) iI += II[Math.random() * II.length | 0];
+ ... (4 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1200-L1206` → after: `L1527-L1606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1527-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L1527-L1606) · [Before (L1200-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1200-L1206)

```diff
-     function WF(DD, JD, FD, kD, sD) {
-       const UD = DD.Zj(457, JD, 16);
-       if (UD < 0) return !1;
-       const xD = DD.view;
-       for (let dD = 0; dD < 3; dD++) xD.setInt32(UD + 0 + 4 * dD, FD[dD], !0);
-       for (let dD = 0; dD < 3; dD++) xD.setInt8(UD + 12 + 1 * dD, kD[dD]);
-       return xD.setUint8(UD + 15, sD), !0
+     function bi() {
+       if (GJ) return WJ;
+       GJ = 1;
+       let {
+         SourceMapConsumer: II,
+         SourceMapGenerator: JI
+       } = XJ, {
+         existsSync: iI,
+         readFileSync: pI
+       } = XJ, {
+         dirname: rI,
+         join: mI
+       } = XJ;
+       class EI {
+         constructor(II, JI) {
+           if (!1 === JI.map) return;
+ ... (64 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1209-L1214` → after: `L1609-L1746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1609-L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L1609-L1746) · [Before (L1209-L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1209-L1214)

```diff
-     function AF(DD, JD, FD, kD) {
-       const sD = DD.Zj(458, JD, 16);
-       if (sD < 0) return !1;
-       const UD = DD.view;
-       for (let xD = 0; xD < 3; xD++) UD.setFloat32(sD + 0 + 4 * xD, FD[xD], !0);
-       return UD.setFloat32(sD + 12, kD, !0), !0
+     function Wi() {
+       if (oJ) return jJ;
+       oJ = 1;
+       let {
+         SourceMapConsumer: II,
+         SourceMapGenerator: JI
+       } = XJ, {
+         fileURLToPath: iI,
+         pathToFileURL: pI
+       } = XJ, {
+         isAbsolute: rI,
+         resolve: mI
+       } = XJ, {
+         nanoid: EI
+       } = Vi(), gI = XJ, wI = hJ(), MI = bi(), uI = Symbol("fromOffsetCache"), xI = Boolean(II && JI), kI = Boolean(mI && rI);
+       class eI {
+ ... (122 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1217-L1221` → after: `L1749-L1927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1749-L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L1749-L1927) · [Before (L1217-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1217-L1221)

```diff
-     function Dk(DD, JD, FD, kD) {
-       const sD = DD.Zj(530, JD, 4 + kD.length);
-       if (sD < 0) return !1;
-       const UD = DD.view;
-       return UD.setUint8(sD + 0, FD), jF(UD).set(kD, UD.byteOffset + sD + 4), !0
+     function Gi() {
+       if (sJ) return fJ;
+       sJ = 1;
+       let {
+         SourceMapConsumer: II,
+         SourceMapGenerator: JI
+       } = XJ, {
+         dirname: iI,
+         relative: pI,
+         resolve: rI,
+         sep: mI
+       } = XJ, {
+         pathToFileURL: EI
+       } = XJ, gI = Wi(), wI = Boolean(II && JI), MI = Boolean(iI && rI && pI && mI);
+       return fJ = class {
+         constructor(II, JI, iI, pI) {
+ ... (163 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1224-L1228` → after: `L1930-L1939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1930-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L1930-L1939) · [Before (L1224-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1224-L1228)

```diff
-     function Jk(DD, JD, FD, kD, sD, UD) {
-       const xD = DD.Zj(531, JD, 12 + UD.length);
-       if (xD < 0) return !1;
-       const dD = DD.view;
-       return dD.setFloat32(xD + 0, FD, !0), dD.setFloat32(xD + 4, kD, !0), dD.setUint32(xD + 8, sD, !0), jF(dD).set(UD, dD.byteOffset + xD + 12), !0
+     function ji() {
+       if (SJ) return tJ;
+       SJ = 1;
+       let II = Ni();
+       class JI extends II {
+         constructor(II) {
+           super(II), this.type = "comment"
+         }
+       }
+       return tJ = JI, JI.default = JI, tJ
```

#### 64. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1231-L1235` → after: `L1942-L2134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1942-L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L1942-L2134) · [Before (L1231-L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1231-L1235)

```diff
-     function Fk(DD, JD, FD, kD, sD, UD) {
-       const xD = DD.Zj(532, JD, 12 + UD.length);
-       if (xD < 0) return !1;
-       const dD = DD.view;
-       return dD.setInt32(xD + 0, FD, !0), dD.setInt32(xD + 4, kD, !0), dD.setUint32(xD + 8, sD, !0), jF(dD).set(UD, dD.byteOffset + xD + 12), !0
+     function oi() {
+       if (dJ) return TJ;
+       dJ = 1;
+       let II, JI, iI, pI, {
+           isClean: rI,
+           my: mI
+         } = ni(),
+         EI = Ai(),
+         gI = ji(),
+         wI = Ni();
+ 
+       function MI(II) {
+         return II.map((II => (II.nodes && (II.nodes = MI(II.nodes)), delete II.source, II)))
+       }
+ 
+       function uI(II) {
+ ... (177 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1238-L1242` → after: `L2137-L2157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2137-L2157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L2137-L2157) · [Before (L1238-L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1238-L1242)

```diff
-     function kk(DD, JD, FD, kD, sD) {
-       const UD = DD.Zj(533, JD, 8 + sD.length);
-       if (UD < 0) return !1;
-       const xD = DD.view;
-       return xD.setInt32(UD + 0, FD, !0), xD.setInt32(UD + 4, kD, !0), jF(xD).set(sD, xD.byteOffset + UD + 8), !0
+     function fi() {
+       if (OJ) return aJ;
+       OJ = 1;
+       let II, JI, iI = oi();
+       class pI extends iI {
+         constructor(II) {
+           super({
+             type: "document",
+             ...II
+           }), this.nodes || (this.nodes = [])
+         }
+         toResult() {
+           let iI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+           return new II(new JI, this, iI).stringify()
+         }
+       }
+ ... (5 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1245-L1246` → after: `L2160-L2166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2160-L2166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L2160-L2166) · [Before (L1245-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1245-L1246)

```diff
-     function sk(DD, JD) {
-       return !(DD.Zj(576, JD, 0) < 0)
+     function si() {
+       if (RJ) return YJ;
+       RJ = 1;
+       let II = {};
+       return YJ = function(JI) {
+         II[JI] || (II[JI] = !0, "undefined" !== typeof console && console.warn && console.warn(JI))
+       }
```

#### 67. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1249-L1256` → after: `L2169-L2189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2169-L2189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L2169-L2189) · [Before (L1249-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1249-L1256)

```diff
-     function Uk(DD, JD, FD, kD, sD, UD) {
-       const xD = DD.Zj(577, JD, 36 + UD.length);
-       if (xD < 0) return !1;
-       const dD = DD.view;
-       dD.setUint8(xD + 0, FD);
-       for (let uD = 0; uD < 16; uD++) dD.setUint8(xD + 4 + 1 * uD, kD[uD]);
-       for (let uD = 0; uD < 16; uD++) dD.setUint8(xD + 20 + 1 * uD, sD[uD]);
-       return jF(dD).set(UD, dD.byteOffset + xD + 36), !0
+     function ti() {
+       if (UJ) return QJ;
+       UJ = 1;
+       class II {
+         constructor(II) {
+           let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+           if (this.type = "warning", this.text = II, JI.node && JI.node.source) {
+             let II = JI.node.rangeBy(JI);
+             this.line = II.start.line, this.column = II.start.column, this.endLine = II.end.line, this.endColumn = II.end.column
+           }
+           for (let iI in JI) this[iI] = JI[iI]
+         }
+         toString() {
+           return this.node ? this.node.error(this.text, {
+             index: this.index,
+             plugin: this.plugin,
+ ... (5 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1259-L1263` → after: `L2192-L2216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2192-L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L2192-L2216) · [Before (L1259-L1263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1259-L1263)

```diff
-     function xk(DD, JD, FD, kD) {
-       const sD = DD.Zj(578, JD, 4 + kD.length);
-       if (sD < 0) return !1;
-       const UD = DD.view;
-       return UD.setUint8(sD + 0, FD), jF(UD).set(kD, UD.byteOffset + sD + 4), !0
+     function Si() {
+       if (vJ) return lJ;
+       vJ = 1;
+       let II = ti();
+       class JI {
+         constructor(II, JI, iI) {
+           this.processor = II, this.messages = [], this.root = JI, this.opts = iI, this.css = void 0, this.map = void 0
+         }
+         toString() {
+           return this.css
+         }
+         warn(JI) {
+           let iI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+           iI.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (iI.plugin = this.lastPlugin.postcssPlugin);
+           let pI = new II(JI, iI);
+           return this.messages.push(pI), pI
+ ... (9 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1266-L1270` → after: `L2219-L2234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2219-L2234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L2219-L2234) · [Before (L1266-L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1266-L1270)

```diff
-     function dk(DD, JD, FD, kD, sD, UD, xD, dD) {
-       const uD = DD.Zj(579, JD, 36);
-       if (uD < 0) return !1;
-       const pD = DD.view;
-       return pD.setFloat64(uD + 0, FD, !0), pD.setFloat64(uD + 8, kD, !0), pD.setFloat64(uD + 16, sD, !0), pD.setFloat64(uD + 24, UD, !0), pD.setUint16(uD + 32, xD, !0), pD.setUint8(uD + 34, dD), !0
+     function Ti() {
+       if (Ji) return Ii;
+       Ji = 1;
+       let II = oi();
+       class JI extends II {
+         constructor(II) {
+           super(II), this.type = "atrule"
+         }
+         append() {
+           return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
+         }
+         prepend() {
+           return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
+         }
+       }
+       return Ii = JI, JI.default = JI, II.registerAtRule(JI), Ii
```

#### 70. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1272` → after: `L2236-L10158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2236-L10158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L2236-L10158) · [Before (L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1272)

```diff
-     class uk {
+ 
+     function di() {
+       if (ri) return ii;
+       ri = 1;
+       let II, JI, iI = oi();
+       class pI extends iI {
+         constructor(II) {
+           super(II), this.type = "root", this.nodes || (this.nodes = [])
+         }
+         normalize(II, JI, iI) {
+           let pI = super.normalize(II);
+           if (JI)
+             if ("prepend" === iI) this.nodes.length > 1 ? JI.raws.before = this.nodes[1].raws.before : delete JI.raws.before;
+             else if (this.first !== JI)
+             for (let rI of pI) rI.raws.before = JI.raws.before;
+           return pI
+ ... (7907 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1274` → after: `L10160-L10472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R10160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L10160-L10472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L10160-L10472) · [Before (L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1274)

```diff
-         this.core = DD, this.afterCall = JD
+         var iI = this;
+         if (mI(this, "wrapper"), mI(this, "iframe"), mI(this, "UNSAFE_replayCanvas", !1), mI(this, "service"), mI(this, "speedService"), mI(this, "config"), mI(this, "usingVirtualDom", !1), mI(this, "virtualDom", new nm), mI(this, "mouse"), mI(this, "mouseTail", null), mI(this, " … [truncated]
+             this.iframe.style.display = "inherit";
+             for (const JI of [this.mouseTail, this.iframe]) JI && (JI.setAttribute("width", String(II.width)), JI.setAttribute("height", String(II.height)))
+           })), mI(this, "applyEventsSynchronously", (II => {
+             for (const JI of II) {
+               switch (JI.type) {
+                 case bE.DomContentLoaded:
+                 case bE.Load:
+                   continue;
+                 case bE.FullSnapshot:
+                 case bE.Meta:
+                 case bE.Plugin:
+                 case bE.IncrementalSnapshot:
+               }
+               this.getCastFn(JI, !0)()
+ ... (297 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1276-L1278` → after: `L10474-L10476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R10474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L10474-L10476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L10474-L10476) · [Before (L1276-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1276-L1278)

```diff
-       canModify(DD, JD, FD) {
-         const kD = this.core.m_(DD, JD, FD);
-         return this.afterCall(), kD
+       resume() {
+         let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(II), this.emitter.emit(sE.Resume)
```

#### 73. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1280-L1282` → after: `L10478-L10479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R10478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L10478-L10479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L10478-L10479) · [Before (L1280-L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1280-L1282)

```diff
-       terrainBlocked(DD, JD, FD, kD, sD) {
-         const UD = this.core.JJD(DD, JD, FD, kD, sD);
-         return this.afterCall(), UD
+       destroy() {
+         this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(sE.Destroy)
```

#### 74. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1284-L1286` → after: `L10481-L10487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R10481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L10481-L10487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L10481-L10487) · [Before (L1284-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1284-L1286)

```diff
-       jt(DD, JD, FD, kD) {
-         const sD = this.core.Zh(DD, JD, FD, kD);
-         return this.afterCall(), sD
+       startLive(II) {
+         this.service.send({
+           type: "TO_LIVE",
+           payload: {
+             baselineTime: II
+           }
+         })
```

#### 75. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1288-L1290` → after: `L10489-L10496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R10489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L10489-L10496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L10489-L10496) · [Before (L1288-L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1288-L1290)

```diff
-       blockData(DD, JD, FD) {
-         const kD = this.core.b_(DD, JD, FD);
-         return this.afterCall(), kD
+       addEvent(II) {
+         const JI = this.config.unpackFn ? this.config.unpackFn(II) : II;
+         uw(JI) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
+           type: "ADD_EVENT",
+           payload: {
+             event: JI
+           }
+         })))
```

#### 76. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1292-L1294` → after: `L10498-L10499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R10498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L10498-L10499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L10498-L10499) · [Before (L1292-L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1292-L1294)

```diff
-       cameraSweep(DD, JD, FD, kD, sD, UD, xD) {
-         const dD = this.core.i_(DD, JD, FD, kD, sD, UD, xD);
-         return this.afterCall(), dD
+       enableInteract() {
+         this.iframe.setAttribute("scrolling", "auto"), this.iframe.style.pointerEvents = "auto"
```

#### 77. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1296-L1298` → after: `L10501-L10502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R10501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L10501-L10502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L10501-L10502) · [Before (L1296-L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1296-L1298)

```diff
-       hasServerTarget(DD) {
-         const JD = this.core.kDD(DD);
-         return this.afterCall(), JD
+       disableInteract() {
+         this.iframe.setAttribute("scrolling", "no"), this.iframe.style.pointerEvents = "none"
```

#### 78. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1300-L1302` → after: `L10504-L10505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R10504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L10504-L10505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L10504-L10505) · [Before (L1300-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1300-L1302)

```diff
-       entityInteractable(DD) {
-         const JD = this.core.K3(DD);
-         return this.afterCall(), JD
+       resetCache() {
+         this.cache = Bi()
```

#### 79. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1304-L1306` → after: `L10507-L10519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R10507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L10507-L10519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L10507-L10519) · [Before (L1304-L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1304-L1306)

```diff
-       entityCrouching(DD) {
-         const JD = this.core.w6(DD);
-         return this.afterCall(), JD
+       setupDom() {
+         this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== t … [truncated]
+           var JI;
+           if (!II.root.isConnected) throw new Error(Ip);
+           const iI = II.root.ownerDocument.createElement("iframe");
+           for (const [rI, mI] of Object.entries(II.iframeAttributes || {})) "sandbox" !== rI && iI.setAttribute(rI, mI);
+           iI.setAttribute("sandbox", "allow-same-origin"), II.root.appendChild(iI);
+           const pI = iI.contentDocument;
+           if (!pI || !iI.contentWindow) throw null == (JI = iI.parentNode) || JI.removeChild(iI), new Error(Ip);
+           return Jp.add(pI), iI
+         }({
+           root: this.wrapper
+         }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (Wg(this.iframe.contentWindow, this.iframe.contentDocument), LE(this.iframe.contentWindow))
```

#### 80. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1308-L1310` → after: `L10521-L10555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R10521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L10521-L10555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L10521-L10555) · [Before (L1308-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1308-L1310)

```diff
-       entityDrawn(DD) {
-         const JD = this.core.H0(DD);
-         return this.afterCall(), JD
+       rebuildFullSnapshot(II) {
+         let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
+         Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
+         const iI = [],
+           pI = new Set,
+           rI = (JI, rI) => {
+             if ("DIALOG" === JI.nodeName && pI.add(JI), this.collectIframeAndAttachDocument(iI, JI), this.mediaManager.isSupportedMediaElement(JI)) {
+               const {
+                 events: iI
+               } = this.service.state.context;
+               this.mediaManager.addMediaElements(JI, II.timestamp - iI[0].timestamp, this.mirror)
+             }
+             for (const II of this.config.plugins || []) II.onBuild && II.onBuild(JI, {
+               id: rI,
+               replayer: this
+ ... (19 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1312-L1314` → after: `L10557-L10575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R10557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L10557-L10575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L10557-L10575) · [Before (L1312-L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1312-L1314)

```diff
-       predictServerPosition(DD, JD, FD, kD) {
-         const sD = this.core.fDD(DD, JD, FD, kD);
-         return this.afterCall(), sD
+       insertStyleRules(II, JI) {
+         var iI;
+         const pI = (rI = this.config.blockClass, [`.${rI} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
+         var rI;
+         if (this.config.pauseAnimation && pI.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), pI.length)
+           if (this.usingVirtualDom) {
+             const iI = this.virtualDom.createElement("style");
+             this.virtualDom.mirror.add(iI, Sm(iI, this.virtualDom.unserializedId)), II.insertBefore(iI, JI), iI.rules.push({
+               source: WE.StyleSheetRule,
+               adds: pI.map(((II, JI) => ({
+                 rule: II,
+                 index: JI
+               })))
+             })
+           } else {
+             const rI = document.createElement("style");
+ ... (3 more added lines; see GitHub link above)
```

#### 82. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1316-L1318` → after: `L10577-L10610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R10577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L10577-L10610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L10577-L10610) · [Before (L1316-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1316-L1318)

```diff
-       setOtherEntitySetting(DD, JD, FD) {
-         const kD = this.core.oDD(DD, JD, FD);
-         return this.afterCall(), kD
+       attachDocumentToIframe(II, JI) {
+         const iI = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
+           pI = [],
+           rI = new Set,
+           mI = (II, mI) => {
+             "DIALOG" === II.nodeName && rI.add(II), this.collectIframeAndAttachDocument(pI, II);
+             const EI = iI.getMeta(II);
+             if ((null == EI ? void 0 : EI.type) === tE.Element && "HTML" === (null == EI ? void 0 : EI.tagName.toUpperCase())) {
+               const {
+                 documentElement: II,
+                 head: iI
+               } = JI.contentDocument;
+               this.insertStyleRules(II, iI)
+             }
+             if (!this.usingVirtualDom)
+               for (const JI of this.config.plugins || []) JI.onBuild && JI.onBuild(II, {
+ ... (18 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1320-L1322` → after: `L10612-L10619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R10612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L10612-L10619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L10612-L10619) · [Before (L1320-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1320-L1322)

```diff
-       entityInfoBatch(DD) {
-         const JD = this.core.B3(DD);
-         return this.afterCall(), JD
+       collectIframeAndAttachDocument(II, JI) {
+         if (qE(JI, this.mirror)) {
+           const iI = this.newDocumentQueue.find((II => II.parentId === this.mirror.getId(JI)));
+           iI && II.push({
+             mutationInQueue: iI,
+             builtNode: JI
+           })
+         }
```

#### 84. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1324-L1326` → after: `L10621-L10643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R10621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L10621-L10643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L10621-L10643) · [Before (L1324-L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1324-L1326)

```diff
-       entityName(DD) {
-         const JD = this.core.E1(DD);
-         return this.afterCall(), JD
+       waitForStylesheetLoad() {
+         var II;
+         const JI = null == (II = this.iframe.contentDocument) ? void 0 : II.head;
+         if (JI) {
+           const II = new Set;
+           let iI, pI = this.service.state;
+           const rI = () => {
+             pI = this.service.state
+           };
+           this.emitter.on(sE.Start, rI), this.emitter.on(sE.Pause, rI);
+           const mI = () => {
+             this.emitter.off(sE.Start, rI), this.emitter.off(sE.Pause, rI)
+           };
+           JI.querySelectorAll('link[rel="stylesheet"]').forEach((JI => {
+             JI.sheet || (II.add(JI), JI.addEventListener("load", (() => {
+               II.delete(JI), 0 === II.size && -1 !== iI && (pI.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(sE.LoadStylesheetEnd), iI && clearTimeout(iI), mI())
+ ... (7 more added lines; see GitHub link above)
```

#### 85. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1328-L1330` → after: `L10645-L10653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R10645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L10645-L10653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L10645-L10653) · [Before (L1328-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1328-L1330)

```diff
-       hasEffect(DD, JD) {
-         const FD = this.core.FDD(DD, JD);
-         return this.afterCall(), FD
+       async preloadAllImages() {
+         const II = [];
+         for (const JI of this.service.state.context.events)
+           if (JI.type === bE.IncrementalSnapshot && JI.data.source === WE.CanvasMutation) {
+             II.push(this.deserializeAndPreloadCanvasEvents(JI.data, JI));
+             ("commands" in JI.data ? JI.data.commands : [JI.data]).forEach((II => {
+               this.preloadImages(II, JI)
+             }))
+           } return Promise.all(II)
```

#### 86. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1332-L1334` → after: `L10655-L10661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R10655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L10655-L10661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L10655-L10661) · [Before (L1332-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1332-L1334)

```diff
-       scratchPtr() {
-         const DD = this.core.KDD();
-         return this.afterCall(), DD
+       preloadImages(II, JI) {
+         if ("drawImage" === II.property && "string" === typeof II.args[0] && !this.imageMap.has(JI)) {
+           const II = document.createElement("canvas"),
+             JI = II.getContext("2d"),
+             iI = null == JI ? void 0 : JI.createImageData(II.width, II.height);
+           null == JI || JI.putImageData(iI, 0, 0)
+         }
```
