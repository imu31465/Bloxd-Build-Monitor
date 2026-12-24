# Changed — Bundle Modifications Report (Part 021 / 084)

- **Updated at**: `2026-12-24T23:35 JST`
- **Part**: `21 / 84` (**271** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 020](part-020.md) · [Part 022 →](part-022.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/333.js` (teh2lt.de3f7299 → 4rici8.5a649d89 · continued)

- **File**: `bundles/bloxd.io/chunks/js/333.js` (531 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613)

#### 20. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L182-L204` → after: `L549-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L549-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L549-L559) · [Before (L182-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L182-L204)

```diff
-     function IV(VV) {
-       switch (VV) {
-         case yV.UVKind:
-         case yV.UV2Kind:
-         case yV.UV3Kind:
-         case yV.UV4Kind:
-         case yV.UV5Kind:
-         case yV.UV6Kind:
-           return 2;
-         case yV.NormalKind:
-         case yV.PositionKind:
-           return 3;
-         case yV.ColorKind:
-         case yV.ColorInstanceKind:
-         case yV.MatricesIndicesKind:
-         case yV.MatricesIndicesExtraKind:
- ... (7 more removed lines; see GitHub link above)
+     function SR(ii, ui) {
+       const Ui = new Error(ui);
+       try {
+         Object.defineProperty(Ui, "name", {
+           value: ii,
+           writable: !0,
+           enumerable: !0,
+           configurable: !0
+         })
+       } catch (ii) {}
+       return Ui
```

#### 21. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L208` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L563) · [Before (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L208)

```diff
-       return VV instanceof Int8Array ? yV.BYTE : VV instanceof Uint8Array ? yV.UNSIGNED_BYTE : VV instanceof Int16Array ? yV.SHORT : VV instanceof Uint16Array ? yV.UNSIGNED_SHORT : VV instanceof Int32Array ? yV.INT : VV instanceof Uint32Array ? yV.UNSIGNED_INT : yV.FLOAT
+       return ii ? ii.split("#")[0] : ii
```

#### 22. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L224-L251` → after: `L566-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L566-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L566-L570) · [Before (L224-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L224-L251)

```diff
-     function lV(VV, GV, FV, kV) {
-       switch (GV) {
-         case 5120: {
-           let GV = VV.getInt8(FV);
-           return kV && (GV = Math.max(GV / 127, -1)), GV
-         }
-         case 5121: {
-           let GV = VV.getUint8(FV);
-           return kV && (GV /= 255), GV
-         }
-         case 5122: {
-           let GV = VV.getInt16(FV, !0);
-           return kV && (GV = Math.max(GV / 32767, -1)), GV
-         }
-         case 5123: {
-           let GV = VV.getUint16(FV, !0);
- ... (12 more removed lines; see GitHub link above)
+     function DR(ii) {
+       try {
+         return ii()
+       } catch (ii) {
+         return
```

#### 23. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L255-L283` → after: `L574-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L574-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L574-L576) · [Before (L255-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L255-L283)

```diff
-     function fV(VV, GV, FV, kV, lV) {
-       switch (GV) {
-         case 5120:
-           kV && (lV = Math.round(127 * lV)), VV.setInt8(FV, lV);
-           break;
-         case 5121:
-           kV && (lV = Math.round(255 * lV)), VV.setUint8(FV, lV);
-           break;
-         case 5122:
-           kV && (lV = Math.round(32767 * lV)), VV.setInt16(FV, lV, !0);
-           break;
-         case 5123:
-           kV && (lV = Math.round(65535 * lV)), VV.setUint16(FV, lV, !0);
-           break;
-         case 5131:
-           VV.setUint16(FV, (0, iV.j)(lV), !0);
- ... (13 more removed lines; see GitHub link above)
+     function ZR(ii, ui) {
+       const Ui = setTimeout(ii, ui);
+       return null != Ui && Ui.unref && (null == Ui || Ui.unref()), Ui
```

#### 24. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L286-L301` → after: `L579-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L579-L580) · [Before (L286-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L286-L301)

```diff
-     function KV(VV) {
-       switch (VV) {
-         case 5120:
-         case 5121:
-           return 1;
-         case 5122:
-         case 5123:
-         case 5131:
-           return 2;
-         case 5124:
-         case 5125:
-         case 5126:
-           return 4;
-         default:
-           throw new Error(`Invalid type '${VV}'`)
-       }
+     function XR(ii, ui, Ui) {
+       return QR.apply(this, arguments)
```

#### 25. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L304-L323` → after: `L583-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L583-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L583-L597) · [Before (L304-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L304-L323)

```diff
-     function yV(VV, GV, FV, kV, iV, yV, IV, dV) {
-       const XV = new Array(kV),
-         MV = new Array(kV);
-       if (VV instanceof Array) {
-         let iV = GV / 4;
-         const lV = FV / 4;
-         for (let GV = 0; GV < yV; GV += kV) {
-           for (let GV = 0; GV < kV; GV++) XV[GV] = MV[GV] = VV[iV + GV];
-           dV(MV, GV);
-           for (let GV = 0; GV < kV; GV++) XV[GV] !== MV[GV] && (VV[iV + GV] = MV[GV]);
-           iV += lV
-         }
-       } else {
-         const LV = ArrayBuffer.isView(VV) ? new DataView(VV.buffer, VV.byteOffset, VV.byteLength) : new DataView(VV),
-           jV = KV(iV);
-         for (let VV = 0; VV < yV; VV += kV) {
- ... (4 more removed lines; see GitHub link above)
+     function QR() {
+       return (QR = MU((function*(ii, ui, Ui) {
+         let ei;
+         try {
+           return yield Promise.race([ii, new Promise(((ii, Ri) => {
+             ei = ZR((() => {
+               try {
+                 null == Ui || Ui(), ii()
+               } catch (ii) {
+                 Ri(ii)
+               }
+             }), ui)
+           }))])
+         } finally {
+           clearTimeout(ei)
```

#### 26. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L325` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L599) · [Before (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L325)

```diff
-       }
+       }))).apply(this, arguments)
```

#### 27. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L328-L348` → after: `L602-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L602-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L602-L607) · [Before (L328-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L328-L348)

```diff
-     function IV(VV, GV, FV, iV, lV, fV, IV, dV) {
-       const XV = GV * KV(FV),
-         MV = IV * GV;
-       if (5126 !== FV || lV !== XV) {
-         const kV = new Float32Array(MV);
-         return yV(VV, iV, lV, GV, FV, MV, fV, ((VV, FV) => {
-           for (let iV = 0; iV < GV; iV++) kV[FV + iV] = VV[iV]
-         })), kV
-       }
-       if (!(VV instanceof Array || VV instanceof Float32Array) || 0 !== iV || VV.length !== MV) {
-         if (VV instanceof Array) {
-           const GV = iV / 4;
-           return VV.slice(GV, GV + MV)
-         }
-         if (ArrayBuffer.isView(VV)) {
-           const GV = VV.byteOffset + iV;
- ... (5 more removed lines; see GitHub link above)
+     function zR(ii) {
+       return zR = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
+         return typeof ii
+       } : function(ii) {
+         return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
+       }, zR(ii)
```

#### 28. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L351-L402` → after: `L610-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L610-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L610-L628) · [Before (L351-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L351-L402)

```diff
-     function dV(VV, GV, FV, iV, lV, fV, IV) {
-       const dV = KV(FV),
-         XV = function(VV) {
-           switch (VV) {
-             case 5120:
-               return Int8Array;
-             case 5121:
-               return Uint8Array;
-             case 5122:
-               return Int16Array;
-             case 5123:
-             case 5131:
-               return Uint16Array;
-             case 5124:
-               return Int32Array;
-             case 5125:
- ... (36 more removed lines; see GitHub link above)
+     function YR(ii, ui, Ui) {
+       return (ui = function(ii) {
+         var ui = function(ii) {
+           if ("object" != zR(ii) || !ii) return ii;
+           var ui = ii[Symbol.toPrimitive];
+           if (void 0 !== ui) {
+             var Ui = ui.call(ii, "string");
+             if ("object" != zR(Ui)) return Ui;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return String(ii)
+         }(ii);
+         return "symbol" == zR(ui) ? ui : ui + ""
+       }(ui)) in ii ? Object.defineProperty(ii, ui, {
+         value: Ui,
+         enumerable: !0,
+ ... (3 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L405-L423` → after: `L631-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L631-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L631-L639) · [Before (L405-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L405-L423)

```diff
-     function XV(VV, GV, FV, iV, lV, fV, IV, dV) {
-       const XV = GV * KV(FV),
-         MV = IV * GV;
-       if (dV.length !== MV) throw new Error("Output length is not valid");
-       if (5126 === FV && lV === XV)
-         if (VV instanceof Array) {
-           const GV = iV / 4;
-           dV.set(VV, GV)
-         } else if (ArrayBuffer.isView(VV)) {
-         const GV = VV.byteOffset + iV;
-         if (0 !== (3 & GV)) return kV.e.Warn("Float array must be aligned to 4-bytes border"), void dV.set(new Float32Array(VV.buffer.slice(GV, GV + MV * Float32Array.BYTES_PER_ELEMENT)));
-         const FV = new Float32Array(VV.buffer, GV, MV);
-         dV.set(FV)
-       } else {
-         const GV = new Float32Array(VV, iV, MV);
-         dV.set(GV)
- ... (3 more removed lines; see GitHub link above)
+     function dR(ii, ui) {
+       var Ui = Object.keys(ii);
+       if (Object.getOwnPropertySymbols) {
+         var ei = Object.getOwnPropertySymbols(ii);
+         ui && (ei = ei.filter((function(ui) {
+           return Object.getOwnPropertyDescriptor(ii, ui).enumerable
+         }))), Ui.push.apply(Ui, ei)
+       }
+       return Ui
```

#### 30. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L427-L442` → after: `L643-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L643-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L643-L649) · [Before (L427-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L427-L442)

```diff
-       const GV = VV.buffer;
-       if (GV instanceof ArrayBuffer) return VV;
-       const FV = new ArrayBuffer(VV.byteLength);
-       return new Uint8Array(FV).set(new Uint8Array(GV, VV.byteOffset, VV.byteLength)), FV
-     }
-   },
-   43419: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => kV
-     });
-     class kV {
-       get underlyingResource() {
-         return null
-       }
-       constructor() {
-         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = kV._Counter++
+       for (var ui = 1; arguments.length > ui; ui++) {
+         var Ui = null != arguments[ui] ? arguments[ui] : {};
+         ui % 2 ? dR(Object(Ui), !0).forEach((function(ui) {
+           YR(ii, ui, Ui[ui])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : dR(Object(Ui)).forEach((function(ui) {
+           Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
+         }))
```

#### 31. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L445-L463` → after: `L653-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L653-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L653-L655) · [Before (L445-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L445-L463)

```diff
-     kV._Counter = 0
-   },
-   43691: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => RV
-     });
-     var kV = FV(43514),
-       iV = FV(43523),
-       lV = FV(43614),
-       fV = FV(43319),
-       KV = FV(43467),
-       yV = FV(43700),
-       IV = FV(43335),
-       dV = FV(43380),
-       XV = FV(43703),
-       MV = FV(43670),
- ... (3 more removed lines; see GitHub link above)
+     let OR, tR, TR, qR;
+ 
+     function hR(ii) {
```

#### 32. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L465-L510` → after: `L657-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L657-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L657-L680) · [Before (L465-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L465-L510)

```diff
-       let GV, FV, RV, eV, gV, YV, wV, oV, OV, tV, qV, AV, TV, cV, pV, aV, BV, mV, DV = yV.d,
-         CV = [],
-         UV = [],
-         JV = [],
-         EV = [],
-         uV = [],
-         rV = [],
-         ZV = [],
-         WV = [],
-         vV = [],
-         SV = [],
-         PV = [],
-         HV = [],
-         nV = [],
-         xV = [],
-         sV = [],
- ... (30 more removed lines; see GitHub link above)
+       const Ui = globalThis._posthogChunkIds,
+         ei = globalThis._debugIds;
+       if (!Ui && !ei) return;
+       const Ri = Ui ? Object.keys(Ui) : [],
+         Wi = ei ? Object.keys(ei) : [];
+       if (qR && gR(Ui, Ri, tR) && gR(ei, Wi, TR)) return qR;
+       tR = Ui ? sR({}, Ui) : void 0, TR = ei ? sR({}, ei) : void 0, qR = {}, null !== (ui = OR) && void 0 !== ui || (OR = {});
+       const mi = (ui, Ui) => {
+         for (const Ri of ui) {
+           const ui = Ui[Ri];
+           if (!ui) continue;
+           const Wi = null == OR ? void 0 : OR[Ri];
+           if (Wi) {
+             qR[Wi] = ui;
+             continue
+           }
+ ... (8 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L546-L547` → after: `L683-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L683-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L683-L706) · [Before (L546-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L546-L547)

```diff
-         get inertia() {
-           return this._baseInertia
+       };
+       return ei && mi(Wi, ei), Ui && mi(Ri, Ui), qR
+     }
+ 
+     function gR(ii, ui, Ui) {
+       return ii && Ui ? ui.length === Object.keys(Ui).length && ui.every((ui => ii[ui] === Ui[ui])) : ii === Ui
+     }
+     var rR = class {
+       constructor(ii, ui) {
+         let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
+         this.coercers = ii, this.stackParser = ui, this.modifiers = Ui
+       }
+       buildFromUnknown(ii) {
+         let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const Ui = ui && ui.mechanism || {
+             handled: !0,
+ ... (8 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L549-L550` → after: `L708-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L708-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L708-L722) · [Before (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L549-L550)

```diff
-         set inertia(VV) {
-           this._baseInertia = VV
+       }
+       modifyFrames(ii) {
+         var ui = this;
+         return MU((function*() {
+           for (const Ui of ii) Ui.stacktrace && Ui.stacktrace.frames && OU(Ui.stacktrace.frames) && (Ui.stacktrace.frames = yield ui.applyModifiers(Ui.stacktrace.frames));
+           return ii
+         }))()
+       }
+       coerceFallback(ii) {
+         var ui;
+         return {
+           type: "Error",
+           value: "Unknown error",
+           stack: null === (ui = ii.syntheticException) || void 0 === ui ? void 0 : ui.stack,
+           synthetic: !0
```

#### 35. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L552-L584` → after: `L724-L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L724-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L724-L749) · [Before (L552-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L552-L584)

```diff
-         set mode(VV) {
-           this._mode = VV;
-           for (const GV of this._rigCameras) GV.mode = VV
-         }
-         get mode() {
-           return this._mode
-         }
-         get hasMoved() {
-           return this._hasMoved
-         }
-         constructor(GV, FV, iV) {
-           let yV = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-           (0, LV.b)(), super(GV, iV, !1), this.inputs = (0, kV.n)(this, CV), this._position = (0, kV.n)(this, UV, KV.q.Zero()), this._upVector = ((0, kV.n)(this, JV), (0, kV.n)(this, EV, KV.q.Up())), this.oblique = ((0, kV.n)(this, uV), null), this._orthoLeft = null, this._orthoR … [truncated]
-         }
-         storeState() {
-           return this._stateStored = !0, this._storedFov = this.fov, this
- ... (17 more removed lines; see GitHub link above)
+       }
+       parseStacktrace(ii, ui) {
+         var Ui;
+         let ei, Ri;
+         if (null != ii.cause && (ei = this.parseStacktrace(ii.cause, ui)), "" != ii.stack && null != ii.stack) try {
+           Ri = this.applyChunkIds(this.stackParser(ii.stack, ii.synthetic ? ui.skipFirstLines : 0), ui.chunkIdMap)
+         } catch (ii) {}
+         return sR(sR({}, ii), {}, {
+           cause: ei,
+           stack: Ri,
+           errors: null === (Ui = ii.errors) || void 0 === Ui ? void 0 : Ui.map((ii => this.parseStacktrace(ii, ui)))
+         })
+       }
+       applyChunkIds(ii, ui) {
+         return ii.map((ii => (ii.filename && ui && (ii.chunk_id = ui[ii.filename]), ii)))
+       }
+ ... (10 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L587-L592` → after: `L793-L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L793-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L793-L918) · [Before (L587-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L587-L592)

```diff
-         applyVerticalCorrection() {
-           const VV = this.absoluteRotation.toEulerAngles();
-           this.projectionPlaneTilt = this._scene.useRightHandedSystem ? -VV.x : VV.x
-         }
-         get globalPosition() {
-           return this._globalPosition
+       }
+       getAggregateErrors(ii) {
+         try {
+           if (KU(ii)) {
+             let Ui = Object.getPrototypeOf(ii);
+             for (let ei = 0; Ui && 100 > ei; ei++) {
+               var ui;
+               const ei = null === (ui = Object.getOwnPropertyDescriptor(Ui, "constructor")) || void 0 === ui ? void 0 : ui.value;
+               if ("function" == typeof ei && "AggregateError" === ei.name) {
+                 const ui = ii.errors;
+                 return OU(ui) ? ui : void 0
+               }
+               Ui = Object.getPrototypeOf(Ui)
+             }
+           }
+         } catch (ii) {}
+ ... (110 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L594-L595` → after: `L920-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L920-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L920-L927) · [Before (L594-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L594-L595)

```diff
-         getActiveMeshes() {
-           return this._activeMeshes
+         const ei = fR.exec(ii);
+         if (ei) {
+           if (ei[2] && 0 === ei[2].indexOf("eval")) {
+             const ii = NR.exec(ei[2]);
+             ii && (ei[2] = ii[1], ei[3] = ii[2], ei[4] = ii[3])
+           }
+           const [ii, Ui] = HR(ei[1] || "?", ei[2]);
+           return VR(ui, Ui, ii, ei[3] ? +ei[3] : void 0, ei[4] ? +ei[4] : void 0)
```

#### 38. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L597-L598` → after: `L929-L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L929-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L929-L941) · [Before (L597-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L597-L598)

```diff
-         isActiveMesh(VV) {
-           return -1 !== this._activeMeshes.indexOf(VV)
+       },
+       KR = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
+       cR = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
+       oR = (ii, ui) => {
+         const Ui = KR.exec(ii);
+         if (Ui) {
+           if (Ui[3] && Ui[3].indexOf(" > eval") > -1) {
+             const ii = cR.exec(Ui[3]);
+             ii && (Ui[1] = Ui[1] || "eval", Ui[3] = ii[1], Ui[4] = ii[2], Ui[5] = "")
+           }
+           let ii = Ui[3],
+             ei = Ui[1] || "?";
+           return [ei, ii] = HR(ei, ii), VR(ui, ii, ei, Ui[4] ? +Ui[4] : void 0, Ui[5] ? +Ui[5] : void 0)
```

#### 39. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L600-L605` → after: `L943-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L943-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L943-L964) · [Before (L600-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L600-L605)

```diff
-         isReady() {
-           let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-           if (VV)
-             for (const GV of this._postProcesses)
-               if (GV && !GV.isReady()) return !1;
-           return super.isReady(VV)
+       },
+       FR = /\(error: (.*)\)/;
+ 
+     function xR(ii, ui) {
+       return ii.filename === ui.filename && ii.function === ui.function && ii.module === ui.module && ii.lineno === ui.lineno && ii.colno === ui.colno
+     }
+ 
+     function aR(ii) {
+       for (let ui = 1; 10 >= ui; ui++) {
+         const Ui = ii.length - 2 * ui;
+         if (0 > Ui) break;
+         let ei = !0;
+         for (let Ri = 0; ui > Ri; Ri++)
+           if (!xR(ii[Ui + Ri], ii[Ui + ui + Ri])) {
+             ei = !1;
+             break
+ ... (6 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L607-L608` → after: `L966-L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L966-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L966-L1005) · [Before (L607-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L607-L608)

```diff
-         _initCache() {
-           super._initCache(), this._cache.position = new KV.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new KV.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = voi … [truncated]
+       }
+     }
+ 
+     function AR(ii, ui) {
+       const Ui = ui.start + ui.length,
+         ei = bR(ii, ui);
+       ei && ii.splice(Ui + ei === ii.length ? Ui : ui.start, ei)
+     }
+ 
+     function MR(ii, ui) {
+       let Ui = ui.start;
+       for (; Ui > 0 && xR(ii[Ui - 1], ii[Ui - 1 + ui.length]);) Ui--;
+       return ui.start - Ui
+     }
+ 
+     function bR(ii, ui) {
+ ... (24 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L610-L611` → after: `L1007-L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1007-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1007-L1015) · [Before (L610-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L610-L611)

```diff
-         _updateCache(VV) {
-           VV || super._updateCache(), this._cache.position.LGV(this.position), this._cache.upVector.LGV(this.upVector)
+         coerce(ii, ui) {
+           const Ui = gU(ii.stack);
+           return {
+             type: this.getType(ii),
+             value: this.getValue(ii),
+             stack: Ui ? ii.stack : void 0,
+             cause: ii.cause ? ui.next(ii.cause) : void 0,
+             synthetic: !1
+           }
```

#### 42. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L613-L614` → after: `L1017-L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1017-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1017-L1018) · [Before (L613-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L613-L614)

```diff
-         _isSynchronized() {
-           return this._isSynchronizedViewMatrix() && this._isSynchronizedProjectionMatrix()
+         getType(ii) {
+           return this.isDOMError(ii) ? "DOMError" : "DOMException"
```

#### 43. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L616-L617` → after: `L1020-L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1020-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1020-L1022) · [Before (L616-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L616-L617)

```diff
-         _isSynchronizedViewMatrix() {
-           return !!super._isSynchronized() && (this._cache.position.equals(this.position) && this._cache.upVector.equals(this.upVector) && this.isSynchronizedWithParent())
+         getValue(ii) {
+           const ui = ii.name || (this.isDOMError(ii) ? "DOMError" : "DOMException");
+           return ii.message ? `${ui}: ${ii.message}` : ui
```

#### 44. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L619-L624` → after: `L1024-L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1024-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1024-L1025) · [Before (L619-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L619-L624)

```diff
-         _isSynchronizedProjectionMatrix() {
-           const GV = this.ignoreCameraMaxZ ? 0 : this.maxZ;
-           let FV = this._cache.mode === this.mode && this._cache.minZ === this.minZ && this._cache.maxZ === GV;
-           if (!FV) return !1;
-           const kV = this.JR();
-           return this.mode === VV.PERSPECTIVE_CAMERA ? FV = this._cache.fov === this.fov && this._cache.fovMode === this.fovMode && this._cache.aspectRatio === kV.getAspectRatio(this) && this._cache.projectionPlaneTilt === this.projectionPlaneTilt : (FV = this._cache.orthoLeft == … [truncated]
+         isDOMException(ii) {
+           return yU(ii, "DOMException")
```

#### 45. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L626-L629` → after: `L1027-L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1027-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1027-L1028) · [Before (L626-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L626-L629)

```diff
-         attachControl(VV, GV) {}
-         detachControl(VV) {}
-         update() {
-           this._hasMoved = !1, this._checkInputs(), this.cameraRigMode !== VV.RIG_MODE_NONE && this._updateRigCameras(), this.getViewMatrix(), this.getProjectionMatrix()
+         isDOMError(ii) {
+           return yU(ii, "DOMError")
```

#### 46. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L631-L632` → after: `L1030-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1030-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1030-L1033) · [Before (L631-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L631-L632)

```diff
-         _checkInputs() {
-           this.onAfterCheckInputsObservable.notifyObservers(this)
+       },
+       pR = class {
+         match(ii) {
+           return KU(ii)
```

#### 47. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L634-L635` → after: `L1035-L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1035-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1035-L1046) · [Before (L634-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L634-L635)

```diff
-         get rigCameras() {
-           return this._rigCameras
+         coerce(ii, ui) {
+           var Ui;
+           const ei = this.getStack(ii),
+             Ri = void 0 === ei ? null === (Ui = ui.syntheticException) || void 0 === Ui ? void 0 : Ui.stack : void 0,
+             Wi = !!Ri;
+           return {
+             type: this.getType(ii),
+             value: this.getMessage(ii, ui),
+             stack: null != ei ? ei : Ri,
+             cause: ii.cause ? ui.next(ii.cause) : void 0,
+             synthetic: Wi
+           }
```

#### 48. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L637-L638` → after: `L1048-L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1048-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1048-L1049) · [Before (L637-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L637-L638)

```diff
-         get rigPostProcess() {
-           return this._rigPostProcess
+         getType(ii) {
+           return ii.name || ii.constructor.name
```

#### 49. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L640-L643` → after: `L1051-L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1051-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1051-L1053) · [Before (L640-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L640-L643)

```diff
-         _getFirstPostProcess() {
-           for (let VV = 0; VV < this._postProcesses.length; VV++)
-             if (null !== this._postProcesses[VV]) return this._postProcesses[VV];
-           return null
+         getMessage(ii, ui) {
+           const Ui = ii.message;
+           return String(Ui.error && "string" == typeof Ui.error.message ? Ui.error.message : Ui)
```

#### 50. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L645-L653` → after: `L1055-L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1055-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1055-L1062) · [Before (L645-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L645-L653)

```diff
-         _cascadePostProcessesToRigCams() {
-           const VV = this._getFirstPostProcess();
-           VV && VV.markTextureDirty();
-           for (let GV = 0, FV = this._rigCameras.length; GV < FV; GV++) {
-             const VV = this._rigCameras[GV],
-               FV = VV._rigPostProcess;
-             if (FV) {
-               "pass" === FV.getEffectName() && (VV.isIntermediate = 0 === this._postProcesses.length), VV._postProcesses = this._postProcesses.slice(0).concat(FV), FV.markTextureDirty()
-             } else VV._postProcesses = this._postProcesses.slice(0)
+         getStack(ii) {
+           try {
+             const ui = ii.stacktrace;
+             if ("string" == typeof ui && ui.length > 0) return ui;
+             const Ui = ii.stack;
+             return "string" == typeof Ui && Ui.length > 0 ? Ui : void 0
+           } catch (ii) {
+             return
```

#### 51. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L656-L658` → after: `L1065-L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1065-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1065-L1068) · [Before (L656-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L656-L658)

```diff
-         attachPostProcess(VV) {
-           let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-           return !VV.isReusable() && this._postProcesses.indexOf(VV) > -1 ? (IV.e.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == GV || GV < 0 ? this._postProcesses.push(VV) : null === this._postProcesses[GV] ? this._postProcesses[GV] = VV : … [truncated]
+       },
+       LR = class {
+         match(ii) {
+           return !!yU(ii, "ErrorEvent") && (null != ii.error || this._hasUsableMessage(ii))
```

#### 52. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L660-L661` → after: `L1070-L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1070-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1070-L1077) · [Before (L660-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L660-L661)

```diff
-         detachPostProcess(VV) {
-           const GV = this._postProcesses.indexOf(VV); - 1 !== GV && (this._postProcesses[GV] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.pFV(), this._cascadePostProcessesToRigCams()
+         coerce(ii, ui) {
+           var Ui;
+           if (null != ii.error) return ui.apply(ii.error);
+           const ei = ui.apply(ii.message);
+           return sR(sR({}, ei), {}, {
+             stack: null !== (Ui = this._buildLocationStack(ii)) && void 0 !== Ui ? Ui : ei.stack,
+             synthetic: !0
+           })
```

#### 53. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L663-L664` → after: `L1079-L1080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1079-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1079-L1080) · [Before (L663-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L663-L664)

```diff
-         getWorldMatrix() {
-           return this._isSynchronizedViewMatrix() || this.getViewMatrix(), this._worldMatrix
+         _hasUsableMessage(ii) {
+           return gU(ii.message) && ii.message.length > 0
```

#### 54. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L666-L667` → after: `L1082-L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1082-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1082-L1087) · [Before (L666-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L666-L667)

```diff
-         _getViewMatrix() {
-           return KV.b.Identity()
+         _buildLocationStack(ii) {
+           var ui, Ui;
+           const ei = ii,
+             Ri = null !== (ui = ei.lineno) && void 0 !== ui ? ui : 0,
+             Wi = null !== (Ui = ei.colno) && void 0 !== Ui ? Ui : 0;
+           if (gU(ei.filename) && 0 !== ei.filename.length && 0 !== Ri) return `Error\n    at ${ei.filename}:${Ri}:${Wi}`
```

#### 55. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L669-L670` → after: `L1089-L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1089-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1089-L1102) · [Before (L669-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L669-L670)

```diff
-         getViewMatrix(VV) {
-           return !VV && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.IFV().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams  … [truncated]
+       };
+     const CR = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
+     var iW = class {
+       match(ii) {
+         return "string" == typeof ii
+       }
+       coerce(ii, ui) {
+         var Ui;
+         const [ei, Ri] = this.getInfos(ii);
+         return {
+           type: null != ei ? ei : "Error",
+           value: null != Ri ? Ri : ii,
+           stack: null === (Ui = ui.syntheticException) || void 0 === Ui ? void 0 : Ui.stack,
+           synthetic: !0
```

#### 56. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L672-L673` → after: `L1104-L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1104-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1104-L1161) · [Before (L672-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L672-L673)

```diff
-         freezeProjectionMatrix(VV) {
-           this._doNotComputeProjectionMatrix = !0, void 0 !== VV && (this._projectionMatrix = VV)
+       }
+       getInfos(ii) {
+         let ui = "Error",
+           Ui = ii;
+         const ei = ii.match(CR);
+         return ei && (ui = ei[1], Ui = ei[2]), [ui, Ui]
+       }
+     };
+     const uW = ["fatal", "error", "warning", "log", "info", "debug"];
+ 
+     function UW(ii) {
+       let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
+       const Ui = Object.keys(ii);
+       if (Ui.sort(), !Ui.length) return "[object has no keys]";
+       for (let ei = Ui.length; ei > 0; ei--) {
+         const ii = Ui.slice(0, ei).join(", ");
+ ... (42 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L675-L676` → after: `L1163-L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1163-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1163-L1168) · [Before (L675-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L675-L676)

```diff
-         unfreezeProjectionMatrix() {
-           this._doNotComputeProjectionMatrix = !1
+         getErrorPropertyFromObject(ii) {
+           for (const ui in ii)
+             if ({}.hasOwnProperty.call(ii, ui)) {
+               const Ui = ii[ui];
+               if (KU(Ui)) return Ui
+             }
```

#### 58. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L678-L691` → after: `L1170-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1170-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1170-L1175) · [Before (L678-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L678-L691)

```diff
-         getProjectionMatrix(GV) {
-           if (this._doNotComputeProjectionMatrix || !GV && this._isSynchronizedProjectionMatrix()) return this._projectionMatrix;
-           const FV = this.ignoreCameraMaxZ ? 0 : this.maxZ;
-           this._cache.mode = this.mode, this._cache.minZ = this.minZ, this._cache.maxZ = FV, this._refreshFrustumPlanes = !0;
-           const kV = this.JR(),
-             iV = this.IFV(),
-             lV = kV.UFV;
-           if (this.mode === VV.PERSPECTIVE_CAMERA) {
-             let GV;
-             this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = kV.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), GV = iV.useRightHandedSystem ? KV.b.PerspectiveFovRHToRef … [truncated]
-           } else {
-             const VV = kV.getRenderWidth() / 2,
-               GV = kV.getRenderHeight() / 2;
-             iV.useRightHandedSystem ? this.oblique ? KV.b.ObliqueOffCenterRHToRef(this.orthoLeft ?? -VV, this.orthoRight ?? VV, this.orthoBottom ?? -GV, this.orthoTop ?? GV, lV ? FV : this.minZ, lV ? this.minZ : FV, this.oblique.length, this.oblique.angle, this._computeObliqueDis … [truncated]
+         getObjectClassName(ii) {
+           try {
+             const ui = Object.getPrototypeOf(ii);
+             return ui ? ui.constructor.name : void 0
+           } catch (ii) {
+             return
```

#### 59. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L695-L696` → after: `L1178-L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1178-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1178-L1181) · [Before (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L695-L696)

```diff
-         getTransformationMatrix() {
-           return this._computedViewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._transformMatrix
+       },
+       RW = class {
+         match(ii) {
+           return cU(ii)
```

#### 60. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L698-L699` → after: `L1183-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1183-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1183-L1191) · [Before (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L698-L699)

```diff
-         _computeObliqueDistance(VV) {
-           return (this.radius || (this.target ? KV.q.Distance(this.position, this.target) : this.position.length())) + VV
+         coerce(ii, ui) {
+           var Ui;
+           const ei = ii.constructor.name;
+           return {
+             type: ei,
+             value: `${ei} captured as exception with keys: ${UW(ii)}`,
+             stack: null === (Ui = ui.syntheticException) || void 0 === Ui ? void 0 : Ui.stack,
+             synthetic: !0
+           }
```

#### 61. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L701-L702` → after: `L1193-L1196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1193-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1193-L1196) · [Before (L701-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L701-L702)

```diff
-         _updateFrustumPlanes() {
-           this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? MV.b.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = MV.b.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
+       },
+       WW = class {
+         match(ii) {
+           return NU(ii)
```

#### 62. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L704-L709` → after: `L1198-L1204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1198-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1198-L1204) · [Before (L704-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L704-L709)

```diff
-         isInFrustum(VV) {
-           let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           if (this._updateFrustumPlanes(), GV && this.rigCameras.length > 0) {
-             let GV = !1;
-             for (const FV of this.rigCameras) FV._updateFrustumPlanes(), GV = GV || VV.isInFrustum(FV._frustumPlanes);
-             return GV
+         coerce(ii, ui) {
+           var Ui;
+           return {
+             type: "Error",
+             value: `Primitive value captured as exception: ${String(ii)}`,
+             stack: null === (Ui = ui.syntheticException) || void 0 === Ui ? void 0 : Ui.stack,
+             synthetic: !0
```

#### 63. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L713-L714` → after: `L1207-L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1207-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1207-L1210) · [Before (L713-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L713-L714)

```diff
-         isCompletelyInFrustum(VV) {
-           return this._updateFrustumPlanes(), VV.isCompletelyInFrustum(this._frustumPlanes)
+       },
+       mW = class {
+         match(ii) {
+           return yU(ii, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(ii)
```

#### 64. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L716-L717` → after: `L1212-L1219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1212-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1212-L1219) · [Before (L716-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L716-L717)

```diff
-         getForwardRay() {
-           throw (0, dV.l)("Ray")
+         isCustomEventWrappingRejection(ii) {
+           if (!cU(ii)) return !1;
+           try {
+             const ui = ii.detail;
+             return null != ui && "object" == typeof ui && "reason" in ui
+           } catch (ii) {
+             return !1
+           }
```

#### 65. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L719-L720` → after: `L1221-L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1221-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1221-L1236) · [Before (L719-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L719-L720)

```diff
-         getForwardRayToRef(VV) {
-           throw (0, dV.l)("Ray")
+         coerce(ii, ui) {
+           var Ui;
+           const ei = this.getUnhandledRejectionReason(ii);
+           return NU(ei) ? {
+             type: "UnhandledRejection",
+             value: `Non-Error promise rejection captured with value: ${String(ei)}`,
+             stack: null === (Ui = ui.syntheticException) || void 0 === Ui ? void 0 : Ui.stack,
+             synthetic: !0
+           } : ui.apply(ei)
+         }
+         getUnhandledRejectionReason(ii) {
+           try {
+             if ("reason" in ii) return ii.reason;
+             if ("detail" in ii && null != ii.detail && "object" == typeof ii.detail && "reason" in ii.detail) return ii.detail.reason
+           } catch (ii) {}
+           return ii
```

#### 66. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L722-L730` → after: `L1238-L1267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1238-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1238-L1267) · [Before (L722-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L722-L730)

```diff
-         dispose(GV) {
-           let FV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.IFV().stopAnimation(this), this.IFV().removeCame … [truncated]
-             const VV = this._rigCameras.pop();
-             VV && VV.dispose()
-           }
-           if (this._parentContainer) {
-             const VV = this._parentContainer.cameras.indexOf(this);
-             VV > -1 && this._parentContainer.cameras.splice(VV, 1), this._parentContainer = null
+       };
+     const lW = "$message",
+       GW = "$timestamp",
+       IW = new Set([lW, GW]),
+       vW = {
+         enabled: !0,
+         max_bytes: 32768
+       };
+ 
+     function SW(ii) {
+       var ui;
+       return ii ? {
+         enabled: null !== (ui = ii.enabled) && void 0 !== ui ? ui : vW.enabled,
+         max_bytes: DW(ii.max_bytes, vW.max_bytes)
+       } : sR({}, vW)
+     }
+ ... (14 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L732-L738` → after: `L1269-L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1269-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1269-L1279) · [Before (L732-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L732-L738)

```diff
-           if (this._rigPostProcess) this._rigPostProcess.dispose(this), this._rigPostProcess = null, this._postProcesses.length = 0;
-           else if (this.cameraRigMode !== VV.RIG_MODE_NONE) this._rigPostProcess = null, this._postProcesses.length = 0;
-           else {
-             let VV = this._postProcesses.length;
-             for (; --VV >= 0;) {
-               const GV = this._postProcesses[VV];
-               GV && GV.dispose(this)
+           try {
+             const ii = JSON.parse(ui);
+             if (!TU(ii)) return;
+             const Ui = ii,
+               ei = Ui[lW],
+               Ri = Ui[GW];
+             if (!gU(ei) || 0 === ei.trim().length) return;
+             if (!gU(Ri) && !nU(Ri)) return;
+             return {
+               step: Ui,
+               json: ui
```

#### 68. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L741-L761` → after: `L1284-L1310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1284-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1284-L1310) · [Before (L741-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L741-L761)

```diff
-           let kV = this.customRenderTargets.length;
-           for (; --kV >= 0;) this.customRenderTargets[kV].dispose();
-           this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.IFV().JR().releaseRenderPassId(this.renderPassId), super.dispose(GV, FV)
-         }
-         get isLeftCamera() {
-           return this._isLeftCamera
-         }
-         get isRightCamera() {
-           return this._isRightCamera
-         }
-         get leftCamera() {
-           return this._rigCameras.length < 1 ? null : this._rigCameras[0]
-         }
-         get rightCamera() {
-           return this._rigCameras.length < 2 ? null : this._rigCameras[1]
-         }
- ... (5 more removed lines; see GitHub link above)
+         }(ii);
+         if (!ui) return;
+         const Ui = function(ii) {
+           if ("u" > typeof TextEncoder) return (new TextEncoder).encode(ii).length;
+           const ui = encodeURIComponent(ii);
+           let Ui = 0;
+           for (let ei = 0; ui.length > ei; ei++) "%" === ui[ei] ? (Ui += 1, ei += 2) : Ui += 1;
+           return Ui
+         }(ui.json);
+         Ui > this._config.max_bytes || (this._entries.push({
+           step: ui.step,
+           bytes: Ui
+         }), this._totalBytes += Ui, this._trimToMaxBytes())
+       }
+       getAttachable() {
+         return this._entries.map((ii => ii.step))
+ ... (11 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L763-L773` → after: `L1312-L1357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1312-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1312-L1357) · [Before (L763-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L763-L773)

```diff
-         setCameraRigMode(GV, FV) {
-           if (this.cameraRigMode !== GV) {
-             for (; this._rigCameras.length > 0;) {
-               const VV = this._rigCameras.pop();
-               VV && VV.dispose()
-             }
-             if (this.cameraRigMode = GV, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = FV.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== VV.RI … [truncated]
-               const VV = this.createRigCamera(this.name + "_L", 0);
-               VV && (VV._isLeftCamera = !0);
-               const GV = this.createRigCamera(this.name + "_R", 1);
-               GV && (GV._isRightCamera = !0), VV && GV && (this._rigCameras.push(VV), this._rigCameras.push(GV))
+       }
+     };
+ 
+     function DW(ii, ui) {
+       if (!nU(ii) || 1 / 0 === ii || -1 / 0 === ii) return ui;
+       const Ui = Math.floor(ii);
+       return 0 > Ui ? ui : Ui
+     }
+     const ZW = ii => {
+       if ("string" != typeof ii) return ii;
+       try {
+         return JSON.parse(ii)
+       } catch (Ri) {
+         return ii
+       }
+     };
+ ... (30 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L775-L804` → after: `L1359-L1393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1359-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1359-L1393) · [Before (L775-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L775-L804)

```diff
-             this._setRigMode(FV), this._cascadePostProcessesToRigCams(), this.update()
-           }
-         }
-         _setRigMode(VV) {}
-         _getVRProjectionMatrix() {
-           return KV.b.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.JR().isNDCHalfZRange), this._cameraRigParams.vrW … [truncated]
-         }
-         setCameraRigParameter(VV, GV) {
-           this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[VV] = GV, "interaxialDistance" === VV && (this._cameraRigParams.stereoHalfAngle = GV / .0637 * (Math.PI / 180))
-         }
-         createRigCamera(VV, GV) {
-           return null
-         }
-         _updateRigCameras() {
-           for (let VV = 0; VV < this._rigCameras.length; VV++) this._rigCameras[VV].minZ = this.minZ, this._rigCameras[VV].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[VV].fov = this.fov, this._rigCameras[VV].upVector.LGV(this.upVector);
-           this.cameraRigMode === VV.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
- ... (14 more removed lines; see GitHub link above)
+             return tW
+           })();
+           let Ui = 4294967295;
+           for (let ei = 0; ii.length > ei; ei++) Ui = ui[255 & (Ui ^ ii[ei])] ^ Ui >>> 8;
+           return (4294967295 ^ Ui) >>> 0
+         })(ui) && TW("invalid-crc");
+         const Ri = ui.length >>> 0;
+         ei.getUint32(4, !0) !== Ri && TW("invalid-size")
+       })), function(ii, ui) {
+         return hW.apply(this, arguments)
+       });
+     var hW;
+ 
+     function gW() {
+       return gW = MU((function*(ii) {
+         let ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+ ... (19 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L806-L1088` → after: `L1395-L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1395-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1395-L1412) · [Before (L806-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L806-L1088)

```diff
-         get absoluteRotation() {
-           return this.getWorldMatrix().decompose(void 0, this._absoluteRotation), this._absoluteRotation
-         }
-         getDirectionToRef(VV, GV) {
-           KV.q.TransformNormalToRef(VV, this.getWorldMatrix(), GV)
-         }
-         static GetConstructorFromName(GV, FV, kV) {
-           let iV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-             lV = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
-           const fV = yV.d.Construct(GV, FV, kV, {
-             interaxial_distance: iV,
-             isStereoscopicSideBySide: lV
-           });
-           return fV || (() => VV._CreateDefaultParsedCamera(FV, kV))
-         }
-         computeWorldMatrix() {
- ... (267 more removed lines; see GitHub link above)
+         var ei
+       })), gW.apply(this, arguments)
+     }
+ 
+     function rW(ii, ui) {
+       if (null == ii) return {};
+       var Ui, ei, Ri = function(ii, ui) {
+         if (null == ii) return {};
+         var Ui = {};
+         for (var ei in ii)
+           if ({}.hasOwnProperty.call(ii, ei)) {
+             if (ui.includes(ei)) continue;
+             Ui[ei] = ii[ei]
+           } return Ui
+       }(ii, ui);
+       if (Object.getOwnPropertySymbols) {
+ ... (2 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1090-L1094` → after: `L1414-L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1414-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1414-L1470) · [Before (L1090-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L1090-L1094)

```diff
-       getFrameIndependentDecay(VV) {
-         const GV = this._scene.JR().getDeltaTime(),
-           FV = this._getEffectiveDeltaMs(GV),
-           kV = 1e3 / this.referenceFrameRate;
-         return Math.pow(VV, FV / kV)
+       return Ri
+     }
+     const kW = "[redacted]",
+       jW = /^[A-Za-z0-9+/\n\r]+=*$/,
+       nW = /^[A-Za-z0-9_-]+={0,2}$/,
+       VW = /[-_]/,
+       HW = /^data:[^,\s]*;base64,/i,
+       EW = /^[A-Za-z0-9+/_-]+={0,2}$/,
+       fW = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
+       NW = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
+       yW = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
+       KW = /[\s<>"]/,
+       cW = new RegExp(yW.source, "i"),
+       oW = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
+       FW = new RegExp(`^${oW.source}`, "i"),
+       xW = new RegExp(oW.source, "gi"),
+ ... (41 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1096-L1099` → after: `L1472-L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1472-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1472-L1475) · [Before (L1096-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L1096-L1099)

```diff
-       getFrameIndependentInputScale(VV) {
-         const GV = 1 - VV;
-         if (GV <= 0) return 1;
-         return (1 - this.getFrameIndependentDecay(VV)) / GV
+       return {
+         changed: ei,
+         lastFieldSensitive: Ri,
+         serialized: Ui.toString()
```

#### 74. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1101-L1102` → after: `L1477-L1487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1477-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1477-L1487) · [Before (L1101-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L1101-L1102)

```diff
-       _getEffectiveDeltaMs(VV) {
-         return VV > 0 ? VV : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
+     }
+ 
+     function Wm(ii, ui) {
+       if (!ii.includes("=")) return {
+         value: mm(ii, ui),
+         lastFieldSensitive: !1
+       };
+       const Ui = Rm(ii, ui);
+       return {
+         value: Ui.changed ? Ui.serialized : ii,
+         lastFieldSensitive: Ui.lastFieldSensitive
```

#### 75. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1104-L1114` → after: `L1489-L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1489-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1489-L1523) · [Before (L1104-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L1104-L1114)

```diff
-       _calculateCurrentVelocity(VV, GV, FV) {
-         let kV = VV;
-         const iV = this._scene.JR().getDeltaTime(),
-           lV = this._getEffectiveDeltaMs(iV);
-         if (0 === lV) return kV;
-         const fV = this.getFrameIndependentDecay(FV);
-         if (kV *= fV, 0 !== GV || this.activeInput) {
-           const VV = 1 - FV;
-           kV += GV / lV * (VV > 0 ? (1 - fV) / VV : 1)
-         } else Math.abs(kV) < 1e-6 && (kV = 0);
-         return kV
+     }
+ 
+     function mm(ii, ui) {
+       return ui ? Im(ii, {
+         allowNestedUrls: !1,
+         stripPunctuation: !0
+       }) : cW.test(ii) ? kW : ii
+     }
+ 
+     function lm(ii, ui, Ui) {
+       return "#" === ii ? !ui.fragment && (ui.fragment = !0) : "?" === ii && (ui.fragment ? "=" !== Ui && !ui.fragmentQuery && (ui.fragmentQuery = !0) : !ui.query && (ui.query = !0))
+     }
+ 
+     function Gm(ii, ui) {
+       var Ui;
+       if (ii.length > 8192 && FW.test(ii)) return kW;
+ ... (19 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1117-L1119` → after: `L1554-L1598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1554-L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1554-L1598) · [Before (L1117-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L1117-L1119)

```diff
-     class dV {
-       constructor(VV, GV) {
-         this.inputMap = [], this.handlers = VV, this._createDefaultEntries = GV, this.resetInputMap()
+ 
+     function Im(ii, ui) {
+       return ii.replace(yW, (Ui => function(ii, ui) {
+         const Ui = function(ii) {
+           if (!ii.includes("://")) return [];
+           const ui = [...ii.matchAll(xW)].map((ii => ii.index)),
+             Ui = [],
+             ei = {
+               query: !1,
+               fragment: !1,
+               fragmentQuery: !1
+             };
+           let Ri = 0,
+             Wi = !1,
+             mi = "";
+           for (let li = 0; ii.length > li && ui.length > Ri; li++) {
+ ... (29 more added lines; see GitHub link above)
```

#### 77. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1121-L1124` → after: `L1600-L1617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1600-L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1600-L1617) · [Before (L1121-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L1121-L1124)

```diff
-       resolveInteraction(VV, GV) {
-         for (const FV of this.inputMap)
-           if (FV.source === VV && this._entryMatches(FV, GV)) return FV;
-         return null
+       return ui % 10 == 0
+     }
+ 
+     function Dm(ii) {
+       const ui = [];
+       for (let Wi = LW.exec(ii); null !== Wi; Wi = LW.exec(ii)) ui.push({
+         digits: Wi[0],
+         start: Wi.index,
+         end: Wi.index + Wi[0].length
+       });
+       let Ui = "",
+         ei = 0,
+         Ri = 0;
+       for (; ui.length > Ri;) {
+         let Wi = "",
+           mi = -1;
+ ... (2 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1126-L1127` → after: `L1619-L1630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1619-L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1619-L1630) · [Before (L1126-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L1126-L1127)

```diff
-       resetInputMap() {
-         this.inputMap = this._createDefaultEntries?.() ?? []
+       return Ui + ii.slice(ei)
+     }
+     const Zm = {}.propertyIsEnumerable;
+ 
+     function Xm(ii, ui) {
+       try {
+         return Ym(ii, ui, {
+           ancestors: new WeakSet,
+           remainingNodes: 1e4
+         }, 0)
+       } catch (ii) {
+         return []
```

#### 79. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1129-L1133` → after: `L1632-L1647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1632-L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1632-L1647) · [Before (L1129-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L1129-L1133)

```diff
-       getEntry(VV, GV, FV) {
-         const kV = this.inputMap;
-         for (let iV = 0; iV < kV.length; iV++) {
-           const lV = kV[iV];
-           if (lV.source === VV && lV.interaction === GV && this._entryConditionsMatch(lV, FV)) return lV
+     }
+ 
+     function Qm(ii, ui, Ui, ei) {
+       if (0 >= Ui.remainingNodes) return {
+         stringValue: eR
+       };
+       if (Ui.remainingNodes--, HU(ii)) return {
+         boolValue: ii
+       };
+       if ("bigint" == typeof ii) return function(ii, ui) {
+         const Ui = ii.toString(),
+           ei = BigInt("9223372036854775808");
+         return ii >= ei || -ei > ii ? (null == ui || ui.debug(`Attribute ${Ui} is outside the int64 range; encoding it as a string`), {
+           stringValue: Ui
+         }) : {
+           intValue: Ui
```

#### 80. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1135-L1141` → after: `L1649-L1666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1649-L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1649-L1666) · [Before (L1135-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L1135-L1141)

```diff
-       }
-       getEntries(VV, GV, FV) {
-         const kV = [],
-           iV = this.inputMap;
-         for (let lV = 0; lV < iV.length; lV++) {
-           const fV = iV[lV];
-           fV.source === VV && fV.interaction === GV && this._entryConditionsMatch(fV, FV) && kV.push(fV)
+       }(ii, ui);
+       if ("number" == typeof ii) {
+         if (!Number.isFinite(ii)) return {
+           stringValue: String(ii)
+         };
+         if (Number.isInteger(ii)) {
+           if (Number.isSafeInteger(ii)) return {
+             intValue: String(ii)
+           };
+           if (typeof BigInt > "u") return {
+             stringValue: String(ii)
+           };
+           const Ui = BigInt(ii).toString();
+           return ii >= 0x8000000000000000 || -0x8000000000000000 > ii ? (null == ui || ui.debug(`Attribute ${Ui} is outside the int64 range; encoding it as a string`), {
+             stringValue: Ui
+           }) : {
+ ... (2 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1143-L1172` → after: `L1668-L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1668-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1668-L1669) · [Before (L1143-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L1143-L1172)

```diff
-         return kV
-       }
-       addEntry(VV) {
-         const GV = this._entrySpecificity(VV);
-         let FV = this.inputMap.length;
-         for (let kV = 0; kV < this.inputMap.length; kV++)
-           if (this._entrySpecificity(this.inputMap[kV]) < GV) {
-             FV = kV;
-             break
-           } this.inputMap.splice(FV, 0, VV)
-       }
-       setInteraction(VV, GV, FV) {
-         const kV = this.resolveInteraction(VV, GV);
-         return kV && this._entryCoversAllConditionsOf(kV, GV) ? (kV.interaction = FV, !0) : (this.addEntry({
-           source: VV,
-           ...GV ?? {},
- ... (14 more removed lines; see GitHub link above)
+         return {
+           doubleValue: ii
```

#### 82. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1176-L1181` → after: `L1672-L1693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1672-L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1672-L1693) · [Before (L1176-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L1176-L1181)

```diff
-       setInteractions(VV, GV, FV) {
-         let kV = 0;
-         const iV = this.inputMap;
-         for (let lV = 0; lV < iV.length; lV++) {
-           const fV = iV[lV];
-           fV.source === VV && this._entryMatches(fV, GV) && (fV.interaction = FV, kV++)
+       if ("string" == typeof ii) return {
+         stringValue: WR(ii)
+       };
+       if ("function" == typeof ii) return {
+         stringValue: "[Function]"
+       };
+       if ("symbol" == typeof ii) return {
+         stringValue: String(ii)
+       };
+       if ("object" == typeof ii && null !== ii) {
+         if (Ui.ancestors.has(ii)) return {
+           stringValue: "[Circular]"
+         };
+         if (ei >= 20) return {
+           stringValue: eR
+         };
+ ... (6 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1183-L1209` → after: `L1695-L1703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1695-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1695-L1703) · [Before (L1183-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L1183-L1209)

```diff
-         return kV
-       }
-       _entryMatches(VV, GV) {
-         switch (VV.source) {
-           case "pointer":
-             return (void 0 === VV.button || VV.button === GV?.button) && this._matchModifiers(VV.modifiers, GV?.modifiers);
-           case "wheel":
-             return this._matchModifiers(VV.modifiers, GV?.modifiers);
-           case "touch":
-             return void 0 === VV.touchCount || VV.touchCount === GV?.touchCount;
-           case "keyboard":
-             return (void 0 === VV.key || (Array.isArray(VV.key) ? -1 !== VV.key.indexOf(GV?.key ?? -1) : VV.key === GV?.key)) && this._matchModifiers(VV.modifiers, GV?.modifiers)
-         }
-       }
-       _entryConditionsMatch(VV, GV) {
-         if (!GV) return !0;
- ... (11 more removed lines; see GitHub link above)
+         Ui.ancestors.add(ii);
+         try {
+           try {
+             const Ri = ii.toJSON;
+             if ("function" == typeof Ri) return Qm(Ri.call(ii), ui, Ui, ei + 1)
+           } catch (ii) {}
+           return OU(ii) ? {
+             arrayValue: {
+               values: zm(ii, ui, Ui, ei + 1)
```

#### 84. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1211` → after: `L1705-L1711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1705-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1705-L1711) · [Before (L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L1211)

```diff
-             return !("modifiers" in GV) || this._entryModifiersMatch(VV.modifiers, GV.modifiers)
+           } : {
+             kvlistValue: {
+               values: Ym(ii, ui, Ui, ei + 1)
+             }
+           }
+         } finally {
+           Ui.ancestors.delete(ii)
```

#### 85. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1214-L1223` → after: `L1714-L1715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1714-L1715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1714-L1715) · [Before (L1214-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L1214-L1223)

```diff
-       _entrySpecificity(VV) {
-         let GV = 0;
-         return "button" in VV && void 0 !== VV.button && GV++, "key" in VV && void 0 !== VV.key && GV++, "touchCount" in VV && void 0 !== VV.touchCount && GV++, "modifiers" in VV && VV.modifiers && GV++, GV
-       }
-       _matchModifiers(VV, GV) {
-         return !VV || (void 0 === VV.ctrl || VV.ctrl === (GV?.ctrl ?? !1)) && ((void 0 === VV.shift || VV.shift === (GV?.shift ?? !1)) && (void 0 === VV.alt || VV.alt === (GV?.alt ?? !1)))
-       }
-       _entryModifiersMatch(VV, GV) {
-         if (!GV) return !VV;
-         return void 0 !== GV.ctrl || void 0 !== GV.shift || void 0 !== GV.alt ? (void 0 === GV.ctrl || VV?.ctrl === GV.ctrl) && ((void 0 === GV.shift || VV?.shift === GV.shift) && (void 0 === GV.alt || VV?.alt === GV.alt)) : !VV || void 0 === VV.ctrl && void 0 === VV.shift && voi … [truncated]
+       return {
+         stringValue: WR(String(ii))
```

#### 86. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1226-L1253` → after: `L1718-L1730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1718-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1718-L1730) · [Before (L1226-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L1226-L1253)

```diff
-     class XV extends IV {
-       constructor(VV, GV, FV) {
-         super(VV, GV, FV), this.input = new dV({
-           translate: (VV, GV, FV) => {
-             this.panAccumulatedPixels.x += VV, this.panAccumulatedPixels.y += GV, this.panAccumulatedPixels.z += FV
-           },
-           rotate: (VV, GV) => {
-             this.rotationAccumulatedPixels.x += VV, this.rotationAccumulatedPixels.y += GV
-           }
-         }, (() => this._createDefaultInputMap()))
-       }
-       _createDefaultInputMap() {
-         return [{
-           source: "pointer",
-           interaction: "rotate"
-         }, {
- ... (12 more removed lines; see GitHub link above)
+ 
+     function zm(ii, ui, Ui, ei) {
+       const Ri = [],
+         Wi = Math.min(ii.length, 1e3);
+       let mi = 0;
+       for (; Wi > mi && Ui.remainingNodes > 0; mi++) try {
+         const Wi = mi in ii ? ii[mi] : void 0;
+         if (jU(Wi)) continue;
+         Ri.push(Qm(Wi, ui, Ui, ei))
+       } catch (ii) {
+         Ri.push({
+           stringValue: RR
+         })
```

#### 87. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1256-L1353` → after: `L1736-L1743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1736-L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1736-L1743) · [Before (L1256-L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L1256-L1353)

```diff
-     const MV = lV.b.Zero(),
-       LV = lV.d.Identity();
-     let jV = (() => {
-       var VV;
-       let GV, FV, IV, dV, jV = fV.e,
-         RV = [],
-         eV = [],
-         gV = [],
-         YV = [],
-         wV = [],
-         oV = [],
-         OV = [],
-         tV = [];
-       return VV = class extends jV {
-         get inertia() {
-           return this._targetInertia
- ... (82 more removed lines; see GitHub link above)
+ 
+     function Ym(ii, ui, Ui, ei) {
+       const Ri = [];
+       for (const Wi in ii)
+         if (Zm.call(ii, Wi)) {
+           if (!Wi) {
+             null == ui || ui.debug("Dropping an attribute with an empty key");
+             continue
```

#### 88. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1355-L1369` → after: `L1745-L1747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1745-L1747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1745-L1747) · [Before (L1355-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L1355-L1369)

```diff
-           this.cameraDirection.uFV(0), this.cameraRotation.set(0, 0), super._checkInputs()
-         }
-         _updateCameraRotationMatrix() {
-           this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : lV.b.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
-         }
-         _rotateUpVectorWithCameraRotationMatrix() {
-           return lV.q.TransformNormalToRef(lV.q.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
-         }
-         _getViewMatrix() {
-           return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuater … [truncated]
-         }
-         _computeViewMatrix(VV, GV, FV) {
-           if (this.IFV().useRightHandedSystem ? lV.b.LookAtRHToRef(VV, GV, FV, this._viewMatrix) : lV.b.LookAtLHToRef(VV, GV, FV, this._viewMatrix), this.parent) {
-             const VV = this.parent.getWorldMatrix();
-             this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(VV, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
+           if (Ri.length >= 1e3 || 0 >= Ui.remainingNodes) {
+             null == ui || ui.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
+             break
```

#### 89. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1371-L1375` → after: `L1749-L1762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1749-L1762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1749-L1762) · [Before (L1371-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L1371-L1375)

```diff
-         }
-         createRigCamera(GV, FV) {
-           if (this.cameraRigMode !== fV.e.RIG_MODE_NONE) {
-             const FV = new VV(GV, this.position.clone(), this.IFV());
-             return FV.isRigCamera = !0, FV.rigParent = this, this.cameraRigMode === fV.e.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new lV.d), FV._cameraRigParams = {}, FV.rotationQuaternion = new lV.d), FV.mode = this.mode, FV.orthoLeft = this.orthoLef … [truncated]
+           try {
+             const mi = ii[Wi];
+             if (kU(mi) || hU(mi)) continue;
+             Ri.push({
+               key: WR(Wi),
+               value: Qm(mi, ui, Ui, ei)
+             })
+           } catch (ii) {
+             Ri.push({
+               key: WR(Wi),
+               value: {
+                 stringValue: RR
+               }
+             })
```

#### 90. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1377-L1488` → after: `L1764-L1824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1764-L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1764-L1824) · [Before (L1377-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L1377-L1488)

```diff
-           return null
-         }
-         _updateRigCameras() {
-           const VV = this._rigCameras[0],
-             GV = this._rigCameras[1];
-           switch (this.computeWorldMatrix(), this.cameraRigMode) {
-             case fV.e.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
-             case fV.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
-             case fV.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
-             case fV.e.RIG_MODE_STEREOSCOPIC_OVERUNDER:
-             case fV.e.RIG_MODE_STEREOSCOPIC_INTERLACED: {
-               const FV = this.cameraRigMode === fV.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
-                 kV = this.cameraRigMode === fV.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
-               this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * FV, VV), this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * kV, GV);
-               break
-             }
- ... (96 more removed lines; see GitHub link above)
+         } return Ri
+     }
+ 
+     function dm(ii, ui, Ui) {
+       return sR(sR(sR(sR({}, mR({}, ii.resourceAttributes)), {}, {
+         "service.name": ii.serviceName || "unknown_service"
+       }, ii.environment && {
+         "deployment.environment": ii.environment
+       }), ii.serviceVersion && {
+         "service.version": ii.serviceVersion
+       }), {}, {
+         "telemetry.sdk.name": ui,
+         "telemetry.sdk.version": Ui
+       })
+     }
+     const sm = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];
+ ... (45 more added lines; see GitHub link above)
```

#### 91. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1491-L1495` → after: `L1835-L1903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1835-L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1835-L1903) · [Before (L1491-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L1491-L1495)

```diff
-       _addCheckInputs(VV) {
-         const GV = this.checkInputs;
-         return () => {
-           GV(), VV()
-         }
+     }
+ 
+     function gm(ii, ui, Ui, ei) {
+       const Ri = ii.level || "info",
+         {
+           text: Wi,
+           number: mi
+         } = Tm[Ri] || qm,
+         li = function() {
+           let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
+           return String(ii) + "000000"
+         }(nU(ei) ? ei : void 0),
+         Gi = {};
+       ui.distinctId && (Gi.posthogDistinctId = ui.distinctId), ui.sessionId && (Gi.sessionId = ui.sessionId), ui.windowId && (Gi["window.id"] = ui.windowId), jU(ui.sessionStartTimestamp) || (Gi.sessionStartTimestamp = String(ui.sessionStartTimestamp)), jU(ui.lastActivityTimestamp … [truncated]
+       const Ii = sR({}, Gi),
+         vi = ii.attributes;
+ ... (53 more added lines; see GitHub link above)
```

#### 92. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1497-L1498` → after: `L1905-L1908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1905-L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1905-L1908) · [Before (L1497-L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L1497-L1498)

```diff
-       attachInput(VV) {
-         this.attachedToElement && VV.attachControl(this.noPreventDefault)
+     }
+     var jm = class {
+       constructor(ii) {
+         this._onFire = ii, this._firesAt = 0
```

#### 93. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1500-L1505` → after: `L1910-L1911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1910-L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1910-L1911) · [Before (L1500-L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L1500-L1505)

```diff
-       attachElement() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (!this.attachedToElement) {
-           VV = !fV.e.ForceAttachControlToAlwaysPreventDefault && VV, this.attachedToElement = !0, this.noPreventDefault = VV;
-           for (const GV in this.attached) this.attached[GV].attachControl(VV)
-         }
+       get pending() {
+         return !!this._timer
```

#### 94. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1507-L1510` → after: `L1913-L1916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1913-L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1913-L1916) · [Before (L1507-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L1507-L1510)

```diff
-       detachElement() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         for (const GV in this.attached) this.attached[GV].detachControl(), VV && (this.attached[GV].camera = null);
-         this.attachedToElement = !1
+       arm(ii) {
+         this.clear(), this._firesAt = Date.now() + ii, this._timer = ZR((() => {
+           this._timer = void 0, this._onFire()
+         }), ii)
```

#### 95. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1512-L1517` → after: `L1918-L1919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1918-L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1918-L1919) · [Before (L1512-L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L1512-L1517)

```diff
-       rebuildInputCheck() {
-         this.checkInputs = () => {};
-         for (const VV in this.attached) {
-           const GV = this.attached[VV];
-           GV.checkInputs && (this.checkInputs = this._addCheckInputs(GV.checkInputs.bind(GV)))
-         }
+       armNoEarlierThan(ii) {
+         this._timer && Date.now() + ii <= this._firesAt || this.arm(ii)
```

#### 96. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1520` → after: `L1922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1922) · [Before (L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L1520)

```diff
-         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
+         this._timer && (clearTimeout(this._timer), this._timer = void 0)
```

#### 97. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1522-L1527` → after: `L1924-L1975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1924-L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1924-L1975) · [Before (L1522-L1527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L1522-L1527)

```diff
-       serialize(VV) {
-         const GV = {};
-         for (const FV in this.attached) {
-           const VV = this.attached[FV],
-             kV = eV.b.Serialize(VV);
-           GV[VV.getClassName()] = kV
+     };
+ 
+     function nm() {
+       return .75 + .5 * Math.random()
+     }
+ 
+     function Vm(ii, ui, Ui, ei) {
+       const Ri = Math.min(Math.max(0, ui - 1), 6),
+         Wi = ii * Math.pow(2, Ri);
+       return Math.round((void 0 === ei ? Wi : Math.min(Wi, Math.max(ei, ii))) * Ui)
+     }
+     var Hm = class {
+       constructor(ii, ui, Ui, ei, Ri) {
+         let Wi = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
+           mi = arguments.length > 6 ? arguments[6] : void 0;
+         var li;
+ ... (36 more added lines; see GitHub link above)
```

#### 98. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1529` → after: `L1977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1977) · [Before (L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L1529)

```diff
-         VV.inputsmgr = GV
+         return ei
```

#### 99. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1531-L1548` → after: `L1979-L2014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1979-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1979-L2014) · [Before (L1531-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L1531-L1548)

```diff
-       parse(VV) {
-         const GV = VV.inputsmgr;
-         if (GV) {
-           this.clear();
-           for (const VV in GV) {
-             const FV = gV[VV];
-             if (FV) {
-               const kV = GV[VV],
-                 iV = eV.b.Parse((() => new FV), kV, null);
-               this.add(iV)
-             }
-           }
-         } else
-           for (const FV in this.attached) {
-             const GV = gV[this.attached[FV].getClassName()];
-             if (GV) {
- ... (2 more removed lines; see GitHub link above)
+       _checkRateLimit() {
+         if (void 0 === this._maxLogsPerInterval) return !0;
+         const ii = Date.now(),
+           ui = ii - this._intervalWindowStart;
+         return this._rateCapWindowMs > ui && ui >= 0 || (this._intervalWindowStart = ii, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`capture … [truncated]
+       }
+       flush() {
+         var ii = this;
+         return MU((function*() {
+           if (!ii._instance.isDisabled) return ii._flushPromise || (ii._flushPromise = ii._flushInner().finally((() => {
+             ii._flushPromise = null
+           }))), ii._flushPromise
+         }))()
+       }
+       _flushInner() {
+         var ii = this;
+ ... (20 more added lines; see GitHub link above)
```

#### 100. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1553-L1781` → after: `L2079-L2098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2079-L2098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2079-L2098) · [Before (L1553-L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L1553-L1781)

```diff
-     var wV = FV(43662),
-       oV = FV(43599);
-     let OV = (() => {
-       var VV;
-       let GV, FV, fV, KV, yV, IV, dV, XV, MV, LV, jV, RV = [],
-         eV = [],
-         gV = [],
-         YV = [],
-         OV = [],
-         tV = [],
-         qV = [],
-         AV = [],
-         TV = [],
-         cV = [],
-         pV = [],
-         aV = [],
- ... (213 more removed lines; see GitHub link above)
+ 
+     function Nm(ii, ui, Ui, ei) {
+       let Ri = "";
+       return ei && (Ri = Object.keys(ei).sort().map((ii => `${JSON.stringify(ii)}:${JSON.stringify(ei[ii])}`)).join(",")), `${ii}\0${ui}\0${null!=Ui?Ui:""}\0${Ri}`
+     }
+     var ym = class {
+       constructor(ii, ui, Ui) {
+         this._instance = ii, this._config = ui, this._logger = Ui, this._series = new Map, this._flushTimer = new jm((() => this.flush().catch((ii => {
+           this._logger.error("Metrics flush failed:", ii)
+         })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new GR, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
+       }
+       count(ii) {
+         let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           Ui = arguments.length > 2 ? arguments[2] : void 0;
+         this._capture({
+           name: ii,
+ ... (4 more added lines; see GitHub link above)
```

#### 101. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1783-L1903` → after: `L2100-L2107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2100-L2107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2100-L2107) · [Before (L1783-L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L1783-L1903)

```diff
-       })(), VV
-     })();
-     gV.FreeCameraKeyboardMoveInput = OV;
-     var tV = FV(43319),
-       qV = FV(43659);
-     let AV = (() => {
-       var VV;
-       let GV, FV, lV = [],
-         fV = [],
-         KV = [],
-         yV = [];
-       return VV = class {
-         _applyPointerRotation(VV, GV) {
-           this._pointerConditions.button = this._currentActiveButton;
-           const FV = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
-           if (!FV || "rotate" !== FV.interaction) return;
- ... (105 more removed lines; see GitHub link above)
+       }
+       gauge(ii, ui, Ui) {
+         this._capture({
+           name: ii,
+           type: "gauge",
+           value: ui,
+           unit: null == Ui ? void 0 : Ui.unit,
+           attributes: null == Ui ? void 0 : Ui.attributes
```

#### 102. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1905-L1990` → after: `L2109-L2116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2109-L2116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2109-L2116) · [Before (L1905-L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L1905-L1990)

```diff
-       })(), VV
-     })();
-     gV.FreeCameraMouseInput = AV;
-     var TV = FV(43667);
-     let cV = (() => {
-       var VV;
-       let GV, FV, lV, fV = [],
-         KV = [],
-         yV = [],
-         IV = [],
-         dV = [],
-         XV = [];
-       return VV = class {
-         constructor() {
-           this.wheelPrecisionX = (0, kV.n)(this, fV, 3), this.wheelPrecisionY = ((0, kV.n)(this, KV), (0, kV.n)(this, yV, 3)), this.wheelPrecisionZ = ((0, kV.n)(this, IV), (0, kV.n)(this, dV, 3)), this.onChangedObservable = ((0, kV.n)(this, XV), new tV.d), this._wheelDeltaX = 0,  … [truncated]
-         }
- ... (70 more removed lines; see GitHub link above)
+       }
+       histogram(ii, ui, Ui) {
+         this._capture({
+           name: ii,
+           type: "histogram",
+           value: ui,
+           unit: null == Ui ? void 0 : Ui.unit,
+           attributes: null == Ui ? void 0 : Ui.attributes
```

#### 103. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1992-L2055` → after: `L2118-L2153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2118-L2153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2118-L2153) · [Before (L1992-L2055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L1992-L2055)

```diff
-       })(), VV
-     })();
-     var pV;
-     ! function(VV) {
-       VV[VV.MoveRelative = 0] = "MoveRelative", VV[VV.RotateRelative = 1] = "RotateRelative", VV[VV.MoveScene = 2] = "MoveScene"
-     }(pV || (pV = {}));
-     let aV = (() => {
-       var VV;
-       let GV, FV, fV, KV, yV, IV, dV, XV, MV, LV = cV,
-         jV = [];
-       return VV = class extends LV {
-         constructor() {
-           super(...arguments), this.camera = (0, kV.n)(this, jV), this._moveRelative = lV.q.Zero(), this._rotateRelative = lV.q.Zero(), this._moveScene = lV.q.Zero(), this._wheelXAction = pV.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = pV.MoveRelative, thi … [truncated]
-         }
-         getClassName() {
-           return "FreeCameraMouseWheelInput"
- ... (48 more removed lines; see GitHub link above)
+       }
+       flush() {
+         var ii = this;
+         const ui = this._flushPromise,
+           Ui = function() {
+             var Ui = MU((function*() {
+               ui && (yield ui.catch((() => {}))), yield ii._doFlush()
+             }));
+             return function() {
+               return Ui.apply(this, arguments)
+             }
+           }()().finally((() => {
+             this._flushPromise === Ui && (this._flushPromise = null)
+           }));
+         return this._flushPromise = Ui, Ui
+       }
+ ... (20 more added lines; see GitHub link above)
```

#### 104. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2057-L2058` → after: `L2155-L2164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2155-L2164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2155-L2164) · [Before (L2057-L2058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L2057-L2058)

```diff
-         set wheelZMoveScene(VV) {
-           null === VV && this._wheelZAction !== pV.MoveScene || (this._wheelZAction = pV.MoveScene, this._wheelZActionCoordinate = VV)
+         let Ri = this._series.get(ei);
+         if (!Ri) {
+           if (!this._admitNewSeries()) return;
+           Ri = {
+             name: ui.name,
+             type: ui.type,
+             unit: ui.unit,
+             attributes: Ui,
+             windowStartMs: Date.now()
+           }, this._series.set(ei, Ri)
```

#### 105. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2060-L2061` → after: `L2166-L2196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2166-L2196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2166-L2196) · [Before (L2060-L2061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L2060-L2061)

```diff
-         get wheelZMoveScene() {
-           return this._wheelZAction !== pV.MoveScene ? null : this._wheelZActionCoordinate
+         const Wi = this._typeByName.get(ui.name);
+         void 0 === Wi ? this._typeByName.set(ui.name, ui.type) : Wi === ui.type || this._typeCollisionWarned.has(ui.name) || (this._typeCollisionWarned.add(ui.name), this._logger.warn(`Metric name '${ui.name}' is already used as a ${Wi}; recording it as a ${ui.type} too will blen … [truncated]
+       }
+       _admitNewSeries() {
+         return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribut … [truncated]
+       }
+       _fold(ii, ui) {
+         switch (ii.type) {
+           case "count":
+             var Ui;
+             ii.total = (null !== (Ui = ii.total) && void 0 !== Ui ? Ui : 0) + ui;
+             break;
+           case "gauge":
+             ii.last = ui;
+             break;
+           case "histogram": {
+ ... (15 more added lines; see GitHub link above)
```

#### 106. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2063-L2069` → after: `L2198-L2209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2198-L2209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2198-L2209) · [Before (L2063-L2069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L2063-L2069)

```diff
-         checkInputs() {
-           if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
-           this._moveRelative.uFV(0), this._rotateRelative.uFV(0), this._moveScene.uFV(0), this._updateCamera(), this.camera.IFV().useRightHandedSystem && (this._moveRelative.z *= -1);
-           const VV = lV.b.Zero();
-           this.camera.getViewMatrix().invertToRef(VV);
-           const GV = lV.q.Zero();
-           lV.q.TransformNormalToRef(this._moveRelative, VV, GV), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(GV), this.camera.cameraDirection.addInPlace(this._mo … [truncated]
+       }
+       _runBeforeSend(ii) {
+         const ui = this._config.beforeSend;
+         if (!ui) return ii;
+         const Ui = OU(ui) ? ui : [ui];
+         let ei = ii;
+         for (const Ri of Ui) try {
+           const ii = Ri(ei);
+           if (!ii) return this._logger.info("Metric was rejected in beforeSend function"), null;
+           ei = ii
+         } catch (ii) {
+           return this._logger.error("Error in beforeSend function for metric:", ii), null
```

#### 107. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2071-L2072` → after: `L2211-L2308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2211-L2308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2211-L2308) · [Before (L2071-L2072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L2071-L2072)

```diff
-         _updateCamera() {
-           this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._whee … [truncated]
+         return ei
+       }
+       _armFlushTimer() {
+         this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
+       }
+       _nextFlushDelay() {
+         return Math.max(Vm(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
+       }
+       _doFlush() {
+         var ii = this;
+         return MU((function*() {
+           if (ii._flushTimer.clear(), 0 === ii._series.size) return;
+           const ui = ii._series;
+           ii._series = new Map, ii._seriesCapWarned = !1, ii._typeByName = new Map, ii._typeCollisionWarned = new Set;
+           const Ui = ii._generation,
+             ei = yield ii._instance._sendMetricsBatch(ii._buildPayload(ui));
+ ... (82 more added lines; see GitHub link above)
```

#### 108. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2074-L2090` → after: `L2310-L2318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2310-L2318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2310-L2318) · [Before (L2074-L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L2074-L2090)

```diff
-         _updateCameraProperty(VV, GV, FV) {
-           if (0 === VV) return;
-           if (null === GV || null === FV) return;
-           let kV = null;
-           switch (GV) {
-             case pV.MoveRelative:
-               kV = this._moveRelative;
-               break;
-             case pV.RotateRelative:
-               kV = this._rotateRelative;
-               break;
-             case pV.MoveScene:
-               kV = this._moveScene
-           }
-           switch (FV) {
-             case 0:
- ... (1 more removed lines; see GitHub link above)
+         return Array.from(Ui.values())
+       }
+       _mergeWindowBack(ii) {
+         for (const [ei, Ri] of ii) {
+           const ii = this._series.get(ei);
+           if (ii) switch (ii.windowStartMs = Math.min(ii.windowStartMs, Ri.windowStartMs), ii.type) {
+             case "count":
+               var ui, Ui;
+               ii.total = (null !== (ui = ii.total) && void 0 !== ui ? ui : 0) + (null !== (Ui = Ri.total) && void 0 !== Ui ? Ui : 0);
```

#### 109. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2092-L2093` → after: `L2320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2320) · [Before (L2092-L2093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L2092-L2093)

```diff
-             case 1:
-               kV.set(0, VV, 0);
+             case "gauge":
```

#### 110. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2095-L2121` → after: `L2322-L2342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2322-L2342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2322-L2342) · [Before (L2095-L2121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L2095-L2121)

```diff
-             case 2:
-               kV.set(0, 0, VV)
-           }
-         }
-       }, (() => {
-         const lV = "function" === typeof Symbol && Symbol.metadata ? Object.create(LV[Symbol.metadata] ?? null) : void 0;
-         GV = [(0, iV.B)()], FV = [(0, iV.B)()], fV = [(0, iV.B)()], KV = [(0, iV.B)()], yV = [(0, iV.B)()], IV = [(0, iV.B)()], dV = [(0, iV.B)()], XV = [(0, iV.B)()], MV = [(0, iV.B)()], (0, kV.k)(VV, null, GV, {
-           kind: "setter",
-           name: "wheelXMoveRelative",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "wheelXMoveRelative" in VV,
-             set: (VV, GV) => {
-               VV.wheelXMoveRelative = GV
-             }
- ... (11 more removed lines; see GitHub link above)
+             case "histogram":
+               if (Ri.hist)
+                 if (ii.hist) {
+                   ii.hist.count += Ri.hist.count, ii.hist.sum += Ri.hist.sum, ii.hist.min = Math.min(ii.hist.min, Ri.hist.min), ii.hist.max = Math.max(ii.hist.max, Ri.hist.max);
+                   for (let ui = 0; ii.hist.bucketCounts.length > ui; ui++) ii.hist.bucketCounts[ui] += Ri.hist.bucketCounts[ui]
+                 } else ii.hist = Ri.hist
+           } else this._admitNewSeries() && this._series.set(ei, Ri)
+         }
+       }
+     };
+     const Km = function(ii) {
+         let {
+           debugEnabled: ui
+         } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const Ui = {
+           _log(Ui) {
+ ... (5 more added lines; see GitHub link above)
```

#### 111. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2124-L2134` → after: `L2347-L2349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2347-L2349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2347-L2349) · [Before (L2124-L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L2124-L2134)

```diff
-           metadata: lV
-         }, null, jV), (0, kV.k)(VV, null, fV, {
-           kind: "setter",
-           name: "wheelZMoveRelative",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "wheelZMoveRelative" in VV,
-             set: (VV, GV) => {
-               VV.wheelZMoveRelative = GV
-             }
+           debug() {
+             for (var ii = arguments.length, ui = new Array(ii), ei = 0; ei < ii; ei++) ui[ei] = arguments[ei];
+             Ui._log("debug", ...ui)
```

#### 112. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2136-L2146` → after: `L2351-L2353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2351-L2353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2351-L2353) · [Before (L2136-L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L2136-L2146)

```diff
-           metadata: lV
-         }, null, jV), (0, kV.k)(VV, null, KV, {
-           kind: "setter",
-           name: "wheelXRotateRelative",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "wheelXRotateRelative" in VV,
-             set: (VV, GV) => {
-               VV.wheelXRotateRelative = GV
-             }
+           info() {
+             for (var ii = arguments.length, ui = new Array(ii), ei = 0; ei < ii; ei++) ui[ei] = arguments[ei];
+             Ui._log("log", ...ui)
```

#### 113. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2148-L2158` → after: `L2355-L2357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2355-L2357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2355-L2357) · [Before (L2148-L2158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L2148-L2158)

```diff
-           metadata: lV
-         }, null, jV), (0, kV.k)(VV, null, yV, {
-           kind: "setter",
-           name: "wheelYRotateRelative",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "wheelYRotateRelative" in VV,
-             set: (VV, GV) => {
-               VV.wheelYRotateRelative = GV
-             }
+           warn() {
+             for (var ii = arguments.length, ui = new Array(ii), ei = 0; ei < ii; ei++) ui[ei] = arguments[ei];
+             Ui._log("warn", ...ui)
```

#### 114. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2160-L2170` → after: `L2359-L2361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2359-L2361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2359-L2361) · [Before (L2160-L2170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L2160-L2170)

```diff
-           metadata: lV
-         }, null, jV), (0, kV.k)(VV, null, IV, {
-           kind: "setter",
-           name: "wheelZRotateRelative",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "wheelZRotateRelative" in VV,
-             set: (VV, GV) => {
-               VV.wheelZRotateRelative = GV
-             }
+           error() {
+             for (var ii = arguments.length, ui = new Array(ii), ei = 0; ei < ii; ei++) ui[ei] = arguments[ei];
+             Ui._log("error", ...ui)
```

#### 115. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2172-L2182` → after: `L2363-L2365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2363-L2365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2363-L2365) · [Before (L2172-L2182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L2172-L2182)

```diff
-           metadata: lV
-         }, null, jV), (0, kV.k)(VV, null, dV, {
-           kind: "setter",
-           name: "wheelXMoveScene",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "wheelXMoveScene" in VV,
-             set: (VV, GV) => {
-               VV.wheelXMoveScene = GV
-             }
+           critical() {
+             for (var ui = arguments.length, Ui = new Array(ui), ei = 0; ei < ui; ei++) Ui[ei] = arguments[ei];
+             console.error(ii, ...Ui)
```

#### 116. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2184-L2194` → after: `L2367-L2368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2367-L2368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2367-L2368) · [Before (L2184-L2194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L2184-L2194)

```diff
-           metadata: lV
-         }, null, jV), (0, kV.k)(VV, null, XV, {
-           kind: "setter",
-           name: "wheelYMoveScene",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "wheelYMoveScene" in VV,
-             set: (VV, GV) => {
-               VV.wheelYMoveScene = GV
-             }
+           uninitializedWarning(ii) {
+             Ui.error(`You must initialize PostHog before calling ${ii}`)
```

#### 117. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2196-L2619` → after: `L2370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2370) · [Before (L2196-L2619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L2196-L2619)

```diff
-           metadata: lV
-         }, null, jV), (0, kV.k)(VV, null, MV, {
-           kind: "setter",
-           name: "wheelZMoveScene",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "wheelZMoveScene" in VV,
-             set: (VV, GV) => {
-               VV.wheelZMoveScene = GV
-             }
-           },
-           metadata: lV
-         }, null, jV), lV && Object.defineProperty(VV, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
- ... (408 more removed lines; see GitHub link above)
+           createLogger: (ui, Ui) => Km(`${ii} ${ui}`, Ui)
```

#### 118. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2621-L2638` → after: `L2372-L2378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2372-L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2372-L2378) · [Before (L2621-L2638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L2621-L2638)

```diff
-         if (VV && IV(this.pickedMesh, FV), this.ray) {
-           const GV = kV.k.gC[0].LGV(FV);
-           VV || IV(this.pickedMesh, GV), kV.q.Dot(GV, this.ray.direction) > 0 && FV.negateInPlace()
-         }
-         return FV.normalize(), FV
-       }
-       getTextureCoordinates() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : iV.g.UVKind;
-         if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(VV)) return null;
-         const GV = this.pickedMesh.ZFV();
-         if (!GV) return null;
-         const FV = this.pickedMesh.getVerticesData(VV);
-         if (!FV) return null;
-         let lV = kV.n.FromArray(FV, 2 * GV[3 * this.faceId]),
-           fV = kV.n.FromArray(FV, 2 * GV[3 * this.faceId + 1]),
-           KV = kV.n.FromArray(FV, 2 * GV[3 * this.faceId + 2]);
- ... (2 more removed lines; see GitHub link above)
+         return Ui
+       },
+       cm = Km("[PostHog.js]"),
+       om = cm.createLogger;
+ 
+     function Fm(ii, ui) {
+       OU(ii) && ii.forEach(ui)
```

#### 119. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2640-L2773` → after: `L2380-L2400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2380-L2400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2380-L2400) · [Before (L2640-L2773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L2640-L2773)

```diff
-   },
-   43809: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => kV
-     });
-     let kV = !1
-   },
-   43736: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => MV
-     });
-     var kV = FV(43481),
-       iV = FV(43467),
-       lV = FV(43473);
-     class fV {
-       constructor(VV, GV, FV) {
- ... (118 more removed lines; see GitHub link above)
+ 
+     function xm(ii, ui) {
+       if (!jU(ii))
+         if (OU(ii)) ii.forEach(ui);
+         else if ((ii => ii instanceof FormData)(ii)) ii.forEach(((ii, Ui) => ui(ii, Ui)));
+       else
+         for (const Ui in ii) dU.call(ii, Ui) && ui(ii[Ui], Ui)
+     }
+     const am = function(ii) {
+       for (var ui = arguments.length, Ui = new Array(ui > 1 ? ui - 1 : 0), ei = 1; ei < ui; ei++) Ui[ei - 1] = arguments[ei];
+       for (const Ri of Ui)
+         for (const ui in Ri) void 0 !== Ri[ui] && (ii[ui] = Ri[ui]);
+       return ii
+     };
+ 
+     function Am(ii) {
+ ... (5 more added lines; see GitHub link above)
```

#### 120. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2775-L2804` → after: `L2402-L2409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2402-L2409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2402-L2409) · [Before (L2775-L2804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L2775-L2804)

```diff
-     fV._TmpVector3 = (0, kV.d)(3, iV.q.Zero);
-     class KV {
-       constructor(VV, GV, FV) {
-         this.center = iV.q.Zero(), this.centerWorld = iV.q.Zero(), this.minimum = iV.q.Zero(), this.maximum = iV.q.Zero(), this.reConstruct(VV, GV, FV)
-       }
-       reConstruct(VV, GV, FV) {
-         this.minimum.LGV(VV), this.maximum.LGV(GV);
-         const kV = iV.q.Distance(VV, GV);
-         GV.addToRef(VV, this.center).scaleInPlace(.5), this.radius = .5 * kV, this._update(FV || iV.b.IdentityReadOnly)
-       }
-       scale(VV) {
-         const GV = KV._TmpVector3,
-           FV = this.maximum.subtractToRef(this.minimum, GV[0]),
-           kV = FV.length();
-         FV.normalizeFromLength(kV);
-         const iV = kV * VV,
- ... (14 more removed lines; see GitHub link above)
+     const Mm = function(ii) {
+         return function() {
+           try {
+             for (var ui = arguments.length, Ui = new Array(ui), ei = 0; ei < ui; ei++) Ui[ei] = arguments[ei];
+             return ii.apply(this, Ui)
+           } catch (ii) {
+             cm.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), cm.critical(ii)
+           }
```

#### 121. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2849-L2917` → after: `L2412-L2424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2412-L2424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2412-L2424) · [Before (L2849-L2917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L2849-L2917)

```diff
-       XV = (VV, GV, FV) => (dV(VV, GV, yV), dV(VV, FV, IV), !(yV.min > IV.max || IV.min > yV.max));
-     class MV {
-       constructor(VV, GV, FV) {
-         this._isLocked = !1, this.boundingBox = new fV(VV, GV, FV), this.boundingSphere = new KV(VV, GV, FV)
-       }
-       reConstruct(VV, GV, FV) {
-         this.boundingBox.reConstruct(VV, GV, FV), this.boundingSphere.reConstruct(VV, GV, FV)
-       }
-       get minimum() {
-         return this.boundingBox.minimum
-       }
-       get maximum() {
-         return this.boundingBox.maximum
-       }
-       get isLocked() {
-         return this._isLocked
- ... (53 more removed lines; see GitHub link above)
+       bm = function(ii) {
+         const ui = {};
+         return xm(ii, (function(ii, Ui) {
+           (gU(ii) && ii.length > 0 || nU(ii)) && (ui[Ui] = ii)
+         })), ui
+       };
+ 
+     function Jm(ii) {
+       const ui = sR({}, ii);
+       for (const Ui of ["name", "message", "stack", "cause", "errors"]) try {
+         Ui in ii && (ui[Ui] = ii[Ui])
+       } catch (ii) {}
+       return ui
```

#### 122. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2919-L2926` → after: `L2426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2426) · [Before (L2919-L2926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L2919-L2926)

```diff
-     MV._TmpVector3 = (0, kV.d)(2, iV.q.Zero)
-   },
-   43448: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => lV
-     });
-     var kV = FV(43388);
-     let iV = !1;
+     const wm = ["herokuapp.com", "vercel.app", "netlify.app"];
```

#### 123. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2928-L2949` → after: `L2428-L2434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2428-L2434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2428-L2434) · [Before (L2928-L2949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L2928-L2949)

```diff
-     function lV() {
-       iV || (iV = !0, kV.e.prototype.getRenderPassNames = function() {
-         return this._renderPassNames
-       }, kV.e.prototype.getCurrentRenderPassName = function() {
-         return this._renderPassNames[this.currentRenderPassId]
-       }, kV.e.prototype.createRenderPassId = function(VV) {
-         const GV = ++kV.e._RenderPassIdCounter;
-         return this._renderPassNames[GV] = VV ?? "NONAME", GV
-       }, kV.e.prototype.releaseRenderPassId = function(VV) {
-         this._renderPassNames[VV] = void 0;
-         for (let GV = 0; GV < this.scenes.length; ++GV) {
-           const FV = this.scenes[GV];
-           for (let GV = 0; GV < FV.meshes.length; ++GV) {
-             const kV = FV.meshes[GV];
-             if (kV._releaseRenderPassId(VV), kV.jFV)
-               for (let GV = 0; GV < kV.jFV.length; ++GV) {
- ... (6 more removed lines; see GitHub link above)
+     function Bm(ii) {
+       const ui = null == ii ? void 0 : ii.hostname;
+       if (!gU(ui)) return !1;
+       const Ui = ui.split(".").slice(-2).join(".");
+       for (const ei of wm)
+         if (Ui === ei) return !1;
+       return !0
```

#### 124. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2959-L2966` → after: `L2437-L2444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2437-L2444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2437-L2444) · [Before (L2959-L2966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L2959-L2966)

```diff
-     function lV() {
-       iV || (iV = !0, kV.ThinEngine.prototype.updateDynamicIndexBuffer = function(VV, GV) {
-         let FV;
-         this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(VV), FV = VV.is32Bits ? GV instanceof Uint32Array ? GV : new Uint32Array(GV) : GV instanceof Uint16Array ? GV : new Uint16Array(GV), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, FV, … [truncated]
-       }, kV.ThinEngine.prototype.updateDynamicVertexBuffer = function(VV, GV, FV, kV) {
-         this.bindArrayBuffer(VV), void 0 === FV && (FV = 0);
-         const iV = GV.byteLength || GV.length;
-         void 0 === kV || kV >= iV && 0 === FV ? GV instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, FV, new Float32Array(GV)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, FV, GV) : GV instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, FV, new Floa … [truncated]
+     function pm(ii, ui, Ui, ei) {
+       const {
+         capture: Ri = !1,
+         passive: Wi = !0
+       } = null != ei ? ei : {};
+       null == ii || ii.addEventListener(ui, Ui, {
+         capture: Ri,
+         passive: Wi
```

#### 125. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2969-L3008` → after: `L2447-L2449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2447-L2449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2447-L2449) · [Before (L2969-L3008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L2969-L3008)

```diff
-   },
-   43384: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => AV,
-       f: () => tV,
-       k: () => qV,
-       j: () => DV,
-       o: () => CV
-     });
-     class kV {
-       constructor() {
-         this.children = []
-       }
-       isValid(VV) {
-         return !0
-       }
- ... (24 more removed lines; see GitHub link above)
+ 
+     function Lm(ii) {
+       return "ph_toolbar_internal" === ii.name
```

#### 126. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3010-L3018` → after: `L2451-L2463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2451-L2463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2451-L2463) · [Before (L3010-L3018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3010-L3018)

```diff
-     class iV {
-       constructor() {
-         this._lines = []
-       }
-       get currentLine() {
-         return this._lines[this.lineIndex]
-       }
-       get canRead() {
-         return this.lineIndex < this._lines.length - 1
+     const Cm = ii => {
+       if (uU) {
+         try {
+           const ui = ii + "=",
+             Ui = uU.cookie.split(";").filter((ii => ii.length));
+           for (let ii = 0; Ui.length > ii; ii++) {
+             let ei = Ui[ii];
+             for (;
+               " " == ei.charAt(0);) ei = ei.substring(1, ei.length);
+             if (0 === ei.indexOf(ui)) return decodeURIComponent(ei.substring(ui.length, ei.length))
+           }
+         } catch (ii) {}
+         return null
```

#### 127. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3020-L3026` → after: `L2465-L2495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2465-L2495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2465-L2495) · [Before (L3020-L3026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3020-L3026)

```diff
-       set lines(VV) {
-         this._lines.length = 0;
-         for (const GV of VV) {
-           if (!GV || "\r" === GV) continue;
-           if ("#" === GV[0]) {
-             this._lines.push(GV);
-             continue
+     };
+     Math.trunc || (Math.trunc = function(ii) {
+       return 0 > ii ? Math.ceil(ii) : Math.floor(ii)
+     }), Number.isInteger || (Number.isInteger = function(ii) {
+       return nU(ii) && isFinite(ii) && Math.floor(ii) === ii
+     });
+     var il = class ii {
+         constructor(ii) {
+           if (this.bytes = ii, 16 !== ii.length) throw new TypeError("not 128-bit length")
+         }
+         static fromFieldsV7(ui, Ui, ei, Ri) {
+           if (!Number.isInteger(ui) || !Number.isInteger(Ui) || !Number.isInteger(ei) || !Number.isInteger(Ri) || 0 > ui || 0 > Ui || 0 > ei || 0 > Ri || ui > 0xffffffffffff || Ui > 4095 || ei > 1073741823 || Ri > 4294967295) throw new RangeError("invalid field value");
+           const Wi = new Uint8Array(16);
+           return Wi[0] = ui / Math.pow(2, 40), Wi[1] = ui / Math.pow(2, 32), Wi[2] = ui / Math.pow(2, 24), Wi[3] = ui / Math.pow(2, 16), Wi[4] = ui / 256, Wi[5] = ui, Wi[6] = 112 | Ui >>> 8, Wi[7] = Ui, Wi[8] = 128 | ei >>> 24, Wi[9] = ei >>> 16, Wi[10] = ei >>> 8, Wi[11] = ei, W … [truncated]
+         }
+         toString() {
+ ... (15 more added lines; see GitHub link above)
```

#### 128. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3028-L3032` → after: `L2497-L2508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2497-L2508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2497-L2508) · [Before (L3028-L3032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3028-L3032)

```diff
-           const VV = GV.trim();
-           if (!VV) continue;
-           if (VV.startsWith("//")) {
-             this._lines.push(GV);
-             continue
+           return 0
+         }
+       },
+       ul = class {
+         generate() {
+           const ii = this.generateOrAbort();
+           if (!hU(ii)) return ii;
+           {
+             this._timestamp = 0;
+             const ii = this.generateOrAbort();
+             if (hU(ii)) throw new Error("Could not generate UUID after timestamp reset");
+             return ii
```

#### 129. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3034-L3036` → after: `L2510-L2516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2510-L2516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2510-L2516) · [Before (L3034-L3036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3034-L3036)

```diff
-           const FV = VV.indexOf(";");
-           if (-1 === FV) this._lines.push(VV);
-           else if (FV === VV.length - 1) VV.length > 1 && this._lines.push(VV);
+         }
+         generateOrAbort() {
+           const ii = (() => {
+             const ii = Date.now();
+             return nU(ii) && isFinite(ii) ? Math.min(Math.max(Math.floor(ii), 0), 0xffffffffffff) : 0
+           })();
+           if (ii > this._timestamp) this._timestamp = ii, this._resetCounter();
```

#### 130. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3038-L3042` → after: `L2518-L2519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2518-L2519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2518-L2519) · [Before (L3038-L3042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3038-L3042)

```diff
-             const VV = GV.split(";");
-             for (let GV = 0; GV < VV.length; GV++) {
-               let FV = VV[GV];
-               FV && (FV = FV.trim(), FV && this._lines.push(FV + (GV !== VV.length - 1 ? ";" : "")))
-             }
+             if (this._timestamp >= ii + 1e4) return;
+             this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
```

#### 131. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3045-L3051` → after: `L2523-L2524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2523-L2524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2523-L2524) · [Before (L3045-L3051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3045-L3051)

```diff
-       }
-     }
-     class lV extends kV {
-       process(VV, GV, FV) {
-         for (let kV = 0; kV < this.children.length; kV++) {
-           const iV = this.children[kV];
-           if (iV.isValid(VV)) return iV.process(VV, GV, FV)
+         _resetCounter() {
+           this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
```

#### 132. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3053-L3058` → after: `L2526-L2538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2526-L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2526-L2538) · [Before (L3053-L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3053-L3058)

```diff
-         return ""
-       }
-     }
-     class fV extends kV {
-       isValid(VV) {
-         return this.testExpression.isTrue(VV)
+         constructor() {
+           this._timestamp = 0, this._counter = 0, this._random = new el
+         }
+       };
+     let Ul = ii => {
+       if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
+       for (let ui = 0; ii.length > ui; ui++) ii[ui] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
+       return ii
+     };
+     Lu && !hU(Lu.crypto) && crypto.getRandomValues && (Ul = ii => crypto.getRandomValues(ii));
+     var el = class {
+       nextUint32() {
+         return this._buffer.length > this._cursor || (Ul(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
```

#### 133. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3060-L3063` → after: `L2540-L2541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2540-L2541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2540-L2541) · [Before (L3060-L3063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3060-L3063)

```diff
-     }
-     class KV {
-       isTrue(VV) {
-         return !0
+       constructor() {
+         this._buffer = new Uint32Array(8), this._cursor = 1 / 0
```

#### 134. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3065-L3108` → after: `L2543-L2621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2543-L2621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2543-L2621) · [Before (L3065-L3108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3065-L3108)

```diff
-       static postfixToInfix(VV) {
-         const GV = [];
-         for (const FV of VV)
-           if (void 0 === KV._OperatorPriority[FV]) GV.push(FV);
-           else {
-             const VV = GV[GV.length - 1],
-               kV = GV[GV.length - 2];
-             GV.length -= 2, GV.push(`(${kV}${FV}${VV})`)
-           } return GV[GV.length - 1]
-       }
-       static infixToPostfix(VV) {
-         const GV = KV._InfixToPostfixCache.get(VV);
-         if (GV) return GV.accessTime = Date.now(), GV.result;
-         if (!VV.includes("&&") && !VV.includes("||") && !VV.includes(")") && !VV.includes("(")) return [VV];
-         const FV = [];
-         let kV = -1;
- ... (28 more removed lines; see GitHub link above)
+     };
+     let Rl;
+     const Wl = () => ml().toString(),
+       ml = () => (Rl || (Rl = new ul)).generate();
+     let ll = "";
+     const Gl = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
+     let Il = null;
+     const vl = {
+       _is_supported() {
+         if (!kU(Il)) return Il;
+         if (Il = !1, uU) try {
+           const ii = `__ph_cookie_support_${Wl()}`;
+           vl._set(ii, "xyz"), Il = '"xyz"' === Cm(ii), vl._remove(ii)
+         } catch (ei) {
+           Il = !1
+         }
+ ... (63 more added lines; see GitHub link above)
```

#### 135. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3110-L3112` → after: `L2623-L2779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2623-L2779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2623-L2779) · [Before (L3110-L3112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3110-L3112)

```diff
-       static ClearCache() {
-         const VV = Array.from(KV._InfixToPostfixCache.entries()).sort(((VV, GV) => VV[1].accessTime - GV[1].accessTime));
-         for (let GV = 0; GV < KV.InfixToPostfixCacheCleanupSize; GV++) KV._InfixToPostfixCache.delete(VV[GV][0])
+     };
+     let Sl = null;
+     const Pl = {
+         _is_supported() {
+           if (!kU(Sl)) return Sl;
+           let ii = !0;
+           if (hU(Lu)) ii = !1;
+           else try {
+             const ui = "__mplssupport__";
+             Pl._set(ui, "xyz"), '"xyz"' !== Pl._get(ui) && (ii = !1), Pl._remove(ui)
+           } catch (Ri) {
+             ii = !1
+           }
+           return ii || cm.error("localStorage unsupported; falling back to cookie store"), Sl = ii, ii
+         },
+         _error(ii) {
+ ... (141 more added lines; see GitHub link above)
```

#### 136. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3114-L3121` → after: `L2781-L2782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2781-L2782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2781-L2782) · [Before (L3114-L3121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3114-L3121)

```diff
-     }
-     KV.InfixToPostfixCacheLimitSize = 5e4, KV.InfixToPostfixCacheCleanupSize = 25e3, KV._InfixToPostfixCache = new Map, KV._OperatorPriority = {
-       ")": 0,
-       "(": 1,
-       "||": 2,
-       "&&": 3
-     }, KV._Stack = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
-     class yV extends KV {
+     };
+     var rl = class {
```

#### 137. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3123-L3124` → after: `L2784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2784) · [Before (L3123-L3124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3123-L3124)

```diff
-         let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         super(), this.define = VV, this.not = GV
+         this._instance = ii
```

#### 138. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3126-L3128` → after: `L2786-L2787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2786-L2787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2786-L2787) · [Before (L3126-L3128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3126-L3128)

```diff
-       isTrue(VV) {
-         let GV = void 0 !== VV[this.define];
-         return this.not && (GV = !GV), GV
+       get _config() {
+         return this._instance.config
```

#### 139. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3130-L3133` → after: `L2789-L2790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2789-L2790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2789-L2790) · [Before (L3130-L3133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3130-L3133)

```diff
-     }
-     class IV extends KV {
-       isTrue(VV) {
-         return this.leftOperand.isTrue(VV) || this.rightOperand.isTrue(VV)
+       get consent() {
+         return this._getDnt() ? 0 : this._storedConsent
```

#### 140. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3135-L3138` → after: `L2792-L2793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2792-L2793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2792-L2793) · [Before (L3135-L3138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3135-L3138)

```diff
-     }
-     class dV extends KV {
-       isTrue(VV) {
-         return this.leftOperand.isTrue(VV) && this.rightOperand.isTrue(VV)
+       isOptedOut() {
+         return "always" === this._config.cookieless_mode || this.isRejected() || -1 === this.consent && "on_reject" === this._config.cookieless_mode
```

#### 141. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3140-L3143` → after: `L2795-L2796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2795-L2796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2795-L2796) · [Before (L3140-L3143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3140-L3143)

```diff
-     }
-     class XV extends KV {
-       constructor(VV, GV, FV) {
-         super(), this.define = VV, this.operand = GV, this.testValue = FV
+       isOptedIn() {
+         return !this.isOptedOut()
```

#### 142. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3145-L3146` → after: `L2798-L2799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2798-L2799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2798-L2799) · [Before (L3145-L3146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3145-L3146)

```diff
-       toString() {
-         return `${this.define} ${this.operand} ${this.testValue}`
+       isExplicitlyOptedOut() {
+         return 0 === this.consent
```

#### 143. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3148-L3172` → after: `L2801-L2846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2801-L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2801-L2846) · [Before (L3148-L3172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3148-L3172)

```diff
-       isTrue(VV) {
-         let GV = !1;
-         const FV = parseInt(void 0 != VV[this.define] ? VV[this.define] : this.define),
-           kV = parseInt(void 0 != VV[this.testValue] ? VV[this.testValue] : this.testValue);
-         if (isNaN(FV) || isNaN(kV)) return !1;
-         switch (this.operand) {
-           case ">":
-             GV = FV > kV;
-             break;
-           case "<":
-             GV = FV < kV;
-             break;
-           case "<=":
-             GV = FV <= kV;
-             break;
-           case ">=":
- ... (9 more removed lines; see GitHub link above)
+       isRejected() {
+         return 0 === this.consent || -1 === this.consent && this._config.opt_out_capturing_by_default
+       }
+       optInOut(ii) {
+         this.UUi._set(this._storageKey, ii ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
+       }
+       reset() {
+         this.UUi._remove(this._storageKey, this._config.cross_subdomain_cookie)
+       }
+       get _storageKey() {
+         const {
+           token: ii,
+           opt_out_capturing_cookie_prefix: ui,
+           consent_persistence_name: Ui
+         } = this._instance.config;
+         return Ui || (ui ? ui + ii : "__ph_opt_in_out_" + ii)
+ ... (30 more added lines; see GitHub link above)
```

#### 144. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3187` → after: `L2851-L2852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2851-L2852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2851-L2852) · [Before (L3187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3187)

```diff
-       VV.processor && VV.processor.initializeShaders && VV.processor.initializeShaders(VV.processingContext)
+       var ui;
+       return ii instanceof Element && ("__POSTHOG_TOOLBAR__" === ii.id || !!(null === (ui = ii.closest) || void 0 === ui ? void 0 : ui.call(ii, ".toolbar-global-fade-container")))
```

#### 145. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3190-L3212` → after: `L2855-L2856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2855-L2856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2855-L2856) · [Before (L3190-L3212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3190-L3212)

```diff
-     function qV(VV, GV, FV, kV) {
-       GV.processor?.preProcessShaderCode && (VV = GV.processor.preProcessShaderCode(VV, GV.isFragment)), DV(VV, GV, (VV => {
-         GV.processCodeAfterIncludes && (VV = GV.processCodeAfterIncludes(GV.isFragment ? "fragment" : "vertex", VV, GV.defines));
-         const iV = function(VV, GV, FV) {
-           let kV = function(VV, GV) {
-             if (GV.processor?.noPrecision) return VV;
-             const FV = GV.shouldUseHighPrecisionShader; - 1 === VV.indexOf("precision highp float") ? VV = FV ? "precision highp float;\n" + VV : "precision mediump float;\n" + VV : FV || (VV = VV.replace("precision highp float", "precision mediump float"));
-             return VV
-           }(VV, GV);
-           if (!GV.processor) return kV;
-           if (0 === GV.processor.shaderLanguage && -1 !== kV.indexOf("#version 3") && (kV = kV.replace("#version 300 es", ""), !GV.processor.parseGLES3)) return kV;
-           const iV = GV.defines,
-             lV = mV(GV, FV);
-           GV.processor.preProcessor && (kV = GV.processor.preProcessor(kV, iV, lV, GV.isFragment, GV.processingContext));
-           const fV = {};
-           kV = BV(kV, lV, GV, fV), GV.processor.postProcessor && (kV = GV.processor.postProcessor(kV, iV, GV.isFragment, GV.processingContext, FV ? {
- ... (7 more removed lines; see GitHub link above)
+     function nl(ii) {
+       return !!ii && 1 === ii.nodeType
```

#### 146. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3215-L3219` → after: `L2859-L2860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2859-L2860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2859-L2860) · [Before (L3215-L3219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3215-L3219)

```diff
-     function AV(VV, GV, FV) {
-       return FV.processor && FV.processor.finalizeShaders ? FV.processor.finalizeShaders(VV, GV, FV.processingContext) : {
-         vertexCode: VV,
-         fragmentCode: GV
-       }
+     function Vl(ii, ui) {
+       return !!ii && !!ii.tagName && ii.tagName.toLowerCase() === ui.toLowerCase()
```

#### 147. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3223-L3233` → after: `L2864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2864) · [Before (L3223-L3233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3223-L3233)

```diff
-       const GV = /defined\((.+)\)/.exec(VV);
-       if (GV && GV.length) return new yV(GV[1].trim(), "!" === VV[0]);
-       const FV = ["==", "!=", ">=", "<=", "<", ">"];
-       let kV = "",
-         iV = 0;
-       for (kV of FV)
-         if (iV = VV.indexOf(kV), iV > -1) break;
-       if (-1 === iV) return new yV(VV);
-       const lV = VV.substring(0, iV).trim(),
-         fV = VV.substring(iV + kV.length).trim();
-       return new XV(lV, kV, fV)
+       return !!ii && 3 === ii.nodeType
```

#### 148. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3236-L3255` → after: `L2867-L2868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2867-L2868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2867-L2868) · [Before (L3236-L3255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3236-L3255)

```diff
-     function cV(VV, GV) {
-       const FV = new fV,
-         kV = VV.substring(0, GV);
-       let iV = VV.substring(GV);
-       return iV = iV.substring(0, (iV.indexOf("//") + 1 || iV.length + 1) - 1).trim(), FV.testExpression = "#ifdef" === kV ? new yV(iV) : "#ifndef" === kV ? new yV(iV, !0) : function(VV) {
-         VV = VV.replace(jV, "defined[$1]");
-         const GV = KV.infixToPostfix(VV),
-           FV = [];
-         for (const iV of GV)
-           if ("||" !== iV && "&&" !== iV) FV.push(iV);
-           else if (FV.length >= 2) {
-           let VV = FV[FV.length - 1],
-             GV = FV[FV.length - 2];
-           FV.length -= 2;
-           const kV = "&&" == iV ? new dV : new IV;
-           "string" === typeof VV && (VV = VV.replace(RV, "defined($1)")), "string" === typeof GV && (GV = GV.replace(RV, "defined($1)")), kV.leftOperand = "string" === typeof GV ? TV(GV) : GV, kV.rightOperand = "string" === typeof VV ? TV(VV) : VV, FV.push(kV)
- ... (4 more removed lines; see GitHub link above)
+     function El(ii) {
+       return !!ii && 11 === ii.nodeType && nl(ii.host)
```

#### 149. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3258-L3271` → after: `L2871-L2872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2871-L2872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2871-L2872) · [Before (L3258-L3271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3258-L3271)

```diff
-     function pV(VV, GV, FV, iV) {
-       let lV;
-       for (; aV(VV, FV, iV);) {
-         lV = VV.currentLine;
-         const fV = lV.substring(0, 5).toLowerCase();
-         if ("#else" === fV) {
-           const FV = new kV;
-           return GV.children.push(FV), void aV(VV, FV, iV)
-         }
-         if ("#elif" === fV) {
-           const VV = cV(lV, 5);
-           GV.children.push(VV), FV = VV
-         }
-       }
+     function fl(ii) {
+       return ii ? XU(ii).split(/\s+/) : []
```

#### 150. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3274-L3317` → after: `L2875-L2881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2875-L2881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2875-L2881) · [Before (L3274-L3317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3274-L3317)

```diff
-     function aV(VV, GV, FV) {
-       for (; VV.canRead;) {
-         VV.lineIndex++;
-         const iV = VV.currentLine;
-         if (iV.indexOf("#") >= 0) {
-           const kV = OV.exec(iV);
-           if (kV && kV.length) {
-             switch (kV[0]) {
-               case "#ifdef": {
-                 const kV = new lV;
-                 GV.children.push(kV);
-                 const fV = cV(iV, 6);
-                 kV.children.push(fV), pV(VV, kV, fV, FV);
-                 break
-               }
-               case "#else":
- ... (28 more removed lines; see GitHub link above)
+     function Nl(ii, ui) {
+       const Ui = function(ii) {
+         var ui;
+         const Ui = null == Lu || null === (ui = Lu.location) || void 0 === ui ? void 0 : ui.href;
+         return hU(Ui) ? void 0 : kl(ii, Ui)
+       }(ui);
+       return !!(Ui && ii && ii.some((ii => Ui.match(ii))))
```

#### 151. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3320-L3323` → after: `L2884-L2896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2884-L2896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2884-L2896) · [Before (L3320-L3323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3320-L3323)

```diff
-     function BV(VV, GV, FV, lV) {
-       const fV = new kV,
-         KV = new iV;
-       return KV.lineIndex = -1, KV.lines = VV.split("\n"), aV(KV, fV, lV), fV.process(GV, FV, lV)
+     function yl(ii) {
+       let ui = "";
+       switch (typeof ii.className) {
+         case "string":
+           ui = ii.className;
+           break;
+         case "object":
+           ui = (ii.className && "baseVal" in ii.className ? ii.className.baseVal : null) || ii.getAttribute("class") || "";
+           break;
+         default:
+           ui = ""
+       }
+       return fl(ui)
```

#### 152. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3326-L3333` → after: `L2899-L2900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2899-L2900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2899-L2900) · [Before (L3326-L3333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3326-L3333)

```diff
-     function mV(VV, GV) {
-       const FV = VV.defines,
-         kV = {};
-       for (const iV of FV) {
-         const VV = iV.replace("#define", "").replace(";", "").trim().split(" ");
-         kV[VV[0]] = VV.length > 1 ? VV[1] : ""
-       }
-       return 0 === VV.processor?.shaderLanguage && (kV.GL_ES = "true"), kV.__VERSION__ = VV.version, kV[VV.platformName] = "true", (0, LV.l)(kV, GV?.isNDCHalfZRange, GV?.UFV, GV?.useExactSrgbConversions), kV
+     function Kl(ii) {
+       return jU(ii) ? null : XU(ii).split(/(\s+)/).filter((ii => XG(ii))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
```

#### 153. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3336-L3380` → after: `L2903-L2908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2903-L2908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2903-L2908) · [Before (L3336-L3380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3336-L3380)

```diff
-     function DV(VV, GV, FV) {
-       let kV;
-       for (oV.length = 0; null !== (kV = eV.exec(VV));) oV.push(kV);
-       let iV = [VV],
-         lV = !1;
-       for (const KV of oV) {
-         let VV = KV[1];
-         if (-1 !== VV.indexOf("__decl__") && (VV = VV.replace(gV, ""), GV.supportsUniformBuffers && (VV = VV.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), VV += "Declaration"), !GV.includesShadersStore[VV]) {
-           const kV = GV.shadersRepository + "ShadersInclude/" + VV + ".fx";
-           return void CV.loadFile(kV, (kV => {
-             GV.includesShadersStore[VV] = kV, DV(iV.join(""), GV, FV)
-           }))
-         } {
-           let FV = GV.includesShadersStore[VV];
-           if (KV[2]) {
-             const VV = KV[3].split(",");
- ... (29 more removed lines; see GitHub link above)
+     function cl(ii) {
+       let ui = "";
+       return mG(ii) && !lG(ii) && ii.childNodes && ii.childNodes.length && xm(ii.childNodes, (function(ii) {
+         var Ui;
+         Hl(ii) && ii.textContent && (ui += null !== (Ui = Kl(ii.textContent)) && void 0 !== Ui ? Ui : "")
+       })), XU(ui)
```

#### 154. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3382-L3385` → after: `L2910-L2913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2910-L2913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2910-L2913) · [Before (L3382-L3385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3382-L3385)

```diff
-     const CV = {
-       loadFile: (VV, GV, FV, kV, iV, lV) => {
-         throw (0, MV.l)("FileTools")
-       }
+ 
+     function ol(ii) {
+       var ui;
+       return hU(ii.target) ? ii.srcElement || null : (null === (ui = ii.target) || void 0 === ui ? void 0 : ui.shadowRoot) ? ii.composedPath()[0] || null : ii.target || null
```

#### 155. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3387-L3423` → after: `L2915-L2922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2915-L2922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2915-L2922) · [Before (L3387-L3423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3387-L3423)

```diff
-   },
-   43429: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => kV
-     });
-     class kV {
-       get underlyingResource() {
-         return this._webGLTexture
-       }
-       constructor() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-           GV = arguments.length > 1 ? arguments[1] : void 0;
-         if (this._MSAARenderBuffers = null, this._context = GV, !VV && (VV = GV.createTexture(), !VV)) throw new Error("Unable to create webGL texture");
-         this.set(VV)
-       }
-       setUsage() {}
- ... (21 more removed lines; see GitHub link above)
+     const Fl = ["a", "button", "form", "input", "select", "textarea", "label"];
+ 
+     function xl(ii, ui) {
+       const Ui = ii.matches || ii.matchesSelector || ii.msMatchesSelector || ii.mozMatchesSelector || ii.webkitMatchesSelector || ii.oMatchesSelector;
+       try {
+         return !!Ui && Ui.call(ii, ui)
+       } catch (ii) {
+         return !1
```

#### 156. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3439` → after: `L2927-L2930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2927-L2930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2927-L2930) · [Before (L3439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3439)

```diff
-       return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (GV ? GV + "\n" : "") + VV
+       if (hU(ui)) return !0;
+       for (const Ui of ii)
+         if (ui.some((ii => xl(Ui, ii)))) return !0;
+       return !1
```

#### 157. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3442-L3446` → after: `L2933-L2944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2933-L2944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2933-L2944) · [Before (L3442-L3446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3442-L3446)

```diff
-     function fV(VV, GV, FV, lV, fV, KV, yV) {
-       const IV = yV || iV.loadFile;
-       if (!IV) throw (0, kV.l)("FileTools");
-       return IV(VV, GV, FV, lV, fV, KV)
-     }
+     function Al(ii) {
+       const ui = ii.parentNode;
+       return !(!ui || !nl(ui)) && ui
+     }
+     const Ml = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
+       bl = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
+       Jl = [...bl, "+", "-", "\u2212", "\u2013"],
+       wl = Jl.length + 10,
+       Bl = ["button", "a", "input", "select", "textarea", "label"],
+       pl = ["button", "link", "tab", "menuitem", "option"],
+       Ll = (ii, ui) => /[a-z0-9]/i.test(ui) ? ZU(Jl, ui) ? new RegExp(`\\b${ui}\\b`).test(ii) : ii.includes(ui) : ii === ui,
+       Cl = ii => ZU(Bl, ii.tagName.toLowerCase()) || ZU(pl, (ii.getAttribute("role") || "").toLowerCase());
```

#### 158. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3448-L3452` → after: `L2946-L2957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2946-L2957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2946-L2957) · [Before (L3448-L3452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3448-L3452)

```diff
-     function KV(VV, GV, FV, kV) {
-       if (VV) return GV ? VV.IS_NDC_HALF_ZRANGE = "" : delete VV.IS_NDC_HALF_ZRANGE, FV ? VV.USE_REVERSE_DEPTHBUFFER = "" : delete VV.USE_REVERSE_DEPTHBUFFER, void(kV ? VV.USE_EXACT_SRGB_CONVERSIONS = "" : delete VV.USE_EXACT_SRGB_CONVERSIONS);
-       {
-         let VV = "";
-         return GV && (VV += "#define IS_NDC_HALF_ZRANGE"), FV && (VV && (VV += "\n"), VV += "#define USE_REVERSE_DEPTHBUFFER"), kV && (VV && (VV += "\n"), VV += "#define USE_EXACT_SRGB_CONVERSIONS"), VV
+     function iG(ii) {
+       let ui = "",
+         Ui = "";
+       const ei = ii => {
+         nl(ii) && mG(ii) && !lG(ii) && (ui += ` ${cl(ii)}`, Ui = Ui || ii.getAttribute("aria-label") || "", xm(ii.childNodes, ei))
+       };
+       ei(ii), ui = XU(ui.replace(/\s+/g, " "));
+       const Ri = (XG(ui) ? ui : "").toLowerCase(),
+         Wi = ii.getAttribute("aria-label") || (Ri ? "" : Ui);
+       return {
+         safeText: Ri,
+         ariaLabel: XU(Wi).toLowerCase()
```

#### 159. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3457-L3499` → after: `L2964-L3004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2964-L3004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2964-L3004) · [Before (L3457-L3499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3457-L3499)

```diff
-       let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         kV = arguments.length > 3 ? arguments[3] : void 0;
-       switch (VV) {
-         case 3: {
-           const VV = new Int8Array(GV);
-           return kV && VV.set(new Int8Array(kV)), VV
-         }
-         case 0: {
-           const VV = new Uint8Array(GV);
-           return kV && VV.set(new Uint8Array(kV)), VV
-         }
-         case 4: {
-           const VV = "number" !== typeof GV ? new Int16Array(GV) : new Int16Array(FV ? GV / 2 : GV);
-           return kV && VV.set(new Int16Array(kV)), VV
-         }
-         case 5:
- ... (27 more removed lines; see GitHub link above)
+       if (!Lu || RG(ii)) return !1;
+       let Ui, ei, Ri;
+       var Wi, mi;
+       if (HU(ui) ? (Ui = !!ui && uG, ei = void 0, Ri = !1) : (Ui = null !== (Wi = null == ui ? void 0 : ui.css_selector_ignorelist) && void 0 !== Wi ? Wi : uG, ei = null == ui ? void 0 : ui.content_ignorelist, Ri = null !== (mi = null == ui ? void 0 : ui.ignore_text_selection) && … [truncated]
+       if (Ri && function(ii) {
+           return !(!ii || !nl(ii)) && (!!Vl(ii, "textarea") || (Vl(ii, "input") ? ZU(UG, (ii.getAttribute("type") || "").toLowerCase()) : function(ii) {
+             var ui;
+             if (ii.isContentEditable) return !0;
+             const Ui = null === (ui = ii.getAttribute) || void 0 === ui ? void 0 : ui.call(ii, "contenteditable");
+             return "true" === Ui || "" === Ui
+           }(ii)))
+         }(ii)) return !1;
+       const {
+         targetElementList: li
+       } = WG(ii, !1);
+       return !(ei && function(ii, ui) {
+ ... (25 more added lines; see GitHub link above)
```

#### 160. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3501-L3572` → after: `L3006-L3049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3006-L3049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3006-L3049) · [Before (L3501-L3572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3501-L3572)

```diff
-   },
-   43388: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => YV
-     });
-     var kV = FV(43319),
-       iV = FV(43331),
-       lV = FV(43321),
-       fV = FV(43335),
-       KV = FV(43397),
-       yV = FV(43402);
-     class IV {
-       constructor() {
-         let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         this._isDepthTestDirty = !1, this._isDepthMaskDirty = !1, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !1, this._isFrontFaceDirty = !1, VV && this.reset()
-       }
- ... (56 more removed lines; see GitHub link above)
+     const RG = ii => !ii || Vl(ii, "html") || !nl(ii),
+       WG = (ii, ui) => {
+         if (!Lu || RG(ii)) return {
+           parentIsUsefulElement: !1,
+           targetElementList: []
+         };
+         let Ui = !1;
+         const ei = [ii];
+         let Ri = ii;
+         for (; Ri.parentNode && !Vl(Ri, "body");) {
+           if (El(Ri.parentNode)) {
+             ei.push(Ri.parentNode.host), Ri = Ri.parentNode.host;
+             continue
+           }
+           const Wi = Al(Ri);
+           if (!Wi) break;
+ ... (28 more added lines; see GitHub link above)
```

#### 161. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3575-L3662` → after: `L3054-L3056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3054-L3056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3054-L3056) · [Before (L3575-L3662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3575-L3662)

```diff
-     class dV {
-       get isDirty() {
-         return this._isStencilTestDirty || this._isStencilMaskDirty || this._isStencilFuncDirty || this._isStencilOpDirty
-       }
-       get func() {
-         return this._func
-       }
-       set func(VV) {
-         this._func !== VV && (this._func = VV, this._isStencilFuncDirty = !0)
-       }
-       get backFunc() {
-         return this._func
-       }
-       set backFunc(VV) {
-         this._backFunc !== VV && (this._backFunc = VV, this._isStencilFuncDirty = !0)
-       }
- ... (72 more removed lines; see GitHub link above)
+ 
+     function lG(ii) {
+       return !!(Vl(ii, "input") && !["button", "checkbox", "submit", "reset"].includes(ii.type) || Vl(ii, "select") || Vl(ii, "textarea") || "true" === ii.getAttribute("contenteditable"))
```

#### 162. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3664-L3741` → after: `L3058-L3070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3058-L3070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3058-L3070) · [Before (L3664-L3741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3664-L3741)

```diff
-     class XV {
-       constructor() {
-         this.reset()
-       }
-       reset() {
-         this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = XV.ALWAYS, this.opStencilFail = XV.KEEP, this.opDepthFail = XV.KEEP, this.opStencilDepthPass = XV.REPLACE, this.backFunc = XV.ALWAYS, this.backOpStencilFail = XV.KEEP, this.backOpDepthF … [truncated]
-       }
-       get stencilFunc() {
-         return this.func
-       }
-       set stencilFunc(VV) {
-         this.func = VV
-       }
-       get stencilBackFunc() {
-         return this.backFunc
-       }
- ... (62 more removed lines; see GitHub link above)
+     const GG = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
+       IG = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
+       vG = [16, 15, 14, 13],
+       SG = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
+       PG = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
+       DG = /[0-9A-Za-z_]/;
+ 
+     function ZG(ii) {
+       let ui = 0,
+         Ui = !1;
+       for (let ei = ii.length - 1; ei >= 0; ei--) {
+         let Ri = ii.charCodeAt(ei) - 48;
+         Ui && (Ri *= 2, Ri > 9 && (Ri -= 9)), ui += Ri, Ui = !Ui
```

#### 163. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3751-L3756` → after: `L3075-L3104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3075-L3104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3075-L3104) · [Before (L3751-L3756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3751-L3756)

```diff
-     function gV(VV, GV) {
-       if (GV) {
-         const {
-           requestAnimationFrame: FV
-         } = GV;
-         if ("function" === typeof FV) return FV(VV)
+     function XG(ii) {
+       let ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+       if (jU(ii)) return !1;
+       if (gU(ii)) {
+         if (ii = XU(ii), ui ? GG.test((ii || "").replace(/[- ]/g, "")) : function(ii) {
+             let ui;
+             for (IG.lastIndex = 0; ui = IG.exec(ii);) {
+               const ii = ui[2];
+               if (!ii) continue;
+               const Ui = ii.replace(/[- ]/g, "");
+               for (let ui = 0; Ui.length > ui; ui++)
+                 for (const ii of vG) {
+                   const ei = ui + ii;
+                   if (Ui.length >= ei) {
+                     const ii = Ui.slice(ui, ei);
+                     if (GG.test(ii) && ZG(ii)) return !0
+ ... (14 more added lines; see GitHub link above)
```

#### 164. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3758-L3764` → after: `L3106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3106) · [Before (L3758-L3764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3758-L3764)

```diff
-       if ((0, RV.g)()) {
-         const {
-           requestAnimationFrame: FV
-         } = GV || window;
-         if ("function" === typeof FV) return FV(VV)
-       } else if ("function" === typeof requestAnimationFrame) return requestAnimationFrame(VV);
-       return setTimeout(VV, 16)
+       return !0
```

#### 165. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3766-L3874` → after: `L3108-L3122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3108-L3122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3108-L3122) · [Before (L3766-L3874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3766-L3874)

```diff
-     class YV {
-       get frameId() {
-         return this._frameId
-       }
-       get isWebGPU() {
-         return this._isWebGPU
-       }
-       _getShaderProcessor(VV) {
-         return this._shaderProcessor
-       }
-       _resetAlphaMode() {
-         this._alphaMode.fill(-1), this._alphaEquation.fill(-1)
-       }
-       get shaderPlatformName() {
-         return this._shaderPlatformName
-       }
- ... (93 more removed lines; see GitHub link above)
+ 
+     function QG(ii) {
+       let ui = cl(ii);
+       return ui = `${ui} ${zG(ii)}`.trim(), XG(ui) ? ui : ""
+     }
+ 
+     function zG(ii) {
+       let ui = "";
+       return ii && ii.childNodes && ii.childNodes.length && xm(ii.childNodes, (function(ii) {
+         var Ui;
+         if (ii && "span" === (null === (Ui = ii.tagName) || void 0 === Ui ? void 0 : Ui.toLowerCase())) try {
+           const Ui = cl(ii);
+           ui = `${ui} ${Ui}`.trim(), ii.childNodes && ii.childNodes.length && (ui = `${ui} ${zG(ii)}`.trim())
+         } catch (ii) {
+           cm.error("[AutoCapture]", ii)
```

#### 166. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3876` → after: `L3124-L3145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3124-L3145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3124-L3145) · [Before (L3876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3876)

```diff
-         return this._emptyCubeTexture
+       })), ui
+     }
+ 
+     function YG(ii) {
+       return ii.replace(/"|\\"/g, '\\"')
+     }
+ 
+     function dG(ii) {
+       const ui = ii.attr__class;
+       if (ui) return OU(ui) ? ui : fl(ui)
+     }
+     const sG = om("[Dead Clicks]"),
+       OG = () => !0,
+       tG = ii => {
+         var ui;
+         const Ui = !!(null === (ui = ii.instance.persistence) || void 0 === ui ? void 0 : ui.get_property(Fi)),
+ ... (6 more added lines; see GitHub link above)
```

#### 167. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3878-L3879` → after: `L3147-L3166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3147-L3166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3147-L3166) · [Before (L3878-L3879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3878-L3879)

```diff
-       set framebufferDimensionsObject(VV) {
-         this._framebufferDimensionsObject = VV
+       constructor(ii, ui, Ui) {
+         this.instance = ii, this.isEnabled = ui, this.onCapture = Ui, this.startIfEnabledOrStop()
+       }
+       onRemoteConfig(ii) {
+         if (!ii.ok) return;
+         const ui = ii.config;
+         "captureDeadClicks" in ui && (this.instance.persistence && this.instance.persistence.register({
+           [Fi]: ui.captureDeadClicks
+         }), this.startIfEnabledOrStop())
+       }
+       startIfEnabledOrStop() {
+         this.isEnabled(this) ? this._loadScript((() => {
+           this._start()
+         })) : this.stop()
+       }
+       _loadScript(ii) {
+ ... (4 more added lines; see GitHub link above)
```

#### 168. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3881-L3882` → after: `L3168-L3175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3168-L3175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3168-L3175) · [Before (L3881-L3882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3881-L3882)

```diff
-       get activeRenderLoops() {
-         return this._activeRenderLoops
+       _start() {
+         var ii;
+         if (uU) {
+           if (!this._lazyLoadedDeadClicksAutocapture && (null === (ii = IU.__PosthogExtensions__) || void 0 === ii ? void 0 : ii.initDeadClicksAutocapture)) {
+             const ii = TU(this.instance.config.capture_dead_clicks) ? sR({}, this.instance.config.capture_dead_clicks) : {};
+             ii.__onCapture = this.onCapture, this.onCapture && (ii.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = IU.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, ii), this._lazyLoadedDeadClicksAutocapture.start(uU), sG.info("starting...")
+           }
+         } else sG.error("`document` not found. Cannot start.")
```

#### 169. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3884-L3887` → after: `L3177-L3178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3177-L3178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3177-L3178) · [Before (L3884-L3887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3884-L3887)

```diff
-       stopRenderLoop(VV) {
-         if (!VV) return this._activeRenderLoops.length = 0, void this._cancelFrame();
-         const GV = this._activeRenderLoops.indexOf(VV);
-         GV >= 0 && (this._activeRenderLoops.splice(GV, 1), 0 == this._activeRenderLoops.length && this._cancelFrame())
+       stop() {
+         this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, sG.info("stopping..."))
```

#### 170. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3889-L3896` → after: `L3180-L3305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3180-L3305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3180-L3305) · [Before (L3889-L3896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3889-L3896)

```diff
-       _cancelFrame() {
-         if (this.customAnimationFrameRequester) {
-           if (0 !== this._frameHandler) {
-             this._frameHandler = 0;
-             const {
-               cancelAnimationFrame: VV
-             } = this.customAnimationFrameRequester;
-             VV && VV(this.customAnimationFrameRequester.WFV), delete this.customAnimationFrameRequester.WFV
+     };
+     const qG = om("[SegmentIntegration]");
+ 
+     function hG(ii, ui) {
+       let Ui = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+       const ei = ii.config.segment;
+       if (!ei) return ui();
+       const {
+         analytics: Ri,
+         filterProperties: Wi
+       } = (ii => tU(ii.register))(mi = ei) ? {
+         analytics: mi
+       } : mi;
+       var mi;
+       ! function(ii, ui, Ui, ei) {
+         const Ri = ui => {
+ ... (110 more added lines; see GitHub link above)
```

#### 171. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3908-L3929` → after: `L3308-L3320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3308-L3320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3308-L3320) · [Before (L3908-L3929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3908-L3929)

```diff
-       }
-       vFV() {
-         this.onBeginFrameObservable.notifyObservers(this)
-       }
-       rX() {
-         this._frameId++, this.onEndFrameObservable.notifyObservers(this)
-       }
-       get maxFPS() {
-         return this._maxFPS
-       }
-       set maxFPS(VV) {
-         this._maxFPS = VV, void 0 !== VV && (this._minFrameTime = VV <= 0 ? Number.MAX_VALUE : 1e3 / VV)
-       }
-       _isOverFrameTime(VV) {
-         if (!VV || void 0 === this._maxFPS) return !1;
-         const GV = VV - this._lastFrameTime;
- ... (6 more removed lines; see GitHub link above)
+       },
+       jG = class {
+         constructor(ii) {
+           this._onSessionIdChange = (ii, ui, Ui) => {
+             Ui && (Ui.noSessionId || Ui.activityTimeout || Ui.sessionPastMaximumLength || Ui.crossTabAdoption) && (cm.info("[PageViewManager] Session rotated, clearing pageview state", {
+               sessionId: ii,
+               changeReason: Ui
+             }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
+           }, this._instance = ii, this._setupSessionRotationHandler()
+         }
+         _setupSessionRotationHandler() {
+           var ii;
+           this._unsubscribeSessionId = null === (ii = this._instance.sessionManager) || void 0 === ii ? void 0 : ii.onSessionId(this._onSessionIdChange)
```

#### 172. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3931-L3937` → after: `L3322-L3324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3322-L3324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3322-L3324) · [Before (L3931-L3937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3931-L3937)

```diff
-       }
-       _renderLoop(VV) {
-         this._processFrame(VV), this._activeRenderLoops.length > 0 && 0 === this._frameHandler && this._queueNewFrameForRenderLoop()
-       }
-       _renderFrame() {
-         for (let VV = 0; VV < this._activeRenderLoops.length; VV++) {
-           (0, this._activeRenderLoops[VV])()
+         destroy() {
+           var ii;
+           null === (ii = this._unsubscribeSessionId) || void 0 === ii || ii.call(this), this._unsubscribeSessionId = void 0
```

#### 173. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3939-L4048` → after: `L3326-L3348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3326-L3348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3326-L3348) · [Before (L3939-L4048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L3939-L4048)

```diff
-       }
-       _renderViews() {
-         return !1
-       }
-       _queueNewFrame(VV, GV) {
-         return gV(VV, GV)
-       }
-       _queueNewFrameForRenderLoop() {
-         this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.WFV = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester. … [truncated]
-       }
-       runRenderLoop(VV) {
-         -1 === this._activeRenderLoops.indexOf(VV) && (this._activeRenderLoops.push(VV), 1 === this._activeRenderLoops.length && 0 === this._frameHandler && this._queueNewFrameForRenderLoop())
-       }
-       getDepthBuffer() {
-         return this._depthCullingState.depthTest
-       }
- ... (94 more removed lines; see GitHub link above)
+         doPageView(ii, ui) {
+           var Ui;
+           const ei = this._previousPageViewProperties(ii, ui);
+           return this._currentPageview = {
+             pathname: null !== (Ui = null == Lu ? void 0 : Lu.location.pathname) && void 0 !== Ui ? Ui : "",
+             pageViewId: ui,
+             timestamp: ii
+           }, this._instance.scrollManager.resetContext(), ei
+         }
+         doPageLeave(ii) {
+           var ui;
+           return this._previousPageViewProperties(ii, null === (ui = this._currentPageview) || void 0 === ui ? void 0 : ui.pageViewId)
+         }
+         doEvent() {
+           var ii;
+           return {
+ ... (7 more added lines; see GitHub link above)
```

#### 174. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4050-L4070` → after: `L3350-L3352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3350-L3352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3350-L3352) · [Before (L4050-L4070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4050-L4070)

```diff
-           if (XV) {
-             const VV = async VV => {
-               try {
-                 await GV(VV)
-               } catch (FV) {
-                 BV("Failed to parse texture data", FV)
-               }
-             };
-             XV instanceof ArrayBuffer ? VV(new Uint8Array(XV)) : ArrayBuffer.isView(XV) ? VV(XV) : yV && yV("Unable to load: only ArrayBuffer or ArrayBufferView is supported", null)
-           } else this._loadFile(VV, (async VV => {
-             try {
-               await GV(new Uint8Array(VV))
-             } catch (FV) {
-               BV("Failed to parse texture data", FV)
-             }
-           }), void 0, kV ? kV.offlineProvider : void 0, !0, ((VV, GV) => {
- ... (5 more removed lines; see GitHub link above)
+           let ei = {
+             $pageview_id: ui,
+             $prev_pageview_id: Ui.pageViewId
```

#### 175. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4072-L4076` → after: `L3354-L3382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3354-L3382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3354-L3382) · [Before (L4072-L4076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4072-L4076)

```diff
-           !oV || tV ? XV && ("string" === typeof XV.decoding || XV.close) ? FV(XV) : YV._FileToolsLoadImage(VV || "", FV, BV, kV ? kV.offlineProvider : null, eV, qV.invertY && this._features.needsInvertingBitmap ? {
-             imageOrientation: "flipY"
-           } : void 0, this) : "string" === typeof XV || XV instanceof ArrayBuffer || ArrayBuffer.isView(XV) || XV instanceof Blob ? YV._FileToolsLoadImage(XV, FV, BV, kV ? kV.offlineProvider : null, eV, qV.invertY && this._features.needsInvertingBitmap ? {
-             imageOrientation: "flipY"
-           } : void 0, this) : XV && FV(XV)
+           const Ri = this._instance.scrollManager.getContext();
+           if (Ri && !this._instance.config.disable_scroll_properties) {
+             let {
+               maxScrollHeight: ii,
+               lastScrollY: ui,
+               maxScrollY: Ui,
+               maxContentHeight: Wi,
+               lastContentY: mi,
+               maxContentY: li
+             } = Ri;
+             if (!(hU(ii) || hU(ui) || hU(Ui) || hU(Wi) || hU(mi) || hU(li))) {
+               ii = Math.ceil(ii), ui = Math.ceil(ui), Ui = Math.ceil(Ui), Wi = Math.ceil(Wi), mi = Math.ceil(mi), li = Math.ceil(li);
+               const Ri = ii > 1 ? BU(ui / ii, 0, 1, cm) : 1,
+                 Gi = ii > 1 ? BU(Ui / ii, 0, 1, cm) : 1,
+                 Ii = Wi > 1 ? BU(mi / Wi, 0, 1, cm) : 1,
+                 vi = Wi > 1 ? BU(li / Wi, 0, 1, cm) : 1;
+ ... (13 more added lines; see GitHub link above)
```

#### 176. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4078-L4277` → after: `L3384-L3629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3384-L3629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3384-L3629) · [Before (L4078-L4277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4078-L4277)

```diff
-         return qV
-       }
-       _rebuildBuffers() {
-         for (const VV of this._uniformBuffers) VV._rebuildAfterContextLost()
-       }
-       get _shouldUseHighPrecisionShader() {
-         return !(!this._caps.highPrecisionShaderSupported || !this._highPrecisionShadersAllowed)
-       }
-       getHostDocument() {
-         return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, RV.e)() ? document : null
-       }
-       getLoadedTexturesCache() {
-         return this._internalTexturesCache
-       }
-       clearInternalTexturesCache() {
-         this._internalTexturesCache.length = 0
- ... (184 more removed lines; see GitHub link above)
+       };
+     const nG = ["flags", "surveys"],
+       VG = {
+         [ti]: {
+           exposure: "hidden"
+         },
+         [ri]: {
+           exposure: "hidden"
+         },
+         [ki]: {
+           exposure: "hidden"
+         },
+         [Ei]: {
+           exposure: "hidden"
+         },
+         [ni]: {
+ ... (230 more added lines; see GitHub link above)
```

#### 177. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4279-L4281` → after: `L3631-L3654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3631-L3654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3631-L3654) · [Before (L4279-L4281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4279-L4281)

```diff
-       }
-       static GetCompatibleTextureLoader(VV, GV) {
-         return null
+       },
+       HG = [
+         ["$posthog_sr_group_event_trigger_", {
+           exposure: "hidden"
+         }],
+         ["$posthog_sr_group_url_trigger_", {
+           exposure: "hidden"
+         }],
+         ["$posthog_sr_group_sampling_", {
+           exposure: "hidden"
+         }]
+       ],
+       EG = ii => {
+         const ui = VG[ii];
+         if (ui) return ui;
+         for (const [Ui, ei] of HG)
+ ... (8 more added lines; see GitHub link above)
```

#### 178. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4284-L4304` → after: `L3657-L3669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3657-L3669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3657-L3669) · [Before (L4284-L4304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4284-L4304)

```diff
-     YV._RenderPassIdCounter = 0, YV._RescalePostProcessFactory = null, YV.CollisionsEpsilon = .001, YV.QueueNewFrame = gV
-   },
-   43308: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => tV
-     });
-     var kV = FV(43315),
-       iV = FV(43321),
-       lV = FV(43328),
-       fV = FV(43402);
-     class KV {
-       constructor() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 30;
-         this._enabled = !0, this._rollingFrameTime = new yV(VV)
-       }
-       sampleFrame() {
- ... (5 more removed lines; see GitHub link above)
+     const NG = () => {
+         try {
+           return "u" > typeof window && !1 !== window.navigator.onLine
+         } catch (ei) {
+           return !1
+         }
+       },
+       yG = (ii, ui) => ii >= ui && NG(),
+       KG = (ii, ui, Ui, ei) => {
+         if (0 === ii) {
+           if (NG()) {
+             const ii = ui + 1;
+             return ii === Ui && ei(), ii
```

#### 179. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4306` → after: `L3671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3671) · [Before (L4306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4306)

```diff
-           this._lastFrameTimeMs = VV
+           return ui
```

#### 180. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4308-L4384` → after: `L3673-L3675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3673-L3675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3673-L3675) · [Before (L4308-L4384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4308-L4384)

```diff
-       }
-       get averageFrameTime() {
-         return this._rollingFrameTime.average
-       }
-       get averageFrameTimeVariance() {
-         return this._rollingFrameTime.variance
-       }
-       get instantaneousFrameTime() {
-         return this._rollingFrameTime.history(0)
-       }
-       get averageFPS() {
-         return 1e3 / this._rollingFrameTime.average
-       }
-       get instantaneousFPS() {
-         const VV = this._rollingFrameTime.history(0);
-         return 0 === VV ? 0 : 1e3 / VV
- ... (61 more removed lines; see GitHub link above)
+         return 0
+       },
+       cG = (ii, ui) => {
```

#### 181. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4386-L4388` → after: `L3677-L3683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3677-L3683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3677-L3683) · [Before (L4386-L4388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4386-L4388)

```diff
-           lV = FV.getBoundingClientRect().top - GV.getBoundingClientRect().top, FV.style.verticalAlign = "baseline", iV = FV.getBoundingClientRect().top - GV.getBoundingClientRect().top
-         } finally {
-           document.body.removeChild(kV)
+           let Ui;
+           return JSON.stringify(ii, ((ii, ui) => {
+             var ei;
+             return KU(ui) ? (null !== (ei = Ui) && void 0 !== ei || (Ui = new WeakMap), Ui.has(ui) || Ui.set(ui, Jm(ui)), Ui.get(ui)) : "bigint" == typeof ui ? ui.toString() : ui
+           }), ui)
+         } catch (ui) {
+           return zU(ii)
```

#### 182. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4390-L4418` → after: `L3685-L3698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3685-L3698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3685-L3698) · [Before (L4390-L4418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4390-L4418)

```diff
-         const fV = {
-           ascent: iV,
-           height: lV,
-           descent: lV - iV
-         };
-         return RV(fV) ? fV : null
-       }(VV);
-       if (GV) return GV;
-       const FV = function(VV) {
-         let GV = null;
-         try {
-           "undefined" !== typeof OffscreenCanvas ? GV = new OffscreenCanvas(64, 64) : (0, LV.e)() && "function" === typeof document.createElement && (GV = document.createElement("canvas"), GV.width = 64, GV.height = 64);
-           const FV = GV?.getContext("2d");
-           if (!FV) return null;
-           FV.font = VV;
-           const kV = FV.measureText("Hg"),
- ... (13 more removed lines; see GitHub link above)
+       },
+       oG = ii => {
+         const ui = null == uU ? void 0 : uU.createElement("a");
+         return hU(ui) ? null : (ui.href = ii, ui)
+       },
+       FG = function(ii, ui) {
+         const Ui = ((ii.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
+         let ei;
+         for (let Ri = 0; Ui.length > Ri; Ri++) {
+           const ii = Ui[Ri].split("=");
+           if (ii[0] === ui) {
+             ei = ii;
+             break
+           }
```

#### 183. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4420-L4431` → after: `L3700-L3722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3700-L3722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3700-L3722) · [Before (L4420-L4431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4420-L4431)

```diff
-       }(VV);
-       return FV || function(VV) {
-         const GV = Math.max(1, function(VV) {
-             const GV = /(?:^|\s)([0-9]+(?:\.[0-9]+)?)px(?:\/|\s|$)/.exec(String(VV || ""));
-             return GV ? Number(GV[1]) : 16
-           }(VV)),
-           FV = .8 * GV,
-           kV = .2 * GV;
-         return {
-           ascent: FV,
-           height: FV + kV,
-           descent: kV
+         if (!OU(ei) || 2 > ei.length) return "";
+         {
+           let ii = ei[1];
+           try {
+             ii = decodeURIComponent(ii)
+           } catch (ui) {
+             cm.error("Skipping decoding for malformed query param: " + ii)
+           }
+           return ii.replace(/\+/g, " ")
+         }
+       },
+       xG = function(ii, ui, Ui) {
+         if (!ii || !ui || !ui.length) return ii;
+         const ei = ii.split("#"),
+           Ri = ei[1],
+           Wi = (ei[0] || "").split("?"),
+ ... (7 more added lines; see GitHub link above)
```

#### 184. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4433` → after: `L3724-L3747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3724-L3747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3724-L3747) · [Before (L4433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4433)

```diff
-       }(VV)
+         let vi = li;
+         return null != mi && (vi += "?" + Ii.join("&")), null != Ri && (vi += "#" + Ri), vi
+       },
+       aG = function(ii, ui) {
+         const Ui = ii.match(new RegExp(ui + "=([^&]*)"));
+         return Ui ? Ui[1] : null
+       },
+       AG = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
+       MG = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...AG],
+       bG = "<masked>",
+       JG = ["li_fat_id"];
+ 
+     function wG(ii, ui, Ui) {
+       if (!uU) return {};
+       const ei = ui ? [...AG, ...Ui || []] : [],
+         Ri = BG(xG(uU.URL, ei, bG), ii),
+ ... (8 more added lines; see GitHub link above)
```

#### 185. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4436-L4437` → after: `L3750-L3756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3750-L3756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3750-L3756) · [Before (L4436-L4437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4436-L4437)

```diff
-     function RV(VV) {
-       return Number.isFinite(VV.ascent) && Number.isFinite(VV.height) && Number.isFinite(VV.descent) && VV.height > 0
+     function BG(ii, ui) {
+       const Ui = MG.concat(ui || []),
+         ei = {};
+       return xm(Ui, (function(ui) {
+         const Ui = FG(ii, ui);
+         ei[ui] = Ui || null
+       })), ei
```

#### 186. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4441-L4445` → after: `L3760-L3768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3760-L3768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3760-L3768) · [Before (L4441-L4445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4441-L4445)

```diff
-       if (VV.requestPointerLock) {
-         const GV = VV.requestPointerLock();
-         GV instanceof Promise ? GV.then((() => {
-           VV.focus()
-         })).catch((() => {})) : VV.focus()
+       const ui = function(ii) {
+           return ii ? 0 === ii.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === ii.search("https?://(.*)bing.com") ? "bing" : 0 === ii.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === ii.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
+         }(ii),
+         Ui = "yahoo" != ui ? "q" : "p",
+         ei = {};
+       if (!kU(ui)) {
+         ei.$search_engine = ui;
+         const ii = uU ? FG(uU.referrer, Ui) : "";
+         ii.length && (ei.ph_keyword = ii)
```

#### 187. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4453-L4467` → after: `L3774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3774) · [Before (L4453-L4467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4453-L4467)

```diff
-       wV || (wV = !0, MV.e.prototype.getInputElement = function() {
-         return this._renderingCanvas
-       }, MV.e.prototype.getRenderingCanvasClientRect = function() {
-         return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
-       }, MV.e.prototype.getInputElementClientRect = function() {
-         return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
-       }, MV.e.prototype.getAspectRatio = function(VV) {
-         let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         const FV = VV.viewport;
-         return this.getRenderWidth(GV) * FV.width / (this.getRenderHeight(GV) * FV.height)
-       }, MV.e.prototype.getScreenAspectRatio = function() {
-         return this.getRenderWidth(!0) / this.getRenderHeight(!0)
-       }, MV.e.prototype._verifyPointerLock = function() {
-         this._onPointerLockChange?.()
-       })
+       return navigator.language || navigator.userLanguage
```

#### 188. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4469-L4481` → after: `L3776-L3794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3776-L3794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3776-L3794) · [Before (L4469-L4481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4469-L4481)

```diff
-     var OV = FV(43448);
-     class tV extends lV.ThinEngine {
-       static get NpmPackage() {
-         return MV.e.NpmPackage
-       }
-       static get Version() {
-         return MV.e.Version
-       }
-       static get Instances() {
-         return iV.e.Instances
-       }
-       static get LastCreatedEngine() {
-         return iV.e.LastCreatedEngine
+ 
+     function CG() {
+       const ii = LG();
+       return "string" == typeof ii ? ii.split("-")[0] : void 0
+     }
+     const iI = "$direct";
+ 
+     function uI() {
+       return (null == uU ? void 0 : uU.referrer) || iI
+     }
+ 
+     function UI(ii, ui) {
+       let Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const ei = ii ? [...AG, ...ui || []] : [],
+         Ri = Ui ? PR(null == UU ? void 0 : UU.href) : null == UU ? void 0 : UU.href,
+         Wi = null == Ri ? void 0 : Ri.substring(0, 1e3);
+ ... (3 more added lines; see GitHub link above)
```

#### 189. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4483-L4484` → after: `L3796-L3813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3796-L3813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3796-L3813) · [Before (L4483-L4484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4483-L4484)

```diff
-       static get LastCreatedScene() {
-         return iV.e.LastCreatedScene
+     }
+ 
+     function eI(ii) {
+       let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       var Ui;
+       const {
+         r: ei,
+         u: Ri
+       } = ii, Wi = ui ? PR(Ri) : Ri, mi = {
+         $referrer: ei,
+         $referring_domain: null == ei ? void 0 : ei == iI ? iI : null === (Ui = oG(ei)) || void 0 === Ui ? void 0 : Ui.host
+       };
+       if (Wi) {
+         mi.$current_url = Wi;
+         const ii = oG(Wi);
+         mi.$host = null == ii ? void 0 : ii.host, mi.$pathname = null == ii ? void 0 : ii.pathname;
+ ... (2 more added lines; see GitHub link above)
```

#### 190. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4486-L4487` → after: `L3815-L3817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3815-L3817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3815-L3817) · [Before (L4486-L4487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4486-L4487)

```diff
-       static DefaultLoadingScreenFactory(VV) {
-         return MV.e.DefaultLoadingScreenFactory(VV)
+       if (ei) {
+         const ii = pG(ei);
+         am(mi, ii)
```

#### 191. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4489-L4490` → after: `L3819-L3826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3819-L3826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3819-L3826) · [Before (L4489-L4490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4489-L4490)

```diff
-       get _supportsHardwareTextureRescaling() {
-         return !!tV._RescalePostProcessFactory
+       return mi
+     }
+ 
+     function RI() {
+       try {
+         return (new Date).getTimezoneOffset()
+       } catch (ei) {
+         return
```

#### 192. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4492-L4493` → after: `L3828-L3900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3828-L3900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3828-L3900) · [Before (L4492-L4493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4492-L4493)

```diff
-       _measureFps() {
-         this._performanceMonitor.sampleFrame(), this._fps = this._performanceMonitor.averageFPS, this._deltaTime = this._performanceMonitor.instantaneousFrameTime || 0
+     }
+     const WI = {
+         flags: vi,
+         surveys: Iu
+       },
+       mI = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
+       lI = ii => `${ii}_cookie_identity_change_pending`,
+       GI = ii => {
+         let ui = "",
+           Ui = 0;
+         for (const ei of ii) {
+           const ii = encodeURIComponent(JSON.stringify(ei).slice(1, -1)).length;
+           if (Ui + ii > 1e3) break;
+           ui += ei, Ui += ii
+         }
+         return ui
+ ... (57 more added lines; see GitHub link above)
```

#### 193. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4495-L4496` → after: `L3902-L3903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3902-L3903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3902-L3903) · [Before (L4495-L4496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4495-L4496)

```diff
-       get performanceMonitor() {
-         return this._performanceMonitor
+       onCrossTabFeatureFlagChange(ii) {
+         return this._crossTabFeatureFlagHandlers.add(ii), () => this._crossTabFeatureFlagHandlers.delete(ii)
```

#### 194. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4498-L4552` → after: `L3905-L3906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3905-L3906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3905-L3906) · [Before (L4498-L4552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4498-L4552)

```diff
-       constructor(VV, GV, FV) {
-         let kV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         oV(), (0, OV.b)(), super(VV, GV, FV, kV), this._performanceMonitor = new KV, this._drawCalls = new gV.b, VV && (this._features.supportRenderPasses = !0)
-       }
-       _initGLContext() {
-         super._initGLContext(), this._rescalePostProcess = null
-       }
-       _sharedInit(VV) {
-         super._sharedInit(VV),
-           function(VV, GV, FV) {
-             VV._onCanvasFocus = () => {
-               VV.onCanvasFocusObservable.notifyObservers(VV)
-             }, VV._onCanvasBlur = () => {
-               VV.onCanvasBlurObservable.notifyObservers(VV)
-             }, VV._onCanvasContextMenu = GV => {
-               VV.disableContextMenu && GV.preventDefault()
- ... (39 more removed lines; see GitHub link above)
+       destroy() {
+         this._onStorage && Lu && (Lu.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
```

#### 195. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4554-L4555` → after: `L3908-L3923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3908-L3923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3908-L3923) · [Before (L4554-L4555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4554-L4555)

```diff
-       switchFullscreen(VV) {
-         this.isFullscreen ? this.exitFullscreen() : this.enterFullscreen(VV)
+       _syncCrossTabFeatureFlagProperties(ii, ui) {
+         let Ui, ei, Ri = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         if (this._disabled) return !1;
+         try {
+           if (ei = Pl._get(ii), kU(ei)) {
+             const ii = this._slotWriteState(ui);
+             return ii.storageValue = null, ui !== II && (ii.persisted = !1), !1
+           }
+           Ui = XI(ei)
+         } catch (ii) {
+           return !1
+         }
+         const Wi = ui === II ? Ui : Pl._parse(this._name);
+         if (Wi && this._hasCrossTabFeatureFlagIdentityMismatch(Wi)) return !1;
+         const mi = this._mergeCrossTabFeatureFlagProperties(Ui, ui, Ri);
+         return ui === II && this._splitStorage && !ZI(this._partitionProps().main, Ui) || this._rememberCrossTabStorageFingerprint(Ui, ui, !0, ei), mi
```

#### 196. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4557-L4561` → after: `L3925-L3928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3925-L3928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3925-L3928) · [Before (L4557-L4561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4557-L4561)

```diff
-       enterFullscreen(VV) {
-         this.isFullscreen || (this._pointerLockRequested = VV, this._renderingCanvas && function(VV) {
-           const GV = VV.requestFullscreen || VV.webkitRequestFullscreen;
-           GV && GV.call(VV)
-         }(this._renderingCanvas))
+       _hasCrossTabFeatureFlagIdentityMismatch(ii) {
+         const ui = this.props[Ti],
+           Ui = ii[Ti];
+         return !hU(ui) && !hU(Ui) && ui !== Ui
```

#### 197. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4563-L4567` → after: `L3930-L3937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3930-L3937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3930-L3937) · [Before (L4563-L4567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4563-L4567)

```diff
-       exitFullscreen() {
-         this.isFullscreen && function() {
-           const VV = document;
-           document.exitFullscreen ? document.exitFullscreen() : VV.webkitCancelFullScreen && VV.webkitCancelFullScreen()
-         }()
+       _rememberCrossTabStorageFingerprint(ii, ui, Ui, ei) {
+         const Ri = this._slotWriteState(ui);
+         Ri.storageValue = ei, ui !== II && (Ri.persisted = Ui);
+         try {
+           Ri.fingerprint = this._entryFingerprint(ii, ui)
+         } catch (ii) {
+           Ri.fingerprint = void 0
+         }
```

#### 198. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4569-L4570` → after: `L3939-L3979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3939-L3979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3939-L3979) · [Before (L4569-L4570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4569-L4570)

```diff
-       setDitheringState(VV) {
-         VV ? this._gl.enable(this._gl.DITHER) : this._gl.disable(this._gl.DITHER)
+       _mergeCrossTabFeatureFlagProperties(ii, ui, Ui) {
+         let ei = !1;
+         return vI.forEach((Ui => {
+           var Ri;
+           const Wi = null === (Ri = EG(Ui)) || void 0 === Ri ? void 0 : Ri.storageGroup;
+           if (ui === II && this._splitStorage && Wi || ui !== II && Wi !== ui) return;
+           const mi = Ui in ii,
+             li = this._mergePendingCrossTabFeatureFlagChanges(Ui, mi ? ii[Ui] : void 0),
+             Gi = this._pendingCrossTabFeatureFlagChanges.has(Ui) ? Ui in this.props : mi;
+           Gi === Ui in this.props && ZI(li, this.props[Ui]) || (Gi ? this._setProp(Ui, li, !1) : this._deleteProp(Ui, !1), ei = !0)
+         })), ei && Ui && this._crossTabFeatureFlagHandlers.forEach((ii => ii())), ei
+       }
+       _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
+         if (!this._splitStorageEligible) return !1;
+         try {
+           this._crossTabFeatureFlagIdentityMismatch = !1;
+ ... (25 more added lines; see GitHub link above)
```

#### 199. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4572-L4573` → after: `L3981-L3984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3981-L3984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3981-L3984) · [Before (L4572-L4573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4572-L4573)

```diff
-       setRasterizerState(VV) {
-         VV ? this._gl.disable(this._gl.RASTERIZER_DISCARD) : this._gl.enable(this._gl.RASTERIZER_DISCARD)
+       _setCrossTabFeatureFlagChangesPending(ii, ui) {
+         this._pendingCrossTabFeatureFlagChanges.set(ii, ui);
+         const Ui = EG(ii);
+         (null == Ui ? void 0 : Ui.volatile) || (this._slotWriteState((this._splitStorage ? null == Ui ? void 0 : Ui.storageGroup : void 0) || II).fingerprint = void 0, this._markGroupDirty(ii))
```

#### 200. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4575-L4577` → after: `L3986-L3987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3986-L3987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3986-L3987) · [Before (L4575-L4577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4575-L4577)

```diff
-       setDirectViewport(VV, GV, FV, kV) {
-         const iV = this._cachedViewport;
-         return this._cachedViewport = null, this._viewport(VV, GV, FV, kV), iV
+       _markAllCrossTabFeatureFlagChangesPending() {
+         vI.forEach((ii => this._pendingCrossTabFeatureFlagChanges.set(ii, !0)))
```

#### 201. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4579-L4580` → after: `L3989-L4004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3989-L4004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3989-L4004) · [Before (L4579-L4580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4579-L4580)

```diff
-       scissorClear(VV, GV, FV, kV, iV) {
-         this.enableScissor(VV, GV, FV, kV), this.clear(iV, !0, !0, !0), this.disableScissor()
+       _markLoadedCrossTabFeatureFlagChangesPending() {
+         if (this._splitStorageEligible) try {
+           const ii = Pl._get(this._name),
+             ui = XI(ii);
+           this._slotWriteState(II).storageValue = ii, vI.forEach((ii => {
+             var Ui;
+             const ei = this._splitStorage ? null === (Ui = EG(ii)) || void 0 === Ui ? void 0 : Ui.storageGroup : void 0,
+               Ri = ei ? Pl._get(this._groupEntryName(ei)) : null;
+             if (ei) {
+               const ii = this._slotWriteState(ei);
+               ii.storageValue = Ri, ii.persisted = !kU(Ri)
+             }
+             const Wi = ei && !kU(Ri) ? XI(Ri) : ui;
+             ii in this.props ? this._markPendingCrossTabFeatureFlagChanges(ii, Wi[ii], this.props[ii]) : ii in Wi && this._setCrossTabFeatureFlagChangesPending(ii, !0)
+           }))
+         } catch (ei) {}
```

#### 202. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4582-L4584` → after: `L4006-L4019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4006-L4019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4006-L4019) · [Before (L4582-L4584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4582-L4584)

```diff
-       getVertexShaderSource(VV) {
-         const GV = this._gl.getAttachedShaders(VV);
-         return GV ? this._gl.getShaderSource(GV[0]) : null
+       _mergePendingCrossTabFeatureFlagChanges(ii, ui) {
+         const Ui = this._pendingCrossTabFeatureFlagChanges.get(ii);
+         if (!Ui) return ui;
+         if (!0 === Ui) return this.props[ii];
+         if ("$active_feature_flags" === ii) {
+           const ei = new Set(OU(ui) ? ui : []),
+             Ri = new Set(OU(this.props[ii]) ? this.props[ii] : []);
+           return Ui.forEach((ii => Ri.has(ii) ? ei.add(ii) : ei.delete(ii))), Array.from(ei)
+         }
+         const ei = TU(ui) ? sR({}, ui) : {},
+           Ri = TU(this.props[ii]) ? this.props[ii] : {};
+         return Ui.forEach((ii => {
+           ii in Ri ? ei[ii] = Ri[ii] : delete ei[ii]
+         })), ei
```

#### 203. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4586-L4588` → after: `L4021-L4056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4021-L4056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4021-L4056) · [Before (L4586-L4588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4586-L4588)

```diff
-       getFragmentShaderSource(VV) {
-         const GV = this._gl.getAttachedShaders(VV);
-         return GV ? this._gl.getShaderSource(GV[1]) : null
+       _markPendingCrossTabFeatureFlagChanges(ii, ui, Ui) {
+         if (!SI(ii)) return;
+         const ei = this._pendingCrossTabFeatureFlagChanges.get(ii);
+         if (!0 === ei) return;
+         let Ri = ui;
+         if (this._splitStorageEligible) try {
+           var Wi;
+           const ui = this._splitStorage ? null === (Wi = EG(ii)) || void 0 === Wi ? void 0 : Wi.storageGroup : void 0,
+             Ui = ui ? this._groupEntryName(ui) : this._name;
+           Ri = XI(Pl._get(Ui))[ii]
+         } catch (ii) {}
+         const mi = new Set(ei || []);
+         if ("$active_feature_flags" === ii) {
+           if (!hU(ui) && !OU(ui) || !hU(Ri) && !OU(Ri) || !OU(Ui)) return void this._setCrossTabFeatureFlagChangesPending(ii, !0);
+           const ei = new Set(ui || []),
+             Wi = new Set(Ri || []),
+ ... (20 more added lines; see GitHub link above)
```

#### 204. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4590-L4591` → after: `L4058-L4074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4058-L4074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4058-L4074) · [Before (L4590-L4591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4590-L4591)

```diff
-       set framebufferDimensionsObject(VV) {
-         this._framebufferDimensionsObject = VV, this._framebufferDimensionsObject && this.onResizeObservable.notifyObservers(this)
+       _saveDebounceMs() {
+         var ii;
+         const ui = null === (ii = this._config) || void 0 === ii ? void 0 : ii.persistence_save_debounce_ms;
+         return nU(ui) && ui > 0 ? ui : 0
+       }
+       _rememberCurrentCookieProperties(ii) {
+         if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
+           if (ii) try {
+             const ui = Yl(ii, this._config.cookie_persisted_properties || []),
+               Ui = sl(ui, this._config.cookie_persisted_properties || []),
+               ei = JSON.stringify(ui) + "|" + JSON.stringify(Ui),
+               Ri = vl._get(this._name) || void 0;
+             Ri && tl(this._name, Ri) === ei && (this._lastSeenCookiePropertiesFingerprint = ei, this._lastSeenMainCookieValue = Ri)
+           } catch (ii) {} else try {
+             const ii = vl._get(this._name) || void 0;
+             this._lastSeenCookiePropertiesFingerprint = ii ? tl(this._name, ii) : void 0, this._lastSeenMainCookieValue = ii
+ ... (1 more added lines; see GitHub link above)
```

#### 205. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4593-L4596` → after: `L4076-L4077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4076-L4077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4076-L4077) · [Before (L4593-L4596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4593-L4596)

```diff
-       _rebuildBuffers() {
-         for (const VV of this.scenes) VV.resetCachedMaterial(), VV._rebuildGeometries();
-         for (const VV of this._virtualScenes) VV.resetCachedMaterial(), VV._rebuildGeometries();
-         super._rebuildBuffers()
+       syncCookieProperties() {
+         return this._syncCookieProperties(this._config)
```

#### 206. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4598-L4599` → after: `L4079-L4127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4079-L4127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4079-L4127) · [Before (L4598-L4599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4598-L4599)

```diff
-       getFontOffset(VV) {
-         return jV(VV)
+       _syncCookieProperties(ii) {
+         let ui, Ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (this._disabled && !Ui || this._cookieSyncSuppressed || !ii.cookieWinsOnConflict || "localstorage+cookie" !== ii.persistence.toLowerCase()) return !1;
+         try {
+           ui = vl._get(this._name) || void 0
+         } catch (ii) {}
+         if (!ui || ui === this._lastSeenMainCookieValue) return !1;
+         const ei = tl(this._name, ui);
+         let Ri;
+         try {
+           Ri = zl(JSON.parse(ui))
+         } catch (ii) {
+           return !1
+         }
+         if ((vl._get(this._name) || void 0) !== ui) return !1;
+         this._lastSeenCookiePropertiesFingerprint = ei, this._lastSeenMainCookieValue = ui;
+ ... (33 more added lines; see GitHub link above)
```

#### 207. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4601-L4602` → after: `L4129-L4130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4129-L4130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4129-L4130) · [Before (L4601-L4602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4601-L4602)

```diff
-       enterPointerlock() {
-         this._renderingCanvas && eV(this._renderingCanvas)
+       _publishSuppressedCookieSnapshot() {
+         this._cookieSyncSuppressed && (hU(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[II], this._writeNow(!0))
```

#### 208. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4604-L4605` → after: `L4132-L4138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4132-L4138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4132-L4138) · [Before (L4604-L4605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4604-L4605)

```diff
-       exitPointerlock() {
-         document.exitPointerLock && document.exitPointerLock()
+       _endCookieSyncSuppression() {
+         let ii = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         if (this._cookieSyncSuppressed) try {
+           ii ? this._publishSuppressedCookieSnapshot() : hU(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
+         } finally {
+           this._cookieSyncSuppressed = !1
+         }
```

#### 209. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4607-L4608` → after: `L4140-L4141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4140-L4141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4140-L4141) · [Before (L4607-L4608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4607-L4608)

```diff
-       vFV() {
-         this._measureFps(), super.vFV()
+       isDisabled() {
+         return !!this._disabled
```

#### 210. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4610-L4660` → after: `L4143-L4204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4143-L4204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4143-L4204) · [Before (L4610-L4660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4610-L4660)

```diff
-       _deletePipelineContext(VV) {
-         const GV = VV;
-         GV && GV.program && GV.transformFeedback && (this.deleteTransformFeedback(GV.transformFeedback), GV.transformFeedback = null), super._deletePipelineContext(VV)
-       }
-       createShaderProgram(VV, GV, FV, kV, iV) {
-         let lV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
-         iV = iV || this._gl, this.onBeforeShaderCompilationObservable.notifyObservers(this);
-         const fV = super.createShaderProgram(VV, GV, FV, kV, iV, lV);
-         return this.onAfterShaderCompilationObservable.notifyObservers(this), fV
-       }
-       _createShaderProgram(VV, GV, FV, kV) {
-         let iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
-         const lV = kV.createProgram();
-         if (VV.program = lV, !lV) throw new Error("Unable to create program");
-         if (kV.attachShader(lV, GV), kV.attachShader(lV, FV), this.SFV > 1 && iV) {
-           const GV = this.createTransformFeedback();
- ... (35 more removed lines; see GitHub link above)
+       _buildStorage(ii) {
+         -1 === mI.indexOf(ii.persistence.toLowerCase()) && (cm.critical("Unknown persistence type " + ii.persistence + "; falling back to localStorage+cookie"), ii.persistence = "localStorage+cookie");
+         const ui = function() {
+           let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
+             ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+             Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
+           const ei = [...Zl, ...ii];
+           return sR(sR({}, Pl), {}, {
+             _parse(ii) {
+               try {
+                 let Wi, mi = {};
+                 try {
+                   Wi = vl._get(ii) || void 0, mi = Wi ? zl(JSON.parse(Wi)) : {}
+                 } catch (ii) {}
+                 const li = JSON.parse(Pl._get(ii) || "{}");
+                 let Gi;
+ ... (46 more added lines; see GitHub link above)
```

#### 211. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4662-L4664` → after: `L4206-L4245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4206-L4245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4206-L4245) · [Before (L4662-L4664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4662-L4664)

```diff
-             KV = this._rescalePostProcess.getEffect();
-           KV ? KV.executeWhenCompiled(fV) : this._rescalePostProcess.onEffectCreatedObservable.addOnce((VV => {
-             VV.executeWhenCompiled(fV)
+             _remove(ii, ui) {
+               try {
+                 null == Lu || Lu.localStorage.removeItem(ii), vl._remove(ii, ui), vl._remove(Xl(ii), ui)
+               } catch (ii) {
+                 Pl._error(ii)
+               }
+             }
+           })
+         }(ii.cookie_persisted_properties || [], ii.cookieWinsOnConflict, (() => !!this._disabled));
+         let Ui, ei = !1,
+           Ri = !1;
+         const Wi = ii.persistence.toLowerCase();
+         return "localstorage" === Wi && Pl._is_supported() ? (Ui = Pl, Ri = !0) : "localstorage+cookie" === Wi && ui._is_supported() ? (Ui = ui, Ri = !0, ei = !0) : "sessionstorage" === Wi && gl._is_supported() ? Ui = gl : "memory" === Wi ? Ui = ql : "cookie" === Wi && vl._is_sup … [truncated]
+       }
+       _groupEntryName(ii) {
+         return `${this._name}__${ii}`
+ ... (24 more added lines; see GitHub link above)
```

#### 212. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4668-L4695` → after: `L4279-L4285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4279-L4285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4279-L4285) · [Before (L4668-L4695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4668-L4695)

```diff
-       wrapWebGLTexture(VV) {
-         let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
-           iV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           lV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
-         const fV = new XV.e(VV, this._gl),
-           KV = new kV.d(this, 15, !0);
-         return KV._hardwareTexture = fV, KV.baseWidth = iV, KV.baseHeight = lV, KV.width = iV, KV.height = lV, KV.isReady = !0, KV.useMipMaps = GV, this.updateTextureSamplingMode(FV, KV), KV
-       }
-       updateWrappedWebGLTexture(VV, GV) {
-         if (15 !== VV.source) throw new Error("updateWrappedWebGLTexture: target InternalTexture was not produced by wrapWebGLTexture.");
-         for (const kV of this._renderTargetWrapperCache)
-           if (kV.textures?.includes(VV)) {
-             if (kV.isMulti) throw new Error("updateWrappedWebGLTexture: wrapped texture is part of a multi render-target; not supported. Dispose and re-wrap.");
-             if (kV._depthStencilTexture) throw new Error("updateWrappedWebGLTexture: wrapped texture's render-target wrapper has a depth/stencil texture; not supported. Dispose and re-wrap.")
-           } VV._hardwareTexture = new XV.e(GV, this._gl), VV.isReady = !0, VV._cachedCoordinatesMode = null, VV._cachedWrapU = null, VV._cachedWrapV = null, VV._cachedWrapR = null, VV._cachedAnisotropicFilteringLevel = null;
- ... (12 more removed lines; see GitHub link above)
+       _loadGroupEntries() {
+         for (const ii of nG) {
+           const ui = Pl._parse(this._groupEntryName(ii));
+           if (ui && !qU(ui)) {
+             const Ui = this._slotWriteState(ii);
+             Ui.persisted = !0, this._mainCarriesGroupKey(ii) || (Ui.fingerprint = this._entryFingerprint(ui, ii)), this._groupEntryIsStale(ii, ui) || am(this.props, ui)
+           }
```

#### 213. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4698-L4733` → after: `L4288-L4291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4288-L4291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4288-L4291) · [Before (L4698-L4733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4698-L4733)

```diff
-       _uploadImageToTexture(VV, GV) {
-         let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         const iV = this._gl,
-           lV = this._getWebGLTextureType(VV.type),
-           fV = this._getInternalFormat(VV.format),
-           KV = this._getRGBABufferInternalSizedFormat(VV.type, fV),
-           yV = VV.isCube ? iV.TEXTURE_CUBE_MAP : iV.TEXTURE_2D;
-         this._bindTextureDirectly(yV, VV, !0), this._unpackFlipY(VV.invertY);
-         let IV = iV.TEXTURE_2D;
-         VV.isCube && (IV = iV.TEXTURE_CUBE_MAP_POSITIVE_X + FV), iV.texImage2D(IV, kV, KV, fV, lV, GV), this._bindTextureDirectly(yV, null, !0)
-       }
-       updateTextureComparisonFunction(VV, GV) {
-         if (1 === this.SFV) return void dV.e.Error("WebGL 1 does not support texture comparison.");
-         const FV = this._gl;
-         VV.isCube ? (this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, VV, !0), 0 === GV ? (FV.texParameteri(FV.TEXTURE_CUBE_MAP, FV.TEXTURE_COMPARE_FUNC, 515), FV.texParameteri(FV.TEXTURE_CUBE_MAP, FV.TEXTURE_COMPARE_MODE, FV.NONE)) : (FV.texParameteri(FV.TEXTURE_CUBE_MAP, FV … [truncated]
- ... (20 more removed lines; see GitHub link above)
+       _mainCarriesGroupKey(ii) {
+         return Object.keys(this.props).some((ui => {
+           var Ui;
+           return (null === (Ui = EG(ui)) || void 0 === Ui ? void 0 : Ui.storageGroup) === ii
```

#### 214. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4736-L4750` → after: `L4294-L4299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4294-L4299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4294-L4299) · [Before (L4736-L4750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4736-L4750)

```diff
-       _readPixelsAsync(VV, GV, FV, kV, iV, lV, fV) {
-         if (this._webGLVersion < 2) throw new Error("_readPixelsAsync only work on WebGL2+");
-         const KV = this._gl,
-           yV = KV.createBuffer();
-         KV.bindBuffer(KV.PIXEL_PACK_BUFFER, yV), KV.bufferData(KV.PIXEL_PACK_BUFFER, fV.byteLength, KV.STREAM_READ), KV.readPixels(VV, GV, FV, kV, iV, lV, 0), KV.bindBuffer(KV.PIXEL_PACK_BUFFER, null);
-         const IV = KV.fenceSync(KV.SYNC_GPU_COMMANDS_COMPLETE, 0);
-         return IV ? (KV.flush(), this._clientWaitAsync(IV, 0, 10).then((() => (KV.deleteSync(IV), KV.bindBuffer(KV.PIXEL_PACK_BUFFER, yV), KV.getBufferSubData(KV.PIXEL_PACK_BUFFER, 0, fV), KV.bindBuffer(KV.PIXEL_PACK_BUFFER, null), KV.deleteBuffer(yV), fV)))) : null
-       }
-       dispose() {
-         this.hideLoadingUI?.(), this._rescalePostProcess && this._rescalePostProcess.dispose(),
-           function(VV, GV) {
-             1 === iV.e.Instances.length && MV.e.audioEngine && (MV.e.audioEngine.dispose(), MV.e.audioEngine = null);
-             const FV = VV.getHostWindow();
-             FV && "function" === typeof FV.removeEventListener && (FV.removeEventListener("blur", VV._onBlur), FV.removeEventListener("focus", VV._onFocus)), GV && (GV.removeEventListener("focus", VV._onCanvasFocus), GV.removeEventListener("blur", VV._onCanvasBlur), GV.removeEven … [truncated]
-           }(this, this._renderingCanvas), super.dispose()
+       _groupEntryIsStale(ii, ui) {
+         const Ui = WI[ii];
+         if (!Ui) return !1;
+         const ei = ui[Ui],
+           Ri = this.props[Ui];
+         return nU(ei) && nU(Ri) && Ri > ei
```

#### 215. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4752-L4761` → after: `L4301-L4313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4301-L4313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4301-L4313) · [Before (L4752-L4761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4752-L4761)

```diff
-     }
-     tV.ALPHA_DISABLE = 0, tV.ALPHA_ADD = 1, tV.ALPHA_COMBINE = 2, tV.ALPHA_SUBTRACT = 3, tV.ALPHA_MULTIPLY = 4, tV.ALPHA_MAXIMIZED = 5, tV.ALPHA_ONEONE = 6, tV.ALPHA_PREMULTIPLIED = 7, tV.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, tV.ALPHA_INTERPOLATE = 9, tV.ALPHA_SCREENMODE = 10, tV.D … [truncated]
-     let qV = !1;
-     qV || (qV = !0, lV.ThinEngine.prototype.setAlphaMode = function(VV) {
-       let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-         FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       if (this._alphaMode[FV] === VV) {
-         if (!GV) {
-           const GV = 0 === VV;
-           this.depthCullingState.depthMask !== GV && (this.depthCullingState.depthMask = GV)
+       refreshKey(ii) {
+         var ui;
+         if (this._disabled) return;
+         if (this._metaIdentifierChangePending.has(ii)) return;
+         const Ui = this._splitStorage ? null === (ui = EG(ii)) || void 0 === ui ? void 0 : ui.storageGroup : void 0,
+           ei = Ui ? Pl._parse(this._groupEntryName(Ui)) : this.UUi._parse(this._name);
+         if (ei && ii in ei) this._setProp(ii, ei[ii], !1);
+         else {
+           if (Ui) {
+             const ui = this.UUi._parse(this._name);
+             if (ui && ii in ui) return void this._setProp(ii, ui[ii], !1)
+           }
+           this._deleteProp(ii, !1)
```

#### 216. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4765-L4800` → after: `L4316-L4321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4316-L4321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4316-L4321) · [Before (L4765-L4800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4765-L4800)

```diff
-       const kV = 0 === VV;
-       this._alphaState.setAlphaBlend(!kV, FV), this._alphaState.setAlphaMode(VV, FV), GV || (this.depthCullingState.depthMask = kV), this._alphaMode[FV] = VV
-     });
-     let AV = !1;
-     ! function() {
-       if (AV) return;
-       AV = !0;
-       const VV = new WeakMap,
-         GV = new WeakMap,
-         FV = new WeakMap,
-         kV = new WeakMap;
-       lV.ThinEngine.prototype.getAlphaToCoverage = function() {
-         return VV.get(this) ?? !1
-       }, lV.ThinEngine.prototype.setAlphaToCoverage = function(FV) {
-         (VV.get(this) !== FV || this._gl && GV.get(this) !== this._gl) && (VV.set(this, FV), this._gl && (FV ? this._gl.enable(this._gl.SAMPLE_ALPHA_TO_COVERAGE) : this._gl.disable(this._gl.SAMPLE_ALPHA_TO_COVERAGE), GV.set(this, this._gl)))
-       }, Object.defineProperty(lV.ThinEngine.prototype, "currentSampleCount", {
- ... (20 more removed lines; see GitHub link above)
+       save() {
+         if (this._disabled) return;
+         const ii = this._saveDebounceMs();
+         ii > 0 ? hU(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
+           this._pendingSaveTimer = void 0, this._writeNow()
+         }), ii)) : this._writeNow()
```

#### 217. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4802-L4813` → after: `L4323-L4324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4323-L4324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4323-L4324) · [Before (L4802-L4813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4802-L4813)

```diff
- 
-       function GV(VV) {
-         return function(GV, FV, iV, lV, fV, KV, yV, IV) {
-           let dV = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
-             XV = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
-           const MV = VV ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
-             LV = VV ? 10 : 11,
-             jV = new kV.d(this, LV);
-           jV.baseWidth = FV, jV.baseHeight = iV, jV.baseDepth = lV, jV.width = FV, jV.height = iV, jV.depth = lV, jV.format = fV, jV.type = XV, jV.generateMipMaps = KV, jV.samplingMode = IV, VV ? jV.is3D = !0 : jV.is2DArray = !0, this._doNotHandleContextLost || (jV._bufferView =  … [truncated]
-           const RV = this._getSamplingParameters(IV, KV);
-           return this._gl.texParameteri(MV, this._gl.TEXTURE_MAG_FILTER, RV.mag), this._gl.texParameteri(MV, this._gl.TEXTURE_MIN_FILTER, RV.min), KV && this._gl.generateMipmap(MV), this._bindTextureDirectly(MV, null), this._internalTexturesCache.push(jV), jV
-         }
+       flush() {
+         hU(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
```

#### 218. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4815-L4892` → after: `L4326-L4358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4326-L4358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4326-L4358) · [Before (L4815-L4892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4815-L4892)

```diff
- 
-       function FV(VV) {
-         return function(GV, FV, kV, iV) {
-           let lV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-             fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-           const KV = VV ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
-             yV = this._getWebGLTextureType(fV),
-             IV = this._getInternalFormat(kV),
-             dV = this._getRGBABufferInternalSizedFormat(fV, kV);
-           this._bindTextureDirectly(KV, GV, !0), this._unpackFlipY(void 0 === iV || !!iV), this._doNotHandleContextLost || (GV._bufferView = FV, GV.format = kV, GV.invertY = iV, GV._compression = lV), GV.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), lV && … [truncated]
-         }
-       }
-       cV || (cV = !0, lV.ThinEngine.prototype.updateRawTexture = function(VV, GV, FV, kV) {
-         let iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-           lV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
-           fV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
- ... (62 more removed lines; see GitHub link above)
+       _writeNow() {
+         let ii = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (this._disabled || this._cookieSyncSuppressed && !ii) return;
+         ii || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || PI.forEach((ii => this.refreshKey(ii))));
+         const ui = !ii && !this._storageMigrationInProgress;
+         ui || (this._crossTabFeatureFlagIdentityMismatch = !1);
+         const Ui = !!ui && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
+         if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && cm.warn("skipping persistence write because storage belongs to a different distinct ID"));
+         if (this._splitStorage) return this._writeNowSplit(), void(Ui && this._crossTabFeatureFlagHandlers.forEach((ii => ii())));
+         const ei = this._writeEntry(this.UUi, this._name, this.props, II);
+         "written" === ei && this._rememberCurrentCookieProperties(this.props), "failed" !== ei && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), Ui && this._crossTabFeatureFlagHandlers.forEach(( … [truncated]
+       }
+       _writeNowSplit() {
+         const {
+           main: ii,
+           groups: ui
+ ... (17 more added lines; see GitHub link above)
```

#### 219. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4894-L4917` → after: `L4360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4360) · [Before (L4894-L4917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4894-L4917)

```diff
-             if (!kV) return;
-             const fV = kV instanceof Promise ? await kV : kV,
-               dV = jV.width;
-             if (yV) {
-               const GV = this._getWebGLTextureType(lV);
-               let FV = this._getInternalFormat(iV);
-               const kV = this._getRGBABufferInternalSizedFormat(lV);
-               let KV = !1;
-               FV === LV.RGB && (FV = LV.RGBA, KV = !0), this._bindTextureDirectly(LV.TEXTURE_CUBE_MAP, jV, !0), this._unpackFlipY(!1);
-               const IV = yV(fV);
-               for (let iV = 0; iV < IV.length; iV++) {
-                 const fV = dV >> iV;
-                 for (let yV = 0; yV < 6; yV++) {
-                   let dV = IV[iV][yV];
-                   KV && (dV = VV(dV, fV, fV, lV)), LV.texImage2D(yV, iV, kV, fV, fV, 0, FV, GV, dV)
-                 }
- ... (8 more removed lines; see GitHub link above)
+             (null == ui ? void 0 : ui.storageGroup) !== Ri || "written" !== Ui && ui.volatile || this._pendingCrossTabFeatureFlagChanges.delete(ii)
```

#### 220. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4919-L5000` → after: `L4362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4362) · [Before (L4919-L5000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L4919-L5000)

```diff
-         }), void 0, FV?.offlineProvider, !0, RV), jV
-       }, lV.ThinEngine.prototype.createRawTexture2DArray = GV(!1), lV.ThinEngine.prototype.createRawTexture3D = GV(!0), lV.ThinEngine.prototype.updateRawTexture2DArray = FV(!1), lV.ThinEngine.prototype.updateRawTexture3D = FV(!0))
-     }();
-     var pV = FV(43371);
-     let aV = !1;
-     aV || (aV = !0, lV.ThinEngine.prototype._readTexturePixelsSync = function(VV, GV, FV) {
-       let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
-         iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
-         lV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-         fV = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
-         KV = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-         yV = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
-         IV = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
-       const dV = this._gl;
-       if (!dV) throw new Error("Engine does not have gl rendering context.");
-       if (!this._dummyFramebuffer) {
- ... (66 more removed lines; see GitHub link above)
+         }
```

#### 221. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5002-L5006` → after: `L4364-L4377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4364-L4377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4364-L4377) · [Before (L5002-L5006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5002-L5006)

```diff
-     });
-     var mV = FV(43438);
-     class DV {
-       get depthStencilTexture() {
-         return this._depthStencilTexture
+       _partitionProps() {
+         const ii = {},
+           ui = {
+             flags: {},
+             surveys: {}
+           };
+         return xm(this.props, ((Ui, ei) => {
+           var Ri;
+           const Wi = null === (Ri = EG(ei)) || void 0 === Ri ? void 0 : Ri.storageGroup;
+           Wi ? ui[Wi][ei] = Ui : ii[ei] = Ui
+         })), {
+           main: ii,
+           groups: ui
+         }
```

#### 222. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5008-L5009` → after: `L4379-L4385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4379-L4385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4379-L4385) · [Before (L5008-L5009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5008-L5009)

```diff
-       setDepthStencilTexture(VV) {
-         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = VV, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, V … [truncated]
+       _entryFingerprint(ii, ui) {
+         if (ui === II) return JSON.stringify(ii) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
+         const Ui = {};
+         return xm(ii, ((ii, ui) => {
+           var ei;
+           Ui[ui] = (null === (ei = EG(ui)) || void 0 === ei ? void 0 : ei.volatile) ? "__volatile__" : ii
+         })), JSON.stringify(Ui)
```

#### 223. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5011-L5012` → after: `L4387-L4396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4387-L4396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4387-L4396) · [Before (L5011-L5012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5011-L5012)

```diff
-       get depthStencilTextureWithStencil() {
-         return this._depthStencilTextureWithStencil
+       _writeEntry(ii, ui, Ui, ei) {
+         const Ri = this._slotWriteState(ei);
+         if (ei !== II && !Ri.iN && !hU(Ri.fingerprint)) return "skipped";
+         let Wi;
+         try {
+           if (Wi = this._entryFingerprint(Ui, ei), Wi === Ri.fingerprint) return Ri.iN = !1, "skipped"
+         } catch (ii) {
+           Wi = void 0
+         }
+         return ii._set(ui, Ui, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (Ri.iN = !1, ei !== II && (Ri.persisted = !0), hU(Wi) || (Ri.fingerprint = Wi), this._splitStorageEligible && (Ri.storageValue = Pl._get(ui)), "written") : (this._config.d … [truncated]
```

#### 224. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5014-L5015` → after: `L4398-L4404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4398-L4404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4398-L4404) · [Before (L5014-L5015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5014-L5015)

```diff
-       get isCube() {
-         return this._isCube
+       remove() {
+         let {
+           keepGroupEntries: ii = !1
+         } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         if (this._markAllCrossTabFeatureFlagChangesPending(), hU(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.UUi._remove(this._name, !1), this.UUi._remove(this._name, !0), !ii && this._ownsSplitStorage)
+           for (const ui of nG) Pl._remove(this._groupEntryName(ui));
+         ii ? delete this._slotState[II] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
```

#### 225. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5017-L5018` → after: `L4406-L4407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4406-L4407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4406-L4407) · [Before (L5017-L5018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5017-L5018)

```diff
-       get isMulti() {
-         return this._isMulti
+       clear() {
+         this.remove(), this.props = {}
```

#### 226. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5020-L5021` → after: `L4409-L4417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4409-L4417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4409-L4417) · [Before (L5020-L5021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5020-L5021)

```diff
-       get is2DArray() {
-         return this.layers > 0
+       register_once(ii, ui, Ui) {
+         if (TU(ii)) {
+           this.syncCookieProperties(), hU(ui) && (ui = "None"), this._expire_days = hU(Ui) ? this._default_expiry : Ui;
+           let ei = !1;
+           if (xm(ii, ((ii, Ui) => {
+               this.props.hasOwnProperty(Ui) && this.props[Ui] !== ui || (this._setProp(Ui, ii), ei = !0)
+             })), ei) return this.save(), !0
+         }
+         return !1
```

#### 227. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5023-L5024` → after: `L4419-L4427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4419-L4427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4419-L4427) · [Before (L5023-L5024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5023-L5024)

```diff
-       get is3D() {
-         return this.depth > 0
+       register(ii, ui) {
+         if (TU(ii)) {
+           this.syncCookieProperties(), this._expire_days = hU(ui) ? this._default_expiry : ui;
+           let Ui = !1;
+           if (xm(ii, ((ui, ei) => {
+               ii.hasOwnProperty(ei) && (this.props[ei] !== ui || TU(ui) || OU(ui)) && (this._setProp(ei, ui), Ui = !0)
+             })), Ui) return this.save(), !0
+         }
+         return !1
```

#### 228. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5026-L5027` → after: `L4429-L4485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4429-L4485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4429-L4485) · [Before (L5026-L5027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5026-L5027)

```diff
-       get size() {
-         return this.width
+       unregister(ii) {
+         this.syncCookieProperties();
+         const ui = "string" == typeof ii ? [ii] : ii;
+         let Ui = !1;
+         for (const ei of ui) ei in this.props && (this._deleteProp(ei), Ui = !0);
+         Ui && this.save()
+       }
+       update_campaign_params() {
+         const ii = null == uU ? void 0 : uU.URL;
+         if (ii === this._campaign_params_url) return;
+         const ui = wG(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
+           Ui = !qU(bm(ui));
+         return Ui && this.register(ui), this._campaign_params_url = ii, Ui ? ui : void 0
+       }
+       update_search_keyword() {
+         this.register(function() {
+ ... (41 more added lines; see GitHub link above)
```

#### 229. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5029-L5030` → after: `L4487-L4490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4487-L4490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4487-L4490) · [Before (L5029-L5030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5029-L5030)

```diff
-       get width() {
-         return this._size.width ?? this._size
+       safe_merge(ii) {
+         return xm(this.props, (function(ui, Ui) {
+           Ui in ii || (ii[Ui] = ui)
+         })), ii
```

#### 230. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5032-L5033` → after: `L4492-L4520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4492-L4520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4492-L4520) · [Before (L5032-L5033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5032-L5033)

```diff
-       get height() {
-         return this._size.height ?? this._size
+       update_config(ii, ui, Ui) {
+         const ei = ii.persistence !== ui.persistence,
+           Ri = !((ii, ui) => {
+             if (ii.length !== ui.length) return !1;
+             const Ui = [...ii].sort(),
+               ei = [...ui].sort();
+             return Ui.every(((ii, ui) => ii === ei[ui]))
+           })(ii.cookie_persisted_properties || [], ui.cookie_persisted_properties || []),
+           Wi = ei || Ri,
+           mi = ii.cookieWinsOnConflict !== ui.cookieWinsOnConflict,
+           li = ii.disable_persistence || !!Ui,
+           Gi = !!this._disabled && !li;
+         li || this._syncCookieProperties(ui, Gi), this._config = ii, !li && (ei || Ri || mi) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(sR(sR({}, ii), {}, {
+           cookie_persisted_properties: ui.cookie_persisted_properties
+         }), Gi));
+         const Ii = Wi || mi ? this._buildStorage(ii) : this.UUi;
+ ... (13 more added lines; see GitHub link above)
```

#### 231. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5035-L5036` → after: `L4522-L4530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4522-L4530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4522-L4530) · [Before (L5035-L5036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5035-L5036)

```diff
-       get layers() {
-         return this._size.layers || 0
+       _truncateExistingPersonInfoForCookie() {
+         const ii = this.props[hu];
+         if (!this._storesIdentityInCookie || !TU(ii) || "string" != typeof ii.r) return;
+         const ui = GI(ii.r),
+           Ui = "string" == typeof ii.u ? GI(ii.u) : ii.u;
+         ui === ii.r && Ui === ii.u || this._setProp(hu, sR(sR({}, ii), {}, {
+           r: ui,
+           u: Ui
+         }))
```

#### 232. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5038-L5039` → after: `L4532-L4533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4532-L4533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4532-L4533) · [Before (L5038-L5039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5038-L5039)

```diff
-       get depth() {
-         return this._size.depth || 0
+       set_disabled(ii) {
+         this._disabled = ii, this._disabled ? this.remove() : this.save()
```

#### 233. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5041-L5042` → after: `L4535-L4538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4535-L4538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4535-L4538) · [Before (L5041-L5042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5041-L5042)

```diff
-       get texture() {
-         return this._textures?.[0] ?? null
+       set_cross_subdomain(ii) {
+         ii !== this._cross_subdomain && (this._cross_subdomain = ii, this.remove({
+           keepGroupEntries: !0
+         }), this.save())
```

#### 234. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5044-L5045` → after: `L4540-L4543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4540-L4543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4540-L4543) · [Before (L5044-L5045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5044-L5045)

```diff
-       get textures() {
-         return this._textures
+       set_secure(ii) {
+         ii !== this._secure && (this._secure = ii, this.remove({
+           keepGroupEntries: !0
+         }), this.save())
```

#### 235. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5047-L5048` → after: `L4545-L4547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4545-L4547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4545-L4547) · [Before (L5047-L5048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5047-L5048)

```diff
-       get faceIndices() {
-         return this._faceIndices
+       set_event_timer(ii, ui) {
+         const Ui = this.props.__timers || {};
+         Ui[ii] = ui, this._setProp(Ei, Ui), this.save()
```

#### 236. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5050-L5051` → after: `L4549-L4552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4549-L4552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4549-L4552) · [Before (L5050-L5051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5050-L5051)

```diff
-       get layerIndices() {
-         return this._layerIndices
+       remove_event_timer(ii) {
+         const ui = this.props.__timers || {},
+           Ui = ui[ii];
+         return hU(Ui) || (delete ui[ii], this._setProp(Ei, ui), this.save()), Ui
```

#### 237. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5053-L5058` → after: `L4554-L4555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4554-L4555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4554-L4555) · [Before (L5053-L5058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5053-L5058)

```diff
-       getBaseArrayLayer(VV) {
-         if (!this._textures) return -1;
-         const GV = this._textures[VV],
-           FV = this._layerIndices?.[VV] ?? 0,
-           kV = this._faceIndices?.[VV] ?? 0;
-         return GV.isCube ? 6 * FV + kV : GV.is3D ? 0 : FV
+       get_property(ii) {
+         return this.props[ii]
```

#### 238. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5060-L5061` → after: `L4557-L4558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4557-L4558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4557-L4558) · [Before (L5060-L5061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5060-L5061)

```diff
-       get samples() {
-         return this._samples
+       set_property(ii, ui) {
+         this._setProp(ii, ui), this.save()
```

#### 239. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5063-L5068` → after: `L4560-L4564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4560-L4564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4560-L4564) · [Before (L5063-L5068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5063-L5068)

```diff
-       setSamples(VV) {
-         let GV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (this.samples === VV && !FV) return VV;
-         const kV = this._isMulti ? this._engine.updateMultipleRenderTargetTextureSampleCount(this, VV, GV) : this._engine.updateRenderTargetTextureSampleCount(this, VV);
-         return this._samples = VV, kV
+       _setProp(ii, ui) {
+         let Ui = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         var ei;
+         const Ri = this.props[ii];
+         this.props[ii] = ui, Ui && ("distinct_id" !== ii && "$user_state" !== ii || Ri === ui || (this._localIdentityChangePending = !0), DI(ii) && !ZI(Ri, ui) && this._metaIdentifierChangePending.add(ii), this._markPendingCrossTabFeatureFlagChanges(ii, Ri, ui), (null === (ei = E … [truncated]
```

#### 240. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5070-L5071` → after: `L4566-L4568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4566-L4568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4566-L4568) · [Before (L5070-L5071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5070-L5071)

```diff
-       resolveMSAATextures() {
-         this.isMulti ? this._engine.resolveMultiFramebuffer(this) : this._engine.resolveFramebuffer(this)
+       _deleteProp(ii) {
+         let ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         delete this.props[ii], ui && (SI(ii) && this._setCrossTabFeatureFlagChangesPending(ii, !0), DI(ii) && this._metaIdentifierChangePending.add(ii), this._markGroupDirty(ii))
```

#### 241. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5073-L5074` → after: `L4570-L4573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4570-L4573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4570-L4573) · [Before (L5073-L5074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5073-L5074)

```diff
-       generateMipMaps() {
-         this._engine._currentRenderTarget === this && (this.isMulti ? this._engine.unBindMultiColorAttachmentFramebuffer(this, !0) : this._engine.unBindFramebuffer(this, !0)), this.isMulti ? this._engine.generateMipMapsMultiFramebuffer(this) : this._engine.generateMipMapsFramebuf … [truncated]
+       _markGroupDirty(ii) {
+         var ui;
+         const Ui = null === (ui = EG(ii)) || void 0 === ui ? void 0 : ui.storageGroup;
+         Ui && (this._slotWriteState(Ui).iN = !0)
```

#### 242. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5076-L5077` → after: `L4575-L4576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4575-L4576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4575-L4576) · [Before (L5076-L5077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5076-L5077)

```diff
-       constructor(VV, GV, FV, kV, iV) {
-         this._textures = null, this._faceIndices = null, this._layerIndices = null, this._samples = 1, this._attachments = null, this._generateStencilBuffer = !1, this._generateDepthBuffer = !1, this._depthStencilTextureWithStencil = !1, this.disableAutomaticMSAAResolve = !1, thi … [truncated]
+       _slotWriteState(ii) {
+         return this._slotState[ii] || (this._slotState[ii] = {})
```

#### 243. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5079-L5080` → after: `L4578-L4606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4578-L4606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4578-L4606) · [Before (L5079-L5080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5079-L5080)

```diff
-       setTextures(VV) {
-         Array.isArray(VV) ? this._textures = VV : this._textures = VV ? [VV] : null
+     };
+     const YI = {
+         GZipJS: "gzip-js",
+         Base64: "base64"
+       },
+       dI = "events",
+       sI = "cancelEvents",
+       OI = "popover",
+       tI = "api",
+       TI = "widget",
+       qI = "survey shown",
+       hI = "survey dismissed",
+       gI = "survey sent",
+       rI = "$survey_id",
+       kI = "$survey_iteration",
+       jI = "$survey_last_seen_date",
+ ... (13 more added lines; see GitHub link above)
```

#### 244. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5082-L5085` → after: `L4608-L4626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4608-L4626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4608-L4626) · [Before (L5082-L5085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5082-L5085)

```diff
-       setTexture(VV) {
-         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           FV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-         this._textures || (this._textures = []), this._textures[GV] !== VV && (this._textures[GV] && FV && this._textures[GV].dispose(), this._textures[GV] = VV)
+     }
+     const EI = "product tour shown",
+       fI = "$product_tour_last_seen_date",
+       NI = "$product_tour_type",
+       yI = om("[RateLimiter]");
+     var KI = class {
+       constructor(ii) {
+         this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = ii => {
+           const ui = ii.text;
+           if (ui && ui.length) try {
+             (JSON.parse(ui).quota_limited || []).forEach((ii => {
+               yI.info(`${ii||"events"} is quota limited.`), this.serverLimits[ii] = (new Date).getTime() + 6e4
+             }))
+           } catch (ii) {
+             return void yI.warn(`could not rate limit - continuing. Error: "${null==ii?void 0:ii.message}"`, {
+               text: ui
+ ... (3 more added lines; see GitHub link above)
```

#### 245. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5087-L5088` → after: `L4628-L4630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4628-L4630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4628-L4630) · [Before (L5087-L5088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5087-L5088)

```diff
-       setLayerAndFaceIndices(VV, GV) {
-         this._layerIndices = VV, this._faceIndices = GV
+       get captureEventsPerSecond() {
+         var ii;
+         return (null === (ii = this.instance.config.rate_limiting) || void 0 === ii ? void 0 : ii.events_per_second) || 10
```

#### 246. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5090-L5191` → after: `L4632-L4634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4632-L4634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4632-L4634) · [Before (L5090-L5191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5090-L5191)

```diff
-       setLayerAndFaceIndex() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           GV = arguments.length > 1 ? arguments[1] : void 0,
-           FV = arguments.length > 2 ? arguments[2] : void 0;
-         this._layerIndices || (this._layerIndices = []), this._faceIndices || (this._faceIndices = []), void 0 !== GV && GV >= 0 && (this._layerIndices[VV] = GV), void 0 !== FV && FV >= 0 && (this._faceIndices[VV] = FV)
-       }
-       createDepthStencilTexture() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           GV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
-           iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
-           lV = arguments.length > 5 ? arguments[5] : void 0;
-         return this._depthStencilTexture?.dispose(), this._depthStencilTextureWithStencil = FV, this._depthStencilTextureLabel = lV, this._depthStencilTexture = this._engine.createDepthStencilTexture(this._size, {
-           bilinearFiltering: GV,
-           comparisonFunction: VV,
- ... (86 more removed lines; see GitHub link above)
+       get captureEventsBurstLimit() {
+         var ii;
+         return Math.max((null === (ii = this.instance.config.rate_limiting) || void 0 === ii ? void 0 : ii.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
```

#### 247. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5193-L5202` → after: `L4636-L4654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4636-L4654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4636-L4654) · [Before (L5193-L5202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5193-L5202)

```diff
-       _rebuild() {
-         const VV = this._cloneRenderTargetWrapper();
-         if (VV) {
-           if (this._depthStencilTexture) {
-             const GV = this._depthStencilTexture.samplingMode,
-               FV = this._depthStencilTexture.format,
-               kV = 2 === GV || 3 === GV || 11 === GV;
-             VV.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction, kV, this._depthStencilTextureWithStencil, this._depthStencilTexture.samples, FV, this._depthStencilTextureLabel)
-           }
-           this.samples > 1 && VV.setSamples(this.samples), VV._swapRenderTargetWrapper(this), VV.dispose()
+       clientRateLimitContext() {
+         let ii = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         var ui, Ui, ei;
+         const {
+           captureEventsBurstLimit: Ri,
+           captureEventsPerSecond: Wi
+         } = this, mi = (new Date).getTime(), li = null !== (ui = null === (Ui = this.instance.persistence) || void 0 === Ui ? void 0 : Ui.get_property("$capture_rate_limit")) && void 0 !== ui ? ui : {
+           tokens: Ri,
+           last: mi
+         };
+         li.tokens += (mi - li.last) / 1e3 * Wi, li.last = mi, li.tokens > Ri && (li.tokens = Ri);
+         const Gi = 1 > li.tokens;
+         if (Gi || ii || (li.tokens = Math.max(0, li.tokens - 1)), Gi && !ii) {
+           const ii = (nU(li.dropped) ? li.dropped : 0) + 1;
+           li.dropped = ii, !this.lastEventRateLimited && this._captureWarning(ii) && (li.dropped = 0)
+         }
+ ... (3 more added lines; see GitHub link above)
```

#### 248. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5205-L5208` → after: `L4657-L4659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4657-L4659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4657-L4659) · [Before (L5205-L5208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5205-L5208)

```diff
-       releaseTextures() {
-         if (this._textures)
-           for (let VV = 0; VV < this._textures.length; ++VV) this._textures[VV].dispose();
-         this._textures = null
+       _isPropertyAllowed(ii) {
+         const ui = this.instance.config.property_denylist;
+         return !OU(ui) || !ui.includes(ii)
```

#### 249. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5210-L5211` → after: `L4661-L4663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4661-L4663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4661-L4663) · [Before (L5210-L5211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5210-L5211)

```diff
-       dispose() {
-         arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (this._depthStencilTexture?.dispose(), this._depthStencilTexture = null, this.releaseTextures()), this._engine._releaseRenderTargetWrapper(this)
+       _triggeringPage() {
+         var ii;
+         if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == UU ? void 0 : UU.pathname)) return `${null!==(ii=UU.origin)&&void 0!==ii?ii:""}${UU.pathname}`
```

#### 250. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5213-L5224` → after: `L4665-L4675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4665-L4675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4665-L4675) · [Before (L5213-L5224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5213-L5224)

```diff
-     }
-     class CV extends DV {
-       setDepthStencilTexture(VV) {
-         let GV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (super.setDepthStencilTexture(VV, GV), !VV) return;
-         const FV = this._engine,
-           kV = this._context,
-           iV = VV._hardwareTexture;
-         if (iV && VV._autoMSAAManagement && this._MSAAFramebuffer) {
-           const GV = FV._currentFramebuffer;
-           FV._bindUnboundFramebuffer(this._MSAAFramebuffer), kV.framebufferRenderbuffer(kV.FRAMEBUFFER, (0, mV.e)(VV.format) ? kV.DEPTH_STENCIL_ATTACHMENT : kV.DEPTH_ATTACHMENT, kV.RENDERBUFFER, iV.getMSAARenderBuffer()), FV._bindUnboundFramebuffer(GV)
-         }
+       _captureWarning(ii) {
+         var ui, Ui;
+         const {
+           captureEventsBurstLimit: ei,
+           captureEventsPerSecond: Ri
+         } = this, Wi = this._triggeringPage(), mi = this._isPropertyAllowed("$session_id") ? null === (ui = (Ui = this.instance).get_session_id) || void 0 === ui ? void 0 : ui.call(Ui) : void 0, li = [`${ii} event(s) dropped since the last warning`, Wi ? `triggered on ${Wi}` : vo … [truncated]
+         return !!this.instance.capture("$$client_ingestion_warning", {
+           $$client_ingestion_warning_message: `posthog-js client rate limited: ${li}. Config is set to ${Ri} events per second and ${ei} events burst limit.`
+         }, {
+           skip_client_rate_limiting: !0
+         })
```

#### 251. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5226-L5227` → after: `L4677-L4679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4677-L4679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4677-L4679) · [Before (L5226-L5227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5226-L5227)

```diff
-       constructor(VV, GV, FV, kV, iV) {
-         super(VV, GV, FV, kV), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = iV
+       isServerRateLimited(ii) {
+         const ui = this.serverLimits[ii || "events"] || !1;
+         return !1 !== ui && (new Date).getTime() < ui
```

#### 252. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5229-L5284` → after: `L4681-L4685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4681-L4685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4681-L4685) · [Before (L5229-L5284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5229-L5284)

```diff
-       _cloneRenderTargetWrapper() {
-         let VV;
-         return this._colorTextureArray && this._depthStencilTextureArray ? (VV = this._engine.createMultiviewRenderTargetTexture(this.width, this.height), VV.texture.isReady = !0) : VV = super._cloneRenderTargetWrapper(), VV
-       }
-       _swapRenderTargetWrapper(VV) {
-         super._swapRenderTargetWrapper(VV), VV._framebuffer = this._framebuffer, VV._depthStencilBuffer = this._depthStencilBuffer, VV._MSAAFramebuffer = this._MSAAFramebuffer, VV._colorTextureArray = this._colorTextureArray, VV._depthStencilTextureArray = this._depthStencilTextu … [truncated]
-       }
-       createDepthStencilTexture() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           GV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
-           iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
-           lV = arguments.length > 5 ? arguments[5] : void 0;
-         if (this._depthStencilBuffer) {
-           const VV = this._engine,
- ... (40 more removed lines; see GitHub link above)
+     };
+     const cI = om("[RemoteConfig]");
+     var oI = class {
+       constructor(ii) {
+         this._instance = ii
```

#### 253. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5286-L5289` → after: `L4687-L4689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4687-L4689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4687-L4689) · [Before (L5286-L5289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5286-L5289)

```diff
-       setTexture(VV) {
-         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           FV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-         super.setTexture(VV, GV, FV), this._bindTextureRenderTarget(VV, GV)
+       get remoteConfig() {
+         var ii;
+         return null === (ii = IU._POSTHOG_REMOTE_CONFIG) || void 0 === ii || null === (ii = ii[this._instance.config.token]) || void 0 === ii ? void 0 : ii.config
```

#### 254. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5291-L5297` → after: `L4691-L4693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4691-L4693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4691-L4693) · [Before (L5291-L5297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5291-L5297)

```diff
-       setLayerAndFaceIndices(VV, GV) {
-         if (super.setLayerAndFaceIndices(VV, GV), !this.textures || !this.layerIndices || !this.faceIndices) return;
-         const FV = this._attachments?.length ?? this.textures.length;
-         for (let kV = 0; kV < FV; kV++) {
-           const VV = this.textures[kV];
-           VV && (VV.is2DArray || VV.is3D ? this._bindTextureRenderTarget(VV, kV, this.layerIndices[kV]) : VV.isCube ? this._bindTextureRenderTarget(VV, kV, this.faceIndices[kV]) : this._bindTextureRenderTarget(VV, kV))
-         }
+       _loadRemoteConfigJs(ii) {
+         var ui, Ui, ei;
+         (null === (ui = IU.__PosthogExtensions__) || void 0 === ui ? void 0 : ui.loadExternalDependency) ? null === (Ui = IU.__PosthogExtensions__) || void 0 === Ui || null === (ei = Ui.loadExternalDependency) || void 0 === ei || ei.call(Ui, this._instance, "remote-config", (() = … [truncated]
```

#### 255. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5299-L5305` → after: `L4695-L4700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4695-L4700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4695-L4700) · [Before (L5299-L5305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5299-L5305)

```diff
-       setLayerAndFaceIndex() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           GV = arguments.length > 1 ? arguments[1] : void 0,
-           FV = arguments.length > 2 ? arguments[2] : void 0;
-         if (super.setLayerAndFaceIndex(VV, GV, FV), !this.textures || !this.layerIndices || !this.faceIndices) return;
-         const kV = this.textures[VV];
-         kV.is2DArray || kV.is3D ? this._bindTextureRenderTarget(this.textures[VV], VV, this.layerIndices[VV]) : kV.isCube && this._bindTextureRenderTarget(this.textures[VV], VV, this.faceIndices[VV])
+       _loadRemoteConfigJSON(ii) {
+         this._instance._send_request({
+           method: "GET",
+           url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
+           callback: ii
+         })
```

#### 256. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5307-L5310` → after: `L4702-L4714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4702-L4714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4702-L4714) · [Before (L5307-L5310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5307-L5310)

```diff
-       resolveMSAATextures() {
-         const VV = this._engine,
-           GV = VV._currentFramebuffer;
-         VV._bindUnboundFramebuffer(this._MSAAFramebuffer), super.resolveMSAATextures(), VV._bindUnboundFramebuffer(GV)
+       load() {
+         try {
+           if (this.remoteConfig) return cI.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
+           if (this._instance._shouldDisableFlags()) return void cI.warn("Remote config is disabled. Falling back to local config.");
+           this._loadRemoteConfigJs((ii => {
+             if (!ii) return cI.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((ii => {
+               this._onRemoteConfig(ii.json, ii)
+             }));
+             this._onRemoteConfig(ii)
+           }))
+         } catch (ei) {
+           cI.error("Error loading remote config", ei), this._onRemoteConfig()
+         }
```

#### 257. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5312-L5315` → after: `L4716-L4733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4716-L4733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4716-L4733) · [Before (L5312-L5315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5312-L5315)

```diff
-       dispose() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._disposeOnlyFramebuffers;
-         const GV = this._context;
-         VV || (this._colorTextureArray && (this._context.deleteTexture(this._colorTextureArray), this._colorTextureArray = null), this._depthStencilTextureArray && (this._context.deleteTexture(this._depthStencilTextureArray), this._depthStencilTextureArray = null)), this._framebu … [truncated]
+       _onRemoteConfig(ii, ui) {
+         !ii && ui && (0 === ui.statusCode ? ui.error || cI.warn("Failed to fetch remote config from PostHog.") : cI.error("Failed to fetch remote config from PostHog."));
+         try {
+           this._instance._onRemoteConfig(ii ? {
+             ok: !0,
+             config: ii
+           } : {
+             ok: !1
+           })
+         } catch (ii) {
+           cI.error("Error applying remote config", ii)
+         }
+         if (!1 !== (null == ii ? void 0 : ii.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
+           var Ui;
+           null === (Ui = this._instance.featureFlags) || void 0 === Ui || Ui.ensureFlagsLoaded()
+         } catch (ii) {
+ ... (2 more added lines; see GitHub link above)
```

#### 258. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5317-L5492` → after: `L4735-L4747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4735-L4747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4735-L4747) · [Before (L5317-L5492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5317-L5492)

```diff
-     }
-     let UV = !1;
-     UV || (UV = !0, lV.ThinEngine.prototype._createHardwareRenderTargetWrapper = function(VV, GV, FV) {
-       const kV = new CV(VV, GV, FV, this, this._gl);
-       return this._renderTargetWrapperCache.push(kV), kV
-     }, lV.ThinEngine.prototype.createRenderTargetTexture = function(VV, GV) {
-       const FV = this._createHardwareRenderTargetWrapper(!1, !1, VV);
-       let kV, iV, lV = !0,
-         fV = !1,
-         KV = !1,
-         yV = 1;
-       void 0 !== GV && "object" === typeof GV && (lV = GV.generateDepthBuffer ?? !0, fV = !!GV.generateStencilBuffer, KV = !!GV.noColorAttachment, kV = GV.colorAttachment, yV = GV.samples ?? 1, iV = GV.label);
-       const IV = kV || (KV ? null : this._createInternalTexture(VV, GV, !0, 5)),
-         dV = VV.width || VV,
-         XV = VV.height || VV,
-         MV = this._currentFramebuffer,
- ... (160 more removed lines; see GitHub link above)
+     };
+     var FI = Uint8Array,
+       xI = Uint16Array,
+       aI = Uint32Array,
+       AI = new FI([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
+       MI = new FI([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
+       bI = new FI([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
+       JI = function(ii, ui) {
+         for (var Ui = new xI(31), ei = 0; 31 > ei; ++ei) Ui[ei] = ui += 1 << ii[ei - 1];
+         var Ri = new aI(Ui[30]);
+         for (ei = 1; 30 > ei; ++ei)
+           for (var Wi = Ui[ei]; Ui[ei + 1] > Wi; ++Wi) Ri[Wi] = Wi - Ui[ei] << 5 | ei;
+         return [Ui, Ri]
```

#### 259. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5494-L5495` → after: `L4749-L4768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4749-L4768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4749-L4768) · [Before (L5494-L5495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5494-L5495)

```diff
-       set: function(VV) {
-         this._loadingScreen = VV
+       wI = JI(AI, 2),
+       BI = wI[1];
+     wI[0][28] = 258, BI[258] = 28;
+     for (var pI = JI(MI, 0)[1], LI = new xI(32768), CI = 0; 32768 > CI; ++CI) {
+       var iv = (43690 & CI) >>> 1 | (21845 & CI) << 1;
+       LI[CI] = ((65280 & (iv = (61680 & (iv = (52428 & iv) >>> 2 | (13107 & iv) << 2)) >>> 4 | (3855 & iv) << 4)) >>> 8 | (255 & iv) << 8) >>> 1
+     }
+     var uv = function(ii, ui, Ui) {
+         for (var ei = ii.length, Ri = 0, Wi = new xI(ui); ei > Ri; ++Ri) ++Wi[ii[Ri] - 1];
+         var mi, li = new xI(ui);
+         for (Ri = 0; ui > Ri; ++Ri) li[Ri] = li[Ri - 1] + Wi[Ri - 1] << 1;
+         if (Ui) {
+           mi = new xI(1 << ui);
+           var Gi = 15 - ui;
+           for (Ri = 0; ei > Ri; ++Ri)
+             if (ii[Ri])
+ ... (4 more added lines; see GitHub link above)
```

#### 260. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5497-L5501` → after: `L4770-L4780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4770-L4780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4770-L4780) · [Before (L5497-L5501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5497-L5501)

```diff
-       enumerable: !0,
-       configurable: !0
-     }), Object.defineProperty(MV.e.prototype, "loadingUIText", {
-       set: function(VV) {
-         this.loadingScreen.loadingUIText = VV
+       Uv = new FI(288);
+     for (CI = 0; 144 > CI; ++CI) Uv[CI] = 8;
+     for (CI = 144; 256 > CI; ++CI) Uv[CI] = 9;
+     for (CI = 256; 280 > CI; ++CI) Uv[CI] = 7;
+     for (CI = 280; 288 > CI; ++CI) Uv[CI] = 8;
+     var ev = new FI(32);
+     for (CI = 0; 32 > CI; ++CI) ev[CI] = 5;
+     var Rv = uv(Uv, 9, 0),
+       Wv = uv(ev, 5, 0),
+       mv = function(ii) {
+         return (ii / 8 | 0) + (7 & ii && 1)
```

#### 261. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5503-L5507` → after: `L4782-L4785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4782-L4785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4782-L4785) · [Before (L5503-L5507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5503-L5507)

```diff
-       enumerable: !0,
-       configurable: !0
-     }), Object.defineProperty(MV.e.prototype, "loadingUIBackgroundColor", {
-       set: function(VV) {
-         this.loadingScreen.loadingUIBackgroundColor = VV
+       lv = function(ii, ui, Ui) {
+         (null == ui || 0 > ui) && (ui = 0), (null == Ui || Ui > ii.length) && (Ui = ii.length);
+         var ei = new(ii instanceof xI ? xI : ii instanceof aI ? aI : FI)(Ui - ui);
+         return ei.set(ii.subarray(ui, Ui)), ei
```

#### 262. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5509-L5663` → after: `L4787-L4851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4787-L4851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4787-L4851) · [Before (L5509-L5663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5509-L5663)

```diff
-       enumerable: !0,
-       configurable: !0
-     })), oV();
-     let SV = !1;
-     SV || (SV = !0, MV.e.prototype.getInputElement = function() {
-       return this._renderingCanvas
-     }, MV.e.prototype.getDepthFunction = function() {
-       return this._depthCullingState.depthFunc
-     }, MV.e.prototype.setDepthFunction = function(VV) {
-       this._depthCullingState.depthFunc = VV
-     }, MV.e.prototype.setDepthFunctionToGreater = function() {
-       this.setDepthFunction(516)
-     }, MV.e.prototype.setDepthFunctionToGreaterOrEqual = function() {
-       this.setDepthFunction(518)
-     }, MV.e.prototype.setDepthFunctionToLess = function() {
-       this.setDepthFunction(513)
- ... (139 more removed lines; see GitHub link above)
+       Gv = function(ii, ui, Ui) {
+         var ei = ui / 8 | 0;
+         ii[ei] |= Ui <<= 7 & ui, ii[ei + 1] |= Ui >>> 8
+       },
+       Iv = function(ii, ui, Ui) {
+         var ei = ui / 8 | 0;
+         ii[ei] |= Ui <<= 7 & ui, ii[ei + 1] |= Ui >>> 8, ii[ei + 2] |= Ui >>> 16
+       },
+       vv = function(ii, ui) {
+         for (var Ui = [], ei = 0; ii.length > ei; ++ei) ii[ei] && Ui.push({
+           s: ei,
+           f: ii[ei]
+         });
+         var Ri = Ui.length,
+           Wi = Ui.slice();
+         if (!Ri) return [new FI(0), 0];
+ ... (49 more added lines; see GitHub link above)
```

#### 263. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5665-L5725` → after: `L4853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4853) · [Before (L5665-L5725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5665-L5725)

```diff
-         kV.MatrixUse64Bits = VV, kV.MatrixCurrentType = kV.MatrixUse64Bits ? Array : Float32Array, kV.MatrixTrackedMatrices = null
-       }
-     }
-     kV.MatrixUse64Bits = !1, kV.MatrixTrackPrecisionChange = !0, kV.MatrixCurrentType = Float32Array, kV.MatrixTrackedMatrices = []
-   },
-   43342: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => kV
-     });
-     class kV {
-       static GetShadersRepository() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? kV.ShadersRepository : kV.ShadersRepositoryWGSL
-       }
-       static GetShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? kV.ShadersStore : kV.ShadersStoreWGSL
-       }
- ... (45 more removed lines; see GitHub link above)
+           Zi = ui
```

#### 264. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5727` → after: `L4855-L4920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4855-L4920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4855-L4920) · [Before (L5727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5727)

```diff
-         iV.forEach(((VV, GV) => {
+         return [new FI(Di), Zi]
+       },
+       Sv = function(ii, ui, Ui) {
+         return -1 == ii.s ? Math.max(Sv(ii.l, ui, Ui + 1), Sv(ii.r, ui, Ui + 1)) : ui[ii.s] = Ui
+       },
+       Pv = function(ii) {
+         for (var ui = ii.length; ui && !ii[--ui];);
+         for (var Ui = new xI(++ui), ei = 0, Ri = ii[0], Wi = 1, mi = function(ii) {
+             Ui[ei++] = ii
+           }, li = 1; ui >= li; ++li)
+           if (ii[li] == Ri && li != ui) ++Wi;
+           else {
+             if (!Ri && Wi > 2) {
+               for (; Wi > 138; Wi -= 138) mi(32754);
+               Wi > 2 && (mi(Wi > 10 ? Wi - 11 << 5 | 28690 : Wi - 3 << 5 | 12305), Wi = 0)
+             } else if (Wi > 3) {
+ ... (50 more added lines; see GitHub link above)
```

#### 265. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5749-L5888` → after: `L4923-L4926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4923-L4926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4923-L4926) · [Before (L5749-L5888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5749-L5888)

```diff
-         return void 0 === lV && (lV = this._matrixValueCache[VV] = new Float32Array(16)), lV.set(iV), this._valueCache[VV] = kV, !0
-       }
-       _cacheFloat2(VV, GV, FV) {
-         let kV = this._valueCache[VV];
-         if (!kV || 2 !== kV.length) return kV = [GV, FV], this._valueCache[VV] = kV, !0;
-         let iV = !1;
-         return kV[0] !== GV && (kV[0] = GV, iV = !0), kV[1] !== FV && (kV[1] = FV, iV = !0), iV
-       }
-       _cacheFloat3(VV, GV, FV, kV) {
-         let iV = this._valueCache[VV];
-         if (!iV || 3 !== iV.length) return iV = [GV, FV, kV], this._valueCache[VV] = iV, !0;
-         let lV = !1;
-         return iV[0] !== GV && (iV[0] = GV, lV = !0), iV[1] !== FV && (iV[1] = FV, lV = !0), iV[2] !== kV && (iV[2] = kV, lV = !0), lV
-       }
-       _cacheFloat4(VV, GV, FV, kV, iV) {
-         let lV = this._valueCache[VV];
- ... (124 more removed lines; see GitHub link above)
+         return ii
+       }()),
+       Yv = function(ii, ui, Ui) {
+         for (; Ui; ++ui) ii[ui] = Ui, Ui >>>= 8
```

#### 266. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5890-L5893` → after: `L4928-L4934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4928-L4934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4928-L4934) · [Before (L5890-L5893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5890-L5893)

```diff
- 
-     function KV(VV) {
-       let GV = lV.get(VV);
-       if (!GV) {
+     const dv = !!RU || !!eU,
+       sv = new WeakMap,
+       Ov = "text/plain";
+     let tv = 0,
+       Tv = !1;
+     const qv = (ii, ui) => {
+         const [Ui, ei] = ii.split("#"), [Ri, Wi] = Ui.split("?");
```

#### 267. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5895-L5965` → after: `L4936-L5062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4936-L5062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4936-L5062) · [Before (L5895-L5965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5895-L5965)

```diff
-         GV = {
-           _webGLVersion: VV.TEXTURE_BINDING_3D ? 2 : 1,
-           _context: VV,
-           parallelShaderCompile: VV.getExtension("KHR_parallel_shader_compile") || void 0,
-           cachedPipelines: {}
-         }, lV.set(VV, GV)
-       }
-       return GV
-     }
- 
-     function yV(VV) {
-       lV.delete(VV)
-     }
- 
-     function IV(VV, GV, FV, kV, iV, lV) {
-       const fV = KV(kV);
- ... (55 more removed lines; see GitHub link above)
+         const mi = Wi.split("&").filter((ii => ii.split("=")[0] !== ui)).join("&");
+         return `${Ri}${mi?`?${mi}`:""}${ei?`#${ei}`:""}`
+       },
+       hv = function(ii, ui) {
+         let Ui = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         var ei;
+         const [Ri, Wi] = ii.split("?"), mi = sR({}, ui), li = null !== (ei = null == Wi ? void 0 : Wi.split("&").map((ii => {
+           var ui;
+           const [ei, Ri] = ii.split("="), Wi = Ui && null !== (ui = mi[ei]) && void 0 !== ui ? ui : Ri;
+           return delete mi[ei], `${ei}=${Wi}`
+         }))) && void 0 !== ei ? ei : [], Gi = function(ii) {
+           let ui, Ui, ei = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
+           const Ri = [];
+           return xm(ii, (function(ii, ei) {
+             hU(ii) || hU(ei) || "undefined" === ei || (ui = encodeURIComponent((ii => ii instanceof File)(ii) ? ii.name : ii.toString()), Ui = encodeURIComponent(ei), Ri[Ri.length] = Ui + "=" + ui)
+           })), Ri.join(ei)
+ ... (111 more added lines; see GitHub link above)
```

#### 268. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5967-L6026` → after: `L5064-L5073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5064-L5073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5064-L5073) · [Before (L5967-L6026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L5967-L6026)

```diff
-       }
-       kV.deleteShader(iV), kV.deleteShader(lV), VV.vertexShader = void 0, VV.fragmentShader = void 0, VV.onCompiled && (VV.onCompiled(), VV.onCompiled = void 0)
-     }
- 
-     function RV(VV, GV, FV, kV, iV, lV, fV, yV, XV) {
-       let MV = arguments.length > 10 ? arguments[10] : void 0,
-         LV = arguments.length > 11 ? arguments[11] : void 0,
-         jV = arguments.length > 12 ? arguments[12] : void 0;
-       const RV = KV(VV.context);
-       LV || (LV = RV.createRawShaderProgramInjection ?? IV), jV || (jV = RV.createShaderProgramInjection ?? dV);
-       const eV = VV;
-       eV.program = kV ? LV(eV, GV, FV, eV.context, XV) : jV(eV, GV, FV, yV, eV.context, XV), eV.program.__SPECTOR_rebuildProgram = fV, MV()
-     }
- 
-     function eV(VV, GV, FV, kV, lV, fV) {
-       return gV((0, iV.i)(VV, FV, kV), GV, lV, fV)
- ... (44 more removed lines; see GitHub link above)
+         if (Ui === YI.Base64) {
+           const ii = function(ii) {
+               return ii ? btoa(encodeURIComponent(ii).replace(/%([0-9A-F]{2})/g, ((ii, ui) => String.fromCharCode(parseInt(ui, 16))))) : ii
+             }(cG(ui)),
+             Ui = (ii => "data=" + encodeURIComponent("string" == typeof ii ? ii : cG(ii)))(ii);
+           return {
+             contentType: "application/x-www-form-urlencoded",
+             body: Ui,
+             estimatedSize: new Blob([Ui]).size
+           }
```

#### 269. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6028-L6029` → after: `L5075-L5396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5075-L5396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5075-L5396) · [Before (L6028-L6029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6028-L6029)

```diff
-         return VV
-       }
+         const ei = cG(ui);
+         return {
+           contentType: "application/json",
+           body: ei,
+           estimatedSize: new Blob([ei]).size
+         }
+       },
+       rv = ii => {
+         const ui = () => "sendBeacon" === ii.transport ? {
+           url: hv(ii.url, {
+             compression: YI.Base64
+           }),
+           encodedBody: gv(sR(sR({}, ii), {}, {
+             compression: YI.Base64,
+             _encodedBody: void 0
+           }))
+ ... (306 more added lines; see GitHub link above)
```

#### 270. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6031-L6034` → after: `L5398-L5413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5398-L5413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5398-L5413) · [Before (L6031-L6034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6031-L6034)

```diff
-     const dV = /(flat\s)?\s*varying\s*.*/;
-     class XV {
-       constructor() {
-         this.shaderLanguage = 0
+     var Fv = class {
+       constructor(ii, ui) {
+         this._isPaused = !0, this._queue = [], this._flushTimeoutMs = BU((null == ui ? void 0 : ui.flush_interval_ms) || 3e3, 250, 5e3, cm.createLogger("flush interval"), 3e3), this._sendRequest = ii
+       }
+       enqueue(ii) {
+         this._queue.push(ii), this._flushTimeout || this._setFlushTimeout()
+       }
+       unload() {
+         this._clearFlushTimeout();
+         const ii = this._queue.length > 0 ? this._formatQueue() : {},
+           ui = Object.values(ii);
+         [...ui.filter((ii => 0 === ii.url.indexOf("/e"))), ...ui.filter((ii => 0 !== ii.url.indexOf("/e")))].map((ii => {
+           this._sendRequestSafely(sR(sR({}, ii), {}, {
+             callback: void 0
+           }), "sendBeacon")
+         }))
```

#### 271. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6036-L6037` → after: `L5415-L5416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5415-L5416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5415-L5416) · [Before (L6036-L6037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6036-L6037)

```diff
-       attributeProcessor(VV) {
-         return VV.replace("attribute", "in")
+       enable() {
+         this._isPaused = !1, this._setFlushTimeout()
```

#### 272. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6039-L6040` → after: `L5418-L5421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5418-L5421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5418-L5421) · [Before (L6039-L6040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6039-L6040)

```diff
-       varyingCheck(VV, GV) {
-         return dV.test(VV)
+       _setFlushTimeout() {
+         this._isPaused || (this._flushTimeout = setTimeout((() => {
+           this._clearFlushTimeout(), this._flush()
+         }), this._flushTimeoutMs))
```

#### 273. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6042-L6043` → after: `L5423-L5427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5423-L5427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5423-L5427) · [Before (L6042-L6043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6042-L6043)

```diff
-       varyingProcessor(VV, GV) {
-         return VV.replace("varying", GV ? "in" : "out")
+       _flush() {
+         if (this._queue.length > 0) {
+           const ii = this._formatQueue();
+           for (const ui in ii) this._sendRequestSafely(ii[ui])
+         }
```

#### 274. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6045-L6054` → after: `L5429-L5433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5429-L5433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5429-L5433) · [Before (L6045-L6054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6045-L6054)

```diff
-       postProcessor(VV, GV, FV) {
-         const kV = -1 !== VV.search(/#extension.+GL_EXT_draw_buffers.+require/);
-         if (VV = (VV = VV.replace(/#extension.+(GL_OVR_multiview2|GL_OES_standard_derivatives|GL_EXT_shader_texture_lod|GL_EXT_frag_depth|GL_EXT_draw_buffers).+(enable|require)/g, "")).replace(/texture2D\s*\(/g, "texture("), FV) {
-           const FV = -1 !== VV.search(/layout *\(location *= *0\) *out/g),
-             iV = -1 !== GV.indexOf("#define DUAL_SOURCE_BLENDING"),
-             lV = iV ? "layout(location = 0, index = 0) out vec4 glFragColor;\nlayout(location = 0, index = 1) out vec4 glFragColor2;\n" : "layout(location = 0) out vec4 glFragColor;\n";
-           iV && (VV = "#extension GL_EXT_blend_func_extended : require\n" + VV), VV = (VV = (VV = (VV = (VV = (VV = (VV = VV.replace(/texture2DLodEXT\s*\(/g, "textureLod(")).replace(/textureCubeLodEXT\s*\(/g, "textureLod(")).replace(/textureCube\s*\(/g, "texture(")).replace(/gl_F … [truncated]
-         } else {
-           GV.indexOf("#define VERTEXOUTPUT_INVARIANT") >= 0 && (VV = "invariant gl_Position;\n" + VV);
-           if (-1 !== GV.indexOf("#define MULTIVIEW")) return "#extension GL_OVR_multiview2 : require\nlayout (num_views = 2) in;\n" + VV
+       _sendRequestSafely(ii, ui) {
+         try {
+           this._sendRequest(ii, ui)
+         } catch (ii) {
+           cm.error(ii)
```

#### 275. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6058-L6091` → after: `L5436-L5437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5436-L5437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5436-L5437) · [Before (L6058-L6091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6058-L6091)

```diff
-     }
-     var MV = FV(43414),
-       LV = FV(43422),
-       jV = FV(43429),
-       RV = FV(43315),
-       eV = FV(43371),
-       gV = FV(43351),
-       YV = FV(43438),
-       wV = FV(43408);
-     class oV {}
-     class OV extends lV.e {
-       get name() {
-         return this._name
-       }
-       set name(VV) {
-         this._name = VV
- ... (18 more removed lines; see GitHub link above)
+       _clearFlushTimeout() {
+         clearTimeout(this._flushTimeout), this._flushTimeout = void 0
```

#### 276. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6093-L6094` → after: `L5439-L5458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5439-L5458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5439-L5458) · [Before (L6093-L6094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6093-L6094)

```diff
-       snapshotRenderingReset() {
-         this.snapshotRendering = !1
+       _formatQueue() {
+         const ii = {},
+           ui = {};
+         xm(this._queue, (Ui => {
+           var ei;
+           const Ri = Ui,
+             Wi = ((Ri ? Ri.batchKey : null) || Ri.url) + (Ri.batchGroup ? `:${Ri.batchGroup}` : "");
+           hU(ii[Wi]) && (ii[Wi] = sR(sR({}, Ri), {}, {
+             data: [],
+             callback: void 0,
+             fireCallbackOnDrop: void 0
+           }), ui[Wi] = []), null === (ei = ii[Wi].data) || void 0 === ei || ei.push(Ri.data), Ri.callback && ui[Wi].push(Ri.callback)
+         }));
+         for (const Ui in ui) {
+           const ei = ui[Ui];
+           ei.length && (ii[Ui].callback = ii => {
+ ... (4 more added lines; see GitHub link above)
```

#### 277. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6096-L6128` → after: `L5460-L5493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5460-L5493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5460-L5493) · [Before (L6096-L6128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6096-L6128)

```diff
-       constructor(VV, GV, FV, kV) {
-         if (FV = FV || {}, super(GV ?? FV.antialias, FV, kV), this._name = "WebGL", this.forcePOTTextures = !1, this.validateShaderPrograms = !1, this.disableUniformBuffers = !1, this._webGLVersion = 1, this._integerMRTAttachmentsMask = 0, this._vertexAttribArraysEnabled = [], th … [truncated]
-         let lV;
-         if (VV.getContext) {
-           if (lV = VV, void 0 === FV.preserveDrawingBuffer && (FV.preserveDrawingBuffer = !1), void 0 === FV.xrCompatible && (FV.xrCompatible = !1), navigator && navigator.userAgent) {
-             this._setupMobileChecks();
-             const VV = navigator.userAgent;
-             for (const GV of OV.ExceptionList) {
-               const kV = GV.key,
-                 iV = GV.targets;
-               if (new RegExp(kV).test(VV)) {
-                 if (GV.capture && GV.captureConstraint) {
-                   const FV = GV.capture,
-                     kV = GV.captureConstraint,
-                     iV = new RegExp(FV).exec(VV);
-                   if (iV && iV.length > 0) {
- ... (17 more removed lines; see GitHub link above)
+     };
+     const xv = ["retriesPerformedSoFar"];
+     var av = class {
+         constructor(ii) {
+           this._instance = ii, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
+         }
+         resume() {
+           if (!hU(Lu) && "onLine" in Lu.navigator) {
+             if (this._areWeOnline = Lu.navigator.onLine, this._onlineListener) return;
+             this._onlineListener = () => {
+               this._areWeOnline = !0, this._flush()
+             }, this._offlineListener = () => {
+               this._areWeOnline = !1
+             }, pm(Lu, "online", this._onlineListener), pm(Lu, "offline", this._offlineListener)
+           }
+         }
+ ... (18 more added lines; see GitHub link above)
```

#### 278. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6130-L6147` → after: `L5495-L5535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5495-L5535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5495-L5535) · [Before (L6130-L6147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6130-L6147)

```diff
-           }
-           if (this._doNotHandleContextLost ? this._onContextLost = () => {
-               (0, iV.C)(this._gl)
-             } : (this._onContextLost = VV => {
-               VV.preventDefault(), this._contextWasLost = !0, (0, iV.C)(this._gl), KV.e.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
-             }, this._onContextRestored = () => {
-               this._restoreEngineAfterContextLost((() => this._initGLContext()))
-             }, lV.addEventListener("webglcontextrestored", this._onContextRestored, !1), FV.powerPreference = FV.powerPreference || "high-performance"), lV.addEventListener("webglcontextlost", this._onContextLost, !1), this._badDesktopOS && (FV.xrCompatible = !1), !FV.disableWebG … [truncated]
-             this._gl = lV.getContext("webgl2", FV) || lV.getContext("experimental-webgl2", FV), this._gl && (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2", this._gl.deleteQuery || (this._webGLVersion = 1, this._shaderPlatformName = "WEBGL1"))
-           } catch (dV) {}
-           if (!this._gl) {
-             if (!lV) throw new Error("The provided canvas is null or undefined.");
-             try {
-               this._gl = lV.getContext("webgl", FV) || lV.getContext("experimental-webgl", FV)
-             } catch (dV) {
-               throw new Error("WebGL not supported", {
- ... (2 more removed lines; see GitHub link above)
+             null === (Ri = ei.callback) || void 0 === Ri || Ri.call(ei, ii)
+           }))
+         }
+         _enqueue(ii, ui) {
+           const Ui = ii.retriesPerformedSoFar || 0;
+           ii.retriesPerformedSoFar = Ui + 1;
+           const ei = Math.max(function(ii) {
+               const ui = 3e3 * Math.pow(2, ii),
+                 Ui = ui / 2,
+                 ei = Math.min(18e5, ui),
+                 Ri = (Math.random() - .5) * (ei - Ui);
+               return Math.ceil(ei + Ri)
+             }(Ui), null != ui ? ui : 0),
+             Ri = Date.now() + ei;
+           this._queue.push({
+             retryAt: Ri,
+ ... (25 more added lines; see GitHub link above)
```

#### 279. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6150-L6172` → after: `L5545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5545) · [Before (L6150-L6172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6150-L6172)

```diff
-           if (!this._gl) throw new Error("WebGL not supported")
-         } else {
-           this._gl = VV, lV = this._gl.canvas, this._gl.renderbufferStorageMultisample ? (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2") : this._shaderPlatformName = "WEBGL1";
-           const GV = this._gl.getContextAttributes();
-           GV && (FV.stencil = GV.stencil)
-         }
-         this._sharedInit(lV), this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), void 0 !== FV.useHighPrecisionFloats && (this._highPrecisionShadersAllowed = FV.useHighPrecisionFloats), this.resize(), this._initGLContext(), this._initFeatures();
-         for (let iV = 0; iV < this._caps.maxVertexAttribs; iV++) this._currentBufferPointers[iV] = new oV;
-         this._shaderProcessor = this.SFV > 1 ? new XV : new IV;
-         const fV = `Babylon.js v${OV.Version}`;
-         KV.e.Log(fV + ` - ${this.description}`), this._renderingCanvas && this._renderingCanvas.setAttribute && this._renderingCanvas.setAttribute("data-engine", fV);
-         const yV = (0, iV.E)(this._gl);
-         yV.validateShaderPrograms = this.validateShaderPrograms, yV.parallelShaderCompile = this._caps.parallelShaderCompile
-       }
-       _clearEmptyResources() {
-         this._dummyFramebuffer = null, super._clearEmptyResources()
- ... (7 more removed lines; see GitHub link above)
+           this._queue = []
```

#### 280. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6174-L6249` → after: `L5547-L5558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5547-L5558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5547-L5558) · [Before (L6174-L6249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6174-L6249)

```diff
-         return !0
-       }
-       _initGLContext() {
-         this._caps = {
-           maxTexturesImageUnits: this._gl.getParameter(this._gl.MAX_TEXTURE_IMAGE_UNITS),
-           maxCombinedTexturesImageUnits: this._gl.getParameter(this._gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS),
-           maxVertexTextureImageUnits: this._gl.getParameter(this._gl.MAX_VERTEX_TEXTURE_IMAGE_UNITS),
-           maxTextureSize: this._gl.getParameter(this._gl.MAX_TEXTURE_SIZE),
-           maxSamples: this._webGLVersion > 1 ? this._gl.getParameter(this._gl.MAX_SAMPLES) : 1,
-           maxCubemapTextureSize: this._gl.getParameter(this._gl.MAX_CUBE_MAP_TEXTURE_SIZE),
-           maxRenderTextureSize: this._gl.getParameter(this._gl.MAX_RENDERBUFFER_SIZE),
-           maxVertexAttribs: this._gl.getParameter(this._gl.MAX_VERTEX_ATTRIBS),
-           maxVaryingVectors: this._gl.getParameter(this._gl.MAX_VARYING_VECTORS),
-           maxFragmentUniformVectors: this._gl.getParameter(this._gl.MAX_FRAGMENT_UNIFORM_VECTORS),
-           maxVertexUniformVectors: this._gl.getParameter(this._gl.MAX_VERTEX_UNIFORM_VECTORS),
-           shaderFloatPrecision: 0,
- ... (60 more removed lines; see GitHub link above)
+       },
+       Av = class {
+         constructor(ii) {
+           this._instance = ii, this._updateScrollData = () => {
+             var ii, ui, Ui, ei;
+             this._context || (this._context = {});
+             const Ri = this.scrollElement(),
+               Wi = this.scrollY(),
+               mi = Ri ? Math.max(0, Ri.scrollHeight - Ri.clientHeight) : 0,
+               li = Wi + ((null == Ri ? void 0 : Ri.clientHeight) || 0),
+               Gi = (null == Ri ? void 0 : Ri.scrollHeight) || 0;
+             this._context.lastScrollY = Math.ceil(Wi), this._context.maxScrollY = Math.max(Wi, null !== (ii = this._context.maxScrollY) && void 0 !== ii ? ii : 0), this._context.maxScrollHeight = Math.max(mi, null !== (ui = this._context.maxScrollHeight) && void 0 !== ui ? ui : 0 … [truncated]
```

#### 281. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6252-L6255` → after: `L5561-L5562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5561-L5562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5561-L5562) · [Before (L6252-L6255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6252-L6255)

```diff
-         if (this._webGLVersion > 1) this._caps.depthTextureExtension = !0;
-         else {
-           const VV = this._gl.getExtension("WEBGL_depth_texture");
-           null != VV && (this._caps.depthTextureExtension = !0, this._gl.UNSIGNED_INT_24_8 = VV.UNSIGNED_INT_24_8_WEBGL)
+         get _scrollRoot() {
+           return this._instance.config.scroll_root_selector
```

#### 282. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6257-L6261` → after: `L5564-L5565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5564-L5565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5564-L5565) · [Before (L6257-L6261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6257-L6261)

```diff
-         if (this.disableVertexArrayObjects) this._caps.vertexArrayObject = !1;
-         else if (this._webGLVersion > 1) this._caps.vertexArrayObject = !0;
-         else {
-           const VV = this._gl.getExtension("OES_vertex_array_object");
-           null != VV && (this._caps.vertexArrayObject = !0, this._gl.createVertexArray = VV.createVertexArrayOES.bind(VV), this._gl.bindVertexArray = VV.bindVertexArrayOES.bind(VV), this._gl.deleteVertexArray = VV.deleteVertexArrayOES.bind(VV))
+         getContext() {
+           return this._context
```

#### 283. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6263-L6266` → after: `L5567-L5588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5567-L5588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5567-L5588) · [Before (L6263-L6266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6263-L6266)

```diff
-         if (this._webGLVersion > 1) this._caps.instancedArrays = !0;
-         else {
-           const VV = this._gl.getExtension("ANGLE_instanced_arrays");
-           null != VV ? (this._caps.instancedArrays = !0, this._gl.drawArraysInstanced = VV.drawArraysInstancedANGLE.bind(VV), this._gl.drawElementsInstanced = VV.drawElementsInstancedANGLE.bind(VV), this._gl.vertexAttribDivisor = VV.vertexAttribDivisorANGLE.bind(VV)) : this._caps … [truncated]
+         resetContext() {
+           const ii = this._context;
+           return this._context = void 0, setTimeout(this._updateScrollData, 0), ii
+         }
+         startMeasuringScrollPosition() {
+           pm(Lu, "scroll", this._updateScrollData, {
+             capture: !0
+           }), pm(Lu, "scrollend", this._updateScrollData, {
+             capture: !0
+           }), pm(Lu, "resize", this._updateScrollData)
+         }
+         scrollElement() {
+           var ii;
+           if (!this._scrollRoot) return null == Lu || null === (ii = Lu.document) || void 0 === ii ? void 0 : ii.documentElement;
+           {
+             const ii = OU(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
+ ... (6 more added lines; see GitHub link above)
```

#### 284. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6268-L6274` → after: `L5590-L5595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5590-L5595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5590-L5595) · [Before (L6268-L6274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6268-L6274)

```diff
-         if (this._gl.getShaderPrecisionFormat) {
-           const VV = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.HIGH_FLOAT),
-             GV = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.HIGH_FLOAT);
-           if (VV && GV && (this._caps.highPrecisionShaderSupported = 0 !== VV.precision && 0 !== GV.precision, this._caps.shaderFloatPrecision = Math.min(VV.precision, GV.precision)), !this._shouldUseHighPrecisionShader) {
-             const VV = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.MEDIUM_FLOAT),
-               GV = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.MEDIUM_FLOAT);
-             VV && GV && (this._caps.shaderFloatPrecision = Math.min(VV.precision, GV.precision))
+         _scrollPosition(ii) {
+           var ui, Ui;
+           const ei = "y" === ii ? "scrollTop" : "scrollLeft";
+           if (this._scrollRoot) {
+             const ii = this.scrollElement();
+             return ii && ii[ei] || 0
```

#### 285. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6276` → after: `L5597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5597) · [Before (L6276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6276)

```diff
-           this._caps.shaderFloatPrecision < 10 && (this._caps.shaderFloatPrecision = 10)
+           return Lu ? "y" === ii ? Lu.scrollY || Lu.pageYOffset || (null === (ui = Lu.document) || void 0 === ui || null === (ui = ui.documentElement) || void 0 === ui ? void 0 : ui.scrollTop) || 0 : Lu.scrollX || Lu.pageXOffset || (null === (Ui = Lu.document) || void 0 === Ui || … [truncated]
```

#### 286. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6278-L6294` → after: `L5599-L5617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5599-L5617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5599-L5617) · [Before (L6278-L6294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6278-L6294)

```diff
-         if (this._webGLVersion > 1) this._caps.blendMinMax = !0;
-         else {
-           const VV = this._gl.getExtension("EXT_blend_minmax");
-           null != VV && (this._caps.blendMinMax = !0, this._gl.MAX = VV.MAX_EXT, this._gl.MIN = VV.MIN_EXT)
-         }
-         if (!this._caps.supportSRGBBuffers) {
-           if (this._webGLVersion > 1) this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
-             SRGB: WebGL2RenderingContext.SRGB,
-             SRGB8: WebGL2RenderingContext.SRGB8,
-             SRGB8_ALPHA8: WebGL2RenderingContext.SRGB8_ALPHA8
-           };
-           else {
-             const VV = this._gl.getExtension("EXT_sRGB");
-             null != VV && (this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
-               SRGB: VV.SRGB_EXT,
-               SRGB8: VV.SRGB_ALPHA_EXT,
- ... (1 more removed lines; see GitHub link above)
+         scrollY() {
+           return this._scrollPosition("y")
+         }
+         scrollX() {
+           return this._scrollPosition("x")
+         }
+       };
+     const Mv = ii => UI(null == ii ? void 0 : ii.config.mask_personal_data_properties, null == ii ? void 0 : ii.config.custom_personal_data_properties, null == ii ? void 0 : ii.config.disable_capture_url_hashes);
+     var bv = class {
+         constructor(ii, ui, Ui, ei) {
+           this._onSessionIdCallback = ii => {
+             const ui = this._getStored();
+             if (ui && ui.sessionId === ii) return;
+             const Ui = {
+               sessionId: ii,
+               props: this._sessionSourceParamGenerator(this._instance)
+ ... (3 more added lines; see GitHub link above)
```

#### 287. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6296-L6355` → after: `L5619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5619) · [Before (L6296-L6355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6296-L6355)

```diff
-           }
-           if (this._creationOptions) {
-             const VV = this._creationOptions.forceSRGBBufferSupportState;
-             void 0 !== VV && (this._caps.supportSRGBBuffers = this._caps.supportSRGBBuffers && VV)
-           }
-         }
-         this._depthCullingState.depthTest = !0, this._depthCullingState.depthFunc = this._gl.LEQUAL, this._depthCullingState.depthMask = !0, this._maxSimultaneousTextures = this._caps.maxCombinedTexturesImageUnits;
-         for (let FV = 0; FV < this._maxSimultaneousTextures; FV++) this._nextFreeTextureSlots.push(FV);
-         "Mali-G72" === this._glRenderer && (this._caps.disableMorphTargetTexture = !0)
-       }
-       _initFeatures() {
-         this._features = {
-           forceBitmapOverHTMLImageElement: "undefined" === typeof HTMLImageElement,
-           supportRenderAndCopyToLodForFloatTextures: 1 !== this._webGLVersion,
-           supportDepthStencilTexture: 1 !== this._webGLVersion,
-           supportShadowSamplers: 1 !== this._webGLVersion,
- ... (44 more removed lines; see GitHub link above)
+           }, this._instance = ii, this._sessionIdManager = ui, this._persistence = Ui, this._sessionSourceParamGenerator = ei || Mv, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
```

#### 288. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6357-L6381` → after: `L5621-L5647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5621-L5647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5621-L5647) · [Before (L6357-L6381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6357-L6381)

```diff
-       }
-       extractDriverInfo() {
-         const VV = this.getGlInfo();
-         return VV && VV.renderer ? VV.renderer : ""
-       }
-       getRenderWidth() {
-         return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferWidth : this._gl.drawingBufferWidth
-       }
-       getRenderHeight() {
-         return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferHeight : this._gl.drawingBufferHeight
-       }
-       clear(VV, GV, FV) {
-         let kV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-           iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
-         const lV = this.stencilStateComposer.useStencilGlobalOnly;
-         this.stencilStateComposer.useStencilGlobalOnly = !0, this.applyStates(), this.stencilStateComposer.useStencilGlobalOnly = lV;
- ... (9 more removed lines; see GitHub link above)
+         _getStored() {
+           return this._persistence.props[Ou]
+         }
+         getSetOnceProps() {
+           var ii;
+           const ui = null === (ii = this._getStored()) || void 0 === ii ? void 0 : ii.props;
+           return ui ? "r" in ui ? eI(ui, this._instance.config.disable_capture_url_hashes) : {
+             $referring_domain: ui.referringDomain,
+             $pathname: ui.initialPathName,
+             utm_source: ui.utm_source,
+             utm_campaign: ui.utm_campaign,
+             utm_medium: ui.utm_medium,
+             utm_content: ui.utm_content,
+             utm_term: ui.utm_term
+           } : {}
+         }
+ ... (11 more added lines; see GitHub link above)
```

#### 289. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6385-L6391` → after: `L5650-L5652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5650-L5652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5650-L5652) · [Before (L6385-L6391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6385-L6391)

```diff
-         FV && (this.UFV ? (this._depthCullingState.depthFunc = this._gl.GEQUAL, this._gl.clearDepth(0)) : this._gl.clearDepth(1), fV |= this._gl.DEPTH_BUFFER_BIT), kV && (this._gl.clearStencil(iV), fV |= this._gl.STENCIL_BUFFER_BIT), this._gl.clear(fV)
-       }
-       _clearColorAttachment(VV, GV, FV, kV) {
-         if ((0, YV.h)(FV)) {
-           const FV = (0, YV.j)(kV),
-             iV = FV ? OV._TempClearColorUint32 : OV._TempClearColorInt32;
-           return iV[0] = GV.r, iV[1] = GV.g, iV[2] = GV.b, iV[3] = GV.a, void(FV ? this._gl.clearBufferuiv(this._gl.COLOR, VV, iV) : this._gl.clearBufferiv(this._gl.COLOR, VV, iV))
+         emit(ii, ui) {
+           for (const Ui of this._events[ii] || []) Ui(ui);
+           for (const Ui of this._events["*"] || []) Ui(ii, ui)
```

#### 290. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6393-L6454` → after: `L5654-L5662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5654-L5662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5654-L5662) · [Before (L6393-L6454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6393-L6454)

```diff
-         OV._TempClearColorFloat32[0] = GV.r, OV._TempClearColorFloat32[1] = GV.g, OV._TempClearColorFloat32[2] = GV.b, OV._TempClearColorFloat32[3] = GV.a, this._gl.clearBufferfv(this._gl.COLOR, VV, OV._TempClearColorFloat32)
-       }
-       _viewport(VV, GV, FV, kV) {
-         VV === this._viewportCached.x && GV === this._viewportCached.y && FV === this._viewportCached.z && kV === this._viewportCached.w || (this._viewportCached.x = VV, this._viewportCached.y = GV, this._viewportCached.z = FV, this._viewportCached.w = kV, this._gl.viewport(VV, G … [truncated]
-       }
-       rX() {
-         super.rX(), this._badOS && this.flushFramebuffer()
-       }
-       get performanceMonitor() {
-         throw new Error("Not Supported by ThinEngine")
-       }
-       bindFramebuffer(VV) {
-         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           FV = arguments.length > 2 ? arguments[2] : void 0,
-           kV = arguments.length > 3 ? arguments[3] : void 0,
-           iV = arguments.length > 4 ? arguments[4] : void 0,
- ... (46 more removed lines; see GitHub link above)
+         constructor() {
+           this._events = {}
+         }
+       };
+     const wv = om("[SessionId]"),
+       Bv = 864e5;
+     var pv = class {
+       on(ii, ui) {
+         return this._eventEmitter.on(ii, ui)
```
