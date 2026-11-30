# Changed — Bundle Modifications Report (Part 007 / 076)

- **Updated at**: `2026-12-01T00:53 JST`
- **Part**: `7 / 76` (**276** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 006](part-006.md) · [Part 008 →](part-008.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/157.js` (1yqdn.8419f1e1 → u1vbvt.471173eb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/157.js` (80 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94)

#### 56. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L464-L478` → after: `L3961-L4003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3961-L4003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L3961-L4003) · [Before (L464-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L464-L478)

```diff
-         return aW = mW, aW
-       }(), rW.then(void 0, (() => {
-         rW = null
-       }))), rW)
-     }
-     var FW = OW(7639);
- 
-     function QW(WW) {
-       let [iW, OW, mW, EW] = WW;
-       const NW = {
-         file: iW,
-         line: OW,
-         message: mW
-       };
-       return EW && (NW.variants = EW.map(FW.m)), NW
+         if (oC() || this.stopped()) return null;
+         for (const LC of vC.failures) lC(LC);
+         const bC = aC.allOrNothingExcept;
+         if (void 0 !== bC && vC.failures.some((CC => {
+             let {
+               name: DC
+             } = CC;
+             return null === DC || !bC.has(DC)
+           })) || !0 === DC.wholeAtlas && vC.failures.some((CC => {
+             let {
+               name: DC
+             } = CC;
+             return null === DC || null !== LC(DC)
+           }))) return !1;
+         const {
+           handOver: cC
+ ... (27 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L481-L482` → after: `L4019-L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4019-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L4019-L4026) · [Before (L481-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L481-L482)

```diff
-     function Wi(WW) {
-       return JSON.parse(WW).map(QW)
+     function vC() {
+       if (KC.e) return;
+       const CC = (0, aC.pageOperatingSystem)();
+       if ("android" !== CC && "windows" !== CC || (0, KC.c)("webgl_default")) return;
+       if ("windows" === CC) return CC => "qualcomm" === (0, aC.normaliseGpuVendor)((0, AC.c)(CC).vendor);
+       const DC = (0, PC.p)(),
+         lC = null === DC ? (0, oC.p)() : (0, oC.j)(DC.vendor, DC.renderer);
+       return null !== lC && LC.has(lC) ? CC => (0, oC.m)((0, AC.c)(CC).vendor, lC) : void 0
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L486-L487` → after: `L4030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L4030) · [Before (L486-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L486-L487)

```diff
-       if (!Number.isInteger(WW) || WW < 0 || WW > 4294967295) throw new Error(`${iW} ${WW} is not a whole number from 0 to 4294967295`);
-       return WW
+       return CC ? () => !0 : DC()
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L489-L498` → after: `L4032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L4032) · [Before (L489-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L489-L498)

```diff
- 
-     function Oi(WW) {
-       return [WW.named.map((WW => WW.name)), Uint32Array.from(WW.named, (WW => ii(WW.id, "Texture ID")))]
-     }
-     const mi = new WeakMap;
-     const Ei = new WeakMap,
-       Ni = new WeakSet;
- 
-     function Pi(WW, iW) {
-       if (Ni.has(WW)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
+     async function cC(CC) {
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L500` → after: `L4034-L4041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4034-L4041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L4034-L4041) · [Before (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L500)

```diff
-         return iW()
+         const DC = bC(CC, vC),
+           lC = navigator.gpu;
+         if (void 0 === DC || void 0 === lC) return !1;
+         const oC = await (0, AC.m)(lC, {
+           seed: !1,
+           compatibility: DC
+         });
+         return "string" !== typeof oC && oC.compatibility && !(0, AC.h)(oC.adapter)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L502` → after: `L4043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L4043) · [Before (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L502)

```diff
-         throw OW instanceof WebAssembly.RuntimeError && Ni.add(WW), OW
+         return console.error("WebGPU compatibility-mode adapter request failed.", DC), !1
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L507-L568` → after: `L4057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L4057) · [Before (L507-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L507-L568)

```diff
-       let iW = Ei.get(WW);
-       if (!iW) {
-         let OW, mW;
-         iW = {
-           dWW: (iW, OW) => Pi(WW, (() => function(WW, iW, OW) {
-             const mW = WW.dWW(iW.map((WW => WW.path)), iW.map((WW => WW.source)), ...Oi(OW), OW.aliases.map((WW => WW.name)), OW.aliases.map((WW => WW.texture)), OW.aliases.map((WW => WW.kind)));
-             let EW = !1;
-             try {
-               const WW = mW.validationModuleCodes,
-                 iW = Array.from(mW.validationModuleKeys, ((iW, OW) => ({
-                   key: (0, FW.m)(iW),
-                   code: WW[OW]
-                 }))),
-                 OW = {
-                   errors: Wi(mW.tNW),
-                   offInStrict: Wi(mW.ZNW),
- ... (46 more removed lines; see GitHub link above)
+       return CC.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L577-L591` → after: `L4062-L4068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4062-L4068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L4062-L4068) · [Before (L577-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L577-L591)

```diff
-       return xi ??= async function() {
-         if ("undefined" === typeof WebAssembly) return Ai("unsupported", "This browser has no WebAssembly"), null;
-         const WW = (0, ti.loadShaderPackTextures)().then((() => !0), (WW => (console.error("Could not load the shader pack textures, so shader packs can't run", WW), !1)));
-         try {
-           await (0, wi.p)();
-           const iW = await async function() {
-             let WW = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : zW;
-             return Li(await WW())
-           }();
-           return await WW ? iW : null
-         } catch (iW) {
-           const WW = iW instanceof Error ? iW.message : String(iW);
-           return Ai(ci.b[iW instanceof IW ? iW.stage : "instantiate"], WW), null
-         }
-       }(), xi
+       if (null === KC) try {
+         CC = (0, oC.getBrowserName)(), DC = (0, oC.getBrowserVersion)(), lC = (0, oC.getOperatingSystem)(), aC = (0, oC.getOperatingSystemVersion)(), KC = `${CC.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===DC?"unknown":AC(DC)}-${lC}${void 0===aC?"":`_${AC(aC)}`}`
+       } catch (PC) {
+         console.warn("The user agent couldn't be read for its browser code", PC), KC = "unknown"
+       }
+       var CC, DC, lC, aC;
+       return KC
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L594-L595` → after: `L4071-L4113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4071-L4113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L4071-L4113) · [Before (L594-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L594-L595)

```diff
-     function Ai(WW, iW) {
-       (0, ci.j)(Zi, `Shader pack wasm ${WW}, so shader packs can't run: ${iW}`, iW, `shader_pack_${WW}`)
+     function vC() {
+       let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
+       const DC = `WGPU-${LC()}`,
+         oC = (CC, oC) => {
+           const {
+             reason: AC,
+             message: KC
+           } = oC, LC = String(KC);
+           if ((0, aC.A)(AC, LC)) return;
+           const vC = {
+             pipeline: null !== CC && void 0 !== CC ? CC : "",
+             reason: String(AC),
+             browserMessage: LC
+           };
+           Promise.resolve().then((() => lC(38257))).then((CC => {
+             let {
+ ... (27 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L598-L601` → after: `L4116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L4116) · [Before (L598-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L598-L601)

```diff
-   7629: (WW, iW, OW) => {
-     WW.exports = OW.p + "static/media/bloxd_wasm_shader_pack_bg.2d63a3cce58e86eda196.wasm"
-   },
-   7625: (WW, iW, OW) => {
+   38210: (CC, DC, lC) => {
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L603` → after: `L4118-L4119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4118-L4119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L4118-L4119) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L603)

```diff
-       c: () => PW
+       d: () => KC,
+       f: () => LC
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L605-L620` → after: `L4121-L4122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4121-L4122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L4121-L4122) · [Before (L605-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L605-L620)

```diff
-     var mW = OW(2388);
-     const EW = {
-       bloxd_wasm: () => "102e63c69ba1846a7ef3e4f3119d9407d849792a77d386b77d132cbd19000baf",
-       bloxd_wasm_client: () => "828553d657b63b8b78489e1c312c1521bbff4059679c6442f668bd5b77b44d26",
-       bloxd_wasm_workers: () => "c3e0f9c9d3450b1b58eeeabddc49241fbc8ffeffe05a0e2cd8e7c4d8847442a4",
-       bloxd_wasm_models: () => "77704cdcef014d8f1aa72c519a652297b25e80d6cafc34478014bd291b97f37e",
-       bloxd_wasm_webgpu: () => "603e3bc645f5c3d0c95d7f24327b193ab3d090814bbdb68c6ad2438495025f9d",
-       bloxd_wasm_webgl: () => "8157beb90345cb7dcaa6d28e4816f7951234731f38d297579b1de22172034862",
-       bloxd_wasm_webgl1: () => "ac00e7c2f783046413779c397bcab25db7aaf3ceb5743e39ab05f2fc699b197b",
-       bloxd_wasm_replay: () => "a585d75239773f442a258771a295653a54d6e99e4b872f0a2a4512a7fceaca4a",
-       bloxd_wasm_recorder: () => "1c3da6ac9b656d482455def4919768325136d09e94b6b18afdb7ecc55287a265",
-       bloxd_wasm_anim: () => "95aba8d7de72cdcce081f679def0f8248e845944fba77b065315103503401e53",
-       bloxd_wasm_textures: () => "378f24688349d1dc6f860f72e8fafaf79ead5d9fccc14eb96ca959801b415d82",
-       bloxd_wasm_shader_pack: () => "fa64ff9ddba4399ee91af4ff8bb1c0cc63df7e9ee2ebb4a275be7918ce6cdefd"
-     };
-     var NW = OW(5427);
+     var oC = lC(152);
+     let aC = !1;
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L622-L628` → after: `L4124-L4147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4124-L4147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L4124-L4147) · [Before (L622-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L622-L628)

```diff
-     function PW(WW) {
-       const iW = Object.prototype.hasOwnProperty.call(EW, WW) ? EW[WW]() : void 0;
-       if (void 0 !== iW) return {
-         sha256: iW,
-         onMismatch: NW.y
-       };
-       throw new mW.k(`${WW} has no release digest, so this build refuses it`)
+     function PC() {
+       let CC = null;
+       try {
+         return CC = document.createElement("canvas").getContext("webgl2"), null !== CC
+       } catch {
+         return !1
+       } finally {
+         try {
+           var DC, lC;
+           null === (DC = CC) || void 0 === DC || null === (lC = DC.getExtension("WEBGL_lose_context")) || void 0 === lC || lC.loseContext()
+         } catch {}
+       }
+     }
+ 
+     function AC() {
+       "hidden" === document.visibilityState && (aC = !1, document.removeEventListener("visibilitychange", AC))
+ ... (8 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L631` → after: `L4150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L4150) · [Before (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L631)

```diff
-   7639: (WW, iW, OW) => {
+   7872: (CC, DC, lC) => {
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L633-L636` → after: `L4152-L4155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4152-L4155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L4152-L4155) · [Before (L633-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L633-L636)

```diff
-       e: () => MW,
-       i: () => KW,
-       l: () => kW,
-       m: () => UW
+       b: () => EC,
+       c: () => xC,
+       d: () => XC,
+       f: () => iC
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L638` → after: `L4157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L4157) · [Before (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L638)

```diff
-     var mW = OW(7646);
+     var oC = lC(7874);
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L654` → after: `L4173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L4173) · [Before (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L654)

```diff
-       if (iW <= 0) throw new Error(`"${WW}" is not a shader pack hook function`);
+       if (DC <= 0) throw new Error(`"${CC}" is not a shader pack hook function`);
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L661` → after: `L4180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L4180) · [Before (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L661)

```diff
-       if (void 0 === iW) throw new Error(`${WW} is not a shader pack hook function id`);
+       if (void 0 === DC) throw new Error(`${CC} is not a shader pack hook function id`);
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L666` → after: `L4185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L4185) · [Before (L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L666)

```diff
-       const iW = mW.e.length;
+       const DC = oC.d.length;
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L669` → after: `L4188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L4188) · [Before (L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L669)

```diff
-         program: mW.e[WW % iW]
+         program: oC.d[CC % DC]
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L674` → after: `L4193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L4193) · [Before (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L674)

```diff
-       return Number(WW.strict) * mW.e.length + mW.e.indexOf(WW.program)
+       return Number(CC.strict) * oC.d.length + oC.d.indexOf(CC.program)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L691` → after: `L4210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L4210) · [Before (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L691)

```diff
-         iW.variantFlags[WW] = (OW.sceneDepth ? PW : 0) | (OW.movesVertices ? LW : 0) | (OW.sunShadow ? cW : 0) | (OW.airShadow ? wW : 0) | (OW.discards ? tW : 0) | mW("localPosition", ZW) | mW("enchantSpeed", xW) | mW("enchantTier", lW), iW.hooks[WW * NW] = bW(OW.hooks.vertex), i … [truncated]
+         DC.variantFlags[CC] = (lC.sceneDepth ? AC : 0) | (lC.movesVertices ? KC : 0) | (lC.sunShadow ? LC : 0) | (lC.airShadow ? vC : 0) | (lC.discards ? bC : 0) | oC("localPosition", cC) | oC("enchantSpeed", hC) | oC("enchantTier", kC), DC.hooks[CC * PC] = rC(lC.hooks.vertex), D … [truncated]
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L725` → after: `L4244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L4244) · [Before (L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L725)

```diff
-   7646: (WW, iW, OW) => {
+   38342: (CC, DC, lC) => {
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L730-L731` → after: `L4252-L4342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4252-L4342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L4252-L4342) · [Before (L730-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L730-L731)

```diff
-       n: () => EW,
-       p: () => NW
+       l: () => KC,
+       p: () => LC,
+       r: () => AC,
+       t: () => rC,
+       v: () => kC,
+       x: () => QC
+     });
+     const oC = 3,
+       aC = 0,
+       PC = 1,
+       AC = 2,
+       KC = {
+         uniform: 3,
+         Yh: 4,
+         special: 5,
+         volume: 6,
+ ... (75 more added lines; see GitHub link above)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L746` → after: `L4357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/157.js#L4357) · [Before (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/157.js#L746)

```diff
-       return `${WW.strict?"strict":"allow"}.${WW.program}`
+       return `${CC.strict?"strict":"allow"}.${CC.program}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/158.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/158.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961)

#### 1. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/158.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/158.js#L4)

```diff
-   37265: (WW, iW, OW) => {
+   7872: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L8` → after: `L103-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L103-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/158.js#L103-L195) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/158.js#L8)

```diff
-       i: () => PW,
+       g: () => bC,
+       h: () => yC,
+       j: () => PC,
+       l: () => KC,
+       p: () => LC,
+       r: () => AC,
+       t: () => rC,
+       v: () => kC,
+       x: () => QC
+     });
+     const oC = 3,
+       aC = 0,
+       PC = 1,
+       AC = 2,
+       KC = {
+         uniform: 3,
+ ... (77 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L11-L56` → after: `L198-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L198-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/158.js#L198-L219) · [Before (L11-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/158.js#L11-L56)

```diff
-     var mW = OW(37257),
-       EW = OW(13);
-     const NW = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
- 
-     function PW(WW) {
-       if (WW instanceof WebAssembly.RuntimeError) return !0;
-       const iW = WW instanceof Error ? WW.stack : void 0;
-       return "string" === typeof iW && NW.test(iW)
-     }
- 
-     function LW(WW, iW, OW) {
-       var EW;
-       const PW = WW instanceof Error ? WW.name : "thrown",
-         LW = (WW instanceof Error && null !== (EW = WW.stack) && void 0 !== EW ? EW : "").split("\n").filter((WW => NW.test(WW))).slice(0, 8).map((WW => WW.trim())),
-         cW = null === iW ? "wasm memory unknown" : `wasm memory ${Math.round(iW/2**20)} MB`,
-         wW = null === OW.panic ? "" : `, panic: ${(0,mW.h)(OW.panic)}`,
- ... (30 more removed lines; see GitHub link above)
+     const oC = ["terrain", "liquid", "model"];
+ 
+     function aC() {
+       const CC = [];
+       for (const DC of [!1, !0])
+         for (const lC of oC) CC.push({
+           strict: DC,
+           program: lC
+         });
+       return CC
+     }
+ 
+     function PC(CC) {
+       return `${CC.strict?"strict":"allow"}.${CC.program}`
+     }
+ 
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L59-L655` → after: `L222-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L222-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/158.js#L222-L245) · [Before (L59-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/158.js#L59-L655)

```diff
-   37297: (WW, iW, OW) => {
-     OW.d(iW, {
-       e: () => QW,
-       f: () => mi,
-       j: () => rW,
-       n: () => ii,
-       o: () => zW,
-       s: () => FW
-     });
-     var mW = OW(2381),
-       EW = OW(2401),
-       NW = OW(7625),
-       PW = OW(5427),
-       LW = OW(2393),
-       cW = OW(2388);
-     const wW = "bloxd-wasmDownloaded",
- ... (581 more removed lines; see GitHub link above)
+   54151: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       SHADER_PACK_INPUTS_BINDING: () => PC.b,
+       SHADER_PACK_INPUTS_GROUP: () => PC.d,
+       SHADER_PACK_INPUTS_SIZE: () => PC.e,
+       SHADER_PACK_INPUTS_VAR: () => PC.g,
+       SHADER_PACK_MODES: () => PC.h,
+       SHADER_PACK_PROGRAMS: () => oC.d,
+       SHADER_PACK_SCENE_DEPTH_BINDING: () => PC.j,
+       SHADER_PACK_SUN_SHADOW_BINDINGS: () => PC.l,
+       SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => PC.p,
+       SHADER_PACK_TEXTURES_BINDING: () => PC.r,
+       encodeTextureLayers: () => PC.t,
+       flattenVariants: () => aC.b,
+       isVariantOff: () => oC.g,
+       packRunsIn: () => oC.j,
+ ... (8 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/159.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/159.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131)

#### 1. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/159.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/159.js#L4)

```diff
-   7637: (WW, iW, OW) => {
+   54607: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/159.js#L6-L8) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/159.js#L6-L7)

```diff
-       loadShaderPackTextures: () => PW,
-       shaderPackTextures: () => LW
+       compilePagePack: () => vC,
+       prefetchCompiler: () => KC,
+       reconcileHint: () => LC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L9-L26` → after: `L10-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L10-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/159.js#L10-L268) · [Before (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/159.js#L9-L26)

```diff
-     var mW = OW(5970);
-     let EW = null,
-       NW = null;
- 
-     function PW() {
-       return NW ??= Promise.all([OW.e(85), OW.e(126)]).then((() => OW(42015))).then((WW => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: iW,
-           textureNameToIndex: OW,
-           textureAnimationData: NW
-         } = WW;
-         return EW ??= (0, mW.o)(OW, NW, iW), EW
-       })), NW
-     }
- 
-     function LW() {
- ... (2 more removed lines; see GitHub link above)
+     var oC = lC(7851),
+       aC = lC(7886),
+       PC = lC(7869),
+       AC = lC(7882);
+ 
+     function KC() {
+       (0, oC.loadPageShaderPackCompiler)()
+     }
+     async function LC() {
+       const CC = await (0, oC.loadPageShaderPackCompiler)();
+       await (CC ? (0, aC.reconcileStoredShaderPackHint)(CC) : (0, aC.forgetShaderPackActiveHint)())
+     }
+     async function vC(CC) {
+       const DC = await (0, oC.loadPageShaderPackCompiler)();
+       if (!DC) return {
+         status: "none"
+ ... (243 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/160.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/160.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/160.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/160.js#L2)

```diff
- export const ids = [159, 160];
+ export const ids = [160];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4-L19` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/160.js#L4-L6) · [Before (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/160.js#L4-L19)

```diff
-   7656: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       forgetShaderPackActiveHint: () => HW,
-       isOtherApiVersion: () => yW,
-       isShaderPackActive: () => MW,
-       isShaderPackChangePending: () => YW,
-       markShaderPackChangePending: () => SW,
-       pageShaderPackValidationVersion: () => TW,
-       reconcileStoredShaderPackHint: () => hW,
-       removeShaderPack: () => sW,
-       replaceShaderPack: () => jW,
-       saveShaderPack: () => bW,
-       shaderPackNeedsCheck: () => JW,
-       storedPackOutcome: () => KW,
-       storedShaderPackFiles: () => xW,
-       toStoredShaderPack: () => ZW
+   7918: (CC, DC, lC) => {
+     lC.d(DC, {
+       encodeBinaryMessageWithMetricsCookies: () => aC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L21-L39` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/160.js#L8) · [Before (L21-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/160.js#L21-L39)

```diff
-     var mW = OW(5970),
-       EW = OW(5961),
-       NW = OW(39),
-       PW = OW(4666),
-       LW = OW(7659),
-       cW = OW(7637);
-     const wW = "shaderPackChangePending";
-     let tW = null;
- 
-     function ZW(WW, iW, OW) {
-       return {
-         manifest: WW.manifest,
-         files: (0, mW.A)(WW.files),
-         validation: iW,
-         ...OW && {
-           listing: OW
- ... (3 more removed lines; see GitHub link above)
+     var oC = lC(2656);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L42-L161` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/160.js#L11) · [Before (L42-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/160.js#L42-L161)

```diff
-       return Object.keys(WW.files).map((iW => ({
-         path: iW,
-         source: WW.files[iW]
-       })))
-     }
-     let lW = Promise.resolve();
- 
-     function AW(WW) {
-       const iW = lW.then(WW);
-       return lW = iW.catch((() => {})), iW
-     }
- 
-     function bW(WW, iW) {
-       return AW((() => UW(WW, iW)))
-     }
- 
- ... (104 more removed lines; see GitHub link above)
+       return oC.l.toBuffer(CC)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/161.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/161.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L4-L3497` → after: `L4-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/161.js#L4-L21) · [Before (L4-L3497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/161.js#L4-L3497)

```diff
-   35086: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => LW,
-       c: () => PW
-     });
-     var mW = OW(248),
-       EW = OW(131),
-       NW = OW(35089);
- 
-     function PW() {
-       var WW, iW, OW;
-       return null !== (WW = (0, mW.m)(null !== (iW = null === (OW = (0, EW.j)()) || void 0 === OW ? void 0 : OW.renderer) && void 0 !== iW ? iW : null, (0, EW.f)())) && void 0 !== WW ? WW : "unknown"
-     }
- 
-     function LW(WW, iW, OW, mW, EW) {
-       const PW = null === iW ? "untimed" : `${Math.round(iW)} ms`;
- ... (3478 more removed lines; see GitHub link above)
+   7940: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       BloxdDiscordSDK: () => yC,
+       DiscordLoginCancelledError: () => rC,
+       discordPopupTimeoutMs: () => QC
+     });
+     var oC = lC(191),
+       aC = lC(1361),
+       PC = lC(1237),
+       AC = lC(1251),
+       KC = lC.n(AC),
+       LC = lC(1321),
+       vC = lC(46),
+       bC = lC(702),
+       cC = lC(2105),
+       hC = lC(1607),
+ ... (2 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L3499-L3500` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/161.js#L23-L24) · [Before (L3499-L3500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/161.js#L3499-L3500)

```diff
-       constructor(WW) {
-         super(`the shader pack can't run in this game: ${WW}`), this.messageKey = WW, this.name = "ShaderPackJoinError"
+       constructor() {
+         super(...arguments), this.name = PC.discordLoginCancelledErrorName
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L3505-L3536` → after: `L28-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L28-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/161.js#L28-L37) · [Before (L3505-L3536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/161.js#L3505-L3536)

```diff
-       constructor(WW) {
-         this.deps = WW, this.pagePack = void 0, this.loaded = null, this.policy = kW, this.failedPolicies = new Set, this.failedModelPolicies = new Set, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.failedWhileJoining = !1, this.offInThisGame = !1, t … [truncated]
-           status: "none"
-         }))).then((WW => (this.loaded = WW, "active" === WW.status && (this.handOverToPreviews(WW), null !== WW.harnessPolicy && (this.policy = WW.harnessPolicy, this.handOver())), WW)))
-       }
-       async join(WW) {
-         this.leave();
-         const iW = this.game,
-           [OW, EW] = await Promise.all([this.pagePack, this.policyOf(WW)]);
-         if (iW !== this.game || "none" === OW.status) return null;
-         const NW = "active" === OW.status ? OW.pack.variants : OW.variants,
-           PW = (0, mW.j)(NW, EW);
-         if (PW && "active" === OW.status && null === this.deps.core) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
-         if (PW) {
-           const WW = this.cantRun(OW, EW);
-           if (null !== WW) return WW
- ... (16 more removed lines; see GitHub link above)
+       constructor() {
+         this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirect … [truncated]
+         const CC = new URL(this.discordRedirectUrl).origin;
+         window.addEventListener("message", (DC => {
+           var lC;
+           if (DC.origin !== CC || "oauth_authentication_discord" !== (null === (lC = DC.data) || void 0 === lC ? void 0 : lC.type)) return;
+           if ("string" !== typeof DC.data.code || !DC.data.code) return void this.failPopup(new rC("Discord authentication was cancelled on Discord"));
+           const oC = this.popupWindowPromiseResolve;
+           this.resetPopupState(), null === oC || void 0 === oC || oC(DC.data.code)
+         }))
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L3538-L3539` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/161.js#L39-L40) · [Before (L3538-L3539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/161.js#L3538-L3539)

```diff
-       runsInJoinedGame() {
-         return this.joined && !this.offInThisGame
+       resetPopupState() {
+         null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseRe … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L3541` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/161.js#L42) · [Before (L3541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/161.js#L3541)

```diff
-       reachInJoinedGame() {
+       failPopup(CC) {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L3543-L3590` → after: `L44-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L44-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/161.js#L44-L62) · [Before (L3543-L3590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/161.js#L3543-L3590)

```diff
-         return this.runsInJoinedGame() && "active" === (null === (WW = this.loaded) || void 0 === WW ? void 0 : WW.status) ? function(WW, iW) {
-           const OW = WW.filter((WW => (0, mW.j)([WW], iW))),
-             EW = WW => OW.some((iW => iW[WW]));
-           return {
-             sceneDepth: EW("sceneDepth"),
-             sunShadow: EW("sunShadow"),
-             airShadow: EW("airShadow")
-           }
-         }(this.loaded.pack.variants, this.policy) : null
-       }
-       couldntRunInJoinedGame() {
-         return this.couldntRun
-       }
-       playable() {
-         this.joined && !this.playing && (this.playing = !0, this.failedWhileJoining ? this.fail(lW) : (null !== this.couldntRun ? this.notify(NW.e, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame"), this.failedModelPolicies.has(this.policy) && this. … [truncated]
-       }
- ... (32 more removed lines; see GitHub link above)
+         const lC = this.popupWindowPromiseReject;
+         null === (DC = this.popupWindow) || void 0 === DC || DC.close(), this.resetPopupState(), null === lC || void 0 === lC || lC(CC)
+       }
+       openDiscordOAuthWindow() {
+         const CC = kC.c.discordClientID;
+         return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${CC}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${wi … [truncated]
+       }
+       async showDiscordAuthPrompt() {
+         return new Promise(((CC, DC) => {
+           hC.NotificationProvider.showPromptPopup({
+             title: "Discord Login Required",
+             confirmText: "Continue",
+             confirmTooltip: "Open Discord login window",
+             cancelText: "Cancel",
+             cancelTooltip: "Cancel Discord login"
+           }).getResult().then((lC => {
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L3592-L3600` → after: `L64-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L64-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/161.js#L64-L73) · [Before (L3592-L3600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/161.js#L3592-L3600)

```diff
-       handOver() {
-         var WW;
-         const {
-           core: iW
-         } = this.deps;
-         null !== iW && "active" === (null === (WW = this.loaded) || void 0 === WW ? void 0 : WW.status) && (wW(iW, {
-           ...this.loaded.pack,
-           policy: this.policy
-         }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
+       signInWithPopup() {
+         if (null !== this.popupWindowPromise) return this.popupWindowPromise;
+         const CC = new Promise(((CC, DC) => {
+           this.popupWindowPromiseResolve = CC, this.popupWindowPromiseReject = DC
+         }));
+         return this.popupWindowPromise = CC, vC.e.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
+           this.failPopup(new Error("Discord authentication timed out"))
+         }), QC), this.openPopup(CC).catch((DC => {
+           this.popupWindowPromise === CC && this.failPopup(DC instanceof Error ? DC : new Error(String(DC)))
+         })), CC
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L3602-L3606` → after: `L75-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L75-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/161.js#L75-L90) · [Before (L3602-L3606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/161.js#L3602-L3606)

```diff
-       handOverToPreviews(WW) {
-         let {
-           pack: iW,
-           harnessPolicy: OW
-         } = WW;
+       async openPopup(CC) {
+         let DC = this.openDiscordOAuthWindow();
+         if (!DC) {
+           if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== CC) return;
+           DC = this.openDiscordOAuthWindow()
+         }
+         if (console.log("Discord OAuth window opened:", DC), !DC) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
+         this.popupWindow = DC;
+         const lC = window.setInterval((() => {
+           DC.closed && this.popupWindowPromise === CC && (window.clearInterval(lC), this.popupWindowCheckInterval = null, window.setTimeout((() => {
+             this.popupWindowPromise === CC && this.failPopup(new rC("Discord authentication was cancelled - popup window was closed"))
+           }), 1e3))
+         }), 200);
+         this.popupWindowCheckInterval = lC
+       }
+       async exchangeAuthorizationCodeForAccessToken(CC, DC) {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L3608-L3719` → after: `L92-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L92-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/161.js#L92-L101) · [Before (L3608-L3719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/161.js#L3608-L3719)

```diff
-           previews: mW
-         } = this.deps;
-         null !== mW && wW(mW, {
-           ...iW,
-           policy: null !== OW && void 0 !== OW ? OW : kW
-         })
-       }
-       policyOf(WW) {
-         return this.deps.policyOf(WW).catch((WW => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", WW), kW)))
-       }
-     }
-     const MW = "wasmShaderPackNotice";
- 
-     function KW(WW, iW, OW, mW) {
-       return EW.l.subscribe(MW, (WW => {
-         let {
- ... (96 more removed lines; see GitHub link above)
+           accessToken: lC,
+           refreshToken: oC
+         } = await KC()((async () => await (0, PC.postJsonWithMetricsCookiesAndJsonResponse)(`${LC.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
+           authorizationCode: CC,
+           bloxdClientEnvironment: kC.c.clientEnvironment,
+           instanceId: null
+         }, {
+           retries: 0
+         }, DC.getMetricsCookies()).catch(cC.i)), {
+           retries: 3
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L3721-L3882` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/161.js#L103) · [Before (L3721-L3882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/161.js#L3721-L3882)

```diff
-         if (!OW.ok) throw new LW(WW, OW.status);
-         mW = await OW.blob()
-       } finally {
-         clearTimeout(OW)
-       }
-       const EW = await createImageBitmap(mW, {
-         premultiplyAlpha: "none",
-         colorSpaceConversion: "none"
-       });
-       try {
-         return xW(EW)
-       } finally {
-         EW.close()
-       }
-     }
-     const ZW = 8192;
- ... (146 more removed lines; see GitHub link above)
+         return vC.e.setItem(this.bloxdDiscordRefreshTokenKey, oC), lC
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L3884-L3885` → after: `L105-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L105-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/161.js#L105-L107) · [Before (L3884-L3885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/161.js#L3884-L3885)

```diff
-       stopped() {
-         return !0 === this.core.isStopped
+       hasCurrentUser() {
+         const CC = vC.e.getItem(this.bloxdDiscordRefreshTokenKey);
+         return !(0, bC.O)(CC)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L3887-L3893` → after: `L109-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L109-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/161.js#L109-L112) · [Before (L3887-L3893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/161.js#L3887-L3893)

```diff
-       async loadAndHandOver(WW, iW, OW, mW) {
-         let EW = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
-         if (this.stopped()) return null;
-         const NW = this.core.terrainTextureNames();
-         var PW;
-         if (0 === NW.length) return null === (PW = EW.onTaken) || void 0 === PW || PW.call(EW, null, new Set), !0;
-         let LW, wW;
+       async getCurrentUser(CC) {
+         const DC = vC.e.getItem(this.bloxdDiscordRefreshTokenKey);
+         if (!DC) return null;
+         let lC;
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L3895` → after: `L114-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L114-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/161.js#L114-L128) · [Before (L3895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/161.js#L3895)

```diff
-           LW = await WW(), wW = await lW(NW, LW, iW.decode)
+           const oC = await KC()((async () => {
+             try {
+               return await (0, PC.postJsonWithMetricsCookiesAndJsonResponse)(`${LC.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
+                 refreshToken: DC
+               }, {
+                 retries: 0
+               }, CC.getMetricsCookies())
+             } catch (lC) {
+               if (iC(lC)) throw new(KC().AbortError)(lC);
+               (0, cC.i)(lC)
+             }
+           }), {
+             retries: 3
+           });
+           lC = oC.accessToken, vC.e.setItem(this.bloxdDiscordRefreshTokenKey, oC.refreshToken)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L3897-L3901` → after: `L130-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L130-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/161.js#L130-L132) · [Before (L3897-L3901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/161.js#L3897-L3901)

```diff
-           return mW() ? null : (OW({
-             name: null,
-             url: null,
-             error: jW
-           }), !1)
+           if (iC(oC)) return vC.e.removeItem(this.bloxdDiscordRefreshTokenKey), null;
+           if ((0, cC.e)(oC)) throw oC;
+           return console.error("Failed to refresh Discord access token:", oC), null
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L3903-L3942` → after: `L134-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/161.js#L134-L135) · [Before (L3903-L3942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/161.js#L3903-L3942)

```diff
-         if (mW() || this.stopped()) return null;
-         for (const cW of wW.failures) OW(cW);
-         const tW = EW.allOrNothingExcept;
-         if (void 0 !== tW && wW.failures.some((WW => {
-             let {
-               name: iW
-             } = WW;
-             return null === iW || !tW.has(iW)
-           })) || !0 === iW.wholeAtlas && wW.failures.some((WW => {
-             let {
-               name: iW
-             } = WW;
-             return null === iW || null !== cW(iW)
-           }))) return !1;
-         const {
-           handOver: ZW
- ... (24 more removed lines; see GitHub link above)
+         return {
+           accessToken: lC
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L4156-L4176` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/161.js#L138-L139) · [Before (L4156-L4176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/161.js#L4156-L4176)

```diff
-     }
- 
-     function kW(WW) {
-       return Number(WW.strict) * mW.e.length + mW.e.indexOf(WW.program)
-     }
- 
-     function sW(WW) {
-       return "" === WW ? [] : WW.split(" ")
-     }
- 
-     function MW(WW) {
-       const iW = {
-         variantFlags: new Uint8Array(EW),
-         hooks: new Uint8Array(EW * NW),
-         moduleCodes: Array(EW).fill(""),
-         reads: Array(2 * EW).fill("")
- ... (5 more removed lines; see GitHub link above)
+       signOut() {
+         this.failPopup(new rC("Signed out of Discord during login")), vC.e.removeItem(this.bloxdDiscordRefreshTokenKey)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L4327-L4331` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/161.js#L144) · [Before (L4327-L4331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/161.js#L4327-L4331)

```diff
-       return !WW.hooks.vertex && !WW.hooks.surface && !WW.hooks.light
-     }
- 
-     function LW(WW, iW) {
-       return "off" !== iW && (null === WW || WW.some((WW => WW.key.strict === ("strict" === iW) && !PW(WW))))
+       return CC instanceof oC.e && 435 === CC.httpCode
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/162.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/162.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567)

#### 1. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L4-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/162.js#L4-L6) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/162.js#L4-L9)

```diff
-   7639: (WW, iW, OW) => {
-     OW.d(iW, {
-       e: () => MW,
-       i: () => KW,
-       l: () => kW,
-       m: () => UW
+   7945: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       BloxdFirebaseSdk: () => hC
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L11-L42` → after: `L8-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L8-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/162.js#L8-L160) · [Before (L11-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/162.js#L11-L42)

```diff
-     var mW = OW(7646);
-     const EW = 6,
-       NW = 3,
-       PW = 1,
-       LW = 2,
-       cW = 4,
-       wW = 8,
-       tW = 16,
-       ZW = 32,
-       xW = 64,
-       lW = 128,
-       AW = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight"];
- 
-     function bW(WW) {
-       if (!WW) return 0;
-       const iW = AW.indexOf(WW);
- ... (16 more removed lines; see GitHub link above)
+     var oC = lC(1301),
+       aC = lC(4178),
+       PC = lC(137),
+       AC = lC(125),
+       KC = lC(1941),
+       LC = lC(2350);
+     const vC = {
+       apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+       authDomain: "bloxd-ee1aa.firebaseapp.com",
+       projectId: "bloxd-ee1aa",
+       storageBucket: "bloxd-ee1aa.appspot.com",
+       messagingSenderId: "758847442742",
+       appId: "1:758847442742:web:7bb74eb261641e30f02d97"
+     };
+     var bC = lC(2033),
+       cC = lC(1974);
+ ... (137 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/163.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/163.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/163.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/163.js#L4)

```diff
-   53916: (WW, iW, OW) => {
+   7954: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/163.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/163.js#L6-L8)

```diff
-       compilePagePack: () => wW,
-       prefetchCompiler: () => LW,
-       reconcileHint: () => cW
+       BloxdDiscordActivitySdk: () => RC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L10-L25` → after: `L8-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L8-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/163.js#L8-L64) · [Before (L10-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/163.js#L10-L25)

```diff
-     var mW = OW(7621),
-       EW = OW(7656),
-       NW = OW(7637),
-       PW = OW(7648);
- 
-     function LW() {
-       (0, mW.loadPageShaderPackCompiler)()
-     }
-     async function cW() {
-       const WW = await (0, mW.loadPageShaderPackCompiler)();
-       await (WW ? (0, EW.reconcileStoredShaderPackHint)(WW) : (0, EW.forgetShaderPackActiveHint)())
-     }
-     async function wW(WW) {
-       const iW = await (0, mW.loadPageShaderPackCompiler)();
-       if (!iW) return {
-         status: "none"
+     var oC = lC(7960),
+       aC = lC(1361),
+       PC = lC(1312),
+       AC = lC(702),
+       KC = lC(1386),
+       LC = lC(2004),
+       vC = lC(1541),
+       bC = lC(907),
+       cC = lC(22),
+       hC = lC(1323),
+       kC = lC(3466),
+       QC = function(CC) {
+         return CC.APPLICATION_COMMANDS = "applications.commands", CC.IDENTIFY = "identify", CC.EMAIL = "email", CC.GUILDS = "guilds", CC.READ_DM_CHANNELS = "dm_channels.read", CC.WRITE_ACTIVITIES = "rpc.activities.write", CC
+       }(QC || {}),
+       rC = function(CC) {
+         return CC[CC.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", CC[CC.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", CC[CC.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", CC[CC.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", CC[CC.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", CC[CC.RATELIMITE … [truncated]
+ ... (41 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L27-L205` → after: `L66-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L66-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/163.js#L66-L76) · [Before (L27-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/163.js#L27-L205)

```diff
-       const OW = await (0, PW.c)(WW, iW),
-         LW = (0, EW.storedPackOutcome)(OW, iW);
-       if ("none" === LW.kind) return {
-         status: "none"
-       };
-       const cW = iW.dWW((0, EW.storedShaderPackFiles)(OW), (0, NW.shaderPackTextures)());
-       if ("blocked" === LW.kind) return {
-         status: "blocked",
-         messageKey: LW.messageKey,
-         variants: 0 === cW.errors.length ? cW.variants : null
-       };
-       if (cW.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", cW.errors), {
-         status: "none"
-       };
-       const {
-         name: wW,
- ... (163 more removed lines; see GitHub link above)
+     class RC {
+       constructor(CC) {
+         this.discordSdk = CC, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0
+       }
+       static async setup() {
+         console.log("Setting up Discord SDK with client id", hC.c.discordClientID);
+         const CC = new oC.c(hC.c.discordClientID);
+         let DC = !1;
+         setTimeout((() => {
+           DC || (console.warn("Discord SDK took too long to initialize"), (0, LC.reloadBloxd)())
+         }), 15e3), await CC.ready(), DC = !0;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L207-L208` → after: `L78-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L78-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/163.js#L78-L81) · [Before (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/163.js#L207-L208)

```diff
-           const iW = await (0, NW.r)(WW);
-           return iW ? await iW.requestDevice() : null
+           const {
+             enabled: DC
+           } = await CC.commands.encourageHardwareAcceleration();
+           DC || console.warn("Hardware acceleration not enabled in the Discord client")
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L210-L234` → after: `L83-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L83-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/163.js#L83-L196) · [Before (L210-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/163.js#L210-L234)

```diff
-           return console.error("Couldn't get a WebGPU device to validate the shader pack.", iW), null
-         }
-       }(mW);
-       if (!LW) return null;
-       let cW = !1;
-       LW.lost.then((() => {
-         cW = !0
-       }));
-       try {
-         const iW = await Promise.all(PW.validationModules.map((iW => async function(WW, iW, OW) {
-           iW.pushErrorScope("validation");
-           const mW = iW.createShaderModule({
-               code: OW.code
-             }),
-             EW = iW.popErrorScope(),
-             {
- ... (9 more removed lines; see GitHub link above)
+           console.error("Failed to encourage hardware acceleration in the Discord client", aC)
+         }
+         const lC = new RC(CC);
+         return lC.isMobilePlatform() && (lC.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
+           lC.applyDiscordSafeAreaNotch()
+         }))), lC
+       }
+       async updateActivityDescription(CC) {
+         const DC = ++this.activityUpdateId;
+         let lC, oC;
+         switch (CC) {
+           case "homePage":
+             lC = "Chilling in the Main Menu";
+             break;
+           case "inGame": {
+             const CC = await this.getInGameDescriptions();
+ ... (98 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L237-L255` → after: `L220-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L220-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/163.js#L220-L269) · [Before (L237-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/163.js#L237-L255)

```diff
-         }(WW, LW, iW))));
-         return cW ? null : wW(WW, WW.smW(iW.flat()), PW.offInStrict)
-       } catch (tW) {
-         return console.error("Couldn't validate the shader pack on WebGPU.", tW), null
-       } finally {
-         LW.destroy()
-       }
-     }
-     async function cW(WW, iW) {
-       var OW;
-       if (!(0, mW.shaderPackNeedsCheck)(WW, iW) || (0, mW.isOtherApiVersion)(WW)) return WW;
-       const EW = await LW(iW, (0, mW.storedShaderPackFiles)(WW));
-       if (!EW) return WW;
-       const NW = !1 === (null === (OW = WW.validation) || void 0 === OW ? void 0 : OW.ok) && !WW.validation.fromRecheck,
-         PW = {
-           ...WW,
- ... (3 more removed lines; see GitHub link above)
+         } catch (CC) {
+           return console.error("Failed to get user locale from Discord:", CC.stack), null
+         }
+       }
+       async getChannelName(CC) {
+         return this.discordSdk.commands.getChannel({
+           channel_id: CC
+         }).then((CC => CC.name)).catch((CC => "Your Current Discord Chat"))
+       }
+       async getDiscordContextFromChannelId(CC) {
+         const DC = await this.getChannelName(CC);
+         return aC.l.from({
+           type: aC.e.DM,
+           channelId: CC,
+           channelName: DC
+         })
+ ... (34 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L257-L267` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/163.js#L271) · [Before (L257-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/163.js#L257-L267)

```diff
-         };
-       return await (0, mW.replaceShaderPack)(WW, PW, iW) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), PW
-     }
- 
-     function wW(WW, iW, OW) {
-       return {
-         headerVersion: (0, mW.pageShaderPackValidationVersion)(WW),
-         ok: 0 === iW.length,
-         errors: iW.slice(0, PW),
-         moreErrors: Math.max(0, iW.length - PW),
-         offInStrict: OW
+         })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/164.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/164.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/164.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/164.js#L4)

```diff
-   7676: (WW, iW, OW) => {
+   7960: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/164.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/164.js#L6)

```diff
-       encodeBinaryMessageWithMetricsCookies: () => EW
+       c: () => AP,
+       e: () => Il
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L8` → after: `L9-L1605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L9-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/164.js#L9-L1605) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/164.js#L8)

```diff
-     var mW = OW(2478);
+     var oC = {};
+     lC.r(oC), lC.d(oC, {
+       d: () => ao,
+       f: () => Ko,
+       e: () => Ao,
+       g: () => gl,
+       k: () => Gl,
+       n: () => Zo,
+       p: () => Nl,
+       q: () => Mo,
+       r: () => wo,
+       v: () => To,
+       y: () => zl,
+       z: () => jo,
+       B: () => so,
+       E: () => Uo,
+ ... (1581 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L11` → after: `L1608-L3832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR1608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L1608-L3832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/164.js#L1608-L3832) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/164.js#L11)

```diff
-       return mW.l.toBuffer(WW)
+       if (CC instanceof oD) {
+         const DC = {};
+         for (const lC in CC.shape) {
+           const oC = CC.shape[lC];
+           DC[lC] = xD.create(lD(oC))
+         }
+         return new oD({
+           ...CC._def,
+           shape: () => DC
+         })
+       }
+       return CC instanceof DD ? new DD({
+         ...CC._def,
+         type: lD(CC.element)
+       }) : CC instanceof xD ? xD.create(lD(CC.unwrap())) : CC instanceof nD ? nD.create(lD(CC.unwrap())) : CC instanceof vD ? vD.create(CC.items.map((CC => lD(CC)))) : CC
+     }
+ ... (2209 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/165.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/165.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/165.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/165.js#L4)

```diff
-   7699: (WW, iW, OW) => {
+   7968: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L6-L8` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/165.js#L6-L7) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/165.js#L6-L8)

```diff
-       BloxdDiscordSDK: () => bW,
-       DiscordLoginCancelledError: () => AW,
-       discordPopupTimeoutMs: () => lW
+       BloxdMsnAccountSdk: () => cC,
+       MsnSdkAdaptor: () => rC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L10-L21` → after: `L9-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L9-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/165.js#L9-L103) · [Before (L10-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/165.js#L10-L21)

```diff
-     var mW = OW(154),
-       EW = OW(1220),
-       NW = OW(1111),
-       PW = OW(1126),
-       LW = OW.n(PW),
-       cW = OW(1185),
-       wW = OW(39),
-       tW = OW(643),
-       ZW = OW(1422),
-       xW = OW(1189);
-     const lW = 6e5;
-     class AW extends Error {
+     var oC = lC(1532),
+       aC = lC(1290),
+       PC = lC(5014),
+       AC = lC(702),
+       KC = lC(1988);
+     const LC = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
+     let vC = null;
+ 
+     function bC() {
+       return vC ??= async function() {
+         await (0, aC.b)(LC, {}, !1);
+         for (let CC = 0; CC < 50 && !window.$msstart; CC++) await (0, AC.Y)(100)
+       }(), vC
+     }
+     class cC {
+       constructor() {}
+ ... (79 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L23-L111` → after: `L105-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L105-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/165.js#L105-L154) · [Before (L23-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/165.js#L23-L111)

```diff
-         super(...arguments), this.name = NW.discordLoginCancelledErrorName
-       }
-     }
-     class bW {
-       constructor() {
-         this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirect … [truncated]
-         const WW = new URL(this.discordRedirectUrl).origin;
-         window.addEventListener("message", (iW => {
-           var OW;
-           if (iW.origin !== WW || "oauth_authentication_discord" !== (null === (OW = iW.data) || void 0 === OW ? void 0 : OW.type)) return;
-           if ("string" !== typeof iW.data.code || !iW.data.code) return void this.failPopup(new AW("Discord authentication was cancelled on Discord"));
-           const mW = this.popupWindowPromiseResolve;
-           this.resetPopupState(), null === mW || void 0 === mW || mW(iW.data.code)
-         }))
-       }
-       resetPopupState() {
- ... (73 more removed lines; see GitHub link above)
+         super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
+       }
+       static async setup() {
+         return await bC(), new rC
+       }
+       playVideoAd(CC, DC) {
+         this.playVideoOrRewarded("video", CC, CC)
+       }
+       playRewarded(CC, DC) {
+         this.playVideoOrRewarded("rewarded", CC, DC)
+       }
+       canShowBloxdAd(CC) {
+         for (const DC in QC)
+           if (CC.adId in QC[DC]) return !1;
+         return !0
+       }
+ ... (34 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L113` → after: `L156-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L156-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/165.js#L156-L170) · [Before (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/165.js#L113)

```diff
-           const mW = await LW()((async () => {
+           if (this.isCurrentlyClearingAllBanners) return;
+           this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
+         } catch (CC) {
+           console.log("AD: Error while clearing all msn banner ads", CC)
+         } finally {
+           this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
+         }
+       }
+       playVideoOrRewarded(CC, DC, lC) {
+         const oC = DC => {
+           console.error(`AD: Error while playing MSN ${CC} ad: `, DC), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), lC()
+         };
+         if (window.$msstart) {
+           console.log(`AD: Attempting to play MSN ${CC} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
+           const lC = async () => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L115-L119` → after: `L172-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L172-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/165.js#L172-L174) · [Before (L115-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/165.js#L115-L119)

```diff
-               return await (0, NW.postJsonWithMetricsCookiesAndJsonResponse)(`${cW.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
-                 refreshToken: iW
-               }, {
-                 retries: 0
-               }, WW.getMetricsCookies())
+               const lC = await window.$msstart.loadAdsAsync("rewarded" === CC),
+                 oC = await window.$msstart.showAdsAsync(lC.instanceId);
+               this.clearAllBannerAds(), await oC.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${CC} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), DC()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L121-L122` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/165.js#L176) · [Before (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/165.js#L121-L122)

```diff
-               if (jW(OW)) throw new(LW().AbortError)(OW);
-               throw OW
+               oC(lC)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L124-L136` → after: `L178-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L178-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/165.js#L178-L182) · [Before (L124-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/165.js#L124-L136)

```diff
-           }), {
-             retries: 3
-           });
-           OW = mW.accessToken, wW.e.setItem(this.bloxdDiscordRefreshTokenKey, mW.refreshToken)
-         } catch (mW) {
-           return jW(mW) ? (wW.e.removeItem(this.bloxdDiscordRefreshTokenKey), null) : (console.error("Failed to refresh Discord access token:", mW), null)
-         }
-         return {
-           accessToken: OW
-         }
-       }
-       signOut() {
-         this.failPopup(new AW("Signed out of Discord during login")), wW.e.removeItem(this.bloxdDiscordRefreshTokenKey)
+           };
+           window.adStartSoPause(null, {
+             preventMovement: !0
+           }), lC()
+         } else oC(`AD: Can't play MSN ${CC} ad because sdk is not loaded`)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L141` → after: `L187-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L187-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/165.js#L187-L209) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/165.js#L141)

```diff
-       return WW instanceof mW.c && 435 === WW.httpCode
+       let DC, lC;
+       switch (CC.placement) {
+         case "top":
+           DC = (window.innerWidth - CC.width) / 2, lC = hC;
+           break;
+         case "right":
+           DC = window.innerWidth - CC.width - hC, lC = window.innerHeight / 2 - CC.height / 2 - 10;
+           break;
+         case "left":
+           DC = hC, lC = window.innerHeight / 2 - CC.height / 2 - 10
+       }
+       return {
+         x1: DC,
+         y1: lC,
+         x2: DC + CC.width,
+         y2: lC + CC.height
+ ... (7 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/166.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/166.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172)

#### 1. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/166.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/166.js#L4)

```diff
-   7708: (WW, iW, OW) => {
+   7971: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/166.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/166.js#L6)

```diff
-       BloxdFirebaseSdk: () => xW
+       GameDistributionSdkAdaptor: () => PC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L8-L25` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/166.js#L8-L13) · [Before (L8-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/166.js#L8-L25)

```diff
-     var mW = OW(1964),
-       EW = OW(3960),
-       NW = OW(109),
-       PW = OW(100),
-       LW = OW(1787),
-       cW = OW(2152);
-     const wW = {
-       apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
-       authDomain: "bloxd-ee1aa.firebaseapp.com",
-       projectId: "bloxd-ee1aa",
-       storageBucket: "bloxd-ee1aa.appspot.com",
-       messagingSenderId: "758847442742",
-       appId: "1:758847442742:web:7bb74eb261641e30f02d97"
-     };
-     var tW = OW(1888),
-       ZW = OW(1813);
- ... (2 more removed lines; see GitHub link above)
+     var oC = lC(1532),
+       aC = lC(1290);
+     class PC extends oC.c {
+       constructor(CC) {
+         super(), this.setOnEndCb = CC, this.name = "gamedistribution"
+       }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L27-L127` → after: `L15-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L15-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/166.js#L15-L46) · [Before (L27-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/166.js#L27-L127)

```diff
-         try {
-           return await xW.setupInternal()
-         } catch (WW) {
-           return console.error("Failed to setup Firebase SDK:", WW), null
-         }
-       }
-       static async setupInternal() {
-         const WW = await Promise.all([OW.e(303), OW.e(302)]).then((() => OW(42026))),
-           iW = await Promise.all([OW.e(303), OW.e(304)]).then((() => OW(42045))),
-           lW = await Promise.all([OW.e(303), OW.e(305)]).then((() => OW(42048))),
-           AW = WW.initializeApp({
-             ...wW,
-             measurementId: EW.bloxdGa4MeasurementId
-           });
-         (0, EW.setUpGtag)(), window.gtag("config", EW.bloxdGa4MeasurementId), (0, EW.markBloxdGa4Configured)(), window.gtag("config", "AW-16469618203");
-         const bW = iW.getAnalytics(AW),
- ... (85 more removed lines; see GitHub link above)
+         let CC;
+         let DC;
+         return window.GD_OPTIONS = {
+           gameId: "b35b336d21654aa5a378480d13ed7225",
+           onEvent: lC => {
+             const oC = () => {
+               DC && (window.adCompleteSoResume(), DC = !1), CC && (CC(), CC = null)
+             };
+             switch (lC.name) {
+               case "SDK_GAME_START":
+                 console.log("Gamedis SDK_GAME_START"), DC = !1, CC ? (CC(), CC = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
+                 break;
+               case "SDK_GAME_PAUSE":
+                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
+                   preventMovement: !0
+                 }), DC = !0;
+ ... (16 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L130-L160` → after: `L49-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L49-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/166.js#L49-L64) · [Before (L130-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/166.js#L130-L160)

```diff
-           async getCurrentUser(WW) {
-             const iW = UW.currentUser;
-             if (iW) {
-               const {
-                 signInProvider: OW
-               } = await iW.getIdTokenResult(!1);
-               if (OW === mW.i[WW]) return iW
-             }
-             const OW = (0, cW.c)(WW);
-             if (null === OW) return null;
-             try {
-               return await YW(OW, "getCurrentUser")
-             } catch (EW) {
-               return console.error(`Failed to get the current ${WW} user from the app:`, EW), null
-             }
-           }
- ... (15 more removed lines; see GitHub link above)
+         }, await (0, aC.b)("https://html5.api.gamedistribution.com/main.min.js", {
+           id: "gamedistribution-jssdk"
+         }), new PC((DC => {
+           CC = DC
+         }))
+       }
+       playVideoAd(CC, DC) {
+         this.setOnEndCb(CC), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
+       }
+       willRequestBanner() {
+         return void 0 !== window.gdsdk.AdType.Display
+       }
+       renderBanner(CC) {
+         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(CC.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, CC.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
+           containerId: CC.divId
+         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((CC => console.info(CC)))) : console.error("window.gdsdk.AdType.Display is undefined")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/167.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/167.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73)

#### 1. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/167.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/167.js#L4)

```diff
-   7717: (WW, iW, OW) => {
+   7979: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/167.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/167.js#L6)

```diff
-       BloxdDiscordActivitySdk: () => sW
+       CoolMathGamesSdkAdaptor: () => PC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L8-L67` → after: `L8-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/167.js#L8-L24) · [Before (L8-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/167.js#L8-L67)

```diff
-     var mW = OW(7720),
-       EW = OW(1220),
-       NW = OW(1172),
-       PW = OW(643),
-       LW = OW(1244),
-       cW = OW(1856),
-       wW = OW(1351),
-       tW = OW(805),
-       ZW = OW(25),
-       xW = OW(1189),
-       lW = OW(3245),
-       AW = function(WW) {
-         return WW.APPLICATION_COMMANDS = "applications.commands", WW.IDENTIFY = "identify", WW.EMAIL = "email", WW.GUILDS = "guilds", WW.READ_DM_CHANNELS = "dm_channels.read", WW.WRITE_ACTIVITIES = "rpc.activities.write", WW
-       }(AW || {}),
-       bW = function(WW) {
-         return WW[WW.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", WW[WW.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", WW[WW.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", WW[WW.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", WW[WW.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", WW[WW.RATELIMITE … [truncated]
- ... (44 more removed lines; see GitHub link above)
+     var oC = lC(1532),
+       aC = lC(1290);
+     class PC extends oC.c {
+       constructor() {
+         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
+           console.error("adBreakStartCallback not set")
+         }, this.adBreakCompleteCallback = () => {
+           console.error("adBreakCompleteCallback not set")
+         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
+       }
+       doAdBreakStart() {
+         this.adBreakStartCallback();
+         const CC = document.getElementsByClassName("ads-popup");
+         for (const DC of CC) DC instanceof HTMLElement && (DC.style.position = "fixed")
+       }
+       doAdBreakComplete() {
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L70-L75` → after: `L27-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L27-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/167.js#L27-L38) · [Before (L70-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/167.js#L70-L75)

```diff
-         console.log("Setting up Discord SDK with client id", xW.d.discordClientID);
-         const WW = new mW.e(xW.d.discordClientID);
-         let iW = !1;
-         setTimeout((() => {
-           iW || (console.warn("Discord SDK took too long to initialize"), (0, cW.reloadBloxd)())
-         }), 15e3), await WW.ready(), iW = !0;
+         return await (0, aC.b)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, aC.b)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new PC
+       }
+       playVideoAd(CC, DC) {
+         this.adBreakStartCallback = () => {
+           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
+             preventMovement: !0
+           })
+         }, this.adBreakCompleteCallback = () => {
+           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), CC()
+         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
+       }
+       onGameplayStart() {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L77-L133` → after: `L40-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L40-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/167.js#L40-L42) · [Before (L77-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/167.js#L77-L133)

```diff
-           const {
-             enabled: iW
-           } = await WW.commands.encourageHardwareAcceleration();
-           iW || console.warn("Hardware acceleration not enabled in the Discord client")
-         } catch (EW) {
-           console.error("Failed to encourage hardware acceleration in the Discord client", EW)
-         }
-         const OW = new sW(WW);
-         return OW.isMobilePlatform() && (OW.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
-           OW.applyDiscordSafeAreaNotch()
-         }))), OW
-       }
-       async updateActivityDescription(WW) {
-         const iW = ++this.activityUpdateId;
-         let OW, mW;
-         switch (WW) {
- ... (41 more removed lines; see GitHub link above)
+           window.parent.cmgGameEvent("start")
+         } catch {
+           console.log("Couldn't access cmgGameEvent on parent")
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L136-L152` → after: `L45-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L45-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/167.js#L45-L50) · [Before (L136-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/167.js#L136-L152)

```diff
-       async getGameVerbAndTitle(WW) {
-         var iW;
-         const OW = "Playing";
-         if ((0, PW.K)(WW)) return {
-           verb: OW,
-           title: "Bloxd"
-         };
-         const mW = (0, tW.o)(WW);
-         var EW;
-         if (null !== mW) return {
-           verb: null !== (EW = kW[WW]) && void 0 !== EW ? EW : UW[mW.type],
-           title: await (0, NW.y)(LW.b.ENGLISH, mW.title)
-         };
-         const cW = await (0, lW.e)(WW);
-         return {
-           verb: null !== (iW = cW && UW[cW.gameCategory]) && void 0 !== iW ? iW : OW,
- ... (1 more removed lines; see GitHub link above)
+       onGameplayStop() {}
+       onGameEntered() {
+         try {
+           window.parent.cmgGameEvent("start")
+         } catch {
+           console.log("Couldn't access cmgGameEvent on parent")
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L155-L271` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/167.js#L53) · [Before (L155-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/167.js#L155-L271)

```diff
-       getCurrentChannelType() {
-         const {
-           channelId: WW,
-           guildId: iW
-         } = this.getCurrentChannelAndGuild();
-         return null !== iW ? EW.d.GUILD : null !== WW ? EW.d.DM : null
-       }
-       getRequiredScopeForCurrentChannel() {
-         const WW = this.getCurrentChannelType(),
-           iW = [AW.APPLICATION_COMMANDS, AW.IDENTIFY, AW.EMAIL, AW.GUILDS, AW.WRITE_ACTIVITIES];
-         switch (WW) {
-           case EW.d.DM:
-           case EW.d.GUILD:
-             return [...iW];
-           default:
-             throw new Error(`Unknown Discord channel type: ${WW}`)
- ... (101 more removed lines; see GitHub link above)
+       onGameExited() {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/168.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/168.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L4-L4793` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/168.js#L4-L6) · [Before (L4-L4793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/168.js#L4-L4793)

```diff
-   7720: (WW, iW, OW) => {
-     OW.d(iW, {
-       e: () => LN,
-       i: () => DO
-     });
-     var mW = {};
-     OW.r(mW), OW.d(mW, {
-       c: () => Nm,
-       h: () => cm,
-       g: () => Lm,
-       l: () => zO,
-       n: () => rO,
-       o: () => um,
-       p: () => Wm,
-       r: () => em,
-       u: () => ym,
- ... (4774 more removed lines; see GitHub link above)
+   7986: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       AdMobSdkAdaptor: () => wC
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L4795-L4940` → after: `L8-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/168.js#L8-L15) · [Before (L4795-L4940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/168.js#L4795-L4940)

```diff
-     const ZE = zi({
-         code: gi(),
-         message: vi().optional()
-       }),
-       xE = zi({
-         evt: vi().nullable(),
-         nonce: vi().nullable(),
-         data: Gi().nullable(),
-         cmd: vi()
-       }).passthrough();
- 
-     function lE(WW) {
-       const iW = xE.parse(WW);
-       return null != iW.evt ? iW.evt === gm ? pm.parse(iW) : function(WW) {
-         const iW = WW.evt;
-         if (!(iW in Dm)) throw new Error(`Unrecognized event type ${WW.evt}`);
- ... (130 more removed lines; see GitHub link above)
+     var oC = lC(1532),
+       aC = lC(22),
+       PC = lC(1941),
+       AC = lC(1974),
+       KC = lC(216),
+       LC = lC(1731),
+       vC = lC(1744),
+       bC = lC(1735);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L4962-L5000` → after: `L19-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L19-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/168.js#L19-L29) · [Before (L4962-L5000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/168.js#L4962-L5000)

```diff
-         mW.name = WW
-       } catch (EW) {}
-       return mW.DNS = "6ba7b810-9dad-11d1-80b4-00c04fd430c8", mW.URL = "6ba7b811-9dad-11d1-80b4-00c04fd430c8", mW
-     }
- 
-     function qE(WW) {
-       return 14 + (WW + 64 >>> 9 << 4) + 1
-     }
- 
-     function RE(WW, iW) {
-       var OW = (65535 & WW) + (65535 & iW);
-       return (WW >> 16) + (iW >> 16) + (OW >> 16) << 16 | 65535 & OW
-     }
- 
-     function GE(WW, iW, OW, mW, EW, NW) {
-       return RE((PW = RE(RE(iW, WW), RE(mW, NW))) << (LW = EW) | PW >>> 32 - LW, OW);
- ... (23 more removed lines; see GitHub link above)
+         (0, vC.n)({
+           type: "milestone",
+           milestone: CC,
+           durationMs: (0, bC.d)(DC, KC.$),
+           ...void 0 !== lC && {
+             elementValue: lC
+           },
+           ...(0, LC.b)()
+         })
+       } catch (oC) {
+         console.error("App ad milestones failed:", oC)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L5032-L5039` → after: `L36-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L36-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/168.js#L36-L38) · [Before (L5032-L5039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/168.js#L5032-L5039)

```diff
-     function WN(WW, iW, OW) {
-       var mW = (WW = WW || {}).random || (WW.rng || QE)();
-       if (mW[6] = 15 & mW[6] | 64, mW[8] = 63 & mW[8] | 128, iW) {
-         OW = OW || 0;
-         for (var EW = 0; EW < 16; ++EW) iW[OW + EW] = mW[EW];
-         return iW
-       }
-       return CE(mW)
+     function rC(CC) {
+       const DC = kC.find((DC => DC.requestName === CC));
+       void 0 === DC || DC.opened || (DC.opened = !0, cC("app_ad_opened", performance.now() - DC.requestedAtMs))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L5042-L5051` → after: `L41-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L41-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/168.js#L41-L68) · [Before (L5042-L5051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/168.js#L5042-L5051)

```diff
-     function iN(WW, iW, OW, mW) {
-       switch (WW) {
-         case 0:
-           return iW & OW ^ ~iW & mW;
-         case 1:
-         case 3:
-           return iW ^ OW ^ mW;
-         case 2:
-           return iW & OW ^ iW & mW ^ OW & mW
-       }
+     function yC(CC, DC, lC, oC, aC) {
+       const KC = performance.now();
+       queueMicrotask((() => {
+         ! function(CC, DC, lC, oC, aC, KC) {
+           cC("app_ad_requested", lC, CC), QC || (QC = !0, (0, PC.j)(rC));
+           const LC = {
+             requestName: DC,
+             requestedAtMs: lC,
+             opened: !1
+           };
+           kC.push(LC);
+           let vC = !1;
+           const bC = () => {
+             !vC && document.hidden && (vC = !0, cC("app_ad_hidden_proxy", performance.now() - lC))
+           };
+           document.addEventListener("visibilitychange", bC);
+ ... (12 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L5055` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/168.js#L72) · [Before (L5055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/168.js#L5055)

```diff
-       return WW << iW | WW >>> 32 - iW
+       document.removeEventListener("visibilitychange", DC), kC.splice(kC.indexOf(CC), 1)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L5057-L5079` → after: `L74-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L74-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/168.js#L74-L101) · [Before (L5057-L5079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/168.js#L5057-L5079)

```diff
-     BE("v5", 80, (function(WW) {
-       var iW = [1518500249, 1859775393, 2400959708, 3395469782],
-         OW = [1732584193, 4023233417, 2562383102, 271733878, 3285377520];
-       if ("string" === typeof WW) {
-         var mW = unescape(encodeURIComponent(WW));
-         WW = [];
-         for (var EW = 0; EW < mW.length; ++EW) WW.push(mW.charCodeAt(EW))
-       } else Array.isArray(WW) || (WW = Array.prototype.slice.call(WW));
-       WW.push(128);
-       for (var NW = WW.length / 4 + 2, PW = Math.ceil(NW / 16), LW = new Array(PW), cW = 0; cW < PW; ++cW) {
-         for (var wW = new Uint32Array(16), tW = 0; tW < 16; ++tW) wW[tW] = WW[64 * cW + 4 * tW] << 24 | WW[64 * cW + 4 * tW + 1] << 16 | WW[64 * cW + 4 * tW + 2] << 8 | WW[64 * cW + 4 * tW + 3];
-         LW[cW] = wW
-       }
-       LW[PW - 1][14] = 8 * (WW.length - 1) / Math.pow(2, 32), LW[PW - 1][14] = Math.floor(LW[PW - 1][14]), LW[PW - 1][15] = 8 * (WW.length - 1) & 4294967295;
-       for (var ZW = 0; ZW < PW; ++ZW) {
-         for (var xW = new Uint32Array(80), lW = 0; lW < 16; ++lW) xW[lW] = LW[ZW][lW];
- ... (7 more removed lines; see GitHub link above)
+     var XC = lC(157),
+       RC = lC(5014),
+       EC = lC(382),
+       xC = lC(1997);
+     const nC = {
+       mobileAndroid: {
+         banners: {
+           leaderboard_1: "ca-app-pub-5991928098122027/7081016880",
+           leaderboard_4: "ca-app-pub-5991928098122027/6301601920",
+           leaderboard_5: "ca-app-pub-5991928098122027/7592152779",
+           skyscraper_1: "ca-app-pub-5991928098122027/1026744422",
+           skyscraper_2: "ca-app-pub-5991928098122027/3483866894",
+           square_1: "ca-app-pub-5991928098122027/6381115670"
+         },
+         rewarded: "ca-app-pub-5991928098122027/5726886857",
+         interstitial: "ca-app-pub-5991928098122027/1979213537"
+ ... (12 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L5081-L5083` → after: `L103-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/168.js#L103-L104) · [Before (L5081-L5083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/168.js#L5081-L5083)

```diff
-       return [OW[0] >> 24 & 255, OW[0] >> 16 & 255, OW[0] >> 8 & 255, 255 & OW[0], OW[1] >> 24 & 255, OW[1] >> 16 & 255, OW[1] >> 8 & 255, 255 & OW[1], OW[2] >> 24 & 255, OW[2] >> 16 & 255, OW[2] >> 8 & 255, 255 & OW[2], OW[3] >> 24 & 255, OW[3] >> 16 & 255, OW[3] >> 8 & 255, 255 … [truncated]
-     }));
-     class mN extends Error {
+     };
+     class wC extends oC.c {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L5085-L5206` → after: `L106-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L106-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/168.js#L106-L113) · [Before (L5085-L5206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/168.js#L5085-L5206)

```diff
-         let iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
-         super(iW), this.code = WW, this.message = iW, this.name = "Discord SDK Error"
-       }
-     }
-     const EN = ["log", "warn", "debug", "info", "error"];
-     var NN;
-     ! function(WW) {
-       WW[WW.HANDSHAKE = 0] = "HANDSHAKE", WW[WW.FRAME = 1] = "FRAME", WW[WW.CLOSE = 2] = "CLOSE", WW[WW.HELLO = 3] = "HELLO"
-     }(NN || (NN = {}));
-     const PN = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.c … [truncated]
-     class LN {
-       getTransfer(WW) {
-         var iW;
-         switch (WW.cmd) {
-           case zO.SUBSCRIBE:
-           case zO.UNSUBSCRIBE:
- ... (106 more removed lines; see GitHub link above)
+         super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.bannerFirstResponseSeen = new Set, this.fullScreenAdsInFlight = 0, this.adUnitIds = nC[CC], PC.d.on("ads.bannerStatus", (CC => {
+           let {
+             placementId: DC,
+             shown: lC,
+             error: oC
+           } = CC;
+           const aC = !this.bannerFirstResponseSeen.has(DC);
+           this.bannerFirstResponseSeen.add(DC), aC ? ((0, xC.h)(lC), lC ? console.log(`AD ${DC}: AdMob banner loaded`) : console.warn(`AD ${DC}: AdMob banner failed to load: ${oC}`)) : lC || console.warn(`AD ${DC}: AdMob banner refresh failed: ${oC}`)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L5209-L5221` → after: `L116-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L116-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/168.js#L116-L118) · [Before (L5209-L5221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/168.js#L5209-L5221)

```diff
-       handshake() {
-         var WW;
-         null === (WW = this.source) || void 0 === WW || WW.postMessage([NN.HANDSHAKE, {
-           v: 1,
-           encoding: "json",
-           client_id: this.clientId,
-           frame_id: this.frameId
-         }], this.sourceOrigin)
-       }
-       addOnReadyListener() {
-         this.eventBus.once(Dm.READY, (() => {
-           this.overrideConsoleLogging(), this.isReady = !0
-         }))
+       static async setup() {
+         const CC = "mobileIos" === XC.siteUsed ? "mobileIos" : "mobileAndroid";
+         return console.log(`AD: AdMobSDK initialised for ${CC}`), new wC(CC)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L5223-L5228` → after: `L120-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L120-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/168.js#L120-L125) · [Before (L5223-L5228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/168.js#L5223-L5228)

```diff
-       overrideConsoleLogging() {
-         if (this.configuration.disableConsoleLogOverride) return;
-         const WW = (WW, iW) => {
-           this.commands.captureLog({
-             level: WW,
-             message: iW
+       muteGameDuring(CC) {
+         return this.fullScreenAdsInFlight++, aC.e.set({
+           soundOnFromAd: !1
+         }), CC.finally((() => {
+           this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && aC.e.set({
+             soundOnFromAd: !0
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L5243-L6236` → after: `L129-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L129-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/168.js#L129-L146) · [Before (L5243-L6236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/168.js#L5243-L6236)

```diff
-       handleClose(WW) {
-         ZE.parse(WW)
-       }
-       handleHandshake() {}
-       handleFrame(WW) {
-         var iW, OW;
-         let mW;
-         try {
-           mW = lE(WW)
-         } catch (EW) {
-           return console.error("Failed to parse", WW), void console.error(EW)
-         }
-         if ("DISPATCH" === mW.cmd) this.eventBus.emit(mW.evt, mW.data);
-         else {
-           if (mW.evt === gm) {
-             if (null != mW.nonce) return null === (iW = this.pendingCommands.get(mW.nonce)) || void 0 === iW || iW.reject(mW.data), void this.pendingCommands.delete(mW.nonce);
- ... (978 more removed lines; see GitHub link above)
+       playRewarded(CC, DC) {
+         const lC = this.adUnitIds.rewarded,
+           oC = PC.d.request("ads.showRewarded", {
+             placementId: lC
+           });
+         yC("rewarded", "ads.showRewarded", oC, this.muteGameDuring(oC).then((lC => {
+           let {
+             rewarded: oC
+           } = lC;
+           oC ? CC() : DC()
+         }), (CC => {
+           console.warn(`AD ${lC}: AdMob rewarded failed:`, CC), DC()
+         })), (CC => {
+           let {
+             rewarded: DC
+           } = CC;
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L6238-L6248` → after: `L148-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L148-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/168.js#L148-L162) · [Before (L6238-L6248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/168.js#L6238-L6248)

```diff
- 
-       function Qi(WW) {
-         if (null != WW) {
-           try {
-             return zW.call(WW)
-           } catch (iW) {}
-           try {
-             return WW + ""
-           } catch (iW) {}
-         }
-         return ""
+       playVideoAd(CC, DC) {
+         const lC = this.adUnitIds.interstitial,
+           oC = PC.d.request("ads.showInterstitial", {
+             placementId: lC
+           });
+         yC(DC, "ads.showInterstitial", oC, this.muteGameDuring(oC).then((() => {
+           CC()
+         }), (DC => {
+           console.warn(`AD ${lC}: AdMob interstitial failed:`, DC), CC()
+         })), (CC => {
+           let {
+             shown: DC
+           } = CC;
+           return DC ? "shown" : "not_shown"
+         }))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L6250-L6259` → after: `L164-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L164-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/168.js#L164-L178) · [Before (L6250-L6259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/168.js#L6250-L6259)

```diff
- 
-       function WO(WW, iW) {
-         if ("function" != typeof WW || iW && "function" != typeof iW) throw new TypeError("Expected a function");
-         var OW = function() {
-           var mW = arguments,
-             EW = iW ? iW.apply(this, mW) : mW[0],
-             NW = OW.cache;
-           if (NW.has(EW)) return NW.get(EW);
-           var PW = WW.apply(this, mW);
-           return OW.cache = NW.set(EW, PW), PW
+       renderBanner(CC) {
+         const DC = (0, RC.b)(CC),
+           lC = this.adUnitIds.banners[DC];
+         if (void 0 === lC) return;
+         const oC = document.getElementById(CC.divId);
+         if (!oC) return void console.warn(`AD ${DC}: AdMob renderBanner called but div ${CC.divId} is not in DOM`);
+         const aC = oC.getBoundingClientRect(),
+           AC = window.innerWidth,
+           KC = window.innerHeight;
+         if (0 === AC || 0 === KC) return void console.warn(`AD ${DC}: AdMob renderBanner skipped \u2014 viewport has zero dimension`);
+         const LC = {
+           x1: EC.d.clamp(aC.left / AC * 100, 0, 100),
+           y1: EC.d.clamp(aC.top / KC * 100, 0, 100),
+           x2: EC.d.clamp(aC.right / AC * 100, 0, 100),
+           y2: EC.d.clamp(aC.bottom / KC * 100, 0, 100)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L6261-L6308` → after: `L180-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L180-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/168.js#L180-L183) · [Before (L6261-L6308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/168.js#L6261-L6308)

```diff
-         return OW.cache = new(WO.Cache || yi), OW
-       }
- 
-       function iO(WW, iW) {
-         return WW === iW || WW !== WW && iW !== iW
-       }
- 
-       function OO(WW) {
-         return function(WW) {
-           return cO(WW) && EO(WW)
-         }(WW) && FW.call(WW, "callee") && (!Ni.call(WW, "callee") || QW.call(WW) == NW)
-       }
-       WO.Cache = yi;
-       var mO = Array.isArray;
- 
-       function EO(WW) {
- ... (32 more removed lines; see GitHub link above)
+         this.bannerPlacementByBloxdId.set(DC, lC), console.log(`AD ${DC}: AdMob renderBanner placementId=${lC} box=`, LC), (0, xC.g)("site_sdk"), PC.d.emit("ads.showBanner", {
+           placementId: lC,
+           ...LC
+         })
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L6310-L6312` → after: `L185-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L185-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/168.js#L185-L190) · [Before (L6310-L6312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/168.js#L6310-L6312)

```diff
- 
-       function lO(WW) {
-         return WW
+       clearBanner(CC) {
+         const DC = (0, RC.b)(CC),
+           lC = this.bannerPlacementByBloxdId.get(DC);
+         void 0 !== lC && (this.bannerPlacementByBloxdId.delete(DC), this.bannerFirstResponseSeen.delete(lC), console.log(`AD ${DC}: AdMob clearBanner placementId=${lC}`), PC.d.emit("ads.hideBanner", {
+           placementId: lC
+         }))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L6314-L6323` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/168.js#L192-L193) · [Before (L6314-L6323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/168.js#L6314-L6323)

```diff
-       WW.exports = function(WW, iW, OW) {
-         var mW, EW = mO(WW) || ZO(WW);
-         if (iW = Vi(iW), null == OW)
-           if (EW || LO(WW)) {
-             var NW = WW.constructor;
-             OW = EW ? mO(WW) ? new NW : [] : NO(NW) ? LO(mW = mi(WW)) ? Ei(mW) : {} : {}
-           } else OW = {};
-         return (EW ? pW : di)(WW, (function(WW, mW, EW) {
-           return iW(OW, WW, mW, EW)
-         })), OW
+       canShowBloxdAd(CC) {
+         return !1
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L6325-L6329` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/168.js#L195) · [Before (L6325-L6329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/168.js#L6325-L6329)

```diff
-     }(pN, pN.exports);
-     "function" === typeof SuppressedError && SuppressedError;
-     const {
-       l: fN
-     } = mW
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/169.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/169.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/169.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/169.js#L4)

```diff
-   7726: (WW, iW, OW) => {
+   7991: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/169.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/169.js#L6-L7)

```diff
-       BloxdMsnAccountSdk: () => ZW,
-       MsnSdkAdaptor: () => bW
+       AdinPlaySdkAdaptor: () => bC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L9-L15` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/169.js#L8-L12) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/169.js#L9-L15)

```diff
-     var mW = OW(1343),
-       EW = OW(1162),
-       NW = OW(4712),
-       PW = OW(643),
-       LW = OW(1830);
-     const cW = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
-     let wW = null;
+     var oC = lC(1532),
+       aC = lC(1290),
+       PC = lC(264),
+       AC = lC(4178),
+       KC = lC(4183);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L17-L21` → after: `L14-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L14-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/169.js#L14-L31) · [Before (L17-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/169.js#L17-L21)

```diff
-     function tW() {
-       return wW ??= async function() {
-         await (0, EW.d)(cW, {}, !1);
-         for (let WW = 0; WW < 50 && !window.$msstart; WW++) await (0, PW.R)(100)
-       }(), wW
+     function LC(CC) {
+       let DC = 0;
+       CC("addEventListener", 2, ((CC, lC) => {
+         if (!lC) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
+         !1 === CC.gdprApplies && (0, AC.noteNoGdprChoiceComing)();
+         const oC = function(CC) {
+           const DC = "useractioncomplete" === CC.eventStatus || "tcloaded" === CC.eventStatus && !!CC.tcString;
+           return CC.gdprApplies && DC ? KC.b.every((DC => !0 === CC.purpose.consents[DC])) : null
+         }(CC);
+         if (null === oC) return;
+         const aC = ++DC;
+         if (!oC) return void(0, AC.updateAnalyticsConsent)(!1);
+         const PC = window.__tcfapi;
+         PC ? PC("getNonIABVendorConsents", 2, ((CC, lC) => {
+           var oC;
+           aC === DC && (0, AC.updateAnalyticsConsent)(lC && !0 === (null === (oC = CC.nonIabVendorConsents) || void 0 === oC ? void 0 : oC[5]))
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L23-L102` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/169.js#L33) · [Before (L23-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/169.js#L23-L102)

```diff
-     class ZW {
-       constructor() {}
-       static async setup() {
-         if (null !== (0, LW.c)()) return new ZW;
-         try {
-           await Promise.race([tW(), (0, PW.R)(1e4).then((() => {
-             throw new Error("Not loaded after 10000ms")
-           }))])
-         } catch (WW) {
-           return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", WW), null
-         }
-         return window.$msstart ? new ZW : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
-       }
-       async getSignedInUser() {
-         const WW = (0, LW.c)();
-         if (null !== WW) return WW;
- ... (64 more removed lines; see GitHub link above)
+     const vC = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"];
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L105` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/169.js#L36) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/169.js#L105)

```diff
-         super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
+         super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = vC
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L108` → after: `L39-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L39-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/169.js#L39-L63) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/169.js#L108)

```diff
-         return await tW(), new bW
+         return (0, PC.canonicaliseZonesWhenIdle)(vC), (0, AC.setUpGtag)({
+             tcfCmp: !0
+           }), await (0, aC.b)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
+           function() {
+             if (window.__tcfapi) return void LC(window.__tcfapi);
+             let CC = 0;
+             const DC = window.setInterval((() => {
+               CC++;
+               const lC = window.__tcfapi;
+               lC ? (window.clearInterval(DC), LC(lC)) : CC >= 150 && window.clearInterval(DC)
+             }), 200)
+           }(), new bC
+       }
+       playRewarded(CC, DC) {
+         if ("undefined" !== typeof window.aiptag.adplayer) {
+           console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
+ ... (9 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L111` → after: `L66-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L66-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/169.js#L66-L70) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/169.js#L111)

```diff
-         this.playVideoOrRewarded("video", WW, WW)
+         "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (DC ? ` (alias: ${DC})` : "")), window.aiptag.cmd.player.push((function() {
+           window.aiptag.adplayer.startPreRoll({
+             alias: DC
+           })
+         })), window.adStartSoPause(CC)) : (CC(), console.error("AIP ad lib not loaded, no ad playing"))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L113-L114` → after: `L72-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/169.js#L72-L73) · [Before (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/169.js#L113-L114)

```diff
-       playRewarded(WW, iW) {
-         this.playVideoOrRewarded("rewarded", WW, iW)
+       willRequestBanner() {
+         return "undefined" !== typeof window.aiptag.adplayer
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L116-L119` → after: `L75-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L75-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/169.js#L75-L86) · [Before (L116-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/169.js#L116-L119)

```diff
-       canShowBloxdAd(WW) {
-         for (const iW in AW)
-           if (WW.adId in AW[iW]) return !1;
-         return !0
+       renderBanner(CC) {
+         if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
+         const {
+           divId: DC,
+           alias: lC
+         } = CC;
+         window.aiptag.cmd.display.push((function() {
+           window.aipDisplayTag.display({
+             adUnitName: DC,
+             alias: lC
+           })
+         })), console.log("AD: Requested aip banner", document.getElementById(CC.divId), lC ? `(alias: ${lC})` : "")
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L121-L149` → after: `L88-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L88-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/169.js#L88-L91) · [Before (L121-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/169.js#L121-L149)

```diff
-       async renderBanner(WW) {
-         if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,NW.c)(WW)}: msn placement is already showing so not requesting`);
-         const iW = AW[WW.adType][WW.adId];
-         if ((0, PW.K)(iW)) return void console.warn(`AD ${(0,NW.c)(WW)}: no msn placement is configured for this bloxd placement so not showing any ad`);
-         const OW = [];
-         for (const mW of iW)
-           for (const WW of lW[mW])
-             if (WW.width <= window.innerWidth - 40 && WW.height <= window.innerHeight - 40) {
-               const iW = {
-                 placement: mW,
-                 width: WW.width,
-                 height: WW.height
-               };
-               if (!OW.some((WW => UW(iW, WW)))) {
-                 OW.push(iW);
-                 break
- ... (13 more removed lines; see GitHub link above)
+       clearBanner(CC) {
+         "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
+           window.aipDisplayTag.destroy(CC.divId)
+         })), console.log(`AD: Clearing aip banner ad ${CC.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L151-L152` → after: `L93-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L93-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/169.js#L93-L96) · [Before (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/169.js#L151-L152)

```diff
-       async clearBanner(WW) {
-         null !== this.currentlyShowingBannerPlacement && (0, NW.c)(WW) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,NW.c)(WW)}: Attempting to clear msn banner ads for banner`, WW), await this.clearAllBannerAds())
+       setBannerAutoRefreshEnabled(CC, DC) {
+         window.aiptag.cmd.display.push((function() {
+           window.aipDisplayTag.setAutoRefresh(CC.divId, DC)
+         }))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L154-L162` → after: `L98-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L98-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/169.js#L98-L103) · [Before (L154-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/169.js#L154-L162)

```diff
-       async clearAllBannerAds() {
-         try {
-           if (this.isCurrentlyClearingAllBanners) return;
-           this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
-         } catch (WW) {
-           console.log("AD: Error while clearing all msn banner ads", WW)
-         } finally {
-           this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
-         }
+       newPageSession() {
+         console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
+           window.__VM.push((function(CC, DC) {
+             DC.Instances.pageManager.newPageSession(!1)
+           }))
+         }))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/170.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/170.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/170.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/170.js#L4)

```diff
-   7730: (WW, iW, OW) => {
+   8e3: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/170.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/170.js#L6)

```diff
-       GameDistributionSdkAdaptor: () => NW
+       AdsenseForGamesSdkAdaptor: () => PC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/170.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/170.js#L8-L9)

```diff
-     var mW = OW(1343),
-       EW = OW(1162);
+     var oC = lC(1532),
+       aC = lC(1290);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L11-L12` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/170.js#L11-L12) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/170.js#L11-L12)

```diff
-       constructor(WW) {
-         super(), this.setOnEndCb = WW, this.name = "gamedistribution"
+       constructor() {
+         super(), this.name = "adsense"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L15-L47` → after: `L15-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L15-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/170.js#L15-L21) · [Before (L15-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/170.js#L15-L47)

```diff
-         let WW;
-         let iW;
-         return window.GD_OPTIONS = {
-           gameId: "b35b336d21654aa5a378480d13ed7225",
-           onEvent: OW => {
-             const mW = () => {
-               iW && (window.adCompleteSoResume(), iW = !1), WW && (WW(), WW = null)
-             };
-             switch (OW.name) {
-               case "SDK_GAME_START":
-                 console.log("Gamedis SDK_GAME_START"), iW = !1, WW ? (WW(), WW = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
-                 break;
-               case "SDK_GAME_PAUSE":
-                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
-                   preventMovement: !0
-                 }), iW = !0;
- ... (17 more removed lines; see GitHub link above)
+         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(CC) {
+           window.adsbygoogle.push(CC)
+         }, window.adConfig({
+           preloadAdBreaks: "on",
+           sound: "on",
+           onReady: () => {
+             console.log("adsense for games ready")
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L49-L53` → after: `L23-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L23-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/170.js#L23-L27) · [Before (L49-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/170.js#L49-L53)

```diff
-         }, await (0, EW.d)("https://html5.api.gamedistribution.com/main.min.js", {
-           id: "gamedistribution-jssdk"
-         }), new NW((iW => {
-           WW = iW
-         }))
+         }), await (0, aC.b)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
+           "data-ad-client": "ca-pub-5991928098122027",
+           "data-ad-frequency-hint": "120s",
+           type: "text/javascript"
+         }), console.log("Loaded adsense for games"), new PC
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L56-L64` → after: `L30-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L30-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/170.js#L30-L49) · [Before (L56-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/170.js#L56-L64)

```diff
-         this.setOnEndCb(WW), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
-       }
-       willRequestBanner() {
-         return void 0 !== window.gdsdk.AdType.Display
-       }
-       renderBanner(WW) {
-         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(WW.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, WW.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
-           containerId: WW.divId
-         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((WW => console.info(WW)))) : console.error("window.gdsdk.AdType.Display is undefined")
+         console.log("playPreroll requested");
+         let lC = !1;
+         const oC = setTimeout((() => {
+           console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), lC = !0, CC()
+         }), 3e3);
+         window.adBreak({
+           type: "video_start" === DC ? "start" : "next",
+           name: DC,
+           beforeAd: () => {
+             console.log("beforeAd called"), clearTimeout(oC), window.adStartSoPause(null, {
+               preventMovement: !0
+             })
+           },
+           afterAd: () => {
+             console.log("afterAd called"), window.adCompleteSoResume()
+           },
+ ... (4 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/171.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/171.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/171.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/171.js#L4)

```diff
-   7737: (WW, iW, OW) => {
+   8007: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/171.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/171.js#L6)

```diff
-       CoolMathGamesSdkAdaptor: () => NW
+       AditudeSdkAdaptor: () => AC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L8-L9` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/171.js#L8-L13) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/171.js#L8-L9)

```diff
-     var mW = OW(1343),
-       EW = OW(1162);
+     var oC = lC(1532),
+       aC = lC(1290);
+     const PC = {
+       video: "pb-slot-interstitial-video",
+       rewarded: "pb-slot-rewarded-video"
+     };
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L12-L24` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/171.js#L16) · [Before (L12-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/171.js#L12-L24)

```diff
-         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
-           console.error("adBreakStartCallback not set")
-         }, this.adBreakCompleteCallback = () => {
-           console.error("adBreakCompleteCallback not set")
-         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
-       }
-       doAdBreakStart() {
-         this.adBreakStartCallback();
-         const WW = document.getElementsByClassName("ads-popup");
-         for (const iW of WW) iW instanceof HTMLElement && (iW.style.position = "fixed")
-       }
-       doAdBreakComplete() {
-         this.adBreakCompleteCallback()
+         super(), this.name = "aditude"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L27` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/171.js#L19-L21) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/171.js#L27)

```diff
-         return await (0, EW.d)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, EW.d)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new NW
+         return window.tude = window.tude || {
+           cmd: []
+         }, await (0, aC.b)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new AC
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L30-L36` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/171.js#L24) · [Before (L30-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/171.js#L30-L36)

```diff
-         this.adBreakStartCallback = () => {
-           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
-             preventMovement: !0
-           })
-         }, this.adBreakCompleteCallback = () => {
-           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), WW()
-         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
+         this.playVideoOrRewarded("video", CC, CC)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L38-L43` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/171.js#L26-L27) · [Before (L38-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/171.js#L38-L43)

```diff
-       onGameplayStart() {
-         try {
-           window.parent.cmgGameEvent("start")
-         } catch {
-           console.log("Couldn't access cmgGameEvent on parent")
-         }
+       playRewarded(CC, DC) {
+         this.playVideoOrRewarded("rewarded", CC, DC)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L45-L51` → after: `L29-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L29-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/171.js#L29-L36) · [Before (L45-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/171.js#L45-L51)

```diff
-       onGameplayStop() {}
-       onGameEntered() {
-         try {
-           window.parent.cmgGameEvent("start")
-         } catch {
-           console.log("Couldn't access cmgGameEvent on parent")
-         }
+       renderBanner(CC) {
+         const DC = this.getBaseDivId(CC.adId, CC.width, CC.height);
+         window.tude.cmd.push((function() {
+           window.tude.refreshAdsViaDivMappings([{
+             divId: CC.divId,
+             baseDivId: DC
+           }])
+         }))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L53` → after: `L38-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L38-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/171.js#L38-L79) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/171.js#L53)

```diff
-       onGameExited() {}
+       getBaseDivId(CC, DC, lC) {
+         return `pb-slot-bloxdio-${DC}-${lC}${CC>1?`-${CC}`:""}`
+       }
+       playVideoOrRewarded(CC, DC, lC) {
+         var oC;
+         let aC = !1;
+         const AC = () => {
+             document.getElementById("GenericVideoWrapper").style.display = "none", aC = !0
+           },
+           KC = (CC, DC) => {
+             console.error(`AD: Error while playing Aditude video ad: ${CC}:`, DC), AC(), lC()
+           };
+         if (console.log(`AD: Requesting Aditude ${CC} ad`), void 0 === (null === (oC = window.tude) || void 0 === oC ? void 0 : oC.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${CC} ad playing`), void KC("Aditude ad lib not loaded", null);
+         document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
+           console.log("AD: Inside Aditude window.tude.cmd.push");
+           try {
+ ... (26 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/172.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/172.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049)

#### 1. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L4-L26` → after: `L5-L2863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L5-L2863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/172.js#L5-L2863) · [Before (L4-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/172.js#L4-L26)

```diff
-   7742: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       AdMobSdkAdaptor: () => ZW
-     });
-     var mW = OW(1343),
-       EW = OW(25),
-       NW = OW(1787),
-       PW = OW(136),
-       LW = OW(4712),
-       cW = OW(344),
-       wW = OW(1836);
-     const tW = {
-       mobileAndroid: {
-         banners: {
-           leaderboard_1: "ca-app-pub-5991928098122027/7081016880",
-           leaderboard_4: "ca-app-pub-5991928098122027/6301601920",
- ... (7 more removed lines; see GitHub link above)
+   8030: (CC, DC, lC) => {
+     var oC = lC(8034);
+     DC.e = {
+       prefix: oC.prefix,
+       iconName: oC.iconName,
+       icon: [oC.width, oC.height, oC.aliases, oC.unicode, oC.svgPathData]
+     }, DC.i = DC.e, oC.prefix, oC.iconName, oC.width, oC.height, oC.aliases, oC.unicode, oC.svgPathData, oC.aliases
+   },
+   8038: (CC, DC) => {
+     var lC = "alarm-clock",
+       oC = [9200],
+       aC = "f34e",
+       PC = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
+     DC.d = {
+       prefix: "fas",
+       iconName: lC,
+ ... (2843 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L28-L120` → after: `L2865-L2866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R2865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L2865-L2866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/172.js#L2865-L2866) · [Before (L28-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/172.js#L28-L120)

```diff
-       mobileIos: {
-         banners: {
-           leaderboard_1: "ca-app-pub-5991928098122027/4652945503",
-           leaderboard_4: "ca-app-pub-5991928098122027/2921518285",
-           leaderboard_5: "ca-app-pub-5991928098122027/7518781992",
-           skyscraper_1: "ca-app-pub-5991928098122027/8344778507",
-           skyscraper_2: "ca-app-pub-5991928098122027/3781201590",
-           square_1: "ca-app-pub-5991928098122027/2468119924"
-         },
-         rewarded: "ca-app-pub-5991928098122027/5014392212",
-         interstitial: "ca-app-pub-5991928098122027/4405533493"
-       }
-     };
-     class ZW extends mW.c {
-       constructor(WW) {
-         super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.bannerFirstResponseSeen = new Set, this.fullScreenAdsInFlight = 0, this.adUnitIds = tW[WW], NW.d.on("ads.bannerStatus", (WW => {
- ... (77 more removed lines; see GitHub link above)
+       aC = oC,
+       PC = oC
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/173.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/173.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L4-L6` → after: `L4-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/173.js#L4-L28) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/173.js#L4-L6)

```diff
-   7751: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       AdinPlaySdkAdaptor: () => tW
+   9562: (CC, DC) => {
+     var lC = "youtube",
+       oC = [61802],
+       aC = "f167",
+       PC = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
+     DC.d = {
+       prefix: "fab",
+       iconName: lC,
+       icon: [576, 512, oC, aC, PC]
+     }, DC.g = DC.d
+   },
+   38082: (CC, DC) => {
+     var lC = "anchor",
+       oC = [9875],
+       aC = "f13d",
+       PC = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+ ... (9 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L8-L105` → after: `L30-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L30-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/173.js#L30-L256) · [Before (L8-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/173.js#L8-L105)

```diff
-     var mW = OW(1343),
-       EW = OW(1162),
-       NW = OW(212),
-       PW = OW(3960),
-       LW = OW(3966);
- 
-     function cW(WW) {
-       let iW = 0;
-       WW("addEventListener", 2, ((WW, OW) => {
-         if (!OW) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
-         !1 === WW.gdprApplies && (0, PW.noteNoGdprChoiceComing)();
-         const mW = function(WW) {
-           const iW = "useractioncomplete" === WW.eventStatus || "tcloaded" === WW.eventStatus && !!WW.tcString;
-           return WW.gdprApplies && iW ? LW.b.every((iW => !0 === WW.purpose.consents[iW])) : null
-         }(WW);
-         if (null === mW) return;
- ... (82 more removed lines; see GitHub link above)
+     var lC = "bolt",
+       oC = [9889, "zap"],
+       aC = "f0e7",
+       PC = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     DC.definition = {
+       prefix: "fas",
+       iconName: lC,
+       icon: [448, 512, oC, aC, PC]
+     }, DC.faBolt = DC.definition, DC.prefix = "fas", DC.iconName = lC, DC.width = 448, DC.height = 512, DC.ligatures = oC, DC.unicode = aC, DC.svgPathData = PC, DC.aliases = oC
+   },
+   8267: (CC, DC) => {
+     var lC = "circle",
+       oC = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
+       aC = "f111",
+       PC = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
+     DC.b = {
+ ... (211 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/174.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/174.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390)

#### 1. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L4-L6` → after: `L5-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/174.js#L5-L18) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/174.js#L4-L6)

```diff
-   7753: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       AdsenseForGamesSdkAdaptor: () => NW
+   38082: (CC, DC) => {
+     var lC = "anchor",
+       oC = [9875],
+       aC = "f13d",
+       PC = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+     DC.c = {
+       prefix: "fas",
+       iconName: lC,
+       icon: [576, 512, oC, aC, PC]
+     }, DC.g = DC.c
+   },
+   8179: (CC, DC) => {
+     Object.defineProperty(DC, "__esModule", {
+       value: !0
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L8-L12` → after: `L20-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L20-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/174.js#L20-L200) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/174.js#L8-L12)

```diff
-     var mW = OW(1343),
-       EW = OW(1162);
-     class NW extends mW.c {
-       constructor() {
-         super(), this.name = "adsense"
+     var lC = "bolt",
+       oC = [9889, "zap"],
+       aC = "f0e7",
+       PC = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     DC.definition = {
+       prefix: "fas",
+       iconName: lC,
+       icon: [448, 512, oC, aC, PC]
+     }, DC.faBolt = DC.definition, DC.prefix = "fas", DC.iconName = lC, DC.width = 448, DC.height = 512, DC.ligatures = oC, DC.unicode = aC, DC.svgPathData = PC, DC.aliases = oC
+   },
+   8267: (CC, DC) => {
+     var lC = "circle",
+       oC = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
+       aC = "f111",
+       PC = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
+     DC.b = {
+ ... (165 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L14-L21` → after: `L202-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L202-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/174.js#L202-L314) · [Before (L14-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/174.js#L14-L21)

```diff
-       static async setup() {
-         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(WW) {
-           window.adsbygoogle.push(WW)
-         }, window.adConfig({
-           preloadAdBreaks: "on",
-           sound: "on",
-           onReady: () => {
-             console.log("adsense for games ready")
+       if ("number" === typeof CC) return AC[CC];
+       var lC, PC = String(CC);
+       return (lC = oC[PC.toLowerCase()]) ? lC : (lC = aC[PC.toLowerCase()]) || (1 === PC.length ? PC.charCodeAt(0) : void 0)
+     }
+     lC.isEventKey = function(CC, DC) {
+       if (CC && "object" === typeof CC) {
+         var lC = CC.which || CC.keyCode || CC.charCode;
+         if (null === lC || void 0 === lC) return !1;
+         if ("string" === typeof DC) {
+           var PC;
+           if (PC = oC[DC.toLowerCase()]) return PC === lC;
+           if (PC = aC[DC.toLowerCase()]) return PC === lC
+         } else if ("number" === typeof DC) return DC === lC;
+         return !1
+       }
+     };
+ ... (97 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L23-L50` → after: `L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/174.js#L316) · [Before (L23-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/174.js#L23-L50)

```diff
-         }), await (0, EW.d)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
-           "data-ad-client": "ca-pub-5991928098122027",
-           "data-ad-frequency-hint": "120s",
-           type: "text/javascript"
-         }), console.log("Loaded adsense for games"), new NW
-       }
-       playVideoAd(WW, iW) {
-         console.log("playPreroll requested");
-         let OW = !1;
-         const mW = setTimeout((() => {
-           console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), OW = !0, WW()
-         }), 3e3);
-         window.adBreak({
-           type: "video_start" === iW ? "start" : "next",
-           name: iW,
-           beforeAd: () => {
- ... (12 more removed lines; see GitHub link above)
+       }), [])
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/175.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/175.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/175.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/175.js#L4-L6)

```diff
-   7756: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       AditudeSdkAdaptor: () => PW
+   10256: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => KC
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L8-L9` → after: `L8-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L8-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/175.js#L8-L58) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/175.js#L8-L9)

```diff
-     var mW = OW(1343),
-       EW = OW(1162);
+     var oC = lC(22),
+       aC = lC(1312),
+       PC = lC(6157),
+       AC = lC(1431);
+ 
+     function KC(CC) {
+       let {
+         note: DC
+       } = CC;
+       const {
+         t: lC
+       } = (0, aC.E)(), {
+         clientEscMenuOptions: KC
+       } = (0, oC.n)(["clientEscMenuOptions"]);
+       return (0, AC.jsx)(PC.c, {
+         label: lC("touchSettings:actionButtons"),
+ ... (35 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L11-L12` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/175.js#L60-L62) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/175.js#L11-L12)

```diff
-       video: "pb-slot-interstitial-video",
-       rewarded: "pb-slot-rewarded-video"
+       floating: "settingsMenu:joystickFloating",
+       fixed_shown: "settingsMenu:joystickFixed",
+       fixed_hidden: "settingsMenu:joystickHidden"
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L14-L16` → after: `L64-L1171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L64-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/175.js#L64-L1171) · [Before (L14-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/175.js#L14-L16)

```diff
-     class PW extends mW.c {
-       constructor() {
-         super(), this.name = "aditude"
+     var wC = lC(1727),
+       uC = lC(10262),
+       jC = lC(3613),
+       SC = lC(3686);
+     var BC = lC(10265);
+     var sC = lC(1607),
+       ZC = lC(10270),
+       UC = lC(1654),
+       TC = lC(1581),
+       dC = lC(10274);
+ 
+     function MC(CC) {
+       let {
+         className: DC,
+         keepPlace: lC
+       } = CC;
+ ... (1092 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L18-L21` → after: `L1173-L1251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR1173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L1173-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/175.js#L1173-L1251) · [Before (L18-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/175.js#L18-L21)

```diff
-       static async setup() {
-         return window.tude = window.tude || {
-           cmd: []
-         }, await (0, EW.d)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new PW
+     }
+ 
+     function tD(CC, DC) {
+       const [lC, oC] = qD(CC, "hotbar", (DC => {
+         const lC = lC => {
+           var oC, aC;
+           return DC(lC), null !== (oC = null === (aC = CC.querySelector(".HotBarGameItemsContainer")) || void 0 === aC ? void 0 : aC.getBoundingClientRect().width) && void 0 !== oC ? oC : 0
+         };
+         return [lC(1), lC(jC.k)]
+       }));
+       return lC <= 0 ? jC.k : Math.min(jC.k, Math.max(1, Math.floor(oC / lC / DC + 1e-6) * DC))
+     }
+     const FD = 3,
+       JD = .5,
+       OD = CC => CC.right - CC.left;
+     const VD = (CC, DC) => Math.abs((0, gC.c)(CC).x - (0, gC.c)(DC).x) + Math.abs((0, gC.c)(CC).y - (0, gC.c)(DC).y) + Math.abs(OD(CC) - OD(DC));
+ ... (63 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L23-L24` → after: `L1253-L1478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR1253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L1253-L1478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/175.js#L1253-L1478) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/175.js#L23-L24)

```diff
-       playVideoAd(WW, iW) {
-         this.playVideoOrRewarded("video", WW, WW)
+       return cC !== EC && aC(EC), EC
+     }
+ 
+     function WD(CC, DC, lC, oC, aC) {
+       let [PC, AC, KC] = DC;
+       const LC = jC.z[CC],
+         vC = {};
+       LC.scale && OD(oC) > 0 && Math.abs(OD(lC) - OD(oC)) > JD && (vC.scale = Math.max(jC.o, Math.min(jC.k, KC * OD(lC) / OD(oC))));
+       const bC = (0, gC.c)(lC).x - (0, gC.c)(oC).x,
+         cC = (0, gC.c)(lC).y - (0, gC.c)(oC).y;
+       return LC.move && (Math.abs(bC) > JD || Math.abs(cC) > JD) && (vC.dx = PC + bC / aC.width, vC.dy = AC + cC / aC.height), void 0 === vC.scale && void 0 === vC.dx ? null : vC
+     }
+     let mD = 0;
+ 
+     function fD() {
+       return mD > 0
+ ... (210 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L26-L27` → after: `L1480-L1506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR1480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L1480-L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/175.js#L1480-L1506) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/175.js#L26-L27)

```diff
-       playRewarded(WW, iW) {
-         this.playVideoOrRewarded("rewarded", WW, iW)
+     }
+     var ND = lC(10296);
+ 
+     function pD(CC, DC) {
+       return Object.keys(CC).filter((CC => CC !== DC)).map((DC => CC[DC]))
+     }
+ 
+     function Cl(CC) {
+       return CC.map((CC => {
+         let {
+           id: DC,
+           box: lC
+         } = CC;
+         return `${DC}:${lC.left},${lC.top},${lC.right},${lC.bottom}`
+       })).join(";")
+     }
+ ... (11 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L29-L36` → after: `L1508-L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR1508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L1508-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/175.js#L1508-L1523) · [Before (L29-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/175.js#L29-L36)

```diff
-       renderBanner(WW) {
-         const iW = this.getBaseDivId(WW.adId, WW.width, WW.height);
-         window.tude.cmd.push((function() {
-           window.tude.refreshAdsViaDivMappings([{
-             divId: WW.divId,
-             baseDivId: iW
-           }])
-         }))
+       const oC = CC => (0, gC.O)(DC.filter((DC => {
+           let {
+             id: lC
+           } = DC;
+           return CC(lC)
+         })).map((CC => {
+           let {
+             box: DC
+           } = CC;
+           return DC
+         }))),
+         aC = {};
+       for (const KC of new Set(DC.map((CC => CC.id)))) aC[KC] = oC((CC => CC === KC));
+       for (const [KC, LC] of dC.r) {
+         const CC = oC((CC => LC.has(CC)));
+         CC && (aC[KC] = CC)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L38-L39` → after: `L1525-L1530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR1525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L1525-L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/175.js#L1525-L1530) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/175.js#L38-L39)

```diff
-       getBaseDivId(WW, iW, OW) {
-         return `pb-slot-bloxdio-${iW}-${OW}${WW>1?`-${WW}`:""}`
+       const PC = CC.querySelector(".TouchInventoryKeys"),
+         AC = PC ? (0, gC.i)(PC.getBoundingClientRect()) : null;
+       return {
+         boxes: aC,
+         pieces: DC,
+         pairHome: AC
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L41` → after: `L1532-L1870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR1532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L1532-L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/175.js#L1532-L1870) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/175.js#L41)

```diff
-       playVideoOrRewarded(WW, iW, OW) {
+     }
+ 
+     function ll(CC, DC, lC) {
+       const oC = DC.right - DC.left,
+         aC = DC.bottom - DC.top;
+       return qD(CC, "cluster", (DC => {
+         const PC = lC => {
+             DC(lC);
+             const oC = [...CC.querySelectorAll(`[${dC.f}]:not(.HudPreviewGhost)`)].filter((CC => dC.e.has(CC.getAttribute(dC.f)))).map((CC => (0, gC.i)(CC.getBoundingClientRect()))),
+               aC = (0, gC.O)(oC);
+             return aC ? {
+               w: aC.right - aC.left,
+               h: aC.bottom - aC.top
+             } : null
+           },
+           AC = CC => !CC || CC.w <= oC && CC.h <= aC,
+ ... (323 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L43` → after: `L1872-L1890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR1872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L1872-L1890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/175.js#L1872-L1890) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/175.js#L43)

```diff
-         let EW = !1;
+         null === (CC = xD.current) || void 0 === CC || CC.call(xD, fC)
+       }), [fC]);
+       const wD = (0, aC.useRef)(CC.onMeasured);
+       (0, aC.useLayoutEffect)((() => {
+         wD.current = CC.onMeasured
+       }));
+       const uD = (0, aC.useRef)({
+           layout: null,
+           input: "",
+           caps: {}
+         }),
+         jD = [Cl(OC), EC.width, EC.height, VC.top, VC.right, VC.bottom, VC.left, mC, tC].join("|");
+       (0, aC.useEffect)((() => {
+         const CC = RD ? RD.split(",") : [],
+           DC = () => {
+             var DC;
+ ... (3 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L45` → after: `L1892-L1929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR1892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L1892-L1929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/175.js#L1892-L1929) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/175.js#L45)

```diff
-             document.getElementById("GenericVideoWrapper").style.display = "none", EW = !0
+           const CC = oD.current;
+           if (!FC || CC === uD.current.layout && jD === uD.current.input) return !1;
+           const aC = PD.current + 250 - performance.now();
+           return CC === uD.current.layout && (aC > 0 || qC()) ? (lC = setTimeout((() => {
+             oC() && DC()
+           }), Math.max(aC, 62.5)), !1) : (uD.current = {
+             layout: CC,
+             input: jD,
+             caps: {
+               hotbar: tD(FC, ED),
+               cluster: ll(FC, (0, gC.G)(EC.width, EC.height, VC), ED)
+             }
+           }, !0)
+         };
+         return oC(), DC(), () => {
+           clearTimeout(lC)
+ ... (22 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L47-L48` → after: `L1931-L2040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR1931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L1931-L2040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/175.js#L1931-L2040) · [Before (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/175.js#L47-L48)

```diff
-           LW = (WW, iW) => {
-             console.error(`AD: Error while playing Aditude video ad: ${WW}:`, iW), PW(), OW()
+           children: [(0, xC.jsx)("iframe", {
+             ref: BC,
+             className: "HudPreviewFrame",
+             title: RC("hudLayout:preview"),
+             "aria-hidden": !0,
+             tabIndex: -1,
+             style: {
+               width: EC.width,
+               height: EC.height,
+               transform: `scale(${IC})`
+             }
+           }), FC && (0, WC.createPortal)((0, xC.jsx)(XD, {
+             presence: kC,
+             portraitPhone: QD,
+             hidden: cD,
+             actionButtons: cC,
+ ... (94 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L50-L76` → after: `L2042-L2044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR2042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L2042-L2044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/175.js#L2042-L2044) · [Before (L50-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/175.js#L50-L76)

```diff
-         if (console.log(`AD: Requesting Aditude ${WW} ad`), void 0 === (null === (mW = window.tude) || void 0 === mW ? void 0 : mW.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${WW} ad playing`), void LW("Aditude ad lib not loaded", null);
-         document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
-           console.log("AD: Inside Aditude window.tude.cmd.push");
-           try {
-             window.tude.requestInstreamPlayer({
-               code: NW[WW],
-               divId: "GenericVideoInner",
-               mode: "adOnly"
-             }).then((OW => {
-               console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), OW.on("playerClose", ((OW, mW) => {
-                 console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${WW} ad`), PW(), iW()
-               })).on("adPrefetchError", ((WW, iW) => {
-                 console.log("AD: Inside Aditude player.on adPrefetchError"), LW("Prefetch error", iW)
-               })).on("adError", ((WW, iW) => {
-                 console.log("AD: Inside Aditude player.on adError"), LW("Generic error", iW)
-               }));
- ... (11 more removed lines; see GitHub link above)
+           return window.addEventListener("popstate", lC), () => {
+             var DC;
+             window.removeEventListener("popstate", lC), !CC && null !== (DC = window.history.state) && void 0 !== DC && DC[cl] && window.history.back()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/176.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/176.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L5-L2114` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/176.js#L4-L7) · [Before (L5-L2114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/176.js#L5-L2114)

```diff
-   7784: (WW, iW, OW) => {
-     var mW = OW(7787);
-     iW.e = {
-       prefix: mW.prefix,
-       iconName: mW.iconName,
-       icon: [mW.width, mW.height, mW.aliases, mW.unicode, mW.svgPathData]
-     }, iW.g = iW.e, mW.prefix, mW.iconName, mW.width, mW.height, mW.aliases, mW.unicode, mW.svgPathData, mW.aliases
-   },
-   7791: (WW, iW) => {
-     var OW = "alarm-clock",
-       mW = [9200],
-       EW = "f34e",
-       NW = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
-     iW.c = {
-       prefix: "fas",
-       iconName: OW,
- ... (2094 more removed lines; see GitHub link above)
+   10296: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => MC,
+       g: () => qC
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L2116-L2136` → after: `L9-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L9-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/176.js#L9-L318) · [Before (L2116-L2136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/176.js#L2116-L2136)

```diff
-     var OW = "scissors",
-       mW = [9984, 9986, 9988, "cut"],
-       EW = "f0c4",
-       NW = "M192 256l-39.5 39.5c-12.6-4.9-26.2-7.5-40.5-7.5-61.9 0-112 50.1-112 112s50.1 112 112 112 112-50.1 112-112c0-14.3-2.7-27.9-7.5-40.5L499.2 76.8c7.1-7.1 7.1-18.5 0-25.6-28.3-28.3-74.1-28.3-102.4 0L256 192 216.5 152.5c4.9-12.6 7.5-26.2 7.5-40.5 0-61.9-50.1-112-112-112S0 5 … [truncated]
-     iW.definition = {
-       prefix: "fas",
-       iconName: OW,
-       icon: [512, 512, mW, EW, NW]
-     }, iW.faScissors = iW.definition, iW.prefix = "fas", iW.iconName = OW, iW.width = 512, iW.height = 512, iW.ligatures = mW, iW.unicode = EW, iW.svgPathData = NW, iW.aliases = mW
-   },
-   8859: (WW, iW, OW) => {
-     var mW = OW(8574);
-     iW.b = {
-       prefix: mW.prefix,
-       iconName: mW.iconName,
-       icon: [mW.width, mW.height, mW.aliases, mW.unicode, mW.svgPathData]
- ... (5 more removed lines; see GitHub link above)
+     var oC = lC(81),
+       aC = lC(29),
+       PC = lC(3691),
+       AC = lC(4888),
+       KC = lC(10301);
+     const LC = 6,
+       vC = 4,
+       bC = ["HudMove-inventory", "HudLocked-inventory"];
+ 
+     function cC(CC) {
+       let {
+         left: DC,
+         right: lC,
+         height: oC,
+         rowTop: aC,
+         besideBottom: PC,
+ ... (294 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L2138-L2166` → after: `L320-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L320-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/176.js#L320-L434) · [Before (L2138-L2166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/176.js#L2138-L2166)

```diff
-     var OW = "shield",
-       mW = [128737, "shield-blank"],
-       EW = "f132",
-       NW = "M256 0c4.6 0 9.2 1 13.4 2.9L457.8 82.8c22 9.3 38.4 31 38.3 57.2-.5 99.2-41.3 280.7-213.6 363.2-16.7 8-36.1 8-52.8 0-172.4-82.5-213.1-264-213.6-363.2-.1-26.2 16.3-47.9 38.3-57.2L242.7 2.9C246.9 1 251.4 0 256 0z";
-     iW.definition = {
-       prefix: "fas",
-       iconName: OW,
-       icon: [512, 512, mW, EW, NW]
-     }, iW.faShield = iW.definition, iW.prefix = "fas", iW.iconName = OW, iW.width = 512, iW.height = 512, iW.ligatures = mW, iW.unicode = EW, iW.svgPathData = NW, iW.aliases = mW
-   },
-   8877: (WW, iW, OW) => {
-     var mW = OW(8883);
-     iW.b = {
-       prefix: mW.prefix,
-       iconName: mW.iconName,
-       icon: [mW.width, mW.height, mW.aliases, mW.unicode, mW.svgPathData]
- ... (13 more removed lines; see GitHub link above)
+     var oC = lC(81),
+       aC = lC(29),
+       PC = lC(10281),
+       AC = lC(3691),
+       KC = lC(10294),
+       LC = lC(10290),
+       vC = lC(4888);
+ 
+     function bC(CC) {
+       const DC = CC.getBoundingClientRect();
+       return DC.width > 0 && DC.height > 0 ? (0, PC.i)(DC) : null
+     }
+ 
+     function cC(CC) {
+       const DC = CC.ownerDocument.documentElement.classList,
+         lC = CC.classList.contains("ShopKey") ? "HudHide-shop" : CC.classList.contains("BagKey") ? "HudHide-bag" : null;
+ ... (99 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L2168-L2292` → after: `L436-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L436-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/176.js#L436-L440) · [Before (L2168-L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/176.js#L2168-L2292)

```diff
-     var OW = "shield-halved",
-       mW = ["shield-alt"],
-       EW = "f3ed",
-       NW = "M256 0c4.6 0 9.2 1 13.4 2.9L457.8 82.8c22 9.3 38.4 31 38.3 57.2-.5 99.2-41.3 280.7-213.6 363.2-16.7 8-36.1 8-52.8 0-172.4-82.5-213.1-264-213.6-363.2-.1-26.2 16.3-47.9 38.3-57.2L242.7 2.9C246.9 1 251.4 0 256 0zm0 66.8l0 378.1c138-66.8 175.1-214.8 176-303.4l-176-74.6 0  … [truncated]
-     iW.definition = {
-       prefix: "fas",
-       iconName: OW,
-       icon: [512, 512, mW, EW, NW]
-     }, iW.faShieldHalved = iW.definition, iW.prefix = "fas", iW.iconName = OW, iW.width = 512, iW.height = 512, iW.ligatures = mW, iW.unicode = EW, iW.svgPathData = NW, iW.aliases = mW
-   },
-   8894: (WW, iW) => {
-     var OW = "shirt",
-       mW = [128085, "t-shirt", "tshirt"],
-       EW = "f553",
-       NW = "M320.2 112c44.2 0 80-35.8 80-80l53.5 0c17 0 33.3 6.7 45.3 18.7L617.6 169.4c12.5 12.5 12.5 32.8 0 45.3l-50.7 50.7c-12.5 12.5-32.8 12.5-45.3 0l-41.4-41.4 0 224c0 35.3-28.7 64-64 64l-192 0c-35.3 0-64-28.7-64-64l0-224-41.4 41.4c-12.5 12.5-32.8 12.5-45.3 0L22.9 214.6c-12.5 … [truncated]
-     iW.e = {
- ... (109 more removed lines; see GitHub link above)
+     const oC = CC => ({
+       left: CC.left,
+       top: CC.top,
+       right: CC.right,
+       bottom: CC.bottom
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L2294-L2434` → after: `L442-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L442-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/176.js#L442-L579) · [Before (L2294-L2434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/176.js#L2294-L2434)

```diff
-     var OW = "square-minus",
-       mW = [61767, "minus-square"],
-       EW = "f146",
-       NW = "M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm72 200l176 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-176 0c-13.3 0-24-10.7-24-24s10.7-24 24-24z";
-     iW.definition = {
-       prefix: "fas",
-       iconName: OW,
-       icon: [448, 512, mW, EW, NW]
-     }, iW.faSquareMinus = iW.definition, iW.prefix = "fas", iW.iconName = OW, iW.width = 448, iW.height = 512, iW.ligatures = mW, iW.unicode = EW, iW.svgPathData = NW, iW.aliases = mW
-   },
-   8956: (WW, iW) => {
-     var OW = "star",
-       mW = [11088, 61446],
-       EW = "f005",
-       NW = "M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 1 … [truncated]
-     iW.e = {
- ... (125 more removed lines; see GitHub link above)
+ 
+     function aC(CC) {
+       return {
+         x: (CC.left + CC.right) / 2,
+         y: (CC.top + CC.bottom) / 2
+       }
+     }
+ 
+     function PC(CC) {
+       return 0 === CC.length ? null : CC.reduce(((CC, DC) => ({
+         left: Math.min(CC.left, DC.left),
+         top: Math.min(CC.top, DC.top),
+         right: Math.max(CC.right, DC.right),
+         bottom: Math.max(CC.bottom, DC.bottom)
+       })))
+     }
+ ... (122 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L2436-L2459` → after: `L581-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L581-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/176.js#L581-L675) · [Before (L2436-L2459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/176.js#L2436-L2459)

```diff
-     var OW = "trash-can",
-       mW = [61460, "trash-alt"],
-       EW = "f2ed",
-       NW = "M136.7 5.9C141.1-7.2 153.3-16 167.1-16l113.9 0c13.8 0 26 8.8 30.4 21.9L320 32 416 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l96 0 8.7-26.1zM32 144l384 0 0 304c0 35.3-28.7 64-64 64L96 512c-35.3 0-64-28.7-64-64l0-304zm88 64c-13.3 0-24 … [truncated]
-     iW.definition = {
-       prefix: "fas",
-       iconName: OW,
-       icon: [448, 512, mW, EW, NW]
-     }, iW.faTrashCan = iW.definition, iW.prefix = "fas", iW.iconName = OW, iW.width = 448, iW.height = 512, iW.ligatures = mW, iW.unicode = EW, iW.svgPathData = NW, iW.aliases = mW
-   },
-   9013: (WW, iW) => {
-     var OW = "tree-christmas",
-       mW = [127876],
-       EW = "f7db",
-       NW = "M403.8 170.2l1.8 2.6c3.7 6.2 4.2 13.9 1 20.6-3.6 7.6-11.3 12.5-19.7 12.5l-27.8 0 91.2 106.6c6.1 7.1 7.5 17.1 3.6 25.6-3.9 8.5-12.5 14-21.8 14l-53 0 103.2 120.4 2.1 2.8c4.3 6.8 5 15.4 1.5 22.8-3.9 8.5-12.5 14-21.8 14L48 512c-9.4 0-17.9-5.5-21.8-14-3.9-8.5-2.5-18.5 3.6- … [truncated]
-     iW.e = {
- ... (8 more removed lines; see GitHub link above)
+     var oC = lC(10281),
+       aC = lC(3613);
+     const PC = {
+         sprint: "joystick",
+         quickChat: "chat",
+         jump: "cluster",
+         crouch: "cluster",
+         attack: "cluster",
+         use: "cluster",
+         extra: "cluster",
+         game: "cluster",
+         zoom: "cluster",
+         drop: "cluster",
+         arrows: "hotbar",
+         inventory: "hotbar",
+         shop: "inventory",
+ ... (79 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L2461-L2569` → after: `L677-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L677-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/176.js#L677-L705) · [Before (L2461-L2569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/176.js#L2461-L2569)

```diff
-     var OW = "triangle-exclamation",
-       mW = [9888, "exclamation-triangle", "warning"],
-       EW = "f071",
-       NW = "M256 0c14.7 0 28.2 8.1 35.2 21l216 400c6.7 12.4 6.4 27.4-.8 39.5S486.1 480 472 480L40 480c-14.1 0-27.2-7.4-34.4-19.5s-7.5-27.1-.8-39.5l216-400c7-12.9 20.5-21 35.2-21zm0 352a32 32 0 1 0 0 64 32 32 0 1 0 0-64zm0-192c-18.2 0-32.7 15.5-31.4 33.7l7.4 104c.9 12.5 11.4 22.3  … [truncated]
-     iW.definition = {
-       prefix: "fas",
-       iconName: OW,
-       icon: [512, 512, mW, EW, NW]
-     }, iW.faTriangleExclamation = iW.definition, iW.prefix = "fas", iW.iconName = OW, iW.width = 512, iW.height = 512, iW.ligatures = mW, iW.unicode = EW, iW.svgPathData = NW, iW.aliases = mW
-   },
-   9022: (WW, iW) => {
-     var OW = "trophy",
-       mW = [127942],
-       EW = "f091",
-       NW = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14 … [truncated]
-     iW.e = {
- ... (93 more removed lines; see GitHub link above)
+     var oC = lC(3613);
+     const aC = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
+       PC = {
+         J: "jump",
+         C: "crouch",
+         A: "attack",
+         P: "attack",
+         U: "use",
+         X: "extra",
+         G: "game",
+         Z: "zoom",
+         D: "drop"
+       };
+ 
+     function AC(CC) {
+       return CC ? ["X"] : ["P", "X"]
+ ... (13 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L2571-L2583` → after: `L707-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L707-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/176.js#L707-L771) · [Before (L2571-L2583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/176.js#L2571-L2583)

```diff
-     var OW = "user-group",
-       mW = [128101, "user-friends"],
-       EW = "f500",
-       NW = "M64 128a112 112 0 1 1 224 0 112 112 0 1 1 -224 0zM0 464c0-97.2 78.8-176 176-176s176 78.8 176 176l0 6c0 23.2-18.8 42-42 42L42 512c-23.2 0-42-18.8-42-42l0-6zM432 64a96 96 0 1 1 0 192 96 96 0 1 1 0-192zm0 240c79.5 0 144 64.5 144 144l0 22.4c0 23-18.6 41.6-41.6 41.6l-144.8 … [truncated]
-     iW.definition = {
-       prefix: "fas",
-       iconName: OW,
-       icon: [576, 512, mW, EW, NW]
-     }, iW.faUserGroup = iW.definition, iW.prefix = "fas", iW.iconName = OW, iW.width = 576, iW.height = 512, iW.ligatures = mW, iW.unicode = EW, iW.svgPathData = NW, iW.aliases = mW
-   },
-   9076: (WW, iW) => {
-     Object.defineProperty(iW, "__esModule", {
-       value: !0
+ 
+     function LC(CC, DC, lC) {
+       const oC = CC.querySelector(".InGameUi .TouchComponentsButtons");
+       if (!oC) return KC;
+       const PC = {},
+         AC = {};
+       for (const KC of aC) {
+         const CC = oC.querySelector(`.TouchSlot${KC} > .TouchKey`);
+         if (CC) {
+           var LC, vC;
+           PC[KC] = CC.cloneNode(!0);
+           const DC = (null !== (LC = null === (vC = CC.querySelector(".TouchKeyLabel")) || void 0 === vC ? void 0 : vC.textContent) && void 0 !== LC ? LC : "").split(/\s+/).filter((CC => !/[\d\xd7]/.test(CC))).join(" ");
+           DC && (AC[KC] = DC)
+         }
+       }
+       const bC = DC => {
+ ... (49 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L2585-L2682` → after: `L773-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L773-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/176.js#L773-L817) · [Before (L2585-L2682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/176.js#L2585-L2682)

```diff
-     var OW = "user-group-crown",
-       mW = ["users-crown"],
-       EW = "f6a5",
-       NW = "M240 128c0 35.3-28.7 64-64 64s-64-28.7-64-64l128 0zM64 25.9L64 128c0 61.9 50.1 112 112 112s112-50.1 112-112l0-102.1c0-11.9-12.5-19.6-23.2-14.3L234.3 26.8c-6.2 3.1-13.6 1.9-18.5-3L187.3-4.7c-6.2-6.2-16.4-6.2-22.6 0L136.2 23.8c-4.9 4.9-12.3 6.1-18.5 3L87.2 11.6C76.5 6.3 … [truncated]
-     iW.definition = {
-       prefix: "fas",
-       iconName: OW,
-       icon: [576, 512, mW, EW, NW]
-     }, iW.faUserGroupCrown = iW.definition, iW.prefix = "fas", iW.iconName = OW, iW.width = 576, iW.height = 512, iW.ligatures = mW, iW.unicode = EW, iW.svgPathData = NW, iW.aliases = mW
-   },
-   9084: (WW, iW) => {
-     var OW = "user-magnifying-glass",
-       mW = [],
-       EW = "e5c5",
-       NW = "M224 248c20.9 0 40.5-5.3 57.7-14.7 10.7-12.2 23.2-22.9 37.1-31.6 15.8-20.3 25.2-45.9 25.2-73.6 0-66.3-53.7-120-120-120S104 61.7 104 128 157.7 248 224 248zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c.6 0 1.1 0 1.7 0-90.9-2.1-164-76.5-164-168 … [truncated]
-     iW.b = {
- ... (82 more removed lines; see GitHub link above)
+     var oC = lC(10281),
+       aC = lC(10274),
+       PC = lC(3613),
+       AC = lC(3671);
+     const KC = 2,
+       LC = new Set(["effects"]),
+       vC = (CC, DC, lC) => {
+         const oC = (0, aC.t)(DC).includes(CC) ? CC : (0, aC.t)(CC).includes(DC) ? DC : null;
+         if (null === oC || "joystick" === oC || "chat" === oC) return !1;
+         const KC = oC === CC ? DC : CC;
+         if ("menu" === oC) return (0, AC.y)(KC, lC.hudElements[KC]);
+         if ("hotbar" !== oC || !(0, aC.A)(KC)) return !0;
+         if ((0, PC.Q)(lC.hudElements[KC]) || (0, PC.Q)(lC.hudElements.inventory)) return !1;
+         return !(lC.hudLocked.includes(KC) || lC.hudLocked.includes("inventory")) || (0, PC.P)(lC.hudElements.hotbar)
+       };
+ 
+ ... (29 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L2684-L2700` → after: `L819-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L819-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/176.js#L819-L820) · [Before (L2684-L2700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/176.js#L2684-L2700)

```diff
-     var OW = "video",
-       mW = ["video-camera"],
-       EW = "f03d",
-       NW = "M96 64c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64l256 0c35.3 0 64-28.7 64-64l0-256c0-35.3-28.7-64-64-64L96 64zM464 336l73.5 58.8c4.2 3.4 9.4 5.2 14.8 5.2 13.1 0 23.7-10.6 23.7-23.7l0-240.6c0-13.1-10.6-23.7-23.7-23.7-5.4 0-10.6 1.8-14.8 5.2L464 176 464 336z";
-     iW.definition = {
-       prefix: "fas",
-       iconName: OW,
-       icon: [576, 512, mW, EW, NW]
-     }, iW.faVideo = iW.definition, iW.prefix = "fas", iW.iconName = OW, iW.width = 576, iW.height = 512, iW.ligatures = mW, iW.unicode = EW, iW.svgPathData = NW, iW.aliases = mW
-   },
-   9146: (WW, iW, OW) => {
-     var mW = OW(9137);
-     iW.d = {
-       prefix: mW.prefix,
-       iconName: mW.iconName,
-       icon: [mW.width, mW.height, mW.aliases, mW.unicode, mW.svgPathData]
- ... (1 more removed lines; see GitHub link above)
+     const oC = "controllerOpenKeyboard",
+       aC = "controllerKeyboardVisible"
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L2702-L2704` → after: `L822-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L822-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/176.js#L822-L829) · [Before (L2702-L2704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/176.js#L2702-L2704)

```diff
-   9148: (WW, iW) => {
-     Object.defineProperty(iW, "__esModule", {
-       value: !0
+   10176: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => iC,
+       e: () => xC,
+       f: () => EC,
+       j: () => RC,
+       k: () => nC,
+       n: () => wC
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L2706-L2726` → after: `L831-L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L831-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/176.js#L831-L917) · [Before (L2706-L2726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/176.js#L2706-L2726)

```diff
-     var OW = "volume",
-       mW = [128265, "volume-medium"],
-       EW = "f6a8",
-       NW = "M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 … [truncated]
-     iW.definition = {
-       prefix: "fas",
-       iconName: OW,
-       icon: [512, 512, mW, EW, NW]
-     }, iW.faVolume = iW.definition, iW.prefix = "fas", iW.iconName = OW, iW.width = 512, iW.height = 512, iW.ligatures = mW, iW.unicode = EW, iW.svgPathData = NW, iW.aliases = mW
-   },
-   9156: (WW, iW, OW) => {
-     var mW = OW(9163);
-     iW.d = {
-       prefix: mW.prefix,
-       iconName: mW.iconName,
-       icon: [mW.width, mW.height, mW.aliases, mW.unicode, mW.svgPathData]
- ... (5 more removed lines; see GitHub link above)
+     var oC = lC(382),
+       aC = lC(81),
+       PC = lC(1692),
+       AC = lC(1312),
+       KC = lC(29),
+       LC = lC(46),
+       vC = lC(10168);
+     const bC = "quickChatPhrases",
+       cC = "quickChatCustomPhrasesChanged",
+       hC = {
+         "quickChat:gg": "gg",
+         "quickChat:hi": "hi",
+         "quickChat:thanks": "thanks",
+         "quickChat:gl": "gl",
+         "quickChat:brb": "brb",
+         "quickChat:yes": "yes",
+ ... (71 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L2728-L2767` → after: `L919-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L919-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/176.js#L919-L944) · [Before (L2728-L2767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/176.js#L2728-L2767)

```diff
-     var OW = "volume-low",
-       mW = [128264, "volume-down"],
-       EW = "f027",
-       NW = "M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227 … [truncated]
-     iW.definition = {
-       prefix: "fas",
-       iconName: OW,
-       icon: [448, 512, mW, EW, NW]
-     }, iW.faVolumeLow = iW.definition, iW.prefix = "fas", iW.iconName = OW, iW.width = 448, iW.height = 512, iW.ligatures = mW, iW.unicode = EW, iW.svgPathData = NW, iW.aliases = mW
-   },
-   9172: (WW, iW, OW) => {
-     var mW = OW(9148);
-     iW.c = {
-       prefix: mW.prefix,
-       iconName: mW.iconName,
-       icon: [mW.width, mW.height, mW.aliases, mW.unicode, mW.svgPathData]
- ... (24 more removed lines; see GitHub link above)
+     const oC = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
+     const aC = new class {
+         constructor() {
+           this.lastSendMs = -1 / 0
+         }
+         claim(CC) {
+           return !(CC - this.lastSendMs < 2e3) && (this.lastSendMs = CC, !0)
+         }
+         nextClaimMs() {
+           return this.lastSendMs + 2e3
+         }
+       },
+       PC = (CC, DC, lC) => {
+         if (!CC.startsWith("/")) return [];
+         const oC = [];
+         for (let aC = DC.length - 1; aC >= 0 && oC.length < lC; aC--) {
+ ... (10 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L2769-L2832` → after: `L946-L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L946-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/176.js#L946-L1014) · [Before (L2769-L2832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/176.js#L2769-L2832)

```diff
-     var OW = "wifi",
-       mW = ["wifi-3", "wifi-strong"],
-       EW = "f1eb",
-       NW = "M288 96c-90.9 0-173.2 36-233.7 94.6-12.7 12.3-33 12-45.2-.7s-12-33 .7-45.2C81.7 74.9 179.9 32 288 32S494.3 74.9 566.3 144.7c12.7 12.3 13 32.6 .7 45.2s-32.6 13-45.2 .7C461.2 132 378.9 96 288 96zM240 432a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM168 326.2c-11.7 13.3-31.9 14.5 … [truncated]
-     iW.definition = {
-       prefix: "fas",
-       iconName: OW,
-       icon: [576, 512, mW, EW, NW]
-     }, iW.faWifi = iW.definition, iW.prefix = "fas", iW.iconName = OW, iW.width = 576, iW.height = 512, iW.ligatures = mW, iW.unicode = EW, iW.svgPathData = NW, iW.aliases = mW
-   },
-   9199: (WW, iW, OW) => {
-     var mW = OW(9191);
-     iW.c = {
-       prefix: mW.prefix,
-       iconName: mW.iconName,
-       icon: [mW.width, mW.height, mW.aliases, mW.unicode, mW.svgPathData]
- ... (48 more removed lines; see GitHub link above)
+     var oC = lC(22),
+       aC = lC(1541),
+       PC = lC(125);
+     const AC = {
+       blockMined: {
+         pattern: [18],
+         priority: 1,
+         minGapMs: 120
+       },
+       hitLanded: {
+         pattern: [20],
+         priority: 2,
+         minGapMs: 80
+       },
+       damageTaken: {
+         pattern: [45],
+ ... (53 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L2834` → after: `L1016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/176.js#L1016) · [Before (L2834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/176.js#L2834)

```diff
-   9231: (WW, iW, OW) => {
+   10262: (CC, DC, lC) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L2836-L2837` → after: `L1018-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1018-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/176.js#L1018-L1021) · [Before (L2836-L2837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/176.js#L2836-L2837)

```diff
-       b: () => EW,
-       c: () => NW
+       e: () => aC,
+       i: () => AC,
+       m: () => KC,
+       n: () => LC
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L2839-L2845` → after: `L1023-L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1023-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/176.js#L1023-L1068) · [Before (L2839-L2845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/176.js#L2839-L2845)

```diff
-     var mW = {
-         prefix: "fas",
-         iconName: "shirt",
-         icon: [640, 512, [128085, "t-shirt", "tshirt"], "f553", "M320.2 112c44.2 0 80-35.8 80-80l53.5 0c17 0 33.3 6.7 45.3 18.7L617.6 169.4c12.5 12.5 12.5 32.8 0 45.3l-50.7 50.7c-12.5 12.5-32.8 12.5-45.3 0l-41.4-41.4 0 224c0 35.3-28.7 64-64 64l-192 0c-35.3 0-64-28.7-64-64l0-224-4 … [truncated]
-       },
-       EW = mW,
-       NW = mW
+     var oC = lC(29);
+     const aC = "touchSprintChanged";
+     let PC = !0;
+ 
+     function AC() {
+       return PC
+     }
+ 
+     function KC(CC) {
+       CC !== PC && (PC = CC, oC.h.zb(aC, CC))
+     }
+ 
+     function LC(CC, DC) {
+       return null !== CC && null !== DC && CC > DC
+     }
+   },
+ ... (30 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/177.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/177.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703)

#### 1. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L4-L24` → after: `L4-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L4-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/177.js#L4-L88) · [Before (L4-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/177.js#L4-L24)

```diff
-   9346: (WW, iW) => {
-     var OW = "youtube",
-       mW = [61802],
-       EW = "f167",
-       NW = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
-     iW.d = {
-       prefix: "fab",
-       iconName: OW,
-       icon: [576, 512, mW, EW, NW]
-     }, iW.h = iW.d
-   },
-   37371: (WW, iW) => {
-     var OW = "anchor",
-       mW = [9875],
-       EW = "f13d",
-       NW = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
- ... (5 more removed lines; see GitHub link above)
+   38756: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => yC,
+       f: () => iC,
+       j: () => hC,
+       m: () => cC
+     });
+     var oC = lC(35823),
+       aC = lC(3597),
+       PC = lC(3603),
+       AC = lC(10116),
+       KC = lC(1692),
+       LC = lC(81),
+       vC = lC(100),
+       bC = lC(1431);
+ 
+ ... (69 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L26-L28` → after: `L90-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L90-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/177.js#L90-L93) · [Before (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/177.js#L26-L28)

```diff
-   7912: (WW, iW) => {
-     Object.defineProperty(iW, "__esModule", {
-       value: !0
+   10116: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => PC,
+       g: () => aC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L30-L38` → after: `L95-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L95-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/177.js#L95-L108) · [Before (L30-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/177.js#L30-L38)

```diff
-     var OW = "bolt",
-       mW = [9889, "zap"],
-       EW = "f0e7",
-       NW = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
-     iW.definition = {
-       prefix: "fas",
-       iconName: OW,
-       icon: [448, 512, mW, EW, NW]
-     }, iW.faBolt = iW.definition, iW.prefix = "fas", iW.iconName = OW, iW.width = 448, iW.height = 512, iW.ligatures = mW, iW.unicode = EW, iW.svgPathData = NW, iW.aliases = mW
+     let oC = null;
+     const aC = function(CC) {
+         const DC = {
+           cycle: CC,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return oC = DC, () => {
+           oC === DC && (oC = null)
+         }
+       },
+       PC = () => {
+         var CC;
+         return null !== (CC = oC) && void 0 !== CC && CC.canCycle() ? oC.cycle : null
+       }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L40-L49` → after: `L110-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L110-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/177.js#L110-L144) · [Before (L40-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/177.js#L40-L49)

```diff
-   7998: (WW, iW) => {
-     var OW = "circle",
-       mW = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       EW = "f111",
-       NW = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     iW.c = {
-       prefix: "fas",
-       iconName: OW,
-       icon: [512, 512, mW, EW, NW]
-     }, iW.d = iW.c
+   40754: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => AC
+     });
+     var oC = lC(40746),
+       aC = lC(1431);
+     const PC = 1.5;
+ 
+     function AC(CC) {
+       let {
+         zoom: DC,
+         zoomInLabel: lC,
+         zoomOutLabel: AC
+       } = CC;
+       return (0, aC.jsxs)("div", {
+         className: "ClientGameMapZoomControls",
+ ... (19 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L51-L60` → after: `L146-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L146-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/177.js#L146-L168) · [Before (L51-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/177.js#L51-L60)

```diff
-   37373: (WW, iW) => {
-     var OW = "cloud",
-       mW = [9729],
-       EW = "f0c2",
-       NW = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
-     iW.c = {
-       prefix: "fas",
-       iconName: OW,
-       icon: [576, 512, mW, EW, NW]
-     }, iW.f = iW.c
+   40619: (CC, DC, lC) => {
+     function oC(CC, DC, lC) {
+       var oC;
+       const {
+         width: aC,
+         height: PC
+       } = lC, AC = null !== (oC = CC.text) && void 0 !== oC ? oC : CC, KC = (AC.x / 100 - .5) * aC, LC = (AC.y / 100 - .5) * PC, vC = aC / 2 - DC.x;
+       if (null !== CC.text && Math.abs(KC) <= vC && LC >= DC.top - PC / 2 && LC <= PC / 2 - DC.bottom) return {
+         x: AC.x,
+         y: AC.y
+       };
+       const bC = Math.min(0 === KC ? 1 / 0 : vC / Math.abs(KC), LC > 0 ? (PC / 2 - DC.bottom) / LC : LC < 0 ? (DC.top - PC / 2) / LC : 1 / 0);
+       return !Number.isFinite(bC) || bC < 0 ? {
+         x: 50,
+         y: 50
+       } : {
+ ... (7 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L62-L71` → after: `L170-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L170-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/177.js#L170-L239) · [Before (L62-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/177.js#L62-L71)

```diff
-   37375: (WW, iW) => {
-     var OW = "club",
-       mW = [9827],
-       EW = "f327",
-       NW = "M380 160.1c2.6-10.2 4-21 4-32.1 0-70.7-57.3-128-128-128S128 57.3 128 128c0 11.1 1.4 21.8 4 32.1-1.3 0-2.7-.1-4-.1-70.7 0-128 57.3-128 128S57.3 416 128 416c38.2 0 72.5-16.8 96-43.3l0 75.3-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32s-14.3-32-32-3 … [truncated]
-     iW.e = {
-       prefix: "fas",
-       iconName: OW,
-       icon: [512, 512, mW, EW, NW]
-     }, iW.g = iW.e
+   40654: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => AC
+     });
+     const oC = 4,
+       aC = 12e3,
+       PC = 1e3;
+     class AC {
+       constructor() {
+         let {
+           limit: CC = oC,
+           windowMs: DC = aC,
+           spacingMs: lC = PC,
+           now: AC = Date.now
+         } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         this.sent = [], this.lastSentAt = -1 / 0, this.timer = null, this.listeners = new Set, this.priority = new Set, this.limit = void 0, this.windowMs = void 0, this.spacingMs = void 0, this.now = void 0, this.limit = CC, this.windowMs = DC, this.spacingMs = lC, this.now = AC
+ ... (54 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L73-L82` → after: `L241-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L241-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/177.js#L241-L313) · [Before (L73-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/177.js#L73-L82)

```diff
-   37380: (WW, iW) => {
-     var OW = "diamond",
-       mW = [9830],
-       EW = "f219",
-       NW = "M17 215L215 17C225.9 6.1 240.6 0 256 0s30.1 6.1 41 17L495 215c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41L297 495c-10.9 10.9-25.6 17-41 17s-30.1-6.1-41-17L17 297C6.1 286.1 0 271.4 0 256s6.1-30.1 17-41z";
-     iW.c = {
-       prefix: "fas",
-       iconName: OW,
-       icon: [512, 512, mW, EW, NW]
-     }, iW.e = iW.c
+   40746: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => aC,
+       d: () => oC,
+       g: () => LC,
+       j: () => bC,
+       l: () => hC,
+       n: () => cC
+     });
+     const oC = {
+         zoom: 1,
+         x: 0,
+         y: 0
+       },
+       aC = 12,
+       PC = {
+ ... (57 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L84-L93` → after: `L315-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L315-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/177.js#L315-L334) · [Before (L84-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/177.js#L84-L93)

```diff
-   8308: (WW, iW) => {
-     var OW = "flag",
-       mW = [127988, 61725],
-       EW = "f024",
-       NW = "M64 32C64 14.3 49.7 0 32 0S0 14.3 0 32L0 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-121.6 62.7-18.8c41.9-12.6 87.1-8.7 126.2 10.9 42.7 21.4 92.5 24 137.2 7.2l37.1-13.9c12.5-4.7 20.8-16.6 20.8-30l0-247.7c0-23-24.2-38-44.8-27.7l-11.8 5.9c-44.9 22.5-97.8 22.5-142.8 0-36.4- … [truncated]
-     iW.c = {
-       prefix: "fas",
-       iconName: OW,
-       icon: [448, 512, mW, EW, NW]
-     }, iW.d = iW.c
+   40662: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => AC
+     });
+     var oC = lC(81),
+       aC = lC(40621),
+       PC = lC(1431);
+ 
+     function AC(CC) {
+       let {
+         icon: DC
+       } = CC;
+       const lC = (0, oC.useCallback)((CC => {
+         null === CC || void 0 === CC || CC.replaceChildren((0, aC.e)(DC))
+       }), [DC]);
+       return (0, PC.jsx)("span", {
+ ... (4 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L95-L104` → after: `L336-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L336-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/177.js#L336-L464) · [Before (L95-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/177.js#L95-L104)

```diff
-   8437: (WW, iW) => {
-     var OW = "heart",
-       mW = [128153, 128154, 128155, 128156, 128420, 129293, 129294, 129505, 9829, 10084, 61578],
-       EW = "f004",
-       NW = "M241 87.1l15 20.7 15-20.7C296 52.5 336.2 32 378.9 32 452.4 32 512 91.6 512 165.1l0 2.6c0 112.2-139.9 242.5-212.9 298.2-12.4 9.4-27.6 14.1-43.1 14.1s-30.8-4.6-43.1-14.1C139.9 410.2 0 279.9 0 167.7l0-2.6C0 91.6 59.6 32 133.1 32 175.8 32 216 52.5 241 87.1z";
-     iW.e = {
-       prefix: "fas",
-       iconName: OW,
-       icon: [512, 512, mW, EW, NW]
-     }, iW.h = iW.e
+   40621: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => wC,
+       g: () => nC
+     });
+     const oC = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoAD8h2L8Cqz6T4IxLsVwyZwTb+CYAZ9imCI5Gx+cisEK73/7jYLRFcKtxqcIwzPE+BymgXwAABikVOyJwpyoAAAAAElFTkSuQmCC",
+       aC = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAUUlEQVR4nGNgIAP8x4FRwH8w+OqOim+LYyiGSLzQR8G/DipgKgy2Vvqfc+INmEZm4zQRphCniTA3wRXeFseuECQIwlfbmMEYxsfqc2KChyAAANDbei83hMJpAAAAAElFTkSuQmCC",
+       PC = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAVElEQVR4nGNgIAP8x4FRwH8QePfuFQq+dO44hmKwxOMHN1Hw4b3bMRW6unv/zznxBkwjs3GaCFOI00SYm2AKQWysCkGCILxm6TwwhvGx+pyY4CEIAG45h2BiJfmeAAAAAElFTkSuQmCC";
+     var AC = lC(40630);
+     const KC = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIAP8J0bs//M750GCKPg5Qgyh8OT2Vf870vxR8MntqzAVysnL/wcBmCIQAIlhVQjCMIUwPobCjAC7/+XZSSgYJIZVoZGWKlwRiI1NISwosGHSAAAPvV+9cOwRMQAAAABJRU5ErkJggg==";
+     var LC = lC(40638);
+     var vC = lC(40645);
+     var bC = lC(40652);
+     const cC = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADwAAAA8CAYAAAA6/NlyAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAf0lEQVR4nO3VsQkEIRCG0ek/MbwWbMXk4u1kOBi4bWANhA0U3oM/9zOZCAAAAAAm8lf/Nza+1+NiNym4BKfgEjxOCR6Th7ZPX9rsI2I3Q/AluAnugvOU4Fw8M6vnKnaTgkvwEFyC8/TgtniWZovdpOAS3AR3we2UYAAAAI … [truncated]
+     lC(81);
+     const hC = lC.p + "static/media/quest_search.b4f00072d5f134fdf189ecb8a48edc99.svg";
+ ... (113 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L106-L115` → after: `L466-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L466-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/177.js#L466-L664) · [Before (L106-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/177.js#L106-L115)

```diff
-   37383: (WW, iW) => {
-     var OW = "hexagon",
-       mW = [11043],
-       EW = "f312",
-       NW = "M33.5 220.3c-12.7 22.2-12.7 49.4 0 71.5l96.2 168.1c12.8 22.4 36.7 36.2 62.5 36.2l191.6 0c25.8 0 49.7-13.8 62.5-36.2l96.2-168.1c12.7-22.2 12.7-49.4 0-71.5L446.3 52.2C433.5 29.8 409.6 16 383.8 16L192.2 16c-25.8 0-49.7 13.8-62.5 36.2L33.5 220.3z";
-     iW.b = {
-       prefix: "fas",
-       iconName: OW,
-       icon: [576, 512, mW, EW, NW]
-     }, iW.f = iW.b
+   40771: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => yC
+     });
+     var oC = lC(1214),
+       aC = lC.n(oC),
+       PC = lC(35868),
+       AC = lC(5584),
+       KC = lC(1700),
+       LC = lC(2203),
+       vC = lC(4029),
+       bC = lC(1312),
+       cC = lC(1431);
+ 
+     function hC(CC) {
+       let {
+ ... (183 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L117-L126` → after: `L666-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L666-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/177.js#L666-L674) · [Before (L117-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/177.js#L117-L126)

```diff
-   8647: (WW, iW) => {
-     var OW = "moon",
-       mW = [127769, 9214],
-       EW = "f186",
-       NW = "M256 0C114.6 0 0 114.6 0 256S114.6 512 256 512c68.8 0 131.3-27.2 177.3-71.4 7.3-7 9.4-17.9 5.3-27.1s-13.7-14.9-23.8-14.1c-4.9 .4-9.8 .6-14.8 .6-101.6 0-184-82.4-184-184 0-72.1 41.5-134.6 102.1-164.8 9.1-4.5 14.3-14.3 13.1-24.4S322.6 8.5 312.7 6.3C294.4 2.2 275.4 0 256 … [truncated]
-     iW.c = {
-       prefix: "fas",
-       iconName: OW,
-       icon: [512, 512, mW, EW, NW]
-     }, iW.f = iW.c
+   40774: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => aC
+     });
+     var oC = lC(38480);
+ 
+     function aC(CC, DC) {
+       CC.playSound(DC, (0, oC.f)("rpgHandleSmallLeather"), 1, 1), CC.playSound(DC, "chestOpen", .6, 1)
+     }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L128-L137` → after: `L676-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L676-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/177.js#L676-L754) · [Before (L128-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/177.js#L128-L137)

```diff
-   8740: (WW, iW) => {
-     var OW = "person-military-pointing",
-       mW = [],
-       EW = "e54a",
-       NW = "M214.9 14.1C202 15.2 192 26 192 39 192 52.8 203.2 64 217 64l151 0c8.8 0 16-7.2 16-16l0-30.6C384 8 376 .7 366.7 1.4L214.9 14.1zM208 112c0 44.2 35.8 80 80 80s80-35.8 80-80c0-5.5-.6-10.8-1.6-16L209.6 96c-1 5.2-1.6 10.5-1.6 16zM40 224c-22.1 0-40 17.9-40 40s17.9 40 40 40l1 … [truncated]
-     iW.d = {
-       prefix: "fas",
-       iconName: OW,
-       icon: [512, 512, mW, EW, NW]
-     }, iW.h = iW.d
+   40737: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => KC
+     });
+     var oC = lC(81),
+       aC = lC(40746);
+     const PC = 4,
+       AC = .0015;
+ 
+     function KC(CC, DC, lC, KC) {
+       const [LC, vC] = (0, oC.useState)(aC.d);
+       (0, oC.useEffect)((() => {
+         vC(aC.d)
+       }), [lC]), (0, oC.useEffect)((() => {
+         const lC = CC.current;
+         if (!DC || !lC) return;
+ ... (63 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L139-L141` → after: `L756-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L756-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/177.js#L756-L759) · [Before (L139-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/177.js#L139-L141)

```diff
-   7787: (WW, iW) => {
-     Object.defineProperty(iW, "__esModule", {
-       value: !0
+   35868: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => aC,
+       f: () => AC
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L143-L150` → after: `L761-L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L761-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/177.js#L761-L1002) · [Before (L143-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/177.js#L143-L150)

```diff
-     var OW = "plus",
-       mW = [10133, 61543, "add"],
-       EW = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
-     iW.definition = {
-       prefix: "fas",
-       iconName: OW,
-       icon: [448, 512, mW, "2b", EW]
-     }, iW.faPlus = iW.definition, iW.prefix = "fas", iW.iconName = OW, iW.width = 448, iW.height = 512, iW.ligatures = mW, iW.unicode = "2b", iW.svgPathData = EW, iW.aliases = mW
+     const oC = [{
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
+ ... (226 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L152-L161` → after: `L1004-L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1004-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/177.js#L1004-L1005) · [Before (L152-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/177.js#L152-L161)

```diff
-   8930: (WW, iW) => {
-     var OW = "snowflake",
-       mW = [10052, 10054],
-       EW = "f2dc",
-       NW = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
-     iW.b = {
-       prefix: "fas",
-       iconName: OW,
-       icon: [512, 512, mW, EW, NW]
-     }, iW.f = iW.b
+   20008: CC => {
+     CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAFT2lUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNS41LjAiPgog … [truncated]
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L163-L172` → after: `L1007-L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1007-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/177.js#L1007-L1008) · [Before (L163-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/177.js#L163-L172)

```diff
-   37389: (WW, iW) => {
-     var OW = "spade",
-       mW = [9824],
-       EW = "f2f4",
-       NW = "M220.6 14.9C230.1 5.3 243 0 256.5 0s26.4 5.3 35.9 14.9L475 197.5c50 50 50 131 0 181s-131 50-181 0l-5.5-5.5 0 75 32 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-128 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l32 0 0-75-5.5 5.5c-50 50-131 50-181 0s-50-131 0-181L220.6 14.9z";
-     iW.e = {
-       prefix: "fas",
-       iconName: OW,
-       icon: [512, 512, mW, EW, NW]
-     }, iW.g = iW.e
+   22049: CC => {
+     CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAABgWlDQ1BzUkdCIElFQzYxOTY2LTIuMQAAKJF1kc8rRFEUxz9miMYIsbCweGlYDflREymLmRgKizHKYPPmmTejZsbrvZFkq2wVJTZ+LfgL2CprpYiUbFkTG/ScZ6Zmkjm3c8/nfu89p3vPBVc0rWWsym7IZHNmJBxUZmKzSvUzNbTSyCAeVbOMiamRKGXt444K … [truncated]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L174-L183` → after: `L1010-L1011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1010-L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/177.js#L1010-L1011) · [Before (L174-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/177.js#L174-L183)

```diff
-   8942: (WW, iW) => {
-     var OW = "sparkle",
-       mW = [],
-       EW = "e5d6",
-       NW = "M278.5 15.6C275 6.2 266 0 256 0s-19 6.2-22.5 15.6L174.2 174.2 15.6 233.5C6.2 237 0 246 0 256s6.2 19 15.6 22.5l158.6 59.4 59.4 158.6C237 505.8 246 512 256 512s19-6.2 22.5-15.6l59.4-158.6 158.6-59.4C505.8 275 512 266 512 256s-6.2-19-15.6-22.5L337.8 174.2 278.5 15.6z";
-     iW.b = {
-       prefix: "fas",
-       iconName: OW,
-       icon: [512, 512, mW, EW, NW]
-     }, iW.c = iW.b
+   24421: CC => {
+     CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGtJREFUGJVjYKAC+A/FDAwMDAxMuBR9fr6D4esduAasCv9/fr6D4cX7yyiC6Ar/f36+g4GBgYFBQlAXp0K4InTTGBgYGBjRrYOZxPTVg4FbBUUNROHXO6iYgYHhv3eYEHafImMXfz6siggCADC+M1RlDaxOAAAAAElFTkSuQmCC"
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L185-L194` → after: `L1013-L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1013-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/177.js#L1013-L1014) · [Before (L185-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/177.js#L185-L194)

```diff
-   37398: (WW, iW) => {
-     var OW = "square",
-       mW = [9632, 9723, 9724, 61590],
-       EW = "f0c8",
-       NW = "M64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32z";
-     iW.b = {
-       prefix: "fas",
-       iconName: OW,
-       icon: [448, 512, mW, EW, NW]
-     }, iW.f = iW.b
+   26042: CC => {
+     CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAE9JREFUGJVjYCASMKLx/+OSR1b4/z9PMqqqL3OxGcbwHxl3MXj9/8+T/B+LLQgNNVHm/6E24FT4f2qRG9xUXAqRFTHgUoiuCNnNWD1COQAAFWcvZJ927BwAAAAASUVORK5CYII="
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L196-L205` → after: `L1016-L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1016-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/177.js#L1016-L1017) · [Before (L196-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/177.js#L196-L205)

```diff
-   8956: (WW, iW) => {
-     var OW = "star",
-       mW = [11088, 61446],
-       EW = "f005",
-       NW = "M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 1 … [truncated]
-     iW.e = {
-       prefix: "fas",
-       iconName: OW,
-       icon: [576, 512, mW, EW, NW]
-     }, iW.f = iW.e
+   27708: CC => {
+     CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAH1JREFUGJVjYKAC+A/FDAwMDAxMuBSdyDdkWLzBGKYBq8L/J+wNGR4se4IiiK7w/wl7QwYGBgYGBS0ZnArhih5cQzUNWeH/E/mGcAUKWjIMtwuZGGIDzjIwMDAwwgkGBob/UIfDQWzAWQbvMCHGraveYXoCGbv482HxJxEAAJssJtLE … [truncated]
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L207-L215` → after: `L1019-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1019-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/177.js#L1019-L1020) · [Before (L207-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/177.js#L207-L215)

```diff
-   37403: (WW, iW) => {
-     var OW = [9728],
-       mW = "f185",
-       EW = "M288-32c8.4 0 16.3 4.4 20.6 11.7L364.1 72.3 468.9 46c8.2-2 16.9 .4 22.8 6.3S500 67 498 75.1l-26.3 104.7 92.7 55.5c7.2 4.3 11.7 12.2 11.7 20.6s-4.4 16.3-11.7 20.6L471.7 332.1 498 436.8c2 8.2-.4 16.9-6.3 22.8S477 468 468.9 466l-104.7-26.3-55.5 92.7c-4.3 7.2-12.2 11.7-20 … [truncated]
-     iW.c = {
-       prefix: "fas",
-       iconName: "sun",
-       icon: [576, 512, OW, mW, EW]
-     }, iW.g = iW.c
+   27729: CC => {
+     CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAItJREFUGJVjYKAA/Ifh3nJb/Arv7E79X+Mp+p+BgeH/1EYX7Ir299n8v7M79f/+PhuYyQwMDAwMTOgqZXU1GR5fvs4gq6vJcGd3KswpDCzoCmGKHl++zrB3901UybBACwYGBob/NZ6icLfBMFSOgRHJbQwMDAwMjkVHGMICLRiRDVq1 … [truncated]
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L217-L226` → after: `L1022-L1023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1022-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/177.js#L1022-L1023) · [Before (L217-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/177.js#L217-L226)

```diff
-   37410: (WW, iW) => {
-     var OW = "triangle",
-       mW = [9650],
-       EW = "f2ec",
-       NW = "M291.2 21C284.2 8.1 270.7 0 256 0s-28.2 8.1-35.2 21L4.8 421c-6.7 12.4-6.4 27.4 .8 39.5S25.9 480 40 480l432 0c14.1 0 27.1-7.4 34.4-19.5s7.5-27.1 .8-39.5L291.2 21z";
-     iW.d = {
-       prefix: "fas",
-       iconName: OW,
-       icon: [512, 512, mW, EW, NW]
-     }, iW.g = iW.d
+   40630: CC => {
+     CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAASElEQVR4nGNgIAP8x4FRwP9sF+X/XVEGKDjbRRlDMVjww44uFHyyKw5TIUjC2n4BXBGIjVMh0SaSpHBBkC0Y41IIVkxM8BAEAGLKe3rsiWx2AAAAAElFTkSuQmCC"
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L228-L237` → after: `L1025-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1025-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/177.js#L1025-L1026) · [Before (L228-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/177.js#L228-L237)

```diff
-   9046: (WW, iW) => {
-     var OW = "user",
-       mW = [128100, 62144, 62470, "user-alt", "user-large"],
-       EW = "f007",
-       NW = "M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z";
-     iW.e = {
-       prefix: "fas",
-       iconName: OW,
-       icon: [448, 512, mW, EW, NW]
-     }, iW.i = iW.e
+   40638: CC => {
+     CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L239-L248` → after: `L1028-L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1028-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/177.js#L1028-L1029) · [Before (L239-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/177.js#L239-L248)

```diff
-   9208: (WW, iW) => {
-     var OW = "wrench",
-       mW = [128295],
-       EW = "f0ad",
-       NW = "M509.4 98.6c7.6-7.6 20.3-5.7 24.1 4.3 6.8 17.7 10.5 37 10.5 57.1 0 88.4-71.6 160-160 160-17.5 0-34.4-2.8-50.2-8L146.9 498.9c-28.1 28.1-73.7 28.1-101.8 0s-28.1-73.7 0-101.8L232 210.2c-5.2-15.8-8-32.6-8-50.2 0-88.4 71.6-160 160-160 20.1 0 39.4 3.7 57.1 10.5 10 3.8 11.8  … [truncated]
-     iW.b = {
-       prefix: "fas",
-       iconName: OW,
-       icon: [576, 512, mW, EW, NW]
-     }, iW.d = iW.b
+   40645: CC => {
+     CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L250-L256` → after: `L1031-L1032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1031-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/177.js#L1031-L1032) · [Before (L250-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/177.js#L250-L256)

```diff
-   9225: (WW, iW, OW) => {
-     var mW = OW(7912);
-     iW.b = {
-       prefix: mW.prefix,
-       iconName: mW.iconName,
-       icon: [mW.width, mW.height, mW.aliases, mW.unicode, mW.svgPathData]
-     }, iW.d = iW.b, mW.prefix, mW.iconName, mW.width, mW.height, mW.aliases, mW.unicode, mW.svgPathData, mW.aliases
+   40652: CC => {
+     CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAT0lEQVR4nGNgIAP8h2JcfDD4X2lg/D9RRhQmCWbnq6piKAYrRMf52BSCTHAU54QrArGRbEA18ev3X3CFIDZOq2GmwkzDqxAdY/U5DkwaAACgalVtqFSm5wAAAABJRU5ErkJggg=="
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/178.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/178.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L5-L14` → after: `L4-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L4-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/178.js#L4-L88) · [Before (L5-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/178.js#L5-L14)

```diff
-   37371: (WW, iW) => {
-     var OW = "anchor",
-       mW = [9875],
-       EW = "f13d",
-       NW = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
-     iW.e = {
-       prefix: "fas",
-       iconName: OW,
-       icon: [576, 512, mW, EW, NW]
-     }, iW.i = iW.e
+   38756: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => yC,
+       f: () => iC,
+       j: () => hC,
+       m: () => cC
+     });
+     var oC = lC(35823),
+       aC = lC(3597),
+       PC = lC(3603),
+       AC = lC(10116),
+       KC = lC(1692),
+       LC = lC(81),
+       vC = lC(100),
+       bC = lC(1431);
+ 
+ ... (69 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L16-L28` → after: `L90-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L90-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/178.js#L90-L107) · [Before (L16-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/178.js#L16-L28)

```diff
-   7912: (WW, iW) => {
-     Object.defineProperty(iW, "__esModule", {
-       value: !0
-     });
-     var OW = "bolt",
-       mW = [9889, "zap"],
-       EW = "f0e7",
-       NW = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
-     iW.definition = {
-       prefix: "fas",
-       iconName: OW,
-       icon: [448, 512, mW, EW, NW]
-     }, iW.faBolt = iW.definition, iW.prefix = "fas", iW.iconName = OW, iW.width = 448, iW.height = 512, iW.ligatures = mW, iW.unicode = EW, iW.svgPathData = NW, iW.aliases = mW
+   35823: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => PC
+     });
+     var oC = lC(5590),
+       aC = lC(5593);
+ 
+     function PC(CC) {
+       let {
+         children: DC,
+         showing: lC,
+         globallyUniqueKey: PC,
+         alwaysMountChildren: AC = !1,
+         doGameplayStartStopOnShow: KC = !0,
+         keepsMovement: LC = !1
+       } = CC;
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L30-L39` → after: `L109-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L109-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/178.js#L109-L127) · [Before (L30-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/178.js#L30-L39)

```diff
-   7998: (WW, iW) => {
-     var OW = "circle",
-       mW = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       EW = "f111",
-       NW = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     iW.c = {
-       prefix: "fas",
-       iconName: OW,
-       icon: [512, 512, mW, EW, NW]
-     }, iW.d = iW.c
+   10116: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => PC,
+       g: () => aC
+     });
+     let oC = null;
+     const aC = function(CC) {
+         const DC = {
+           cycle: CC,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return oC = DC, () => {
+           oC === DC && (oC = null)
+         }
+       },
+       PC = () => {
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L41-L432` → after: `L129-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L129-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/178.js#L129-L243) · [Before (L41-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/178.js#L41-L432)

```diff
-   37373: (WW, iW) => {
-     var OW = "cloud",
-       mW = [9729],
-       EW = "f0c2",
-       NW = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
-     iW.c = {
-       prefix: "fas",
-       iconName: OW,
-       icon: [576, 512, mW, EW, NW]
-     }, iW.f = iW.c
-   },
-   37375: (WW, iW) => {
-     var OW = "club",
-       mW = [9827],
-       EW = "f327",
-       NW = "M380 160.1c2.6-10.2 4-21 4-32.1 0-70.7-57.3-128-128-128S128 57.3 128 128c0 11.1 1.4 21.8 4 32.1-1.3 0-2.7-.1-4-.1-70.7 0-128 57.3-128 128S57.3 416 128 416c38.2 0 72.5-16.8 96-43.3l0 75.3-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32s-14.3-32-32-3 … [truncated]
- ... (376 more removed lines; see GitHub link above)
+   54628: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       Smp2OnboardingUi: () => rC
+     });
+     var oC = lC(81),
+       aC = lC(1214),
+       PC = lC.n(aC),
+       AC = lC(41432),
+       KC = lC(29),
+       LC = lC(38756),
+       vC = lC(3353),
+       bC = lC(2203),
+       cC = lC(3875),
+       hC = lC(22),
+       kC = lC(41423),
+       QC = lC(1431);
+ ... (99 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/179.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/179.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/179.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/179.js#L4)

```diff
-   10104: (WW, iW, OW) => {
+   10156: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L8-L32` → after: `L8-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/179.js#L8-L22) · [Before (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/179.js#L8-L32)

```diff
-     var mW = OW(25),
-       EW = OW(1172),
-       NW = OW(5910),
-       PW = OW(1283);
- 
-     function LW(WW) {
-       let {
-         note: iW
-       } = WW;
-       const {
-         t: OW
-       } = (0, EW.B)(), {
-         clientEscMenuOptions: LW
-       } = (0, mW.p)(["clientEscMenuOptions"]);
-       return (0, PW.jsx)(NW.e, {
-         label: OW("touchSettings:actionButtons"),
- ... (9 more removed lines; see GitHub link above)
+     var oC = lC(10159),
+       aC = lC(702),
+       PC = lC(157);
+ 
+     function AC(CC) {
+       var DC, lC;
+       if ((0, aC.O)(CC)) return !0;
+       const AC = null !== (DC = null === (lC = PC.siteUsedData[PC.siteUsed]) || void 0 === lC ? void 0 : lC.adConfig.showRewardedAds) && void 0 !== DC && DC;
+       for (const aC in CC) {
+         const DC = CC[aC];
+         if (null !== DC && void 0 !== DC && DC.items)
+           for (const CC in DC.items)
+             if ((0, oC.n)(DC.items[CC], AC)) return !1
+       }
+       return !0
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L35-L38` → after: `L25-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L25-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/179.js#L25-L29) · [Before (L35-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/179.js#L35-L38)

```diff
-   10092: (WW, iW, OW) => {
-     OW.d(iW, {
-       e: () => BO,
-       h: () => XO
+   64999: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       getClientGameLeaderboardKey: () => oC.m,
+       getClientGameMapKey: () => oC.p,
+       shopIsEmpty: () => aC.c
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L40-L220` → after: `L31-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L31-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/179.js#L31-L34) · [Before (L40-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/179.js#L40-L220)

```diff
-     var mW = OW(1172),
-       EW = OW(62),
-       NW = OW(2085),
-       PW = OW(2095),
-       LW = OW(1089),
-       cW = OW.n(LW),
-       wW = OW(1532),
-       tW = OW(25),
-       ZW = OW(100),
-       xW = OW(117),
-       lW = OW(5910),
-       AW = OW(3332),
-       bW = OW(259),
-       jW = OW(2099),
-       UW = OW(2108),
-       kW = OW(10101),
- ... (165 more removed lines; see GitHub link above)
+     var oC = lC(3597),
+       aC = lC(10156)
+   },
+   10159: (CC, DC, lC) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L222-L225` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/179.js#L36) · [Before (L222-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/179.js#L222-L225)

```diff
-       var OW;
-       WW.contains(document.activeElement) && iW.focus({
-         preventScroll: !0
-       }), null === (OW = (0, uW.h)()) || void 0 === OW || OW.handOverPadFocus(WW, iW)
+       return !CC.hidden && (DC || !CC.isRewardedAd)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L229-L231` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/179.js#L40) · [Before (L229-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/179.js#L229-L231)

```diff
-       const iW = WW.closest("[data-hud-row]"),
-         OW = null === iW || void 0 === iW ? void 0 : iW.querySelector(".HudElementRowName");
-       return !(!iW || !OW) && (pW(iW, OW), !0)
+       return "object" === typeof CC ? CC.option : CC
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L967-L1121` → after: `L45-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L45-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/179.js#L45-L48) · [Before (L967-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/179.js#L967-L1121)

```diff
-       let {
-         selected: OW,
-         layout: EW,
-         actionButtons: NW,
-         keyNames: PW,
-         overlaps: LW,
-         scaleCaps: tW,
-         joystickFixed: ZW,
-         onScale: xW,
-         onHidden: lW,
-         onReset: AW,
-         locked: bW,
-         lockable: jW,
-         onLocked: UW,
-         extra: kW
-       } = WW;
- ... (139 more removed lines; see GitHub link above)
+       if ("dropdown" === (null === (lC = CC.userInput) || void 0 === lC ? void 0 : lC.type) && "object" === typeof CC.userInput.dropdownOptions[0]) {
+         for (const lC of CC.userInput.dropdownOptions)
+           if (aC(lC) === DC) return "object" === typeof lC ? lC.cost : CC.cost;
+         console.error("Didn't find matching option for dropdown item. Item:", CC, "input:", DC)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L1700-L2492` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/179.js#L55-L56) · [Before (L1700-L2492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/179.js#L1700-L2492)

```diff
-       const {
-         layout: OW,
-         orientation: NW,
-         selected: PW,
-         onSelect: LW,
-         onMove: wW,
-         canMove: tW,
-         actionButtons: ZW,
-         joystickFixed: xW,
-         presence: lW,
-         keyNames: bW,
-         maxHeight: jW,
-         fill: UW = !1,
-         apiRef: kW
-       } = WW, {
-         t: sW
- ... (777 more removed lines; see GitHub link above)
+       const aC = null !== (oC = lC.excludedPlayers) && void 0 !== oC ? oC : [DC];
+       return CC.filter((CC => !aC.includes(CC)))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L3373-L3535` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/179.js#L60) · [Before (L3373-L3535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/179.js#L3373-L3535)

```diff
-       g: () => jW,
-       i: () => tW,
-       m: () => kW,
-       n: () => sW,
-       o: () => xW
-     });
-     var mW = OW(1774),
-       EW = OW(1864);
-     const NW = WW => WW >= 56320 && WW <= 57343,
-       PW = WW => WW >= 55296 && WW <= 56319,
-       LW = (WW, iW) => iW >= 2 && NW(WW.charCodeAt(iW - 1)) && PW(WW.charCodeAt(iW - 2)) ? iW - 2 : Math.max(0, iW - 1),
-       cW = (WW, iW) => {
-         let OW;
-         var mW, EW;
-         return OW = WW.start !== WW.end ? iW < 0 ? WW.start : WW.end : iW < 0 ? LW(WW.value, WW.start) : (mW = WW.value, (EW = WW.start) + 1 < mW.length && PW(mW.charCodeAt(EW)) && NW(mW.charCodeAt(EW + 1)) ? EW + 2 : Math.min(mW.length, EW + 1)), {
-           value: WW.value,
- ... (147 more removed lines; see GitHub link above)
+       h: () => aC,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L3537-L3666` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/179.js#L62-L63) · [Before (L3537-L3666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/179.js#L3537-L3666)

```diff
-       n: () => AW,
-       r: () => bW,
-       t: () => xW,
-       x: () => lW,
-       z: () => yW
-     });
-     var mW = OW(27),
-       EW = OW(1774),
-       NW = OW(9913),
-       PW = OW(9919),
-       LW = OW(3267);
-     const cW = WW => (0, PW.i)(WW),
-       wW = WW => {
-         const iW = WW.getBoundingClientRect();
-         return {
-           x: iW.left + iW.width / 2,
- ... (114 more removed lines; see GitHub link above)
+       n: () => oC
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/180.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/180.js` (96 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L4)

```diff
-   10146: (WW, iW, OW) => {
+   10211: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L6-L7` → after: `L6-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L6-L11) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L6-L7)

```diff
-       c: () => uW,
-       f: () => eW
+       e: () => KC,
+       g: () => vC,
+       h: () => cC,
+       j: () => bC,
+       n: () => LC,
+       o: () => kC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L9-L32` → after: `L13-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L13-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L13-L56) · [Before (L9-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L9-L32)

```diff
-     var mW = OW(62),
-       EW = OW(27),
-       NW = OW(3457),
-       PW = OW(4613),
-       LW = OW(10154);
-     const cW = 6,
-       wW = 4,
-       tW = ["HudMove-inventory", "HudLocked-inventory"];
- 
-     function ZW(WW) {
-       let {
-         left: iW,
-         right: OW,
-         height: mW,
-         rowTop: EW,
-         besideBottom: NW,
- ... (8 more removed lines; see GitHub link above)
+     var oC = lC(29),
+       aC = lC(2314),
+       PC = lC(1654),
+       AC = lC(1642);
+     const KC = CC => {
+         var DC, lC;
+         return (0, AC.i)() && null !== (DC = null === (lC = (0, PC.d)()) || void 0 === lC ? void 0 : lC.getGlyphForNoaAction(CC)) && void 0 !== DC ? DC : null
+       },
+       LC = "controllerGlyph:",
+       vC = CC => {
+         var DC, lC;
+         return null !== (DC = null === (lC = (0, PC.d)()) || void 0 === lC ? void 0 : lC.getPadGlyphIconName(CC)) && void 0 !== DC ? DC : `${LC}xbox/${CC}`
+       },
+       bC = CC => CC.startsWith(LC),
+       cC = CC => {
+         var DC, lC;
+ ... (28 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L42-L52` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L61-L62) · [Before (L42-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L42-L52)

```diff
-       return function(WW) {
-         const iW = [],
-           OW = (WW, mW) => {
-             const EW = WW.getBoundingClientRect();
-             if (EW.width > 0 && EW.height > 0) iW.push(WW);
-             else if (mW < 2)
-               for (const iW of Array.from(WW.children)) OW(iW, mW + 1)
-           };
-         for (const mW of WW) OW(mW, 0);
-         return iW
-       }(xW(WW).flatMap((WW => WW.classList.contains("AuraBarWrapper") ? [] : WW.classList.contains("BottomScreenStatBarList") ? Array.from(WW.children) : [WW]))).filter((WW => !WW.matches(AW)))
+       CC.unfreezeWorldMatrix();
+       for (const DC of CC.getChildren()) LC(DC)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L54-L69` → after: `L64-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L64-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L64-L79) · [Before (L54-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L54-L69)

```diff
-     const AW = "[data-over-keys]",
-       bW = 8;
- 
-     function jW(WW, iW, OW) {
-       const mW = (WW.top + WW.bottom) / 2;
-       let EW = WW.bottom;
-       for (let PW = 0; PW <= iW.length; PW++) {
-         const OW = EW - (WW.bottom - WW.top),
-           NW = iW.filter((iW => iW.left < WW.right && iW.right > WW.left && iW.top < EW + bW && iW.bottom > OW));
-         if (0 === NW.length) break;
-         const PW = Math.min(...NW.map((WW => WW.top)));
-         if (PW < mW) return 0;
-         EW = PW - bW
-       }
-       const NW = Math.ceil(WW.bottom - EW);
-       return WW.top - NW < OW ? 0 : NW
+     async function vC(CC, DC, lC, oC) {
+       let {
+         keepTransforms: aC,
+         backFaceCulling: AC
+       } = oC;
+       const KC = await (0, PC.i)(DC, CC),
+         vC = (0, PC.c)(null !== lC && void 0 !== lC ? lC : DC, CC, void 0, AC);
+       (0, PC.m)(KC, vC, {
+         keepTransforms: aC,
+         backFaceCulling: AC,
+         onProcessedMesh: DC => {
+           CC.taC(DC, !1), DC.isVisible = !1
+         }
+       });
+       for (const PC of KC.rootNodes) LC(PC);
+       return KC
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L73-L75` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L83) · [Before (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L73-L75)

```diff
-       var OW;
-       const mW = null === (OW = WW.querySelector(":scope > .AuraBarWrapper")) || void 0 === OW ? void 0 : OW.getBoundingClientRect();
-       return (mW && mW.height > 0 ? mW.top : iW) - wW
+       for (const lC of [CC, ...CC.getChildMeshes()]) "isVisible" in lC && (lC.isVisible = DC)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L79-L98` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L86-L89) · [Before (L79-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L79-L98)

```diff
-     function sW(WW, iW, OW, mW, EW) {
-       const NW = WW => WW.map((WW => WW.getBoundingClientRect())),
-         PW = ZW({
-           ...OW,
-           obstacles: NW(OW.obstacles.filter((WW => !WW.matches(kW))))
-         }),
-         LW = iW.ownerDocument.defaultView,
-         cW = `${null===LW||void 0===LW?void 0:LW.innerWidth}x${null===LW||void 0===LW?void 0:LW.innerHeight}:${mW}:${Math.round(OW.rowTop)}`,
-         wW = WW.get(iW),
-         tW = (null === wW || void 0 === wW ? void 0 : wW.at) === cW ? (xW = wW.rise, lW = PW, null === xW ? lW : null === lW ? xW : Math.max(xW, lW)) : PW;
-       var xW, lW;
-       const AW = ZW({
-         ...OW,
-         besideBottom: null === tW ? OW.besideBottom : OW.rowTop - tW,
-         obstacles: NW(OW.obstacles)
-       });
- ... (4 more removed lines; see GitHub link above)
+     function cC(CC) {
+       const DC = new Map;
+       for (const lC of CC.getNodes()) DC.set(lC.name, lC);
+       return DC
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L102` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L93) · [Before (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L102)

```diff
-       WW.classList.toggle(iW, null !== mW), null === mW ? WW.style.removeProperty(OW) : WW.style.setProperty(OW, `${mW}px`)
+       bC(CC, !0), (0, PC.q)(CC, DC.overlayColour), lC.attachTransformNode(CC, oC, lC.getNamedNode(oC, DC.destNode))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L104-L116` → after: `L95-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L95-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L95-L159) · [Before (L104-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L104-L116)

```diff
-     const KW = new WeakMap,
-       SW = new WeakMap,
-       YW = "(orientation: portrait) and (max-width: 600px)";
- 
-     function yW(WW, iW) {
-       const OW = WW.getBoundingClientRect();
-       if (0 === OW.width) return null;
-       const mW = [OW, ...Array.from(WW.children).filter((WW => !(WW => iW.contains(WW.classList.contains("ShopKey") ? "HudMove-shop" : "HudMove-bag"))(WW))).map((WW => WW.getBoundingClientRect())).filter((WW => WW.width > 0))];
-       return {
-         left: Math.min(...mW.map((WW => WW.left))),
-         top: Math.min(...mW.map((WW => WW.top))),
-         right: Math.max(...mW.map((WW => WW.right))),
-         bottom: Math.max(...mW.map((WW => WW.bottom)))
+     class kC {
+       constructor(CC, DC, lC) {
+         this.mr = CC, this.thinInstMgr = DC, this.iH = lC, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
+       }
+       loadModel(CC, DC, lC) {
+         const oC = (0, PC.g)(CC, DC);
+         return oC in this.modelCache || (this.modelCache[oC] = (async () => {
+           try {
+             const oC = cC(await vC(this.mr, CC, DC, {
+                 keepTransforms: void 0 !== lC,
+                 backFaceCulling: !1
+               })),
+               aC = void 0 === lC ? null : (0, AC.n)(lC, (CC => {
+                 const DC = oC.get(CC);
+                 return DC ? (0, AC.j)(DC) : null
+               }));
+ ... (49 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L119-L136` → after: `L162-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L162-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L162-L215) · [Before (L119-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L119-L136)

```diff
- 
-     function TW(WW) {
-       let {
-         slotsLeft: iW,
-         slotsRight: OW,
-         width: mW,
-         zoneRight: EW
-       } = WW;
-       const NW = Math.max(0, Math.floor(OW - iW - mW));
-       return null === EW ? 0 : Math.min(NW, Math.max(0, Math.ceil(EW + cW - iW)))
-     }
- 
-     function JW(WW) {
-       var iW;
-       const OW = WW.getBoundingClientRect();
-       if (0 === OW.width) return null;
- ... (2 more removed lines; see GitHub link above)
+   },
+   43520: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       openCharacterPreview: () => jD
+     });
+     var oC = lC(40187),
+       aC = lC(2551),
+       PC = lC(682),
+       AC = lC(39204),
+       KC = lC(3273),
+       LC = lC(39194),
+       vC = lC(42352),
+       bC = lC(42639),
+       cC = lC(43429),
+       hC = lC(39136),
+       kC = lC(42788),
+ ... (38 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L143-L180` → after: `L219-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L219-L220) · [Before (L143-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L143-L180)

```diff
-       oW(WW) && oW(WW),
-         function(WW) {
-           var iW, OW;
-           const mW = WW.documentElement.classList;
-           if (!mW.contains("TouchHotbar") || !mW.contains("TouchHotbarKeysAbove") || tW.some((WW => mW.contains(WW))) || !1 !== (null === (iW = WW.defaultView) || void 0 === iW || null === (OW = iW.matchMedia) || void 0 === OW ? void 0 : OW.call(iW, YW).matches)) return;
-           const EW = WW.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
-             NW = null === EW || void 0 === EW ? void 0 : EW.closest(".BottomMiddleElements"),
-             PW = null === EW || void 0 === EW ? void 0 : EW.parentElement;
-           if (!EW || !NW || !PW || NW.classList.contains("TouchInventoryOpen") || EW.querySelector("[data-pressing]")) return;
-           const LW = yW(EW, mW),
-             cW = PW.getBoundingClientRect().top,
-             wW = LW && sW(KW, NW, {
-               left: LW.left,
-               right: LW.right,
-               height: LW.bottom - LW.top,
-               rowTop: cW,
- ... (22 more removed lines; see GitHub link above)
+       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+       return new hC.tQ(CC[0] * DC, CC[1] * DC, CC[2] * DC)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L182-L221` → after: `L222-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L222-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L222-L226) · [Before (L182-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L182-L221)

```diff
- 
-     function oW(WW) {
-       var iW, OW, mW, EW;
-       const NW = WW.documentElement.classList;
-       if (!NW.contains("TouchHotbar") || NW.contains("TouchHotbarKeysAbove") || tW.some((WW => NW.contains(WW))) || null === (iW = WW.defaultView) || void 0 === iW || null === (OW = iW.matchMedia) || void 0 === OW || !OW.call(iW, dW).matches) return !1;
-       const PW = WW.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
-         LW = null === PW || void 0 === PW ? void 0 : PW.parentElement,
-         cW = null === PW || void 0 === PW ? void 0 : PW.closest(".BottomMiddleElements"),
-         wW = null === cW || void 0 === cW ? void 0 : cW.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
-       if (!PW || !LW || !cW || !wW || cW.classList.contains("TouchInventoryOpen")) return !1;
-       const ZW = PW.getBoundingClientRect();
-       if (0 === ZW.width) return !1;
-       const xW = WW.querySelector(".JoystickZone"),
-         AW = wW.getBoundingClientRect(),
-         bW = LW.getBoundingClientRect().top,
-         jW = TW({
- ... (24 more removed lines; see GitHub link above)
+     class TC {
+       constructor(CC, DC) {
+         this.mr = CC, this.scale = DC, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promi … [truncated]
+       }
+       async setPet(CC) {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L223-L264` → after: `L228-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L228-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L228-L235) · [Before (L223-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L223-L264)

```diff
-         const mW = null === (iW = WW.current) || void 0 === iW ? void 0 : iW.closest(".BottomMiddleElements");
-         if (!mW || OW) return;
-         const LW = new ResizeObserver((() => {
-             ZW(!1)
-           })),
-           cW = () => {
-             LW.disconnect();
-             const WW = document.querySelector(".JoystickZone");
-             for (const iW of [WW, mW, mW.querySelector(".HotBarGameItemsContainer"), ...lW(mW), ...mW.querySelectorAll(AW)]) iW && LW.observe(iW)
-           };
-         let wW = null,
-           tW = !1;
-         const ZW = WW => {
-             tW ||= WW, wW ??= requestAnimationFrame((() => {
-               wW = null, tW && (tW = !1, cW()), uW(document)
-             }))
- ... (26 more removed lines; see GitHub link above)
+         this.petName = CC, null === (DC = this.shownPet) || void 0 === DC || DC.node.fn(!1), this.shownPet = null;
+         const lC = (0, nC.i)(CC);
+         if (!lC) return;
+         let oC;
+         try {
+           oC = await this.petNode(lC.model)
+         } catch {
+           return
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L266` → after: `L237-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L237-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L237-L324) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L266)

```diff
-       }), [WW, iW, OW])
+         this.petName === CC && (oC.node.fn(!0), this.shownPet = oC)
+       }
+       setAura(CC) {
+         const DC = (0, nC.e)(CC);
+         return CC === this.auraName && DC === this.auraTuning || (this.auraName = CC, this.auraTuning = DC, this.auraDrawn = this.showAura(CC, DC)), this.auraDrawn
+       }
+       async showAura(CC, DC) {
+         var lC, oC, aC;
+         const PC = ++this.auraSeq;
+         if (null === (lC = this.aura) || void 0 === lC || lC.dispose(!1), this.aura = null, !DC) return;
+         const AC = await (0, xC.h)().catch((DC => (console.error(`Couldn't load the preview's particles for ${CC}:`, DC), null)));
+         if (!AC || PC !== this.auraSeq) return;
+         const {
+           scale: KC
+         } = this, {
+           opts: LC,
+ ... (72 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L268-L280` → after: `L326-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L326-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L326-L328) · [Before (L268-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L268-L280)

```diff
-   },
-   10154: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => ZW,
-       c: () => jW
-     });
-     var mW = OW(62),
-       EW = OW(27),
-       NW = OW(10128),
-       PW = OW(3457),
-       LW = OW(10142),
-       cW = OW(10134),
-       wW = OW(4613);
+     var dC = lC(42942),
+       MC = lC(42951),
+       IC = lC(42964);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L283-L284` → after: `L331-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L331-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L331-L342) · [Before (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L283-L284)

```diff
-       const iW = WW.getBoundingClientRect();
-       return iW.width > 0 && iW.height > 0 ? (0, NW.j)(iW) : null
+       const DC = [],
+         lC = [],
+         oC = [],
+         aC = [],
+         PC = void 0 !== CC.width ? CC.width : void 0 !== CC.size ? CC.size : 1,
+         AC = void 0 !== CC.height ? CC.height : void 0 !== CC.size ? CC.size : 1,
+         KC = 0 === CC.sideOrientation ? 0 : CC.sideOrientation || MC.e.DEFAULTSIDE,
+         LC = PC / 2,
+         vC = AC / 2;
+       lC.push(-LC, -vC, 0), oC.push(0, 0, -1), aC.push(0, IC.d ? 1 : 0), lC.push(LC, -vC, 0), oC.push(0, 0, -1), aC.push(1, IC.d ? 1 : 0), lC.push(LC, vC, 0), oC.push(0, 0, -1), aC.push(1, IC.d ? 0 : 1), lC.push(-LC, vC, 0), oC.push(0, 0, -1), aC.push(0, IC.d ? 0 : 1), DC.push(0) … [truncated]
+       const bC = new MC.e;
+       return bC.indices = DC, bC.positions = lC, bC.normals = oC, bC.uvs = aC, bC
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L288-L290` → after: `L346-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L346-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L346-L350) · [Before (L288-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L288-L290)

```diff
-       const iW = WW.ownerDocument.documentElement.classList,
-         OW = WW.classList.contains("ShopKey") ? "HudHide-shop" : WW.classList.contains("BagKey") ? "HudHide-bag" : null;
-       return null !== OW && (iW.contains(OW) || iW.contains("HudHide-inventory")) ? null : tW(WW)
+       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const oC = new dC.b(CC, lC);
+       DC.sideOrientation = dC.b._GetDefaultSideOrientation(DC.sideOrientation), oC._originalBuilderSideOrientation = DC.sideOrientation;
+       return eC(DC).applyToMesh(oC, DC.updatable), DC.sourcePlane && (oC.translate(DC.sourcePlane.normal, -DC.sourcePlane.d), oC.setDirection(DC.sourcePlane.normal.scale(-1))), oC
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L292-L305` → after: `L352-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L352-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L352-L565) · [Before (L292-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L292-L305)

```diff
- 
-     function xW(WW) {
-       const iW = tW(WW),
-         OW = WW.firstElementChild;
-       if (null === iW) return null;
-       const {
-         x: mW,
-         y: EW
-       } = (0, NW.d)(iW), PW = OW.offsetWidth / 2, LW = OW.offsetHeight / 2;
-       return {
-         left: mW - PW,
-         top: EW - LW,
-         right: mW + PW,
-         bottom: EW + LW
+     let tC = !1;
+     tC || (tC = !0, MC.e.CreatePlane = eC, dC.b.CreatePlane = (CC, DC, lC, oC, aC) => qC(CC, {
+       size: DC,
+       width: DC,
+       height: DC,
+       sideOrientation: aC,
+       updatable: oC
+     }, lC));
+     var FC = lC(43512),
+       JC = lC(43504),
+       OC = lC(38051),
+       VC = lC(38072),
+       HC = lC(38131),
+       WC = lC(40977),
+       mC = lC(40988),
+       fC = lC(40980);
+ ... (198 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L310-L313` → after: `L612-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L612-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L612-L623) · [Before (L310-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L310-L313)

```diff
-       const OW = WW.ownerDocument.createElement("div");
-       OW.className = `TouchSlotProbe TouchSlot${iW}`, WW.append(OW);
-       const mW = tW(OW);
-       return OW.remove(), mW
+       if (!AD) return;
+       const AC = (0, aC.e)();
+       if (AC.vJ(!1), oC.c.Player.meshApi.updatePlayerCosmetic(AC.GV, vD, CC, DC, !0), QD.wear(CC, DC), "cape" === CC)
+         if (DC === PC.c) KD.fn(!1);
+         else {
+           KD.fn(!0);
+           KD.material.diffuseTexture = new yC.d(lC(40933)(`./cape_${DC}.png`), KD.YV(), {
+             invertY: !1,
+             samplingMode: yC.d.NEAREST_NEAREST_MIPLINEAR
+           })
+         }
+       "pet" === CC ? RD.pet = hD.setPet(DC) : "aura" === CC ? RD.aura = hD.setAura(DC) : RD[CC] = cD.update(CC, DC)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L318-L334` → after: `L627-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L627-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L627-L660) · [Before (L318-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L318-L334)

```diff
-       const OW = iW.map((iW => ({
-         slot: iW,
-         face: lW(WW, iW)
-       })));
-       if (OW.every((WW => {
-           let {
-             face: iW
-           } = WW;
-           return null === iW
-         }))) return null;
-       return function(WW, iW) {
-         const OW = [...iW],
-           mW = [],
-           EW = [];
-         for (const {
-             face: LW,
- ... (1 more removed lines; see GitHub link above)
+       const [lC, oC] = (0, DD.i)(CC, DC, window.devicePixelRatio);
+       oD.setSize(Math.max(lC, Math.floor(CC)), Math.max(oC, Math.floor(DC)))
+     }
+     let nD = 0;
+     class wD {
+       constructor(CC, DC) {
+         var lC;
+         this.framing = DC, this.ready = rD, this.dev = {
+           canvas: () => iD,
+           captureFrame: CC => (0, lD.b)((() => this.closed ? null : iD), (CC => {
+             const DC = PD.onAfterRenderObservable.addOnce(CC);
+             return () => {
+               PD.onAfterRenderObservable.remove(DC)
+             }
+           }), CC),
+           isolateHead(CC) {
+ ... (18 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L336-L343` → after: `L662-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L662-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L662-L668) · [Before (L336-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L336-L343)

```diff
-           of WW) null !== LW && (OW.some((WW => (0, NW.l)(LW, WW, cW.d))) ? EW.push(wW) : (mW.push(wW), OW.push(LW)));
-         const PW = [...mW, ...EW];
-         return WW.map((WW => {
-           let {
-             slot: iW,
-             face: OW
-           } = WW;
-           return null === OW ? iW : PW.shift()
+         }, this.closed = !1, this.resetCamera(), null === (lC = kD) || void 0 === lC || lC.set(null);
+         const oC = CC.getBoundingClientRect();
+         xD(oC.width, oC.height), nD++, oD.stopRenderLoop(), oD.runRenderLoop((() => {
+           var CC, DC, lC, oC;
+           null === (CC = bD) || void 0 === CC || CC.render(oD.getDeltaTime());
+           const aC = performance.now() / 1e3;
+           null === (DC = cD) || void 0 === DC || DC.writePoses(aC), null === (lC = hD) || void 0 === lC || lC.writePose(aC), null === (oC = kD) || void 0 === oC || oC.update(aD, QD.rise), PD.render()
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L345-L350` → after: `L670-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L670-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L670-L677) · [Before (L345-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L345-L350)

```diff
-       }(OW, [...[...WW.querySelectorAll(":scope > .TouchKeyHit")].filter((WW => WW.classList.contains("BoostKey") || !iW.some((iW => WW.classList.contains(`TouchSlot${iW}`))))).map(xW), ...[...WW.ownerDocument.querySelectorAll(AW)].map(ZW)].filter((WW => null !== WW)))
-     }
- 
-     function jW(WW, iW) {
-       const [OW, NW] = (0, mW.useState)((() => (0, LW.k)(WW)));
-       return (0, mW.useLayoutEffect)((() => {
+       }
+       isReady() {
+         return !!AD
+       }
+       setCosmetic(CC, DC) {
+         ED(CC, DC)
+       }
+       setNametag(CC) {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L352` → after: `L679-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L679-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L679-L681) · [Before (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L352)

```diff
-         const mW = iW.current;
+         null === (DC = kD) || void 0 === DC || DC.set(CC)
+       }
+       playEmote(CC) {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L354-L359` → after: `L683-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L683-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L683-L693) · [Before (L354-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L354-L359)

```diff
-         const cW = (0, LW.k)(WW),
-           tW = () => {
-             const WW = bW(mW, cW);
-             NW((iW => {
-               const OW = null !== WW && void 0 !== WW ? WW : iW.length === cW.length ? iW : cW;
-               return OW.join() === iW.join() ? iW : OW
+         if (!CC) return void bD.stopAnimation(LC.d.Emote);
+         const DC = (0, AC.g)((0, KC.i)(CC).animation);
+         bD.startAnimation(DC, LC.d.Emote, 0, KC.c)
+       }
+       async untilDrawn(CC) {
+         if (await XD(), "cape" === CC && KD) {
+           const CC = KD.material,
+             DC = null === CC || void 0 === CC ? void 0 : CC.diffuseTexture;
+           DC && !DC.isReady() && (await new Promise((CC => {
+             DC.onLoadObservable.addOnce((() => {
+               CC()
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L361-L368` → after: `L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L695) · [Before (L361-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L361-L368)

```diff
-           };
-         tW(), window.addEventListener("resize", tW);
-         const ZW = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(tW);
-         null === ZW || void 0 === ZW || ZW.observe(null !== (OW = mW.closest(".BottomRightElements")) && void 0 !== OW ? OW : mW);
-         const xW = [(0, EW.n)(PW.d, tW), (0, EW.n)(wW.c, tW), (0, EW.n)(PW.p, tW)];
-         return () => {
-           window.removeEventListener("resize", tW), null === ZW || void 0 === ZW || ZW.disconnect();
-           for (const WW of xW) WW()
+           })), await XD())
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L370-L400` → after: `L697-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L697-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L697-L714) · [Before (L370-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L370-L400)

```diff
-       }), [WW, iW]), OW.length === (0, LW.k)(WW).length ? OW : (0, LW.k)(WW)
-     }
-   },
-   10128: (WW, iW, OW) => {
-     OW.d(iW, {
-       D: () => AW,
-       E: () => NW,
-       d: () => EW,
-       g: () => LW,
-       j: () => mW,
-       k: () => bW,
-       l: () => lW,
-       n: () => tW,
-       o: () => PW,
-       q: () => jW,
-       u: () => ZW,
- ... (15 more removed lines; see GitHub link above)
+         RD[CC] && (await RD[CC], await XD()), await PD.whenReadyAsync(), await new Promise((CC => {
+           PD.onAfterRenderObservable.addOnce((() => {
+             CC()
+           }))
+         }))
+       }
+       setOrbit(CC) {
+         uD(CC)
+       }
+       resetCamera() {
+         aD.inertialAlphaOffset = 0, aD.inertialBetaOffset = 0, aD.inertialRadiusOffset = 0, QD.setFits("player" === this.framing), uD(CD.c[this.framing])
+       }
+       resize(CC, DC) {
+         xD(CC, DC)
+       }
+       close() {
+ ... (2 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L405-L410` → after: `L719-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L719-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L719-L727) · [Before (L405-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L405-L410)

```diff
-       return 0 === WW.length ? null : WW.reduce(((WW, iW) => ({
-         left: Math.min(WW.left, iW.left),
-         top: Math.min(WW.top, iW.top),
-         right: Math.max(WW.right, iW.right),
-         bottom: Math.max(WW.bottom, iW.bottom)
-       })))
+       let {
+         yaw: DC,
+         pitch: lC,
+         radius: oC,
+         target: aC
+       } = CC;
+       QD.orbit((() => {
+         aD.alpha = DC, aD.beta = lC, oC && (aD.radius = oC), aC && aD.target.set(aC[0], aC[1], aC[2])
+       }))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L414-L420` → after: `L731-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L731-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L731-L780) · [Before (L414-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L414-L420)

```diff
-       const OW = Math.max(0, (iW - (WW.right - WW.left)) / 2),
-         mW = Math.max(0, (iW - (WW.bottom - WW.top)) / 2);
-       return {
-         left: WW.left - OW,
-         top: WW.top - mW,
-         right: WW.right + OW,
-         bottom: WW.bottom + mW
+       return CC.appendChild(iD), oD || function() {
+         oD = new vC.b(iD, !0, {
+           preserveDrawingBuffer: !0
+         });
+         const CC = (0, aC.e)();
+         oD.FaC = CC.wc.engine.FaC, PD = new bC.e(oD), PD.clearColor = new QC.e(0, 0, 0, 0), PD.ambientColor = new QC.Color3(1, 1, 1), aD = new cC.d("ci", 0, 0, 1, hC.tQ.Zero(), PD), aD.attachControl(iD, !0), aD.panningSensibility = 0, QD = new NC(aD, yD, CD.c.player.pitch), rD =  … [truncated]
+           AD = DC.meshApi, KD = DC.capeMesh, LD = CC.wc.kH, vD = (0, oC.i)("Player", yD, !0, !0), LD.setPosition(vD, 0, -yD, 0);
+           const lC = LD.getNamedNode(vD, "BodyMesh");
+           LD.attachTransformNode(KD, vD, lC), LD.set(vD, "aOpacity", 1), LD.rW(vD, "aOpacity", 1), cD = new XC.d(PD, LD, vD), hD = new TC(PD, yD), kD = new GC(PD, yD), bD = new iC.AnimatorState, bD.sh = CC, bD.thinInstMgr = LD, bD.iH = vD, bD.vaC = LD.naC(vD, 0), bD.modelLifeform … [truncated]
+           const aC = KD.cW().boundingBox;
+           KD.position.y = ((24 - aC.maximum.y + aC.minimum.y) / 2 - 1 / 32) / yD, KD.position.z = -1 / yD, KD.rotationQuaternion = null;
+           const PC = Math.PI / 18,
+             AC = aC.maximum.y / yD;
+           KD.rotation.x = PC;
+           const KC = Math.cos(PC),
+             LC = Math.sin(PC);
+ ... (34 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L424-L425` → after: `L827-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L827-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L827-L829) · [Before (L424-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L424-L425)

```diff
-     function LW(WW, iW) {
-       return iW.x >= WW.left && iW.x <= WW.right && iW.y >= WW.top && iW.y <= WW.bottom
+     function KC(CC) {
+       var DC, lC;
+       return null !== (DC = null === (lC = aC) || void 0 === lC ? void 0 : lC.has(CC)) && void 0 !== DC && DC
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L428-L433` → after: `L838-L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L838-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L838-L845) · [Before (L428-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L428-L433)

```diff
-     function cW(WW, iW, OW) {
-       let mW = null,
-         NW = 1 / 0;
-       for (const {
-           id: EW,
-           box: PW
+     function aC() {
+       var CC, DC;
+       return null !== (CC = null === (DC = screen.orientation) || void 0 === DC ? void 0 : DC.type) && void 0 !== CC ? CC : innerWidth > innerHeight ? "landscape" : "portrait"
+     }
+     const PC = new class {
+       constructor() {
+         this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
+           document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L439-L449` → after: `L848-L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L848-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L848-L849) · [Before (L439-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L439-L449)

```diff
-       if (null !== mW) return mW;
-       let cW = 1 / 0;
-       for (const {
-           id: wW,
-           box: tW
-         }
-         of iW) {
-         if (!LW(PW(tW, OW), WW)) continue;
-         const iW = EW(tW),
-           NW = Math.hypot(WW.x - iW.x, WW.y - iW.y);
-         NW < cW && (cW = NW, mW = wW)
+       isHeld() {
+         return this.holding && aC() !== this.heldOrientation && (this.holding = !1), this.holding
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L451-L459` → after: `L851-L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L851-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L851-L854) · [Before (L451-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L451-L459)

```diff
-       return mW
-     }
- 
-     function wW(WW, iW, OW) {
-       return {
-         left: OW.left,
-         top: OW.top,
-         right: WW - OW.right,
-         bottom: iW - OW.bottom
+       hold() {
+         this.heldOrientation = aC(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
+           this.holding && (0, oC.sr)(new Error("Game view size held for 60 s"))
+         }), 6e4)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L461-L467` → after: `L856-L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L856-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L856-L863) · [Before (L461-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L461-L467)

```diff
-     }
- 
-     function tW(WW, iW, OW, mW) {
-       const EW = (WW, iW, OW) => Math.max(Math.min(iW, 0), Math.min(Math.max(OW, 0), WW));
-       return {
-         x: EW(iW, mW.left - WW.left, mW.right - WW.right),
-         y: EW(OW, mW.top - WW.top, mW.bottom - WW.bottom)
+       release() {
+         clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
+           if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
+           else {
+             this.holding = !1;
+             for (const CC of this.resizers) CC()
+           }
+         }), 1e3)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L469-L477` → after: `L865-L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L865-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L865-L876) · [Before (L469-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L469-L477)

```diff
-     }
- 
-     function ZW(WW, iW, OW, mW, EW) {
-       const NW = WW.dx * mW + iW,
-         PW = WW.dy * EW + OW,
-         LW = WW => Math.max(-1, Math.min(1, WW));
-       return {
-         dx: LW(NW / mW),
-         dy: LW(PW / EW)
+       heldSizer(CC) {
+         let DC = !1;
+         return () => {
+           if (DC && this.isHeld()) return null;
+           const lC = CC();
+           return DC ||= null !== lC, lC
+         }
+       }
+       onRelease(CC) {
+         return this.resizers.add(CC), () => {
+           this.resizers.delete(CC)
+         }
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L480-L484` → after: `L879-L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L879-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L879-L880) · [Before (L480-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L480-L484)

```diff
- 
-     function xW(WW, iW, OW, mW) {
-       return iW <= 0 || OW <= 0 ? 1 : Math.max(.05, Math.min(1, WW / iW, mW / OW))
-     }
- 
+   },
+   38051: (CC, DC, lC) => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L486` → after: `L882-L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L882-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L882-L884) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L486)

```diff
-       return Math.min(WW.right, iW.right) - Math.max(WW.left, iW.left) > OW && Math.min(WW.bottom, iW.bottom) - Math.max(WW.top, iW.top) > OW
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(CC, DC).getContext("2d", lC);
+       const oC = document.createElement("canvas");
+       return oC.width = CC, oC.height = DC, oC.getContext("2d", lC)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L490-L494` → after: `L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L888) · [Before (L490-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L490-L494)

```diff
-       const OW = (WW, iW, OW, mW) => iW - WW > mW - OW ? OW - WW > iW - mW ? mW - iW : OW - WW : WW < OW ? OW - WW : iW > mW ? mW - iW : 0;
-       return {
-         x: OW(WW.left, WW.right, iW.left, iW.right),
-         y: OW(WW.top, WW.bottom, iW.top, iW.bottom)
-       }
+       return CC.getContext("2d", DC)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L496` → after: `L890-L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L890-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L890-L895) · [Before (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L496)

```diff
- 
+     lC.d(DC, {
+       e: () => aC,
+       g: () => oC
+     })
+   },
+   43526: (CC, DC, lC) => {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L498-L503` → after: `L897-L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L897-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L897-L912) · [Before (L498-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L498-L503)

```diff
-       return lW(WW, {
-         left: 0,
-         top: 0,
-         right: iW,
-         bottom: OW
-       }, 0)
+       return new Promise((oC => {
+         const aC = setTimeout((() => {
+             PC(), oC(null)
+           }), lC),
+           PC = DC((() => {
+             clearTimeout(aC);
+             const DC = CC();
+             oC(null === DC ? null : function(CC) {
+               if (0 === CC.width || 0 === CC.height) return null;
+               const DC = document.createElement("canvas");
+               DC.width = CC.width, DC.height = CC.height;
+               const lC = DC.getContext("2d");
+               return lC ? (lC.drawImage(CC, 0, 0), DC) : null
+             }(DC))
+           }))
+       }))
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L506-L516` → after: `L926-L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L926-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L926-L929) · [Before (L506-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L506-L516)

```diff
-     function jW(WW, iW) {
-       let {
-         avoid: OW = null,
-         bounds: mW = null
-       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, EW = 0, NW = 1 / 0;
-       return WW.forEach(((WW, PW) => {
-         const LW = iW.filter((iW => lW(WW, iW, 0))).length,
-           cW = null !== mW && (WW.left < mW.left || WW.top < mW.top || WW.right > mW.right || WW.bottom > mW.bottom),
-           wW = LW + (OW && lW(WW, OW, 0) ? 1e3 : 0) + (cW ? 1e6 : 0);
-         wW < NW && (EW = PW, NW = wW)
-       })), EW
+     function PC(CC, DC, lC) {
+       let [PC, AC] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [CC, DC], KC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : oC, LC = Math.min(Number.isFinite(lC) && lC > 0 ? lC : 1, aC);
+       const vC = Math.max(0, PC, CC) * Math.max(0, AC, DC) * LC * LC;
+       return vC > KC && (LC *= Math.sqrt(KC / vC)), [Math.max(1, Math.floor(Math.max(0, CC) * LC)), Math.max(1, Math.floor(Math.max(0, DC) * LC))]
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L519` → after: `L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L932) · [Before (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L519)

```diff
-   10125: (WW, iW, OW) => {
+   38076: (CC, DC, lC) => {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L521-L526` → after: `L934-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L934-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L934-L935) · [Before (L521-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L521-L526)

```diff
-       C: () => wW,
-       G: () => lW,
-       I: () => xW,
-       K: () => ZW,
-       c: () => LW,
-       g: () => MW,
+       d: () => nC,
+       e: () => BC,
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L528-L533` → after: `L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L937) · [Before (L528-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L528-L533)

```diff
-       j: () => kW,
-       l: () => cW,
-       p: () => AW,
-       t: () => tW,
-       w: () => SW,
-       y: () => KW
+       j: () => ZC
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L535-L536` → after: `L939-L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L939-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L939-L956) · [Before (L535-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L535-L536)

```diff
-     var mW = OW(10128),
-       EW = OW(3383);
+     var oC = lC(38082),
+       aC = lC(8179),
+       PC = lC(8267),
+       AC = lC(38084),
+       KC = lC(38088),
+       LC = lC(38095),
+       vC = lC(8593),
+       bC = lC(8700),
+       cC = lC(38102),
+       hC = lC(8897),
+       kC = lC(8034),
+       QC = lC(9141),
+       rC = lC(38105),
+       yC = lC(38110),
+       iC = lC(9167),
+       XC = lC(38115),
+ ... (2 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L538-L552` → after: `L958-L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L958-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L958-L974) · [Before (L538-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L538-L552)

```diff
-         sprint: "joystick",
-         quickChat: "chat",
-         jump: "cluster",
-         crouch: "cluster",
-         attack: "cluster",
-         use: "cluster",
-         extra: "cluster",
-         game: "cluster",
-         zoom: "cluster",
-         drop: "cluster",
-         arrows: "hotbar",
-         inventory: "hotbar",
-         shop: "inventory",
-         bag: "inventory",
-         ...Object.fromEntries(EW.L.map((WW => [WW, "menu"])))
+         redTeam: PC.f,
+         blueTeam: yC.e,
+         greenTeam: RC.c,
+         yellowTeam: iC.g,
+         cyanTeam: LC.g,
+         whiteTeam: kC.faPlus,
+         pinkTeam: bC.h,
+         grayTeam: cC.h,
+         blackTeam: rC.f,
+         orangeTeam: XC.f,
+         lilacTeam: AC.f,
+         purpleTeam: hC.d,
+         magentaTeam: KC.e,
+         brownTeam: oC.g,
+         limeTeam: aC.faBolt,
+         lightGrayTeam: vC.i,
+ ... (1 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L554-L602` → after: `L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L976) · [Before (L554-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L554-L602)

```diff
-       PW = WW => EW.D.filter((iW => NW[iW] === WW)),
-       LW = new Set(PW("cluster")),
-       cW = new Set(PW("inventory")),
-       wW = WW => "inventory" === WW || cW.has(WW),
-       tW = WW => {
-         const iW = NW[WW];
-         return void 0 === iW ? [] : [iW, ...tW(iW)]
-       },
-       ZW = WW => [WW, ...tW(WW)],
-       xW = (WW, iW, OW) => "shop" === WW && iW ? OW("inventory") ? ["inventory"] : OW("bag") ? [WW, "bag"] : [WW] : [WW],
-       lW = (WW, iW, OW, EW) => {
-         const NW = WW => {
-           const NW = iW[WW],
-             {
-               x: PW,
-               y: LW
- ... (33 more removed lines; see GitHub link above)
+       nC = Object.fromEntries(Object.values(xC).map((CC => [wC(CC), CC])));
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L604-L612` → after: `L978-L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L978-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L978-L994) · [Before (L604-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L604-L612)

```diff
-     function KW(WW, iW, OW, mW) {
-       const EW = OW(function(WW, iW) {
-           return "attack" !== WW || iW ? sW[WW].label : "hudLayout:attackContext"
-         }(WW, iW)),
-         NW = mW[WW];
-       return NW ? OW("hudLayout:slotWithKey", {
-         slot: EW,
-         key: NW
-       }) : EW
+     function wC(CC) {
+       return `team-${CC.iconName}`
+     }
+     const uC = new Map;
+     for (const [UC, TC] of Object.entries(xC)) {
+       const CC = wC(TC),
+         DC = EC.I[UC];
+       DC && uC.set(DC.toLowerCase(), {
+         icon: CC,
+         mainRGB: "transparent",
+         chatTag: [],
+         nameTag: {
+           iconRGB: "white",
+           iconShadowRGB: "black"
+         },
+         visible: !0
+ ... (1 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L615-L616` → after: `L999-L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L999-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L999-L1014) · [Before (L615-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L615-L616)

```diff
-     function SW(WW, iW, OW, mW) {
-       return WW.map((WW => KW(WW, iW, OW, mW))).join(", ")
+     function BC(CC) {
+       if (CC !== jC) {
+         jC = CC;
+         for (const CC of SC) CC()
+       }
+     }
+ 
+     function sC(CC) {
+       var DC;
+       return "string" === typeof CC && jC && null !== (DC = uC.get(CC.toLowerCase())) && void 0 !== DC ? DC : null
+     }
+ 
+     function ZC(CC) {
+       return SC.add(CC), () => {
+         SC.delete(CC)
+       }
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L619` → after: `L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L1017) · [Before (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L619)

```diff
-   10142: (WW, iW, OW) => {
+   10262: (CC, DC, lC) => {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L622` → after: `L1020-L1043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1020-L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L1020-L1043) · [Before (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L622)

```diff
-       h: () => NW,
+       i: () => AC,
+       m: () => KC,
+       n: () => LC
+     });
+     var oC = lC(29);
+     const aC = "touchSprintChanged";
+     let PC = !0;
+ 
+     function AC() {
+       return PC
+     }
+ 
+     function KC(CC) {
+       CC !== PC && (PC = CC, oC.h.zb(aC, CC))
+     }
+ 
+ ... (8 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L624-L629` → after: `L1045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L1045) · [Before (L624-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L624-L629)

```diff
-       k: () => PW,
-       l: () => xW,
-       p: () => wW,
-       s: () => ZW,
-       t: () => tW,
-       u: () => cW
+       n: () => vC
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L631-L632` → after: `L1047-L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1047-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L1047-L1117) · [Before (L631-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L631-L632)

```diff
-     var mW = OW(3383);
-     const EW = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
+     var oC = lC(2223);
+     let aC = null,
+       PC = 0;
+     const AC = new Set;
+ 
+     function KC() {
+       return aC
+     }
+ 
+     function LC() {
+       return PC
+     }
+ 
+     function vC(CC) {
+       aC = CC, PC++, (0, oC.d)();
+       for (const DC of AC) DC()
+ ... (55 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L634-L642` → after: `L1119-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1119-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L1119-L1126) · [Before (L634-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L634-L642)

```diff
-         J: "jump",
-         C: "crouch",
-         A: "attack",
-         P: "attack",
-         U: "use",
-         X: "extra",
-         G: "game",
-         Z: "zoom",
-         D: "drop"
+         icon: AC.b,
+         mainRGB: "transparent",
+         chatTag: [],
+         nameTag: {
+           iconRGB: "#f38ab6",
+           iconShadowRGB: "black"
+         },
+         visible: !0
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L646-L660` → after: `L1130-L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1130-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L1130-L1151) · [Before (L646-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L646-L660)

```diff
-       return WW ? ["X"] : ["P", "X"]
-     }
-     const LW = Object.freeze({
-       faces: null,
-       names: Object.freeze({}),
-       shop: !0,
-       bag: !0,
-       sprint: !0,
-       items: null,
-       rowIcons: mW.L,
-       pinnedIcons: Object.freeze({
-         rightOfCamera: null,
-         leftEnd: null
-       })
-     });
+       return "object" !== typeof CC || null === CC || Array.isArray(CC) ? void 0 : CC
+     }
+     const iC = new Set(oC.e);
+ 
+     function XC(CC, DC) {
+       return "string" === typeof CC ? (0, LC.l)(CC, DC) : DC
+     }
+ 
+     function RC(CC) {
+       return XC(CC.width, bC)
+     }
+ 
+     function EC(CC, DC) {
+       var lC;
+       const oC = null !== (lC = CC.applyTo) && void 0 !== lC ? lC : "both";
+       return "both" === oC || oC === DC
+ ... (6 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L663-L674` → after: `L1154-L1182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1154-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L1154-L1182) · [Before (L663-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L663-L674)

```diff
-       const mW = WW.querySelector(".InGameUi .TouchComponentsButtons");
-       if (!mW) return LW;
-       const NW = {},
-         PW = {};
-       for (const LW of EW) {
-         const WW = mW.querySelector(`.TouchSlot${LW} > .TouchKey`);
-         if (WW) {
-           var cW, wW;
-           NW[LW] = WW.cloneNode(!0);
-           const iW = (null !== (cW = null === (wW = WW.querySelector(".TouchKeyLabel")) || void 0 === wW ? void 0 : wW.textContent) && void 0 !== cW ? cW : "").split(/\s+/).filter((WW => !/[\d\xd7]/.test(WW))).join(" ");
-           iW && (PW[LW] = iW)
-         }
+       var oC, AC;
+       const bC = null !== (oC = yC(CC.info)) && void 0 !== oC ? oC : {},
+         nC = "string" === typeof CC.name ? CC.name : "",
+         wC = bC.subtitle;
+       if (Array.isArray(bC.content) && 0 === bC.content.length && !(Array.isArray(wC) && wC.length > 0)) return null;
+       const uC = "number" === typeof CC.hideNameSeed ? CC.hideNameSeed : null,
+         jC = "" === nC || !0 === CC.mesh ? nC : (0, aC.d)(nC, !lC.canSeeRealPlayerNames, uC);
+       if (!jC && !bC.content) return null;
+       const SC = "string" === typeof CC.colour ? CC.colour : "default",
+         BC = Object.hasOwn(PC.l, SC) ? PC.l[SC] : void 0,
+         sC = bC.content ? (0, LC.g)(bC.content, LC.c.DEFAULT_FONT_SIZE, lC, BC) : [{
+           kind: "text",
+           text: jC,
+           size: LC.c.DEFAULT_FONT_SIZE,
+           colour: BC
+         }],
+ ... (13 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L676-L678` → after: `L1184-L1204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1184-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L1184-L1204) · [Before (L676-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L676-L678)

```diff
-       const tW = iW => {
-           const OW = WW.querySelector(`.InGameUi ${iW}`);
-           return null !== OW && !OW.classList.contains("Hidden")
+       ZC.push(...sC), UC && "" !== nC && lC.isFriend(nC) && ZC.push({
+         kind: "rank",
+         rank: rC
+       }), "number" === typeof CC.rL && ZC.push({
+         kind: "text",
+         text: ` ${CC.rL}m`,
+         size: LC.c.DEFAULT_FONT_SIZE,
+         colour: "#cef3ff"
+       });
+       const dC = wC ? (0, LC.g)(wC, LC.c.DEFAULT_SUBTITLE_FONT_SIZE, lC) : null,
+         MC = "string" === typeof bC.backgroundColor ? bC.backgroundColor : "#22283b",
+         IC = "string" === typeof bC.subtitleBackgroundColor ? bC.subtitleBackgroundColor : "#1a1e2d",
+         eC = yC(bC.healthbar),
+         qC = yC(bC.border),
+         tC = Array.isArray(CC.effects) ? CC.effects.filter((CC => "string" === typeof CC && iC.has(CC))) : [],
+         FC = "number" === typeof CC.health ? Math.max(0, Math.min(1, CC.health)) : null,
+ ... (5 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L680` → after: `L1206-L1222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1206-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L1206-L1222) · [Before (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L680)

```diff
-         ZW = [...WW.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((WW => WW.cloneNode(!0)));
+         HC = qC && EC(qC, "nametag") ? xC(qC) : 0,
+         WC = XC(null === eC || void 0 === eC ? void 0 : eC.height, vC),
+         mC = qC && EC(qC, "healthbar") ? xC(qC) : 0,
+         fC = "never" === (null !== (AC = null === eC || void 0 === eC ? void 0 : eC.display) && void 0 !== AC ? AC : "onDamage") ? 0 : WC + mC,
+         GC = Math.max(VC.height, HC),
+         gC = Math.max(LC.c.VERTICAL_PADDING, fC, HC);
+       let zC = Math.max(JC.width, OC.width, VC.width);
+       if (qC) {
+         const CC = xC(qC) + LC.c.HORIZONTAL_PADDING / 2;
+         zC = Math.max(zC, Math.max(JC.width, OC.width) + LC.c.HORIZONTAL_PADDING + 2 * CC)
+       }
+       const YC = JC.height + OC.height + GC + gC,
+         NC = JC.width + LC.c.HORIZONTAL_PADDING,
+         pC = OC.width + LC.c.HORIZONTAL_PADDING,
+         CD = Math.max(NC, pC),
+         DD = (zC - CD) / 2,
+ ... (1 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L682-L689` → after: `L1224-L1292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1224-L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L1224-L1292) · [Before (L682-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L682-L689)

```diff
-         faces: Object.keys(NW).length > 0 ? NW : null,
-         names: PW,
-         shop: tW(".TouchInventoryKey.ShopKey"),
-         bag: tW(".TouchInventoryKey.BagKey"),
-         sprint: tW(".TouchSprintHit"),
-         items: ZW.length > 0 ? ZW : null,
-         rowIcons: iW,
-         pinnedIcons: OW
+         width: zC,
+         height: YC,
+         draw: CC => {
+           const DC = [];
+           if (CC.fillStyle = MC, CC.fillRect(DD, lD, CD, JC.height), (0, LC.k)(ZC, (zC - NC) / 2 + LC.c.HORIZONTAL_PADDING / 2, lD, JC.height, CC, lC, DC), dC) {
+             const oC = lD + JC.height;
+             CC.fillStyle = IC, CC.fillRect(DD, oC, CD, OC.height), (0, LC.k)(dC, (zC - pC) / 2 + LC.c.HORIZONTAL_PADDING / 2, oC, OC.height, CC, lC, DC)
+           }
+           let oC = null;
+           if (null !== FC) {
+             const DC = YC - WC - mC;
+             null !== eC && void 0 !== eC && eC.backgroundColour && (CC.fillStyle = eC.backgroundColour, CC.fillRect(DD, DC, CD, WC)), CC.fillStyle = function(CC, DC) {
+               const lC = null === CC || void 0 === CC ? void 0 : CC.foregroundColour;
+               if ("string" === typeof lC) return lC;
+               const oC = [...Array.isArray(lC) && lC.length > 0 ? lC : hC].sort(((CC, DC) => CC.healthFraction - DC.healthFraction)),
+                 aC = oC.find((CC => DC <= CC.healthFraction));
+ ... (53 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L694-L697` → after: `L1329-L1339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1329-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L1329-L1339) · [Before (L694-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L694-L697)

```diff
-       const {
-         faces: OW
-       } = WW;
-       return null === OW || EW.some((WW => NW[WW] === iW && void 0 !== OW[WW]))
+       const lC = "number" === typeof CC ? CC : "string" === typeof CC ? Number(CC.replace("px", "")) : NaN;
+       return Number.isFinite(lC) && lC > 0 ? lC : DC
+     }
+ 
+     function bC(CC) {
+       return LC(CC) ? CC : void 0
+     }
+ 
+     function cC(CC) {
+       const DC = "number" === typeof CC ? oC.p[CC] : CC;
+       return "string" === typeof DC && Object.hasOwn(oC.e, DC) ? oC.e[DC] : void 0
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L701-L704` → after: `L1343-L1401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1343-L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L1343-L1401) · [Before (L701-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L701-L704)

```diff
-       const OW = {};
-       for (const mW of [...PW(iW), "G"]) {
-         const iW = WW.names[mW];
-         iW && (OW[NW[mW]] = iW)
+       return "string" === typeof CC ? CC : LC(CC) ? "string" === typeof CC.translationKey ? DC.translate(CC.translationKey, CC.params).map((CC => "string" === typeof CC ? CC : CC.icon)).join("") : "string" === typeof CC.entityName ? DC.shownPlayerName(CC.entityName) : "" : void 0 … [truncated]
+     }
+ 
+     function kC(CC, DC, lC, oC) {
+       if (!Array.isArray(CC)) return [];
+       const AC = [];
+       for (const QC of CC) {
+         var KC, cC;
+         if (LC(QC) && "chatTag" in QC) {
+           AC.push({
+             kind: "rank",
+             rank: QC
+           });
+           continue
+         }
+         if (LC(QC) && "icon" in QC && !("mainRGB" in QC)) {
+ ... (43 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L709-L715` → after: `L1406-L1407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1406-L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L1406-L1407) · [Before (L709-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L709-L715)

```diff
-     function ZW(WW, iW) {
-       const {
-         faces: OW
-       } = WW;
-       if (null === OW) return [];
-       const mW = new Set(Object.keys(OW).map((WW => NW[WW])));
-       return PW(iW).filter((WW => !mW.has(NW[WW])))
+     function QC(CC) {
+       return void 0 !== CC && "rank" !== CC.kind
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L719` → after: `L1411-L1413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1411-L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L1411-L1413) · [Before (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L719)

```diff
-       WW.replaceChildren(...[...iW.childNodes].map((WW => WW.cloneNode(!0))))
+       const lC = QC(CC),
+         oC = QC(DC);
+       return void 0 === CC && !oC || !lC && void 0 === DC ? 0 : lC !== oC ? .5 * PC.HORIZONTAL_PADDING : 0
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L721-L740` → after: `L1415-L1431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1415-L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L1415-L1431) · [Before (L721-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L721-L740)

```diff
-   },
-   10134: (WW, iW, OW) => {
-     OW.d(iW, {
-       d: () => LW,
-       g: () => tW
-     });
-     var mW = OW(10128),
-       EW = OW(10125),
-       NW = OW(3383),
-       PW = OW(3439);
-     const LW = 2,
-       cW = new Set(["effects"]),
-       wW = (WW, iW, OW) => {
-         const mW = (0, EW.t)(iW).includes(WW) ? WW : (0, EW.t)(WW).includes(iW) ? iW : null;
-         if (null === mW || "joystick" === mW || "chat" === mW) return !1;
-         const LW = mW === WW ? iW : WW;
- ... (4 more removed lines; see GitHub link above)
+ 
+     function yC(CC) {
+       return "rank" === CC.kind ? PC.DEFAULT_FONT_SIZE : CC.size
+     }
+ 
+     function iC(CC, DC, lC) {
+       return "icon" === CC.kind ? CC.size : "rank" === CC.kind ? function(CC, DC) {
+         const lC = DC.rankIcon(CC.rank.icon);
+         return lC ? AC * (lC.width / lC.height) : AC
+       }(CC, lC) + PC.HORIZONTAL_PADDING : (lC.glyphsShown(CC.text), DC.font = KC(CC.size), DC.measureText(CC.text).width)
+     }
+ 
+     function XC(CC, DC, lC) {
+       if (0 === CC.length) return {
+         width: 0,
+         height: 0,
+ ... (1 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L743-L746` → after: `L1451-L1472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1451-L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/180.js#L1451-L1472) · [Before (L743-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/180.js#L743-L746)

```diff
-     function tW(WW, iW, OW, tW) {
-       const ZW = WW => (0, EW.K)(WW).some((WW => (0, NW.w)(OW.hudElements, WW) || (0, PW.s)(WW, OW, tW)));
-       if (ZW(WW) || cW.has(WW)) return [];
-       const xW = WW => {
+     function RC(CC, DC, lC, oC, aC, PC, AC) {
+       DC += rC(void 0, CC[0]);
+       for (let KC = 0; KC < CC.length; KC++) {
+         const LC = EC(CC[KC], DC, lC, oC, aC, PC, AC);
+         DC += 0 === LC ? 0 : LC + rC(CC[KC], CC[KC + 1])
+       }
+     }
+ 
+     function EC(CC, DC, lC, oC, aC, LC, vC, bC) {
+       var cC;
+       if ("icon" === CC.kind) {
+         const oC = LC.iconImage(CC.icon);
+         return oC && vC.push({
+           image: oC,
+           x: DC,
+           y: lC + PC.VERTICAL_PADDING / 2,
+ ... (6 more added lines; see GitHub link above)
```
