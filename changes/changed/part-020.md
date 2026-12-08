# Changed — Bundle Modifications Report (Part 020 / 085)

- **Updated at**: `2026-12-09T00:35 JST`
- **Part**: `20 / 85` (**321** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 019](part-019.md) · [Part 021 →](part-021.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/297.js` (c6caxy.bad429cd → i61msn.7a9e44af · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/297.js` (428 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e)

#### 157. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1232-L1233` → after: `L9275-L9276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9275-L9276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9275-L9276) · [Before (L1232-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1232-L1233)

```diff
-       multiplyByFloats(bb, Lb, Qb, Yb) {
-         return new Xb(this._x * bb, this._y * Lb, this._z * Qb, this._w * Yb)
+       getClassName() {
+         return nA.GREASED_LINE_MATERIAL_NAME
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1235-L1236` → after: `L9278-L9306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9278-L9306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9278-L9306) · [Before (L1235-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1235-L1236)

```diff
-       divide(bb) {
-         return new Xb(this._x / bb.x, this._y / bb.y, this._z / bb.z, this._w / bb.w)
+       getCustomCode(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return this._isGLSL(JP) ? function(PP, JP) {
+           if ("vertex" === PP) {
+             const PP = {
+               CUSTOM_VERTEX_DEFINITIONS: "\n                attribute float grl_widths;\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute vec3 grl_offsets;\n                #endif\n                attribute float grl_colorPointers;\n                v … [truncated]
+               CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    vec3 grlPositionOffset = grl_offsets;\n                #else\n                    vec3 grlPositionOffset = vec3(0.);\n                #endif\n\n                #if … [truncated]
+               CUSTOM_VERTEX_MAIN_END: "\n                grlColorPointer = grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    float grlAspect = grl_aspect_resolution_lineWidth.x;\n                    float grlBaseWidth = grl_aspect_reso … [truncated]
+             };
+             return JP && (PP["!gl_Position\\=viewProjection\\*worldPos;"] = "//"), PP
+           }
+           return "fragment" === PP ? {
+             CUSTOM_FRAGMENT_DEFINITIONS: "\n                    #ifdef PBR\n                         #define grlFinalColor finalColor\n                    #else\n                         #define grlFinalColor color\n                    #endif\n\n                    varying float  … [truncated]
+             CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: "\n                    float grlColorMode = grl_colorMode_visibility_colorsWidth_useColors.x;\n                    float grlVisibility = grl_colorMode_visibility_colorsWidth_useColors.y;\n                    float grlColorsWidth = grl … [truncated]
+           } : null
+         }(PP, this._cameraFacing) : function(PP, JP) {
+ ... (13 more added lines; see GitHub link above)
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1238-L1239` → after: `L9308-L9309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9308-L9309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9308-L9309) · [Before (L1238-L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1238-L1239)

```diff
-       divideToRef(bb, Lb) {
-         return Lb.x = this._x / bb.x, Lb.y = this._y / bb.y, Lb.z = this._z / bb.z, Lb.w = this._w / bb.w, Lb
+       dispose() {
+         this.colorsTexture?.dispose(), super.dispose()
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1241-L1242` → after: `L9311-L9312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9311-L9312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9311-L9312) · [Before (L1241-L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1241-L1242)

```diff
-       divideInPlace(bb) {
-         return this.divideToRef(bb, this)
+       get colors() {
+         return this._colors
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1244-L1245` → after: `L9314-L9315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9314-L9315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9314-L9315) · [Before (L1244-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1244-L1245)

```diff
-       minimizeInPlace(bb) {
-         return bb.x < this._x && (this.x = bb.x), bb.y < this._y && (this.y = bb.y), bb.z < this._z && (this.z = bb.z), bb.w < this._w && (this.w = bb.w), this
+       set colors(PP) {
+         this.setColors(PP)
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1247-L1248` → after: `L9317-L9327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9317-L9327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9317-L9327) · [Before (L1247-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1247-L1248)

```diff
-       maximizeInPlace(bb) {
-         return bb.x > this._x && (this.x = bb.x), bb.y > this._y && (this.y = bb.y), bb.z > this._z && (this.z = bb.z), bb.w > this._w && (this.w = bb.w), this
+       setColors(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const AP = this._colors?.length ?? 0;
+         if (this._colors = PP, null !== PP && 0 !== PP.length) {
+           if (!JP || RP)
+             if (this.colorsTexture && AP === PP.length && !RP) {
+               const JP = HA.Color3toRGBAUint8(PP);
+               this.colorsTexture.update(JP)
+             } else this.colorsTexture?.dispose(), this.colorsTexture = HA.CreateColorsTexture(`${this._material.name}-colors-texture`, PP, this.colorsSampling, this._scene)
+         } else this.colorsTexture?.dispose()
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1250-L1251` → after: `L9329-L9330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9329-L9330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9329-L9330) · [Before (L1250-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1250-L1251)

```diff
-       minimizeInPlaceFromFloats(bb, Lb, Qb, Yb) {
-         return this.x = Math.min(bb, this._x), this.y = Math.min(Lb, this._y), this.z = Math.min(Qb, this._z), this.w = Math.min(Yb, this._w), this
+       updateLazy() {
+         this._colors && this.setColors(this._colors, !1, !0)
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1253-L1254` → after: `L9332-L9333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9332-L9333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9332-L9333) · [Before (L1253-L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1253-L1254)

```diff
-       maximizeInPlaceFromFloats(bb, Lb, Qb, Yb) {
-         return this.x = Math.max(bb, this._x), this.y = Math.max(Lb, this._y), this.z = Math.max(Qb, this._z), this.w = Math.max(Yb, this._w), this
+       get dashCount() {
+         return this._dashCount
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1256-L1257` → after: `L9335-L9336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9335-L9336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9335-L9336) · [Before (L1256-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1256-L1257)

```diff
-       floorToRef(bb) {
-         return bb.x = Math.floor(this._x), bb.y = Math.floor(this._y), bb.z = Math.floor(this._z), bb.w = Math.floor(this._w), bb
+       set dashCount(PP) {
+         this._dashCount = PP, this._dashArray = 1 / PP
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1259-L1260` → after: `L9338-L9339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9338-L9339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9338-L9339) · [Before (L1259-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1259-L1260)

```diff
-       floor() {
-         return new Xb(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z), Math.floor(this._w))
+       get sizeAttenuation() {
+         return this._sizeAttenuation
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1262-L1263` → after: `L9341-L9342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9341-L9342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9341-L9342) · [Before (L1262-L1263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1262-L1263)

```diff
-       fractToRef(bb) {
-         return bb.x = this._x - Math.floor(this._x), bb.y = this._y - Math.floor(this._y), bb.z = this._z - Math.floor(this._z), bb.w = this._w - Math.floor(this._w), bb
+       set sizeAttenuation(PP) {
+         this._sizeAttenuation = PP, this.markAllDefinesAsDirty()
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1265-L1266` → after: `L9344-L9345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9344-L9345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9344-L9345) · [Before (L1265-L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1265-L1266)

```diff
-       fract() {
-         return new Xb(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z), this._w - Math.floor(this._w))
+       get color() {
+         return this._color
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1268-L1269` → after: `L9347-L9348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9347-L9348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9347-L9348) · [Before (L1268-L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1268-L1269)

```diff
-       length() {
-         return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w)
+       set color(PP) {
+         this.setColor(PP)
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1271-L1272` → after: `L9350-L9391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9350-L9391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9350-L9391) · [Before (L1271-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1271-L1272)

```diff
-       lengthSquared() {
-         return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w
+       setColor(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         null === this._color && null !== PP || null !== this._color && null === PP ? (this._color = PP, JP || this.markAllDefinesAsDirty()) : this._color = PP
+       }
+       get colorsDistributionType() {
+         return this._colorsDistributionType
+       }
+       set colorsDistributionType(PP) {
+         this._colorsDistributionType = PP, this.markAllDefinesAsDirty()
+       }
+       get resolution() {
+         return this._resolution
+       }
+       set resolution(PP) {
+         this._aspect = PP.x / PP.y, this._resolution = PP
+       }
+ ... (26 more added lines; see GitHub link above)
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1274-L1275` → after: `L9393-L9394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9393-L9394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9393-L9394) · [Before (L1274-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1274-L1275)

```diff
-       normalize() {
-         return this.normalizeFromLength(this.length())
+       _isGLSL(PP) {
+         return 0 === PP || this._forceGLSL
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1277-L1278` → after: `L9396-L9433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9396-L9433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9396-L9433) · [Before (L1277-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1277-L1278)

```diff
-       normalizeFromLength(bb) {
-         return 0 === bb || 1 === bb ? this : this.scaleInPlace(1 / bb)
+     }
+     nA.GREASED_LINE_MATERIAL_NAME = "GreasedLinePluginMaterial", nA.ForceGLSL = !1;
+     var DA = RP(44955),
+       TA = RP(44969),
+       hA = RP(42694),
+       aA = RP(45017),
+       YA = RP(44393);
+     class iA extends aA.s {
+       constructor(PP, JP, AP) {
+         const fP = JP.Ky(),
+           sP = fP.isWebGPU && !(AP.forceGLSL || iA.ForceGLSL),
+           SP = ["COLOR_DISTRIBUTION_TYPE_LINE 1.", "COLOR_DISTRIBUTION_TYPE_SEGMENT 0.", "COLOR_MODE_SET 0.", "COLOR_MODE_ADD 1.", "COLOR_MODE_MULTIPLY 2."];
+         JP.useRightHandedSystem && SP.push("GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM");
+         const GP = ["position", "grl_widths", "grl_offsets", "grl_colorPointers"];
+         AP.cameraFacing ? (SP.push("GREASED_LINE_CAMERA_FACING"), GP.push("grl_previousAndSide", "grl_nextAndCounters")) : (GP.push("grl_slopes"), GP.push("grl_counters"));
+         const lP = ["grlColorsWidth", "grlUseColors", "grlWidth", "grlColor", "grl_colorModeAndColorDistributionType", "grlResolution", "grlAspect", "grlAizeAttenuation", "grlDashArray", "grlDashOffset", "grlDashRatio", "grlUseDash", "grlVisibility", "grlColors"];
+ ... (22 more added lines; see GitHub link above)
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1280-L1281` → after: `L9435-L9436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9435-L9436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9435-L9436) · [Before (L1280-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1280-L1281)

```diff
-       normalizeToNew() {
-         return this.normalizeToRef(new Xb)
+       dispose() {
+         this._colorsTexture && this._colorsTexture !== yA.EmptyColorsTexture && this._colorsTexture.dispose(), super.dispose()
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1283-L1285` → after: `L9438-L9439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9438-L9439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9438-L9439) · [Before (L1283-L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1283-L1285)

```diff
-       normalizeToRef(bb) {
-         const Lb = this.length();
-         return 0 === Lb || 1 === Lb ? (bb.x = this._x, bb.y = this._y, bb.z = this._z, bb.w = this._w, bb) : this.scaleToRef(1 / Lb, bb)
+       _setColorModeAndColorDistributionType() {
+         this.setVector2("grl_colorModeAndColorDistributionType", new kP.o(this._colorMode, this._colorsDistributionType))
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1287-L1288` → after: `L9441-L9442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9441-L9442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9441-L9442) · [Before (L1287-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1287-L1288)

```diff
-       toVector3() {
-         return new wb(this._x, this._y, this._z)
+       updateLazy() {
+         this._colors && this.setColors(this._colors, !1, !0)
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1290-L1291` → after: `L9444-L9445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9444-L9445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9444-L9445) · [Before (L1290-L1291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1290-L1291)

```diff
-       clone() {
-         return new Xb(this._x, this._y, this._z, this._w)
+       get colors() {
+         return this._colors
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1293-L1294` → after: `L9447-L9448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9447-L9448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9447-L9448) · [Before (L1293-L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1293-L1294)

```diff
-       qD(bb) {
-         return this.x = bb.x, this.y = bb.y, this.z = bb.z, this.w = bb.w, this
+       set colors(PP) {
+         this.setColors(PP)
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1296-L1297` → after: `L9450-L9464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9450-L9464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9450-L9464) · [Before (L1296-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1296-L1297)

```diff
-       vYb(bb, Lb, Qb, Yb) {
-         return this.x = bb, this.y = Lb, this.z = Qb, this.w = Yb, this
+       setColors(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const AP = this._colors?.length ?? 0;
+         if (this._colors = PP, null !== PP && 0 !== PP.length) {
+           if (!JP || RP)
+             if (this._colorsTexture && AP === PP.length && !RP) {
+               const JP = HA.Color3toRGBAUint8(PP);
+               this._colorsTexture.update(JP)
+             } else this._colorsTexture && this._colorsTexture !== yA.EmptyColorsTexture && this._colorsTexture.dispose(), this.colorsTexture = HA.CreateColorsTexture(`${this.name}-colors-texture`, PP, this.colorsSampling, this.YM())
+         } else {
+           this._colorsTexture && this._colorsTexture !== yA.EmptyColorsTexture && this._colorsTexture.dispose();
+           const PP = this.YM();
+           PP && (this.colorsTexture = HA.PrepareEmptyColorsTexture(PP))
+         }
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1299-L1300` → after: `L9466-L9467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9466-L9467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9466-L9467) · [Before (L1299-L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1299-L1300)

```diff
-       set(bb, Lb, Qb, Yb) {
-         return this.vYb(bb, Lb, Qb, Yb)
+       get colorsTexture() {
+         return this._colorsTexture ?? null
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1302-L1303` → after: `L9469-L9470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9469-L9470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9469-L9470) · [Before (L1302-L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1302-L1303)

```diff
-       sYb(bb) {
-         return this.x = this.y = this.z = this.w = bb, this
+       set colorsTexture(PP) {
+         this._colorsTexture = PP, this.setFloat("grlColorsWidth", this._colorsTexture.getSize().width), this.setTexture("grlColors", this._colorsTexture)
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1305-L1306` → after: `L9472-L9473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9472-L9473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9472-L9473) · [Before (L1305-L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1305-L1306)

```diff
-       dot(bb) {
-         return this._x * bb.x + this._y * bb.y + this._z * bb.z + this._w * bb.w
+       get width() {
+         return this._width
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1308-L1309` → after: `L9475-L9476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9475-L9476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9475-L9476) · [Before (L1308-L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1308-L1309)

```diff
-       static FromArray(bb, Lb) {
-         return Lb || (Lb = 0), new Xb(bb[Lb], bb[Lb + 1], bb[Lb + 2], bb[Lb + 3])
+       set width(PP) {
+         this._width = PP, this.setFloat("grlWidth", PP)
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1311-L1312` → after: `L9478-L9479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9478-L9479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9478-L9479) · [Before (L1311-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1311-L1312)

```diff
-       static FromArrayToRef(bb, Lb, Qb) {
-         return Qb.x = bb[Lb], Qb.y = bb[Lb + 1], Qb.z = bb[Lb + 2], Qb.w = bb[Lb + 3], Qb
+       get useColors() {
+         return this._useColors
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1314-L1315` → after: `L9481-L9482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9481-L9482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9481-L9482) · [Before (L1314-L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1314-L1315)

```diff
-       static FromFloatArrayToRef(bb, Lb, Qb) {
-         return Xb.FromArrayToRef(bb, Lb, Qb), Qb
+       set useColors(PP) {
+         this._useColors = PP, this.setFloat("grlUseColors", HA.BooleanToNumber(PP))
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1317-L1318` → after: `L9484-L9485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9484-L9485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9484-L9485) · [Before (L1317-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1317-L1318)

```diff
-       static FromFloatsToRef(bb, Lb, Qb, Yb, Vb) {
-         return Vb.x = bb, Vb.y = Lb, Vb.z = Qb, Vb.w = Yb, Vb
+       get colorsSampling() {
+         return this._colorsSampling
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1320-L1321` → after: `L9487-L9488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9487-L9488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9487-L9488) · [Before (L1320-L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1320-L1321)

```diff
-       static Zero() {
-         return new Xb(0, 0, 0, 0)
+       set colorsSampling(PP) {
+         this._colorsSampling = PP
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1323-L1324` → after: `L9490-L9491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9490-L9491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9490-L9491) · [Before (L1323-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1323-L1324)

```diff
-       static One() {
-         return new Xb(1, 1, 1, 1)
+       get visibility() {
+         return this._visibility
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1326-L1329` → after: `L9493-L9494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9493-L9494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9493-L9494) · [Before (L1326-L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1326-L1329)

```diff
-       static Random() {
-         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         return new Xb((0, rb.RandomRange)(bb, Lb), (0, rb.RandomRange)(bb, Lb), (0, rb.RandomRange)(bb, Lb), (0, rb.RandomRange)(bb, Lb))
+       set visibility(PP) {
+         this._visibility = PP, this.setFloat("grlVisibility", PP)
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1331-L1335` → after: `L9496-L9497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9496-L9497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9496-L9497) · [Before (L1331-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1331-L1335)

```diff
-       static RandomToRef() {
-         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           Qb = arguments.length > 2 ? arguments[2] : void 0;
-         return Qb.x = (0, rb.RandomRange)(bb, Lb), Qb.y = (0, rb.RandomRange)(bb, Lb), Qb.z = (0, rb.RandomRange)(bb, Lb), Qb.w = (0, rb.RandomRange)(bb, Lb), Qb
+       get useDash() {
+         return this._useDash
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1337-L1338` → after: `L9499-L9500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9499-L9500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9499-L9500) · [Before (L1337-L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1337-L1338)

```diff
-       static Clamp(bb, Lb, Qb) {
-         return Xb.ClampToRef(bb, Lb, Qb, new Xb)
+       set useDash(PP) {
+         this._useDash = PP, this.setFloat("grlUseDash", HA.BooleanToNumber(PP))
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1340-L1341` → after: `L9502-L9503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9502-L9503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9502-L9503) · [Before (L1340-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1340-L1341)

```diff
-       static ClampToRef(bb, Lb, Qb, Yb) {
-         return Yb.x = (0, rb.Clamp)(bb.x, Lb.x, Qb.x), Yb.y = (0, rb.Clamp)(bb.y, Lb.y, Qb.y), Yb.z = (0, rb.Clamp)(bb.z, Lb.z, Qb.z), Yb.w = (0, rb.Clamp)(bb.w, Lb.w, Qb.w), Yb
+       get dashOffset() {
+         return this._dashOffset
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1343-L1344` → after: `L9505-L9506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9505-L9506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9505-L9506) · [Before (L1343-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1343-L1344)

```diff
-       static CheckExtends(bb, Lb, Qb) {
-         Lb.minimizeInPlace(bb), Qb.maximizeInPlace(bb)
+       set dashOffset(PP) {
+         this._dashOffset = PP, this.setFloat("grlDashOffset", PP)
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1346-L1347` → after: `L9508-L9509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9508-L9509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9508-L9509) · [Before (L1346-L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1346-L1347)

```diff
-       static get ZeroReadOnly() {
-         return Xb._ZeroReadOnly
+       get dashRatio() {
+         return this._dashRatio
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1349-L1350` → after: `L9511-L9512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9511-L9512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9511-L9512) · [Before (L1349-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1349-L1350)

```diff
-       static Normalize(bb) {
-         return Xb.NormalizeToRef(bb, new Xb)
+       set dashRatio(PP) {
+         this._dashRatio = PP, this.setFloat("grlDashRatio", PP)
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1352-L1353` → after: `L9514-L9515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9514-L9515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9514-L9515) · [Before (L1352-L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1352-L1353)

```diff
-       static NormalizeToRef(bb, Lb) {
-         return bb.normalizeToRef(Lb), Lb
+       get dashCount() {
+         return this._dashCount
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1355-L1357` → after: `L9517-L9518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9517-L9518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9517-L9518) · [Before (L1355-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1355-L1357)

```diff
-       static Minimize(bb, Lb) {
-         const Qb = new Xb;
-         return Qb.qD(bb), Qb.minimizeInPlace(Lb), Qb
+       set dashCount(PP) {
+         this._dashCount = PP, this._dashArray = 1 / PP, this.setFloat("grlDashArray", this._dashArray)
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1359-L1361` → after: `L9520-L9521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9520-L9521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9520-L9521) · [Before (L1359-L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1359-L1361)

```diff
-       static Maximize(bb, Lb) {
-         const Qb = new Xb;
-         return Qb.qD(bb), Qb.maximizeInPlace(Lb), Qb
+       get sizeAttenuation() {
+         return this._sizeAttenuation
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1363-L1364` → after: `L9523-L9524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9523-L9524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9523-L9524) · [Before (L1363-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1363-L1364)

```diff
-       static Distance(bb, Lb) {
-         return Math.sqrt(Xb.DistanceSquared(bb, Lb))
+       set sizeAttenuation(PP) {
+         this._sizeAttenuation = PP, this.setFloat("grlSizeAttenuation", HA.BooleanToNumber(PP))
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1366-L1371` → after: `L9526-L9527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9526-L9527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9526-L9527) · [Before (L1366-L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1366-L1371)

```diff
-       static DistanceSquared(bb, Lb) {
-         const Qb = bb.x - Lb.x,
-           Yb = bb.y - Lb.y,
-           Vb = bb.z - Lb.z,
-           Hb = bb.w - Lb.w;
-         return Qb * Qb + Yb * Yb + Vb * Vb + Hb * Hb
+       get color() {
+         return this._color
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1373-L1374` → after: `L9529-L9530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9529-L9530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9529-L9530) · [Before (L1373-L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1373-L1374)

```diff
-       static Center(bb, Lb) {
-         return Xb.CenterToRef(bb, Lb, new Xb)
+       set color(PP) {
+         this.setColor(PP)
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1376-L1377` → after: `L9532-L9533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9532-L9533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9532-L9533) · [Before (L1376-L1377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1376-L1377)

```diff
-       static CenterToRef(bb, Lb, Qb) {
-         return Qb.x = (bb.x + Lb.x) / 2, Qb.y = (bb.y + Lb.y) / 2, Qb.z = (bb.z + Lb.z) / 2, Qb.w = (bb.w + Lb.w) / 2, Qb
+       setColor(PP) {
+         PP = PP ?? yA.DEFAULT_COLOR, this._color = PP, this.setColor3("grlColor", PP)
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1379-L1380` → after: `L9535-L9536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9535-L9536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9535-L9536) · [Before (L1379-L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1379-L1380)

```diff
-       static TransformCoordinates(bb, Lb) {
-         return Xb.TransformCoordinatesToRef(bb, Lb, new Xb)
+       get colorsDistributionType() {
+         return this._colorsDistributionType
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1382-L1383` → after: `L9538-L9539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9538-L9539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9538-L9539) · [Before (L1382-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1382-L1383)

```diff
-       static TransformCoordinatesToRef(bb, Lb, Qb) {
-         return Xb.TransformCoordinatesFromFloatsToRef(bb._x, bb._y, bb._z, Lb, Qb), Qb
+       set colorsDistributionType(PP) {
+         this._colorsDistributionType = PP, this._setColorModeAndColorDistributionType()
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1385-L1391` → after: `L9541-L9542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9541-L9542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9541-L9542) · [Before (L1385-L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1385-L1391)

```diff
-       static TransformCoordinatesFromFloatsToRef(bb, Lb, Qb, Yb, Vb) {
-         const Hb = Yb.m,
-           Sb = bb * Hb[0] + Lb * Hb[4] + Qb * Hb[8] + Hb[12],
-           rb = bb * Hb[1] + Lb * Hb[5] + Qb * Hb[9] + Hb[13],
-           fb = bb * Hb[2] + Lb * Hb[6] + Qb * Hb[10] + Hb[14],
-           mb = bb * Hb[3] + Lb * Hb[7] + Qb * Hb[11] + Hb[15];
-         return Vb.x = Sb, Vb.y = rb, Vb.z = fb, Vb.w = mb, Vb
+       get colorMode() {
+         return this._colorMode
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1393-L1394` → after: `L9544-L9545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9544-L9545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9544-L9545) · [Before (L1393-L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1393-L1394)

```diff
-       static TransformNormal(bb, Lb) {
-         return Xb.TransformNormalToRef(bb, Lb, new Xb)
+       set colorMode(PP) {
+         this._colorMode = PP, this._setColorModeAndColorDistributionType()
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1396-L1401` → after: `L9547-L9548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9547-L9548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9547-L9548) · [Before (L1396-L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1396-L1401)

```diff
-       static TransformNormalToRef(bb, Lb, Qb) {
-         const Yb = Lb.m,
-           Vb = bb.x * Yb[0] + bb.y * Yb[4] + bb.z * Yb[8],
-           Hb = bb.x * Yb[1] + bb.y * Yb[5] + bb.z * Yb[9],
-           Sb = bb.x * Yb[2] + bb.y * Yb[6] + bb.z * Yb[10];
-         return Qb.x = Vb, Qb.y = Hb, Qb.z = Sb, Qb.w = bb.w, Qb
+       get resolution() {
+         return this._resolution
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1403-L1405` → after: `L9550-L9551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9550-L9551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9550-L9551) · [Before (L1403-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1403-L1405)

```diff
-       static TransformNormalFromFloatsToRef(bb, Lb, Qb, Yb, Vb, Hb) {
-         const Sb = Vb.m;
-         return Hb.x = bb * Sb[0] + Lb * Sb[4] + Qb * Sb[8], Hb.y = bb * Sb[1] + Lb * Sb[5] + Qb * Sb[9], Hb.z = bb * Sb[2] + Lb * Sb[6] + Qb * Sb[10], Hb.w = Yb, Hb
+       set resolution(PP) {
+         this._resolution = PP, this.setVector2("grlResolution", PP), this.setFloat("grlAspect", PP.x / PP.y)
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1407-L1409` → after: `L9553-L9571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9553-L9571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9553-L9571) · [Before (L1407-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1407-L1409)

```diff
-       static FromVector3(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return new Xb(bb._x, bb._y, bb._z, Lb)
+       serialize() {
+         const PP = super.serialize(),
+           JP = {
+             colorDistributionType: this._colorsDistributionType,
+             colorsSampling: this._colorsSampling,
+             colorMode: this._colorMode,
+             color: this._color,
+             dashCount: this._dashCount,
+             dashOffset: this._dashOffset,
+             dashRatio: this._dashRatio,
+             resolution: this._resolution,
+             sizeAttenuation: this._sizeAttenuation,
+             useColors: this._useColors,
+             useDash: this._useDash,
+             visibility: this._visibility,
+             width: this._width,
+ ... (3 more added lines; see GitHub link above)
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1411-L1412` → after: `L9573-L9575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9573-L9575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9573-L9575) · [Before (L1411-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1411-L1412)

```diff
-       static Dot(bb, Lb) {
-         return bb.x * Lb.x + bb.y * Lb.y + bb.z * Lb.z + bb.w * Lb.w
+       parse(PP, JP, RP) {
+         const AP = PP.greasedLineMaterialOptions;
+         this._colorsTexture?.dispose(), AP.color && (this.color = AP.color), AP.colorDistributionType && (this.colorsDistributionType = AP.colorDistributionType), AP.colorsSampling && (this.colorsSampling = AP.colorsSampling), AP.colorMode && (this.colorMode = AP.colorMode), AP.u … [truncated]
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1415-L1418` → after: `L9578-L9591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9578-L9591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9578-L9591) · [Before (L1415-L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1415-L1418)

```diff
-     Xb._V8PerformanceHack = new Xb(.5, .5, .5, .5), Xb._ZeroReadOnly = Xb.Zero();
-     class Gb {
-       get x() {
-         return this._x
+     var WA, mA, OA;
+     iA.ForceGLSL = !1,
+       function(PP) {
+         PP[PP.POINTS_MODE_POINTS = 0] = "POINTS_MODE_POINTS", PP[PP.POINTS_MODE_PATHS = 1] = "POINTS_MODE_PATHS"
+       }(WA || (WA = {})),
+       function(PP) {
+         PP[PP.FACES_MODE_SINGLE_SIDED = 0] = "FACES_MODE_SINGLE_SIDED", PP[PP.FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING = 1] = "FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING", PP[PP.FACES_MODE_DOUBLE_SIDED = 2] = "FACES_MODE_DOUBLE_SIDED"
+       }(mA || (mA = {})),
+       function(PP) {
+         PP[PP.AUTO_DIRECTIONS_FROM_FIRST_SEGMENT = 0] = "AUTO_DIRECTIONS_FROM_FIRST_SEGMENT", PP[PP.AUTO_DIRECTIONS_FROM_ALL_SEGMENTS = 1] = "AUTO_DIRECTIONS_FROM_ALL_SEGMENTS", PP[PP.AUTO_DIRECTIONS_ENHANCED = 2] = "AUTO_DIRECTIONS_ENHANCED", PP[PP.AUTO_DIRECTIONS_FACE_TO = 3] = … [truncated]
+       }(OA || (OA = {}));
+     class rA extends DA.c {
+       constructor(PP, JP, RP) {
+         super(PP, JP, null, null, !1, !1), this.name = PP, this._options = RP, this._lazy = !1, this._updatable = !1, this._engine = JP.Ky(), this._lazy = RP.lazy ?? !1, this._updatable = RP.updatable ?? !1, this._vertexPositions = [], this._indices = [], this._uvs = [], this._po … [truncated]
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1420-L1424` → after: `L9593-L9594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9593-L9594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9593-L9594) · [Before (L1420-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1420-L1424)

```diff
-       set x(bb) {
-         this._x = bb, this._isDirty = !0
-       }
-       get y() {
-         return this._y
+       getClassName() {
+         return "GreasedLineMesh"
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1426-L1427` → after: `L9596-L9600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9596-L9600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9596-L9600) · [Before (L1426-L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1426-L1427)

```diff
-       set y(bb) {
-         this._y = bb, this._isDirty = !0
+       _updateWidthsWithValue(PP) {
+         let JP = 0;
+         for (const AP of this._points) JP += AP.length;
+         const RP = JP / 3 * 2 - this._widths.length;
+         for (let AP = 0; AP < RP; AP++) this._widths.push(PP)
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1429-L1430` → after: `L9602-L9603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9602-L9603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9602-L9603) · [Before (L1429-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1429-L1430)

```diff
-       get z() {
-         return this._z
+       updateLazy() {
+         this._setPoints(this._points), this._options.colorPointers || this._updateColorPointers(), this._createVertexBuffers(this._options.ribbonOptions?.smoothShading), !this.Uy && this.refreshBoundingInfo(), this.greasedLineMaterial?.updateLazy()
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1432-L1433` → after: `L9605-L9607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9605-L9607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9605-L9607) · [Before (L1432-L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1432-L1433)

```diff
-       set z(bb) {
-         this._z = bb, this._isDirty = !0
+       addPoints(PP, JP) {
+         for (const RP of PP) this._points.push(RP);
+         this._lazy || this.setPoints(this._points, JP)
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1435-L1436` → after: `L9609-L9611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9609-L9611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9609-L9611) · [Before (L1435-L1436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1435-L1436)

```diff
-       get w() {
-         return this._w
+       dispose(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         super.dispose(PP, JP)
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1438-L1439` → after: `L9613-L9614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9613-L9614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9613-L9614) · [Before (L1438-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1438-L1439)

```diff
-       set w(bb) {
-         this._w = bb, this._isDirty = !0
+       isLazy() {
+         return this._lazy
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1441-L1446` → after: `L9616-L9617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9616-L9617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9616-L9617) · [Before (L1441-L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1441-L1446)

```diff
-       constructor() {
-         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
-         this._isDirty = !0, this._x = bb, this._y = Lb, this._z = Qb, this._w = Yb
+       get uvs() {
+         return this._uvs
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1448-L1449` → after: `L9619-L9620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9619-L9620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9619-L9620) · [Before (L1448-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1448-L1449)

```diff
-       toString() {
-         return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
+       set uvs(PP) {
+         this._uvs = PP instanceof Float32Array ? PP : new Float32Array(PP), this._createVertexBuffers()
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1451-L1452` → after: `L9622-L9623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9622-L9623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9622-L9623) · [Before (L1451-L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1451-L1452)

```diff
-       getClassName() {
-         return "Quaternion"
+       get offsets() {
+         return this._offsets
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1454-L1456` → after: `L9625-L9626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9625-L9626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9625-L9626) · [Before (L1454-L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1454-L1456)

```diff
-       getHashCode() {
-         let bb = Ab(this._x);
-         return bb = 397 * bb ^ Ab(this._y), bb = 397 * bb ^ Ab(this._z), bb = 397 * bb ^ Ab(this._w), bb
+       set offsets(PP) {
+         this.material instanceof iA && this.material.setDefine("GREASED_LINE_USE_OFFSETS", PP?.length > 0), this._offsets = PP, this._offsetsBuffer ? this._offsetsBuffer.update(PP) : this._createOffsetsBuffer(PP)
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1458-L1459` → after: `L9628-L9629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9628-L9629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9628-L9629) · [Before (L1458-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1458-L1459)

```diff
-       hrb() {
-         return [this._x, this._y, this._z, this._w]
+       get widths() {
+         return this._widths
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1461-L1463` → after: `L9631-L9632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9631-L9632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9631-L9632) · [Before (L1461-L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1461-L1463)

```diff
-       toArray(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return bb[Lb] = this._x, bb[Lb + 1] = this._y, bb[Lb + 2] = this._z, bb[Lb + 3] = this._w, this
+       set widths(PP) {
+         this._widths = PP, this._lazy || this._widthsBuffer && this._widthsBuffer.update(PP)
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1465-L1467` → after: `L9634-L9635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9634-L9635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9634-L9635) · [Before (L1465-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1465-L1467)

```diff
-       HF(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return Gb.FromArrayToRef(bb, Lb, this)
+       get colorPointers() {
+         return this._colorPointers
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1469-L1470` → after: `L9637-L9638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9637-L9638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9637-L9638) · [Before (L1469-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1469-L1470)

```diff
-       equals(bb) {
-         return bb && this._x === bb._x && this._y === bb._y && this._z === bb._z && this._w === bb._w
+       set colorPointers(PP) {
+         this._colorPointers = PP, this._lazy || this._colorPointersBuffer && this._colorPointersBuffer.update(PP)
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1472-L1474` → after: `L9640-L9643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9640-L9643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9640-L9643) · [Before (L1472-L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1472-L1474)

```diff
-       equalsWithEpsilon(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yb.b;
-         return bb && (0, rb.WithinEpsilon)(this._x, bb._x, Lb) && (0, rb.WithinEpsilon)(this._y, bb._y, Lb) && (0, rb.WithinEpsilon)(this._z, bb._z, Lb) && (0, rb.WithinEpsilon)(this._w, bb._w, Lb)
+       get greasedLineMaterial() {
+         if (this.material && this.material instanceof iA) return this.material;
+         const PP = this.material?.pluginManager?.getPlugin(nA.GREASED_LINE_MATERIAL_NAME);
+         return PP || void 0
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1476-L1478` → after: `L9645-L9647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9645-L9647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9645-L9647) · [Before (L1476-L1478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1476-L1478)

```diff
-       isApprox(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yb.b;
-         return bb && ((0, rb.WithinEpsilon)(this._x, bb._x, Lb) && (0, rb.WithinEpsilon)(this._y, bb._y, Lb) && (0, rb.WithinEpsilon)(this._z, bb._z, Lb) && (0, rb.WithinEpsilon)(this._w, bb._w, Lb) || (0, rb.WithinEpsilon)(this._x, -bb._x, Lb) && (0, rb.WithinEpsilon)(this._y, - … [truncated]
+       get points() {
+         const PP = [];
+         return hA.b.DeepCopy(this._points, PP), PP
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1480-L1481` → after: `L9649-L9650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9649-L9650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9649-L9650) · [Before (L1480-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1480-L1481)

```diff
-       clone() {
-         return new Gb(this._x, this._y, this._z, this._w)
+       setPoints(PP, JP) {
+         this._points = HA.ConvertPoints(PP, JP?.pointsOptions ?? this._options.pointsOptions), this._updateWidths(), JP?.colorPointers || this._updateColorPointers(), this._setPoints(this._points, JP)
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1483-L1484` → after: `L9652-L9653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9652-L9653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9652-L9653) · [Before (L1483-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1483-L1484)

```diff
-       qD(bb) {
-         return this._x = bb._x, this._y = bb._y, this._z = bb._z, this._w = bb._w, this._isDirty = !0, this
+       _initGreasedLine() {
+         this._vertexPositions = [], this._indices = [], this._uvs = []
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1486-L1487` → after: `L9655-L9664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9655-L9664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9655-L9664) · [Before (L1486-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1486-L1487)

```diff
-       vYb(bb, Lb, Qb, Yb) {
-         return this._x = bb, this._y = Lb, this._z = Qb, this._w = Yb, this._isDirty = !0, this
+       _createLineOptions() {
+         return {
+           points: this._points,
+           colorPointers: this._colorPointers,
+           lazy: this._lazy,
+           updatable: this._updatable,
+           uvs: this._uvs,
+           widths: this._widths,
+           ribbonOptions: this._options.ribbonOptions
+         }
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1489-L1490` → after: `L9666-L9667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9666-L9667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9666-L9667) · [Before (L1489-L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1489-L1490)

```diff
-       set(bb, Lb, Qb, Yb) {
-         return this.vYb(bb, Lb, Qb, Yb)
+       serialize(PP) {
+         super.serialize(PP), PP.type = this.getClassName(), PP.lineOptions = this._createLineOptions()
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1492-L1493` → after: `L9669-L9672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9669-L9672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9669-L9672) · [Before (L1492-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1492-L1493)

```diff
-       sYb(bb) {
-         return this.vYb(bb, bb, bb, bb)
+       _createVertexBuffers() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         const JP = new TA.b;
+         return JP.positions = this._vertexPositions, JP.indices = this._indices, JP.uvs = this._uvs, PP && (JP.normals = [], TA.b.ComputeNormals(this._vertexPositions, this._indices, JP.normals)), JP.applyToMesh(this, this._options.updatable), JP
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1495-L1496` → after: `L9674-L9677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9674-L9677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9674-L9677) · [Before (L1495-L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1495-L1496)

```diff
-       add(bb) {
-         return new Gb(this._x + bb._x, this._y + bb._y, this._z + bb._z, this._w + bb._w)
+       _createOffsetsBuffer(PP) {
+         const JP = this._scene.Ky(),
+           RP = new qP.c(JP, PP, this._updatable, 3);
+         this.setVerticesBuffer(RP.createVertexBuffer("grl_offsets", 0, 3)), this._offsetsBuffer = RP
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1498-L1499` → after: `L9679-L9682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9679-L9682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9679-L9682) · [Before (L1498-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1498-L1499)

```diff
-       addInPlace(bb) {
-         return this._x += bb._x, this._y += bb._y, this._z += bb._z, this._w += bb._w, this._isDirty = !0, this
+     }
+     class XA {
+       constructor(PP, JP) {
+         this._indicesAccessorMap = new Map, this._vertexBufferViewMap = new Map, this._vertexAccessorMap = new Map, this._remappedBufferView = new Map, this._meshMorphTargetMap = new Map, this._vertexMapColorAlpha = new Map, this._exportedNodes = new Set, this._meshMap = new Map, … [truncated]
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1501-L1502` → after: `L9684-L9685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9684-L9685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9684-L9685) · [Before (L1501-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1501-L1502)

```diff
-       addToRef(bb, Lb) {
-         return Lb._x = this._x + bb._x, Lb._y = this._y + bb._y, Lb._z = this._z + bb._z, Lb._w = this._w + bb._w, Lb._isDirty = !0, Lb
+       getIndicesAccessor(PP, JP, RP, AP, fP) {
+         return this._indicesAccessorMap.get(PP)?.get(JP)?.get(RP)?.get(AP)?.get(fP)
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1504-L1505` → after: `L9687-L9695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9687-L9695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9687-L9695) · [Before (L1504-L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1504-L1505)

```diff
-       addInPlaceFromFloats(bb, Lb, Qb, Yb) {
-         return this._x += bb, this._y += Lb, this._z += Qb, this._w += Yb, this._isDirty = !0, this
+       setIndicesAccessor(PP, JP, RP, AP, fP, sP) {
+         let SP = this._indicesAccessorMap.get(PP);
+         SP || (SP = new Map, this._indicesAccessorMap.set(PP, SP));
+         let GP = SP.get(JP);
+         GP || (GP = new Map, SP.set(JP, GP));
+         let lP = GP.get(RP);
+         lP || (lP = new Map, GP.set(RP, lP));
+         let wP = lP.get(AP);
+         wP || (wP = new Map, lP.set(AP, wP)), wP.set(fP, sP)
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1507-L1508` → after: `L9697-L9698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9697-L9698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9697-L9698) · [Before (L1507-L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1507-L1508)

```diff
-       subtractToRef(bb, Lb) {
-         return Lb._x = this._x - bb._x, Lb._y = this._y - bb._y, Lb._z = this._z - bb._z, Lb._w = this._w - bb._w, Lb._isDirty = !0, Lb
+       pushExportedNode(PP) {
+         this._exportedNodes.has(PP) || this._exportedNodes.add(PP)
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1510-L1511` → after: `L9700-L9701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9700-L9701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9700-L9701) · [Before (L1510-L1511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1510-L1511)

```diff
-       subtractFromFloats(bb, Lb, Qb, Yb) {
-         return this.subtractFromFloatsToRef(bb, Lb, Qb, Yb, new Gb)
+       getNodesSet() {
+         return this._exportedNodes
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1513-L1514` → after: `L9703-L9704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9703-L9704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9703-L9704) · [Before (L1513-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1513-L1514)

```diff
-       subtractFromFloatsToRef(bb, Lb, Qb, Yb, Vb) {
-         return Vb._x = this._x - bb, Vb._y = this._y - Lb, Vb._z = this._z - Qb, Vb._w = this._w - Yb, Vb._isDirty = !0, Vb
+       getVertexBufferView(PP) {
+         return this._vertexBufferViewMap.get(PP)
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1516-L1517` → after: `L9706-L9707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9706-L9707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9706-L9707) · [Before (L1516-L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1516-L1517)

```diff
-       subtract(bb) {
-         return new Gb(this._x - bb._x, this._y - bb._y, this._z - bb._z, this._w - bb._w)
+       setVertexBufferView(PP, JP) {
+         this._vertexBufferViewMap.set(PP, JP)
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1519-L1520` → after: `L9709-L9710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9709-L9710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9709-L9710) · [Before (L1519-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1519-L1520)

```diff
-       EAb(bb) {
-         return this._x -= bb._x, this._y -= bb._y, this._z -= bb._z, this._w -= bb._w, this._isDirty = !0, this
+       setRemappedBufferView(PP, JP, RP) {
+         this._remappedBufferView.set(PP, new Map), this._remappedBufferView.get(PP).set(JP, RP)
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1522-L1523` → after: `L9712-L9713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9712-L9713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9712-L9713) · [Before (L1522-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1522-L1523)

```diff
-       scale(bb) {
-         return new Gb(this._x * bb, this._y * bb, this._z * bb, this._w * bb)
+       getRemappedBufferView(PP, JP) {
+         return this._remappedBufferView.get(PP)?.get(JP)
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1525-L1526` → after: `L9715-L9716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9715-L9716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9715-L9716) · [Before (L1525-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1525-L1526)

```diff
-       scaleToRef(bb, Lb) {
-         return Lb._x = this._x * bb, Lb._y = this._y * bb, Lb._z = this._z * bb, Lb._w = this._w * bb, Lb._isDirty = !0, Lb
+       getVertexAccessor(PP, JP, RP) {
+         return this._vertexAccessorMap.get(PP)?.get(JP)?.get(RP)
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1528-L1529` → after: `L9718-L9722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9718-L9722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9718-L9722) · [Before (L1528-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1528-L1529)

```diff
-       scaleInPlace(bb) {
-         return this._x *= bb, this._y *= bb, this._z *= bb, this._w *= bb, this._isDirty = !0, this
+       setVertexAccessor(PP, JP, RP, AP) {
+         let fP = this._vertexAccessorMap.get(PP);
+         fP || (fP = new Map, this._vertexAccessorMap.set(PP, fP));
+         let sP = fP.get(JP);
+         sP || (sP = new Map, fP.set(JP, sP)), sP.set(RP, AP)
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1531-L1532` → after: `L9724-L9725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9724-L9725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9724-L9725) · [Before (L1531-L1532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1531-L1532)

```diff
-       scaleAndAddToRef(bb, Lb) {
-         return Lb._x += this._x * bb, Lb._y += this._y * bb, Lb._z += this._z * bb, Lb._w += this._w * bb, Lb._isDirty = !0, Lb
+       hasVertexColorAlpha(PP) {
+         return this._vertexMapColorAlpha.get(PP) || !1
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1534-L1536` → after: `L9727-L9728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9727-L9728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9727-L9728) · [Before (L1534-L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1534-L1536)

```diff
-       multiply(bb) {
-         const Lb = new Gb(0, 0, 0, 1);
-         return this.multiplyToRef(bb, Lb), Lb
+       setHasVertexColorAlpha(PP, JP) {
+         return this._vertexMapColorAlpha.set(PP, JP)
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1538-L1543` → after: `L9730-L9731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9730-L9731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9730-L9731) · [Before (L1538-L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1538-L1543)

```diff
-       multiplyToRef(bb, Lb) {
-         const Qb = this._x * bb._w + this._y * bb._z - this._z * bb._y + this._w * bb._x,
-           Yb = -this._x * bb._z + this._y * bb._w + this._z * bb._x + this._w * bb._y,
-           Vb = this._x * bb._y - this._y * bb._x + this._z * bb._w + this._w * bb._z,
-           Hb = -this._x * bb._x - this._y * bb._y - this._z * bb._z + this._w * bb._w;
-         return Lb.vYb(Qb, Yb, Vb, Hb), Lb
+       getMesh(PP) {
+         return this._meshMap.get(PP)
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1545-L1546` → after: `L9733-L9734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9733-L9734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9733-L9734) · [Before (L1545-L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1545-L1546)

```diff
-       multiplyInPlace(bb) {
-         return this.multiplyToRef(bb, this)
+       setMesh(PP, JP) {
+         this._meshMap.set(PP, JP)
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1548-L1549` → after: `L9736-L9738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9736-L9738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9736-L9738) · [Before (L1548-L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1548-L1549)

```diff
-       multiplyByFloats(bb, Lb, Qb, Yb) {
-         return this._x *= bb, this._y *= Lb, this._z *= Qb, this._w *= Yb, this._isDirty = !0, this
+       bindMorphDataToMesh(PP, JP) {
+         const RP = this._meshMorphTargetMap.get(PP) || [];
+         this._meshMorphTargetMap.set(PP, RP), -1 === RP.indexOf(JP) && RP.push(JP)
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1551-L1552` → after: `L9740-L9741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9740-L9741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9740-L9741) · [Before (L1551-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1551-L1552)

```diff
-       divide(bb) {
-         throw new ReferenceError("Can not divide a quaternion")
+       getMorphTargetsFromMesh(PP) {
+         return this._meshMorphTargetMap.get(PP)
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1554-L1555` → after: `L9743-L9769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9743-L9769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9743-L9769) · [Before (L1554-L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1554-L1555)

```diff
-       divideToRef(bb, Lb) {
-         throw new ReferenceError("Can not divide a quaternion")
+     }
+     class oA {
+       _ApplyExtension(PP, JP, RP, AP) {
+         if (RP >= JP.length) return Promise.resolve(PP);
+         const fP = AP(JP[RP], PP);
+         return fP ? fP.then((async PP => PP ? await this._ApplyExtension(PP, JP, RP + 1, AP) : null)) : this._ApplyExtension(PP, JP, RP + 1, AP)
+       }
+       _ApplyExtensions(PP, JP) {
+         const RP = [];
+         for (const AP of oA._ExtensionNames) RP.push(this._extensions[AP]);
+         return this._ApplyExtension(PP, RP, 0, JP)
+       }
+       _extensionsPostExportNodeAsync(PP, JP, RP, AP, fP) {
+         return this._ApplyExtensions(JP, ((JP, sP) => JP.postExportNodeAsync && JP.postExportNodeAsync(PP, sP, RP, AP, fP, this._bufferManager)))
+       }
+       _extensionsPostExportMaterialAsync(PP, JP, RP) {
+ ... (11 more added lines; see GitHub link above)
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1557-L1558` → after: `L9771-L9775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9771-L9775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9771-L9775) · [Before (L1557-L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1557-L1558)

```diff
-       divideInPlace(bb) {
-         throw new ReferenceError("Can not divide a quaternion")
+       _extensionsPostExportTextures(PP, JP, RP) {
+         for (const AP of oA._ExtensionNames) {
+           const fP = this._extensions[AP];
+           fP.postExportTexture && fP.postExportTexture(PP, JP, RP)
+         }
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1560-L1561` → after: `L9777-L9781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9777-L9781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9777-L9781) · [Before (L1560-L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1560-L1561)

```diff
-       minimizeInPlace() {
-         throw new ReferenceError("Can not minimize a quaternion")
+       _extensionsPostExportMeshPrimitive(PP) {
+         for (const JP of oA._ExtensionNames) {
+           const RP = this._extensions[JP];
+           RP.postExportMeshPrimitive && RP.postExportMeshPrimitive(PP, this._bufferManager, this._accessors)
+         }
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1563-L1564` → after: `L9783-L9787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9783-L9787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9783-L9787) · [Before (L1563-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1563-L1564)

```diff
-       minimizeInPlaceFromFloats() {
-         throw new ReferenceError("Can not minimize a quaternion")
+       async _extensionsPreGenerateBinaryAsync() {
+         for (const PP of oA._ExtensionNames) {
+           const JP = this._extensions[PP];
+           JP.preGenerateBinaryAsync && await JP.preGenerateBinaryAsync(this._bufferManager)
+         }
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1566-L1567` → after: `L9789-L9793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9789-L9793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9789-L9793) · [Before (L1566-L1567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1566-L1567)

```diff
-       maximizeInPlace() {
-         throw new ReferenceError("Can not maximize a quaternion")
+       _forEachExtensions(PP) {
+         for (const JP of oA._ExtensionNames) {
+           const RP = this._extensions[JP];
+           RP.enabled && PP(RP)
+         }
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1569-L1570` → after: `L9795-L9799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9795-L9799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9795-L9799) · [Before (L1569-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1569-L1570)

```diff
-       maximizeInPlaceFromFloats() {
-         throw new ReferenceError("Can not maximize a quaternion")
+       _extensionsOnExporting() {
+         this._forEachExtensions((PP => {
+           var JP, RP, AP;
+           PP.wasUsed && ((JP = this._glTF).extensionsUsed || (JP.extensionsUsed = []), -1 === this._glTF.extensionsUsed.indexOf(PP.name) && this._glTF.extensionsUsed.push(PP.name), PP.required && ((RP = this._glTF).extensionsRequired || (RP.extensionsRequired = []), -1 === this._ … [truncated]
+         }))
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1572-L1573` → after: `L9801-L9805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9801-L9805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9801-L9805) · [Before (L1572-L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1572-L1573)

```diff
-       dT() {
-         return this.negateToRef(new Gb)
+       _loadExtensions() {
+         for (const PP of oA._ExtensionNames) {
+           const JP = oA._ExtensionFactories[PP](this);
+           this._extensions[PP] = JP
+         }
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1575-L1576` → after: `L9807-L9833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9807-L9833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9807-L9833) · [Before (L1575-L1576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1575-L1576)

```diff
-       negateInPlace() {
-         return this._x = -this._x, this._y = -this._y, this._z = -this._z, this._w = -this._w, this._isDirty = !0, this
+       constructor() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : zP.b.LastCreatedScene,
+           JP = arguments.length > 1 ? arguments[1] : void 0;
+         if (this._glTF = {
+             asset: {
+               generator: `Babylon.js v${yP.c.Version}`,
+               version: "2.0"
+             }
+           }, this._animations = [], this._accessors = [], this._bufferViews = [], this._cameras = [], this._images = [], this._materials = [], this._meshes = [], this._nodes = [], this._samplers = [], this._scenes = [], this._skins = [], this._textures = [], this._imageData = {}, … [truncated]
+         this._babylonScene = PP, this._options = {
+           shouldExportNode: () => !0,
+           shouldExportAnimation: () => !0,
+           metadataSelector: PP => PP?.JC?.extras,
+           animationSampleRate: 1 / 60,
+           exportWithoutWaitingForScene: !1,
+           exportUnusedUVs: !1,
+ ... (11 more added lines; see GitHub link above)
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1578-L1579` → after: `L9835-L9851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9835-L9851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9835-L9851) · [Before (L1578-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1578-L1579)

```diff
-       negateToRef(bb) {
-         return bb._x = -this._x, bb._y = -this._y, bb._z = -this._z, bb._w = -this._w, bb._isDirty = !0, bb
+       get options() {
+         return this._options
+       }
+       static RegisterExtension(PP, JP) {
+         let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
+         oA.UnregisterExtension(PP) && fP.Tools.Warn(`Extension with the name ${PP} already exists`), oA._ExtensionFactories[PP] = JP;
+         const AP = RP ?? 0;
+         oA._ExtensionOrders[PP] = AP;
+         let sP = oA._ExtensionNames.length;
+         for (let fP = 0; fP < oA._ExtensionNames.length; fP++) {
+           const PP = oA._ExtensionNames[fP];
+           if (AP < oA._ExtensionOrders[PP]) {
+             sP = fP;
+             break
+           }
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1581-L1582` → after: `L9853-L9857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9853-L9857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9853-L9857) · [Before (L1581-L1582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1581-L1582)

```diff
-       wFb(bb, Lb, Qb, Yb) {
-         return this._x === bb && this._y === Lb && this._z === Qb && this._w === Yb
+       static UnregisterExtension(PP) {
+         if (!oA._ExtensionFactories[PP]) return !1;
+         delete oA._ExtensionFactories[PP], delete oA._ExtensionOrders[PP];
+         const JP = oA._ExtensionNames.indexOf(PP);
+         return -1 !== JP && oA._ExtensionNames.splice(JP, 1), !0
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1584-L1585` → after: `L9859-L9877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9859-L9877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9859-L9877) · [Before (L1584-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1584-L1585)

```diff
-       floorToRef(bb) {
-         throw new ReferenceError("Can not floor a quaternion")
+       _generateJSON(PP, JP, RP) {
+         const AP = {
+           byteLength: PP
+         };
+         return AP.byteLength && (this._glTF.buffers = [AP]), this._nodes && this._nodes.length && (this._glTF.nodes = this._nodes), this._meshes && this._meshes.length && (this._glTF.meshes = this._meshes), this._scenes && this._scenes.length && (this._glTF.scenes = this._scenes, … [truncated]
+       }
+       async generateGLTFAsync(PP) {
+         const JP = await this._generateBinaryAsync();
+         this._extensionsOnExporting();
+         const RP = this._generateJSON(JP.byteLength, PP, !0),
+           AP = new Blob([JP], {
+             type: "application/octet-stream"
+           }),
+           fP = PP + ".gltf",
+           sP = PP + ".bin",
+           SP = new wP;
+ ... (3 more added lines; see GitHub link above)
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1587-L1588` → after: `L9879-L9957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9879-L9957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9879-L9957) · [Before (L1587-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1587-L1588)

```diff
-       floor() {
-         throw new ReferenceError("Can not floor a quaternion")
+       async _generateBinaryAsync() {
+         return await this._exportSceneAsync(), await this._extensionsPreGenerateBinaryAsync(), this._bufferManager.generateBinary(this._bufferViews)
+       }
+       _getPadding(PP) {
+         const JP = PP % 4;
+         return 0 === JP ? JP : 4 - JP
+       }
+       async generateGLBAsync(PP) {
+         this._shouldUseGlb = !0;
+         const JP = await this._generateBinaryAsync();
+         this._extensionsOnExporting();
+         const RP = this._generateJSON(JP.byteLength),
+           AP = PP + ".glb";
+         let fP, sP = RP.length;
+         if ("undefined" !== typeof TextEncoder) {
+           fP = (new TextEncoder).encode(RP), sP = fP.length
+ ... (63 more added lines; see GitHub link above)
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1590-L1591` → after: `L9959-L9967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9959-L9967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9959-L9967) · [Before (L1590-L1591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1590-L1591)

```diff
-       fractToRef(bb) {
-         throw new ReferenceError("Can not fract a quaternion")
+       _exportAndAssignCameras() {
+         const PP = Array.from(this._camerasMap.values());
+         for (const JP of PP) {
+           const PP = this._nodesCameraMap.get(JP);
+           if (void 0 !== PP) {
+             this._cameras.push(JP);
+             for (const JP of PP) JP.camera = this._cameras.length - 1
+           }
+         }
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1593-L1594` → after: `L9969-L9976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9969-L9976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9969-L9976) · [Before (L1593-L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1593-L1594)

```diff
-       fract() {
-         throw new ReferenceError("Can not fract a quaternion")
+       _listAvailableSkeletons() {
+         for (const PP of this._babylonScene.skeletons) {
+           if (PP.bones.length <= 0) continue;
+           const JP = {
+             joints: []
+           };
+           this._skinMap.set(PP, JP)
+         }
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1596-L1597` → after: `L9978-L10014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9978-L10014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9978-L10014) · [Before (L1596-L1597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1596-L1597)

```diff
-       conjugateToRef(bb) {
-         return bb.vYb(-this._x, -this._y, -this._z, this._w), bb
+       _exportAndAssignSkeletons(PP) {
+         for (const RP of this._babylonScene.skeletons) {
+           if (RP.bones.length <= 0) continue;
+           const sP = this._skinMap.get(RP);
+           if (void 0 == sP) continue;
+           const SP = {};
+           let GP = -1;
+           for (let PP = 0; PP < RP.bones.length; ++PP) {
+             const JP = RP.bones[PP],
+               AP = JP.getIndex() ?? PP; - 1 !== AP && (SP[AP] = JP, AP > GP && (GP = AP))
+           }
+           const lP = [];
+           for (let RP = 0; RP <= GP; ++RP) {
+             const GP = SP[RP],
+               wP = GP.getTransformNode(),
+               IP = wP ? this._nodeMap.get(wP) : void 0;
+ ... (21 more added lines; see GitHub link above)
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1599-L1600` → after: `L10016-L10100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR10016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L10016-L10100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L10016-L10100) · [Before (L1599-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1599-L1600)

```diff
-       conjugateInPlace() {
-         return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
+       async _exportSceneAsync() {
+         const PP = {
+           nodes: []
+         };
+         if (this._babylonScene.metadata) {
+           const JP = this._options.metadataSelector(this._babylonScene.metadata);
+           JP && (PP.extras = JP)
+         }
+         const JP = new Array,
+           RP = new Array,
+           AP = new Array,
+           fP = this._options.removeNoopRootNodes && !this._options.khrInteractivity;
+         let sP;
+         if (fP && !this._options.includeCoordinateSystemConversionNodes)
+           for (const wP of this._babylonScene.animationGroups)
+             for (const PP of wP.targetedAnimations) {
+ ... (69 more added lines; see GitHub link above)
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1602-L1603` → after: `L10102-L10105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR10102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L10102-L10105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L10102-L10105) · [Before (L1602-L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1602-L1603)

```diff
-       conjugate() {
-         return new Gb(-this._x, -this._y, -this._z, this._w)
+       _setNodeExtension(PP, JP, RP) {
+         const AP = this._nodes[PP];
+         if (!AP) throw new Error(`Cannot write ${JP}: glTF node ${PP} does not exist.`);
+         AP.extensions || (AP.extensions = {}), AP.extensions[JP] = RP
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1605-L1608` → after: `L10107-L10109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR10107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L10107-L10109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L10107-L10109) · [Before (L1605-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1605-L1608)

```diff
-       invert() {
-         const bb = this.conjugate(),
-           Lb = this.lengthSquared();
-         return 0 == Lb || 1 == Lb || bb.scaleInPlace(1 / Lb), bb
+       _shouldExportNode(PP) {
+         let JP = this._shouldExportNodeMap.get(PP);
+         return void 0 === JP && (JP = this._options.shouldExportNode(PP), this._shouldExportNodeMap.set(PP, JP)), JP
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1610-L1613` → after: `L10111-L10115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR10111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L10111-L10115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L10111-L10115) · [Before (L1610-L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1610-L1613)

```diff
-       invertInPlace() {
-         this.conjugateInPlace();
-         const bb = this.lengthSquared();
-         return 0 == bb || 1 == bb || this.scaleInPlace(1 / bb), this
+       async _exportNodesAsync(PP, JP) {
+         const RP = new Array;
+         this._exportBuffers(PP, JP);
+         for (const AP of PP) await this._exportNodeAsync(AP, RP, JP);
+         return RP
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1615-L1616` → after: `L10117-L10253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR10117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L10117-L10253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L10117-L10253) · [Before (L1615-L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1615-L1616)

```diff
-       lengthSquared() {
-         return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w
+       _collectBuffers(PP, JP, RP, AP, fP) {
+         if (this._shouldExportNode(PP) && PP instanceof jP.e && PP.geometry) {
+           const sP = PP.geometry.getVertexBuffers();
+           if (sP)
+             for (const AP in sP) {
+               if (!KR(AP)) continue;
+               const SP = sP[AP];
+               fP.setHasVertexColorAlpha(SP, PP.hasVertexAlpha);
+               const GP = SP._buffer,
+                 lP = JP.get(GP) || [];
+               JP.set(GP, lP), -1 === lP.indexOf(SP) && lP.push(SP);
+               const wP = RP.get(SP) || [];
+               RP.set(SP, wP), -1 === wP.indexOf(PP) && wP.push(PP)
+             }
+           const SP = PP.morphTargetManager;
+           if (SP)
+ ... (121 more added lines; see GitHub link above)
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1618-L1619` → after: `L10255-L10361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR10255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L10255-L10361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L10255-L10361) · [Before (L1618-L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1618-L1619)

```diff
-       length() {
-         return Math.sqrt(this.lengthSquared())
+       async _exportNodeAsync(PP, JP, RP) {
+         let AP = this._nodeMap.get(PP);
+         if (void 0 !== AP) return void(JP.includes(AP) || JP.push(AP));
+         const fP = await this._createNodeAsync(PP, RP);
+         if (fP) {
+           AP = this._nodes.length, this._nodes.push(fP), this._nodeMap.set(PP, AP), RP.pushExportedNode(PP), JP.push(AP);
+           const sP = {
+               name: "runtime animations",
+               channels: [],
+               samplers: []
+             },
+             SP = [];
+           this._babylonScene.animationGroups.length || (gA._CreateMorphTargetAnimationFromMorphTargetAnimations(PP, sP, SP, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, RP.convertToRightHanded, this._options.shoul … [truncated]
+             PP.channels.length && PP.samplers.length && this._animations.push(PP)
+           }))
+         }
+ ... (91 more added lines; see GitHub link above)
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1621-L1622` → after: `L10363-L10458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR10363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L10363-L10458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L10363-L10458) · [Before (L1621-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1621-L1622)

```diff
-       normalize() {
-         return this.normalizeFromLength(this.length())
+       _exportVertexBuffer(PP, JP, RP, AP, fP, sP) {
+         const SP = PP.getKind();
+         if (!KR(SP)) return;
+         if (SP.startsWith("uv") && !this._options.exportUnusedUVs && (!JP || !this._materialNeedsUVsSet.has(JP))) return;
+         let GP = fP.getVertexAccessor(PP, RP, AP);
+         if (void 0 === GP) {
+           const JP = fP.convertedToRightHandedBuffers.get(PP._buffer) || PP._buffer.getData(),
+             sP = SP === IP.f.PositionKind ? function(PP, JP, RP, AP) {
+               const {
+                 byteOffset: fP,
+                 byteStride: sP,
+                 type: SP,
+                 normalized: GP
+               } = JP, lP = JP.getSize(), wP = new Array(lP).fill(1 / 0), IP = new Array(lP).fill(-1 / 0);
+               return (0, OR.m)(PP, fP + RP * sP, sP, lP, SP, AP * lP, GP, (PP => {
+                 for (let JP = 0; JP < lP; JP++) wP[JP] = Math.min(wP[JP], PP[JP]), IP[JP] = Math.max(IP[JP], PP[JP])
+ ... (80 more added lines; see GitHub link above)
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1624-L1625` → after: `L10460-L10513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR10460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L10460-L10513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L10460-L10513) · [Before (L1624-L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1624-L1625)

```diff
-       normalizeFromLength(bb) {
-         return 0 === bb || 1 === bb ? this : this.scaleInPlace(1 / bb)
+       async _exportMeshAsync(PP, JP) {
+         let RP = JP.getMesh(PP);
+         if (void 0 !== RP) return RP;
+         const AP = {
+           primitives: []
+         };
+         RP = this._meshes.length, this._meshes.push(AP), JP.setMesh(PP, RP);
+         const fP = PP.isUnIndexed ? null : PP.SGP(),
+           SP = PP.geometry?.getVertexBuffers(),
+           GP = JP.getMorphTargetsFromMesh(PP),
+           lP = PP instanceof vA.c,
+           wP = PP instanceof rA,
+           IP = PP.wW;
+         if (SP && IP && IP.length > 0)
+           for (const gP of IP) {
+             const RP = {
+ ... (38 more added lines; see GitHub link above)
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1627-L1629` → after: `L10515-L10528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR10515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L10515-L10528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L10515-L10528) · [Before (L1627-L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1627-L1629)

```diff
-       normalizeToNew() {
-         const bb = new Gb(0, 0, 0, 1);
-         return this.normalizeToRef(bb), bb
+     }
+     oA._ExtensionNames = new Array, oA._ExtensionFactories = {}, oA._ExtensionOrders = {};
+     class NA {
+       static async GLTFAsync(PP, JP, RP) {
+         RP && RP.exportWithoutWaitingForScene || await PP.whenReadyAsync();
+         const AP = new oA(PP, RP),
+           fP = await AP.generateGLTFAsync(JP.replace(/\.[^/.]+$/, ""));
+         return AP.dispose(), fP
+       }
+       static async GLBAsync(PP, JP, RP) {
+         RP && RP.exportWithoutWaitingForScene || await PP.whenReadyAsync();
+         const AP = new oA(PP, RP),
+           fP = await AP.generateGLBAsync(JP.replace(/\.[^/.]+$/, ""));
+         return AP.dispose(), fP
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1631-L1633` → after: `L10530-L10578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR10530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L10530-L10578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L10530-L10578) · [Before (L1631-L1633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1631-L1633)

```diff
-       normalizeToRef(bb) {
-         const Lb = this.length();
-         return 0 === Lb || 1 === Lb ? bb.vYb(this._x, this._y, this._z, this._w) : this.scaleToRef(1 / Lb, bb)
+     }
+     const cA = "EXT_mesh_gpu_instancing";
+ 
+     function FA(PP, JP) {
+       const RP = new Float32Array(3 * JP);
+       for (let AP = 0; AP < JP; AP++) RP[3 * AP + 0] = PP[4 * AP + 0], RP[3 * AP + 1] = PP[4 * AP + 1], RP[3 * AP + 2] = PP[4 * AP + 2];
+       return RP
+     }
+     class kA {
+       constructor(PP) {
+         this.name = cA, this.enabled = !0, this.required = !1, this._instanceColorWarned = !1, this._wasUsed = !1, this._exporter = PP
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+ ... (33 more added lines; see GitHub link above)
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1635-L1637` → after: `L10580-L10583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR10580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L10580-L10583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L10580-L10583) · [Before (L1635-L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1635-L1637)

```diff
-       toEulerAngles() {
-         const bb = wb.Zero();
-         return this.toEulerAnglesToRef(bb), bb
+       _buildAccessor(PP, JP, RP, AP) {
+         const fP = AP.createBufferView(PP),
+           sP = AP.createAccessor(fP, JP, 5126, RP);
+         return this._exporter._accessors.push(sP), this._exporter._accessors.length - 1
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1639-L1653` → after: `L10585-L10624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR10585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L10585-L10624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L10585-L10624) · [Before (L1639-L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1639-L1653)

```diff
-       toEulerAnglesToRef(bb) {
-         const Lb = this._z,
-           Qb = this._x,
-           Yb = this._y,
-           Vb = this._w,
-           Hb = Yb * Lb - Qb * Vb,
-           Sb = .4999999;
-         if (Hb < -Sb) bb._y = 2 * Math.atan2(Yb, Vb), bb._x = Math.PI / 2, bb._z = 0, bb._isDirty = !0;
-         else if (Hb > Sb) bb._y = 2 * Math.atan2(Yb, Vb), bb._x = -Math.PI / 2, bb._z = 0, bb._isDirty = !0;
-         else {
-           const Sb = Vb * Vb,
-             rb = Lb * Lb,
-             fb = Qb * Qb,
-             mb = Yb * Yb;
-           bb._z = Math.atan2(2 * (Qb * Yb + Lb * Vb), -rb - fb + mb + Sb), bb._x = Math.asin(-2 * Hb), bb._y = Math.atan2(2 * (Lb * Qb + Yb * Vb), rb - fb - mb + Sb), bb._isDirty = !0
+     }
+     let qA = !1;
+ 
+     function eA() {
+       qA || (qA = !0, oA.RegisterExtension(cA, (PP => new kA(PP))))
+     }
+     RP(45029);
+     eA();
+     var dA = RP(57909);
+ 
+     function KA(PP, JP, RP, AP) {
+       const fP = PP;
+       let sP = null,
+         SP = null,
+         GP = null,
+         lP = null;
+ ... (24 more added lines; see GitHub link above)
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1655-L1681` → after: `L10626-L10630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR10626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L10626-L10630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L10626-L10630) · [Before (L1655-L1681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1655-L1681)

```diff
-         return bb
-       }
-       toAlphaBetaGammaToRef(bb) {
-         const Lb = this._z,
-           Qb = this._x,
-           Yb = this._y,
-           Vb = this._w,
-           Hb = Math.sqrt(Qb * Qb + Yb * Yb),
-           Sb = Math.sqrt(Lb * Lb + Vb * Vb),
-           rb = 2 * Math.atan2(Hb, Sb),
-           fb = 2 * Math.atan2(Lb, Vb),
-           mb = 2 * Math.atan2(Yb, Qb),
-           Ab = (fb + mb) / 2,
-           Fb = (fb - mb) / 2;
-         return bb.set(Fb, rb, Ab), bb
-       }
- ... (11 more removed lines; see GitHub link above)
+         AP.method && sP.SetEncodingMethod(fP[AP.method]), void 0 !== AP.encodeSpeed && void 0 !== AP.decodeSpeed && sP.SetSpeedOptions(AP.encodeSpeed, AP.decodeSpeed), lP = new fP.DracoInt8Array;
+         const IP = sP.EncodeMeshToDracoBuffer(GP, lP);
+         if (IP <= 0) throw new Error("Draco: Failed to encode.");
+         const gP = new Int8Array(IP);
+         for (let JP = 0; JP < IP; JP++) gP[JP] = lP.GetValue(JP);
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1683-L1684` → after: `L10632-L10633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR10632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L10632-L10633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L10632-L10633) · [Before (L1683-L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1683-L1684)

```diff
-           axis: bb,
-           angle: this.toAxisAngleToRef(bb)
+           data: gP,
+           attributeIds: wP
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1687-L1691` → after: `L10638-L10669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR10638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L10638-L10669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L10638-L10669) · [Before (L1687-L1691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1687-L1691)

```diff
-       toAxisAngleToRef(bb) {
-         let Lb;
-         const Qb = Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z),
-           Yb = this._w;
-         return Qb > 0 ? (Lb = 2 * Math.atan2(Qb, Yb), bb.set(this._x / Qb, this._y / Qb, this._z / Qb)) : (Lb = 0, bb.set(1, 0, 0)), Lb
+     }
+ 
+     function BA() {
+       let PP;
+       onmessage = JP => {
+         const RP = JP.data;
+         switch (RP.id) {
+           case "init": {
+             RP.url && importScripts(RP.url);
+             const JP = RP.wasmBinary ? {
+               wasmBinary: RP.wasmBinary
+             } : {};
+             PP = DracoEncoderModule(JP), postMessage({
+               id: "initDone"
+             });
+             break
+ ... (16 more added lines; see GitHub link above)
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1693-L1695` → after: `L10671-L10718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR10671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L10671-L10718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L10671-L10718) · [Before (L1693-L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1693-L1695)

```diff
-       static FromRotationMatrix(bb) {
-         const Lb = new Gb;
-         return Gb.FromRotationMatrixToRef(bb, Lb), Lb
+     }
+     class QA {
+       constructor(PP) {
+         if (PP.workerPool) return void(this._workerPoolPromise = Promise.resolve(PP.workerPool));
+         const JP = PP.wasmBinary,
+           RP = PP.numWorkers ?? ("object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1),
+           AP = RP && "function" === typeof Worker && "function" === typeof URL,
+           fP = AP || !PP.jsModule,
+           sP = PP.wasmUrl && PP.wasmBinaryUrl && "object" === typeof WebAssembly ? {
+             url: fP ? hJ.e.GetBabylonScriptURL(PP.wasmUrl, !0) : "",
+             wasmBinaryPromise: JP ? Promise.resolve(JP) : hJ.e.LoadFileAsync(hJ.e.GetBabylonScriptURL(PP.wasmBinaryUrl, !0))
+           } : {
+             url: fP ? hJ.e.GetBabylonScriptURL(PP.fallbackUrl) : "",
+             wasmBinaryPromise: Promise.resolve(void 0)
+           };
+         AP ? this._workerPoolPromise = sP.wasmBinaryPromise.then((PP => {
+ ... (32 more added lines; see GitHub link above)
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1697-L1710` → after: `L10720-L10721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR10720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L10720-L10721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L10720-L10721) · [Before (L1697-L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1697-L1710)

```diff
-       static FromRotationMatrixToRef(bb, Lb) {
-         const Qb = bb.m,
-           Yb = Qb[0],
-           Vb = Qb[4],
-           Hb = Qb[8],
-           Sb = Qb[1],
-           rb = Qb[5],
-           fb = Qb[9],
-           mb = Qb[2],
-           Ab = Qb[6],
-           Fb = Qb[10],
-           wb = Yb + rb + Fb;
-         let Xb;
-         return wb > 0 ? (Xb = .5 / Math.sqrt(wb + 1), Lb._w = .25 / Xb, Lb._x = (Ab - fb) * Xb, Lb._y = (Hb - mb) * Xb, Lb._z = (Sb - Vb) * Xb, Lb._isDirty = !0) : Yb > rb && Yb > Fb ? (Xb = 2 * Math.sqrt(1 + Yb - rb - Fb), Lb._w = (Ab - fb) / Xb, Lb._x = .25 * Xb, Lb._y = (Vb +  … [truncated]
+       async whenReadyAsync() {
+         this._workerPoolPromise ? await this._workerPoolPromise : this._modulePromise && await this._modulePromise
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1712-L1713` → after: `L10723-L10726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR10723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L10723-L10726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L10723-L10726) · [Before (L1712-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1712-L1713)

```diff
-       static Dot(bb, Lb) {
-         return bb._x * Lb._x + bb._y * Lb._y + bb._z * Lb._z + bb._w * Lb._w
+       dispose() {
+         this._workerPoolPromise && this._workerPoolPromise.then((PP => {
+           PP.dispose()
+         })), delete this._workerPoolPromise, delete this._modulePromise
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1715-L1718` → after: `L10728-L10778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR10728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L10728-L10778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L10728-L10778) · [Before (L1715-L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1715-L1718)

```diff
-       static AreClose(bb, Lb) {
-         let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .1;
-         const Yb = Gb.Dot(bb, Lb);
-         return 1 - Yb * Yb <= Qb
+     }
+ 
+     function CA() {
+       const PP = PP => !!PP && "object" === typeof PP;
+       for (var JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
+       return RP.reduce(((JP, RP) => {
+         const AP = Object.keys(RP);
+         for (const fP of AP) {
+           const AP = JP[fP],
+             sP = RP[fP];
+           Array.isArray(AP) && Array.isArray(sP) ? JP[fP] = AP.concat(sP) : PP(AP) && PP(sP) ? JP[fP] = CA(AP, sP) : JP[fP] = sP
+         }
+         return JP
+       }), {})
+     }
+ 
+ ... (35 more added lines; see GitHub link above)
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1720-L1722` → after: `L10780-L10781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR10780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L10780-L10781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L10780-L10781) · [Before (L1720-L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1720-L1722)

```diff
-       static SmoothToRef(bb, Lb, Qb, Yb, Vb) {
-         let Hb = 0 === Yb ? 1 : Qb / Yb;
-         return Hb = (0, rb.Clamp)(Hb, 0, 1), Gb.SlerpToRef(bb, Lb, Hb, Vb), Vb
+       _getWorkerContent() {
+         return `${KA}(${BA})()`
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1724-L1725` → after: `L10783-L10841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR10783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L10783-L10841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L10783-L10841) · [Before (L1724-L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1724-L1725)

```diff
-       static Zero() {
-         return new Gb(0, 0, 0, 0)
+       constructor() {
+         super(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : tA.DefaultConfiguration)
+       }
+       async _encodeAsync(PP, JP, RP) {
+         const AP = RP ? CA(UA, RP) : UA;
+         if (this._workerPoolPromise) {
+           const RP = await this._workerPoolPromise;
+           return await new Promise(((fP, sP) => {
+             RP.push(((RP, SP) => {
+               const GP = PP => {
+                   RP.removeEventListener("error", GP), RP.removeEventListener("message", lP), sP(PP), SP()
+                 },
+                 lP = PP => {
+                   "encodeMeshSuccess" === PP.data.id ? (RP.removeEventListener("error", GP), RP.removeEventListener("message", lP), fP(PP.data.encodedMeshData), SP()) : "encodeMeshError" === PP.data.id && (RP.removeEventListener("error", GP), RP.removeEventListener("message", lP) … [truncated]
+                 };
+               RP.addEventListener("error", GP), RP.addEventListener("message", lP);
+ ... (43 more added lines; see GitHub link above)
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1727-L1728` → after: `L10843-L10852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR10843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L10843-L10852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L10843-L10852) · [Before (L1727-L1728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1727-L1728)

```diff
-       static Inverse(bb) {
-         return new Gb(-bb._x, -bb._y, -bb._z, bb._w)
+     }
+     tA.DefaultConfiguration = {
+       wasmUrl: `${hJ.e._DefaultCdnUrl}/draco_encoder_wasm_wrapper.js`,
+       wasmBinaryUrl: `${hJ.e._DefaultCdnUrl}/draco_encoder.wasm`,
+       fallbackUrl: `${hJ.e._DefaultCdnUrl}/draco_encoder.js`
+     }, tA._Default = null;
+     const bA = "KHR_draco_mesh_compression";
+     class VA {
+       get wasUsed() {
+         return this._wasUsed
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1730-L1731` → after: `L10854-L10904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR10854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L10854-L10904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L10854-L10904) · [Before (L1730-L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1730-L1731)

```diff
-       static InverseToRef(bb, Lb) {
-         return Lb.set(-bb._x, -bb._y, -bb._z, bb._w), Lb
+       constructor(PP) {
+         this.name = bA, this.required = !0, this._bufferViewsUsed = new Set, this._accessorsUsed = new Set, this._encodePromises = [], this._wasUsed = !1, this.enabled = "Draco" === PP.options.meshCompressionMethod && tA.DefaultAvailable
+       }
+       dispose() {}
+       postExportMeshPrimitive(PP, JP, RP) {
+         if (!this.enabled) return;
+         if (4 !== PP.mode && 5 !== PP.mode) return void iP.e.Warn("Cannot compress primitive with mode " + PP.mode + ".");
+         const AP = [],
+           fP = [];
+         let sP = null;
+         if (void 0 !== PP.indices) {
+           const SP = RP[PP.indices],
+             GP = JP.getBufferView(SP);
+           sP = JP.getData(GP).slice(), AP.push(GP), fP.push(SP)
+         }
+         const SP = [];
+ ... (35 more added lines; see GitHub link above)
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1733-L1734` → after: `L10906-L10928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR10906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L10906-L10928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L10906-L10928) · [Before (L1733-L1734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1733-L1734)

```diff
-       static Identity() {
-         return new Gb(0, 0, 0, 1)
+     }
+     let EA = !1;
+ 
+     function uA() {
+       EA || (EA = !0, oA.RegisterExtension(bA, (PP => new VA(PP))))
+     }
+     uA();
+     var Pf = RP(57625);
+     const Jf = "KHR_lights_punctual",
+       Rf = {
+         name: "",
+         color: [1, 1, 1],
+         intensity: 1,
+         range: Number.MAX_VALUE
+       },
+       Af = {
+ ... (7 more added lines; see GitHub link above)
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1736-L1737` → after: `L10930-L10931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR10930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L10930-L10931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L10930-L10931) · [Before (L1736-L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1736-L1737)

```diff
-       static IsIdentity(bb) {
-         return bb && 0 === bb._x && 0 === bb._y && 0 === bb._z && 1 === bb._w
+       dispose() {
+         this._lights = null
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1739-L1740` → after: `L10933-L10934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR10933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L10933-L10934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L10933-L10934) · [Before (L1739-L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1739-L1740)

```diff
-       static RotationAxis(bb, Lb) {
-         return Gb.RotationAxisToRef(bb, Lb, new Gb)
+       get wasUsed() {
+         return !!this._lights
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1742-L1745` → after: `L10936-L10937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR10936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L10936-L10937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L10936-L10937) · [Before (L1742-L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1742-L1745)

```diff
-       static RotationAxisToRef(bb, Lb, Qb) {
-         Qb._w = Math.cos(Lb / 2);
-         const Yb = Math.sin(Lb / 2) / bb.length();
-         return Qb._x = bb._x * Yb, Qb._y = bb._y * Yb, Qb._z = bb._z * Yb, Qb._isDirty = !0, Qb
+       onExporting() {
+         this._exporter._glTF.extensions[Jf] = this._lights
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1747-L1748` → after: `L10939-L10983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR10939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L10939-L10983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L10939-L10983) · [Before (L1747-L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1747-L1748)

```diff
-       static FromArray(bb, Lb) {
-         return Lb || (Lb = 0), new Gb(bb[Lb], bb[Lb + 1], bb[Lb + 2], bb[Lb + 3])
+       async postExportNodeAsync(PP, JP, RP, AP, fP) {
+         return await new Promise((sP => {
+           if (!(RP instanceof IA.d)) return void sP(JP);
+           const SP = RP.getTypeID() == IA.d.LIGHTTYPEID_POINTLIGHT ? "point" : RP.getTypeID() == IA.d.LIGHTTYPEID_DIRECTIONALLIGHT ? "directional" : RP.getTypeID() == IA.d.LIGHTTYPEID_SPOTLIGHT ? "spot" : null;
+           if (!SP || !(RP instanceof Pf.d)) return iP.e.Warn(`${PP}: Light ${RP.name} is not supported in ${Jf}`), void sP(JP);
+           if (RP.falloffType !== IA.d.FALLOFF_GLTF && iP.e.Warn(`${PP}: Light falloff for ${RP.name} does not match the ${Jf} specification!`), !RP.position.GgP(0, 0, 0)) {
+             const PP = kP.m.Cy[0].Wk(RP.position);
+             fP && QR(PP), JP.translation = PP.sGP()
+           }
+           if ("point" !== SP) {
+             const PP = RP.direction.normalizeToRef(kP.m.Cy[0]);
+             fP && QR(PP);
+             const AP = kP.g.FromUnitVectorsToRef(ff, PP, kP.m.Quaternion[0]);
+             kP.g.IsIdentity(AP) || (JP.rotation = AP.sGP())
+           }
+           const GP = {
+ ... (29 more added lines; see GitHub link above)
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1750-L1751` → after: `L10985-L11018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR10985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L10985-L11018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L10985-L11018) · [Before (L1750-L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1750-L1751)

```diff
-       static FromArrayToRef(bb, Lb, Qb) {
-         return Qb._x = bb[Lb], Qb._y = bb[Lb + 1], Qb._z = bb[Lb + 2], Qb._w = bb[Lb + 3], Qb._isDirty = !0, Qb
+     }
+     let Sf = !1;
+ 
+     function Gf() {
+       Sf || (Sf = !0, oA.RegisterExtension(Jf, (PP => new sf(PP))))
+     }
+     Gf();
+     const lf = "KHR_interactivity";
+     class wf {
+       constructor(PP) {
+         this._exporter = PP, this.name = lf, this.enabled = !!PP.options.khrInteractivity, this.required = PP.options.khrInteractivity?.required ?? !1
+       }
+       dispose() {
+         this._exporter = null
+       }
+       get wasUsed() {
+ ... (18 more added lines; see GitHub link above)
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1753-L1754` → after: `L11020-L11090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR11020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L11020-L11090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L11020-L11090) · [Before (L1753-L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1753-L1754)

```diff
-       static FromFloatsToRef(bb, Lb, Qb, Yb, Vb) {
-         return Vb.vYb(bb, Lb, Qb, Yb), Vb
+     }
+     let If = !1;
+ 
+     function gf() {
+       If || (If = !0, oA.RegisterExtension(lf, (PP => new wf(PP)), 200))
+     }
+     gf();
+     const jf = "EXT_lights_area",
+       vf = {
+         name: "",
+         color: [1, 1, 1],
+         intensity: 1,
+         size: 1
+       },
+       yf = {
+         aspect: 1
+ ... (55 more added lines; see GitHub link above)
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1756-L1758` → after: `L11092-L11183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR11092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L11092-L11183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L11092-L11183) · [Before (L1756-L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1756-L1758)

```diff
-       static FromEulerAngles(bb, Lb, Qb) {
-         const Yb = new Gb;
-         return Gb.RotationYawPitchRollToRef(Lb, bb, Qb, Yb), Yb
+     }
+     let xf = !1;
+ 
+     function Lf() {
+       xf || (xf = !0, oA.RegisterExtension(jf, (PP => new pf(PP))))
+     }
+     Lf();
+     const Hf = "KHR_materials_anisotropy";
+     class Zf {
+       constructor(PP) {
+         this.name = Hf, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._anisoTexturesMap = {}, this._exporter = PP
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+ ... (76 more added lines; see GitHub link above)
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1760-L1761` → after: `L11185-L11200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR11185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L11185-L11200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L11185-L11200) · [Before (L1760-L1761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1760-L1761)

```diff
-       static FromEulerAnglesToRef(bb, Lb, Qb, Yb) {
-         return Gb.RotationYawPitchRollToRef(Lb, bb, Qb, Yb), Yb
+     }
+     let nf = !1;
+ 
+     function Df() {
+       nf || (nf = !0, oA.RegisterExtension(Hf, (PP => new Zf(PP))))
+     }
+     Df();
+     const Tf = "KHR_materials_clearcoat";
+ 
+     function hf(PP, JP) {
+       const RP = new mP.h(JP.name, JP.YM());
+       return RP._texture = PP, RP.coordinatesIndex = JP.coordinatesIndex, JP instanceof mP.h && (RP.uOffset = JP.uOffset, RP.vOffset = JP.vOffset, RP.uScale = JP.uScale, RP.vScale = JP.vScale, RP.wAng = JP.wAng), RP.wrapU = JP.wrapU, RP.wrapV = JP.wrapV, RP
+     }
+     class af {
+       constructor(PP) {
+         this.name = Tf, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = PP
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1763-L1765` → after: `L11202-L11275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR11202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L11202-L11275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L11202-L11275) · [Before (L1763-L1765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1763-L1765)

```diff
-       static FromEulerVector(bb) {
-         const Lb = new Gb;
-         return Gb.RotationYawPitchRollToRef(bb._y, bb._x, bb._z, Lb), Lb
+       dispose() {
+         for (const PP of Object.keys(this._mergedTexturesMap)) {
+           this._mergedTexturesMap[PP].dispose()
+         }
+         this._mergedTexturesMap = {};
+         for (const PP of Object.keys(this._cachedInternalTexturesMap)) {
+           this._cachedInternalTexturesMap[PP].dispose()
+         }
+         this._cachedInternalTexturesMap = {}
+       }
+       get wasUsed() {
+         return this._wasUsed
+       }
+       async postExportMaterialAdditionalTexturesAsync(PP, JP, RP) {
+         const AP = [];
+         if (RP instanceof DJ) {
+ ... (58 more added lines; see GitHub link above)
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1767-L1768` → after: `L11277-L11298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR11277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L11277-L11298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L11277-L11298) · [Before (L1767-L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1767-L1768)

```diff
-       static FromEulerVectorToRef(bb, Lb) {
-         return Gb.RotationYawPitchRollToRef(bb._y, bb._x, bb._z, Lb), Lb
+     }
+     let Yf = !1;
+ 
+     function Wf() {
+       Yf || (Yf = !0, oA.RegisterExtension(Tf, (PP => new af(PP))))
+     }
+     Wf();
+     const mf = "KHR_materials_coat";
+ 
+     function Of(PP) {
+       const JP = PP.coatRoughnessAnisotropyTexture,
+         RP = PP.geometryCoatTangentTexture;
+       return `${JP&&JP.getInternalTexture()?JP.getInternalTexture().uniqueId:"NoStrength"}_${RP&&RP.getInternalTexture()?RP.getInternalTexture().uniqueId:"NoTangent"}`
+     }
+ 
+     function rf(PP, JP) {
+ ... (6 more added lines; see GitHub link above)
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1770-L1773` → after: `L11300-L11430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR11300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L11300-L11430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L11300-L11430) · [Before (L1770-L1773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1770-L1773)

```diff
-       static FromUnitVectorsToRef(bb, Lb, Qb) {
-         let Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Yb.b;
-         const Hb = wb.Dot(bb, Lb) + 1;
-         return Hb < Vb ? Math.abs(bb.x) > Math.abs(bb.z) ? Qb.set(-bb.y, bb.x, 0, 0) : Qb.set(0, -bb.z, bb.y, 0) : (wb.CrossToRef(bb, Lb, ib.jG[0]), Qb.set(ib.jG[0].x, ib.jG[0].y, ib.jG[0].z, Hb)), Qb.normalize()
+       dispose() {
+         for (const PP of Object.keys(this._mergedTexturesMap)) {
+           this._mergedTexturesMap[PP].dispose()
+         }
+         this._mergedTexturesMap = {};
+         for (const PP of Object.keys(this._cachedInternalTexturesMap)) {
+           this._cachedInternalTexturesMap[PP].dispose()
+         }
+         this._cachedInternalTexturesMap = {}
+       }
+       get wasUsed() {
+         return this._wasUsed
+       }
+       async postExportMaterialAdditionalTexturesAsync(PP, JP, RP) {
+         const AP = [];
+         if (RP instanceof DJ) {
+ ... (115 more added lines; see GitHub link above)
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1775-L1777` → after: `L11432-L12927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR11432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L11432-L12927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L11432-L12927) · [Before (L1775-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1775-L1777)

```diff
-       static RotationYawPitchRoll(bb, Lb, Qb) {
-         const Yb = new Gb;
-         return Gb.RotationYawPitchRollToRef(bb, Lb, Qb, Yb), Yb
+     }
+     let of = !1;
+ 
+     function Nf() {
+       of || (of = !0, oA.RegisterExtension(mf, (PP => new Xf(PP))))
+     }
+     Nf();
+     let Ff = (() => {
+       var PP, JP, RP, AP, fP, SP, GP, lP, wP, IP, gP, jP, vP, yP, zP, pP, xP, LP, HP, ZP, nP, DP, TP, hP, iP, WP, mP, OP, rP, XP, NP, cP, FP, kP, qP, eP, dP, KP, BP, QP, MP, UP, tP, bP, VP, EP, uP, PJ, JJ, RJ, AJ, fJ, sJ, SJ, GJ, lJ, wJ, IJ, gJ, jJ, vJ, yJ, zJ, pJ, xJ, LJ, HJ;
+       let ZJ, nJ, hJ, aJ, YJ, iJ, WJ, mJ, OJ, rJ, XJ, oJ, NJ, cJ, FJ, kJ, qJ, eJ, dJ, KJ, BJ, QJ, CJ, MJ, UJ, tJ, bJ, VJ, EJ, uJ, PR, JR, RR, AR, fR, sR, SR, GR, lR, wR, IR, gR, jR, vR, yR, zR, pR, xR, LR, HR, ZR, nR, DR, TR, hR, aR, YR, iR, WR, mR, OR, rR, XR, oR, NR, cR, FR, kR … [truncated]
+         eR = [],
+         dR = [],
+         KR = [],
+         BR = [],
+         QR = [],
+         CR = [],
+ ... (1480 more added lines; see GitHub link above)
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1779-L1793` → after: `L12929-L12931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR12929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L12929-L12931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L12929-L12931) · [Before (L1779-L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1779-L1793)

```diff
-       static RotationYawPitchRollToRef(bb, Lb, Qb, Yb) {
-         const Vb = .5 * Qb,
-           Hb = .5 * Lb,
-           Sb = .5 * bb,
-           rb = Math.sin(Vb),
-           fb = Math.cos(Vb),
-           mb = Math.sin(Hb),
-           Ab = Math.cos(Hb),
-           Fb = Math.sin(Sb),
-           wb = Math.cos(Sb);
-         return Yb._x = wb * mb * fb + Fb * Ab * rb, Yb._y = Fb * Ab * fb - wb * mb * rb, Yb._z = wb * Ab * rb - Fb * mb * fb, Yb._w = wb * Ab * fb + Fb * mb * rb, Yb._isDirty = !0, Yb
-       }
-       static RotationAlphaBetaGamma(bb, Lb, Qb) {
-         const Yb = new Gb;
-         return Gb.RotationAlphaBetaGammaToRef(bb, Lb, Qb, Yb), Yb
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1795-L1799` → after: `L12933-L12939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR12933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L12933-L12939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L12933-L12939) · [Before (L1795-L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1795-L1799)

```diff
-       static RotationAlphaBetaGammaToRef(bb, Lb, Qb, Yb) {
-         const Vb = .5 * (Qb + bb),
-           Hb = .5 * (Qb - bb),
-           Sb = .5 * Lb;
-         return Yb._x = Math.cos(Hb) * Math.sin(Sb), Yb._y = Math.sin(Hb) * Math.sin(Sb), Yb._z = Math.sin(Vb) * Math.cos(Sb), Yb._w = Math.cos(Vb) * Math.cos(Sb), Yb._isDirty = !0, Yb
+       async postExportMaterialAdditionalTexturesAsync(PP, JP, RP) {
+         const AP = [];
+         if (RP instanceof Ff && this._isExtensionEnabled(RP)) {
+           const JP = qf(PP, RP);
+           return JP && AP.push(JP), RP.subSurface.translucencyColorTexture && AP.push(RP.subSurface.translucencyColorTexture), AP
+         }
+         return AP
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1801-L1803` → after: `L12941-L12965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR12941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L12941-L12965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L12941-L12965) · [Before (L1801-L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1801-L1803)

```diff
-       static RotationQuaternionFromAxis(bb, Lb, Qb) {
-         const Yb = new Gb(0, 0, 0, 0);
-         return Gb.RotationQuaternionFromAxisToRef(bb, Lb, Qb, Yb), Yb
+       _isExtensionEnabled(PP) {
+         if (PP.unlit) return !1;
+         const JP = PP.subSurface;
+         return !!JP.isTranslucencyEnabled && (!PP.unlit && !JP.useAlbedoToTintTranslucency && JP.useGltfStyleTextures && 1 === JP.volumeIndexOfRefraction && 0 === JP.minimumThickness && 0 === JP.maximumThickness)
+       }
+       postExportMaterialAsync(PP, JP, RP) {
+         return new Promise((AP => {
+           if (RP instanceof Ff && this._isExtensionEnabled(RP)) {
+             this._wasUsed = !0;
+             const AP = RP.subSurface,
+               fP = qf(PP, RP),
+               sP = 0 == AP.translucencyIntensity ? void 0 : AP.translucencyIntensity,
+               SP = this._exporter._materialExporter.getTextureInfo(fP) ?? void 0,
+               GP = !AP.translucencyColor || AP.translucencyColor.equalsFloats(1, 1, 1) ? void 0 : AP.translucencyColor.sGP(),
+               lP = this._exporter._materialExporter.getTextureInfo(AP.translucencyColorTexture) ?? void 0,
+               wP = {
+ ... (9 more added lines; see GitHub link above)
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1805-L1807` → after: `L12967-L12998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR12967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L12967-L12998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L12967-L12998) · [Before (L1805-L1807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1805-L1807)

```diff
-       static RotationQuaternionFromAxisToRef(bb, Lb, Qb, Yb) {
-         const Vb = kb.Matrix[0];
-         return bb = bb.normalizeToRef(kb.jG[0]), Lb = Lb.normalizeToRef(kb.jG[1]), Qb = Qb.normalizeToRef(kb.jG[2]), Tb.FromXYZAxesToRef(bb, Lb, Qb, Vb), Gb.FromRotationMatrixToRef(Vb, Yb), Yb
+     }
+     let df = !1;
+ 
+     function Kf() {
+       df || (df = !0, oA.RegisterExtension(kf, (PP => new ef(PP))))
+     }
+     Kf();
+     const Bf = "KHR_materials_dispersion";
+     class Qf {
+       constructor() {
+         this.name = Bf, this.enabled = !0, this.required = !1, this._wasUsed = !1
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+ ... (16 more added lines; see GitHub link above)
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1809-L1811` → after: `L13000-L13029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR13000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L13000-L13029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L13000-L13029) · [Before (L1809-L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1809-L1811)

```diff
-       static FromLookDirectionLH(bb, Lb) {
-         const Qb = new Gb;
-         return Gb.FromLookDirectionLHToRef(bb, Lb, Qb), Qb
+     }
+     let Cf = !1;
+ 
+     function Mf() {
+       Cf || (Cf = !0, oA.RegisterExtension(Bf, (() => new Qf)))
+     }
+     Mf();
+     const Uf = "KHR_materials_emissive_strength";
+     class tf {
+       constructor() {
+         this.name = Uf, this.enabled = !0, this.required = !1, this._wasUsed = !1
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+ ... (14 more added lines; see GitHub link above)
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1813-L1815` → after: `L13031-L13066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR13031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L13031-L13066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L13031-L13066) · [Before (L1813-L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1813-L1815)

```diff
-       static FromLookDirectionLHToRef(bb, Lb, Qb) {
-         const Yb = kb.Matrix[0];
-         return Tb.LookDirectionLHToRef(bb, Lb, Yb), Gb.FromRotationMatrixToRef(Yb, Qb), Qb
+     }
+     let bf = !1;
+ 
+     function Vf() {
+       bf || (bf = !0, oA.RegisterExtension(Uf, (() => new tf)))
+     }
+     Vf();
+     const Ef = "KHR_materials_ior";
+     class uf {
+       constructor() {
+         this.name = Ef, this.enabled = !0, this.required = !1, this._wasUsed = !1
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+ ... (20 more added lines; see GitHub link above)
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1817-L1819` → after: `L13068-L13123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR13068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L13068-L13123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L13068-L13123) · [Before (L1817-L1819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1817-L1819)

```diff
-       static FromLookDirectionRH(bb, Lb) {
-         const Qb = new Gb;
-         return Gb.FromLookDirectionRHToRef(bb, Lb, Qb), Qb
+     }
+     let Ps = !1;
+ 
+     function Rs() {
+       Ps || (Ps = !0, oA.RegisterExtension(Ef, (() => new uf)))
+     }
+     Rs();
+     const As = "KHR_materials_iridescence";
+     class fs {
+       constructor(PP) {
+         this.name = As, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = PP
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+ ... (40 more added lines; see GitHub link above)
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1821-L1823` → after: `L13125-L13156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR13125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L13125-L13156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L13125-L13156) · [Before (L1821-L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1821-L1823)

```diff
-       static FromLookDirectionRHToRef(bb, Lb, Qb) {
-         const Yb = kb.Matrix[0];
-         return Tb.LookDirectionRHToRef(bb, Lb, Yb), Gb.FromRotationMatrixToRef(Yb, Qb)
+     }
+     let ss = !1;
+ 
+     function Ss() {
+       ss || (ss = !0, oA.RegisterExtension(As, (PP => new fs(PP))))
+     }
+     Ss();
+     const Gs = "KHR_materials_sheen";
+     class ls {
+       constructor(PP) {
+         this.name = Gs, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = PP
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+ ... (16 more added lines; see GitHub link above)
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1825-L1827` → after: `L13158-L13173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR13158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L13158-L13173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L13158-L13173) · [Before (L1825-L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1825-L1827)

```diff
-       static Slerp(bb, Lb, Qb) {
-         const Yb = Gb.Identity();
-         return Gb.SlerpToRef(bb, Lb, Qb, Yb), Yb
+     }
+     let ws = !1;
+ 
+     function Is() {
+       ws || (ws = !0, oA.RegisterExtension(Gs, (PP => new ls(PP))))
+     }
+     Is();
+     const gs = "KHR_materials_fuzz";
+ 
+     function vs(PP, JP) {
+       const RP = new mP.h(JP.name, JP.YM());
+       return RP._texture = PP, RP.coordinatesIndex = JP.coordinatesIndex, JP instanceof mP.h && (RP.uOffset = JP.uOffset, RP.vOffset = JP.vOffset, RP.uScale = JP.uScale, RP.vScale = JP.vScale, RP.wAng = JP.wAng), RP.wrapU = JP.wrapU, RP.wrapV = JP.wrapV, RP
+     }
+     class ys {
+       constructor(PP) {
+         this.name = gs, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = PP
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1829-L1851` → after: `L13175-L13231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR13175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L13175-L13231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L13175-L13231) · [Before (L1829-L1851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1829-L1851)

```diff
-       static SlerpToRef(bb, Lb, Qb, Yb) {
-         let Vb, Hb, Sb = bb._x * Lb._x + bb._y * Lb._y + bb._z * Lb._z + bb._w * Lb._w,
-           rb = !1;
-         if (Sb < 0 && (rb = !0, Sb = -Sb), Sb > .999999) Hb = 1 - Qb, Vb = rb ? -Qb : Qb;
-         else {
-           const bb = Math.acos(Sb),
-             Lb = 1 / Math.sin(bb);
-           Hb = Math.sin((1 - Qb) * bb) * Lb, Vb = rb ? -Math.sin(Qb * bb) * Lb : Math.sin(Qb * bb) * Lb
-         }
-         return Yb._x = Hb * bb._x + Vb * Lb._x, Yb._y = Hb * bb._y + Vb * Lb._y, Yb._z = Hb * bb._z + Vb * Lb._z, Yb._w = Hb * bb._w + Vb * Lb._w, Yb._isDirty = !0, Yb
-       }
-       static Hermite(bb, Lb, Qb, Yb, Vb) {
-         const Hb = Vb * Vb,
-           Sb = Vb * Hb,
-           rb = 2 * Sb - 3 * Hb + 1,
-           fb = -2 * Sb + 3 * Hb,
- ... (7 more removed lines; see GitHub link above)
+       dispose() {
+         for (const PP of Object.keys(this._mergedTexturesMap)) {
+           this._mergedTexturesMap[PP].dispose()
+         }
+         this._mergedTexturesMap = {};
+         for (const PP of Object.keys(this._cachedInternalTexturesMap)) {
+           this._cachedInternalTexturesMap[PP].dispose()
+         }
+         this._cachedInternalTexturesMap = {}
+       }
+       get wasUsed() {
+         return this._wasUsed
+       }
+       async postExportMaterialAdditionalTexturesAsync(PP, JP, RP) {
+         if (RP instanceof EJ) {
+           const PP = [];
+ ... (41 more added lines; see GitHub link above)
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1853-L1855` → after: `L13233-L13294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR13233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L13233-L13294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L13233-L13294) · [Before (L1853-L1855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1853-L1855)

```diff
-       static Hermite1stDerivative(bb, Lb, Qb, Yb, Vb) {
-         const Hb = new Gb;
-         return this.Hermite1stDerivativeToRef(bb, Lb, Qb, Yb, Vb, Hb), Hb
+     }
+     let zs = !1;
+ 
+     function ps() {
+       zs || (zs = !0, oA.RegisterExtension(gs, (PP => new ys(PP))))
+     }
+     ps();
+     const xs = "KHR_materials_specular";
+     class Ls {
+       constructor(PP) {
+         this.name = xs, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = PP
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+ ... (46 more added lines; see GitHub link above)
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1857-L1859` → after: `L13296-L13306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR13296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L13296-L13306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L13296-L13306) · [Before (L1857-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1857-L1859)

```diff
-       static Hermite1stDerivativeToRef(bb, Lb, Qb, Yb, Vb, Hb) {
-         const Sb = Vb * Vb;
-         return Hb._x = 6 * (Sb - Vb) * bb._x + (3 * Sb - 4 * Vb + 1) * Lb._x + 6 * (-Sb + Vb) * Qb._x + (3 * Sb - 2 * Vb) * Yb._x, Hb._y = 6 * (Sb - Vb) * bb._y + (3 * Sb - 4 * Vb + 1) * Lb._y + 6 * (-Sb + Vb) * Qb._y + (3 * Sb - 2 * Vb) * Yb._y, Hb._z = 6 * (Sb - Vb) * bb._z + ( … [truncated]
+     }
+     let Hs = !1;
+ 
+     function Zs() {
+       Hs || (Hs = !0, oA.RegisterExtension(xs, (PP => new Ls(PP))))
+     }
+     Zs();
+     const ns = "KHR_materials_transmission";
+     class Ds {
+       constructor(PP) {
+         this.name = ns, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = PP
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1861-L1863` → after: `L13308-L13310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR13308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L13308-L13310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L13308-L13310) · [Before (L1861-L1863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1861-L1863)

```diff
-       static Normalize(bb) {
-         const Lb = Gb.Zero();
-         return Gb.NormalizeToRef(bb, Lb), Lb
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1865-L1866` → after: `L13312-L13317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR13312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L13312-L13317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L13312-L13317) · [Before (L1865-L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1865-L1866)

```diff
-       static NormalizeToRef(bb, Lb) {
-         return bb.normalizeToRef(Lb), Lb
+       async postExportMaterialAdditionalTexturesAsync(PP, JP, RP) {
+         const AP = [];
+         if (RP instanceof Ff) {
+           if (this._isExtensionEnabled(RP)) return RP.subSurface.refractionIntensityTexture && RP.subSurface.useGltfStyleTextures && AP.push(RP.subSurface.refractionIntensityTexture), AP
+         } else RP instanceof EJ && (RP.transmissionWeight > 0 && RP.transmissionWeightTexture && (AP.push(RP.transmissionWeightTexture), RP.transmissionColorTexture && AP.push(RP.transmissionColorTexture)), RP.subsurfaceWeight > 0 && RP.subsurfaceWeightTexture && AP.push(RP.subsu … [truncated]
+         return AP
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1868-L1870` → after: `L13319-L13325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR13319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L13319-L13325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L13319-L13325) · [Before (L1868-L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1868-L1870)

```diff
-       static Clamp(bb, Lb, Qb) {
-         const Yb = new Gb;
-         return Gb.ClampToRef(bb, Lb, Qb, Yb), Yb
+       _isExtensionEnabled(PP) {
+         if (PP instanceof EJ && !PP.unlit) return PP.transmissionWeight > 0 || PP.subsurfaceWeight > 0;
+         if (PP instanceof Ff && !PP.unlit) {
+           const JP = PP.subSurface;
+           return JP.isRefractionEnabled && void 0 != JP.refractionIntensity && 0 != JP.refractionIntensity || null != JP.refractionIntensityTexture && JP.useGltfStyleTextures
+         }
+         return !1
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1872-L1873` → after: `L13327-L13362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR13327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L13327-L13362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L13327-L13362) · [Before (L1872-L1873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1872-L1873)

```diff
-       static ClampToRef(bb, Lb, Qb, Yb) {
-         return Yb.vYb((0, rb.Clamp)(bb.x, Lb.x, Qb.x), (0, rb.Clamp)(bb.y, Lb.y, Qb.y), (0, rb.Clamp)(bb.z, Lb.z, Qb.z), (0, rb.Clamp)(bb.w, Lb.w, Qb.w))
+       async postExportMaterialAsync(PP, JP, RP) {
+         if (!this._isExtensionEnabled(RP)) return JP;
+         if (RP instanceof Ff) {
+           this._wasUsed = !0;
+           const AP = RP.subSurface,
+             fP = {
+               transmissionFactor: 0 === AP.refractionIntensity ? void 0 : AP.refractionIntensity
+             };
+           if (AP.refractionIntensityTexture)
+             if (AP.useGltfStyleTextures) {
+               this._exporter._materialNeedsUVsSet.add(RP);
+               const PP = this._exporter._materialExporter.getTextureInfo(AP.refractionIntensityTexture);
+               PP && (fP.transmissionTexture = PP)
+             } else iP.e.Warn(`${PP}: Exporting a subsurface refraction intensity texture without \`useGltfStyleTextures\` is not supported`);
+           JP.extensions || (JP.extensions = {}), JP.extensions[ns] = fP
+         } else if (RP instanceof EJ) {
+ ... (20 more added lines; see GitHub link above)
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1875-L1878` → after: `L13364-L13375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR13364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L13364-L13375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L13364-L13375) · [Before (L1875-L1878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1875-L1878)

```diff
-       static Random() {
-         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         return new Gb((0, rb.RandomRange)(bb, Lb), (0, rb.RandomRange)(bb, Lb), (0, rb.RandomRange)(bb, Lb), (0, rb.RandomRange)(bb, Lb))
+     }
+     let Ts = !1;
+ 
+     function hs() {
+       Ts || (Ts = !0, oA.RegisterExtension(ns, (PP => new Ds(PP))))
+     }
+     hs();
+     var as = RP(44825);
+     const Ys = "KHR_materials_unlit";
+     class is {
+       constructor() {
+         this.name = Ys, this.enabled = !0, this.required = !1, this._wasUsed = !1
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1880-L1883` → after: `L13377-L13378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR13377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L13377-L13378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L13377-L13378) · [Before (L1880-L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1880-L1883)

```diff
-       static RandomToRef() {
-         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         return (arguments.length > 2 ? arguments[2] : void 0).vYb((0, rb.RandomRange)(bb, Lb), (0, rb.RandomRange)(bb, Lb), (0, rb.RandomRange)(bb, Lb), (0, rb.RandomRange)(bb, Lb))
+       get wasUsed() {
+         return this._wasUsed
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1885-L1886` → after: `L13380-L13385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR13380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L13380-L13385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L13380-L13385) · [Before (L1885-L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1885-L1886)

```diff
-       static Minimize() {
-         throw new ReferenceError("Quaternion.Minimize does not make sense")
+       dispose() {}
+       postExportMaterialAsync(PP, JP, RP) {
+         return new Promise((PP => {
+           let AP = !1;
+           RP instanceof Ff ? AP = RP.unlit : RP instanceof as.c && (AP = RP.disableLighting), AP && (this._wasUsed = !0, null == JP.extensions && (JP.extensions = {}), JP.extensions[Ys] = {}), PP(JP)
+         }))
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1888-L1889` → after: `L13387-L13397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR13387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L13387-L13397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L13387-L13397) · [Before (L1888-L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1888-L1889)

```diff
-       static Maximize() {
-         throw new ReferenceError("Quaternion.Maximize does not make sense")
+     }
+     let Ws = !1;
+ 
+     function ms() {
+       Ws || (Ws = !0, oA.RegisterExtension(Ys, (() => new is)))
+     }
+     ms();
+     const Os = "KHR_materials_volume";
+     class rs {
+       constructor(PP) {
+         this.name = Os, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = PP
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1891-L1892` → after: `L13399-L13401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR13399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L13399-L13401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L13399-L13401) · [Before (L1891-L1892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1891-L1892)

```diff
-       static Distance(bb, Lb) {
-         return Math.sqrt(Gb.DistanceSquared(bb, Lb))
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1894-L1899` → after: `L13403-L13408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR13403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L13403-L13408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L13403-L13408) · [Before (L1894-L1899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1894-L1899)

```diff
-       static DistanceSquared(bb, Lb) {
-         const Qb = bb.x - Lb.x,
-           Yb = bb.y - Lb.y,
-           Vb = bb.z - Lb.z,
-           Hb = bb.w - Lb.w;
-         return Qb * Qb + Yb * Yb + Vb * Vb + Hb * Hb
+       async postExportMaterialAdditionalTexturesAsync(PP, JP, RP) {
+         const AP = [];
+         if (RP instanceof Ff) {
+           if (this._isExtensionEnabled(RP)) return RP.subSurface.thicknessTexture && AP.push(RP.subSurface.thicknessTexture), AP
+         } else RP instanceof EJ && (RP.transmissionWeight > 0 || RP.subsurfaceWeight > 0) && RP.geometryThicknessTexture && AP.push(RP.geometryThicknessTexture);
+         return AP
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1901-L1902` → after: `L13410-L13474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR13410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L13410-L13474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L13410-L13474) · [Before (L1901-L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1901-L1902)

```diff
-       static Center(bb, Lb) {
-         return Gb.CenterToRef(bb, Lb, Gb.Zero())
+       _isExtensionEnabled(PP) {
+         if (PP.unlit) return !1;
+         const JP = PP.subSurface;
+         return !(!JP.isRefractionEnabled && !JP.isTranslucencyEnabled) && (void 0 != JP.maximumThickness && 0 != JP.maximumThickness || void 0 != JP.tintColorAtDistance && JP.tintColorAtDistance != Number.POSITIVE_INFINITY || void 0 != JP.tintColor && JP.tintColor != CP.c.White() … [truncated]
+       }
+       _hasTexturesExtension(PP) {
+         return null != PP.subSurface.thicknessTexture
+       }
+       postExportMaterialAsync(PP, JP, RP) {
+         return new Promise((PP => {
+           if (RP instanceof Ff && this._isExtensionEnabled(RP)) {
+             this._wasUsed = !0;
+             const PP = RP.subSurface,
+               AP = {
+                 thicknessFactor: 0 == PP.maximumThickness ? void 0 : PP.maximumThickness,
+                 thicknessTexture: this._exporter._materialExporter.getTextureInfo(PP.thicknessTexture) ?? void 0,
+ ... (49 more added lines; see GitHub link above)
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1904-L1905` → after: `L13476-L13542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR13476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L13476-L13542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L13476-L13542) · [Before (L1904-L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1904-L1905)

```diff
-       static CenterToRef(bb, Lb, Qb) {
-         return Qb.vYb((bb.x + Lb.x) / 2, (bb.y + Lb.y) / 2, (bb.z + Lb.z) / 2, (bb.w + Lb.w) / 2)
+     }
+     let Xs = !1;
+ 
+     function os() {
+       Xs || (Xs = !0, oA.RegisterExtension(Os, (PP => new rs(PP))))
+     }
+     os();
+     const Ns = "KHR_materials_volume_scatter";
+     class cs {
+       constructor(PP) {
+         this.name = Ns, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = PP
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+ ... (51 more added lines; see GitHub link above)
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1908` → after: `L13545-L13551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR13545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L13545-L13551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L13545-L13551) · [Before (L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1908)

```diff
-     Gb._V8PerformanceHack = new Gb(.5, .5, .5, .5);
+     let Fs = !1;
+ 
+     function ks() {
+       Fs || (Fs = !0, oA.RegisterExtension(Ns, (PP => new cs(PP)), 101))
+     }
+     ks();
+     const qs = "KHR_materials_diffuse_roughness";
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1910-L1911` → after: `L13553-L13578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR13553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L13553-L13578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L13553-L13578) · [Before (L1910-L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1910-L1911)

```diff
-       static get Use64Bits() {
-         return Hb.d.MatrixUse64Bits
+       constructor(PP) {
+         this.name = qs, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = PP
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+       async postExportMaterialAdditionalTexturesAsync(PP, JP, RP) {
+         const AP = [];
+         if (RP instanceof DJ) {
+           if (RP._baseDiffuseRoughness) return RP._baseDiffuseRoughnessTexture && AP.push(RP._baseDiffuseRoughnessTexture), AP
+         } else if (RP instanceof EJ && RP.baseDiffuseRoughness) return RP.baseDiffuseRoughnessTexture && AP.push(RP.baseDiffuseRoughnessTexture), AP;
+         return []
+       }
+       postExportMaterialAsync(PP, JP, RP) {
+         return new Promise((PP => {
+ ... (10 more added lines; see GitHub link above)
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1913-L1914` → after: `L13580-L13590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR13580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L13580-L13590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L13580-L13590) · [Before (L1913-L1914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1913-L1914)

```diff
-       get m() {
-         return this._m
+     }
+     let ds = !1;
+ 
+     function Ks() {
+       ds || (ds = !0, oA.RegisterExtension(qs, (PP => new es(PP))))
+     }
+     Ks();
+     const Bs = "KHR_materials_openpbr";
+     class Qs {
+       constructor() {
+         this.name = Bs, this.enabled = !0, this.required = !1, this._wasUsed = !1
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1916-L1917` → after: `L13592-L13594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR13592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L13592-L13594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L13592-L13594) · [Before (L1916-L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1916-L1917)

```diff
-       markAsUpdated() {
-         this.updateFlag = fb.h._UpdateFlagSeed++, this._isIdentity = !1, this._isIdentity3x2 = !1, this._isIdentityDirty = !0, this._isIdentity3x2Dirty = !0
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1919-L1923` → after: `L13596-L13599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR13596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L13596-L13599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L13596-L13599) · [Before (L1919-L1923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1919-L1923)

```diff
-       _updateIdentityStatus(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           Yb = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-         this._isIdentity = bb, this._isIdentity3x2 = bb || Qb, this._isIdentityDirty = !this._isIdentity && Lb, this._isIdentity3x2Dirty = !this._isIdentity3x2 && Yb
+       postExportMaterialAsync(PP, JP, RP) {
+         return new Promise((PP => {
+           RP instanceof EJ && (this._wasUsed = !0, JP.extensions = JP.extensions || {}, JP.extensions[Bs] = {}), PP(JP)
+         }))
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1926-L1964` → after: `L13611-L13639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR13611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L13611-L13639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L13611-L13639) · [Before (L1926-L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1926-L1964)

```diff
-         this._isIdentity = !1, this._isIdentityDirty = !0, this._isIdentity3x2 = !0, this._isIdentity3x2Dirty = !0, this.updateFlag = -1, Hb.d.MatrixTrackPrecisionChange && Hb.d.MatrixTrackedMatrices.push(this), this._m = new Hb.d.MatrixCurrentType(16), this.markAsUpdated()
-       }
-       isIdentity() {
-         if (this._isIdentityDirty) {
-           this._isIdentityDirty = !1;
-           const bb = this._m;
-           this._isIdentity = 1 === bb[0] && 0 === bb[1] && 0 === bb[2] && 0 === bb[3] && 0 === bb[4] && 1 === bb[5] && 0 === bb[6] && 0 === bb[7] && 0 === bb[8] && 0 === bb[9] && 1 === bb[10] && 0 === bb[11] && 0 === bb[12] && 0 === bb[13] && 0 === bb[14] && 1 === bb[15]
-         }
-         return this._isIdentity
-       }
-       isIdentityAs3x2() {
-         return this._isIdentity3x2Dirty && (this._isIdentity3x2Dirty = !1, 1 !== this._m[0] || 1 !== this._m[5] || 1 !== this._m[15] || 0 !== this._m[1] || 0 !== this._m[2] || 0 !== this._m[3] || 0 !== this._m[4] || 0 !== this._m[6] || 0 !== this._m[7] || 0 !== this._m[8] || 0 != … [truncated]
-       }
-       determinant() {
-         if (!0 === this._isIdentity) return 1;
-         const bb = this._m,
- ... (23 more removed lines; see GitHub link above)
+         this.name = Us, this.enabled = !0, this.required = !1, this._wasUsed = !1
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+       postExportTexture(PP, JP, RP) {
+         if (RP.YM() || hJ.e.Warn(`${PP}: "scene" is not defined for Babylon texture ${RP.name}!`), (0 !== RP.uAng || 0 !== RP.vAng) && (hJ.e.Warn(`${PP}: Texture ${RP.name} with rotation in the u or v axis is not supported in glTF.`), 0 !== RP.uRotationCenter || 0 !== RP.vRotatio … [truncated]
+         const AP = {};
+         let fP = !1;
+         if (0 === RP.uOffset && 0 === RP.vOffset || (AP.offset = [RP.uOffset, RP.vOffset], fP = !0), 1 === RP.uScale && 1 === RP.vScale || (AP.scale = [RP.uScale, RP.vScale], fP = !0), 0 !== RP.wAng) {
+           if (0 !== RP.uRotationCenter || 0 !== RP.vRotationCenter) {
+             if (RP.homogeneousRotationInUVTransform && RP.uScale !== RP.vScale) return void hJ.e.Warn(`${PP}: Texture ${RP.name} with homogenousRotationInUVTransform, non-uniform scaling, and non-zero rotation cannot be exported with ${Us}.`);
+             hJ.e.Warn(`${PP}: Texture ${RP.name} with non-origin rotation center will be exported using an adjusted offset with ${Us}.`), AP.offset = function(PP) {
+               const {
+                 uOffset: JP,
+ ... (13 more added lines; see GitHub link above)
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1966-L1975` → after: `L13641-L13652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR13641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L13641-L13652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L13641-L13652) · [Before (L1966-L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1966-L1975)

```diff
-       toString() {
-         return `{${this.m[0]}, ${this.m[1]}, ${this.m[2]}, ${this.m[3]}\n${this.m[4]}, ${this.m[5]}, ${this.m[6]}, ${this.m[7]}\n${this.m[8]}, ${this.m[9]}, ${this.m[10]}, ${this.m[11]}\n${this.m[12]}, ${this.m[13]}, ${this.m[14]}, ${this.m[15]}}`
-       }
-       toArray() {
-         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-           Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         if (!bb) return this._m;
-         const Qb = this._m;
-         for (let Yb = 0; Yb < 16; Yb++) bb[Lb + Yb] = Qb[Yb];
-         return this
+     }
+     let bs = !1;
+ 
+     function Vs() {
+       bs || (bs = !0, oA.RegisterExtension(Us, (() => new ts)))
+     }
+     Vs();
+     var Es = RP(44591);
+     const us = "KHR_texture_basisu";
+     class PS {
+       get wasUsed() {
+         return this._wasUsed
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1977-L1978` → after: `L13654-L13665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR13654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L13654-L13665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L13654-L13665) · [Before (L1977-L1978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1977-L1978)

```diff
-       hrb() {
-         return this._m
+       constructor(PP) {
+         this.name = us, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = PP
+       }
+       dispose() {}
+       postExportTexture(PP, JP) {
+         const RP = this._exporter._textures[JP.index],
+           AP = RP.source;
+         if (void 0 === AP) return;
+         const fP = this._exporter._images[AP];
+         "image/ktx2" === (fP.mimeType || (0, Es.h)(fP.uri)) && (RP.source = void 0, RP.extensions || (RP.extensions = {}), RP.extensions[us] = {
+           source: AP
+         }, this._wasUsed = !0)
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1980-L1982` → after: `L13667-L13677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR13667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L13667-L13677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L13667-L13677) · [Before (L1980-L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1980-L1982)

```diff
-       HF(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return Tb.FromArrayToRef(bb, Lb, this)
+     }
+     let JS = !1;
+ 
+     function RS() {
+       JS || (JS = !0, oA.RegisterExtension(us, (PP => new PS(PP))))
+     }
+     RS();
+     const AS = "EXT_texture_webp";
+     class fS {
+       get wasUsed() {
+         return this._wasUsed
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1984-L1986` → after: `L13679-L13690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR13679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L13679-L13690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L13679-L13690) · [Before (L1984-L1986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1984-L1986)

```diff
-       vYb() {
-         for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
-         return Tb.FromArrayToRef(Lb, 0, this)
+       constructor(PP) {
+         this.name = AS, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = PP
+       }
+       dispose() {}
+       postExportTexture(PP, JP) {
+         const RP = this._exporter._textures[JP.index],
+           AP = RP.source;
+         if (void 0 === AP) return;
+         const fP = this._exporter._images[AP];
+         "image/webp" === (fP.mimeType || (0, Es.h)(fP.uri)) && (RP.source = void 0, RP.extensions || (RP.extensions = {}), RP.extensions[AS] = {
+           source: AP
+         }, this._wasUsed = !0)
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1988-L1991` → after: `L13692-L13702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR13692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L13692-L13702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L13692-L13702) · [Before (L1988-L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1988-L1991)

```diff
-       set() {
-         const bb = this._m;
-         for (let Lb = 0; Lb < 16; Lb++) bb[Lb] = Lb < 0 || arguments.length <= Lb ? void 0 : arguments[Lb];
-         return this.markAsUpdated(), this
+     }
+     let sS = !1;
+ 
+     function SS() {
+       sS || (sS = !0, oA.RegisterExtension(AS, (PP => new fS(PP))))
+     }
+     SS();
+     const GS = "EXT_texture_avif";
+     class lS {
+       get wasUsed() {
+         return this._wasUsed
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1993-L1996` → after: `L13704-L13715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR13704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L13704-L13715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L13704-L13715) · [Before (L1993-L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1993-L1996)

```diff
-       sYb(bb) {
-         const Lb = this._m;
-         for (let Qb = 0; Qb < 16; Qb++) Lb[Qb] = bb;
-         return this.markAsUpdated(), this
+       constructor(PP) {
+         this.name = GS, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = PP
+       }
+       dispose() {}
+       postExportTexture(PP, JP) {
+         const RP = this._exporter._textures[JP.index],
+           AP = RP.source;
+         if (void 0 === AP) return;
+         const fP = this._exporter._images[AP];
+         "image/avif" === (fP.mimeType || (0, Es.h)(fP.uri)) && (RP.source = void 0, RP.extensions || (RP.extensions = {}), RP.extensions[GS] = {
+           source: AP
+         }, this._wasUsed = !0)
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1998-L1999` → after: `L13717-L13791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR13717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L13717-L13791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L13717-L13791) · [Before (L1998-L1999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1998-L1999)

```diff
-       invert() {
-         return this.invertToRef(this), this
+     }
+     let wS = !1;
+ 
+     function IS() {
+       wS || (wS = !0, oA.RegisterExtension(GS, (PP => new lS(PP))))
+     }
+     IS();
+     class gS {
+       static CreateSTL(PP) {
+         let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "stlmesh",
+           fP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+           sP = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
+           SP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           GP = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+           lP = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+ ... (59 more added lines; see GitHub link above)
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2001-L2002` → after: `L13793-L13813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR13793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L13793-L13813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L13793-L13813) · [Before (L2001-L2002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2001-L2002)

```diff
-       reset() {
-         return Tb.FromValuesToRef(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, this), this._updateIdentityStatus(!1), this
+     }
+ 
+     function jS(PP, JP) {
+       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
+         AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const fP = [];
+       for (let sP = 0; sP < PP.length / RP; sP++) {
+         const SP = PP[sP * RP] * (AP ? -1 : 1),
+           GP = PP[sP * RP + 1],
+           lP = PP[sP * RP + 2];
+         fP.push(`(${SP.toPrecision(JP.precision)}, ${GP.toPrecision(JP.precision)}, ${lP.toPrecision(JP.precision)})`)
+       }
+       return fP.join(", ")
+     }
+ 
+     function vS(PP, JP) {
+ ... (5 more added lines; see GitHub link above)
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2004-L2052` → after: `L13815-L13860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR13815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L13815-L13860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L13815-L13860) · [Before (L2004-L2052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2004-L2052)

```diff
-       add(bb) {
-         const Lb = new Tb;
-         return this.addToRef(bb, Lb), Lb
-       }
-       addToRef(bb, Lb) {
-         const Qb = this._m,
-           Yb = Lb._m,
-           Vb = bb.m;
-         for (let Hb = 0; Hb < 16; Hb++) Yb[Hb] = Qb[Hb] + Vb[Hb];
-         return Lb.markAsUpdated(), Lb
-       }
-       addToSelf(bb) {
-         const Lb = this._m,
-           Qb = bb.m;
-         return Lb[0] += Qb[0], Lb[1] += Qb[1], Lb[2] += Qb[2], Lb[3] += Qb[3], Lb[4] += Qb[4], Lb[5] += Qb[5], Lb[6] += Qb[6], Lb[7] += Qb[7], Lb[8] += Qb[8], Lb[9] += Qb[9], Lb[10] += Qb[10], Lb[11] += Qb[11], Lb[12] += Qb[12], Lb[13] += Qb[13], Lb[14] += Qb[14], Lb[15] += Qb[15 … [truncated]
-       }
- ... (33 more removed lines; see GitHub link above)
+       return RP.join(", ")
+     }
+ 
+     function yS(PP, JP, RP, AP) {
+       const fP = PP.getVerticesData(IP.f.PositionKind),
+         sP = PP.getVerticesData(IP.f.NormalKind);
+       if (fP && sP) return `\n\tdef Mesh "Geometry"\n\t{\n        uniform token orientation = "${RP}"\n\t\tint[] faceVertexCounts = [${function(PP){const JP=PP.SGP()?.length?PP.getTotalIndices():PP.getTotalVertices();return Array(JP/3).fill(3).join(", ")}(PP)}]\n\t\tint[] faceVer … [truncated]
+       n\ tcolor3f[] primvars: displayColor = [$ {
+         jS(AP, JP, AP.length / PP.getTotalVertices())
+       }](\n\ t\ tinterpolation = "vertex"\
+         n\ t\ t)`),RP}(PP,JP)}\n\t\tuniform token subdivisionScheme = "none"\n\t}\n`
+     }
+ 
+     function zS(PP, JP, RP, AP) {
+       return `\n        def "Geometry"\n        {\n        ${yS(PP,JP,RP,AP)}\n        }\n        `
+     }
+ ... (30 more added lines; see GitHub link above)
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2054-L2061` → after: `L13862-L13997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR13862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L13862-L13997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L13862-L13997) · [Before (L2054-L2061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2054-L2061)

```diff
-       subtractFromFloatsToRef() {
-         for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
-         const Yb = Lb.pop(),
-           Vb = this._m,
-           Hb = Yb._m,
-           Sb = Lb;
-         for (let rb = 0; rb < 16; rb++) Hb[rb] = Vb[rb] - Sb[rb];
-         return Yb.markAsUpdated(), Yb
+     }
+ 
+     function nS(PP) {
+       return `(${PP.x}, ${PP.y})`
+     }
+ 
+     function DS(PP) {
+       return `(${PP.r}, ${PP.g}, ${PP.b})`
+     }
+ 
+     function TS(PP) {
+       return "image/jpeg" === PP || "image/png" === PP
+     }
+ 
+     function hS(PP, JP, RP, fP, sP, SP) {
+       const GP = PP.getInternalTexture().uniqueId + "_" + PP.invertY,
+ ... (120 more added lines; see GitHub link above)
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2063-L2064` → after: `L13999-L14002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR13999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L13999-L14002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L13999-L14002) · [Before (L2063-L2064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2063-L2064)

```diff
-       invertToRef(bb) {
-         return !0 === this._isIdentity ? (Tb.IdentityToRef(bb), bb) : ((0, fb.d)(this, bb.hrb()) ? bb.markAsUpdated() : bb.qD(this), bb)
+       return JP.determinant() < 0 && fP.Tools.Warn(`Mesh ${PP.name} has a negative scale, which may look incorrect in destinations like QuickLook.`), {
+         matrix: JP,
+         windingOrder: AP === sP.c.ClockWiseSideOrientation ? "leftHanded" : "rightHanded",
+         convertToRightHanded: SP
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2066-L2067` → after: `L14004-L14076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14004-L14076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14004-L14076) · [Before (L2066-L2067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2066-L2067)

```diff
-       addAtIndex(bb, Lb) {
-         return this._m[bb] += Lb, this.markAsUpdated(), this
+     }
+     async function iS(PP, JP, RP) {
+       const sP = {
+         fflateUrl: "https://unpkg.com/fflate@0.8.2",
+         includeAnchoringProperties: !0,
+         anchoringType: "plane",
+         planeAnchoringAlignment: "horizontal",
+         modelFileName: "model.usda",
+         precision: 5,
+         exportCamera: !1,
+         cameraSensorWidth: 35,
+         ...JP
+       };
+       "undefined" === typeof fflate && await fP.Tools.LoadScriptAsync(sP.fflateUrl);
+       const SP = {};
+       SP[sP.modelFileName] = null;
+ ... (57 more added lines; see GitHub link above)
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2069-L2070` → after: `L14078-L14092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14078-L14092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14078-L14092) · [Before (L2069-L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2069-L2070)

```diff
-       multiplyAtIndex(bb, Lb) {
-         return this._m[bb] *= Lb, this.markAsUpdated(), this
+       let IP = 0;
+       for (const AP in SP) {
+         const PP = SP[AP];
+         if (!PP) continue;
+         IP += 34 + AP.length;
+         const JP = 63 & IP;
+         if (4 !== JP) {
+           const RP = new Uint8Array(64 - JP);
+           SP[AP] = [PP, {
+             extra: {
+               12345: RP
+             }
+           }]
+         }
+         IP = PP.length
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2072-L2073` → after: `L14094-L14143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14094-L14143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14094-L14143) · [Before (L2072-L2073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2072-L2073)

```diff
-       setTranslationFromFloats(bb, Lb, Qb) {
-         return this._m[12] = bb, this._m[13] = Lb, this._m[14] = Qb, this.markAsUpdated(), this
+       return fflate.zipSync(SP, {
+         level: 0
+       })
+     }
+     var WS = RP(45614);
+     class mS {
+       static Export(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
+           RP = arguments.length > 2 ? arguments[2] : void 0;
+         if (!PP || 0 === PP.bones.length) throw new Error("Invalid or empty skeleton provided");
+         let AP = JP;
+         JP && 0 !== JP.length || (AP = PP.animations.map((PP => PP.name)));
+         let fP = null;
+         for (const wP of AP) {
+           const JP = PP.getAnimationRange(wP);
+           JP && (fP = fP ? new WS.e("animation-range", Math.min(fP.from, JP.from), Math.max(fP.to, JP.to)) : JP)
+ ... (34 more added lines; see GitHub link above)
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2075-L2076` → after: `L14145-L14162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14145-L14162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14145-L14162) · [Before (L2075-L2076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2075-L2076)

```diff
-       addTranslationFromFloats(bb, Lb, Qb) {
-         return this._m[12] += bb, this._m[13] += Lb, this._m[14] += Qb, this.markAsUpdated(), this
+       static _ExportHierarchy(PP, JP) {
+         let RP = "";
+         const AP = "    ".repeat(JP);
+         for (const fP of PP) {
+           const PP = fP.bone;
+           if (this._IsEndSite(fP)) {
+             RP += `${AP}End Site\n`, RP += `${AP}{\n`;
+             const JP = this._GetBoneOffset(PP);
+             RP += `${AP}    OFFSET ${JP.x.toFixed(6)} ${JP.y.toFixed(6)} ${JP.z.toFixed(6)}\n`, RP += `${AP}}\n`
+           } else {
+             RP += `${0===JP?"ROOT":`${AP}JOINT`} ${PP.name}\n`, RP += `${AP}{\n`;
+             const sP = this._GetBoneOffset(PP);
+             RP += `${AP}    OFFSET ${sP.x.toFixed(6)} ${sP.y.toFixed(6)} ${sP.z.toFixed(6)}\n`;
+             const SP = [];
+             fP.hasPositionChannels && SP.push("Xposition", "Yposition", "Zposition"), fP.hasRotationChannels && SP.push("Zrotation", "Xrotation", "Yrotation"), SP.length > 0 && (RP += `${AP}    CHANNELS ${SP.length} ${SP.join(" ")}\n`), fP.children.length > 0 && (RP += this._Expo … [truncated]
+           }
+ ... (2 more added lines; see GitHub link above)
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2078-L2079` → after: `L14164-L14165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14164-L14165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14164-L14165) · [Before (L2078-L2079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2078-L2079)

```diff
-       setTranslation(bb) {
-         return this.setTranslationFromFloats(bb._x, bb._y, bb._z)
+       static _IsEndSite(PP) {
+         return 0 === PP.children.length
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2081-L2082` → after: `L14167-L14173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14167-L14173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14167-L14173) · [Before (L2081-L2082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2081-L2082)

```diff
-       getTranslation() {
-         return new wb(this._m[12], this._m[13], this._m[14])
+       static _GetBoneOffset(PP) {
+         try {
+           if (!PP.getParent()) return PP.getRestMatrix().getTranslation();
+           return PP.getLocalMatrix().getTranslation()
+         } catch (JP) {
+           return AP.Cy.Zero()
+         }
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2084-L2085` → after: `L14175-L14181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14175-L14181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14175-L14181) · [Before (L2084-L2085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2084-L2085)

```diff
-       getTranslationToRef(bb) {
-         return bb.x = this._m[12], bb.y = this._m[13], bb.z = this._m[14], bb
+       static _ExportMotionData(PP, JP, RP, AP) {
+         let fP = "";
+         for (let sP = 0; sP < JP; sP++) {
+           const JP = [];
+           this._CollectFrameValues(PP, sP + RP, JP, AP), fP += JP.map((PP => PP.toFixed(6))).join(" ") + "\n"
+         }
+         return fP
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2087-L2089` → after: `L14183-L14196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14183-L14196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14183-L14196) · [Before (L2087-L2089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2087-L2089)

```diff
-       removeRotationAndScaling() {
-         const bb = this.m;
-         return Tb.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, bb[12], bb[13], bb[14], bb[15], this), this._updateIdentityStatus(0 === bb[12] && 0 === bb[13] && 0 === bb[14] && 1 === bb[15]), this
+       static _CollectFrameValues(PP, JP, RP, AP) {
+         for (const fP of PP)
+           if (!this._IsEndSite(fP)) {
+             if (fP.hasPositionChannels) {
+               const PP = this._GetPositionAtFrameIndex(fP.positionKeys, JP);
+               RP.push(PP.x, PP.y, PP.z)
+             }
+             if (fP.hasRotationChannels) {
+               const PP = this._GetRotationAtFrameIndex(fP.rotationKeys, JP),
+                 AP = this._QuaternionToEuler(PP);
+               RP.push(AP.z, AP.x, AP.y)
+             }
+             fP.children.length > 0 && this._CollectFrameValues(fP.children, JP, RP, AP)
+           }
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2091-L2094` → after: `L14198-L14200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14198-L14200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14198-L14200) · [Before (L2091-L2094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2091-L2094)

```diff
-       qD(bb) {
-         bb.copyToArray(this._m);
-         const Lb = bb;
-         return this.updateFlag = Lb.updateFlag, this._updateIdentityStatus(Lb._isIdentity, Lb._isIdentityDirty, Lb._isIdentity3x2, Lb._isIdentity3x2Dirty), this
+       static _GetPositionAtFrameIndex(PP, JP) {
+         if (0 === PP.length) return AP.Cy.Zero();
+         return PP[Math.max(0, Math.min(JP, PP.length - 1))].value.clone()
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2096-L2098` → after: `L14202-L14204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14202-L14204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14202-L14204) · [Before (L2096-L2098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2096-L2098)

```diff
-       copyToArray(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return (0, fb.b)(this, bb, Lb), this
+       static _GetRotationAtFrameIndex(PP, JP) {
+         if (0 === PP.length) return AP.Quaternion.Identity();
+         return PP[Math.max(0, Math.min(JP, PP.length - 1))].value.clone()
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2100-L2102` → after: `L14206-L14212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14206-L14212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14206-L14212) · [Before (L2100-L2102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2100-L2102)

```diff
-       multiply(bb) {
-         const Lb = new Tb;
-         return this.multiplyToRef(bb, Lb), Lb
+       static _QuaternionToEuler(PP) {
+         const JP = new AP.Matrix;
+         PP.toRotationMatrix(JP);
+         const RP = JP.m;
+         let sP, SP, GP;
+         const lP = Math.sqrt(RP[0] * RP[0] + RP[1] * RP[1]);
+         return lP > XR.e ? (sP = Math.atan2(RP[6], RP[10]), SP = Math.atan2(-RP[2], lP), GP = Math.atan2(RP[1], RP[0])) : (sP = Math.atan2(-RP[9], RP[5]), SP = Math.atan2(-RP[2], lP), GP = 0), new AP.Cy(fP.Tools.ToDegrees(sP), fP.Tools.ToDegrees(SP), fP.Tools.ToDegrees(GP))
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2104-L2108` → after: `L14214-L14228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14214-L14228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14214-L14228) · [Before (L2104-L2108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2104-L2108)

```diff
-       multiplyInPlace(bb) {
-         const Lb = this._m,
-           Qb = bb.m;
-         for (let Yb = 0; Yb < 16; Yb++) Lb[Yb] *= Qb[Yb];
-         return this.markAsUpdated(), this
+     }
+ 
+     function OS(PP) {
+       return "string" === typeof PP?.name
+     }
+     const rS = Symbol("__xml:meta$__"),
+       XS = Symbol("__xml:name$__");
+ 
+     function oS(PP, JP) {
+       Object.prototype.hasOwnProperty.call(PP.metadata, rS) || (PP.metadata[rS] = []), PP.metadata[rS].push(JP)
+     }
+ 
+     function NS(PP) {
+       return (JP, RP) => {
+         JP[XS] = PP
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2110-L2113` → after: `L14230-L14294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14230-L14294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14230-L14294) · [Before (L2110-L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2110-L2113)

```diff
-       multiplyByFloats() {
-         const bb = this._m;
-         for (let Lb = 0; Lb < 16; Lb++) bb[Lb] *= Lb < 0 || arguments.length <= Lb ? void 0 : arguments[Lb];
-         return this.markAsUpdated(), this
+     }
+ 
+     function cS() {
+       return (PP, JP) => oS(JP, {
+         kind: "none",
+         prop: String(JP.name),
+         ignore: !0
+       })
+     }
+ 
+     function FS(PP) {
+       return (JP, RP) => oS(RP, {
+         kind: "attr",
+         prop: String(RP.name),
+         ...PP
+       })
+ ... (49 more added lines; see GitHub link above)
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2115-L2188` → after: `L14296-L14322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14296-L14322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14296-L14322) · [Before (L2115-L2188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2115-L2188)

```diff
-       multiplyByFloatsToRef() {
-         for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
-         const Yb = Lb.pop(),
-           Vb = this._m,
-           Hb = Yb._m,
-           Sb = Lb;
-         for (let rb = 0; rb < 16; rb++) Hb[rb] = Vb[rb] * Sb[rb];
-         return Yb.markAsUpdated(), Yb
-       }
-       multiplyToRef(bb, Lb) {
-         return this._isIdentity ? (Lb.qD(bb), Lb) : bb._isIdentity ? (Lb.qD(this), Lb) : (this.multiplyToArray(bb, Lb._m, 0), Lb.markAsUpdated(), Lb)
-       }
-       multiplyToArray(bb, Lb, Qb) {
-         return (0, fb.j)(this, bb, Lb, Qb), this
-       }
-       divide(bb) {
- ... (58 more removed lines; see GitHub link above)
+     }
+ 
+     function BS(PP, JP) {
+       return JP ? `${JP}:${PP}` : PP
+     }
+     const QS = Object.freeze({
+         eps: 1e-6,
+         maxDecimalsCap: 15,
+         trimTrailingZeros: !0,
+         allowScientific: !1,
+         snapNearZero: !0
+       }),
+       CS = Object.freeze({
+         number: QS
+       });
+ 
+ ... (11 more added lines; see GitHub link above)
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2190-L2196` → after: `L14324-L14328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14324-L14328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14324-L14328) · [Before (L2190-L2196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2190-L2196)

```diff
-       equalsWithEpsilon(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const Qb = this._m,
-           Yb = bb.m;
-         for (let Vb = 0; Vb < 16; Vb++)
-           if (!(0, rb.WithinEpsilon)(Qb[Vb], Yb[Vb], Lb)) return !1;
-         return !0
+     }
+ 
+     function US(PP) {
+       return {
+         number: MS(PP?.number)
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2198-L2202` → after: `L14330-L14347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14330-L14347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14330-L14347) · [Before (L2198-L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2198-L2202)

```diff
-       wFb() {
-         const bb = this._m;
-         for (let Lb = 0; Lb < 16; Lb++)
-           if (bb[Lb] != (Lb < 0 || arguments.length <= Lb ? void 0 : arguments[Lb])) return !1;
-         return !0
+     }
+     class tS {
+       constructor(PP) {
+         if (this.o = PP, this._o = PP.number, !Number.isFinite(this._o.eps) || this._o.eps <= 0) throw new Error("opts.eps must be a finite, positive number")
+       }
+       toString(PP) {
+         if (!Number.isFinite(PP)) throw new Error(`Cannot format non-finite number: ${PP}`);
+         const JP = this._o,
+           RP = this._clampInt(JP.maxDecimalsCap ?? 15, 0, 20),
+           AP = JP.trimTrailingZeros ?? !0,
+           fP = JP.snapNearZero ?? !0,
+           sP = JP.zeroThreshold ?? JP.eps,
+           SP = 1 / JP.eps;
+         let GP, lP = Math.round(PP * SP) / SP;
+         if (Object.is(lP, -0) && (lP = 0), fP && Math.abs(lP) <= sP && (lP = 0), GP = void 0 !== JP.fixedDecimals ? this._clampInt(JP.fixedDecimals, 0, RP) : this._clampInt(Math.ceil(-Math.log10(JP.eps)), 0, RP), JP.allowScientific, 0 === GP) return String(Math.trunc(lP));
+         let wP = lP.toFixed(GP);
+ ... (2 more added lines; see GitHub link above)
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2204-L2205` → after: `L14349-L14350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14349-L14350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14349-L14350) · [Before (L2204-L2205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2204-L2205)

```diff
-       floor() {
-         return this.floorToRef(new Tb)
+       _clampInt(PP, JP, RP) {
+         return Number.isFinite(PP) ? (PP = Math.trunc(PP), Math.max(JP, Math.min(RP, PP))) : JP
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2207-L2211` → after: `L14352-L14371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14352-L14371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14352-L14371) · [Before (L2207-L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2207-L2211)

```diff
-       floorToRef(bb) {
-         const Lb = this._m,
-           Qb = bb._m;
-         for (let Yb = 0; Yb < 16; Yb++) Qb[Yb] = Math.floor(Lb[Yb]);
-         return bb.markAsUpdated(), bb
+     }
+ 
+     function bS(PP) {
+       return PP instanceof Date
+     }
+ 
+     function VS(PP) {
+       return "string" === typeof PP
+     }
+ 
+     function ES(PP) {
+       return "string" === typeof PP || "number" === typeof PP || "boolean" === typeof PP || "bigint" === typeof PP || bS(PP)
+     }
+ 
+     function uS(PP) {
+       return "number" === typeof PP || "boolean" === typeof PP || "bigint" === typeof PP || bS(PP)
+ ... (4 more added lines; see GitHub link above)
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2213-L2214` → after: `L14373-L14376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14373-L14376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14373-L14376) · [Before (L2213-L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2213-L2214)

```diff
-       fract() {
-         return this.fractToRef(new Tb)
+       withNamespace() {
+         for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
+         for (const AP of JP) this._assignNamespace(AP);
+         return this
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2216-L2220` → after: `L14378-L14403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14378-L14403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14378-L14403) · [Before (L2216-L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2216-L2220)

```diff
-       fractToRef(bb) {
-         const Lb = this._m,
-           Qb = bb._m;
-         for (let Yb = 0; Yb < 16; Yb++) Qb[Yb] = Lb[Yb] - Math.floor(Lb[Yb]);
-         return bb.markAsUpdated(), bb
+       serialize(PP, JP) {
+         if (!(JP = JP ?? eS(PP))) throw new Error("can not find name for given object");
+         const RP = KS(JP);
+         RP.ns && this._assignNamespace(RP.ns, "xmlns"), this._gatherNamespaces(PP, new WeakSet);
+         const AP = this._builder.ele(null, RP.name);
+         for (const [fP, sP] of Array.from(this._ns.entries())) AP.att("xmlns", sP, fP);
+         this._writeObjectContent(AP, PP, (new WeakSet).add(PP)), this._builder.end()
+       }
+       _writeObject(PP, JP, RP) {
+         if (RP.has(JP)) return;
+         if (RP.add(JP), Array.isArray(JP)) {
+           for (const AP of JP) uS(AP) || (VS(AP) ? this._builder.text(AP) : this._writeObject(PP, AP, RP));
+           return
+         }
+         const AP = eS(JP);
+         if (!AP) return;
+ ... (10 more added lines; see GitHub link above)
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2222-L2224` → after: `L14405-L14441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14405-L14441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14405-L14441) · [Before (L2222-L2224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2222-L2224)

```diff
-       clone() {
-         const bb = new Tb;
-         return bb.qD(this), bb
+       _writeObjectContent(PP, JP, RP) {
+         const AP = qS(JP) ?? [],
+           fP = new Map;
+         for (const SP of AP) {
+           const PP = fP.get(SP.prop) ?? [];
+           PP.push(SP), fP.set(SP.prop, PP)
+         }
+         const sP = Object.keys(JP).sort(((PP, JP) => {
+           const RP = (fP.get(PP) ?? []).some((PP => "attr" === PP.kind));
+           return RP === (fP.get(JP) ?? []).some((PP => "attr" === PP.kind)) ? 0 : RP ? -1 : 1
+         }));
+         for (const SP of sP) {
+           const AP = JP[SP];
+           if (null === AP || void 0 === AP) continue;
+           const sP = fP.get(SP);
+           if (sP) {
+ ... (21 more added lines; see GitHub link above)
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2226-L2227` → after: `L14443-L14478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14443-L14478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14443-L14478) · [Before (L2226-L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2226-L2227)

```diff
-       getClassName() {
-         return "Matrix"
+       _gatherNamespaces(PP, JP) {
+         if (JP.has(PP)) return;
+         if (JP.add(PP), Array.isArray(PP)) {
+           for (const RP of PP) ES(RP) || this._gatherNamespaces(RP, JP);
+           return
+         }
+         const RP = eS(PP);
+         RP && this._assignNamespace(RP);
+         const AP = qS(PP) ?? [],
+           fP = new Map;
+         for (const SP of AP) {
+           const PP = fP.get(SP.prop) ?? [];
+           PP.push(SP), fP.set(SP.prop, PP)
+         }
+         const sP = [];
+         for (const SP of Object.keys(PP)) {
+ ... (20 more added lines; see GitHub link above)
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2229-L2231` → after: `L14480-L14489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14480-L14489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14480-L14489) · [Before (L2229-L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2229-L2231)

```diff
-       getHashCode() {
-         let bb = Ab(this._m[0]);
-         for (let Lb = 1; Lb < 16; Lb++) bb = 397 * bb ^ Ab(this._m[Lb]);
+       _buildNsPrefix(PP) {
+         let JP, RP = !1;
+         do {
+           JP = "ns" + this._prefixCount++;
+           for (const PP of Array.from(this._ns.values()))
+             if (PP === JP) {
+               RP = !0;
+               break
+             }
+         } while (RP);
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2234-L2247` → after: `L14492-L14519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14492-L14519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14492-L14519) · [Before (L2234-L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2234-L2247)

```diff
-       decomposeToTransformNode(bb) {
-         return bb.rotationQuaternion = bb.rotationQuaternion || new Gb, this.decompose(bb.gF, bb.rotationQuaternion, bb.position)
-       }
-       decompose(bb, Lb, Qb, Yb) {
-         let Vb = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
-         if (this._isIdentity) return Qb && Qb.sYb(0), bb && bb.sYb(1), Lb && Lb.vYb(0, 0, 0, 1), !0;
-         const Hb = this._m;
-         if (Qb && Qb.vYb(Hb[12], Hb[13], Hb[14]), (bb = bb || kb.jG[0]).x = Math.sqrt(Hb[0] * Hb[0] + Hb[1] * Hb[1] + Hb[2] * Hb[2]), bb.y = Math.sqrt(Hb[4] * Hb[4] + Hb[5] * Hb[5] + Hb[6] * Hb[6]), bb.z = Math.sqrt(Hb[8] * Hb[8] + Hb[9] * Hb[9] + Hb[10] * Hb[10]), Yb) {
-           const Lb = (Vb ? Yb.absoluteScaling.x : Yb.gF.x) < 0 ? -1 : 1,
-             Qb = (Vb ? Yb.absoluteScaling.y : Yb.gF.y) < 0 ? -1 : 1,
-             Hb = (Vb ? Yb.absoluteScaling.z : Yb.gF.z) < 0 ? -1 : 1;
-           bb.x *= Lb, bb.y *= Qb, bb.z *= Hb
-         } else this.determinant() <= 0 && (bb.y *= -1);
-         if (0 === bb._x || 0 === bb._y || 0 === bb._z) return Lb && Lb.vYb(0, 0, 0, 1), !1;
+     }
+     class JG {}
+     var RG;
+     JG.OpenTag = "<", JG.CloseTag = ">", JG.Slash = "/", JG.Question = "?", JG.Quote = '"', JG.Equal = "=", JG.Space = " ", JG.Semicolon = ":", JG.Dec = "<?xml", JG.Xml = "xml", JG.Xmlns = "xmlns", JG.Xsi = "xsi", JG.VersionKeyword = "version", JG.EncodingKeyword = "encoding", JG … [truncated]
+       function(PP) {
+         PP[PP.Declaration = 0] = "Declaration", PP[PP.Tag = 1] = "Tag", PP[PP.Attribute = 2] = "Attribute", PP[PP.Text = 3] = "Text"
+       }(RG || (RG = {}));
+     class AG {
+       constructor(PP) {
+         this._ctxStack = [], this._d = 0, this._w = PP
+       }
+       dec(PP, JP, RP) {
+         return this._w.write(JG.Dec), this._writeAttStr(JG.VersionKeyword, PP), JP && this._writeAttStr(JG.EncodingKeyword, JP), void 0 !== RP && this._writeAttStr(JG.StandaloneKeyword, RP ? "yes" : "no"), this._w.write(JG.Question, JG.CloseTag), this
+       }
+       att(PP, JP, RP) {
+         const AP = this._peekContext();
+ ... (12 more added lines; see GitHub link above)
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2249-L2252` → after: `L14521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14521) · [Before (L2249-L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2249-L2252)

```diff
-           const Qb = 1 / bb._x,
-             Yb = 1 / bb._y,
-             Vb = 1 / bb._z;
-           Tb.FromValuesToRef(Hb[0] * Qb, Hb[1] * Qb, Hb[2] * Qb, 0, Hb[4] * Yb, Hb[5] * Yb, Hb[6] * Yb, 0, Hb[8] * Vb, Hb[9] * Vb, Hb[10] * Vb, 0, 0, 0, 0, 1, kb.Matrix[0]), Gb.FromRotationMatrixToRef(kb.Matrix[0], Lb)
+           fP = `${this._ensurePrefixDeclared(AP,PP)}:${JP}`
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2254-L2259` → after: `L14523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14523) · [Before (L2254-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2254-L2259)

```diff
-         return !0
-       }
-       getRow(bb) {
-         if (bb < 0 || bb > 3) return null;
-         const Lb = 4 * bb;
-         return new Xb(this._m[Lb + 0], this._m[Lb + 1], this._m[Lb + 2], this._m[Lb + 3])
+         return AP.lastToken = RG.Attribute, this._writeAttStr(fP, RP), this
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2261-L2264` → after: `L14525-L14590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14525-L14590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14525-L14590) · [Before (L2261-L2264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2261-L2264)

```diff
-       getRowToRef(bb, Lb) {
-         if (bb >= 0 && bb <= 3) {
-           const Qb = 4 * bb;
-           Lb.x = this._m[Qb + 0], Lb.y = this._m[Qb + 1], Lb.z = this._m[Qb + 2], Lb.w = this._m[Qb + 3]
+       ele(PP, JP) {
+         const RP = this._peekContext();
+         RP && this._closeOpenTagIfNeeded(RP);
+         let AP = JP;
+         if (PP) {
+           AP = `${this._lookupPrefix(PP)??PP}:${JP}`
+         }
+         return this._pushContext(AP, ++this._d), this._w.write(JG.OpenTag, AP), this
+       }
+       text(PP) {
+         const JP = this._peekContext();
+         if (!JP) throw new Error("text() without open element");
+         return this._closeOpenTagIfNeeded(JP), JP.lastToken = RG.Text, this._w.write(this._escText(PP)), this
+       }
+       end() {
+         const PP = this._popContext();
+ ... (50 more added lines; see GitHub link above)
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2291-L2293` → after: `L14593-L14598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14593-L14598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14593-L14598) · [Before (L2291-L2293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2291-L2293)

```diff
-       scaleAndAddToRef(bb, Lb) {
-         for (let Qb = 0; Qb < 16; Qb++) Lb._m[Qb] += this._m[Qb] * bb;
-         return Lb.markAsUpdated(), Lb
+       _ensurePrefixDeclared(PP, JP) {
+         const RP = this._lookupPrefix(JP);
+         if (RP) return RP;
+         if (PP.closed) throw new Error(`can not declare namespace after start tag closed for <${PP.name}>`);
+         const AP = this._allocPrefix(PP);
+         return this._writeAttStr(`${JG.Xmlns}:${AP}`, JP), this._registerNamespace(PP, AP, JP), AP
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2295-L2298` → after: `L14600-L14601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14600-L14601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14600-L14601) · [Before (L2295-L2298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2295-L2298)

```diff
-       scaleInPlace(bb) {
-         const Lb = this._m;
-         for (let Qb = 0; Qb < 16; Qb++) Lb[Qb] *= bb;
-         return this.markAsUpdated(), this
+       _closeOpenTagIfNeeded(PP) {
+         PP.closed || (this._w.write(JG.CloseTag), PP.closed = !0)
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2300-L2304` → after: `L14603-L14606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14603-L14606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14603-L14606) · [Before (L2300-L2304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2300-L2304)

```diff
-       toNormalMatrix(bb) {
-         const Lb = kb.Matrix[0];
-         this.invertToRef(Lb), Lb.transposeToRef(bb);
-         const Qb = bb._m;
-         return Tb.FromValuesToRef(Qb[0], Qb[1], Qb[2], 0, Qb[4], Qb[5], Qb[6], 0, Qb[8], Qb[9], Qb[10], 0, 0, 0, 0, 1, bb), bb
+     }
+     AG.Context = class {
+       constructor(PP, JP) {
+         this.name = "", this.closed = !1, this.lastToken = null, this.ns2prefix = new Map, this.prefix2ns = new Map, this.defaultNs = null, this.name = PP, this.depth = JP
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2306-L2308` → after: `L14608-L14611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14608-L14611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14608-L14611) · [Before (L2306-L2308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2306-L2308)

```diff
-       getRotationMatrix() {
-         const bb = new Tb;
-         return this.getRotationMatrixToRef(bb), bb
+     };
+     class fG {
+       constructor() {
+         this.count = 0, this._chunks = []
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2310-L2317` → after: `L14613-L14617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14613-L14617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14613-L14617) · [Before (L2310-L2317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2310-L2317)

```diff
-       getRotationMatrixToRef(bb) {
-         const Lb = kb.jG[0];
-         if (!this.decompose(Lb)) return Tb.IdentityToRef(bb), bb;
-         const Qb = this._m,
-           Yb = 1 / Lb._x,
-           Vb = 1 / Lb._y,
-           Hb = 1 / Lb._z;
-         return Tb.FromValuesToRef(Qb[0] * Yb, Qb[1] * Yb, Qb[2] * Yb, 0, Qb[4] * Vb, Qb[5] * Vb, Qb[6] * Vb, 0, Qb[8] * Hb, Qb[9] * Hb, Qb[10] * Hb, 0, 0, 0, 0, 1, bb), bb
+       write() {
+         for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
+         if (0 === JP.length) return this;
+         const AP = JP.join("");
+         return this._chunks.push(AP), this.count += AP.length, this
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2319-L2321` → after: `L14619-L14620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14619-L14620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14619-L14620) · [Before (L2319-L2321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2319-L2321)

```diff
-       toggleModelMatrixHandInPlace() {
-         const bb = this._m;
-         return bb[2] *= -1, bb[6] *= -1, bb[8] *= -1, bb[9] *= -1, bb[14] *= -1, this.markAsUpdated(), this
+       toString() {
+         return this._chunks.join("")
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2323-L2325` → after: `L14622-L14623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14622-L14623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14622-L14623) · [Before (L2323-L2325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2323-L2325)

```diff
-       toggleProjectionMatrixHandInPlace() {
-         const bb = this._m;
-         return bb[8] *= -1, bb[9] *= -1, bb[10] *= -1, bb[11] *= -1, this.markAsUpdated(), this
+       clear() {
+         this._chunks = [], this.count = 0
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2327-L2328` → after: `L14625-L14629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14625-L14629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14625-L14629) · [Before (L2327-L2328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2327-L2328)

```diff
-       _convertProjectionToHalfZRangeInPlace() {
-         return this.multiplyToRef(ab, this), this
+     }
+     class sG {
+       constructor(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         this._sink = PP, this._opts = JP, this.count = 0, this._encoder = new TextEncoder, this._pending = "", this._pendingChars = 0
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2330-L2333` → after: `L14631-L14638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14631-L14638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14631-L14638) · [Before (L2330-L2333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2330-L2333)

```diff
-       static FromArray(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const Qb = new Tb;
-         return Tb.FromArrayToRef(bb, Lb, Qb), Qb
+       write() {
+         for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
+         if (0 === JP.length) return this;
+         const AP = JP.join("");
+         if (0 === AP.length) return this;
+         this._pending += AP, this._pendingChars += AP.length;
+         const fP = this._opts.flushChars ?? 65536;
+         return this._pendingChars >= fP && this.flush(), this
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2335-L2337` → after: `L14640-L14643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14640-L14643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14640-L14643) · [Before (L2335-L2337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2335-L2337)

```diff
-       static FromArrayToRef(bb, Lb, Qb) {
-         for (let Yb = 0; Yb < 16; Yb++) Qb._m[Yb] = bb[Yb + Lb];
-         return Qb.markAsUpdated(), Qb
+       flush() {
+         if (0 === this._pendingChars) return this;
+         const PP = this._encoder.encode(this._pending);
+         return this._sink.push(PP), this.count += PP.length, this._pending = "", this._pendingChars = 0, this
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2339-L2340` → after: `L14645-L14646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14645-L14646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14645-L14646) · [Before (L2339-L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2339-L2340)

```diff
-       static FromFloat32ArrayToRefScaled(bb, Lb, Qb, Yb) {
-         return Yb._m[0] = bb[0 + Lb] * Qb, Yb._m[1] = bb[1 + Lb] * Qb, Yb._m[2] = bb[2 + Lb] * Qb, Yb._m[3] = bb[3 + Lb] * Qb, Yb._m[4] = bb[4 + Lb] * Qb, Yb._m[5] = bb[5 + Lb] * Qb, Yb._m[6] = bb[6 + Lb] * Qb, Yb._m[7] = bb[7 + Lb] * Qb, Yb._m[8] = bb[8 + Lb] * Qb, Yb._m[9] = bb … [truncated]
+       finish() {
+         this.flush(), this._sink.push(new Uint8Array(0), !0)
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2342-L2343` → after: `L14648-L14649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14648-L14649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14648-L14649) · [Before (L2342-L2343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2342-L2343)

```diff
-       static get IdentityReadOnly() {
-         return Tb._IdentityReadOnly
+       clear() {
+         this._pending = "", this._pendingChars = 0, this.count = 0
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2345-L2347` → after: `L14651-L14674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14651-L14674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14651-L14674) · [Before (L2345-L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2345-L2347)

```diff
-       static FromValuesToRef(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb, Ab, Fb, wb, Xb, Gb, Tb, kb) {
-         const ib = kb._m;
-         ib[0] = bb, ib[1] = Lb, ib[2] = Qb, ib[3] = Yb, ib[4] = Vb, ib[5] = Hb, ib[6] = Sb, ib[7] = rb, ib[8] = fb, ib[9] = mb, ib[10] = Ab, ib[11] = Fb, ib[12] = wb, ib[13] = Xb, ib[14] = Gb, ib[15] = Tb, kb.markAsUpdated()
+     }
+     const SG = "http://schemas.microsoft.com/3dmanufacturing/core/2015/02",
+       GG = "http://schemas.microsoft.com/3dmanufacturing/trianglesets/2021/07";
+     var lG, wG;
+     ! function(PP) {
+       PP.micron = "micron", PP.millimeter = "millimeter", PP.centimeter = "centimeter", PP.inch = "inch", PP.foot = "foot", PP.meter = "meter"
+     }(lG || (lG = {})),
+     function(PP) {
+       PP.model = "model", PP.solidsupport = "solidsupport", PP.support = "support", PP.surface = "surface", PP.other = "other"
+     }(wG || (wG = {}));
+     const IG = "http://schemas.openxmlformats.org/package/2006/content-types",
+       gG = "http://schemas.openxmlformats.org/package/2006/relationships";
+     var jG;
+     ! function(PP) {
+       PP.Relationships = "application/vnd.openxmlformats-package.relationships+xml", PP.Model = "application/vnd.ms-package.3dmanufacturing-3dmodel+xml", PP.Materials = "application/vnd.ms-package.3dmanufacturing-material+xml", PP.Colors = "application/vnd.ms-package.3dmanufactur … [truncated]
+     }(jG || (jG = {}));
+ ... (8 more added lines; see GitHub link above)
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2349-L2352` → after: `L14676-L14677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14676-L14677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14676-L14677) · [Before (L2349-L2352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2349-L2352)

```diff
-       static FromValues(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb, Ab, Fb, wb, Xb, Gb, kb) {
-         const ib = new Tb,
-           ab = ib._m;
-         return ab[0] = bb, ab[1] = Lb, ab[2] = Qb, ab[3] = Yb, ab[4] = Vb, ab[5] = Hb, ab[6] = Sb, ab[7] = rb, ab[8] = fb, ab[9] = mb, ab[10] = Ab, ab[11] = Fb, ab[12] = wb, ab[13] = Xb, ab[14] = Gb, ab[15] = kb, ib.markAsUpdated(), ib
+       static IsThreeDimModel(PP) {
+         return PP === LG.ThreeDimModel
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2354-L2386` → after: `L14679-L14882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14679-L14882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14679-L14882) · [Before (L2354-L2386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2354-L2386)

```diff
-       static Compose(bb, Lb, Qb) {
-         const Yb = new Tb;
-         return Tb.ComposeToRef(bb, Lb, Qb, Yb), Yb
-       }
-       static ComposeToRef(bb, Lb, Qb, Yb) {
-         const Vb = Yb._m,
-           Hb = Lb._x,
-           Sb = Lb._y,
-           rb = Lb._z,
-           fb = Lb._w,
-           mb = Hb + Hb,
-           Ab = Sb + Sb,
-           Fb = rb + rb,
-           wb = Hb * mb,
-           Xb = Hb * Ab,
-           Gb = Hb * Fb,
- ... (17 more removed lines; see GitHub link above)
+     }
+     LG.ThreeDimModel = "http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel", LG.Thumbnail = "http://schemas.openxmlformats.org/package/2006/relationships/metadata/thumbnail", LG.PrintTicket = "http://schemas.microsoft.com/3dmanufacturing/2013/01/printticket", LG.MustPre … [truncated]
+     let HG = (() => {
+         let PP, JP, RP = [NS({
+             ns: IG,
+             name: "Types"
+           })],
+           AP = [];
+         JP = class {
+           constructor() {
+             this.items = []
+           }
+         };
+         return (0, aP.p)(JP, "ThreeMfContentTypes"), (() => {
+           const fP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+           (0, aP.j)(null, PP = {
+ ... (188 more added lines; see GitHub link above)
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2389-L2394` → after: `L14887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14887) · [Before (L2389-L2394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2389-L2394)

```diff
-         const bb = Tb.FromValues(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
-         return bb._updateIdentityStatus(!1), bb
-       }
-       static RotationX(bb) {
-         const Lb = new Tb;
-         return Tb.RotationXToRef(bb, Lb), Lb
+         return new hG([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2396-L2398` → after: `L14889-L14890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14889-L14890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14889-L14890) · [Before (L2396-L2398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2396-L2398)

```diff
-       static Invert(bb) {
-         const Lb = new Tb;
-         return bb.invertToRef(Lb), Lb
+       constructor(PP) {
+         this.values = PP
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2400-L2403` → after: `L14892-L14893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14892-L14893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14892-L14893) · [Before (L2400-L2403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2400-L2403)

```diff
-       static RotationXToRef(bb, Lb) {
-         const Qb = Math.sin(bb),
-           Yb = Math.cos(bb);
-         return Tb.FromValuesToRef(1, 0, 0, 0, 0, Yb, Qb, 0, 0, -Qb, Yb, 0, 0, 0, 0, 1, Lb), Lb._updateIdentityStatus(1 === Yb && 0 === Qb), Lb
+       toString() {
+         return this.values.join(" ")
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2405-L2407` → after: `L14895-L14898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14895-L14898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14895-L14898) · [Before (L2405-L2407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2405-L2407)

```diff
-       static RotationY(bb) {
-         const Lb = new Tb;
-         return Tb.RotationYToRef(bb, Lb), Lb
+     }
+     class aG {
+       constructor(PP) {
+         this.o = PP, this._f = new tS(PP)
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2409-L2412` → after: `L14900-L14901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14900-L14901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14900-L14901) · [Before (L2409-L2412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2409-L2412)

```diff
-       static RotationYToRef(bb, Lb) {
-         const Qb = Math.sin(bb),
-           Yb = Math.cos(bb);
-         return Tb.FromValuesToRef(Yb, 0, -Qb, 0, 0, 1, 0, 0, Qb, 0, Yb, 0, 0, 0, 0, 1, Lb), Lb._updateIdentityStatus(1 === Yb && 0 === Qb), Lb
+       toString(PP) {
+         return PP.values.map((PP => this._f.toString(PP))).join(" ")
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2414-L2416` → after: `L14903-L15871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14903-L15871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L14903-L15871) · [Before (L2414-L2416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2414-L2416)

```diff
-       static RotationZ(bb) {
-         const Lb = new Tb;
-         return Tb.RotationZToRef(bb, Lb), Lb
+     }
+     let YG = (() => {
+         let PP, JP, RP, AP, fP, sP = [NS({
+             ns: SG,
+             name: "model"
+           })],
+           SP = [],
+           GP = [],
+           lP = [],
+           wP = [],
+           IP = [],
+           gP = [],
+           jP = [];
+         JP = class {
+           constructor() {
+             this.unit = (0, aP.l)(this, GP, lG.millimeter), this.requiredextensions = ((0, aP.l)(this, lP), (0, aP.l)(this, wP, void 0)), this.recommendedextensions = ((0, aP.l)(this, IP), (0, aP.l)(this, gP, void 0)), this.metadata = (0, aP.l)(this, jP)
+ ... (953 more added lines; see GitHub link above)
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2418-L2421` → after: `L15873-L15874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR15873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L15873-L15874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L15873-L15874) · [Before (L2418-L2421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2418-L2421)

```diff
-       static RotationZToRef(bb, Lb) {
-         const Qb = Math.sin(bb),
-           Yb = Math.cos(bb);
-         return Tb.FromValuesToRef(Yb, Qb, 0, 0, -Qb, Yb, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, Lb), Lb._updateIdentityStatus(1 === Yb && 0 === Qb), Lb
+       withName(PP) {
+         return this._object.name = PP, this
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2423-L2425` → after: `L15876-L15877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR15876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L15876-L15877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L15876-L15877) · [Before (L2423-L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2423-L2425)

```diff
-       static RotationAxis(bb, Lb) {
-         const Qb = new Tb;
-         return Tb.RotationAxisToRef(bb, Lb, Qb), Qb
+       withThumbnail(PP) {
+         return this._object.thumbnail = PP, this
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2427-L2433` → after: `L15879-L15881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR15879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L15879-L15881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L15879-L15881) · [Before (L2427-L2433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2427-L2433)

```diff
-       static RotationAxisToRef(bb, Lb, Qb) {
-         const Yb = Math.sin(-Lb),
-           Vb = Math.cos(-Lb),
-           Hb = 1 - Vb;
-         bb = bb.normalizeToRef(kb.jG[0]);
-         const Sb = Qb._m;
-         return Sb[0] = bb._x * bb._x * Hb + Vb, Sb[1] = bb._x * bb._y * Hb - bb._z * Yb, Sb[2] = bb._x * bb._z * Hb + bb._y * Yb, Sb[3] = 0, Sb[4] = bb._y * bb._x * Hb + bb._z * Yb, Sb[5] = bb._y * bb._y * Hb + Vb, Sb[6] = bb._y * bb._z * Hb - bb._x * Yb, Sb[7] = 0, Sb[8] = bb._z … [truncated]
+       withProperty(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return this._object.pid = PP, this._object.id = JP, this
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2435-L2445` → after: `L15883-L15884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR15883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L15883-L15884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L15883-L15884) · [Before (L2435-L2445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2435-L2445)

```diff
-       static RotationAlignToRef(bb, Lb, Qb) {
-         let Vb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         const Hb = wb.Dot(Lb, bb),
-           Sb = Qb._m;
-         if (Hb < -1 + Yb.b) Sb[0] = -1, Sb[1] = 0, Sb[2] = 0, Sb[3] = 0, Sb[4] = 0, Sb[5] = Vb ? 1 : -1, Sb[6] = 0, Sb[7] = 0, Sb[8] = 0, Sb[9] = 0, Sb[10] = Vb ? -1 : 1, Sb[11] = 0;
-         else {
-           const Qb = wb.Cross(Lb, bb),
-             Yb = 1 / (1 + Hb);
-           Sb[0] = Qb._x * Qb._x * Yb + Hb, Sb[1] = Qb._y * Qb._x * Yb - Qb._z, Sb[2] = Qb._z * Qb._x * Yb + Qb._y, Sb[3] = 0, Sb[4] = Qb._x * Qb._y * Yb + Qb._z, Sb[5] = Qb._y * Qb._y * Yb + Hb, Sb[6] = Qb._z * Qb._y * Yb - Qb._x, Sb[7] = 0, Sb[8] = Qb._x * Qb._z * Yb - Qb._y, Sb … [truncated]
-         }
-         return Sb[12] = 0, Sb[13] = 0, Sb[14] = 0, Sb[15] = 1, Qb.markAsUpdated(), Qb
+       build() {
+         return this._object
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2447-L2449` → after: `L15886-L15887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR15886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L15886-L15887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L15886-L15887) · [Before (L2447-L2449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2447-L2449)

```diff
-       static RotationYawPitchRoll(bb, Lb, Qb) {
-         const Yb = new Tb;
-         return Tb.RotationYawPitchRollToRef(bb, Lb, Qb, Yb), Yb
+       reset(PP, JP) {
+         this._object = new OG(PP, JP)
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2451-L2452` → after: `L15889-L15892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR15889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L15889-L15892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L15889-L15892) · [Before (L2451-L2452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2451-L2452)

```diff
-       static RotationYawPitchRollToRef(bb, Lb, Qb, Yb) {
-         return Gb.RotationYawPitchRollToRef(bb, Lb, Qb, kb.Quaternion[0]), kb.Quaternion[0].toRotationMatrix(Yb), Yb
+     }
+     class QG extends BG {
+       constructor(PP) {
+         super(PP, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wG.model), this._object.content = new FG
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2454-L2456` → after: `L15894-L15895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR15894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L15894-L15895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L15894-L15895) · [Before (L2454-L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2454-L2456)

```diff
-       static Scaling(bb, Lb, Qb) {
-         const Yb = new Tb;
-         return Tb.ScalingToRef(bb, Lb, Qb, Yb), Yb
+       withComponent(PP, JP) {
+         return this._object.content.component.push(new kG(PP, JP)), this
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2458-L2459` → after: `L15897-L15900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR15897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L15897-L15900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L15897-L15900) · [Before (L2458-L2459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2458-L2459)

```diff
-       static ScalingToRef(bb, Lb, Qb, Yb) {
-         return Tb.FromValuesToRef(bb, 0, 0, 0, 0, Lb, 0, 0, 0, 0, Qb, 0, 0, 0, 0, 1, Yb), Yb._updateIdentityStatus(1 === bb && 1 === Lb && 1 === Qb), Yb
+     }
+     class CG extends BG {
+       constructor(PP) {
+         super(PP, wG.model)
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2461-L2463` → after: `L15902-L15903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR15902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L15902-L15903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L15902-L15903) · [Before (L2461-L2463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2461-L2463)

```diff
-       static Translation(bb, Lb, Qb) {
-         const Yb = new Tb;
-         return Tb.TranslationToRef(bb, Lb, Qb, Yb), Yb
+       withPostProcessHandlers(PP, JP) {
+         return this._vh = PP, this._th = JP, this
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2465-L2466` → after: `L15905-L15906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR15905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L15905-L15906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L15905-L15906) · [Before (L2465-L2466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2465-L2466)

```diff
-       static TranslationToRef(bb, Lb, Qb, Yb) {
-         return Tb.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, bb, Lb, Qb, 1, Yb), Yb._updateIdentityStatus(0 === bb && 0 === Lb && 0 === Qb), Yb
+       withData(PP) {
+         return this._object.content = this._buildMesh(PP), this
```

#### 400. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2468-L2470` → after: `L15908-L15909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR15908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L15908-L15909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L15908-L15909) · [Before (L2468-L2470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2468-L2470)

```diff
-       static Lerp(bb, Lb, Qb) {
-         const Yb = new Tb;
-         return Tb.LerpToRef(bb, Lb, Qb, Yb), Yb
+       withMaterial(PP, JP) {
+         return this._object.pid = PP, this._object.pindex = JP, this
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2472-L2477` → after: `L15911-L15914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR15911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L15911-L15914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L15911-L15914) · [Before (L2472-L2477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2472-L2477)

```diff
-       static LerpToRef(bb, Lb, Qb, Yb) {
-         const Vb = Yb._m,
-           Hb = bb.m,
-           Sb = Lb.m;
-         for (let rb = 0; rb < 16; rb++) Vb[rb] = Hb[rb] * (1 - Qb) + Sb[rb] * Qb;
-         return Yb.markAsUpdated(), Yb
+       _buildMesh(PP) {
+         const JP = this._buildVertices(PP.positions),
+           RP = this._buildTriangle(PP.indices);
+         return new rG(JP, RP)
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2479` → after: `L15916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR15916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L15916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L15916) · [Before (L2479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2479)

```diff
-       static DecomposeLerp(bb, Lb, Qb) {
+       _buildVertices(PP) {
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2481-L2539` → after: `L15918-L15926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR15918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L15918-L15926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L15918-L15926) · [Before (L2481-L2539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2481-L2539)

```diff
-         return Tb.DecomposeLerpToRef(bb, Lb, Qb, Yb), Yb
-       }
-       static DecomposeLerpToRef(bb, Lb, Qb, Yb) {
-         const Vb = kb.jG[0],
-           Hb = kb.Quaternion[0],
-           Sb = kb.jG[1];
-         bb.decompose(Vb, Hb, Sb);
-         const rb = kb.jG[2],
-           fb = kb.Quaternion[1],
-           mb = kb.jG[3];
-         Lb.decompose(rb, fb, mb);
-         const Ab = kb.jG[4];
-         wb.LerpToRef(Vb, rb, Qb, Ab);
-         const Fb = kb.Quaternion[2];
-         Gb.SlerpToRef(Hb, fb, Qb, Fb);
-         const Xb = kb.jG[5];
- ... (43 more removed lines; see GitHub link above)
+         if (PP)
+           for (let RP = 0; RP < PP.length;) {
+             const AP = PP[RP++],
+               fP = PP[RP++],
+               sP = PP[RP++];
+             let SP = new oG(AP, fP, sP);
+             this._vh && (SP = this._vh(SP)), JP.vertex.push(SP)
+           }
+         return JP
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2541` → after: `L15928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR15928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L15928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L15928) · [Before (L2541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2541)

```diff
-       static LookDirectionRH(bb, Lb) {
+       _buildTriangle(PP) {
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2543` → after: `L15930-L15938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR15930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L15930-L15938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L15930-L15938) · [Before (L2543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2543)

```diff
-         return Tb.LookDirectionRHToRef(bb, Lb, Qb), Qb
+         if (PP)
+           for (let RP = 0; RP < PP.length;) {
+             const AP = PP[RP++],
+               fP = PP[RP++],
+               sP = PP[RP++];
+             let SP = new cG(AP, fP, sP);
+             this._th && (SP = this._th(SP)), JP.triangle.push(SP)
+           }
+         return JP
```

#### 406. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2545-L2547` → after: `L15940-L15943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR15940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L15940-L15943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L15940-L15943) · [Before (L2545-L2547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2545-L2547)

```diff
-       static LookDirectionRHToRef(bb, Lb, Qb) {
-         const Yb = kb.jG[2];
-         return wb.CrossToRef(Lb, bb, Yb), Tb.FromValuesToRef(Yb._x, Yb._y, Yb._z, 0, Lb._x, Lb._y, Lb._z, 0, bb._x, bb._y, bb._z, 0, 0, 0, 0, 1, Qb), Qb
+     }
+     class MG {
+       constructor(PP) {
+         this._m = new qG(PP)
```

#### 407. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2549-L2551` → after: `L15945-L15948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR15945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L15945-L15948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L15945-L15948) · [Before (L2549-L2551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2549-L2551)

```diff
-       static OrthoLH(bb, Lb, Qb, Yb, Vb) {
-         const Hb = new Tb;
-         return Tb.OrthoLHToRef(bb, Lb, Qb, Yb, Hb, Vb), Hb
+       withColor(PP, JP) {
+         this._m.base = this._m.base ?? [];
+         let RP = this._m.base.find((JP => JP.name.toLowerCase() === PP.toLowerCase()));
+         return RP ? (RP.displaycolor = this._rgbaToHex(JP), this) : (RP = new eG(PP, this._rgbaToHex(JP)), this._m.base.push(RP), this)
```

#### 408. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2553-L2558` → after: `L15950-L15951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR15950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L15950-L15951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L15950-L15951) · [Before (L2553-L2558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2553-L2558)

```diff
-       static OrthoLHToRef(bb, Lb, Qb, Yb, Vb, Hb) {
-         const Sb = 2 / bb,
-           rb = 2 / Lb,
-           fb = 2 / (Yb - Qb),
-           mb = -(Yb + Qb) / (Yb - Qb);
-         return Tb.FromValuesToRef(Sb, 0, 0, 0, 0, rb, 0, 0, 0, 0, fb, 0, 0, 0, mb, 1, Vb), Hb && Vb.multiplyToRef(ab, Vb), Vb._updateIdentityStatus(1 === Sb && 1 === rb && 1 === fb && 0 === mb), Vb
+       build() {
+         return this._m
```

#### 409. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2560-L2580` → after: `L15953-L15961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR15953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L15953-L15961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L15953-L15961) · [Before (L2560-L2580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2560-L2580)

```diff
-       static OrthoOffCenterLH(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
-         const rb = new Tb;
-         return Tb.OrthoOffCenterLHToRef(bb, Lb, Qb, Yb, Vb, Hb, rb, Sb), rb
-       }
-       static OrthoOffCenterLHToRef(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb) {
-         const fb = 2 / (Lb - bb),
-           mb = 2 / (Yb - Qb),
-           Ab = 2 / (Hb - Vb),
-           Fb = -(Hb + Vb) / (Hb - Vb),
-           wb = (bb + Lb) / (bb - Lb),
-           Xb = (Yb + Qb) / (Qb - Yb);
-         return Tb.FromValuesToRef(fb, 0, 0, 0, 0, mb, 0, 0, 0, 0, Ab, 0, wb, Xb, Fb, 1, Sb), rb && Sb.multiplyToRef(ab, Sb), Sb.markAsUpdated(), Sb
-       }
-       static ObliqueOffCenterLHToRef(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb, Ab) {
-         const Fb = -Sb * Math.cos(rb),
-           wb = -Sb * Math.sin(rb);
- ... (5 more removed lines; see GitHub link above)
+       _rgbaToHex(PP) {
+         const JP = PP => Math.round(Math.min(255, Math.max(0, 255 * Math.pow(PP, 1 / 2.2)))),
+           RP = JP(PP.r).toString(16).padStart(2, "0").toUpperCase(),
+           AP = JP(PP.g).toString(16).padStart(2, "0").toUpperCase(),
+           fP = JP(PP.b).toString(16).padStart(2, "0").toUpperCase();
+         if ("number" === typeof PP.a) {
+           return `#${RP}${AP}${fP}${Math.round(Math.min(255,Math.max(0,255*PP.a))).toString(16).padStart(2,"0").toUpperCase()}`
+         }
+         return `#${RP}${AP}${fP}`
```

#### 410. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2582-L2583` → after: `L15963-L15966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR15963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L15963-L15966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L15963-L15966) · [Before (L2582-L2583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2582-L2583)

```diff
-       static OrthoOffCenterRHToRef(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb) {
-         return Tb.OrthoOffCenterLHToRef(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb), Sb._m[10] *= -1, Sb
+     }
+     class UG {
+       constructor() {
+         this._model = new YG, this._objects = new Map
```

#### 411. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2585-L2588` → after: `L15968-L15969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR15968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L15968-L15969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L15968-L15969) · [Before (L2585-L2588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2585-L2588)

```diff
-       static ObliqueOffCenterRHToRef(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb, Ab) {
-         const Fb = Sb * Math.cos(rb),
-           wb = Sb * Math.sin(rb);
-         return Tb.TranslationToRef(0, 0, fb, kb.Matrix[1]), Tb.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, Fb, wb, 1, 0, 0, 0, 0, 1, kb.Matrix[0]), kb.Matrix[1].multiplyToRef(kb.Matrix[0], kb.Matrix[0]), Tb.TranslationToRef(0, 0, -fb, kb.Matrix[1]), kb.Matrix[0].multiplyToRef(kb.Matr … [truncated]
+       withMetaData(PP, JP, RP, AP) {
+         return this._model.metadata || (this._model.metadata = new Array), this._model.metadata.push(new iG(PP, JP, RP, AP)), this
```

#### 412. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2590-L2604` → after: `L15971-L15972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR15971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L15971-L15972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L15971-L15972) · [Before (L2590-L2604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2590-L2604)

```diff
-       static PerspectiveLH(bb, Lb, Qb, Yb, Vb) {
-         let Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-         const Sb = new Tb,
-           rb = 2 * Qb / bb,
-           fb = 2 * Qb / Lb,
-           mb = (Yb + Qb) / (Yb - Qb),
-           Ab = -2 * Yb * Qb / (Yb - Qb),
-           Fb = Math.tan(Hb);
-         return Tb.FromValuesToRef(rb, 0, 0, 0, 0, fb, 0, Fb, 0, 0, mb, 1, 0, 0, Ab, 0, Sb), Vb && Sb.multiplyToRef(ab, Sb), Sb._updateIdentityStatus(!1), Sb
-       }
-       static PerspectiveFovLH(bb, Lb, Qb, Yb, Vb) {
-         let Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
-           Sb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-         const rb = new Tb;
-         return Tb.PerspectiveFovLHToRef(bb, Lb, Qb, Yb, rb, !0, Vb, Hb, Sb), rb
+       withMaterial(PP) {
+         return PP instanceof MG && (PP = PP.build()), PP && (this._model.resources = this._model.resources ?? new mG, this._model.resources.basematerials = this._model.resources.basematerials ?? [], this._model.resources.basematerials.push(PP)), this
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2606-L2635` → after: `L15974-L15975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR15974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L15974-L15975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L15974-L15975) · [Before (L2606-L2635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2606-L2635)

```diff
-       static PerspectiveFovLHToRef(bb, Lb, Qb, Yb, Vb) {
-         let Hb = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-           Sb = arguments.length > 6 ? arguments[6] : void 0,
-           rb = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
-           fb = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
-         const mb = Qb,
-           Ab = Yb,
-           Fb = 1 / Math.tan(.5 * bb),
-           wb = Hb ? Fb / Lb : Fb,
-           Xb = Hb ? Fb : Fb * Lb,
-           Gb = fb && 0 === mb ? -1 : 0 !== Ab ? (Ab + mb) / (Ab - mb) : 1,
-           kb = fb && 0 === mb ? 2 * Ab : 0 !== Ab ? -2 * Ab * mb / (Ab - mb) : -2 * mb,
-           ib = Math.tan(rb);
-         return Tb.FromValuesToRef(wb, 0, 0, 0, 0, Xb, 0, ib, 0, 0, Gb, 1, 0, 0, kb, 0, Vb), Sb && Vb.multiplyToRef(ab, Vb), Vb._updateIdentityStatus(!1), Vb
-       }
-       static PerspectiveFovReverseLHToRef(bb, Lb, Qb, Yb, Vb) {
- ... (14 more removed lines; see GitHub link above)
+       withMesh(PP) {
+         return PP instanceof CG && (PP = PP.build()), this._model.resources = this._model.resources ?? new mG, this._model.resources.object.push(PP), this
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2637-L2669` → after: `L15977-L15978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR15977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L15977-L15978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L15977-L15978) · [Before (L2637-L2669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2637-L2669)

```diff
-       static PerspectiveFovRHToRef(bb, Lb, Qb, Yb, Vb) {
-         let Hb = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-           Sb = arguments.length > 6 ? arguments[6] : void 0,
-           rb = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
-           fb = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
-         const mb = Qb,
-           Ab = Yb,
-           Fb = 1 / Math.tan(.5 * bb),
-           wb = Hb ? Fb / Lb : Fb,
-           Xb = Hb ? Fb : Fb * Lb,
-           Gb = fb && 0 === mb ? 1 : 0 !== Ab ? -(Ab + mb) / (Ab - mb) : -1,
-           kb = fb && 0 === mb ? 2 * Ab : 0 !== Ab ? -2 * Ab * mb / (Ab - mb) : -2 * mb,
-           ib = Math.tan(rb);
-         return Tb.FromValuesToRef(wb, 0, 0, 0, 0, Xb, 0, ib, 0, 0, Gb, -1, 0, 0, kb, 0, Vb), Sb && Vb.multiplyToRef(ab, Vb), Vb._updateIdentityStatus(!1), Vb
-       }
-       static PerspectiveFovReverseRHToRef(bb, Lb, Qb, Yb, Vb) {
- ... (17 more removed lines; see GitHub link above)
+       withComponents(PP) {
+         return PP instanceof QG && (PP = PP.build()), this._model.resources = this._model.resources ?? new mG, this._model.resources.object.push(PP), this
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2671-L2674` → after: `L15980-L15981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR15980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L15980-L15981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L15980-L15981) · [Before (L2671-L2674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2671-L2674)

```diff
-       static GetAsMatrix2x2(bb) {
-         const Lb = bb.m,
-           Qb = [Lb[0], Lb[1], Lb[4], Lb[5]];
-         return Hb.d.MatrixUse64Bits ? Qb : new Float32Array(Qb)
+       withBuild(PP, JP, RP) {
+         return this._model.build = this._model.build ?? new dG, this._model.build.item?.push(new KG(PP, JP, RP)), this
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2676-L2679` → after: `L15983-L15984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR15983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L15983-L15984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L15983-L15984) · [Before (L2676-L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2676-L2679)

```diff
-       static GetAsMatrix3x3(bb) {
-         const Lb = bb.m,
-           Qb = [Lb[0], Lb[1], Lb[2], Lb[4], Lb[5], Lb[6], Lb[8], Lb[9], Lb[10]];
-         return Hb.d.MatrixUse64Bits ? Qb : new Float32Array(Qb)
+       withUnit(PP) {
+         return this._model.unit = PP, this
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2681-L2683` → after: `L15986-L15987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR15986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L15986-L15987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L15986-L15987) · [Before (L2681-L2683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2681-L2683)

```diff
-       static Transpose(bb) {
-         const Lb = new Tb;
-         return Tb.TransposeToRef(bb, Lb), Lb
+       reset() {
+         return this._model = new YG, this._objects = new Map, this
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2685-L2778` → after: `L15989-L16015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR15989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L15989-L16015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L15989-L16015) · [Before (L2685-L2778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2685-L2778)

```diff
-       static TransposeToRef(bb, Lb) {
-         const Qb = bb.m,
-           Yb = Qb[0],
-           Vb = Qb[4],
-           Hb = Qb[8],
-           Sb = Qb[12],
-           rb = Qb[1],
-           fb = Qb[5],
-           mb = Qb[9],
-           Ab = Qb[13],
-           Fb = Qb[2],
-           wb = Qb[6],
-           Xb = Qb[10],
-           Gb = Qb[14],
-           Tb = Qb[3],
-           kb = Qb[7],
- ... (78 more removed lines; see GitHub link above)
+       build() {
+         if (!this._model.resources?.object?.length) throw new Error("Invalid state: resources MUST be defined ");
+         if (!this._model.build?.item?.length) throw new Error("Invalid state: Build MUST be defined ");
+         return this._model
+       }
+     }
+     UG.KnownMetaSet = new Set(YG.KnownMeta.map((PP => PP.toLowerCase())));
+     class tG {
+       withContentType(PP) {
+         this._cts || (this._cts = new HG);
+         const JP = this._cts.items;
+         return JP.some((JP => JP.ext === PP.ext && JP.ct === PP.ct)) || JP.push(PP), this
+       }
+       withRelationship(PP) {
+         this._rs || (this._rs = new nG);
+         const JP = this._rs.items;
+ ... (11 more added lines; see GitHub link above)
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2780` → after: `L16017-L16018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR16017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L16017-L16018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L16017-L16018) · [Before (L2780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2780)

```diff
-       }), (0, mb.e)("BABYLON.Vector2", Fb), (0, mb.e)("BABYLON.Vector3", wb), (0, mb.e)("BABYLON.Vector4", Xb), (0, mb.e)("BABYLON.Matrix", Tb))
+         return new TG(this._cts, this._rs, this._m)
+       }
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2790-L2799` → after: `L16022-L16058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR16022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L16022-L16058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L16022-L16058) · [Before (L2790-L2799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2790-L2799)

```diff
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           Qb = arguments.length > 2 ? arguments[2] : void 0,
-           Yb = arguments.length > 3 ? arguments[3] : void 0;
-         this.initialize(bb, Lb, Qb, Yb)
-       }
-       initialize(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           Qb = arguments.length > 2 ? arguments[2] : void 0,
-           Yb = arguments.length > 3 ? arguments[3] : void 0;
-         return this.mask = bb, this.skipNextObservers = Lb, this.target = Qb, this.currentTarget = Yb, this
+         this._o = PP
+       }
+       get options() {
+         return this._o
+       }
+       async serializeAsync(PP) {
+         const JP = await this.ensureZipLibReadyAsync();
+         if (!JP) return;
+         const RP = JP.Zip,
+           AP = JP.ZipDeflate;
+         if (!RP || !AP) throw new Error("fflate Zip / ZipDeflate not available");
+         const fP = function(PP, JP, RP) {
+           const fP = new AP(JP, {
+             level: 6
+           });
+           PP.add(fP);
+ ... (21 more added lines; see GitHub link above)
```

#### 421. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2803-L2809` → after: `L16062-L16072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR16062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L16062-L16072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L16062-L16072) · [Before (L2803-L2809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2803-L2809)

```diff
-       constructor(bb, Lb) {
-         let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         this.callback = bb, this.mask = Lb, this.scope = Qb, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
-       }
-       remove() {
-         let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         this._remove && this._remove(bb)
+       static async SerializeToMemoryAsync(PP) {
+         const JP = new Array;
+         let RP = 0;
+         for (var AP = arguments.length, fP = new Array(AP > 1 ? AP - 1 : 0), sP = 1; sP < AP; sP++) fP[sP - 1] = arguments[sP];
+         if (await PP.serializeAsync((function(PP, AP, fP) {
+             JP.push(AP), RP += AP.length
+           }), ...fP), !RP) return;
+         const SP = new Uint8Array(RP);
+         let GP = 0;
+         for (const lP of JP) SP.set(lP, GP), GP += lP.length;
+         return SP
```

#### 422. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2813-L2842` → after: `L16078-L16082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR16078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L16078-L16082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L16078-L16082) · [Before (L2813-L2842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2813-L2842)

```diff
-       static FromPromise(bb, Lb) {
-         const Qb = new Sb;
-         return bb.then((bb => {
-           Qb.notifyObservers(bb)
-         })).catch((bb => {
-           if (!Lb) throw bb;
-           Lb.notifyObservers(bb)
-         })), Qb
-       }
-       get observers() {
-         return this._observers
-       }
-       constructor(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         this.notifyIfTriggered = Lb, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new Vb(0), bb && (this._onObserverAdded = bb)
-       }
- ... (14 more removed lines; see GitHub link above)
+       constructor() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MIN_SAFE_INTEGER,
+           RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+         this._from = PP, this._to = JP, this._step = RP, this._i = PP
```

#### 423. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2844-L2845` → after: `L16084-L16087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR16084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L16084-L16087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L16084-L16087) · [Before (L2844-L2845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2844-L2845)

```diff
-       addOnce(bb) {
-         return this.add(bb, void 0, void 0, void 0, !0)
+       next() {
+         if (this._i < this._to) throw new Error("ST_ResourceID out of bound");
+         const PP = this._i;
+         return this._i += this._step, PP
```

#### 424. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2847-L2850` → after: `L16089-L16090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR16089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L16089-L16090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L16089-L16090) · [Before (L2847-L2850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2847-L2850)

```diff
-       remove(bb) {
-         if (!bb) return !1;
-         bb._remove = null;
-         return -1 !== this._observers.indexOf(bb) && (this._deferUnregister(bb), !0)
+       reset() {
+         return this._i = this._from, this
```

#### 425. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2852-L2855` → after: `L16092-L16128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR16092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L16092-L16128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L16092-L16128) · [Before (L2852-L2855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2852-L2855)

```diff
-       removeCallback(bb, Lb) {
-         for (let Qb = 0; Qb < this._observers.length; Qb++) {
-           const Yb = this._observers[Qb];
-           if (!Yb._willBeUnregistered && (Yb.callback === bb && (!Lb || Lb === Yb.scope))) return this._deferUnregister(Yb), !0
+     }
+     class Pl extends bG {
+       constructor() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         super({
+           ...Pl.DefaultOptions,
+           ...PP
+         })
+       }
+       toModel(PP) {
+         for (var JP = arguments.length, RP = new Array(JP > 1 ? JP - 1 : 0), AP = 1; AP < JP; AP++) RP[AP - 1] = arguments[AP];
+         RP = RP.filter((PP => PP instanceof wA.d || PP instanceof vP.d));
+         const fP = new uG,
+           sP = PP,
+           SP = new Map,
+           GP = this.options.exportInstances ? [] : null;
+ ... (21 more added lines; see GitHub link above)
```

#### 426. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2857-L2900` → after: `L16130-L16177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR16130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L16130-L16177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L16130-L16177) · [Before (L2857-L2900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2857-L2900)

```diff
-         return !1
-       }
-       _deferUnregister(bb) {
-         bb._willBeUnregistered || (this._numObserversMarkedAsDeleted++, bb.unregisterOnNextCall = !1, bb._willBeUnregistered = !0, setTimeout((() => {
-           this._remove(bb)
-         }), 0))
-       }
-       _remove(bb) {
-         let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (!bb) return !1;
-         const Qb = this._observers.indexOf(bb);
-         return -1 !== Qb && (Lb && this._numObserversMarkedAsDeleted--, this._observers.splice(Qb, 1), !0)
-       }
-       makeObserverTopPriority(bb) {
-         this._remove(bb, !1), this._observers.unshift(bb)
-       }
- ... (28 more removed lines; see GitHub link above)
+         if (GP && GP.length) {
+           const PP = this._groupBy(GP, (PP => PP.uIP));
+           for (const [JP, RP] of Array.from(PP.entries()))
+             if (RP && RP.length)
+               for (let PP = 0; PP < RP.length; PP++) {
+                 const AP = RP[PP].getWorldMatrix(),
+                   fP = JP.wW;
+                 for (let PP = 0; PP < fP.length; PP++) {
+                   const JP = fP[PP],
+                     RP = SP.get(JP);
+                   RP && sP.withBuild(RP.id, this._handleBabylonTo3mfMatrixTransformToRef(AP, hG.Zero()))
+                 }
+               }
+         }
+         return sP.build()
+       }
+ ... (32 more added lines; see GitHub link above)
```

#### 427. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2907-L2909` → after: `L16180-L16187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR16180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L16180-L16187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L16180-L16187) · [Before (L2907-L2909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2907-L2909)

```diff
-       clone() {
-         const bb = new Sb;
-         return bb._observers = this._observers.slice(0), bb
+       _groupBy(PP, JP) {
+         const RP = new Map;
+         for (const AP of PP) {
+           const PP = JP(AP),
+             fP = RP.get(PP);
+           fP ? fP.push(AP) : RP.set(PP, [AP])
+         }
+         return RP
```

#### 428. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2911-L2915` → after: `L16189-L16191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR16189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L16189-L16191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L16189-L16191) · [Before (L2911-L2915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2911-L2915)

```diff
-       hasSpecificMask() {
-         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
-         for (const Lb of this._observers)
-           if (Lb.mask & bb || Lb.mask === bb) return !0;
-         return !1
+       _handleBabylonTo3mfMatrixTransformToRef(PP, JP) {
+         const RP = PP.multiplyToRef(Pl._R_BJS_TO_3MF, kP.d.Zero()).m;
+         return JP.values = [RP[0], RP[1], RP[2], RP[4], RP[5], RP[6], RP[8], RP[9], RP[10], RP[12], RP[13], RP[14]], JP
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/298.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/298.js` (154 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L4)

```diff
-   40749: (bb, Lb, Qb) => {
+   40988: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L6` → after: `L6-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L6-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L6-L39) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L6)

```diff
-       c: () => Fb,
+       b: () => fP
+     });
+     var AP = RP(40997);
+     class fP {
+       static get LastCreatedEngine() {
+         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
+       }
+       static get LastCreatedScene() {
+         return this._LastCreatedScene
+       }
+     }
+     fP.Instances = [], fP.OnEnginesDisposedObservable = new AP.b, fP._LastCreatedScene = null, fP.UseFallbackTexture = !0, fP.FallbackTexture = ""
+   },
+   40984: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => AP
+ ... (18 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L9` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L43-L44) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L9)

```diff
-       l: () => Xb
+       i: () => sP,
+       m: () => SP
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L11-L14` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L46) · [Before (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L11-L14)

```diff
-     var Yb = Qb(40638),
-       Vb = Qb(40630),
-       Hb = Qb(40659),
-       Sb = Qb(40674);
+     class AP {}
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L17` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L49) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L17)

```diff
-       return Math.pow(bb, Vb.i)
+       PP.updateFlag = AP._UpdateFlagSeed++
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L20-L21` → after: `L52-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L52-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L52-L88) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L20-L21)

```diff
-     function fb(bb) {
-       return bb <= .04045 ? .0773993808 * bb : Math.pow(.947867299 * (bb + .055), 2.4)
+     function sP(PP, JP, RP) {
+       let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       const fP = PP.sGP(),
+         sP = JP.sGP(),
+         SP = fP[0],
+         GP = fP[1],
+         lP = fP[2],
+         wP = fP[3],
+         IP = fP[4],
+         gP = fP[5],
+         jP = fP[6],
+         vP = fP[7],
+         yP = fP[8],
+         zP = fP[9],
+         pP = fP[10],
+         xP = fP[11],
+ ... (21 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L24-L25` → after: `L91-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L91-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L91-L93) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L24-L25)

```diff
-     function mb(bb) {
-       return Math.pow(bb, Vb.f)
+     function SP(PP, JP, RP) {
+       let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       sP(PP, JP, RP.sGP(), AP), fP(RP)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L28-L29` → after: `L96-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L96-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L96-L162) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L28-L29)

```diff
-     function Ab(bb) {
-       return bb <= .0031308 ? 12.92 * bb : 1.055 * Math.pow(bb, .41666) - .055
+     function GP(PP, JP) {
+       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const AP = PP.sGP();
+       JP[RP] = AP[0], JP[RP + 1] = AP[1], JP[RP + 2] = AP[2], JP[RP + 3] = AP[3], JP[RP + 4] = AP[4], JP[RP + 5] = AP[5], JP[RP + 6] = AP[6], JP[RP + 7] = AP[7], JP[RP + 8] = AP[8], JP[RP + 9] = AP[9], JP[RP + 10] = AP[10], JP[RP + 11] = AP[11], JP[RP + 12] = AP[12], JP[RP + 13]  … [truncated]
+     }
+ 
+     function lP(PP, JP) {
+       const RP = wP(PP, JP.sGP());
+       return RP && fP(JP), RP
+     }
+ 
+     function wP(PP, JP) {
+       const RP = PP.sGP(),
+         AP = RP[0],
+         fP = RP[1],
+         sP = RP[2],
+ ... (51 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L34-L36` → after: `L187-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L187-L188) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L34-L36)

```diff
-           Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         this.r = bb, this.g = Lb, this.b = Qb
+           JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         this.x = PP, this.y = JP
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L39` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L191) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L39)

```diff
-         return "{R: " + this.r + " G:" + this.g + " B:" + this.b + "}"
+         return `{X: ${this.x} Y: ${this.y}}`
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L42` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L194) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L42)

```diff
-         return "Color3"
+         return "Vector2"
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L45-L46` → after: `L197-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L197-L198) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L45-L46)

```diff
-         let bb = 255 * this.r | 0;
-         return bb = 397 * bb ^ 255 * this.g, bb = 397 * bb ^ 255 * this.b, bb
+         let PP = IP(this.x);
+         return PP = 397 * PP ^ IP(this.y), PP
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L50` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L202) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L50)

```diff
-         return bb[Lb] = this.r, bb[Lb + 1] = this.g, bb[Lb + 2] = this.b, this
+         return PP[JP] = this.x, PP[JP + 1] = this.y, this
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L56-L58` → after: `L208-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L208-L209) · [Before (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L56-L58)

```diff
-       toColor4() {
-         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
-         return new wb(this.r, this.g, this.b, bb)
+       sGP() {
+         return [this.x, this.y]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L60-L61` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L211-L212) · [Before (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L60-L61)

```diff
-       hrb() {
-         return [this.r, this.g, this.b]
+       Wk(PP) {
+         return this.x = PP.x, this.y = PP.y, this
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L63-L64` → after: `L214-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L214-L215) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L63-L64)

```diff
-       toLuminance() {
-         return .3 * this.r + .59 * this.g + .11 * this.b
+       nAP(PP, JP) {
+         return this.x = PP, this.y = JP, this
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L66-L67` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L217-L218) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L66-L67)

```diff
-       multiply(bb) {
-         return new Fb(this.r * bb.r, this.g * bb.g, this.b * bb.b)
+       set(PP, JP) {
+         return this.nAP(PP, JP)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L69-L70` → after: `L220-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L220-L221) · [Before (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L69-L70)

```diff
-       multiplyToRef(bb, Lb) {
-         return Lb.r = this.r * bb.r, Lb.g = this.g * bb.g, Lb.b = this.b * bb.b, Lb
+       BRP(PP) {
+         return this.nAP(PP, PP)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L72-L73` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L223-L224) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L72-L73)

```diff
-       multiplyInPlace(bb) {
-         return this.r *= bb.r, this.g *= bb.g, this.b *= bb.b, this
+       add(PP) {
+         return new gP(this.x + PP.x, this.y + PP.y)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L75-L76` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L226-L227) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L75-L76)

```diff
-       multiplyByFloats(bb, Lb, Qb) {
-         return new Fb(this.r * bb, this.g * Lb, this.b * Qb)
+       addToRef(PP, JP) {
+         return JP.x = this.x + PP.x, JP.y = this.y + PP.y, JP
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L78-L79` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L229-L230) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L78-L79)

```diff
-       divide(bb) {
-         throw new ReferenceError("Can not divide a color")
+       addInPlace(PP) {
+         return this.x += PP.x, this.y += PP.y, this
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L81-L82` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L232-L233) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L81-L82)

```diff
-       divideToRef(bb, Lb) {
-         throw new ReferenceError("Can not divide a color")
+       addInPlaceFromFloats(PP, JP) {
+         return this.x += PP, this.y += JP, this
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L84-L85` → after: `L235-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L235-L236) · [Before (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L84-L85)

```diff
-       divideInPlace(bb) {
-         throw new ReferenceError("Can not divide a color")
+       addVector3(PP) {
+         return new gP(this.x + PP.x, this.y + PP.y)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L87-L88` → after: `L238-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L238-L239) · [Before (L87-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L87-L88)

```diff
-       minimizeInPlace(bb) {
-         return this.minimizeInPlaceFromFloats(bb.r, bb.g, bb.b)
+       subtract(PP) {
+         return new gP(this.x - PP.x, this.y - PP.y)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L90-L91` → after: `L241-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L241-L242) · [Before (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L90-L91)

```diff
-       maximizeInPlace(bb) {
-         return this.maximizeInPlaceFromFloats(bb.r, bb.g, bb.b)
+       subtractToRef(PP, JP) {
+         return JP.x = this.x - PP.x, JP.y = this.y - PP.y, JP
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L93-L94` → after: `L244-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L244-L245) · [Before (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L93-L94)

```diff
-       minimizeInPlaceFromFloats(bb, Lb, Qb) {
-         return this.r = Math.min(bb, this.r), this.g = Math.min(Lb, this.g), this.b = Math.min(Qb, this.b), this
+       DIP(PP) {
+         return this.x -= PP.x, this.y -= PP.y, this
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L96-L97` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L247-L248) · [Before (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L96-L97)

```diff
-       maximizeInPlaceFromFloats(bb, Lb, Qb) {
-         return this.r = Math.max(bb, this.r), this.g = Math.max(Lb, this.g), this.b = Math.max(Qb, this.b), this
+       multiplyInPlace(PP) {
+         return this.x *= PP.x, this.y *= PP.y, this
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L99-L100` → after: `L250-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L250-L251) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L99-L100)

```diff
-       floorToRef(bb) {
-         throw new ReferenceError("Can not floor a color")
+       multiply(PP) {
+         return new gP(this.x * PP.x, this.y * PP.y)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L102-L103` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L253-L254) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L102-L103)

```diff
-       floor() {
-         throw new ReferenceError("Can not floor a color")
+       multiplyToRef(PP, JP) {
+         return JP.x = this.x * PP.x, JP.y = this.y * PP.y, JP
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L105-L106` → after: `L256-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L256-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L256-L257) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L105-L106)

```diff
-       fractToRef(bb) {
-         throw new ReferenceError("Can not fract a color")
+       multiplyByFloats(PP, JP) {
+         return new gP(this.x * PP, this.y * JP)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L108-L109` → after: `L259-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L259-L260) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L108-L109)

```diff
-       fract() {
-         throw new ReferenceError("Can not fract a color")
+       divide(PP) {
+         return new gP(this.x / PP.x, this.y / PP.y)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L111-L112` → after: `L262-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L262-L263) · [Before (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L111-L112)

```diff
-       equals(bb) {
-         return bb && this.r === bb.r && this.g === bb.g && this.b === bb.b
+       divideToRef(PP, JP) {
+         return JP.x = this.x / PP.x, JP.y = this.y / PP.y, JP
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L114-L115` → after: `L265-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L265-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L265-L266) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L114-L115)

```diff
-       equalsFloats(bb, Lb, Qb) {
-         return this.wFb(bb, Lb, Qb)
+       divideInPlace(PP) {
+         return this.x = this.x / PP.x, this.y = this.y / PP.y, this
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L117-L118` → after: `L268-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L268-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L268-L269) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L117-L118)

```diff
-       wFb(bb, Lb, Qb) {
-         return this.r === bb && this.g === Lb && this.b === Qb
+       minimizeInPlace(PP) {
+         return this.minimizeInPlaceFromFloats(PP.x, PP.y)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L120-L122` → after: `L271-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L271-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L271-L284) · [Before (L120-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L120-L122)

```diff
-       equalsWithEpsilon(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vb.b;
-         return (0, Hb.WithinEpsilon)(this.r, bb.r, Lb) && (0, Hb.WithinEpsilon)(this.g, bb.g, Lb) && (0, Hb.WithinEpsilon)(this.b, bb.b, Lb)
+       maximizeInPlace(PP) {
+         return this.maximizeInPlaceFromFloats(PP.x, PP.y)
+       }
+       minimizeInPlaceFromFloats(PP, JP) {
+         return this.x = Math.min(PP, this.x), this.y = Math.min(JP, this.y), this
+       }
+       maximizeInPlaceFromFloats(PP, JP) {
+         return this.x = Math.max(PP, this.x), this.y = Math.max(JP, this.y), this
+       }
+       subtractFromFloats(PP, JP) {
+         return new gP(this.x - PP, this.y - JP)
+       }
+       subtractFromFloatsToRef(PP, JP, RP) {
+         return RP.x = this.x - PP, RP.y = this.y - JP, RP
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L125` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L287) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L125)

```diff
-         throw new ReferenceError("Can not negate a color")
+         return new gP(-this.x, -this.y)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L128` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L290) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L128)

```diff
-         throw new ReferenceError("Can not negate a color")
+         return this.x *= -1, this.y *= -1, this
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L131-L134` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L293) · [Before (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L131-L134)

```diff
-         throw new ReferenceError("Can not negate a color")
-       }
-       scale(bb) {
-         return new Fb(this.r * bb, this.g * bb, this.b * bb)
+         return PP.x = -this.x, PP.y = -this.y, PP
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L137` → after: `L296-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L296-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L296-L299) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L137)

```diff
-         return this.r *= bb, this.g *= bb, this.b *= bb, this
+         return this.x *= PP, this.y *= PP, this
+       }
+       scale(PP) {
+         return new gP(this.x * PP, this.y * PP)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L140` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L302) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L140)

```diff
-         return Lb.r = this.r * bb, Lb.g = this.g * bb, Lb.b = this.b * bb, Lb
+         return JP.x = this.x * PP, JP.y = this.y * PP, JP
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L143-L149` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L305) · [Before (L143-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L143-L149)

```diff
-         return Lb.r += this.r * bb, Lb.g += this.g * bb, Lb.b += this.b * bb, Lb
-       }
-       clampToRef() {
-         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           Qb = arguments.length > 2 ? arguments[2] : void 0;
-         return Qb.r = (0, Hb.Clamp)(this.r, bb, Lb), Qb.g = (0, Hb.Clamp)(this.g, bb, Lb), Qb.b = (0, Hb.Clamp)(this.b, bb, Lb), Qb
+         return JP.x += this.x * PP, JP.y += this.y * PP, JP
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L151-L152` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L307-L308) · [Before (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L151-L152)

```diff
-       add(bb) {
-         return new Fb(this.r + bb.r, this.g + bb.g, this.b + bb.b)
+       equals(PP) {
+         return PP && this.x === PP.x && this.y === PP.y
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L154-L155` → after: `L310-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L310-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L310-L312) · [Before (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L154-L155)

```diff
-       addInPlace(bb) {
-         return this.r += bb.r, this.g += bb.g, this.b += bb.b, this
+       equalsWithEpsilon(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AP.e;
+         return PP && (0, GP.WithinEpsilon)(this.x, PP.x, JP) && (0, GP.WithinEpsilon)(this.y, PP.y, JP)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L157-L158` → after: `L314-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L314-L315) · [Before (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L157-L158)

```diff
-       addInPlaceFromFloats(bb, Lb, Qb) {
-         return this.r += bb, this.g += Lb, this.b += Qb, this
+       GgP(PP, JP) {
+         return this.x === PP && this.y === JP
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L160-L161` → after: `L317-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L317-L318) · [Before (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L160-L161)

```diff
-       addToRef(bb, Lb) {
-         return Lb.r = this.r + bb.r, Lb.g = this.g + bb.g, Lb.b = this.b + bb.b, Lb
+       floor() {
+         return new gP(Math.floor(this.x), Math.floor(this.y))
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L163-L164` → after: `L320-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L320-L321) · [Before (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L163-L164)

```diff
-       subtract(bb) {
-         return new Fb(this.r - bb.r, this.g - bb.g, this.b - bb.b)
+       floorToRef(PP) {
+         return PP.x = Math.floor(this.x), PP.y = Math.floor(this.y), PP
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L166-L167` → after: `L323-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L323-L324) · [Before (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L166-L167)

```diff
-       subtractToRef(bb, Lb) {
-         return Lb.r = this.r - bb.r, Lb.g = this.g - bb.g, Lb.b = this.b - bb.b, Lb
+       fract() {
+         return new gP(this.x - Math.floor(this.x), this.y - Math.floor(this.y))
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L169-L170` → after: `L326-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L326-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L326-L327) · [Before (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L169-L170)

```diff
-       EAb(bb) {
-         return this.r -= bb.r, this.g -= bb.g, this.b -= bb.b, this
+       fractToRef(PP) {
+         return PP.x = this.x - Math.floor(this.x), PP.y = this.y - Math.floor(this.y), PP
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L172-L173` → after: `L329-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L329-L330) · [Before (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L172-L173)

```diff
-       subtractFromFloats(bb, Lb, Qb) {
-         return new Fb(this.r - bb, this.g - Lb, this.b - Qb)
+       rotate(PP) {
+         return this.rotateToRef(PP, new gP)
```
