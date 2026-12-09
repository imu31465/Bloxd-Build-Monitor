# Changed — Bundle Modifications Report (Part 066 / 127)

- **Updated at**: `2026-12-10T00:58 JST`
- **Part**: `66 / 127` (**342** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 065](part-065.md) · [Part 067 →](part-067.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/327.js` (pj3onf.6e808522 → 8wx45.6e265ffb · continued)

- **File**: `bundles/bloxd.io/chunks/js/327.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042)

#### 5. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L17-L19` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/327.js#L12-L13) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/327.js#L17-L19)

```diff
-       add(ee) {
-         const Qe = ee.getSimpleName();
-         this.attached[Qe] ? le.d.Warn("camera input of type " + Qe + " already exists on camera") : (this.attached[Qe] = ee, ee.camera = this.camera, ee.checkInputs && (this.checkInputs = this._addCheckInputs(ee.checkInputs.bind(ee))), this.attachedToElement && ee.attachControl(t … [truncated]
+       static GetShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Lt.ShadersStore : Lt.ShadersStoreWGSL
```

#### 6. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L21-L92` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/327.js#L15-L16) · [Before (L21-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/327.js#L21-L92)

```diff
-       remove(ee) {
-         for (const Qe in this.attached) {
-           const je = this.attached[Qe];
-           if (je === ee) return je.detachControl(), je.camera = null, delete this.attached[Qe], void this.rebuildInputCheck()
-         }
-       }
-       removeByType(ee) {
-         for (const Qe in this.attached) {
-           const je = this.attached[Qe];
-           je.getClassName() === ee && (je.detachControl(), je.camera = null, delete this.attached[Qe], this.rebuildInputCheck())
-         }
-       }
-       _addCheckInputs(ee) {
-         const Qe = this.checkInputs;
-         return () => {
-           Qe(), ee()
- ... (56 more removed lines; see GitHub link above)
+       static GetIncludesShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Lt.IncludesShadersStore : Lt.IncludesShadersStoreWGSL
```

#### 7. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L96-L98` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/327.js#L21-L23) · [Before (L96-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/327.js#L96-L98)

```diff
-   45550: (ee, Qe, je) => {
-     je.d(Qe, {
-       c: () => pe
+   68414: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       postprocessVertexShader: () => bt
```

#### 8. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L100-L441` → after: `L25-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L25-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/327.js#L25-L31) · [Before (L100-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/327.js#L100-L441)

```diff
-     var le = je(44416),
-       Me = je(44419),
-       ae = je(44319),
-       Re = je(40916),
-       ne = je(44410),
-       Ye = je(44912),
-       re = je(40959),
-       oe = je(40942),
-       Ke = je(44441),
-       ie = je(44266),
-       Ae = je(42668),
-       we = je(44462),
-       fe = je(41789),
-       Ne = je(44499);
-     var Pe = je(44325);
-     let me = !1;
- ... (326 more removed lines; see GitHub link above)
+     var Lt = ht(44701);
+     const Rt = "postprocessVertexShader",
+       At = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
+     Lt.d.ShadersStore[Rt] || (Lt.d.ShadersStore[Rt] = At);
+     const bt = {
+       name: Rt,
+       shader: At
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/328.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/328.js` (48 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81)

#### 1. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L4)

```diff
-   44628: (ee, Qe, je) => {
+   44897: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L6` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L6-L12) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L6)

```diff
-       d: () => ge
+       e: () => Tt,
+       g: () => mt,
+       i: () => Gt,
+       k: () => Ot,
+       m: () => et,
+       p: () => Ut,
+       t: () => kt
```

#### 3. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L8-L41` → after: `L14-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L14-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L14-L21) · [Before (L8-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L8-L41)

```diff
-     var le = je(44416),
-       Me = je(44419),
-       ae = je(40916),
-       Re = je(44632),
-       ne = je(44665),
-       Ye = je(44603),
-       re = je(44522);
-     let oe = (() => {
-       var ee;
-       let Qe, je, Re, ne, oe, Ke, ie, Ae, we, fe, Ne, Pe = [],
-         me = [],
-         pe = [],
-         ce = [],
-         ve = [],
-         Se = [],
-         he = [],
- ... (18 more removed lines; see GitHub link above)
+     var Lt = ht(42964),
+       Rt = ht(44903);
+ 
+     function At(tt, pt, ht, Lt) {
+       switch (pt) {
+         case 5120: {
+           let pt = tt.getInt8(ht);
+           return Lt && (pt = Math.max(pt / 127, -1)), pt
```

#### 4. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L43-L57` → after: `L23-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L23-L25) · [Before (L43-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L43-L57)

```diff
-         attachControl(ee) {
-           ee = re.f.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.yE(), this._engine = this._scene.Dw(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
-             this._keys.length = 0
-           })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((Qe => {
-             const je = Qe.event;
-             if (!je.metaKey)
-               if (Qe.type === Ye.e.KEYDOWN) {
-                 if (-1 !== this.keysUp.indexOf(je.keyCode) || -1 !== this.keysDown.indexOf(je.keyCode) || -1 !== this.keysLeft.indexOf(je.keyCode) || -1 !== this.keysRight.indexOf(je.keyCode) || -1 !== this.keysUpward.indexOf(je.keyCode) || -1 !== this.keysDownward.indexOf(je.key … [truncated]
-                   -1 === this._keys.indexOf(je.keyCode) && this._keys.push(je.keyCode), ee || je.preventDefault()
-                 }
-               } else if (-1 !== this.keysUp.indexOf(je.keyCode) || -1 !== this.keysDown.indexOf(je.keyCode) || -1 !== this.keysLeft.indexOf(je.keyCode) || -1 !== this.keysRight.indexOf(je.keyCode) || -1 !== this.keysUpward.indexOf(je.keyCode) || -1 !== this.keysDownward.indexOf(j … [truncated]
-               const Qe = this._keys.indexOf(je.keyCode);
-               Qe >= 0 && this._keys.splice(Qe, 1), ee || je.preventDefault()
-             }
-           })))
+         case 5121: {
+           let pt = tt.getUint8(ht);
+           return Lt && (pt /= 255), pt
```

#### 5. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L59-L60` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L27-L29) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L59-L60)

```diff
-         detachControl() {
-           this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserv … [truncated]
+         case 5122: {
+           let pt = tt.getInt16(ht, !0);
+           return Lt && (pt = Math.max(pt / 32767, -1)), pt
```

#### 6. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L62-L77` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L31-L33) · [Before (L62-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L62-L77)

```diff
-         checkInputs() {
-           if (this._onKeyboardObserver) {
-             const ee = this.camera,
-               Qe = ee.movement.input,
-               je = Qe.getEntry("keyboard", "translate"),
-               le = Qe.getEntry("keyboard", "rotate"),
-               Me = le?.sensitivity ?? 1,
-               Re = ee._localDirection.fle(0, 0, 0);
-             for (let ae = 0; ae < this._keys.length; ae++) {
-               const Qe = this._keys[ae]; - 1 !== this.keysLeft.indexOf(Qe) ? Re.x -= 1 : -1 !== this.keysUp.indexOf(Qe) ? Re.z += 1 : -1 !== this.keysRight.indexOf(Qe) ? Re.x += 1 : -1 !== this.keysDown.indexOf(Qe) ? Re.z -= 1 : -1 !== this.keysUpward.indexOf(Qe) ? Re.y += 1 : -1 … [truncated]
-             }
-             if (je && (0 !== Re.x || 0 !== Re.y || 0 !== Re.z)) {
-               const Qe = ee._computeLocalCameraSpeed() * (je.sensitivity ?? 1);
-               Re.normalize().scaleInPlace(Qe), ee.yE().useRightHandedSystem && (Re.z *= -1), ee.getViewMatrix().invertToRef(ee._cameraTransformMatrix), ae.q.TransformNormalToRef(Re, ee._cameraTransformMatrix, ee._transformedDirection), ee.cameraDirection.addInPlace(ee._transforme … [truncated]
-             }
-           }
+         case 5123: {
+           let pt = tt.getUint16(ht, !0);
+           return Lt && (pt /= 65535), pt
```

#### 7. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L79-L83` → after: `L35-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L35-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L35-L107) · [Before (L79-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L79-L83)

```diff
-         getClassName() {
-           return "FreeCameraKeyboardMoveInput"
-         }
-         _onLostFocus() {
-           this._keys.length = 0
+         case 5131:
+           return (0, Rt.c)(tt.getUint16(ht, !0));
+         case 5124:
+           return tt.getInt32(ht, !0);
+         case 5125:
+           return tt.getUint32(ht, !0);
+         case 5126:
+           return tt.getFloat32(ht, !0);
+         default:
+           throw new Error(`Invalid component type ${pt}`)
+       }
+     }
+ 
+     function bt(tt, pt, ht, Lt, At) {
+       switch (pt) {
+         case 5120:
+ ... (57 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L85-L86` → after: `L109-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L109-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L109-L116) · [Before (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L85-L86)

```diff
-         getSimpleName() {
-           return "keyboard"
+       } else {
+         const Ot = ArrayBuffer.isView(tt) ? new DataView(tt.buffer, tt.byteOffset, tt.byteLength) : new DataView(tt),
+           rt = Ut(Rt);
+         for (let tt = 0; tt < Gt; tt += Lt) {
+           for (let tt = 0, ht = pt; tt < Lt; tt++, ht += rt) mt[tt] = Tt[tt] = At(Ot, Rt, ht, et);
+           kt(Tt, tt);
+           for (let tt = 0, ht = pt; tt < Lt; tt++, ht += rt) mt[tt] !== Tt[tt] && bt(Ot, Rt, ht, et, Tt[tt]);
+           pt += ht
```

#### 9. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L88-L90` → after: `L118-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L118-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L118-L133) · [Before (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L88-L90)

```diff
-         _getLocalRotation() {
-           const ee = this.camera._calculateHandednessMultiplier();
-           return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * ee
+       }
+     }
+ 
+     function et(tt, pt, ht, Rt, At, bt, et, kt) {
+       const mt = pt * Ut(ht),
+         Tt = et * pt;
+       if (5126 !== ht || At !== mt) {
+         const Lt = new Float32Array(Tt);
+         return Gt(tt, Rt, At, pt, ht, Tt, bt, ((tt, ht) => {
+           for (let Rt = 0; Rt < pt; Rt++) Lt[ht + Rt] = tt[Rt]
+         })), Lt
+       }
+       if (!(tt instanceof Array || tt instanceof Float32Array) || 0 !== Rt || tt.length !== Tt) {
+         if (tt instanceof Array) {
+           const pt = Rt / 4;
+           return tt.slice(pt, pt + Tt)
```

#### 10. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L92-L261` → after: `L135-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L135-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L135-L137) · [Before (L92-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L92-L261)

```diff
-       }, (() => {
-         const ae = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         Qe = [(0, Me.J)()], je = [(0, Me.J)()], Re = [(0, Me.J)()], ne = [(0, Me.J)()], oe = [(0, Me.J)()], Ke = [(0, Me.J)()], ie = [(0, Me.J)()], Ae = [(0, Me.J)()], we = [(0, Me.J)()], fe = [(0, Me.J)()], Ne = [(0, Me.J)()], (0, le.h)(null, null, Qe, {
-           kind: "field",
-           name: "keysUp",
-           static: !1,
-           private: !1,
-           access: {
-             has: ee => "keysUp" in ee,
-             get: ee => ee.keysUp,
-             set: (ee, Qe) => {
-               ee.keysUp = Qe
-             }
-           },
-           metadata: ae
-         }, Pe, me), (0, le.h)(null, null, je, {
- ... (154 more removed lines; see GitHub link above)
+         if (ArrayBuffer.isView(tt)) {
+           const pt = tt.byteOffset + Rt;
+           return 0 !== (3 & pt) && (Lt.c.Warn("Float array must be aligned to 4-bytes border"), kt = !0), kt ? new Float32Array(tt.buffer.slice(pt, pt + Tt * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(tt.buffer, pt, Tt)
```

#### 11. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L263-L265` → after: `L139-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L139-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L139-L178) · [Before (L263-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L263-L265)

```diff
-         constructor() {
-           let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-           this.touchEnabled = ee, this.buttons = (0, le.k)(this, ae, [0, 1, 2]), this.angularSensibility = ((0, le.k)(this, Re), (0, le.k)(this, ne, 2e3)), this._pointerInput = (0, le.k)(this, Ye), this._previousPosition = null, this.onPointerMovedObservable = new Ke.e, this._all … [truncated]
+         return new Float32Array(tt, Rt, Tt)
+       }
+       return kt ? tt.slice() : tt
+     }
+ 
+     function kt(tt, pt, ht, Rt, At, bt, et) {
+       const kt = Ut(ht),
+         mt = function(tt) {
+           switch (tt) {
+             case 5120:
+               return Int8Array;
+             case 5121:
+               return Uint8Array;
+             case 5122:
+               return Int16Array;
+             case 5123:
+ ... (24 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L267-L304` → after: `L180-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L180-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L180-L267) · [Before (L267-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L267-L304)

```diff
-         attachControl(ee) {
-           ee = re.f.BackCompatCameraNoPreventDefault(arguments);
-           const Qe = this.camera.Dw(),
-             je = Qe.getInputElement();
-           this._pointerInput || (this._pointerInput = le => {
-             const Me = le.event,
-               ae = "touch" === Me.pointerType;
-             if (!this.touchEnabled && ae) return;
-             if (le.type !== ie.c.POINTERMOVE && -1 === this.buttons.indexOf(Me.button)) return;
-             const Re = Me.target;
-             if (le.type === ie.c.POINTERDOWN) {
-               if (ae && -1 !== this._activePointerId || !ae && -1 !== this._currentActiveButton) return;
-               this._activePointerId = Me.pointerId;
-               try {
-                 Re?.setPointerCapture(Me.pointerId)
-               } catch (ne) {} - 1 === this._currentActiveButton && (this._currentActiveButton = Me.button), this._previousPosition = {
- ... (22 more removed lines; see GitHub link above)
+         return new mt(tt.slice(Lt, Lt + Tt))
+       }
+       let Ot, rt = Rt;
+       ArrayBuffer.isView(tt) ? (Ot = tt.buffer, rt += tt.byteOffset) : Ot = tt;
+       if (rt + (bt - 1) * At + pt * kt > Ot.byteLength) throw new Error("Last accessed byte is out of bounds.");
+       const ft = pt * kt;
+       if (At < ft) throw new Error("Byte stride cannot be smaller than the component's byte size.");
+       if (At !== ft) {
+         const tt = new mt(Tt),
+           ht = new Uint8Array(Ot, rt),
+           Lt = new Uint8Array(tt.buffer),
+           Rt = pt * kt;
+         for (let pt = 0, Ut = 0, Gt = 0; pt < bt; pt++, Ut += At, Gt += Rt) Lt.set(ht.subarray(Ut, Ut + Rt), Gt);
+         return tt
+       }
+       return 1 !== kt && 0 !== (rt & kt - 1) && (Lt.c.Warn("Array must be aligned to border of element size. Data will be copied."), et = !0), et ? new mt(Ot.slice(rt, rt + Tt * kt)) : new mt(Ot, rt, Tt)
+ ... (72 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L306-L313` → after: `L269-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L269-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L269-L271) · [Before (L306-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L306-L313)

```diff
-           }), this._onMouseMove = je => {
-             if (!Qe.isPointerLock) return;
-             const le = this.camera._calculateHandednessMultiplier();
-             this._applyPointerRotation(je.movementX * le, je.movementY * le), this._previousPosition = null, ee || je.preventDefault()
-           }, this._observer = this.camera.yE()._inputManager._addCameraPointerObserver(this._pointerInput, ie.c.POINTERDOWN | ie.c.POINTERUP | ie.c.POINTERMOVE), je && (this._contextMenuBind = ee => this.onContextMenu(ee), je.addEventListener("contextmenu", this._contextMenuBind, … [truncated]
-         }
-         onContextMenu(ee) {
-           ee.preventDefault()
+             pt.lookForClosingBracketForUniformBuffer && -1 !== this.line.indexOf("}") && (pt.lookForClosingBracketForUniformBuffer = !1, Rt.endOfUniformBufferProcessor && (ht = Rt.endOfUniformBufferProcessor(this.line, pt.isFragment, pt.processingContext)))
+           }
+           Lt += ht + "\n"
```

#### 14. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L315-L319` → after: `L273-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L273-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L273-L308) · [Before (L315-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L315-L319)

```diff
-         detachControl() {
-           if (this._observer) {
-             if (this.camera.yE()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
-               const ee = this.camera.Dw().getInputElement();
-               ee && ee.removeEventListener("contextmenu", this._contextMenuBind)
+         for (const Rt of this.children) Lt += Rt.process(tt, pt, ht);
+         return this.additionalDefineKey && (tt[this.additionalDefineKey] = this.additionalDefineValue || "true", ht[this.additionalDefineKey] = tt[this.additionalDefineKey]), Lt
+       }
+     }
+     class Rt {
+       constructor() {
+         this._lines = []
+       }
+       get currentLine() {
+         return this._lines[this.lineIndex]
+       }
+       get canRead() {
+         return this.lineIndex < this._lines.length - 1
+       }
+       set lines(tt) {
+         this._lines.length = 0;
+ ... (20 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L328-L329` → after: `L312-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L312-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L312-L318) · [Before (L328-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L328-L329)

```diff
-         getSimpleName() {
-           return "mouse"
+       }
+     }
+     class At extends Lt {
+       process(tt, pt, ht) {
+         for (let Lt = 0; Lt < this.children.length; Lt++) {
+           const Rt = this.children[Lt];
+           if (Rt.isValid(tt)) return Rt.process(tt, pt, ht)
```

#### 16. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L331-L343` → after: `L320-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L320-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L320-L349) · [Before (L331-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L331-L343)

```diff
-       }, (() => {
-         const re = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         Qe = [(0, Me.J)()], je = [(0, Me.J)()], (0, le.h)(null, null, Qe, {
-           kind: "field",
-           name: "buttons",
-           static: !1,
-           private: !1,
-           access: {
-             has: ee => "buttons" in ee,
-             get: ee => ee.buttons,
-             set: (ee, Qe) => {
-               ee.buttons = Qe
-             }
+         return ""
+       }
+     }
+     class bt extends Lt {
+       isValid(tt) {
+         return this.testExpression.isTrue(tt)
+       }
+     }
+     class Ut {
+       isTrue(tt) {
+         return !0
+       }
+       static postfixToInfix(tt) {
+         const pt = [];
+         for (const ht of tt)
+           if (void 0 === Ut._OperatorPriority[ht]) pt.push(ht);
+ ... (14 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L345-L356` → after: `L351-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L351-L352) · [Before (L345-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L345-L356)

```diff
-           metadata: re
-         }, ae, Re), (0, le.h)(null, null, je, {
-           kind: "field",
-           name: "angularSensibility",
-           static: !1,
-           private: !1,
-           access: {
-             has: ee => "angularSensibility" in ee,
-             get: ee => ee.angularSensibility,
-             set: (ee, Qe) => {
-               ee.angularSensibility = Qe
-             }
+           At = tt => {
+             Lt < Ut._Stack.length - 1 && (Ut._Stack[++Lt] = tt)
```

#### 18. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L358-L387` → after: `L354-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L354-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L354-L369) · [Before (L358-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L358-L387)

```diff
-           metadata: re
-         }, ne, Ye), re && Object.defineProperty(ee, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: re
-         })
-       })(), ee
-     })();
-     ne.b.FreeCameraMouseInput = Ae;
-     var we = je(44610);
-     let fe = (() => {
-       var ee;
-       let Qe, je, ae, Re = [],
-         ne = [],
-         Ye = [],
- ... (14 more removed lines; see GitHub link above)
+           bt = () => Ut._Stack[Lt],
+           Gt = () => -1 === Lt ? "!!INVALID EXPRESSION!!" : Ut._Stack[Lt--];
+         let et = 0,
+           kt = "";
+         for (; et < tt.length;) {
+           const pt = tt.charAt(et),
+             mt = et < tt.length - 1 ? tt.substring(et, 2 + et) : "";
+           if ("(" === pt) kt = "", At(pt);
+           else if (")" === pt) {
+             for (Rt(); - 1 !== Lt && "(" !== bt();) ht.push(Gt());
+             Gt()
+           } else if (Ut._OperatorPriority[mt] > 1) {
+             for (Rt(); - 1 !== Lt && Ut._OperatorPriority[bt()] >= Ut._OperatorPriority[mt];) ht.push(Gt());
+             At(mt), et++
+           } else kt += pt;
+           et++
```

#### 19. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L389-L390` → after: `L371-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L371-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L371-L437) · [Before (L389-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L389-L390)

```diff
-         detachControl() {
-           this._observer && (this.camera.yE()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
+         for (Rt(); - 1 !== Lt;) "(" === bt() ? Gt() : ht.push(Gt());
+         return Ut._InfixToPostfixCache.size >= Ut.InfixToPostfixCacheLimitSize && Ut.ClearCache(), Ut._InfixToPostfixCache.set(tt, {
+           result: ht,
+           accessTime: Date.now()
+         }), ht
+       }
+       static ClearCache() {
+         const tt = Array.from(Ut._InfixToPostfixCache.entries()).sort(((tt, pt) => tt[1].accessTime - pt[1].accessTime));
+         for (let pt = 0; pt < Ut.InfixToPostfixCacheCleanupSize; pt++) Ut._InfixToPostfixCache.delete(tt[pt][0])
+       }
+     }
+     Ut.InfixToPostfixCacheLimitSize = 5e4, Ut.InfixToPostfixCacheCleanupSize = 25e3, Ut._InfixToPostfixCache = new Map, Ut._OperatorPriority = {
+       ")": 0,
+       "(": 1,
+       "||": 2,
+       "&&": 3
+ ... (51 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L392-L397` → after: `L439-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L439-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L439-L518) · [Before (L392-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L392-L397)

```diff
-         checkInputs() {
-           this.onChangedObservable.notifyObservers({
-             wheelDeltaX: this._wheelDeltaX,
-             wheelDeltaY: this._wheelDeltaY,
-             wheelDeltaZ: this._wheelDeltaZ
-           }), this._wheelDeltaX = 0, this._wheelDeltaY = 0, this._wheelDeltaZ = 0
+         return pt
+       }
+     }
+     var Tt = ht(44716),
+       Ot = ht(44714);
+     const rt = /defined\s*?\((.+?)\)/g,
+       ft = /defined\s*?\[(.+?)\]/g,
+       Kt = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
+       it = /__decl__/,
+       qt = /light\{X\}.(\w*)/g,
+       ot = /\{X\}/g,
+       It = [],
+       Qt = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;
+ 
+     function Yt(tt) {
+       tt.processor && tt.processor.initializeShaders && tt.processor.initializeShaders(tt.processingContext)
+ ... (64 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L399-L400` → after: `L520-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L520-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L520-L532) · [Before (L399-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L399-L400)

```diff
-         getClassName() {
-           return "BaseCameraMouseWheelInput"
+         let Lt = ht[ht.length - 1];
+         return "string" === typeof Lt && (Lt = Lt.replace(ft, "defined($1)")), "string" === typeof Lt ? Mt(Lt) : Lt
+       }(Rt), ht
+     }
+ 
+     function jt(tt, pt, ht, Rt) {
+       let At;
+       for (; lt(tt, ht, Rt);) {
+         At = tt.currentLine;
+         const bt = At.substring(0, 5).toLowerCase();
+         if ("#else" === bt) {
+           const ht = new Lt;
+           return pt.children.push(ht), void lt(tt, ht, Rt)
```

#### 22. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L402-L403` → after: `L534-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L534-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L534-L536) · [Before (L402-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L402-L403)

```diff
-         getSimpleName() {
-           return "mousewheel"
+         if ("#elif" === bt) {
+           const tt = Ct(At, 5);
+           pt.children.push(tt), ht = tt
```

#### 23. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L405-L442` → after: `L538-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L538-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L538-L573) · [Before (L405-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L405-L442)

```diff
-       }, (() => {
-         const re = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         Qe = [(0, Me.J)()], je = [(0, Me.J)()], ae = [(0, Me.J)()], (0, le.h)(null, null, Qe, {
-           kind: "field",
-           name: "wheelPrecisionX",
-           static: !1,
-           private: !1,
-           access: {
-             has: ee => "wheelPrecisionX" in ee,
-             get: ee => ee.wheelPrecisionX,
-             set: (ee, Qe) => {
-               ee.wheelPrecisionX = Qe
-             }
-           },
-           metadata: re
-         }, Re, ne), (0, le.h)(null, null, je, {
- ... (22 more removed lines; see GitHub link above)
+       }
+     }
+ 
+     function lt(tt, pt, ht) {
+       for (; tt.canRead;) {
+         tt.lineIndex++;
+         const Rt = tt.currentLine;
+         if (Rt.indexOf("#") >= 0) {
+           const Lt = Qt.exec(Rt);
+           if (Lt && Lt.length) {
+             switch (Lt[0]) {
+               case "#ifdef": {
+                 const Lt = new At;
+                 pt.children.push(Lt);
+                 const bt = Ct(Rt, 6);
+                 Lt.children.push(bt), jt(tt, Lt, bt, ht);
+ ... (20 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L444-L491` → after: `L575-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L575-L576) · [Before (L444-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L444-L491)

```diff
-           },
-           metadata: re
-         }, Ae, fe), re && Object.defineProperty(ee, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: re
-         })
-       })(), ee
-     })();
-     var Ne;
-     ! function(ee) {
-       ee[ee.MoveRelative = 0] = "MoveRelative", ee[ee.RotateRelative = 1] = "RotateRelative", ee[ee.MoveScene = 2] = "MoveScene"
-     }(Ne || (Ne = {}));
-     let Pe = (() => {
-       var ee;
- ... (32 more removed lines; see GitHub link above)
+             continue
+           }
```

#### 25. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L493-L494` → after: `L578-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L578-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L578-L581) · [Before (L493-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L493-L494)

```diff
-         set wheelYRotateRelative(ee) {
-           null === ee && this._wheelYAction !== Ne.RotateRelative || (this._wheelYAction = Ne.RotateRelative, this._wheelYActionCoordinate = ee)
+         const bt = new Lt;
+         if (bt.line = Rt, pt.children.push(bt), "#" === Rt[0] && "d" === Rt[1]) {
+           const tt = Rt.replace(";", "").split(" ");
+           bt.additionalDefineKey = tt[1], 3 === tt.length && (bt.additionalDefineValue = tt[2])
```

#### 26. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L496-L497` → after: `L583-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L583-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L583-L642) · [Before (L496-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L496-L497)

```diff
-         get wheelYRotateRelative() {
-           return this._wheelYAction !== Ne.RotateRelative ? null : this._wheelYActionCoordinate
+       }
+       return !1
+     }
+ 
+     function Xt(tt, pt, ht, At) {
+       const bt = new Lt,
+         Ut = new Rt;
+       return Ut.lineIndex = -1, Ut.lines = tt.split("\n"), lt(Ut, bt, At), bt.process(pt, ht, At)
+     }
+ 
+     function st(tt, pt) {
+       const ht = tt.defines,
+         Lt = {};
+       for (const Rt of ht) {
+         const tt = Rt.replace("#define", "").replace(";", "").trim().split(" ");
+         Lt[tt[0]] = tt.length > 1 ? tt[1] : ""
+ ... (44 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L499-L500` → after: `L644-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L644-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L644-L690) · [Before (L499-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L499-L500)

```diff
-         set wheelZRotateRelative(ee) {
-           null === ee && this._wheelZAction !== Ne.RotateRelative || (this._wheelZAction = Ne.RotateRelative, this._wheelZActionCoordinate = ee)
+       }
+       It.length = 0;
+       const bt = Rt.join("");
+       At ? dt(bt.toString(), pt, ht) : ht(bt)
+     }
+     const Wt = {
+       loadFile: (tt, pt, ht, Lt, Rt, At) => {
+         throw (0, Tt.k)("FileTools")
+       }
+     }
+   },
+   44714: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => Rt,
+       e: () => At,
+       f: () => Ut,
+ ... (31 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L502-L503` → after: `L692-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L692-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L692-L694) · [Before (L502-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L502-L503)

```diff
-         get wheelZRotateRelative() {
-           return this._wheelZAction !== Ne.RotateRelative ? null : this._wheelZActionCoordinate
+         case 0: {
+           const tt = new Uint8Array(pt);
+           return Lt && tt.set(new Uint8Array(Lt)), tt
```

#### 29. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L505-L506` → after: `L696-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L696-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L696-L698) · [Before (L505-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L505-L506)

```diff
-         set wheelXMoveScene(ee) {
-           null === ee && this._wheelXAction !== Ne.MoveScene || (this._wheelXAction = Ne.MoveScene, this._wheelXActionCoordinate = ee)
+         case 4: {
+           const tt = "number" !== typeof pt ? new Int16Array(pt) : new Int16Array(ht ? pt / 2 : pt);
+           return Lt && tt.set(new Int16Array(Lt)), tt
```

#### 30. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L508-L509` → after: `L700-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L700-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L700-L706) · [Before (L508-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L508-L509)

```diff
-         get wheelXMoveScene() {
-           return this._wheelXAction !== Ne.MoveScene ? null : this._wheelXActionCoordinate
+         case 5:
+         case 8:
+         case 9:
+         case 10:
+         case 2: {
+           const tt = "number" !== typeof pt ? new Uint16Array(pt) : new Uint16Array(ht ? pt / 2 : pt);
+           return Lt && tt.set(new Uint16Array(Lt)), tt
```

#### 31. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L511-L512` → after: `L708-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L708-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L708-L710) · [Before (L511-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L511-L512)

```diff
-         set wheelYMoveScene(ee) {
-           null === ee && this._wheelYAction !== Ne.MoveScene || (this._wheelYAction = Ne.MoveScene, this._wheelYActionCoordinate = ee)
+         case 6: {
+           const tt = "number" !== typeof pt ? new Int32Array(pt) : new Int32Array(ht ? pt / 4 : pt);
+           return Lt && tt.set(new Int32Array(Lt)), tt
```

#### 32. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L514-L515` → after: `L712-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L712-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L712-L719) · [Before (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L514-L515)

```diff
-         get wheelYMoveScene() {
-           return this._wheelYAction !== Ne.MoveScene ? null : this._wheelYActionCoordinate
+         case 7:
+         case 11:
+         case 12:
+         case 13:
+         case 14:
+         case 15: {
+           const tt = "number" !== typeof pt ? new Uint32Array(pt) : new Uint32Array(ht ? pt / 4 : pt);
+           return Lt && tt.set(new Uint32Array(Lt)), tt
```

#### 33. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L517-L518` → after: `L721-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L721-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L721-L723) · [Before (L517-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L517-L518)

```diff
-         set wheelZMoveScene(ee) {
-           null === ee && this._wheelZAction !== Ne.MoveScene || (this._wheelZAction = Ne.MoveScene, this._wheelZActionCoordinate = ee)
+         case 1: {
+           const tt = "number" !== typeof pt ? new Float32Array(pt) : new Float32Array(ht ? pt / 4 : pt);
+           return Lt && tt.set(new Float32Array(Lt)), tt
```

#### 34. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L520-L521` → after: `L725-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L725-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L725-L751) · [Before (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L520-L521)

```diff
-         get wheelZMoveScene() {
-           return this._wheelZAction !== Ne.MoveScene ? null : this._wheelZActionCoordinate
+       }
+       const Rt = new Uint8Array(pt);
+       return Lt && Rt.set(new Uint8Array(Lt)), Rt
+     }
+   },
+   44716: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => et,
+       g: () => kt,
+       j: () => Gt,
+       k: () => Rt
+     });
+     const Lt = {};
+ 
+     function Rt(tt) {
+       if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !Lt[tt]) return Lt[tt] = !0, `${tt} needs to be imported before as it contains a side-effect required by your code.`
+ ... (11 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L523-L529` → after: `L753-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L753-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L753-L914) · [Before (L523-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L523-L529)

```diff
-         checkInputs() {
-           if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
-           this._moveRelative.yje(0), this._rotateRelative.yje(0), this._moveScene.yje(0), this._updateCamera(), this.camera.yE().useRightHandedSystem && (this._moveRelative.z *= -1);
-           const ee = ae.b.Zero();
-           this.camera.getViewMatrix().invertToRef(ee);
-           const Qe = ae.q.Zero();
-           ae.q.TransformNormalToRef(this._moveRelative, ee, Qe), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(Qe), this.camera.cameraDirection.addInPlace(this._mo … [truncated]
+       };
+       return Lt.__isSideEffectStub = !0, Lt
+     }
+ 
+     function et(tt) {
+       return !!tt && !tt.__isSideEffectStub
+     }
+ 
+     function kt(tt, pt) {
+       return {
+         get() {},
+         set(tt) {
+           Object.defineProperty(this, pt, {
+             value: tt,
+             writable: !0,
+             configurable: !0,
+ ... (146 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L531-L532` → after: `L916-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L916-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L916-L949) · [Before (L531-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L531-L532)

```diff
-         _updateCamera() {
-           this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._whee … [truncated]
+         let Tt = !1;
+         if (tt instanceof ArrayBuffer || ArrayBuffer.isView(tt))
+           if ("undefined" !== typeof Blob && "undefined" !== typeof URL) {
+             let pt;
+             pt = tt instanceof ArrayBuffer ? tt : (0, rt.k)(tt), At = URL.createObjectURL(new Blob([pt], {
+               type: Ut
+             })), Tt = !0
+           } else At = `data:${Ut};base64,` + (0, Gt.m)(tt);
+         else tt instanceof Blob ? (At = URL.createObjectURL(tt), Tt = !0) : (At = ot.CleanUrl(tt), At = ot.PreprocessUrl(At));
+         const Ot = pt => {
+           if (ht) {
+             const Lt = At || tt.toString();
+             ht(`Error while trying to load image: ${0===Lt.indexOf("http")||Lt.length<=128?Lt:Lt.slice(0,128)+"..."}`, pt)
+           }
+         };
+         if (mt?._features.forceBitmapOverHTMLImageElement) return Dt(At, (Lt => {
+ ... (18 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L534-L546` → after: `L951-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L951-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L951-L961) · [Before (L534-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L534-L546)

```diff
-         _updateCameraProperty(ee, Qe, je) {
-           if (0 === ee) return;
-           if (null === Qe || null === je) return;
-           let le = null;
-           switch (Qe) {
-             case Ne.MoveRelative:
-               le = this._moveRelative;
-               break;
-             case Ne.RotateRelative:
-               le = this._rotateRelative;
-               break;
-             case Ne.MoveScene:
-               le = this._moveScene
+         It(At, ft);
+         const Kt = [],
+           it = () => {
+             for (const tt of Kt) tt.target.removeEventListener(tt.name, tt.handler);
+             Kt.length = 0
+           };
+         Kt.push({
+           target: ft,
+           name: "load",
+           handler: () => {
+             it(), pt(ft), Tt && ft.src && URL.revokeObjectURL(ft.src)
```

#### 38. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L548-L556` → after: `L963-L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L963-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L963-L967) · [Before (L548-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L548-L556)

```diff
-           switch (je) {
-             case 0:
-               le.set(ee, 0, 0);
-               break;
-             case 1:
-               le.set(0, ee, 0);
-               break;
-             case 2:
-               le.set(0, 0, ee)
+         }), Kt.push({
+           target: ft,
+           name: "error",
+           handler: tt => {
+             it(), Ot(tt), Tt && ft.src && URL.revokeObjectURL(ft.src)
```

#### 39. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L558-L666` → after: `L969-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L969-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L969-L992) · [Before (L558-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L558-L666)

```diff
-         }
-       }, (() => {
-         const ae = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ae[Symbol.metadata] ?? null) : void 0;
-         Qe = [(0, Me.J)()], je = [(0, Me.J)()], Re = [(0, Me.J)()], ne = [(0, Me.J)()], Ye = [(0, Me.J)()], re = [(0, Me.J)()], oe = [(0, Me.J)()], Ke = [(0, Me.J)()], ie = [(0, Me.J)()], (0, le.h)(ee, null, Qe, {
-           kind: "setter",
-           name: "wheelXMoveRelative",
-           static: !1,
-           private: !1,
-           access: {
-             has: ee => "wheelXMoveRelative" in ee,
-             set: (ee, Qe) => {
-               ee.wheelXMoveRelative = Qe
-             }
-           },
-           metadata: ae
-         }, null, we), (0, le.h)(ee, null, je, {
- ... (93 more removed lines; see GitHub link above)
+         }), Kt.push({
+           target: document,
+           name: "securitypolicyviolation",
+           handler: tt => {
+             if (tt.blockedURI !== ft.src || "Km" === tt.disposition) return;
+             it();
+             const pt = new Error(`CSP violation of policy ${tt.effectiveDirective} ${tt.blockedURI}. Current policy is ${tt.originalPolicy}`);
+             et.d.UseFallbackTexture = !1, Ot(pt), Tt && ft.src && URL.revokeObjectURL(ft.src), ft.src = ""
+           }
+         }), (() => {
+           for (const tt of Kt) tt.target.addEventListener(tt.name, tt.handler)
+         })();
+         const qt = "blob:" === At.substring(0, 5),
+           Yt = "data:" === At.substring(0, 5),
+           Bt = () => {
+             qt || Yt || !Lt.b.IsCustomRequestAvailable ? ft.src = At : Dt(At, ((tt, pt, ht) => {
+ ... (8 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L668-L713` → after: `L994-L1011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L994-L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L994-L1011) · [Before (L668-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L668-L713)

```diff
-           metadata: ae
-         }, null, we), ae && Object.defineProperty(ee, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: ae
-         })
-       })(), ee
-     })();
-     ne.b.FreeCameraMouseWheelInput = Pe;
-     let me = (() => {
-       var ee;
-       let Qe, je, Re = [],
-         ne = [],
-         Ye = [],
-         oe = [];
- ... (30 more removed lines; see GitHub link above)
+           Mt = () => {
+             Rt && Rt.loadImage(At, ft)
+           };
+         if (!qt && !Yt && Rt && Rt.enableTexturesOffline) Rt.open(Mt, Bt);
+         else {
+           if (-1 !== At.indexOf("file:")) {
+             const tt = decodeURIComponent(At.substring(5).toLowerCase());
+             if (bt.FilesToLoad[tt] && "undefined" !== typeof URL) {
+               try {
+                 let pt;
+                 try {
+                   pt = URL.createObjectURL(bt.FilesToLoad[tt])
+                 } catch (Ct) {
+                   pt = URL.createObjectURL(bt.FilesToLoad[tt])
+                 }
+                 ft.src = pt, Tt = !0
+ ... (2 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L715-L724` → after: `L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R1013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L1013) · [Before (L715-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L715-L724)

```diff
-             }), this._observer = this.camera.yE()._inputManager._addCameraPointerObserver(this._pointerInput, ie.c.POINTERDOWN | ie.c.POINTERUP | ie.c.POINTERMOVE), this._onLostFocus) {
-             const ee = this.camera.Dw().getInputElement();
-             ee && ee.addEventListener("blur", this._onLostFocus)
-           }
-         }
-         detachControl() {
-           if (this._pointerInput) {
-             if (this._observer && (this.camera.yE()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
-               const ee = this.camera.Dw().getInputElement();
-               ee && ee.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
+               return ft
```

#### 42. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L729-L746` → after: `L1018-L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L1018-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L1018-L1056) · [Before (L729-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L729-L746)

```diff
-         checkInputs() {
-           if (null === this._offsetX || null === this._offsetY) return;
-           if (0 === this._offsetX && 0 === this._offsetY) return;
-           const ee = this.camera,
-             Qe = ee.movement.input,
-             je = Qe.getEntry("touch", "rotate"),
-             le = Qe.getEntry("touch", "translate"),
-             Me = ee._calculateHandednessMultiplier(),
-             Re = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
-           if (je) {
-             const Qe = je.sensitivity ?? 1 / this.touchAngularSensibility;
-             ee.cameraRotation.y = this._offsetX * Me * Qe, Re && (ee.cameraRotation.x = -this._offsetY * Me * Qe)
-           }
-           if (!Re && le) {
-             const Qe = ee._computeLocalCameraSpeed(),
-               je = le.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
- ... (2 more removed lines; see GitHub link above)
+         return ft
+       },
+       Bt = (tt, pt, ht, Lt, Rt) => {
+         const bt = new FileReader,
+           Ut = {
+             onCompleteObservable: new At.c,
+             abort: () => bt.abort()
+           };
+         return bt.onloadend = () => Ut.onCompleteObservable.notifyObservers(Ut), Rt && (bt.onerror = () => {
+           Rt(new qt(`Unable to read ${tt.name}`, tt))
+         }), bt.onload = tt => {
+           pt(tt.target.result)
+         }, ht && (bt.onprogress = ht), Lt ? bt.readAsArrayBuffer(tt) : bt.readAsText(tt), Ut
+       },
+       Dt = (tt, pt, ht, Lt, Rt, Gt, et) => {
+         if (tt.name) return Bt(tt, pt, ht, Rt, Gt ? tt => {
+ ... (23 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L749-L750` → after: `L1170-L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L1170-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L1170-L1181) · [Before (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L749-L750)

```diff
-         getClassName() {
-           return "FreeCameraTouchInput"
+       },
+       jt = () => "undefined" !== typeof location && "file:" === location.protocol,
+       lt = tt => ft.test(tt),
+       Xt = tt => {
+         const pt = ft.exec(tt);
+         if (null === pt || 0 === pt.length) return {
+           match: !1,
+           type: ""
+         };
+         return {
+           match: !0,
+           type: pt[0].replace("data:", "").replace(";base64,", "")
```

#### 44. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L752-L753` → after: `L1183-L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L1183-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L1183-L1210) · [Before (L752-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L752-L753)

```diff
-         getSimpleName() {
-           return "touch"
+       };
+ 
+     function st(tt) {
+       return (0, Gt.e)(tt.split(",")[1])
+     }
+     const dt = tt => (0, Gt.i)(tt.split(",")[1]);
+     let Wt;
+     const ut = (tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et) => {
+       Wt = {
+         DecodeBase64UrlToBinary: tt,
+         DecodeBase64UrlToString: pt,
+         DefaultRetryStrategy: ht.DefaultRetryStrategy,
+         BaseUrl: ht.BaseUrl,
+         CorsBehavior: ht.CorsBehavior,
+         PreprocessUrl: ht.PreprocessUrl,
+         IsBase64DataUrl: Lt,
+ ... (12 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L755-L831` → after: `L1212-L1334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R1212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L1212-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L1212-L1334) · [Before (L755-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L755-L831)

```diff
-       }, (() => {
-         const ae = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         Qe = [(0, Me.J)()], je = [(0, Me.J)()], (0, le.h)(null, null, Qe, {
-           kind: "field",
-           name: "touchAngularSensibility",
-           static: !1,
-           private: !1,
-           access: {
-             has: ee => "touchAngularSensibility" in ee,
-             get: ee => ee.touchAngularSensibility,
-             set: (ee, Qe) => {
-               ee.touchAngularSensibility = Qe
-             }
-           },
-           metadata: ae
-         }, Re, ne), (0, le.h)(null, null, je, {
- ... (61 more removed lines; see GitHub link above)
+       }), Object.defineProperty(Wt, "BaseUrl", {
+         get: function() {
+           return ht.BaseUrl
+         },
+         set: function(tt) {
+           ht.BaseUrl = tt
+         }
+       }), Object.defineProperty(Wt, "PreprocessUrl", {
+         get: function() {
+           return ht.PreprocessUrl
+         },
+         set: function(tt) {
+           ht.PreprocessUrl = tt
+         }
+       }), Object.defineProperty(Wt, "CorsBehavior", {
+         get: function() {
+ ... (107 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L833-L968` → after: `L1336-L1391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R1336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L1336-L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L1336-L1391) · [Before (L833-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L833-L968)

```diff
-         return ee = class extends oe {
-           get angularSensibility() {
-             const ee = this.inputs.attached.mouse;
-             return ee ? ee.angularSensibility : 0
-           }
-           set angularSensibility(ee) {
-             const Qe = this.inputs.attached.mouse;
-             Qe && (Qe.angularSensibility = ee)
-           }
-           get keysUp() {
-             const ee = this.inputs.attached.keyboard;
-             return ee ? ee.keysUp : []
-           }
-           set keysUp(ee) {
-             const Qe = this.inputs.attached.keyboard;
-             Qe && (Qe.keysUp = ee)
- ... (120 more removed lines; see GitHub link above)
+           for (const pt of tt) pt()
+         }), 1), Lt.push(tt)
+       }
+     }
+ 
+     function At(tt, pt, ht) {
+       try {
+         if (tt()) return pt(), !0
+       } catch (Lt) {
+         return ht?.(Lt), !0
+       }
+       return !1
+     }
+     const bt = function(tt, pt, ht) {
+       let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16,
+         Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3e4,
+ ... (40 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L970-L1028` → after: `L1393-L1415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R1393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L1393-L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L1393-L1415) · [Before (L970-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L970-L1028)

```diff
-         }, (() => {
-           const ae = "function" === typeof Symbol && Symbol.metadata ? Object.create(oe[Symbol.metadata] ?? null) : void 0;
-           Qe = [(0, Me.G)()], je = [(0, Me.G)()], ne = [(0, Me.J)()], Ye = [(0, Me.J)()], (0, le.h)(null, null, Qe, {
-             kind: "field",
-             name: "ellipsoid",
-             static: !1,
-             private: !1,
-             access: {
-               has: ee => "ellipsoid" in ee,
-               get: ee => ee.ellipsoid,
-               set: (ee, Qe) => {
-                 ee.ellipsoid = Qe
-               }
-             },
-             metadata: ae
-           }, Ke, ie), (0, le.h)(null, null, je, {
- ... (43 more removed lines; see GitHub link above)
+         };
+         for (const Rt of Lt.CustomRequestModifiers) {
+           if (Lt._ShouldSkipRequestModifications(tt)) break;
+           const pt = Rt(ht, tt);
+           "string" === typeof pt && (tt = pt)
+         }
+         return {
+           url: tt,
+           headers: pt
+         }
+       }
+       static async FetchAsync(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const ht = pt.method ?? "GET";
+         if ("undefined" !== typeof fetch) {
+           const {
+ ... (7 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L1030-L1033` → after: `L1417-L1508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R1417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L1417-L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/328.js#L1417-L1508) · [Before (L1030-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/328.js#L1030-L1033)

```diff
-         })(), ee
-       })(),
-       te = !1;
-     te || (te = !0, (0, Fe.e)("BABYLON.FreeCamera", ge))
+         }
+         return await new Promise(((Rt, At) => {
+           const bt = new Lt;
+           bt.responseType = "arraybuffer", bt.addEventListener("readystatechange", (() => {
+             if (4 === bt.readyState)
+               if (bt.status >= 200 && bt.status < 300) {
+                 const tt = "undefined" !== typeof Headers ? new Headers : void 0,
+                   pt = bt.getResponseHeader("Content-Type");
+                 pt && tt && tt.set("Content-Type", pt), "undefined" !== typeof Response ? Rt(new Response(bt.response, {
+                   status: bt.status,
+                   statusText: bt.statusText,
+                   headers: tt
+                 })) : Rt({
+                   ok: !0,
+                   status: bt.status,
+                   statusText: bt.statusText,
+ ... (76 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/329.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/329.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab)

#### 1. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/329.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/329.js#L4)

```diff
-   44679: (ee, Qe, je) => {
+   44936: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L8-L476` → after: `L8-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/329.js#L8-L22) · [Before (L8-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/329.js#L8-L476)

```diff
-     var le = je(44416),
-       Me = je(44419),
-       ae = je(40916),
-       Re = je(41046),
-       ne = je(44643),
-       Ye = je(44550),
-       re = je(40959),
-       oe = je(44623),
-       Ke = je(44441);
-     let ie = (() => {
-       var ee, Qe;
-       let je, ie, Ae, we, fe, Ne, Pe, me, pe, ce, ve, Se, he, Ge = ne.b,
-         Fe = [],
-         ge = [],
-         te = [],
-         Be = [],
- ... (453 more removed lines; see GitHub link above)
+     var Lt = ht(42964),
+       Rt = ht(41278);
+     class At {
+       static Instantiate(tt) {
+         if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[tt]) return this.RegisteredExternalClasses[tt];
+         const pt = (0, Rt.d)(tt);
+         if (pt) return pt;
+         Lt.c.Warn(tt + " not found, you may have missed an import.");
+         const ht = tt.split(".");
+         let At = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
+         for (let Lt = 0, Rt = ht.length; Lt < Rt; Lt++) At = At[ht[Lt]];
+         return "function" !== typeof At ? null : At
+       }
+     }
+     At.RegisteredExternalClasses = {}
```

#### 3. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L478` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/329.js#L24) · [Before (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/329.js#L478)

```diff
-   44643: (ee, Qe, je) => {
+   44747: (tt, pt, ht) => {
```

#### 4. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L482-L488` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/329.js#L28) · [Before (L482-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/329.js#L482-L488)

```diff
-     var le = je(44416),
-       Me = je(40916),
-       ae = je(44419),
-       Re = je(40942),
-       ne = je(40933),
-       Ye = je(44307),
-       re = je(44441);
+     var Lt = ht(44708);
```

#### 5. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L490-L491` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/329.js#L30-L31) · [Before (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/329.js#L490-L491)

```diff
-       constructor() {
-         this._doNotSerialize = !1, this._isDisposed = !1, this._sceneRootNodesIndex = -1, this._isEnabled = !0, this._isParentEnabled = !0, this._isReady = !0, this._onEnabledStateChangedObservable = new Re.e, this._onEffectiveEnabledStateChangedObservable = null, this._onClonedO … [truncated]
+       static get Now() {
+         return (0, Lt.l)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
```

#### 6. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L494-L668` → after: `L34-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L34-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/329.js#L34-L243) · [Before (L494-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/329.js#L494-L668)

```diff
-     let Ke = (() => {
-       var ee;
-       let Qe, je, Ke, ie, Ae, we = [],
-         fe = [],
-         Ne = [],
-         Pe = [],
-         me = [],
-         pe = [],
-         ce = [],
-         ve = [],
-         Se = [],
-         he = [];
-       return ee = class {
-         static AddNodeConstructor(ee, Qe) {
-           this._NodeConstructors[ee] = Qe
-         }
- ... (159 more removed lines; see GitHub link above)
+   },
+   44771: (tt, pt, ht) => {
+     function Lt(tt) {
+       let pt = 1;
+       do {
+         pt *= 2
+       } while (pt < tt);
+       return pt === tt
+     }
+ 
+     function Rt(tt, pt, ht) {
+       return tt * (1 - ht) + pt * ht
+     }
+ 
+     function At(tt) {
+       const pt = bt(tt),
+ ... (194 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L670-L676` → after: `L245-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L245-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/329.js#L245-L269) · [Before (L670-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/329.js#L670-L676)

```diff
-         sG(ee) {
-           if (this._nodeDataStorage._isEnabled === ee) return;
-           const Qe = this._hasEffectiveEnabledStateObservers(),
-             je = Qe ? this.isEnabled() : null;
-           if (this._nodeDataStorage._isEnabled = ee, this._syncParentEnabledState(), this._nodeDataStorage._onEnabledStateChangedObservable.notifyObservers(ee), Qe) {
-             const ee = this.isEnabled();
-             ee !== je && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(ee)
+         return tt
+       }
+       static GetBabylonScriptURL(tt, pt) {
+         if (!tt) return "";
+         if (tt.startsWith(Lt._DefaultCdnUrl))
+           if (Lt.ScriptBaseUrl) {
+             const pt = Lt.ScriptBaseUrl.endsWith("/") ? Lt.ScriptBaseUrl.slice(0, -1) : Lt.ScriptBaseUrl;
+             tt = tt.replace(Lt._DefaultCdnUrl, pt)
+           } else if (Lt._CdnVersion) {
+           const pt = `${Lt._DefaultCdnUrl}/v${Lt._CdnVersion}`;
+           tt.startsWith(pt) || (tt = tt.replace(Lt._DefaultCdnUrl, pt))
+         }
+         return tt = Lt.ScriptPreprocessUrl(tt), pt && !Lt.IsAbsoluteUrl(tt) && (tt = Lt.GetAbsoluteUrl(tt)), tt
+       }
+       static LoadBabylonScript(tt, pt, ht, Rt) {
+         tt = Lt.GetBabylonScriptURL(tt), Lt.LoadScript(tt, pt, ht)
+ ... (9 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L678-L688` → after: `L271-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L271-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/329.js#L271-L275) · [Before (L678-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/329.js#L678-L688)

```diff
-         }
-         isDescendantOf(ee) {
-           return !!this.parent && (this.parent === ee || this.parent.isDescendantOf(ee))
-         }
-         _getDescendants(ee) {
-           let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-             je = arguments.length > 2 ? arguments[2] : void 0;
-           if (this._children)
-             for (let le = 0; le < this._children.length; le++) {
-               const Me = this._children[le];
-               je && !je(Me) || ee.push(Me), Qe || Me._getDescendants(ee, !1, je)
+           Lt.LoadFile(tt, (tt => {
+             try {
+               Function(tt).apply(null), pt && pt()
+             } catch (Lt) {
+               ht && ht("LoadScript Error", Lt)
```

#### 9. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L691-L716` → after: `L281-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L281-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/329.js#L281-L288) · [Before (L691-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/329.js#L691-L716)

```diff
-         getDescendants(ee, Qe) {
-           const je = [];
-           return this._getDescendants(je, ee, Qe), je
-         }
-         getChildMeshes(ee, Qe) {
-           const je = [];
-           return this._getDescendants(je, ee, (ee => (!Qe || Qe(ee)) && void 0 !== ee.cullingStrategy)), je
-         }
-         getChildren(ee) {
-           let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-           return this.getDescendants(Qe, ee)
-         }
-         _setReady(ee) {
-           ee !== this._nodeDataStorage._isReady && (ee ? (this.onReady && this.onReady(this), this._nodeDataStorage._isReady = !0) : this._nodeDataStorage._isReady = !1)
-         }
-         getAnimationByName(ee) {
- ... (10 more removed lines; see GitHub link above)
+       }
+       static _LoadScriptWeb(tt, pt, ht, Lt) {
+         let Rt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         if ("function" === typeof importScripts) {
+           try {
+             importScripts(tt), pt && pt()
+           } catch (Gt) {
+             ht?.(`Unable to load script '${tt}' in worker`, Gt)
```

#### 10. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L719-L725` → after: `L349-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L349-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/329.js#L349-L356) · [Before (L719-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/329.js#L719-L725)

```diff
-         deleteAnimationRange(ee) {
-           let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-           for (let je = 0, le = this.animations.length; je < le; je++) this.animations[je] && this.animations[je].deleteRange(ee, Qe);
-           this._ranges[ee] = null
-         }
-         getAnimationRange(ee) {
-           return this._ranges[ee] || null
+       }
+       static UnregisterTopRootEvents(tt, pt) {
+         for (let Lt = 0; Lt < pt.length; Lt++) {
+           const Rt = pt[Lt];
+           tt.removeEventListener(Rt.name, Rt.handler);
+           try {
+             tt.parent && tt.parent.removeEventListener(Rt.name, Rt.handler)
+           } catch (ht) {}
```

#### 11. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L727-L734` → after: `L358-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L358-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/329.js#L358-L393) · [Before (L727-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/329.js#L727-L734)

```diff
-         clone(Qe, je, le) {
-           const Me = re.c.Clone((() => new ee(Qe, this.yE())), this);
-           if (je && (Me.parent = je), !le) {
-             const ee = this.getDescendants(!0);
-             for (let je = 0; je < ee.length; je++) {
-               const le = ee[je];
-               le.clone(Qe + "." + le.name, Me)
-             }
+       }
+       static async DumpFramebuffer(tt, pt, ht, Lt) {
+         throw (0, et.k)("DumpTools")
+       }
+       static DumpData(tt, pt, ht, Lt) {
+         throw (0, et.k)("DumpTools")
+       }
+       static async DumpDataAsync(tt, pt, ht) {
+         throw (0, et.k)("DumpTools")
+       }
+       static _IsOffScreenCanvas(tt) {
+         return void 0 !== tt.convertToBlob
+       }
+       static ToBlob(tt, pt) {
+         let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
+           Rt = arguments.length > 3 ? arguments[3] : void 0;
+ ... (20 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L736-L742` → after: `L395-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L395-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/329.js#L395-L403) · [Before (L736-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/329.js#L736-L742)

```diff
-           return Me
-         }
-         getAnimationRanges() {
-           const ee = [];
-           let Qe;
-           for (Qe in this._ranges) ee.push(this._ranges[Qe]);
-           return ee
+           Lt.Download(tt, pt)
+         } else if (tt && "undefined" !== typeof URL) {
+           const pt = URL.createObjectURL(tt),
+             ht = window.open("");
+           if (!ht) return;
+           const Lt = ht.document.createElement("img");
+           Lt.onload = function() {
+             URL.revokeObjectURL(pt)
+           }, Lt.src = pt, ht.document.body.appendChild(Lt)
```

#### 13. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L744-L754` → after: `L405-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L405-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/329.js#L405-L423) · [Before (L744-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/329.js#L744-L754)

```diff
-         beginAnimation(ee, Qe, je, le) {
-           const Me = this.getAnimationRange(ee);
-           return Me ? this._scene.beginAnimation(this, Me.from, Me.to, Qe, je, le) : null
-         }
-         serializeAnimationRanges() {
-           const ee = [];
-           for (const Qe in this._ranges) {
-             const je = this._ranges[Qe];
-             if (!je) continue;
-             const le = {};
-             le.name = Qe, le.from = je.from, le.to = je.to, ee.push(le)
+       }
+       static EncodeScreenshotCanvasData(tt, pt) {
+         let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
+           Rt = arguments.length > 3 ? arguments[3] : void 0,
+           At = arguments.length > 4 ? arguments[4] : void 0;
+         if ("string" !== typeof Rt && pt) {
+           if (pt) {
+             if (Lt._IsOffScreenCanvas(tt)) return void tt.convertToBlob({
+               type: ht,
+               quality: At
+             }).then((tt => {
+               const ht = new FileReader;
+               ht.readAsDataURL(tt), ht.onloadend = () => {
+                 const tt = ht.result;
+                 pt(tt)
+               }
+ ... (3 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L756-L765` → after: `L425-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L425-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/329.js#L425-L511) · [Before (L756-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/329.js#L756-L765)

```diff
-           return ee
-         }
-         computeWorldMatrix(ee) {
-           return this._worldMatrix || (this._worldMatrix = Me.b.Identity()), this._worldMatrix
-         }
-         dispose(ee) {
-           let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           if (this._nodeDataStorage._isDisposed = !0, !ee) {
-             const je = this.getDescendants(!0);
-             for (const le of je) le.dispose(ee, Qe)
+         } else this.ToBlob(tt, (function(tt) {
+           tt && Lt.DownloadBlob(tt, Rt), pt && pt("")
+         }), ht, At)
+       }
+       static Download(tt, pt) {
+         if ("undefined" === typeof URL) return;
+         const ht = window.URL.createObjectURL(tt),
+           Lt = document.createElement("a");
+         document.body.appendChild(Lt), Lt.style.display = "none", Lt.href = ht, Lt.download = pt, Lt.addEventListener("click", (() => {
+           Lt.parentElement && Lt.parentElement.removeChild(Lt)
+         })), Lt.click(), window.URL.revokeObjectURL(ht)
+       }
+       static BackCompatCameraNoPreventDefault(tt) {
+         return "boolean" === typeof tt[0] ? tt[0] : "boolean" === typeof tt[1] && tt[1]
+       }
+       static CreateScreenshot(tt, pt, ht, Lt) {
+ ... (71 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L767-L776` → after: `L513-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L513-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/329.js#L513-L517) · [Before (L767-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/329.js#L767-L776)

```diff
-           this.parent ? this.parent = null : this._removeFromSceneRootNodes(), this.sE.notifyObservers(this), this.sE.clear(), this.onEnabledStateChangedObservable.clear(), this._nodeDataStorage._onEffectiveEnabledStateChangedObservable?.clear(), this.onClonedObservable.clear();
-           for (const je of this._behaviors) je.detach();
-           this._behaviors.length = 0, this.metadata = null
-         }
-         static ParseAnimationRanges(ee, Qe, je) {
-           if (Qe.tN)
-             for (let le = 0; le < Qe.tN.length; le++) {
-               const je = Qe.tN[le];
-               ee.createAnimationRange(je.name, je.from, je.to)
-             }
+       }
+       static _EndMarkNative(tt) {
+         if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.endPerformanceCounter) {
+           const pt = Lt._NativePerformanceCounterHandles.get(tt);
+           pt ? (_native.endPerformanceCounter(pt), Lt._NativePerformanceCounterHandles.delete(tt)) : Lt.Warn(`Performance counter with name ${tt} was not started.`)
```

#### 16. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L778-L797` → after: `L519-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L519-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/329.js#L519-L529) · [Before (L778-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/329.js#L778-L797)

```diff
-         getHierarchyBoundingVectors() {
-           let ee, Qe, je = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-             le = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-           this.yE().incrementRenderId(), this.computeWorldMatrix(!0);
-           const ae = this;
-           if (ae.wZ && ae.fT) {
-             const je = ae.wZ();
-             ee = je.boundingBox.minimumWorld.clone(), Qe = je.boundingBox.maximumWorld.clone()
-           } else ee = new Me.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), Qe = new Me.q(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
-           if (je) {
-             const je = this.getDescendants(!1);
-             for (const ae of je) {
-               const je = ae;
-               if (je.computeWorldMatrix(!0), le && !le(je)) continue;
-               if (!je.wZ || 0 === je.getTotalVertices()) continue;
-               const Re = je.wZ().boundingBox,
- ... (4 more removed lines; see GitHub link above)
+       }
+       static get Now() {
+         return Gt.b.Now
+       }
+       static GetClassName(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           ht = null;
+         if (!pt && tt.getClassName) ht = tt.getClassName();
+         else {
+           if (tt instanceof Object) {
+             ht = (pt ? tt : Object.getPrototypeOf(tt)).constructor.__bjsclassName__
```

#### 17. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L799-L801` → after: `L531-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L531-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/329.js#L531-L548) · [Before (L799-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/329.js#L799-L801)

```diff
-           return {
-             min: ee,
-             max: Qe
+           ht || (ht = typeof tt)
+         }
+         return ht
+       }
+       static First(tt, pt) {
+         for (const ht of tt)
+           if (pt(ht)) return ht;
+         return null
+       }
+       static getFullClassName(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           ht = null,
+           Lt = null;
+         if (!pt && tt.getClassName) ht = tt.getClassName();
+         else {
+           if (tt instanceof Object) {
+ ... (2 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L804-L867` → after: `L552-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L552-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/329.js#L552-L602) · [Before (L804-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/329.js#L804-L867)

```diff
-       }, (() => {
-         const Me = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         Qe = [(0, ae.J)()], je = [(0, ae.J)()], Ke = [(0, ae.J)()], ie = [(0, ae.J)()], Ae = [(0, ae.J)()], (0, le.h)(null, null, Qe, {
-           kind: "field",
-           name: "name",
-           static: !1,
-           private: !1,
-           access: {
-             has: ee => "name" in ee,
-             get: ee => ee.name,
-             set: (ee, Qe) => {
-               ee.name = Qe
-             }
-           },
-           metadata: Me
-         }, we, fe), (0, le.h)(null, null, je, {
- ... (48 more removed lines; see GitHub link above)
+         return ht ? (null != Lt ? Lt + "." : "") + ht : null
+       }
+       static async DelayAsync(tt) {
+         await new Promise((pt => {
+           setTimeout((() => {
+             pt()
+           }), tt)
+         }))
+       }
+       static IsSafari() {
+         return !!(0, At.j)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
+       }
+     }
+ 
+     function qt(tt, pt) {
+       return ht => {
+ ... (35 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L869-L880` → after: `L604-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L604-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/329.js#L604-L613) · [Before (L869-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/329.js#L869-L880)

```diff
-           },
-           metadata: Me
-         }, Se, he), Me && Object.defineProperty(ee, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: Me
-         })
-       })(), ee._AnimationRangeFactory = (ee, Qe, je) => {
-         throw (0, Ye.m)("AnimationRange")
-       }, ee._NodeConstructors = {}, ee
-     })()
+             Lt.executeNext()
+           }), At)
+         }), Lt)
+       }
+     }
+     let It = !1;
+ 
+     function Qt() {
+       It || (It = !0, it.Mix = Kt.n, it.IsExponentOfTwo = Kt.j, mt.d.FallbackTexture = "data:image/jpg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QBmRXhpZgAATU0AKgAAAAgABAEaAAUAAAABAAAAPgEbAAUAAAABAAAARgEoAAMAAAABAAIAAAExAAIAAAAQAAAATgAAAAAAAABgAAAAAQAAAGAAAAABcGFpbnQubmV0IDQuMC41AP/bAE … [truncated]
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/330.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/330.js` (143 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2)

#### 1. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L4)

```diff
-   45500: (ee, Qe, je) => {
+   45274: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L8-L182` → after: `L8-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L8-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L8-L20) · [Before (L8-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L8-L182)

```diff
-     var le = je(44416),
-       Me = je(44419),
-       ae = je(40942),
-       Re = je(40916),
-       ne = je(40951),
-       Ye = je(44643),
-       re = je(44840),
-       oe = je(44594),
-       Ke = je(44334),
-       ie = je(40920);
-     class Ae {
-       constructor() {
-         this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / … [truncated]
-       }
-       get name() {
-         return "AutoRotation"
- ... (159 more removed lines; see GitHub link above)
+     let Lt = !1
+   },
+   44821: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => rt
+     });
+     var Lt = ht(44827),
+       Rt = ht(44835),
+       At = ht(41258),
+       bt = ht(41225),
+       Ut = ht(41251),
+       Gt = ht(42119),
+       et = ht(44845);
```

#### 3. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L184-L185` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L22-L23) · [Before (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L184-L185)

```diff
-       constructor() {
-         this.onTargetFramingAnimationEndObservable = new ae.e, this._mode = Pe.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1,  … [truncated]
+       get wrapU() {
+         return this._wrapU
```

#### 4. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L187-L188` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L25-L26) · [Before (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L187-L188)

```diff
-       get name() {
-         return "Framing"
+       set wrapU(tt) {
+         this._wrapU = tt
```

#### 5. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L190-L191` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L28-L29) · [Before (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L190-L191)

```diff
-       set mode(ee) {
-         this._mode = ee
+       get wrapV() {
+         return this._wrapV
```

#### 6. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L193-L194` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L31-L32) · [Before (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L193-L194)

```diff
-       get mode() {
-         return this._mode
+       set wrapV(tt) {
+         this._wrapV = tt
```

#### 7. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L196-L197` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L34-L35) · [Before (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L196-L197)

```diff
-       set radiusScale(ee) {
-         this._radiusScale = ee
+       get coordinatesMode() {
+         return 0
```

#### 8. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L199-L200` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L37-L38) · [Before (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L199-L200)

```diff
-       get radiusScale() {
-         return this._radiusScale
+       get isCube() {
+         return !!this._texture && this._texture.isCube
```

#### 9. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L202-L203` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L40-L41) · [Before (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L202-L203)

```diff
-       set positionScale(ee) {
-         this._positionScale = ee
+       set isCube(tt) {
+         this._texture && (this._texture.isCube = tt)
```

#### 10. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L205-L206` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L43-L44) · [Before (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L205-L206)

```diff
-       get positionScale() {
-         return this._positionScale
+       get is3D() {
+         return !!this._texture && this._texture.is3D
```

#### 11. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L208-L209` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L46-L47) · [Before (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L208-L209)

```diff
-       set defaultElevation(ee) {
-         this._defaultElevation = ee
+       set is3D(tt) {
+         this._texture && (this._texture.is3D = tt)
```

#### 12. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L211-L212` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L49-L50) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L211-L212)

```diff
-       get defaultElevation() {
-         return this._defaultElevation
+       get is2DArray() {
+         return !!this._texture && this._texture.is2DArray
```

#### 13. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L214-L215` → after: `L52-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L52-L53) · [Before (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L214-L215)

```diff
-       set elevationReturnTime(ee) {
-         this._elevationReturnTime = ee
+       set is2DArray(tt) {
+         this._texture && (this._texture.is2DArray = tt)
```

#### 14. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L217-L218` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L55-L56) · [Before (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L217-L218)

```diff
-       get elevationReturnTime() {
-         return this._elevationReturnTime
+       getClassName() {
+         return "ThinTexture"
```

#### 15. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L220-L221` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L58-L59) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L220-L221)

```diff
-       set elevationReturnWaitTime(ee) {
-         this._elevationReturnWaitTime = ee
+       static _IsRenderTargetWrapper(tt) {
+         return void 0 !== tt?.shareDepth
```

#### 16. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L223-L265` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L61-L62) · [Before (L223-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L223-L265)

```diff
-       get elevationReturnWaitTime() {
-         return this._elevationReturnWaitTime
-       }
-       set zoomStopsAnimation(ee) {
-         this._zoomStopsAnimation = ee
-       }
-       get zoomStopsAnimation() {
-         return this._zoomStopsAnimation
-       }
-       set framingTime(ee) {
-         this._framingTime = ee
-       }
-       get framingTime() {
-         return this._framingTime
-       }
-       get attachedNode() {
- ... (27 more removed lines; see GitHub link above)
+       constructor(tt) {
+         this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = et.e.Zero(), this._cachedBaseSize = et.e.Zero(), this._initialSamplingMode = 2, this._texture = kt. … [truncated]
```

#### 17. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L267-L272` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L64-L65) · [Before (L267-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L267-L272)

```diff
-       zoomOnMeshHierarchy(ee) {
-         let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         ee.computeWorldMatrix(!0);
-         const le = ee.getHierarchyBoundingVectors(!0);
-         this.zoomOnBoundingInfo(le.min, le.max, Qe, je)
+       isReady() {
+         return 4 === this.delayLoadState ? (this.delayLoad(), !1) : !!this._texture && this._texture.isReady
```

#### 18. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L274-L283` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L67-L69) · [Before (L274-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L274-L283)

```diff
-       zoomOnMeshesHierarchy(ee) {
-         let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         const le = new Re.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
-           Me = new Re.q(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
-         for (let ae = 0; ae < ee.length; ae++) {
-           const Qe = ee[ae].getHierarchyBoundingVectors(!0);
-           Re.q.CheckExtends(Qe.min, le, Me), Re.q.CheckExtends(Qe.max, le, Me)
-         }
-         this.zoomOnBoundingInfo(le, Me, Qe, je)
+       delayLoad() {}
+       getInternalTexture() {
+         return this._texture
```

#### 19. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L285-L308` → after: `L71-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L71-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L71-L74) · [Before (L285-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L285-L308)

```diff
-       zoomOnBoundingInfo(ee, Qe) {
-         let je, le = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-         if (!this._attachedCamera) return !1;
-         const ae = ee.y,
-           ne = ae + (Qe.y - ae) * this._positionScale,
-           Ye = Qe.subtract(ee).scale(.5);
-         if (!isFinite(ne)) return !1;
-         if (le) je = new Re.q(0, ne, 0);
-         else {
-           const Qe = ee.add(Ye);
-           je = new Re.q(Qe.x, ne, Qe.z)
-         }
-         this._vectorTransition || (this._vectorTransition = fe.c.CreateAnimation("target", fe.c.ANIMATIONTYPE_VECTOR3, 60, Pe.EasingFunction)), this._betaIsAnimating = !0;
-         let re = fe.c.TransitionTo("target", je, this._attachedCamera, this._attachedCamera.yE(), 60, this._vectorTransition, this._framingTime);
-         re && this._animatables.push(re);
- ... (8 more removed lines; see GitHub link above)
+       getSize() {
+         if (this._texture) {
+           if (this._texture.width) return this._cachedSize.width = this._texture.width, this._cachedSize.height = this._texture.height, this._cachedSize;
+           if (this._texture._size) return this._cachedSize.width = this._texture._size, this._cachedSize.height = this._texture._size, this._cachedSize
```

#### 20. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L310-L312` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L76) · [Before (L310-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L310-L312)

```diff
-         return this._radiusTransition || (this._radiusTransition = fe.c.CreateAnimation("radius", fe.c.ANIMATIONTYPE_FLOAT, 60, Pe.EasingFunction)), re = fe.c.TransitionTo("radius", oe, this._attachedCamera, this._attachedCamera.yE(), 60, this._radiusTransition, this._framingTime … [truncated]
-           this.stopAllAnimations(), Me && Me(), this._attachedCamera && this._attachedCamera.useInputToRestoreState && this._attachedCamera.storeState()
-         })), re && this._animatables.push(re), !0
+         return this._cachedSize
```

#### 21. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L314-L318` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L78-L79) · [Before (L314-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L314-L318)

```diff
-       _calculateLowerRadiusFromModelBoundingSphere(ee, Qe) {
-         const je = this._attachedCamera;
-         if (!je) return 0;
-         let le = je._calculateLowerRadiusFromModelBoundingSphere(ee, Qe, this._radiusScale);
-         return je.lowerRadiusLimit && this._mode === Pe.IgnoreBoundsSizeMode && (le = le < je.lowerRadiusLimit ? je.lowerRadiusLimit : le), je.upperRadiusLimit && (le = le > je.upperRadiusLimit ? je.upperRadiusLimit : le), le
+       getBaseSize() {
+         return this.isReady() && this._texture ? this._texture._size ? (this._cachedBaseSize.width = this._texture._size, this._cachedBaseSize.height = this._texture._size, this._cachedBaseSize) : (this._cachedBaseSize.width = this._texture.baseWidth, this._cachedBaseSize.height  … [truncated]
```

#### 22. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L320-L331` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L81-L82) · [Before (L320-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L320-L331)

```diff
-       _maintainCameraAboveGround() {
-         if (this._elevationReturnTime < 0) return;
-         const ee = Ke.d.Now - this._lastInteractionTime,
-           Qe = .5 * Math.PI - this._defaultElevation,
-           je = .5 * Math.PI;
-         if (this._attachedCamera && !this._betaIsAnimating && this._attachedCamera.beta > je && ee >= this._elevationReturnWaitTime) {
-           this._betaIsAnimating = !0, this.stopAllAnimations(), this._betaTransition || (this._betaTransition = fe.c.CreateAnimation("beta", fe.c.ANIMATIONTYPE_FLOAT, 60, Pe.EasingFunction));
-           const ee = fe.c.TransitionTo("beta", Qe, this._attachedCamera, this._attachedCamera.yE(), 60, this._betaTransition, this._elevationReturnTime, (() => {
-             this._clearAnimationLocks(), this.stopAllAnimations()
-           }));
-           ee && this._animatables.push(ee)
-         }
+       get samplingMode() {
+         return this._texture ? this._texture.samplingMode : this._initialSamplingMode
```

#### 23. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L333-L334` → after: `L84-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L84-L86) · [Before (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L333-L334)

```diff
-       _clearAnimationLocks() {
-         this._betaIsAnimating = !1
+       updateSamplingMode(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         this._texture && this._engine && this._engine.updateTextureSamplingMode(tt, this._texture, this._texture.generateMipMaps && pt)
```

#### 24. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L336-L337` → after: `L88-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L88-L89) · [Before (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L336-L337)

```diff
-       _applyUserInteraction() {
-         this.isUserIsMoving && (this._lastInteractionTime = Ke.d.Now, this.stopAllAnimations(), this._clearAnimationLocks())
+       releaseInternalTexture() {
+         this._texture && (this._texture.dispose(), this._texture = null)
```

#### 25. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L339-L343` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L91-L92) · [Before (L339-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L339-L343)

```diff
-       stopAllAnimations() {
-         for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0] && (this._animatables[0].onAnimationEnd = null, this._animatables[0].stop()), this._animatables.shift()
-       }
-       get isUserIsMoving() {
-         return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPannin … [truncated]
+       dispose() {
+         this._texture && (this.releaseInternalTexture(), this._engine = null)
```

#### 26. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L346-L753` → after: `L95-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L95-L96) · [Before (L346-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L346-L753)

```diff
-     Pe.EasingFunction = new class extends we {
-       constructor() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
-         super(), this.exponent = ee
-       }
-       easeInCore(ee) {
-         return this.exponent <= 0 ? ee : (Math.exp(this.exponent * ee) - 1) / (Math.exp(this.exponent) - 1)
-       }
-     }, Pe.EasingMode = we.EASINGMODE_EASEINOUT, Pe.IgnoreBoundsSizeMode = 0, Pe.FitFrustumSidesMode = 1;
-     var me = je(44635),
-       pe = je(44632),
-       ce = je(44665),
-       ve = je(44522);
-     let Se = (() => {
-         var ee;
-         let Qe, je = [],
- ... (392 more removed lines; see GitHub link above)
+     var mt, Tt = ht(44854),
+       Ot = ht(44716);
```

#### 27. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L756` → after: `L99-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L99-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L99-L110) · [Before (L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L756)

```diff
-       let Qe, je, ae, ne, Ye, re, oe, Ke, ie, Ae, we, fe = [],
+       let pt, ht, et, mt, Ot, rt, ft, Kt, it, qt, ot, It, Qt, Yt, Bt, Dt, Mt, Ct, jt, lt, Xt, st, dt, Wt, ut, Pt = kt,
+         gt = [],
+         Ft = [],
+         nt = [],
+         vt = [],
+         Zt = [],
+         yt = [],
+         Nt = [],
+         wt = [],
+         xt = [],
+         Ht = [],
+         Vt = [],
```

#### 28. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L777-L784` → after: `L131-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L131-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L131-L298) · [Before (L777-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L777-L784)

```diff
-       return ee = class {
-         constructor() {
-           this.camera = (0, le.k)(this, fe), this.keysUp = (0, le.k)(this, Ne, [38]), this.keysDown = ((0, le.k)(this, Pe), (0, le.k)(this, me, [40])), this.keysLeft = ((0, le.k)(this, pe), (0, le.k)(this, ce, [37])), this.keysRight = ((0, le.k)(this, Se), (0, le.k)(this, he, [39 … [truncated]
-             ctrl: !1,
-             alt: !1
-           }, this._keyboardConditions = {
-             modifiers: this._keyboardModifiers
-           }, this._rotateDirection = new Re.o, this._panDirection = new Re.o
+       return tt = class extends Pt {
+         set hasAlpha(tt) {
+           this._hasAlpha = tt
+         }
+         get hasAlpha() {
+           return this._hasAlpha
+         }
+         set getAlphaFromRGB(tt) {
+           this._getAlphaFromRGB !== tt && (this._getAlphaFromRGB = tt, this._scene && this._scene.markAllMaterialsAsDirty(1, (tt => tt.hasTexture(this))))
+         }
+         get getAlphaFromRGB() {
+           return this._getAlphaFromRGB
+         }
+         set coordinatesIndex(tt) {
+           this._coordinatesIndex !== tt && (this._coordinatesIndex = tt, this._scene && this._scene.markAllMaterialsAsDirty(1, (tt => tt.hasTexture(this))))
+         }
+ ... (152 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L786-L787` → after: `L300-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L300-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L300-L302) · [Before (L786-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L786-L787)

```diff
-         get useAltToZoom() {
-           return this._useAltToZoom
+         _markAllSubMeshesAsTexturesDirty() {
+           const tt = this.bJ();
+           tt && tt.markAllMaterialsAsDirty(1)
```

#### 30. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L789-L790` → after: `L304-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L304-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L304-L325) · [Before (L789-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L789-L790)

```diff
-         set useAltToZoom(ee) {
-           this._useAltToZoom = ee, this._applyUseAltToZoomToInputMap()
+         readPixels() {
+           let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+             pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+             ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+             Lt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
+             Rt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+             At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
+             bt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
+             Ut = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Number.MAX_VALUE,
+             Gt = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Number.MAX_VALUE;
+           if (!this._texture) return null;
+           const et = this._getEngine();
+           if (!et) return null;
+           const kt = this.getSize();
+           let mt = kt.width,
+             Tt = kt.height;
+ ... (6 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L792-L806` → after: `L327-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L327-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L327-L344) · [Before (L792-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L792-L806)

```diff
-         _applyUseAltToZoomToInputMap() {
-           if (!this.camera?.movement) return;
-           const ee = this.camera.movement.input,
-             Qe = ee.getEntry("keyboard", "zoom", {
-               modifiers: {
-                 alt: !0
-               }
-             });
-           !this._useAltToZoom && Qe ? ee.inputMap.splice(ee.inputMap.indexOf(Qe), 1) : this._useAltToZoom && !Qe && ee.addEntry({
-             source: "keyboard",
-             modifiers: {
-               alt: !0
-             },
-             interaction: "zoom"
-           })
+         _readPixelsSync() {
+           let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+             pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+             ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+             Lt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
+             Rt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+           if (!this._texture) return null;
+           const At = this.getSize();
+           let bt = At.width,
+             Ut = At.height;
+           const Gt = this._getEngine();
+           if (!Gt) return null;
+           0 != pt && (bt /= Math.pow(2, pt), Ut /= Math.pow(2, pt), bt = Math.round(bt), Ut = Math.round(Ut));
+           try {
+             return this._texture.isCube ? Gt._readTexturePixelsSync(this._texture, bt, Ut, tt, pt, ht, Lt, Rt) : Gt._readTexturePixelsSync(this._texture, bt, Ut, -1, pt, ht, Lt, Rt)
+           } catch (et) {
+ ... (2 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L808-L822` → after: `L346-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L346-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L346-L350) · [Before (L808-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L808-L822)

```diff
-         attachControl(ee) {
-           ee = ve.f.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.yE(), this._engine = this._scene.Dw(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
-             this._keys.length = 0
-           })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((Qe => {
-             const je = Qe.event;
-             if (!je.metaKey)
-               if (Qe.type === Fe.e.KEYDOWN) {
-                 if (this._ctrlPressed = je.ctrlKey, this._altPressed = je.altKey, -1 !== this.keysUp.indexOf(je.keyCode) || -1 !== this.keysDown.indexOf(je.keyCode) || -1 !== this.keysLeft.indexOf(je.keyCode) || -1 !== this.keysRight.indexOf(je.keyCode) || -1 !== this.keysReset.i … [truncated]
-                   -1 === this._keys.indexOf(je.keyCode) && this._keys.push(je.keyCode), je.preventDefault && (ee || je.preventDefault())
-                 }
-               } else if (-1 !== this.keysUp.indexOf(je.keyCode) || -1 !== this.keysDown.indexOf(je.keyCode) || -1 !== this.keysLeft.indexOf(je.keyCode) || -1 !== this.keysRight.indexOf(je.keyCode) || -1 !== this.keysReset.indexOf(je.keyCode) || -1 !== this.keysZoomIn.indexOf(je.k … [truncated]
-               const Qe = this._keys.indexOf(je.keyCode);
-               Qe >= 0 && this._keys.splice(Qe, 1), je.preventDefault && (ee || je.preventDefault())
-             }
-           })))
+         get _lodTextureHigh() {
+           return this._texture ? this._texture._lodTextureHigh : null
+         }
+         get _lodTextureMid() {
+           return this._texture ? this._texture._lodTextureMid : null
```

#### 33. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L824-L825` → after: `L352-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L352-L353) · [Before (L824-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L824-L825)

```diff
-         detachControl() {
-           this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserv … [truncated]
+         get _lodTextureLow() {
+           return this._texture ? this._texture._lodTextureLow : null
```

#### 34. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L827-L845` → after: `L355-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L355-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L355-L361) · [Before (L827-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L827-L845)

```diff
-         checkInputs() {
-           if (this._onKeyboardObserver) {
-             const ee = this.camera,
-               Qe = ee.movement.input;
-             this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
-             const je = this._rotateDirection.set(0, 0),
-               le = this._panDirection.set(0, 0);
-             let Me = 0,
-               ae = 0;
-             for (let Re = 0; Re < this._keys.length; Re++) {
-               const ne = this._keys[Re];
-               if (this._keyboardConditions.key = ne, -1 === this.keysReset.indexOf(ne)) {
-                 const ee = Qe.resolveInteraction("keyboard", this._keyboardConditions);
-                 if (ee)
-                   if ("pan" === ee.interaction) ae = Math.max(ae, ee.sensitivity ?? 1 / this.panningSensibility), -1 !== this.keysLeft.indexOf(ne) ? le.x -= 1 : -1 !== this.keysRight.indexOf(ne) ? le.x += 1 : -1 !== this.keysUp.indexOf(ne) ? le.y += 1 : -1 !== this.keysDown.index … [truncated]
-                   else if ("zoom" === ee.interaction) {
- ... (3 more removed lines; see GitHub link above)
+         dispose() {
+           if (this._scene) {
+             this._scene.stopAnimation && this._scene.stopAnimation(this), this._scene.removePendingData(this);
+             const tt = this._scene.textures.indexOf(this);
+             if (tt >= 0 && this._scene.textures.splice(tt, 1), this._scene.onTextureRemovedObservable.notifyObservers(this), this._scene = null, this._parentContainer) {
+               const tt = this._parentContainer.textures.indexOf(this);
+               tt > -1 && this._parentContainer.textures.splice(tt, 1), this._parentContainer = null
```

#### 35. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L850-L851` → after: `L366-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L366-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L366-L384) · [Before (L850-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L850-L851)

```diff
-         getClassName() {
-           return "ArcRotateCameraKeyboardMoveInput"
+         serialize() {
+           let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+           if (!this.name && !tt) return null;
+           const pt = Tt.d.Serialize(this);
+           return Tt.d.AppendSerializedAnimations(this, pt), pt
+         }
+         static WhenAllReady(tt, pt) {
+           let ht = tt.length;
+           if (0 !== ht)
+             for (let Lt = 0; Lt < tt.length; Lt++) {
+               const Rt = tt[Lt];
+               if (Rt.isReady()) 0 === --ht && pt();
+               else {
+                 const tt = Rt.onLoadObservable;
+                 tt ? tt.addOnce((() => {
+                   0 === --ht && pt()
+ ... (3 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L853-L854` → after: `L386-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L386-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L386-L387) · [Before (L853-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L853-L854)

```diff
-         getSimpleName() {
-           return "keyboard"
+         static _IsScene(tt) {
+           return "Scene" === tt.getClassName()
```

#### 37. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L857-L858` → after: `L390-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L390-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L390-L481) · [Before (L857-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L857-L858)

```diff
-         const Re = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         Qe = [(0, Me.J)()], je = [(0, Me.J)()], ae = [(0, Me.J)()], ne = [(0, Me.J)()], Ye = [(0, Me.J)()], re = [(0, Me.J)()], oe = [(0, Me.J)()], Ke = [(0, Me.J)()], ie = [(0, Me.J)()], Ae = [(0, Me.J)()], we = [(0, Me.J)()], (0, le.h)(ee, null, we, {
+         const At = "function" === typeof Symbol && Symbol.metadata ? Object.create(Pt[Symbol.metadata] ?? null) : void 0;
+         pt = [(0, Rt.I)()], ht = [(0, Rt.I)()], et = [(0, Rt.I)()], mt = [(0, Rt.I)()], Ot = [(0, Rt.I)("hasAlpha")], rt = [(0, Rt.I)("getAlphaFromRGB")], ft = [(0, Rt.I)()], Kt = [(0, Rt.I)("coordinatesIndex")], it = [(0, Rt.I)()], qt = [(0, Rt.I)("coordinatesMode")], ot = [(0,  … [truncated]
+           kind: "getter",
+           name: "wrapU",
+           static: !1,
+           private: !1,
+           access: {
+             has: tt => "wrapU" in tt,
+             get: tt => tt.wrapU
+           },
+           metadata: At
+         }, null, gt), (0, Lt.h)(tt, null, It, {
+           kind: "getter",
+           name: "wrapV",
+           static: !1,
+           private: !1,
+ ... (76 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L860` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L483) · [Before (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L860)

```diff
-           name: "useAltToZoom",
+           name: "irradianceTexture",
```

#### 39. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L864-L865` → after: `L487-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L487-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L487-L488) · [Before (L864-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L864-L865)

```diff
-             has: ee => "useAltToZoom" in ee,
-             get: ee => ee.useAltToZoom
+             has: tt => "irradianceTexture" in tt,
+             get: tt => tt.irradianceTexture
```

#### 40. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L870` → after: `L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L493) · [Before (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L870)

```diff
-           name: "keysUp",
+           name: "uniqueId",
```

#### 41. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L874-L875` → after: `L497-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L497-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L497-L498) · [Before (L874-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L874-L875)

```diff
-             has: ee => "keysUp" in ee,
-             get: ee => ee.keysUp,
+             has: tt => "uniqueId" in tt,
+             get: tt => tt.uniqueId,
```

#### 42. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L877` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L500) · [Before (L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L877)

```diff
-               ee.keysUp = Qe
+               tt.uniqueId = pt
```

#### 43. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L883` → after: `L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L506) · [Before (L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L883)

```diff
-           name: "keysDown",
+           name: "name",
```

#### 44. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L887-L888` → after: `L510-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L510-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L510-L511) · [Before (L887-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L887-L888)

```diff
-             has: ee => "keysDown" in ee,
-             get: ee => ee.keysDown,
+             has: tt => "name" in tt,
+             get: tt => tt.name,
```

#### 45. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L890` → after: `L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L513) · [Before (L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L890)

```diff
-               ee.keysDown = Qe
+               tt.name = pt
```

#### 46. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L896` → after: `L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L519) · [Before (L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L896)

```diff
-           name: "keysLeft",
+           name: "displayName",
```

#### 47. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L900-L901` → after: `L523-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L523-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L523-L524) · [Before (L900-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L900-L901)

```diff
-             has: ee => "keysLeft" in ee,
-             get: ee => ee.keysLeft,
+             has: tt => "displayName" in tt,
+             get: tt => tt.displayName,
```

#### 48. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L903` → after: `L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L526) · [Before (L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L903)

```diff
-               ee.keysLeft = Qe
+               tt.displayName = pt
```

#### 49. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L909` → after: `L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L532) · [Before (L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L909)

```diff
-           name: "keysRight",
+           name: "metadata",
```

#### 50. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L913-L914` → after: `L536-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L536-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L536-L537) · [Before (L913-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L913-L914)

```diff
-             has: ee => "keysRight" in ee,
-             get: ee => ee.keysRight,
+             has: tt => "metadata" in tt,
+             get: tt => tt.metadata,
```

#### 51. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L916` → after: `L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L539) · [Before (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L916)

```diff
-               ee.keysRight = Qe
+               tt.metadata = pt
```

#### 52. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L922` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L545) · [Before (L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L922)

```diff
-           name: "keysReset",
+           name: "_hasAlpha",
```

#### 53. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L926-L927` → after: `L549-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L549-L550) · [Before (L926-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L926-L927)

```diff
-             has: ee => "keysReset" in ee,
-             get: ee => ee.keysReset,
+             has: tt => "_hasAlpha" in tt,
+             get: tt => tt._hasAlpha,
```

#### 54. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L929` → after: `L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L552) · [Before (L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L929)

```diff
-               ee.keysReset = Qe
+               tt._hasAlpha = pt
```

#### 55. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L935` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L558) · [Before (L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L935)

```diff
-           name: "keysZoomIn",
+           name: "_getAlphaFromRGB",
```

#### 56. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L939-L940` → after: `L562-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L562-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L562-L563) · [Before (L939-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L939-L940)

```diff
-             has: ee => "keysZoomIn" in ee,
-             get: ee => ee.keysZoomIn,
+             has: tt => "_getAlphaFromRGB" in tt,
+             get: tt => tt._getAlphaFromRGB,
```

#### 57. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L942` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L565) · [Before (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L942)

```diff
-               ee.keysZoomIn = Qe
+               tt._getAlphaFromRGB = pt
```

#### 58. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L948` → after: `L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L571) · [Before (L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L948)

```diff
-           name: "keysZoomOut",
+           name: "level",
```

#### 59. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L952-L953` → after: `L575-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L575-L576) · [Before (L952-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L952-L953)

```diff
-             has: ee => "keysZoomOut" in ee,
-             get: ee => ee.keysZoomOut,
+             has: tt => "level" in tt,
+             get: tt => tt.level,
```

#### 60. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L955` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L578) · [Before (L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L955)

```diff
-               ee.keysZoomOut = Qe
+               tt.level = pt
```

#### 61. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L961` → after: `L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L584) · [Before (L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L961)

```diff
-           name: "panningSensibility",
+           name: "_coordinatesIndex",
```

#### 62. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L965-L966` → after: `L588-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L588-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L588-L589) · [Before (L965-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L965-L966)

```diff
-             has: ee => "panningSensibility" in ee,
-             get: ee => ee.panningSensibility,
+             has: tt => "_coordinatesIndex" in tt,
+             get: tt => tt._coordinatesIndex,
```

#### 63. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L968` → after: `L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L591) · [Before (L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L968)

```diff
-               ee.panningSensibility = Qe
+               tt._coordinatesIndex = pt
```

#### 64. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L974` → after: `L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L597) · [Before (L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L974)

```diff
-           name: "zoomingSensibility",
+           name: "optimizeUVAllocation",
```

#### 65. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L978-L979` → after: `L601-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L601-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L601-L602) · [Before (L978-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L978-L979)

```diff
-             has: ee => "zoomingSensibility" in ee,
-             get: ee => ee.zoomingSensibility,
+             has: tt => "optimizeUVAllocation" in tt,
+             get: tt => tt.optimizeUVAllocation,
```

#### 66. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L981` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L604) · [Before (L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L981)

```diff
-               ee.zoomingSensibility = Qe
+               tt.optimizeUVAllocation = pt
```

#### 67. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L987` → after: `L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L610) · [Before (L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L987)

```diff
-           name: "angularSpeed",
+           name: "_coordinatesMode",
```

#### 68. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L991-L992` → after: `L614-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L614-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L614-L615) · [Before (L991-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L991-L992)

```diff
-             has: ee => "angularSpeed" in ee,
-             get: ee => ee.angularSpeed,
+             has: tt => "_coordinatesMode" in tt,
+             get: tt => tt._coordinatesMode,
```

#### 69. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L994` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L617) · [Before (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L994)

```diff
-               ee.angularSpeed = Qe
+               tt._coordinatesMode = pt
```

#### 70. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L998-L1044` → after: `L621-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L621-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L621-L630) · [Before (L998-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L998-L1044)

```diff
-         }, Ce, ye), Re && Object.defineProperty(ee, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: Re
-         })
-       })(), ee
-     })();
-     ce.b.ArcRotateCameraKeyboardMoveInput = ge;
-     var te = je(41618),
-       Be = je(44610);
-     let ze = (() => {
-       var ee;
-       let Qe, je, ae, Ye = [],
-         re = [],
-         Ke = [],
- ... (31 more removed lines; see GitHub link above)
+         }, Lp, Rp), (0, Lt.h)(null, null, Qt, {
+           kind: "field",
+           name: "wrapR",
+           static: !1,
+           private: !1,
+           access: {
+             has: tt => "wrapR" in tt,
+             get: tt => tt.wrapR,
+             set: (tt, pt) => {
+               tt.wrapR = pt
```

#### 71. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1046-L1102` → after: `L632-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L632-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L632-L647) · [Before (L1046-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L1046-L1102)

```diff
-             le && (this.zoomToMouseLocation ? (this._hitPlane || this._updateHitPlane(), this._zoomToMouse(le)) : this.camera.movement.zoomAccumulatedPixels += le), je.preventDefault && (ee || je.preventDefault())
-           }, this._observer = this.camera.yE()._inputManager._addCameraPointerObserver(this._wheel, oe.c.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.yje(0)
-         }
-         detachControl() {
-           this._observer && (this.camera.yE()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
-         }
-         checkInputs() {
-           if (!this.zoomToMouseLocation) return;
-           const ee = this.camera;
-           if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(ee.inertialAlphaOffset) + Math.abs(ee.inertialBetaOffset) + Math.abs(ee.inertialRadiusOffset)) {
-             this._updateHitPlane(), ee.target.addInPlace(this._inertialPanning), ee.radius -= this._zoomToMouseRadiusOffset;
-             const Qe = ee.movement.getFrameIndependentDecay(ee.inertia);
-             this._inertialPanning.scaleInPlace(Qe), this._zoomToMouseRadiusOffset *= Qe, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < ie.c && (this._zoomToMouseRadiusOffset = 0)
-           }
-         }
-         getClassName() {
- ... (41 more removed lines; see GitHub link above)
+           },
+           metadata: At
+         }, Ap, bp), (0, Lt.h)(null, null, Yt, {
+           kind: "field",
+           name: "anisotropicFilteringLevel",
+           static: !1,
+           private: !1,
+           access: {
+             has: tt => "anisotropicFilteringLevel" in tt,
+             get: tt => tt.anisotropicFilteringLevel,
+             set: (tt, pt) => {
+               tt.anisotropicFilteringLevel = pt
+             }
+           },
+           metadata: At
+         }, Up, Gp), (0, Lt.h)(null, null, jt, {
```

#### 72. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1104` → after: `L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L649) · [Before (L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L1104)

```diff
-           name: "wheelPrecision",
+           name: "invertZ",
```

#### 73. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1108-L1109` → after: `L653-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L653-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L653-L654) · [Before (L1108-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L1108-L1109)

```diff
-             has: ee => "wheelPrecision" in ee,
-             get: ee => ee.wheelPrecision,
+             has: tt => "invertZ" in tt,
+             get: tt => tt.invertZ,
```

#### 74. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1111` → after: `L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L656) · [Before (L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L1111)

```diff
-               ee.wheelPrecision = Qe
+               tt.invertZ = pt
```

#### 75. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1117` → after: `L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L662) · [Before (L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L1117)

```diff
-           name: "zoomToMouseLocation",
+           name: "lodLevelInAlpha",
```

#### 76. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1121-L1122` → after: `L666-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L666-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L666-L667) · [Before (L1121-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L1121-L1122)

```diff
-             has: ee => "zoomToMouseLocation" in ee,
-             get: ee => ee.zoomToMouseLocation,
+             has: tt => "lodLevelInAlpha" in tt,
+             get: tt => tt.lodLevelInAlpha,
```

#### 77. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1124` → after: `L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L669) · [Before (L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L1124)

```diff
-               ee.zoomToMouseLocation = Qe
+               tt.lodLevelInAlpha = pt
```

#### 78. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1130` → after: `L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L675) · [Before (L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L1130)

```diff
-           name: "wheelDeltaPercentage",
+           name: "isRenderTarget",
```

#### 79. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1134-L1135` → after: `L679-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L679-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L679-L680) · [Before (L1134-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L1134-L1135)

```diff
-             has: ee => "wheelDeltaPercentage" in ee,
-             get: ee => ee.wheelDeltaPercentage,
+             has: tt => "isRenderTarget" in tt,
+             get: tt => tt.isRenderTarget,
```

#### 80. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1137` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L682) · [Before (L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L1137)

```diff
-               ee.wheelDeltaPercentage = Qe
+               tt.isRenderTarget = pt
```

#### 81. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1147` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L692) · [Before (L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L1147)

```diff
-       })(), ee
+       })(), tt.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, tt
```

#### 82. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1149-L1222` → after: `L694-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L694-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L694-L711) · [Before (L1149-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L1149-L1222)

```diff
-     ce.b.ArcRotateCameraMouseWheelInput = ze;
-     var Le, Te, Ue = je(44307);
-     class qe extends ce.e {
-       constructor(ee) {
-         super(ee)
-       }
-       addMouseWheel() {
-         return this.add(new ze), this
-       }
-       addPointers() {
-         return this.add(new Ge), this
-       }
-       addKeyboard() {
-         return this.add(new ge), this
-       }
-     }(Le = qe.prototype).addVRDeviceOrientation ?? (Le.addVRDeviceOrientation = (0, Ue.k)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (Te = qe.prototype).addGamepad ?? (Te.addGamepad = (0, Ue.k)("ArcRotateCameraInputsManager", "addGamepad"));
- ... (58 more removed lines; see GitHub link above)
+     (mt = rt.prototype).forceSphericalPolynomialsRecompute ?? (mt.forceSphericalPolynomialsRecompute = (0, Ot.j)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(rt.prototype, "sphericalPolynomial") || Object.defineProperty(rt.prototype, "sph … [truncated]
+   },
+   45318: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Qt,
+       d: () => ot
+     });
+     var Lt = ht(44827),
+       Rt = ht(44835),
+       At = ht(41258),
+       bt = ht(41225),
+       Ut = ht(44821),
+       Gt = ht(41278),
+       et = ht(44716),
+       kt = ht(44734),
+       mt = ht(44936),
+ ... (2 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1225` → after: `L714-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L714-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L714-L737) · [Before (L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L1225)

```diff
-       return isNaN(ee) ? Qe : ee
+       let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const Lt = pt.width,
+         Rt = pt.height;
+       if (tt instanceof Float32Array) {
+         let pt = tt.byteLength / tt.BYTES_PER_ELEMENT;
+         const ht = new Uint8Array(pt);
+         for (; --pt >= 0;) {
+           let Lt = tt[pt];
+           Lt < 0 ? Lt = 0 : Lt > 1 && (Lt = 1), ht[pt] = 255 * Lt
+         }
+         tt = ht
+       }
+       const At = document.createElement("canvas");
+       At.width = Lt, At.height = Rt;
+       const bt = At.getContext("2d");
+       if (!bt) return null;
+ ... (8 more added lines; see GitHub link above)
```

#### 84. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1229-L1250` → after: `L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L760) · [Before (L1229-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L1229-L1250)

```diff
-         let Qe, je, Ye, oe, Ke, we, fe, ce, Se, he, Ge, Fe, ge, te, Be, ze, Le, Te, Ue, Je, We, Ce, He, se, be, de, ke, Oe, Xe = pe.h,
-           xe = [],
-           Ee = [],
-           Ve = [],
-           ue = [],
-           Ze = [],
-           De = [],
-           eQ = [],
-           QQ = [],
-           jQ = [],
-           lQ = [],
-           MQ = [],
-           aQ = [],
-           RQ = [],
-           nQ = [],
-           YQ = [],
- ... (6 more removed lines; see GitHub link above)
+         let pt, ht, rt, ot, It, Qt, Yt, Bt, Dt, Mt, Ct, jt, lt, Xt = Ut.c,
```

#### 85. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1254-L1570` → after: `L764-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L764-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L764-L789) · [Before (L1254-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L1254-L1570)

```diff
-           mQ = [],
-           pQ = [],
-           cQ = [],
-           vQ = [],
-           SQ = [],
-           hQ = [],
-           GQ = [],
-           FQ = [],
-           gQ = [],
-           tQ = [],
-           BQ = [],
-           zQ = [],
-           LQ = [],
-           TQ = [],
-           UQ = [],
-           qQ = [],
- ... (301 more removed lines; see GitHub link above)
+           ut = [],
+           Pt = [],
+           gt = [],
+           Ft = [],
+           nt = [],
+           vt = [],
+           Zt = [],
+           yt = [],
+           Nt = [],
+           wt = [],
+           xt = [],
+           Ht = [],
+           Vt = [],
+           ct = [],
+           zt = [],
+           Et = [],
+ ... (10 more added lines; see GitHub link above)
```

#### 86. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1572-L1573` → after: `L791-L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L791-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L791-L792) · [Before (L1572-L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L1572-L1573)

```diff
-           _isSynchronizedViewMatrix() {
-             return !!super._isSynchronizedViewMatrix() && (this._cache.HK.equals(this._getTargetPosition()) && this._cache.alpha === this.alpha && this._cache.beta === this.beta && this._cache.radius === this.radius && this._cache.targetScreenOffset.equals(this.targetScreenOffset … [truncated]
+           get noMipmap() {
+             return this._noMipmap
```

#### 87. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1575-L1581` → after: `L794-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L794-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L794-L795) · [Before (L1575-L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L1575-L1581)

```diff
-           attachControl(ee, Qe) {
-             let je = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
-               le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2;
-             const Me = arguments;
-             Qe = ve.f.BackCompatCameraNoPreventDefault(Me), this._useCtrlForPanning = je, this._panningMouseButton = le, "boolean" === typeof Me[0] && (Me.length > 1 && (this._useCtrlForPanning = Me[1]), Me.length > 2 && (this._panningMouseButton = Me[2])), this.inputs.attachElem … [truncated]
-               this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0
-             }
+           get mimeType() {
+             return this._mimeType
```

#### 88. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1583-L1584` → after: `L797-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L797-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L797-L798) · [Before (L1583-L1584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L1583-L1584)

```diff
-           detachControl() {
-             this.inputs.detachElement(), this._reset && this._reset()
+           set isBlocking(tt) {
+             this._isBlocking = tt
```

#### 89. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1586-L1589` → after: `L800-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L800-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L800-L801) · [Before (L1586-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L1586-L1589)

```diff
-           _applyRotationAndZoomDelta(ee, Qe, je) {
-             const le = this.invertRotation ? -1 : 1;
-             let Me = ee * this._calculateHandednessMultiplier();
-             this.beta < 0 && (Me *= -1), this.alpha += Me * le, this.beta += Qe * le, this.radius -= je
+           get isBlocking() {
+             return this._isBlocking
```

#### 90. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1591-L1608` → after: `L803-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L803-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L803-L804) · [Before (L1591-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L1591-L1608)

```diff
-           _applyPanDelta(ee, Qe) {
-             const je = Re.m.Qf[0].fle(ee, Qe, Qe);
-             if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), je.multiplyInPlace(this.panningAxis), Re.q.TransformNormalToRef(je, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
-               const ee = this.upVector,
-                 Qe = Re.q.CrossToRef(this._transformedDirection, ee, this._transformedDirection);
-               Re.q.CrossToRef(ee, Qe, this._transformedDirection)
-             } else this.panningAxis.y || (this._transformedDirection.y = 0);
-             if (!this._targetHost)
-               if (null !== this.panningDistanceLimit) {
-                 this._transformedDirection.addInPlace(this.HK);
-                 Re.q.DistanceSquared(this._transformedDirection, this.panningOriginTarget) <= this.panningDistanceLimit * this.panningDistanceLimit && this.HK.fC(this._transformedDirection)
-               } else {
-                 if (this.parent) {
-                   const ee = Re.m.Matrix[0];
-                   this.parent.getWorldMatrix().getRotationMatrixToRef(ee), ee.transposeToRef(ee), Re.q.TransformCoordinatesToRef(this._transformedDirection, ee, this._transformedDirection)
-                 }
- ... (2 more removed lines; see GitHub link above)
+           get invertY() {
+             return this._invertY
```

#### 91. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1610-L1647` → after: `L806-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L806-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L806-L842) · [Before (L1610-L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L1610-L1647)

```diff
-           _checkInputs() {
-             if (this._collisionTriggered) return;
-             this.inputs.checkInputs();
-             let ee = !1;
-             this.movement.computeCurrentFrameDeltas();
-             const Qe = this.movement.rotationDeltaCurrentFrame,
-               je = this.movement.zoomDeltaCurrentFrame,
-               le = this.movement.panDeltaCurrentFrame;
-             if (0 === Qe.x && 0 === Qe.y && 0 === je && 0 === le.x && 0 === le.y || (ee = !0, 0 === Qe.x && 0 === Qe.y && 0 === je || this._applyRotationAndZoomDelta(Qe.x, Qe.y, je), 0 === le.x && 0 === le.y || this._applyPanDelta(le.x, le.y)), 0 === this._inertialAlphaOffset &&  … [truncated]
-               this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
-               const Qe = this._panningEpsilon;
-               Math.abs(this.inertialPanningX) < Qe && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < Qe && (this.inertialPanningY = 0), ee = !0
-             }
-             if (ee) this.stopInterpolation();
-             else if (this._isInterpolating) {
-               let ee = !1;
- ... (22 more removed lines; see GitHub link above)
+           constructor(pt, ht, Rt, bt) {
+             let Ut, Gt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : tt.TRILINEAR_SAMPLINGMODE,
+               et = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+               mt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
+               Tt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
+               Ot = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+               rt = arguments.length > 9 ? arguments[9] : void 0,
+               ft = arguments.length > 10 ? arguments[10] : void 0,
+               Kt = arguments.length > 11 ? arguments[11] : void 0,
+               qt = arguments.length > 12 ? arguments[12] : void 0,
+               ot = arguments.length > 13 ? arguments[13] : void 0;
+             super(ht), this.url = ((0, Lt.l)(this, st), (0, Lt.l)(this, dt, null)), this.uOffset = ((0, Lt.l)(this, Wt), (0, Lt.l)(this, ut, 0)), this.vOffset = ((0, Lt.l)(this, Pt), (0, Lt.l)(this, gt, 0)), this.uScale = ((0, Lt.l)(this, Ft), (0, Lt.l)(this, nt, 1)), this.vScale … [truncated]
+             let It = !1,
+               Qt = null,
+               Yt = !0;
+             "object" === typeof Rt && null !== Rt ? (Ut = Rt.noMipmap ?? !1, bt = Rt.invertY ?? !it.d, Gt = Rt.samplingMode ?? tt.TRILINEAR_SAMPLINGMODE, et = Rt.onLoad ?? null, mt = Rt.onError ?? null, Tt = Rt.buffer ?? null, Ot = Rt.deleteBuffer ?? !1, rt = Rt.format, ft = Rt.m … [truncated]
+ ... (21 more added lines; see GitHub link above)
```

#### 92. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1649-L1674` → after: `L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L844) · [Before (L1649-L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L1649-L1674)

```diff
-               this._isInterpolating = ee
-             }
-             this._checkLimits(), super._checkInputs()
-           }
-           _checkLimits() {
-             null === this.lowerBetaLimit || void 0 === this.lowerBetaLimit ? this.allowUpsideDown && this.beta > Math.PI && (this.beta = this.beta - 2 * Math.PI) : this.beta < this.lowerBetaLimit && (this.beta = this.lowerBetaLimit), null === this.upperBetaLimit || void 0 === thi … [truncated]
-           }
-           rebuildAnglesAndRadius() {
-             this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || Re.q.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.ra … [truncated]
-             const ee = this.alpha;
-             var Qe, je;
-             this.alpha = function(ee) {
-               let Qe = Math.PI / 2;
-               return 0 === ee.x && 0 === ee.z || (Qe = Math.acos(ee.x / Math.sqrt(Math.pow(ee.x, 2) + Math.pow(ee.z, 2)))), ee.z < 0 && (Qe = 2 * Math.PI - Qe), Qe
-             }(this._computationVector), this.beta = (Qe = this._computationVector.y, je = this.radius, Math.acos(Qe / je));
-             const le = Math.round((ee - this.alpha) / (2 * Math.PI));
- ... (10 more removed lines; see GitHub link above)
+             else if (Bt && Bt.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = Mt, this._delayedOnError = Ct;
```

#### 93. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1676-L1722` → after: `L846-L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L846-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L846-L851) · [Before (L1676-L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L1676-L1722)

```diff
-               const Qe = ee,
-                 le = this._getTargetPosition();
-               if (le && !je && le.equals(Qe)) return;
-               this._targetHost = null, this.HK = Qe, this._targetBoundingCenter = null, this.onMeshTargetChangedObservable.notifyObservers(null)
-             }
-             le || this.rebuildAnglesAndRadius()
-           }
-           _getViewMatrix() {
-             const ee = Math.cos(this.alpha),
-               Qe = Math.sin(this.alpha),
-               je = Math.cos(this.beta);
-             let le = Math.sin(this.beta);
-             0 === le && (le = 1e-4), 0 === this.radius && (this.radius = 1e-4);
-             const Me = this._getTargetPosition();
-             if (this._computationVector.fle(this.radius * ee * le, this.radius * je, this.radius * Qe * le), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || Re.q.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationV … [truncated]
-               const ee = this.yE().collisionCoordinator;
- ... (31 more removed lines; see GitHub link above)
+               try {
+                 this._texture = Dt.createTexture(this.url, Ut, this._invertY, Bt, Gt, Mt, Ct, this._buffer, void 0, this._format, this._forcedExtension, ft, Kt, qt, It)
+               } catch (jt) {
+                 throw Ct("error loading", jt), jt
+               }
+               Ot && (this._buffer = null)
```

#### 94. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1726-L1737` → after: `L854-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L854-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L854-L888) · [Before (L1726-L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L1726-L1737)

```diff
-           createRigCamera(Qe, je) {
-             let le = 0;
-             switch (this.cameraRigMode) {
-               case me.b.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
-               case me.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
-               case me.b.RIG_MODE_STEREOSCOPIC_OVERUNDER:
-               case me.b.RIG_MODE_STEREOSCOPIC_INTERLACED:
-               case me.b.RIG_MODE_VR:
-                 le = this._cameraRigParams.stereoHalfAngle * (0 === je ? 1 : -1);
-                 break;
-               case me.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
-                 le = this._cameraRigParams.stereoHalfAngle * (0 === je ? -1 : 1)
+           updateURL(tt) {
+             let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+               ht = arguments.length > 2 ? arguments[2] : void 0,
+               Lt = arguments.length > 3 ? arguments[3] : void 0;
+             this.url && (this.releaseInternalTexture(), this.bJ().markAllMaterialsAsDirty(1, (tt => tt.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = tt), this.url = tt, this._buffer = pt, this._forcedExtension = Lt, this.delayLoadState = 4;
+             const Rt = this._delayedOnLoad;
+             this._delayedOnLoad = () => {
+               Rt ? Rt() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), ht && ht()
+             }, this.delayLoad()
+           }
+           delayLoad() {
+             if (4 !== this.delayLoadState) return;
+             const tt = this.bJ();
+             if (!tt) return;
+             let pt = this.url;
+             !pt && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (pt = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(pt, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delay … [truncated]
+ ... (19 more added lines; see GitHub link above)
```

#### 95. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1739-L1751` → after: `L890-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L890-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L890-L894) · [Before (L1739-L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L1739-L1751)

```diff
-             const Me = new ee(Qe, this.alpha + le, this.beta, this.radius, this.HK, this.yE());
-             return Me._cameraRigParams = {}, Me.isRigCamera = !0, Me.rigParent = this, Me.upVector = this.upVector, Me.mode = this.mode, Me.orthoLeft = this.orthoLeft, Me.orthoRight = this.orthoRight, Me.orthoBottom = this.orthoBottom, Me.orthoTop = this.orthoTop, Me
-           }
-           _updateRigCameras() {
-             const ee = this._rigCameras[0],
-               Qe = this._rigCameras[1];
-             switch (ee.beta = Qe.beta = this.beta, this.cameraRigMode) {
-               case me.b.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
-               case me.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
-               case me.b.RIG_MODE_STEREOSCOPIC_OVERUNDER:
-               case me.b.RIG_MODE_STEREOSCOPIC_INTERLACED:
-               case me.b.RIG_MODE_VR:
-                 ee.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle, Qe.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle;
+             this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = bt.c.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = bt.c.Zero());
+             const ht = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
+             switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMo … [truncated]
+               case tt.PLANAR_MODE:
+                 bt.c.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = t … [truncated]
```

#### 96. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1753-L1754` → after: `L896-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L896-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L896-L903) · [Before (L1753-L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L1753-L1754)

```diff
-               case me.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
-                 ee.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle, Qe.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle
+               case tt.PROJECTION_MODE: {
+                 bt.c.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
+                 const tt = pt.getProjectionMatrix();
+                 this._cachedReflectionProjectionMatrixId = tt.updateFlag, tt.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
+                 break
+               }
+               default:
+                 bt.c.IdentityToRef(this._cachedReflectionTextureMatrix)
```

#### 97. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1756` → after: `L905-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L905-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L905-L935) · [Before (L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L1756)

```diff
-             super._updateRigCameras()
+             return ht && pt.markAllMaterialsAsDirty(1, (tt => tt.hasTexture(this))), this._cachedReflectionTextureMatrix
+           }
+           clone() {
+             const pt = {
+               noMipmap: this._noMipmap,
+               invertY: this._invertY,
+               samplingMode: this.samplingMode,
+               onLoad: void 0,
+               onError: void 0,
+               buffer: this._texture ? this._texture._buffer : void 0,
+               deleteBuffer: this._deleteBuffer,
+               format: this.textureFormat,
+               mimeType: this.mimeType,
+               loaderOptions: this._loaderOptions,
+               creationFlags: this._creationFlags,
+               useSRGBBuffer: this._useSRGBBuffer
+ ... (15 more added lines; see GitHub link above)
```

#### 98. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1758-L1767` → after: `L937-L938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L937-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L937-L938) · [Before (L1758-L1767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L1758-L1767)

```diff
-           _calculateLowerRadiusFromModelBoundingSphere(ee, Qe) {
-             let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-             const le = Re.q.Distance(ee, Qe),
-               Me = this.yE().Dw().getAspectRatio(this),
-               ae = Math.tan(this.fov / 2),
-               ne = ae * Me,
-               Ye = .5 * le * je,
-               re = Ye * Math.sqrt(1 + 1 / (ne * ne)),
-               oe = Ye * Math.sqrt(1 + 1 / (ae * ae));
-             return Math.max(re, oe)
+           getClassName() {
+             return "Texture"
```

#### 99. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1770` → after: `L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L941) · [Before (L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L1770)

```diff
-             this.inputs.clear(), super.dispose()
+             super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
```

#### 100. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1772-L1773` → after: `L943-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L943-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L943-L1044) · [Before (L1772-L1773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L1772-L1773)

```diff
-           getClassName() {
-             return "ArcRotateCamera"
+           static Parse(pt, ht, Lt) {
+             if (pt.customType) {
+               const tt = mt.b.Instantiate(pt.customType).Parse(pt, ht, Lt);
+               return pt.samplingMode && tt.updateSamplingMode && tt._samplingMode && tt._samplingMode !== pt.samplingMode && tt.updateSamplingMode(pt.samplingMode), tt
+             }
+             if (pt.isCube && !pt.isRenderTarget) return tt._CubeTextureParser(pt, ht, Lt);
+             const Rt = void 0 !== pt.internalTextureUniqueId;
+             if (!pt.name && !pt.isRenderTarget && !Rt) return null;
+             let At;
+             if (Rt) {
+               const tt = ht.Vr().getLoadedTexturesCache();
+               for (const ht of tt)
+                 if (ht.uniqueId === pt.internalTextureUniqueId) {
+                   At = ht;
+                   break
+                 }
+ ... (86 more added lines; see GitHub link above)
```

#### 101. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1777-L1817` → after: `L1048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L1048) · [Before (L1777-L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L1777-L1817)

```diff
-           Qe = [(0, Me.J)()], je = [(0, Me.J)()], Ye = [(0, Me.J)()], oe = [(0, Me.J)()], Ke = [(0, Me.G)("target")], we = [(0, Me.y)("targetHost")], fe = [(0, Me.J)()], ce = [(0, Me.J)()], Se = [(0, Me.J)()], he = [(0, Me.J)()], Ge = [(0, Me.J)()], Fe = [(0, Me.J)()], ge = [(0,  … [truncated]
-             kind: "getter",
-             name: "inertialAlphaOffset",
-             static: !1,
-             private: !1,
-             access: {
-               has: ee => "inertialAlphaOffset" in ee,
-               get: ee => ee.inertialAlphaOffset
-             },
-             metadata: ae
-           }, null, xe), (0, le.h)(ee, null, ce, {
-             kind: "getter",
-             name: "inertialBetaOffset",
-             static: !1,
-             private: !1,
-             access: {
- ... (25 more removed lines; see GitHub link above)
+           pt = [(0, Rt.I)()], ht = [(0, Rt.I)()], rt = [(0, Rt.I)()], ot = [(0, Rt.I)()], It = [(0, Rt.I)()], Qt = [(0, Rt.I)()], Yt = [(0, Rt.I)()], Bt = [(0, Rt.I)()], Dt = [(0, Rt.I)()], Mt = [(0, Rt.I)()], Ct = [(0, Rt.I)()], jt = [(0, Rt.I)()], lt = [(0, Rt.I)()], (0, Lt.h)( … [truncated]
```

#### 102. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1819` → after: `L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L1050) · [Before (L1819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L1819)

```diff
-             name: "zoomToMouseLocation",
+             name: "isBlocking",
```

#### 103. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1823-L1824` → after: `L1054-L1055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1054-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L1054-L1055) · [Before (L1823-L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L1823-L1824)

```diff
-               has: ee => "zoomToMouseLocation" in ee,
-               get: ee => ee.zoomToMouseLocation
+               has: tt => "isBlocking" in tt,
+               get: tt => tt.isBlocking
```

#### 104. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1829-L1972` → after: `L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L1060) · [Before (L1829-L1972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L1829-L1972)

```diff
-             name: "alpha",
-             static: !1,
-             private: !1,
-             access: {
-               has: ee => "alpha" in ee,
-               get: ee => ee.alpha,
-               set: (ee, Qe) => {
-                 ee.alpha = Qe
-               }
-             },
-             metadata: ae
-           }, Ee, Ve), (0, le.h)(null, null, je, {
-             kind: "field",
-             name: "beta",
-             static: !1,
-             private: !1,
- ... (128 more removed lines; see GitHub link above)
+             name: "url",
```

#### 105. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1976-L1977` → after: `L1064-L1065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1064-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L1064-L1065) · [Before (L1976-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L1976-L1977)

```diff
-               has: ee => "upperRadiusLimit" in ee,
-               get: ee => ee.upperRadiusLimit,
+               has: tt => "url" in tt,
+               get: tt => tt.url,
```

#### 106. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1979` → after: `L1067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L1067) · [Before (L1979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L1979)

```diff
-                 ee.upperRadiusLimit = Qe
+                 tt.url = pt
```

#### 107. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1985` → after: `L1073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L1073) · [Before (L1985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L1985)

```diff
-             name: "lowerTargetYLimit",
+             name: "uOffset",
```

#### 108. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1989-L1990` → after: `L1077-L1078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1077-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L1077-L1078) · [Before (L1989-L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L1989-L1990)

```diff
-               has: ee => "lowerTargetYLimit" in ee,
-               get: ee => ee.lowerTargetYLimit,
+               has: tt => "uOffset" in tt,
+               get: tt => tt.uOffset,
```

#### 109. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1992` → after: `L1080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L1080) · [Before (L1992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L1992)

```diff
-                 ee.lowerTargetYLimit = Qe
+                 tt.uOffset = pt
```

#### 110. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1998` → after: `L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L1086) · [Before (L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L1998)

```diff
-             name: "inertialPanningX",
+             name: "vOffset",
```

#### 111. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L2002-L2003` → after: `L1090-L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1090-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L1090-L1091) · [Before (L2002-L2003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L2002-L2003)

```diff
-               has: ee => "inertialPanningX" in ee,
-               get: ee => ee.inertialPanningX,
+               has: tt => "vOffset" in tt,
+               get: tt => tt.vOffset,
```

#### 112. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L2005` → after: `L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L1093) · [Before (L2005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L2005)

```diff
-                 ee.inertialPanningX = Qe
+                 tt.vOffset = pt
```

#### 113. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L2011` → after: `L1099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L1099) · [Before (L2011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L2011)

```diff
-             name: "inertialPanningY",
+             name: "uScale",
```

#### 114. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L2015-L2016` → after: `L1103-L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1103-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L1103-L1104) · [Before (L2015-L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L2015-L2016)

```diff
-               has: ee => "inertialPanningY" in ee,
-               get: ee => ee.inertialPanningY,
+               has: tt => "uScale" in tt,
+               get: tt => tt.uScale,
```

#### 115. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L2018` → after: `L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L1106) · [Before (L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L2018)

```diff
-                 ee.inertialPanningY = Qe
+                 tt.uScale = pt
```

#### 116. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L2024` → after: `L1112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L1112) · [Before (L2024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L2024)

```diff
-             name: "pinchToPanMaxDistance",
+             name: "vScale",
```

#### 117. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L2028-L2029` → after: `L1116-L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1116-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L1116-L1117) · [Before (L2028-L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L2028-L2029)

```diff
-               has: ee => "pinchToPanMaxDistance" in ee,
-               get: ee => ee.pinchToPanMaxDistance,
+               has: tt => "vScale" in tt,
+               get: tt => tt.vScale,
```

#### 118. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L2031` → after: `L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L1119) · [Before (L2031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L2031)

```diff
-                 ee.pinchToPanMaxDistance = Qe
+                 tt.vScale = pt
```

#### 119. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L2037` → after: `L1125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L1125) · [Before (L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L2037)

```diff
-             name: "panningDistanceLimit",
+             name: "uAng",
```

#### 120. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L2041-L2042` → after: `L1129-L1130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1129-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L1129-L1130) · [Before (L2041-L2042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L2041-L2042)

```diff
-               has: ee => "panningDistanceLimit" in ee,
-               get: ee => ee.panningDistanceLimit,
+               has: tt => "uAng" in tt,
+               get: tt => tt.uAng,
```

#### 121. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L2044` → after: `L1132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L1132) · [Before (L2044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L2044)

```diff
-                 ee.panningDistanceLimit = Qe
+                 tt.uAng = pt
```

#### 122. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L2050` → after: `L1138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L1138) · [Before (L2050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L2050)

```diff
-             name: "panningOriginTarget",
+             name: "vAng",
```

#### 123. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L2054-L2055` → after: `L1142-L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1142-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L1142-L1143) · [Before (L2054-L2055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L2054-L2055)

```diff
-               has: ee => "panningOriginTarget" in ee,
-               get: ee => ee.panningOriginTarget,
+               has: tt => "vAng" in tt,
+               get: tt => tt.vAng,
```

#### 124. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L2057` → after: `L1145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L1145) · [Before (L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L2057)

```diff
-                 ee.panningOriginTarget = Qe
+                 tt.vAng = pt
```

#### 125. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L2063` → after: `L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L1151) · [Before (L2063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L2063)

```diff
-             name: "zoomOnFactor",
+             name: "wAng",
```

#### 126. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L2067-L2068` → after: `L1155-L1156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1155-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L1155-L1156) · [Before (L2067-L2068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L2067-L2068)

```diff
-               has: ee => "zoomOnFactor" in ee,
-               get: ee => ee.zoomOnFactor,
+               has: tt => "wAng" in tt,
+               get: tt => tt.wAng,
```

#### 127. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L2070` → after: `L1158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L1158) · [Before (L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L2070)

```diff
-                 ee.zoomOnFactor = Qe
+                 tt.wAng = pt
```

#### 128. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L2076` → after: `L1164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L1164) · [Before (L2076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L2076)

```diff
-             name: "targetScreenOffset",
+             name: "uRotationCenter",
```

#### 129. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L2080-L2081` → after: `L1168-L1169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1168-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L1168-L1169) · [Before (L2080-L2081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L2080-L2081)

```diff
-               has: ee => "targetScreenOffset" in ee,
-               get: ee => ee.targetScreenOffset,
+               has: tt => "uRotationCenter" in tt,
+               get: tt => tt.uRotationCenter,
```

#### 130. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L2083` → after: `L1171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L1171) · [Before (L2083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L2083)

```diff
-                 ee.targetScreenOffset = Qe
+                 tt.uRotationCenter = pt
```

#### 131. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L2089` → after: `L1177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L1177) · [Before (L2089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L2089)

```diff
-             name: "allowUpsideDown",
+             name: "vRotationCenter",
```

#### 132. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L2093-L2094` → after: `L1181-L1182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1181-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L1181-L1182) · [Before (L2093-L2094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L2093-L2094)

```diff
-               has: ee => "allowUpsideDown" in ee,
-               get: ee => ee.allowUpsideDown,
+               has: tt => "vRotationCenter" in tt,
+               get: tt => tt.vRotationCenter,
```

#### 133. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L2096` → after: `L1184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L1184) · [Before (L2096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L2096)

```diff
-                 ee.allowUpsideDown = Qe
+                 tt.vRotationCenter = pt
```

#### 134. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L2102` → after: `L1190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L1190) · [Before (L2102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L2102)

```diff
-             name: "useInputToRestoreState",
+             name: "wRotationCenter",
```

#### 135. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L2106-L2107` → after: `L1194-L1195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1194-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L1194-L1195) · [Before (L2106-L2107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L2106-L2107)

```diff
-               has: ee => "useInputToRestoreState" in ee,
-               get: ee => ee.useInputToRestoreState,
+               has: tt => "wRotationCenter" in tt,
+               get: tt => tt.wRotationCenter,
```

#### 136. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L2109` → after: `L1197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L1197) · [Before (L2109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L2109)

```diff
-                 ee.useInputToRestoreState = Qe
+                 tt.wRotationCenter = pt
```

#### 137. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L2115` → after: `L1203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L1203) · [Before (L2115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L2115)

```diff
-             name: "restoreStateInterpolationFactor",
+             name: "homogeneousRotationInUVTransform",
```

#### 138. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L2119-L2120` → after: `L1207-L1208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1207-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L1207-L1208) · [Before (L2119-L2120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L2119-L2120)

```diff
-               has: ee => "restoreStateInterpolationFactor" in ee,
-               get: ee => ee.restoreStateInterpolationFactor,
+               has: tt => "homogeneousRotationInUVTransform" in tt,
+               get: tt => tt.homogeneousRotationInUVTransform,
```

#### 139. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L2122` → after: `L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L1210) · [Before (L2122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L2122)

```diff
-                 ee.restoreStateInterpolationFactor = Qe
+                 tt.homogeneousRotationInUVTransform = pt
```

#### 140. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L2132` → after: `L1220-L1226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1220-L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L1220-L1226) · [Before (L2132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L2132)

```diff
-         })(), ee
+         })(), tt.SerializeBuffers = !0, tt.ForceSerializeBuffers = !1, tt.OnTextureLoadErrorObservable = new At.c, tt._SerializeInternalTextureUniqueId = !1, tt._CubeTextureParser = (tt, pt, ht) => {
+           throw (0, et.k)("CubeTexture")
+         }, tt._CreateMirror = (tt, pt, ht, Lt) => {
+           throw (0, et.k)("MirrorTexture")
+         }, tt._CreateRenderTargetTexture = (tt, pt, ht, Lt, Rt) => {
+           throw (0, et.k)("RenderTargetTexture")
+         }, tt.NEAREST_SAMPLINGMODE = 1, tt.NEAREST_NEAREST_MIPLINEAR = 8, tt.BILINEAR_SAMPLINGMODE = 2, tt.LINEAR_LINEAR_MIPNEAREST = 11, tt.TRILINEAR_SAMPLINGMODE = 3, tt.LINEAR_LINEAR_MIPLINEAR = 3, tt.NEAREST_NEAREST_MIPNEAREST = 4, tt.NEAREST_LINEAR_MIPNEAREST = 5, tt.NEAREST … [truncated]
```

#### 141. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L2135-L2142` → after: `L1229-L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1229-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L1229-L1232) · [Before (L2135-L2142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L2135-L2142)

```diff
-     se || (se = !0, Ye.b.AddNodeConstructor("ArcRotateCamera", ((ee, Qe) => () => new He(ee, 0, 0, 1, Re.q.Zero(), Qe))), (0, Je.e)("BABYLON.ArcRotateCamera", He))
-   },
-   44667: (ee, Qe, je) => {
-     je.d(Qe, {
-       d: () => le.c
-     });
-     var le = je(44675);
-     (0, le.e)()
+ 
+     function Qt() {
+       It || (It = !0, (0, Gt.e)("BABYLON.Texture", ot), qt.d._TextureParser = ot.Parse)
+     }
```

#### 142. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L2144` → after: `L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L1234) · [Before (L2144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L2144)

```diff
-   44675: (ee, Qe, je) => {
+   44845: (tt, pt, ht) => {
```

#### 143. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L2149-L2235` → after: `L1238-L1289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1238-L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/330.js#L1238-L1289) · [Before (L2149-L2235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/330.js#L2149-L2235)

```diff
-     var le = je(44416),
-       Me = je(44419),
-       ae = je(40916),
-       Re = je(41046),
-       ne = je(44679),
-       Ye = je(44643),
-       re = je(40959);
-     let oe = (() => {
-         var ee;
-         let Qe, je, Ye = ne.b,
-           re = [],
-           oe = [],
-           Ke = [],
-           ie = [];
-         return ee = class extends Ye {
-           constructor(ee, Qe, je, Me) {
- ... (71 more removed lines; see GitHub link above)
+     class Lt {
+       constructor(tt, pt) {
+         this.width = tt, this.height = pt
+       }
+       toString() {
+         return `{W: ${this.width}, H: ${this.height}}`
+       }
+       getClassName() {
+         return "Size"
+       }
+       getHashCode() {
+         let tt = 0 | this.width;
+         return tt = 397 * tt ^ this.height, tt
+       }
+       Jw(tt) {
+         this.width = tt.width, this.height = tt.height
+ ... (36 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/331.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/331.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430)

#### 1. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L4)

```diff
-   44826: (ee, Qe, je) => {
+   45069: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L6-L83` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L6) · [Before (L6-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L6-L83)

```diff
-       e: () => Me
-     });
-     var le = je(44424);
- 
-     function Me(ee) {
-       return class extends ee {
-         constructor() {
-           super(...arguments);
-           const ee = new.target;
-           if (!ee[Symbol.metadata]) {
-             const Qe = Object.getPrototypeOf(ee)?.[Symbol.metadata];
-             ee[Symbol.metadata] = Qe ? Object.create(Qe) : {}
-           }
-           const Qe = (0, le.c)(ee[Symbol.metadata]);
-           Qe._imageProcessingConfiguration || (Qe._imageProcessingConfiguration = {
-             type: 9,
- ... (62 more removed lines; see GitHub link above)
+       e: () => bt,
```

#### 3. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L86-L299` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L9-L12) · [Before (L86-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L86-L299)

```diff
-     var le = je(44701);
- 
-     function Me(ee) {
-       return class extends ee {
-         constructor() {
-           super(...arguments), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING … [truncated]
-         }
-       }
-     }
-     class ae extends le.b {
-       constructor() {
-         super(), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this. … [truncated]
-       }
-     }
-   },
-   44778: (ee, Qe, je) => {
- ... (198 more removed lines; see GitHub link above)
+     var Lt = ht(42964),
+       Rt = ht(44854),
+       At = ht(45044),
+       bt = {};
```

#### 4. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L302-L337` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L15) · [Before (L302-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L302-L337)

```diff
-         if (this.VERTEXOUTPUT_INVARIANT = !1, this._keys = [], this._isDirty = !0, this._areLightsDirty = !0, this._areLightsDisposed = !1, this._areAttributesDirty = !0, this._areTexturesDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, … [truncated]
-           for (const Qe in ee) Object.prototype.hasOwnProperty.call(ee, Qe) && this._setDefaultValue(Qe)
-       }
-       get isDirty() {
-         return this._isDirty
-       }
-       markAsProcessed() {
-         this._isDirty = !1, this._areAttributesDirty = !1, this._areTexturesDirty = !1, this._areFresnelDirty = !1, this._areLightsDirty = !1, this._areLightsDisposed = !1, this._areMiscDirty = !1, this._arePrePassDirty = !1, this._areImageProcessingDirty = !1
-       }
-       markAsUnprocessed() {
-         this._isDirty = !0
-       }
-       markAllAsDirty() {
-         this._areTexturesDirty = !0, this._areAttributesDirty = !0, this._areLightsDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, this._areImageProcessingDirty = !0, this._isDirty = !0
-       }
-       markAsImageProcessingDirty() {
- ... (20 more removed lines; see GitHub link above)
+         this.attachedToElement = !1, this.attached = {}, this.camera = tt, this.checkInputs = () => {}
```

#### 5. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L339-L343` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L17-L19) · [Before (L339-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L339-L343)

```diff
-       rebuild() {
-         this._keys.length = 0;
-         for (const ee of Object.keys(this)) "_" !== ee[0] && this._keys.push(ee);
-         if (this._externalProperties)
-           for (const ee in this._externalProperties) - 1 === this._keys.indexOf(ee) && this._keys.push(ee)
+       add(tt) {
+         const pt = tt.getSimpleName();
+         this.attached[pt] ? Lt.c.Warn("camera input of type " + pt + " already exists on camera") : (this.attached[pt] = tt, tt.camera = this.camera, tt.checkInputs && (this.checkInputs = this._addCheckInputs(tt.checkInputs.bind(tt))), this.attachedToElement && tt.attachControl(t … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L345-L349` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L21-L24) · [Before (L345-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L345-L349)

```diff
-       isEqual(ee) {
-         if (this._keys.length !== ee._keys.length) return !1;
-         for (let Qe = 0; Qe < this._keys.length; Qe++) {
-           const je = this._keys[Qe];
-           if (this[je] !== ee[je]) return !1
+       remove(tt) {
+         for (const pt in this.attached) {
+           const ht = this.attached[pt];
+           if (ht === tt) return ht.detachControl(), ht.camera = null, delete this.attached[pt], void this.rebuildInputCheck()
```

#### 7. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L363-L374` → after: `L27-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L27-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L27-L30) · [Before (L363-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L363-L374)

```diff
-       _setDefaultValue(ee) {
-         const Qe = this._externalProperties?.[ee]?.type ?? typeof this[ee],
-           je = this._externalProperties?.[ee]?.default;
-         switch (Qe) {
-           case "number":
-             this[ee] = je ?? 0;
-             break;
-           case "string":
-             this[ee] = je ?? "";
-             break;
-           default:
-             this[ee] = je ?? !1
+       removeByType(tt) {
+         for (const pt in this.attached) {
+           const ht = this.attached[pt];
+           ht.getClassName() === tt && (ht.detachControl(), ht.camera = null, delete this.attached[pt], this.rebuildInputCheck())
```

#### 8. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L377-L389` → after: `L33-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L33-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L33-L36) · [Before (L377-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L377-L389)

```diff
-       toString() {
-         let ee = "";
-         for (let Qe = 0; Qe < this._keys.length; Qe++) {
-           const je = this._keys[Qe],
-             le = this[je];
-           switch (typeof le) {
-             case "number":
-             case "string":
-               ee += "#define " + je + " " + le + "\n";
-               break;
-             default:
-               le && (ee += "#define " + je + "\n")
-           }
+       _addCheckInputs(tt) {
+         const pt = this.checkInputs;
+         return () => {
+           pt(), tt()
```

#### 9. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L434-L435` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L39-L40) · [Before (L434-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L434-L435)

```diff
-       static GetConfiguration(ee) {
-         return ne._Configurations[ee]
+       attachInput(tt) {
+         this.attachedToElement && tt.attachControl(this.noPreventDefault)
```

#### 10. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L437-L443` → after: `L42-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L42-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L42-L46) · [Before (L437-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L437-L443)

```diff
-       static _PrepareConfiguration(ee, Qe, je) {
-         const le = ne._Configurations[ee];
-         le._attachments = Qe, le._colorAttachments = je, le._mrtCount = Qe.length;
-         let Me = "#define PREPASS\n";
-         for (const ae of ne.GeometryTextureDescriptions) {
-           const ee = le.defines[ae.defineIndex];
-           void 0 !== ee && (Me += `#define ${ae.define}\n#define ${ae.defineIndex} ${ee}\n`)
+       attachElement() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (!this.attachedToElement) {
+           tt = !At.c.ForceAttachControlToAlwaysPreventDefault && tt, this.attachedToElement = !0, this.noPreventDefault = tt;
+           for (const pt in this.attached) this.attached[pt].attachControl(tt)
```

#### 11. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L459-L495` → after: `L49-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L49-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L49-L52) · [Before (L459-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L459-L495)

```diff
-       static _BindColorAttachments(ee) {
-         const Qe = ne._Configurations[ee.currentRenderPassId];
-         return !Qe?._colorAttachments || (ee.bindAttachments(Qe._colorAttachments), void 0 !== Qe.defines.PREPASS_COLOR_INDEX)
-       }
-       static _IsColorAttachmentEnabled(ee) {
-         const Qe = ne._Configurations[ee.currentRenderPassId];
-         return !Qe?._colorAttachments || void 0 !== Qe.defines.PREPASS_COLOR_INDEX
-       }
-       static _BindZeroAlphaDiscard(ee, Qe) {
-         const je = ne._Configurations[ee.currentRenderPassId];
-         if (!je) return;
-         const le = ee.getAlphaMode(),
-           Me = void 0 === je.defines.PREPASS_COLOR_INDEX || 2 === le || 1 === le || 17 === le;
-         Qe.setFloat("geometryZeroAlphaDiscard", Me ? 1 : 0)
-       }
-       static AddUniformsAndSamplers(ee, Qe) {
- ... (21 more removed lines; see GitHub link above)
+       detachElement() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         for (const pt in this.attached) this.attached[pt].detachControl(), tt && (this.attached[pt].camera = null);
+         this.attachedToElement = !1
```

#### 12. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L497-L522` → after: `L54-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L54-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L54-L58) · [Before (L497-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L497-L522)

```diff
-       static Bind(ee, Qe, je, le, Me) {
-         const Ye = ne._Configurations[ee];
-         if (!Ye) return;
-         const re = je.yE(),
-           oe = re.Dw();
-         if (Ye.reverseCulling && oe.setStateCullFaceType(re._mirroredCameraPosition ? Me.cullBackFaces : !Me.cullBackFaces), void 0 !== Ye.defines.PREPASS_OBJECT_ID_INDEX) {
-           const ee = Ye.objectIdIsRedFormat ? 255 : 16777215;
-           let le = je.uniqueId;
-           if (Ye.objectIdProvider) le = ae(je, Ye.objectIdProvider, ee);
-           else if (le > ee) throw new Error(`Invalid geometry object ID ${le} for mesh "${je.name}". Object IDs must be integers between 0 and 0x${ee.toString(16).toUpperCase()}.`);
-           Qe.setFloat("objectId", le)
-         }
-         if (void 0 !== Ye.defines.PREPASS_MESH_BLEND_TAG_INDEX) {
-           const ee = Ye.meshBlendTagProvider ? Re(je, Ye.meshBlendTagProvider) : je.meshBlendingTag;
-           Qe.setInt("meshBlendTag", ee)
-         }
- ... (10 more removed lines; see GitHub link above)
+       rebuildInputCheck() {
+         this.checkInputs = () => {};
+         for (const tt in this.attached) {
+           const pt = this.attached[tt];
+           pt.checkInputs && (this.checkInputs = this._addCheckInputs(pt.checkInputs.bind(pt)))
```

#### 13. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L525-L642` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L61-L62) · [Before (L525-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L525-L642)

```diff
-     }
-     ne.GeometryTextureDescriptions = [{
-       type: 0,
-       name: "IrradianceLegacy",
-       clearType: 0,
-       define: "PREPASS_IRRADIANCE_LEGACY",
-       defineIndex: "PREPASS_IRRADIANCE_LEGACY_INDEX"
-     }, {
-       type: 1,
-       name: "WorldPosition",
-       clearType: 0,
-       define: "PREPASS_POSITION",
-       defineIndex: "PREPASS_POSITION_INDEX"
-     }, {
-       type: 2,
-       name: "Velocity",
- ... (102 more removed lines; see GitHub link above)
+       clear() {
+         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
```

#### 14. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L644-L649` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L64) · [Before (L644-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L644-L649)

```diff
-       _addPlugin(ee) {
-         for (let le = 0; le < this._plugins.length; ++le)
-           if (this._plugins[le].name === ee.name) return !1;
-         if (this._material._uniformBufferLayoutBuilt && (this._material.resetDrawCache(), this._material._createUniformBuffer()), !ee.isCompatible(this._material.shaderLanguage)) throw `The plugin "${ee.name}" can't be added to the material "${this._material.name}" because the pl … [truncated]
-         const Qe = ee.getClassName();
-         Ye._MaterialPluginClassToMainDefine[Qe] || (Ye._MaterialPluginClassToMainDefine[Qe] = "MATERIALPLUGIN_" + ++Ye._MaterialPluginCounter), this._material._callbackPluginEventGeneric = (ee, Qe) => this._handlePluginEvent(ee, Qe), this._plugins.push(ee), this._plugins.sort(((e … [truncated]
+       serialize(tt) {
```

#### 15. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L651-L756` → after: `L66-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L66-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L66-L82) · [Before (L651-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L651-L756)

```diff
-         je[Ye._MaterialPluginClassToMainDefine[Qe]] = {
-           type: "boolean",
-           default: !0
-         };
-         for (const le of this._plugins) le.collectDefines(je), this._collectPointNames("vertex", le.getCustomCode("vertex", this._material.shaderLanguage)), this._collectPointNames("fragment", le.getCustomCode("fragment", this._material.shaderLanguage));
-         return this._defineNamesFromPlugins = je, !0
-       }
-       _activatePlugin(ee) {
-         -1 === this._activePlugins.indexOf(ee) && (this._activePlugins.push(ee), this._activePlugins.sort(((ee, Qe) => ee.priority - Qe.priority)), this._material._callbackPluginEventIsReadyForSubMesh = this._handlePluginEventIsReadyForSubMesh.bind(this), this._material._callback … [truncated]
-       }
-       getPlugin(ee) {
-         for (let Qe = 0; Qe < this._plugins.length; ++Qe)
-           if (this._plugins[Qe].name === ee) return this._plugins[Qe];
-         return null
-       }
-       _handlePluginEventIsReadyForSubMesh(ee) {
- ... (90 more removed lines; see GitHub link above)
+         for (const ht in this.attached) {
+           const tt = this.attached[ht],
+             Lt = Rt.d.Serialize(tt);
+           pt[tt.getClassName()] = Lt
+         }
+         tt.inputsmgr = pt
+       }
+       parse(tt) {
+         const pt = tt.inputsmgr;
+         if (pt) {
+           this.clear();
+           for (const tt in pt) {
+             const ht = bt[tt];
+             if (ht) {
+               const Lt = pt[tt],
+                 At = Rt.d.Parse((() => new ht), Lt, null);
+ ... (1 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L760-L792` → after: `L85-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L85-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L85-L90) · [Before (L760-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L760-L792)

```diff
-         }
-       }
-       _collectPointNames(ee, Qe) {
-         if (Qe)
-           for (const je in Qe) this._codeInjectionPoints[ee] || (this._codeInjectionPoints[ee] = {}), this._codeInjectionPoints[ee][je] = !0
-       }
-       _injectCustomCode(ee, Qe) {
-         return (je, le) => {
-           Qe && (le = Qe(je, le)), this._uboDeclaration && (le = le.replace("#define ADDITIONAL_UBO_DECLARATION", this._uboDeclaration)), this._vertexDeclaration && (le = le.replace("#define ADDITIONAL_VERTEX_DECLARATION", this._vertexDeclaration)), this._fragmentDeclaration && ( … [truncated]
-           const Me = this._codeInjectionPoints?.[je];
-           if (!Me) return le;
-           let Ye = null;
-           for (let Qe in Me) {
-             let Me = "";
-             for (const le of this._activePlugins) {
-               const ne = this._material.shaderLanguage;
- ... (17 more removed lines; see GitHub link above)
+         } else
+           for (const ht in this.attached) {
+             const pt = bt[this.attached[ht].getClassName()];
+             if (pt) {
+               const Lt = Rt.d.Parse((() => new pt), tt, null);
+               this.remove(this.attached[ht]), this.add(Lt)
```

#### 17. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L821-L830` → after: `L95-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L95-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L95-L115) · [Before (L821-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L821-L830)

```diff
-     Ye._MaterialPluginClassToMainDefine = {}, Ye._MaterialPluginCounter = 0;
- 
-     function re(ee, Qe) {
-       return ee.replace(/\$(\d+)/g, ((ee, je) => {
-         const le = Number(je);
-         return le < Qe.length ? Qe[le] : ""
-       }))
-     }
-     var oe = je(44441),
-       Ke = je(40959);
+   },
+   45931: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => ot
+     });
+     var Lt = ht(44827),
+       Rt = ht(44835),
+       At = ht(44734),
+       bt = ht(41225),
+       Ut = ht(44821),
+       Gt = ht(45318),
+       et = ht(41278),
+       kt = ht(41258),
+       mt = ht(44854),
+       Tt = ht(44681),
+       Ot = ht(42964),
+ ... (5 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L833` → after: `L118-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L118-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L118-L126) · [Before (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L833)

```diff
-         let Qe, je, ae, Re, ne = [],
+         let pt, ht, et, ot, It, Qt, Yt, Bt, Dt, Mt = Ut.c,
+           Ct = [],
+           jt = [],
+           lt = [],
+           Xt = [],
+           st = [],
+           dt = [],
+           Wt = [],
+           ut = [],
```

#### 19. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L841-L877` → after: `L134-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L134-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L134-L139) · [Before (L841-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L841-L877)

```diff
-         return ee = class {
-           isCompatible(ee) {
-             return 0 === ee
-           }
-           _enable(ee) {
-             ee && this._pluginManager._activatePlugin(this)
-           }
-           constructor(ee, Qe, je, Me) {
-             let ae = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
-               Re = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-               oe = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-             this.name = (0, le.k)(this, ne, void 0), this.priority = ((0, le.k)(this, re), (0, le.k)(this, Ke, 500)), this.resolveIncludes = ((0, le.k)(this, ie), (0, le.k)(this, Ae, !1)), this.registerForExtraEvents = ((0, le.k)(this, we), (0, le.k)(this, fe, !1)), this.doNotSer … [truncated]
-               ee.pluginManager = void 0
-             }))), this._pluginDefineNames = Me, this._pluginManager = ee.pluginManager, ae && this._pluginManager._addPlugin(this), Re && this._enable(!0), this.markAllDefinesAsDirty = ee._dirtyCallbacks[127]
-           }
-           getClassName() {
- ... (21 more removed lines; see GitHub link above)
+         return tt = class extends Mt {
+           set boundingBoxSize(tt) {
+             if (this._boundingBoxSize && this._boundingBoxSize.equals(tt)) return;
+             this._boundingBoxSize = tt;
+             const pt = this.bJ();
+             pt && pt.markAllMaterialsAsDirty(1)
```

#### 20. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L879-L882` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L141-L142) · [Before (L879-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L879-L882)

```diff
-           prepareDefinesBeforeAttributes(ee, Qe, je) {}
-           prepareDefines(ee, Qe, je) {}
-           hasTexture(ee) {
-             return !1
+           get boundingBoxSize() {
+             return this._boundingBoxSize
```

#### 21. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L884-L885` → after: `L144-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L144-L145) · [Before (L884-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L884-L885)

```diff
-           hasRenderTargetTextures() {
-             return !1
+           set rotationY(tt) {
+             this._rotationY = tt, this.setReflectionTextureMatrix(bt.c.RotationY(this._rotationY))
```

#### 22. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L887-L891` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L147-L148) · [Before (L887-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L887-L891)

```diff
-           fillRenderTargetTextures(ee) {}
-           getActiveTextures(ee) {}
-           getAnimatables(ee) {}
-           addFallbacks(ee, Qe, je) {
-             return je
+           get rotationY() {
+             return this._rotationY
```

#### 23. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L893-L897` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L150-L151) · [Before (L893-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L893-L897)

```diff
-           getSamplers(ee) {}
-           getAttributes(ee, Qe, je) {}
-           getUniformBuffersNames(ee) {}
-           getUniforms() {
-             return {}
+           get noMipmap() {
+             return this._noMipmap
```

#### 24. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L899-L900` → after: `L153-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L153-L154) · [Before (L899-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L899-L900)

```diff
-           copyTo(ee) {
-             oe.c.Clone((() => ee), this)
+           get forcedExtension() {
+             return this._forcedExtension
```

#### 25. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L902-L903` → after: `L156-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L156-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L156-L243) · [Before (L902-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L902-L903)

```diff
-           serialize() {
-             return oe.c.Serialize(this)
+           constructor(tt, pt) {
+             let ht, Rt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+               At = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+               Ut = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+               et = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+               mt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
+               ot = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
+               It = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+               Qt = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
+               Yt = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
+               Bt = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
+               Dt = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
+               Mt = arguments.length > 13 ? arguments[13] : void 0,
+               Nt = arguments.length > 14 ? arguments[14] : void 0;
+             super(pt), this._delayedOnLoad = (0, Lt.l)(this, Ct), this.onLoadObservable = new kt.c, this.url = (0, Lt.l)(this, jt, void 0), this.boundingBoxPosition = ((0, Lt.l)(this, lt), (0, Lt.l)(this, Xt, bt.s.Zero())), this._boundingBoxSize = (0, Lt.l)(this, st), this._rotat … [truncated]
+               let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+ ... (72 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L905-L906` → after: `L245-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L245-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L245-L311) · [Before (L905-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L905-L906)

```diff
-           parse(ee, Qe, je) {
-             oe.c.Parse((() => this), ee, Qe, je)
+           getClassName() {
+             return "CubeTexture"
+           }
+           updateURL(tt) {
+             let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+               ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+               Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+               Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+               At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+               bt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+               Ut = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
+               Gt = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
+             this.name && !this.name.startsWith("data:") || (this.name = tt), this.url = tt, pt && (this._forcedExtension = pt);
+             const et = tt.lastIndexOf("."),
+               kt = pt || (et > -1 ? tt.substring(et).toLowerCase() : ""),
+               mt = 0 === kt.indexOf(".dds"),
+ ... (51 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L909-L910` → after: `L314-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L314-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L314-L376) · [Before (L909-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L909-L910)

```diff
-           const Ye = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-           Qe = [(0, Me.J)()], je = [(0, Me.J)()], ae = [(0, Me.J)()], Re = [(0, Me.J)()], (0, le.h)(null, null, Qe, {
+           const At = "function" === typeof Symbol && Symbol.metadata ? Object.create(Mt[Symbol.metadata] ?? null) : void 0;
+           pt = [(0, Rt.I)()], ht = [(0, Rt.H)()], et = [(0, Rt.H)()], ot = [(0, Rt.I)("rotationY")], It = [(0, Rt.I)("files")], Qt = [(0, Rt.I)("forcedExtension")], Yt = [(0, Rt.I)("extensions")], Bt = [(0, Rt.q)("textureMatrix")], Dt = [(0, Rt.q)("textureMatrixRefraction")], (0, … [truncated]
+             kind: "getter",
+             name: "boundingBoxSize",
+             static: !1,
+             private: !1,
+             access: {
+               has: tt => "boundingBoxSize" in tt,
+               get: tt => tt.boundingBoxSize
+             },
+             metadata: At
+           }, null, Ct), (0, Lt.h)(tt, null, ot, {
+             kind: "setter",
+             name: "rotationY",
+             static: !1,
+             private: !1,
+ ... (47 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L912` → after: `L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L378) · [Before (L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L912)

```diff
-             name: "name",
+             name: "_forcedExtension",
```

#### 29. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L916-L917` → after: `L382-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L382-L383) · [Before (L916-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L916-L917)

```diff
-               has: ee => "name" in ee,
-               get: ee => ee.name,
+               has: tt => "_forcedExtension" in tt,
+               get: tt => tt._forcedExtension,
```

#### 30. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L919` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L385) · [Before (L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L919)

```diff
-                 ee.name = Qe
+                 tt._forcedExtension = pt
```

#### 31. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L925` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L391) · [Before (L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L925)

```diff
-             name: "priority",
+             name: "_extensions",
```

#### 32. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L929-L930` → after: `L395-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L395-L396) · [Before (L929-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L929-L930)

```diff
-               has: ee => "priority" in ee,
-               get: ee => ee.priority,
+               has: tt => "_extensions" in tt,
+               get: tt => tt._extensions,
```

#### 33. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L932` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L398) · [Before (L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L932)

```diff
-                 ee.priority = Qe
+                 tt._extensions = pt
```

#### 34. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L938` → after: `L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L404) · [Before (L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L938)

```diff
-             name: "resolveIncludes",
+             name: "_textureMatrix",
```

#### 35. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L942-L943` → after: `L408-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L408-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L408-L409) · [Before (L942-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L942-L943)

```diff
-               has: ee => "resolveIncludes" in ee,
-               get: ee => ee.resolveIncludes,
+               has: tt => "_textureMatrix" in tt,
+               get: tt => tt._textureMatrix,
```

#### 36. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L945` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L411) · [Before (L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L945)

```diff
-                 ee.resolveIncludes = Qe
+                 tt._textureMatrix = pt
```

#### 37. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L951` → after: `L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L417) · [Before (L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L951)

```diff
-             name: "registerForExtraEvents",
+             name: "_textureMatrixRefraction",
```

#### 38. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L955-L956` → after: `L421-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L421-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L421-L422) · [Before (L955-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L955-L956)

```diff
-               has: ee => "registerForExtraEvents" in ee,
-               get: ee => ee.registerForExtraEvents,
+               has: tt => "_textureMatrixRefraction" in tt,
+               get: tt => tt._textureMatrixRefraction,
```

#### 39. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L958` → after: `L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L424) · [Before (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L958)

```diff
-                 ee.registerForExtraEvents = Qe
+                 tt._textureMatrixRefraction = pt
```

#### 40. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L972-L973` → after: `L438-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L438-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L438-L464) · [Before (L972-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L972-L973)

```diff
-     function we() {
-       Ae || (Ae = !0, (0, Ke.e)("BABYLON.MaterialPluginBase", ie))
+     function Qt(tt, pt, ht) {
+       let Lt = "";
+       for (const Rt of tt) Lt += Rt;
+       return new ot(Lt, pt, null, ht, tt)
+     }
+ 
+     function Yt(tt, pt) {
+       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+         Lt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+       const Rt = pt.useDelayedTextureLoading;
+       pt.useDelayedTextureLoading = !1;
+       const At = new ot(tt, pt, null, !1, null, null, null, void 0, !0, ht, Lt);
+       return pt.useDelayedTextureLoading = Rt, At
+     }
+ 
+     function Bt(tt, pt, ht) {
+ ... (11 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L976` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L468) · [Before (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L976)

```diff
-   44693: (ee, Qe, je) => {
+   45983: (tt, pt, ht) => {
```

#### 42. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L978` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L470) · [Before (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L978)

```diff
-       b: () => le
+       d: () => et
```

#### 43. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L980-L982` → after: `L472-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L472-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L472-L511) · [Before (L980-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L980-L982)

```diff
-     class le {
-       constructor() {
-         this.previousWorldMatrices = {}, this.previousBones = {}
+     var Lt = ht(42964),
+       Rt = ht(45318),
+       At = ht(44771),
+       bt = ht(44689),
+       Ut = ht(44681);
+     let Gt = !1;
+     class et extends Rt.d {
+       constructor(tt, pt, ht) {
+         let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+           et = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
+           kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
+           mt = arguments.length > 6 ? arguments[6] : void 0;
+         const Tt = !ht || ht._isScene;
+         super(null, Tt ? ht : ht?.bK, Tt ? !Lt : ht, mt, et, void 0, void 0, void 0, void 0, kt), Gt || (Gt = !0, bt.ThinEngine.prototype.createDynamicTexture = function(tt, pt, ht, Lt) {
+           const Rt = new Ut.d(this, 4);
+           return Rt.baseWidth = tt, Rt.baseHeight = pt, ht && (tt = this.needPOTTextures ? (0, At.f)(tt, this._caps.maxTextureSize) : tt, pt = this.needPOTTextures ? (0, At.f)(pt, this._caps.maxTextureSize) : pt), Rt.width = tt, Rt.height = pt, Rt.isReady = !1, Rt.generateMipMaps … [truncated]
+ ... (24 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L984-L985` → after: `L513-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L513-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L513-L514) · [Before (L984-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L984-L985)

```diff
-       static AddUniforms(ee) {
-         ee.push("previousWorld", "previousViewProjection", "mPreviousBones")
+       getClassName() {
+         return "DynamicTexture"
```

#### 45. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L987-L993` → after: `L516-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L516-L517) · [Before (L987-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L987-L993)

```diff
-       static AddSamplers(ee) {}
-       bindForSubMesh(ee, Qe, je, le, Me) {
-         if (Qe.prePassRenderer && Qe.prePassRenderer.enabled && Qe.prePassRenderer.currentRTisSceneRT && (-1 !== Qe.prePassRenderer.getIndex(2) || -1 !== Qe.prePassRenderer.getIndex(11))) {
-           this.previousWorldMatrices[je.uniqueId] || (this.previousWorldMatrices[je.uniqueId] = le.clone()), this.previousViewProjection || (this.previousViewProjection = Qe.getTransformMatrix().clone(), this.currentViewProjection = Qe.getTransformMatrix().clone());
-           const Me = Qe.Dw();
-           this.currentViewProjection.updateFlag !== Qe.getTransformMatrix().updateFlag ? (this._lastUpdateFrameId = Me.frameId, this.previousViewProjection.fC(this.currentViewProjection), this.currentViewProjection.fC(Qe.getTransformMatrix())) : this._lastUpdateFrameId !== Me.fra … [truncated]
-         }
+       get canRescale() {
+         return !0
```

#### 46. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L995-L1001` → after: `L519-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L519-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L519-L547) · [Before (L995-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L995-L1001)

```diff
-     }
-   },
-   44819: (ee, Qe, je) => {
-     function le(ee) {
-       return class extends ee {
-         constructor() {
-           super(...arguments), this.PREPASS = !1, this.PREPASS_COLOR = !1, this.PREPASS_COLOR_INDEX = -1, this.PREPASS_IRRADIANCE_LEGACY = !1, this.PREPASS_IRRADIANCE_LEGACY_INDEX = -1, this.PREPASS_IRRADIANCE = !1, this.PREPASS_IRRADIANCE_INDEX = -1, this.PREPASS_ALBEDO = !1, th … [truncated]
+       _recreate(tt) {
+         this._canvas.width = tt.width, this._canvas.height = tt.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(tt.width, tt.height, this._generateMipMaps, this.samplingMode)
+       }
+       scale(tt) {
+         const pt = this.getSize();
+         pt.width *= tt, pt.height *= tt, this._recreate(pt)
+       }
+       scaleTo(tt, pt) {
+         const ht = this.getSize();
+         ht.width = tt, ht.height = pt, this._recreate(ht)
+       }
+       getContext() {
+         return this._context
+       }
+       clear(tt) {
+         const pt = this.getSize();
+ ... (13 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1007` → after: `L582-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L582-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L582-L606) · [Before (L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L1007)

```diff
-     })
+     });
+     var Lt = ht(45318);
+     class Rt extends Lt.d {
+       get depth() {
+         return this._depth
+       }
+       constructor(tt, pt, ht, Rt, At, bt) {
+         let Ut = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
+           Gt = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+           et = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Lt.d.TRILINEAR_SAMPLINGMODE,
+           kt = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
+           mt = arguments.length > 10 ? arguments[10] : void 0,
+           Tt = arguments.length > 11 ? arguments[11] : void 0;
+         super(null, bt, !Ut, Gt), this.format = At, this._texture = bt.Vr().createRawTexture2DArray(tt, pt, ht, Rt, At, Ut, Gt, et, null, kt, mt ?? 0, Tt), this._depth = Rt, this.is2DArray = !0
+       }
+       update(tt) {
+ ... (9 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1009` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L608) · [Before (L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L1009)

```diff
-   44687: (ee, Qe, je) => {
+   45947: (tt, pt, ht) => {
```

#### 49. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1011` → after: `L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L610) · [Before (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L1011)

```diff
-       StandardMaterial: () => le.f
+       e: () => Lt.d
```

#### 50. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1013-L1014` → after: `L612-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L612-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L612-L613) · [Before (L1013-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L1013-L1014)

```diff
-     var le = je(44690);
-     (0, le.d)()
+     var Lt = ht(45200);
+     (0, Lt.g)()
```

#### 51. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1016` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L615) · [Before (L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L1016)

```diff
-   44690: (ee, Qe, je) => {
+   44918: (tt, pt, ht) => {
```

#### 52. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1018-L1019` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L617) · [Before (L1018-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L1018-L1019)

```diff
-       d: () => We,
-       f: () => qe
+       c: () => Lt.g
```

#### 53. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1021-L2730` → after: `L619-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L619-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/331.js#L619-L620) · [Before (L1021-L2730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/331.js#L1021-L2730)

```diff
-     var le = je(44416),
-       Me = je(44419),
-       ae = je(44532),
-       Re = je(44513),
-       ne = je(41046),
-       Ye = je(44558),
-       re = je(44693),
-       oe = je(44697),
-       Ke = je(44538),
-       ie = je(44709),
-       Ae = je(44701),
-       we = je(44764),
-       fe = je(44762),
-       Ne = je(44770),
-       Pe = je(44778),
-       me = je(44756),
- ... (1694 more removed lines; see GitHub link above)
+     var Lt = ht(44923);
+     (0, Lt.c)()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/332.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/332.js` (113 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1)

#### 1. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L4-L391` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L4) · [Before (L4-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L4-L391)

```diff
-   44722: (ee, Qe, je) => {
-     je.d(Qe, {
-       e: () => le
-     });
-     class le {
-       constructor(ee, Qe, je) {
-         this.bu = ee, this.bv = Qe, this.distance = je, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
-       }
-     }
-   },
-   44733: (ee, Qe, je) => {
-     je.d(Qe, {
-       e: () => Re
-     });
-     var le = je(40924),
-       Me = je(40916),
- ... (372 more removed lines; see GitHub link above)
+   45033: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L395-L632` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L8-L14) · [Before (L395-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L395-L632)

```diff
-     var le = je(44416),
-       Me = je(44419),
-       ae = je(44522),
-       Re = je(40942),
-       ne = je(40933),
-       Ye = je(44718),
-       re = je(44550),
-       oe = je(42668),
-       Ke = je(41618),
-       ie = je(44746),
-       Ae = je(44441);
-     let we = (() => {
-       var ee;
-       let Qe, je, ae, Re, ne, Ye, re, oe, Ke, ie, we, fe, Ne = [];
-       return ee = class {
-         constructor() {
- ... (222 more removed lines; see GitHub link above)
+     var Lt = ht(44827),
+       Rt = ht(44835),
+       At = ht(41225),
+       bt = ht(45036),
+       Ut = ht(45069),
+       Gt = ht(45017),
+       et = ht(44928);
```

#### 3. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L635-L664` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L17) · [Before (L635-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L635-L664)

```diff
-       let Qe, je, Pe, me, pe, ce, ve, Se, he, Ge, Fe, ge, te, Be, ze, Le, Te, Ue, qe, Je, We, Ce, ye, Ie, He, se, be, de, ke, Oe = [],
-         Xe = [],
-         xe = [],
-         Ee = [],
-         Ve = [],
-         ue = [],
-         Ze = [],
-         De = [],
-         eQ = [],
-         QQ = [],
-         jQ = [],
-         lQ = [],
-         MQ = [],
-         aQ = [],
-         RQ = [],
-         nQ = [],
- ... (14 more removed lines; see GitHub link above)
+       let pt, ht, bt, Ut, kt, mt, Tt, Ot, rt, ft, Kt, it = [],
```

#### 4. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L687-L995` → after: `L40-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L40-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L40-L55) · [Before (L687-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L687-L995)

```diff
-         get useVertexPulling() {
-           return this._useVertexPulling
-         }
-         set useVertexPulling(Qe) {
-           this._useVertexPulling !== Qe && (this._useVertexPulling = Qe, this.Yae(ee.MiscDirtyFlag))
-         }
-         get _supportGlowLayer() {
-           return !1
-         }
-         set _glowModeEnabled(ee) {}
-         get shaderLanguage() {
-           return this._shaderLanguage
-         }
-         get canRenderToMRT() {
-           return !1
-         }
- ... (293 more removed lines; see GitHub link above)
+         constructor() {
+           this.keysUp = (0, Lt.l)(this, it, [38]), this.keysUpward = ((0, Lt.l)(this, qt), (0, Lt.l)(this, ot, [33])), this.keysDown = ((0, Lt.l)(this, It), (0, Lt.l)(this, Qt, [40])), this.keysDownward = ((0, Lt.l)(this, Yt), (0, Lt.l)(this, Bt, [34])), this.keysLeft = ((0, Lt.l … [truncated]
+         }
+         attachControl(tt) {
+           tt = et.j.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.bJ(), this._engine = this._scene.Vr(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
+             this._keys.length = 0
+           })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((pt => {
+             const ht = pt.event;
+             if (!ht.metaKey)
+               if (pt.type === Gt.d.KEYDOWN) {
+                 if (-1 !== this.keysUp.indexOf(ht.keyCode) || -1 !== this.keysDown.indexOf(ht.keyCode) || -1 !== this.keysLeft.indexOf(ht.keyCode) || -1 !== this.keysRight.indexOf(ht.keyCode) || -1 !== this.keysUpward.indexOf(ht.keyCode) || -1 !== this.keysDownward.indexOf(ht.key … [truncated]
+                   -1 === this._keys.indexOf(ht.keyCode) && this._keys.push(ht.keyCode), tt || ht.preventDefault()
+                 }
+               } else if (-1 !== this.keysUp.indexOf(ht.keyCode) || -1 !== this.keysDown.indexOf(ht.keyCode) || -1 !== this.keysLeft.indexOf(ht.keyCode) || -1 !== this.keysRight.indexOf(ht.keyCode) || -1 !== this.keysUpward.indexOf(ht.keyCode) || -1 !== this.keysDownward.indexOf(h … [truncated]
+               const pt = this._keys.indexOf(ht.keyCode);
+               pt >= 0 && this._keys.splice(pt, 1), tt || ht.preventDefault()
```

#### 5. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L997-L1003` → after: `L57-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L57-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L57-L75) · [Before (L997-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L997-L1003)

```diff
-         }
-         getBindedMeshes() {
-           if (this.meshMap) {
-             const ee = [];
-             for (const Qe in this.meshMap) {
-               const je = this.meshMap[Qe];
-               je && ee.push(je)
+           })))
+         }
+         detachControl() {
+           this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserv … [truncated]
+         }
+         checkInputs() {
+           if (this._onKeyboardObserver) {
+             const tt = this.camera,
+               pt = tt.movement.input,
+               ht = pt.getEntry("keyboard", "translate"),
+               Lt = pt.getEntry("keyboard", "rotate"),
+               Rt = Lt?.sensitivity ?? 1,
+               bt = tt._localDirection.MLt(0, 0, 0);
+             for (let At = 0; At < this._keys.length; At++) {
+               const pt = this._keys[At]; - 1 !== this.keysLeft.indexOf(pt) ? bt.x -= 1 : -1 !== this.keysUp.indexOf(pt) ? bt.z += 1 : -1 !== this.keysRight.indexOf(pt) ? bt.x += 1 : -1 !== this.keysDown.indexOf(pt) ? bt.z -= 1 : -1 !== this.keysUpward.indexOf(pt) ? bt.y += 1 : -1 … [truncated]
+             }
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1146-L1152` → after: `L79-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L79-L80) · [Before (L1146-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1146-L1152)

```diff
-         serialize() {
-           const ee = Ae.c.Serialize(this);
-           return ee.stencil = this.stencil.serialize(), ee.uniqueId = this.uniqueId, this._serializePlugins(ee), ee
-         }
-         _serializePlugins(ee) {
-           if (ee.plugins = {}, this.pluginManager)
-             for (const Qe of this.pluginManager._plugins) Qe.doNotSerialize || (ee.plugins[Qe.getClassName()] = Qe.serialize())
+         getClassName() {
+           return "FreeCameraKeyboardMoveInput"
```

#### 7. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1154-L1155` → after: `L82-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L82-L83) · [Before (L1154-L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1154-L1155)

```diff
-         static ParseAlphaMode(ee, Qe) {
-           void 0 !== ee._alphaMode ? Qe._alphaMode = Array.isArray(ee._alphaMode) ? [...ee._alphaMode] : [ee._alphaMode] : void 0 !== ee.alphaMode ? Qe._alphaMode = Array.isArray(ee.alphaMode) ? [...ee.alphaMode] : [ee.alphaMode] : Qe._alphaMode = [2]
+         _onLostFocus() {
+           this._keys.length = 0
```

#### 8. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1157-L1162` → after: `L85-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L85-L86) · [Before (L1157-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1157-L1162)

```diff
-         static Parse(Qe, je, le) {
-           if (Qe.customType) {
-             if ("BABYLON.PBRMaterial" === Qe.customType && Qe.overloadedAlbedo && (Qe.customType = "BABYLON.LegacyPBRMaterial", !BABYLON.LegacyPBRMaterial)) return oe.d.Error("Your scene is trying to load a legacy version of the PBRMaterial, please, include it from the materials  … [truncated]
-           } else Qe.customType = "BABYLON.StandardMaterial";
-           const Me = ae.f.Instantiate(Qe.customType).Parse(Qe, je, le);
-           return Me._loadedUniqueId = Qe.uniqueId, ee.ParseAlphaMode(Qe, Me), Me
+         getSimpleName() {
+           return "keyboard"
```

#### 9. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1164-L1174` → after: `L88-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L88-L90) · [Before (L1164-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1164-L1174)

```diff
-         static _ParsePlugins(ee, Qe, je, le) {
-           if (ee.plugins)
-             for (const Me in ee.plugins) {
-               const Re = ee.plugins[Me];
-               let ne = Qe.pluginManager?.getPlugin(Re.name);
-               if (!ne) {
-                 const ee = ae.f.Instantiate("BABYLON." + Me);
-                 ee && (ne = new ee(Qe))
-               }
-               ne?.parse(Re, je, le)
-             }
+         _getLocalRotation() {
+           const tt = this.camera._calculateHandednessMultiplier();
+           return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * tt
```

#### 10. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1178-L1218` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L94) · [Before (L1178-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1178-L1218)

```diff
-         Qe = [(0, Me.J)()], je = [(0, Me.J)()], Pe = [(0, Me.J)()], me = [(0, Me.J)()], pe = [(0, Me.J)()], ce = [(0, Me.J)()], ve = [(0, Me.J)()], Se = [(0, Me.J)("alpha")], he = [(0, Me.J)("backFaceCulling")], Ge = [(0, Me.J)("textureRepetitionMode")], Fe = [(0, Me.J)("textureR … [truncated]
-           kind: "getter",
-           name: "pointsCloud",
-           static: !1,
-           private: !1,
-           access: {
-             has: ee => "pointsCloud" in ee,
-             get: ee => ee.pointsCloud
-           },
-           metadata: ae
-         }, null, Oe), (0, le.h)(ee, null, se, {
-           kind: "getter",
-           name: "fillMode",
-           static: !1,
-           private: !1,
-           access: {
- ... (25 more removed lines; see GitHub link above)
+         pt = [(0, Rt.I)()], ht = [(0, Rt.I)()], bt = [(0, Rt.I)()], Ut = [(0, Rt.I)()], kt = [(0, Rt.I)()], mt = [(0, Rt.I)()], Tt = [(0, Rt.I)()], Ot = [(0, Rt.I)()], rt = [(0, Rt.I)()], ft = [(0, Rt.I)()], Kt = [(0, Rt.I)()], (0, Lt.h)(null, null, pt, {
```

#### 11. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1220` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L96) · [Before (L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1220)

```diff
-           name: "id",
+           name: "keysUp",
```

#### 12. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1224-L1225` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L100-L101) · [Before (L1224-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1224-L1225)

```diff
-             has: ee => "id" in ee,
-             get: ee => ee.id,
+             has: tt => "keysUp" in tt,
+             get: tt => tt.keysUp,
```

#### 13. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1227` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L103) · [Before (L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1227)

```diff
-               ee.id = Qe
+               tt.keysUp = pt
```

#### 14. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1233` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L109) · [Before (L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1233)

```diff
-           name: "uniqueId",
+           name: "keysUpward",
```

#### 15. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1237-L1238` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L113-L114) · [Before (L1237-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1237-L1238)

```diff
-             has: ee => "uniqueId" in ee,
-             get: ee => ee.uniqueId,
+             has: tt => "keysUpward" in tt,
+             get: tt => tt.keysUpward,
```

#### 16. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1240` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L116) · [Before (L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1240)

```diff
-               ee.uniqueId = Qe
+               tt.keysUpward = pt
```

#### 17. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1246` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L122) · [Before (L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1246)

```diff
-           name: "name",
+           name: "keysDown",
```

#### 18. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1250-L1251` → after: `L126-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L126-L127) · [Before (L1250-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1250-L1251)

```diff
-             has: ee => "name" in ee,
-             get: ee => ee.name,
+             has: tt => "keysDown" in tt,
+             get: tt => tt.keysDown,
```

#### 19. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1253` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L129) · [Before (L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1253)

```diff
-               ee.name = Qe
+               tt.keysDown = pt
```

#### 20. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1259` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L135) · [Before (L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1259)

```diff
-           name: "metadata",
+           name: "keysDownward",
```

#### 21. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1263-L1264` → after: `L139-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L139-L140) · [Before (L1263-L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1263-L1264)

```diff
-             has: ee => "metadata" in ee,
-             get: ee => ee.metadata,
+             has: tt => "keysDownward" in tt,
+             get: tt => tt.keysDownward,
```

#### 22. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1266` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L142) · [Before (L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1266)

```diff
-               ee.metadata = Qe
+               tt.keysDownward = pt
```

#### 23. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1272` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L148) · [Before (L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1272)

```diff
-           name: "checkReadyOnEveryCall",
+           name: "keysLeft",
```

#### 24. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1276-L1277` → after: `L152-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L152-L153) · [Before (L1276-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1276-L1277)

```diff
-             has: ee => "checkReadyOnEveryCall" in ee,
-             get: ee => ee.checkReadyOnEveryCall,
+             has: tt => "keysLeft" in tt,
+             get: tt => tt.keysLeft,
```

#### 25. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1279` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L155) · [Before (L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1279)

```diff
-               ee.checkReadyOnEveryCall = Qe
+               tt.keysLeft = pt
```

#### 26. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1285` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L161) · [Before (L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1285)

```diff
-           name: "checkReadyOnlyOnce",
+           name: "keysRight",
```

#### 27. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1289-L1290` → after: `L165-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L165-L166) · [Before (L1289-L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1289-L1290)

```diff
-             has: ee => "checkReadyOnlyOnce" in ee,
-             get: ee => ee.checkReadyOnlyOnce,
+             has: tt => "keysRight" in tt,
+             get: tt => tt.keysRight,
```

#### 28. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1292` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L168) · [Before (L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1292)

```diff
-               ee.checkReadyOnlyOnce = Qe
+               tt.keysRight = pt
```

#### 29. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1298` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L174) · [Before (L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1298)

```diff
-           name: "state",
+           name: "rotationSpeed",
```

#### 30. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1302-L1303` → after: `L178-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L178-L179) · [Before (L1302-L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1302-L1303)

```diff
-             has: ee => "state" in ee,
-             get: ee => ee.state,
+             has: tt => "rotationSpeed" in tt,
+             get: tt => tt.rotationSpeed,
```

#### 31. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1305` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L181) · [Before (L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1305)

```diff
-               ee.state = Qe
+               tt.rotationSpeed = pt
```

#### 32. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1311` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L187) · [Before (L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1311)

```diff
-           name: "_alpha",
+           name: "keysRotateLeft",
```

#### 33. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1315-L1316` → after: `L191-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L191-L192) · [Before (L1315-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1315-L1316)

```diff
-             has: ee => "_alpha" in ee,
-             get: ee => ee._alpha,
+             has: tt => "keysRotateLeft" in tt,
+             get: tt => tt.keysRotateLeft,
```

#### 34. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1318` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L194) · [Before (L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1318)

```diff
-               ee._alpha = Qe
+               tt.keysRotateLeft = pt
```

#### 35. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1324` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L200) · [Before (L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1324)

```diff
-           name: "_backFaceCulling",
+           name: "keysRotateRight",
```

#### 36. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1328-L1329` → after: `L204-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L204-L205) · [Before (L1328-L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1328-L1329)

```diff
-             has: ee => "_backFaceCulling" in ee,
-             get: ee => ee._backFaceCulling,
+             has: tt => "keysRotateRight" in tt,
+             get: tt => tt.keysRotateRight,
```

#### 37. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1331` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L207) · [Before (L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1331)

```diff
-               ee._backFaceCulling = Qe
+               tt.keysRotateRight = pt
```

#### 38. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1337` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L213) · [Before (L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1337)

```diff
-           name: "_textureRepetitionMode",
+           name: "keysRotateUp",
```

#### 39. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1341-L1342` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L217-L218) · [Before (L1341-L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1341-L1342)

```diff
-             has: ee => "_textureRepetitionMode" in ee,
-             get: ee => ee._textureRepetitionMode,
+             has: tt => "keysRotateUp" in tt,
+             get: tt => tt.keysRotateUp,
```

#### 40. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1344` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L220) · [Before (L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1344)

```diff
-               ee._textureRepetitionMode = Qe
+               tt.keysRotateUp = pt
```

#### 41. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1350` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L226) · [Before (L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1350)

```diff
-           name: "textureRepetitionHexTilingParams",
+           name: "keysRotateDown",
```

#### 42. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1354-L1355` → after: `L230-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L230-L231) · [Before (L1354-L1355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1354-L1355)

```diff
-             has: ee => "textureRepetitionHexTilingParams" in ee,
-             get: ee => ee.textureRepetitionHexTilingParams,
+             has: tt => "keysRotateDown" in tt,
+             get: tt => tt.keysRotateDown,
```

#### 43. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1357` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L233) · [Before (L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1357)

```diff
-               ee.textureRepetitionHexTilingParams = Qe
+               tt.keysRotateDown = pt
```

#### 44. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1361` → after: `L237-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L237-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L237-L333) · [Before (L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1361)

```diff
-         }, AQ, wQ), (0, le.h)(null, null, ge, {
+         }, nt, vt), At && Object.defineProperty(tt, Symbol.metadata, {
+           enumerable: !0,
+           configurable: !0,
+           writable: !0,
+           value: At
+         })
+       })(), tt
+     })();
+     Ut.e.FreeCameraKeyboardMoveInput = kt;
+     var mt = ht(41258),
+       Tt = ht(45013);
+     let Ot = (() => {
+       var tt;
+       let pt, ht, At = [],
+         bt = [],
+         Ut = [],
+ ... (81 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1363` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L335) · [Before (L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1363)

```diff
-           name: "_cullBackFaces",
+           name: "buttons",
```

#### 46. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1367-L1368` → after: `L339-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L339-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L339-L340) · [Before (L1367-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1367-L1368)

```diff
-             has: ee => "_cullBackFaces" in ee,
-             get: ee => ee._cullBackFaces,
+             has: tt => "buttons" in tt,
+             get: tt => tt.buttons,
```

#### 47. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1370` → after: `L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L342) · [Before (L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1370)

```diff
-               ee._cullBackFaces = Qe
+               tt.buttons = pt
```

#### 48. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1376` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L348) · [Before (L1376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1376)

```diff
-           name: "sideOrientation",
+           name: "angularSensibility",
```

#### 49. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1380-L1381` → after: `L352-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L352-L353) · [Before (L1380-L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1380-L1381)

```diff
-             has: ee => "sideOrientation" in ee,
-             get: ee => ee.sideOrientation,
+             has: tt => "angularSensibility" in tt,
+             get: tt => tt.angularSensibility,
```

#### 50. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1383` → after: `L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L355) · [Before (L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1383)

```diff
-               ee.sideOrientation = Qe
+               tt.angularSensibility = pt
```

#### 51. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1387` → after: `L359-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L359-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L359-L407) · [Before (L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1387)

```diff
-         }, PQ, mQ), (0, le.h)(null, null, Be, {
+         }, Ut, Gt), et && Object.defineProperty(tt, Symbol.metadata, {
+           enumerable: !0,
+           configurable: !0,
+           writable: !0,
+           value: et
+         })
+       })(), tt
+     })();
+     Ut.e.FreeCameraMouseInput = Ot;
+     var rt = ht(45023);
+     let ft = (() => {
+       var tt;
+       let pt, ht, At, bt = [],
+         Ut = [],
+         Gt = [],
+         kt = [],
+ ... (33 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1389` → after: `L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L409) · [Before (L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1389)

```diff
-           name: "_alphaMode",
+           name: "wheelPrecisionX",
```

#### 53. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1393-L1394` → after: `L413-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L413-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L413-L414) · [Before (L1393-L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1393-L1394)

```diff
-             has: ee => "_alphaMode" in ee,
-             get: ee => ee._alphaMode,
+             has: tt => "wheelPrecisionX" in tt,
+             get: tt => tt.wheelPrecisionX,
```

#### 54. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1396` → after: `L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L416) · [Before (L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1396)

```diff
-               ee._alphaMode = Qe
+               tt.wheelPrecisionX = pt
```

#### 55. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1402` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L422) · [Before (L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1402)

```diff
-           name: "_needDepthPrePass",
+           name: "wheelPrecisionY",
```

#### 56. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1406-L1407` → after: `L426-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L426-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L426-L427) · [Before (L1406-L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1406-L1407)

```diff
-             has: ee => "_needDepthPrePass" in ee,
-             get: ee => ee._needDepthPrePass,
+             has: tt => "wheelPrecisionY" in tt,
+             get: tt => tt.wheelPrecisionY,
```

#### 57. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1409` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L429) · [Before (L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1409)

```diff
-               ee._needDepthPrePass = Qe
+               tt.wheelPrecisionY = pt
```

#### 58. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1415` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L435) · [Before (L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1415)

```diff
-           name: "disableDepthWrite",
+           name: "wheelPrecisionZ",
```

#### 59. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1419-L1420` → after: `L439-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L439-L440) · [Before (L1419-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1419-L1420)

```diff
-             has: ee => "disableDepthWrite" in ee,
-             get: ee => ee.disableDepthWrite,
+             has: tt => "wheelPrecisionZ" in tt,
+             get: tt => tt.wheelPrecisionZ,
```

#### 60. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1422` → after: `L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L442) · [Before (L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1422)

```diff
-               ee.disableDepthWrite = Qe
+               tt.wheelPrecisionZ = pt
```

#### 61. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1426-L1428` → after: `L446-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L446-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L446-L563) · [Before (L1426-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1426-L1428)

```diff
-         }, hQ, GQ), (0, le.h)(null, null, Te, {
-           kind: "field",
-           name: "disableColorWrite",
+         }, Ot, ft), et && Object.defineProperty(tt, Symbol.metadata, {
+           enumerable: !0,
+           configurable: !0,
+           writable: !0,
+           value: et
+         })
+       })(), tt
+     })();
+     var Kt;
+     ! function(tt) {
+       tt[tt.MoveRelative = 0] = "MoveRelative", tt[tt.RotateRelative = 1] = "RotateRelative", tt[tt.MoveScene = 2] = "MoveScene"
+     }(Kt || (Kt = {}));
+     let it = (() => {
+       var tt;
+       let pt, ht, bt, Ut, Gt, et, kt, mt, Tt, Ot = ft,
+         rt = [];
+ ... (102 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1432-L1433` → after: `L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L567) · [Before (L1432-L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1432-L1433)

```diff
-             has: ee => "disableColorWrite" in ee,
-             get: ee => ee.disableColorWrite,
+             has: tt => "wheelXMoveRelative" in tt,
```

#### 63. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1435` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L569) · [Before (L1435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1435)

```diff
-               ee.disableColorWrite = Qe
+               tt.wheelXMoveRelative = pt
```

#### 64. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1439-L1441` → after: `L573-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L573-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L573-L575) · [Before (L1439-L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1439-L1441)

```diff
-         }, FQ, gQ), (0, le.h)(null, null, Ue, {
-           kind: "field",
-           name: "forceDepthWrite",
+         }, null, rt), (0, Lt.h)(tt, null, ht, {
+           kind: "setter",
+           name: "wheelYMoveRelative",
```

#### 65. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1445-L1446` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L579) · [Before (L1445-L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1445-L1446)

```diff
-             has: ee => "forceDepthWrite" in ee,
-             get: ee => ee.forceDepthWrite,
+             has: tt => "wheelYMoveRelative" in tt,
```

#### 66. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1448` → after: `L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L581) · [Before (L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1448)

```diff
-               ee.forceDepthWrite = Qe
+               tt.wheelYMoveRelative = pt
```

#### 67. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1452-L1454` → after: `L585-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L585-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L585-L587) · [Before (L1452-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1452-L1454)

```diff
-         }, tQ, BQ), (0, le.h)(null, null, qe, {
-           kind: "field",
-           name: "depthFunction",
+         }, null, rt), (0, Lt.h)(tt, null, bt, {
+           kind: "setter",
+           name: "wheelZMoveRelative",
```

#### 68. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1458-L1459` → after: `L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L591) · [Before (L1458-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1458-L1459)

```diff
-             has: ee => "depthFunction" in ee,
-             get: ee => ee.depthFunction,
+             has: tt => "wheelZMoveRelative" in tt,
```

#### 69. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1461` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L593) · [Before (L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1461)

```diff
-               ee.depthFunction = Qe
+               tt.wheelZMoveRelative = pt
```

#### 70. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1465-L1467` → after: `L597-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L597-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L597-L599) · [Before (L1465-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1465-L1467)

```diff
-         }, zQ, LQ), (0, le.h)(null, null, Je, {
-           kind: "field",
-           name: "separateCullingPass",
+         }, null, rt), (0, Lt.h)(tt, null, Ut, {
+           kind: "setter",
+           name: "wheelXRotateRelative",
```

#### 71. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1471-L1472` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L603) · [Before (L1471-L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1471-L1472)

```diff
-             has: ee => "separateCullingPass" in ee,
-             get: ee => ee.separateCullingPass,
+             has: tt => "wheelXRotateRelative" in tt,
```

#### 72. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1474` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L605) · [Before (L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1474)

```diff
-               ee.separateCullingPass = Qe
+               tt.wheelXRotateRelative = pt
```

#### 73. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1478-L1480` → after: `L609-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L609-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L609-L611) · [Before (L1478-L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1478-L1480)

```diff
-         }, TQ, UQ), (0, le.h)(null, null, We, {
-           kind: "field",
-           name: "_fogEnabled",
+         }, null, rt), (0, Lt.h)(tt, null, Gt, {
+           kind: "setter",
+           name: "wheelYRotateRelative",
```

#### 74. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1484-L1485` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L615) · [Before (L1484-L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1484-L1485)

```diff
-             has: ee => "_fogEnabled" in ee,
-             get: ee => ee._fogEnabled,
+             has: tt => "wheelYRotateRelative" in tt,
```

#### 75. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1487` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/332.js#L617) · [Before (L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/332.js#L1487)

```diff
-               ee._fogEnabled = Qe
+               tt.wheelYRotateRelative = pt
```
