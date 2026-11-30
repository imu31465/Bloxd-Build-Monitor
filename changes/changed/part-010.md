# Changed — Bundle Modifications Report (Part 010 / 073)

- **Updated at**: `2026-12-01T00:58 JST`
- **Part**: `10 / 73` (**323** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 009](part-009.md) · [Part 011 →](part-011.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/238.js` (rsoc6a.fa9d956b → u1vbvt.471173eb · continued)

- **File**: `bundles/bloxd.io/chunks/js/238.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf)

#### 35. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L1082-L1087` → after: `L479-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L479-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/238.js#L479-L531) · [Before (L1082-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/238.js#L1082-L1087)

```diff
-   },
-   53900: (XX, RX, CX) => {
-     XX.exports = CX.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
-   },
-   53909: (XX, RX, CX) => {
-     XX.exports = CX.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
+ 
+     function cC(CC) {
+       const DC = CC.slice(CC.indexOf(",") + 1),
+         lC = Uint8Array.fromBase64;
+       if (lC) return lC(DC).buffer;
+       const oC = atob(DC),
+         aC = new Uint8Array(oC.length);
+       for (let PC = 0; PC < oC.length; PC++) aC[PC] = oC.charCodeAt(PC);
+       return aC.buffer
+     }
+     async function hC(CC) {
+       if (CC.startsWith("data:")) return cC(CC);
+       const DC = await fetch(CC);
+       if (!DC.ok) throw new AC(`fetching ${CC} failed: ${DC.status} ${DC.statusText}`);
+       return await DC.arrayBuffer()
+     }
+ ... (37 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/239.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/239.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f)

#### 1. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/239.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/239.js#L4)

```diff
-   53917: (XX, RX, CX) => {
+   36008: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L6` → after: `L6-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/239.js#L6-L15) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/239.js#L6)

```diff
-       default: () => nX
+       animatedBlockTextures: () => LC,
+       armourAtlasUrl: () => AC,
+       averageColors: () => vC,
+       blockAtlasUrls: () => PC,
+       blockAtlasWidth: () => oC,
+       buildHash: () => cC,
+       builtTextureIndexFingerprint: () => bC,
+       imagesPerAtlas: () => aC,
+       outputHash: () => hC,
+       rotatedBlockTextures: () => KC
```

#### 3. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L8-L37` → after: `L17-L10922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L17-L10922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/239.js#L17-L10922) · [Before (L8-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/239.js#L8-L37)

```diff
-     var fX = CX(37540),
-       aX = CX.n(fX);
- 
-     function nX() {
-       return aX()('/*! For license information please see rsoc6a.procGen.worker.1db74ffa.worker.js.LICENSE.txt */\n(()=>{var XX={59:XX=>{const RX="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,CX=()=>RX.now(),fX=XX=>XX===1/0||(XX= … [truncated]
-     }
-   },
-   37540: XX => {
-     XX.exports = function(XX, RX, CX, fX) {
-       var aX = self || window;
-       try {
-         try {
-           var nX;
-           try {
-             nX = new aX.Blob([XX])
-           } catch (LX) {
- ... (14 more removed lines; see GitHub link above)
+     const oC = 8,
+       aC = [256, 256, 256, 256, 256, 256, 130],
+       PC = [lC(36017), lC(36022), lC(36024), lC(36032), lC(36040), lC(36047), lC(36050)],
+       AC = lC(36052),
+       KC = {
+         "alloy_kiln_top[rot[1": lC(36055),
+         "alloy_kiln_top[rot[2": lC(36059),
+         "alloy_kiln_top[rot[3": lC(36068),
+         "alloy_kiln_top[rot[4": lC(36076),
+         "auto_bench_top[rot[1": lC(36080),
+         "auto_bench_top[rot[2": lC(36084),
+         "auto_bench_top[rot[3": lC(36086),
+         "auto_bench_top[rot[4": lC(36092),
+         "belt_tunnel_exit_top[rot[1": lC(36098),
+         "belt_tunnel_exit_top[rot[2": lC(36100),
+         "belt_tunnel_exit_top[rot[3": lC(36104),
+ ... (10890 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/240.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/240.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1)

#### 1. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/240.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/240.js#L4)

```diff
-   53926: (XX, RX, CX) => {
+   37967: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/240.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/240.js#L6)

```diff
-       default: () => nX
+       WasmTextureWorker: () => XC
```

#### 3. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L8` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/240.js#L8-L10) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/240.js#L8)

```diff
-     var fX = CX(37540),
+     var oC = lC(684),
+       aC = lC(4643),
+       PC = lC(37970),
```

#### 4. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L12` → after: `L14-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L14-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/240.js#L14-L301) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/240.js#L12)

```diff
-       return aX()('(()=>{var XX={9:(XX,RX,CX)=>{XX.exports=CX.p+"static/media/zstdDecodeWorker.4c51aa7e0cfb2ad56fa9.js"},17:(XX,RX,CX)=>{XX.exports=CX.p+"static/media/bloxd_wasm_bg.b7b12f5e9b3ee34532a8.wasm"},21:(XX,RX,CX)=>{XX.exports=CX.p+"static/media/bloxd_wasm_textures_bg.97 … [truncated]
+       return AC()('(()=>{var CC={d:(DC,lC)=>{for(var oC in lC)CC.o(lC,oC)&&!CC.o(DC,oC)&&Object.defineProperty(DC,oC,{enumerable:!0,get:lC[oC]})},o:(CC,DC)=>Object.prototype.hasOwnProperty.call(CC,DC),r:CC=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(C … [truncated]
+     }
+     var LC = lC(37975),
+       vC = lC(4676),
+       bC = lC(4696),
+       cC = lC(4688),
+       hC = lC(4650);
+ 
+     function kC(CC) {
+       return "" === CC ? [] : CC.split("\0")
+     }
+ 
+     function QC(CC) {
+       if ("" !== CC)
+         for (const DC of CC.split("\n")) console.error(DC)
+     }
+ ... (272 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L15` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/240.js#L304) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/240.js#L15)

```diff
-   37540: XX => {
+   37970: CC => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/241.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/241.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5)

#### 1. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L4-L64` → after: `L5-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L5-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/241.js#L5-L7) · [Before (L4-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/241.js#L4-L64)

```diff
-   38010: (XX, RX, CX) => {
-     CX.d(RX, {
-       e: () => AX,
-       g: () => aX,
-       k: () => nX
-     });
-     var fX = CX(1837);
-     class aX extends Error {
-       constructor(XX) {
-         super("The game server didn't answer in time"), this.leg = XX, this.name = "SeatRequestTimedOut"
-       }
-     }
-     const nX = new class {
-       constructor() {
-         this.count = 0, this.answers = 0, this.waiting = new Set
-       }
- ... (45 more removed lines; see GitHub link above)
+   41961: (CC, DC, lC) => {
+     function oC() {
+       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
```

#### 2. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L78` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/241.js#L11) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/241.js#L78)

```diff
-       return 2 ** Math.floor(Math.log2(Math.max(1, XX / aX)))
+       return CC instanceof Uint8Array && (!oC() || !Buffer.isBuffer(CC))
```

#### 3. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L82` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/241.js#L15) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/241.js#L82)

```diff
-       return (XX / aX).toFixed(1)
+       return CC instanceof ArrayBuffer
```

#### 4. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L108` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/241.js#L19) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/241.js#L108)

```diff
-       return Math.floor(aX * XX / nX)
+       return !!oC() && Buffer.isBuffer(CC)
```

#### 5. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L110-L119` → after: `L21-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L21-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/241.js#L21-L35) · [Before (L110-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/241.js#L110-L119)

```diff
- 
-     function cX(XX) {
-       const RX = dX(XX);
-       let CX = fX.d.maxChunkHorizAddDistance,
-         aX = fX.d.maxChunkVertAddDistance;
-       if (hX(CX + 1, aX + 1) <= RX) return null;
-       for (; hX(CX + 1, aX + 1) > RX && (CX > 0 || aX > 0);) CX > aX ? CX-- : aX--;
-       return {
-         horizontal: CX,
-         vertical: aX
+     var KC = lC(41968).b,
+       LC = lC(41970).b,
+       vC = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
+     DC.e = function(CC) {
+       if (!aC(CC) && !PC(CC) && !AC(CC)) throw new TypeError(vC);
+       var DC = !1,
+         lC = !1;
+       aC(CC) ? DC = !0 : PC(CC) && (lC = !0, CC = new Uint8Array(CC));
+       var oC, KC, bC, cC = new LC(CC),
+         hC = cC.maxCompressedLength();
+       if (DC ? (oC = new Uint8Array(hC), bC = cC.compressToBuffer(oC)) : lC ? (oC = new ArrayBuffer(hC), KC = new Uint8Array(oC), bC = cC.compressToBuffer(KC)) : (oC = Buffer.alloc(hC), bC = cC.compressToBuffer(oC)), !oC.slice) {
+         var kC = new Uint8Array(Array.prototype.slice.call(oC, 0, bC));
+         if (DC) return kC;
+         if (lC) return kC.buffer;
+         throw new Error("Not implemented")
```

#### 6. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L123-L124` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/241.js#L43-L44) · [Before (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/241.js#L123-L124)

```diff
-     function dX(XX) {
-       return XX - Math.floor(XX / 6)
+     function oC(CC, DC) {
+       return 506832829 * CC >>> DC
```

#### 7. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L128-L133` → after: `L48-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L48-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/241.js#L48-L52) · [Before (L128-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/241.js#L128-L133)

```diff
-       const CX = Math.max(XX, RX);
-       let fX = 0;
-       for (let aX = -CX; aX <= CX; aX++)
-         for (let nX = -CX; nX <= CX; nX++)
-           for (let AX = -CX; AX <= CX; AX++) PX(XX, RX, aX, nX, AX) && fX++;
-       return fX
+       return CC[DC] + (CC[DC + 1] << 8) + (CC[DC + 2] << 16) + (CC[DC + 3] << 24)
+     }
+ 
+     function PC(CC, DC, lC) {
+       return CC[DC] === CC[lC] && CC[DC + 1] === CC[lC + 1] && CC[DC + 2] === CC[lC + 2] && CC[DC + 3] === CC[lC + 3]
```

#### 8. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L137-L138` → after: `L56-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L56-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/241.js#L56-L60) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/241.js#L137-L138)

```diff
-       const nX = CX * CX + aX * aX;
-       return XX === RX ? nX + fX * fX <= XX * XX : XX > RX ? Math.abs(fX) <= RX && nX + fX * fX <= XX * XX : nX <= XX * XX && nX + fX * fX <= RX * RX
+       return lC <= 60 ? (oC[aC] = lC - 1 << 2, aC += 1) : lC < 256 ? (oC[aC] = 240, oC[aC + 1] = lC - 1, aC += 2) : (oC[aC] = 244, oC[aC + 1] = lC - 1 & 255, oC[aC + 2] = lC - 1 >>> 8, aC += 3),
+         function(CC, DC, lC, oC, aC) {
+           var PC;
+           for (PC = 0; PC < aC; PC++) lC[oC + PC] = CC[DC + PC]
+         }(CC, DC, oC, aC, lC), aC + lC
```

#### 9. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L171-L206` → after: `L63-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/241.js#L63-L64) · [Before (L171-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/241.js#L171-L206)

```diff
-     function SX(XX) {
-       const {
-         os: RX,
-         deviceMemory: CX
-       } = XX;
-       if ("ios" === RX) switch ((0, AX.d)(XX)) {
-         case "ipad_m":
-           return {
-             footprintBytes: zX(hX.d), basis: "ipad-m", namesLimit: !1
-           };
-         case "ipad":
-           return {
-             footprintBytes: jX, basis: "ipad", namesLimit: !0
-           };
-         case "iphone_6gb":
-           return {
- ... (20 more removed lines; see GitHub link above)
+     function KC(CC, DC, lC, oC) {
+       return oC < 12 && lC < 2048 ? (CC[DC] = 1 + (oC - 4 << 2) + (lC >>> 8 << 5), CC[DC + 1] = 255 & lC, DC + 2) : (CC[DC] = 2 + (oC - 1 << 2), CC[DC + 1] = 255 & lC, CC[DC + 2] = lC >>> 8, DC + 3)
```

#### 10. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L209-L210` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/241.js#L67-L69) · [Before (L209-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/241.js#L209-L210)

```diff
-     function zX(XX) {
-       return eX + XX * bX
+     function LC(CC, DC, lC, oC) {
+       for (; oC >= 68;) DC = KC(CC, DC, lC, 64), oC -= 64;
+       return oC > 64 && (DC = KC(CC, DC, lC, 60), oC -= 60), KC(CC, DC, lC, oC)
```

#### 11. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L213-L221` → after: `L72-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L72-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/241.js#L72-L105) · [Before (L213-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/241.js#L213-L221)

```diff
-     function WX() {
-       let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : MX(),
-         RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nX.siteUsed;
-       if ("android" !== XX.os || "mobileAndroid" === RX) return !0;
-       const {
-         footprintBytes: CX,
-         basis: fX
-       } = SX(XX);
-       return "android" === fX || CX > 2 * NX
+     function vC(CC, DC, KC, vC, bC) {
+       for (var cC = 1; 1 << cC <= KC && cC <= 14;) cC += 1;
+       var hC = 32 - (cC -= 1);
+       "undefined" === typeof lC[cC] && (lC[cC] = new Uint16Array(1 << cC));
+       var kC, QC = lC[cC];
+       for (kC = 0; kC < QC.length; kC++) QC[kC] = 0;
+       var rC, yC, iC, XC, RC, EC, xC, nC, wC, uC, jC = DC + KC,
+         SC = DC,
+         BC = DC,
+         sC = !0;
+       if (KC >= 15)
+         for (rC = jC - 15, iC = oC(aC(CC, DC += 1), hC); sC;) {
+           EC = 32, XC = DC;
+           do {
+             if (yC = iC, xC = EC >>> 5, EC += 1, XC = (DC = XC) + xC, DC > rC) {
+               sC = !1;
+ ... (18 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L225-L226` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/241.js#L109) · [Before (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/241.js#L225-L226)

```diff
-       const RX = Math.min(XX, zX(hX.d));
-       return eX + Math.max(0, RX - eX) / 2
+       this.array = CC
```

#### 13. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L229-L267` → after: `L131-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/241.js#L131-L133) · [Before (L229-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/241.js#L229-L267)

```diff
-     function JX(XX, RX, CX) {
-       var aX, nX, AX, oX;
-       let iX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-         {
-           footprintBytes: LX,
-           basis: PX,
-           namesLimit: GX
-         } = SX(XX);
-       CX && (LX = ZX(LX), PX += "+killed", GX = !0), null !== RX && zX(RX) < LX && (LX = zX(RX), PX += "+learned", GX = !0), PX += (0, dX.B)(null !== (aX = XX.x32) && void 0 !== aX ? aX : null) + (0, cX.i)(null !== (nX = XX.lowRam) && void 0 !== nX ? nX : null), "fix" === XX.x32  … [truncated]
-       const NX = function(XX) {
-           const RX = Math.floor((XX - eX) / bX);
-           return Math.min(hX.d, Math.max(hX.k, RX))
-         }(LX),
-         QX = GX && NX < hX.d ? Math.min(NX, hX.h) : NX,
-         uX = (0, hX.v)(QX);
-       return {
- ... (23 more removed lines; see GitHub link above)
+     function oC(CC, DC, lC, oC, aC) {
+       var PC;
+       for (PC = 0; PC < aC; PC++) lC[oC + PC] = CC[DC + PC]
```

#### 14. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L270-L271` → after: `L136-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/241.js#L136-L138) · [Before (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/241.js#L270-L271)

```diff
-     function UX() {
-       return JX(MX(), (0, oX.e)(), (0, iX.U)("wasm").length > 0, mX())
+     function aC(CC, DC, lC, oC) {
+       var aC;
+       for (aC = 0; aC < oC; aC++) CC[DC + aC] = CC[DC - lC + aC]
```

#### 15. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L274-L275` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/241.js#L141-L142) · [Before (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/241.js#L274-L275)

```diff
-     function FX() {
-       return VX ??= (0, PX.k)(JX(MX(), null, !1, mX()).chunkCap), VX
+     function PC(CC) {
+       this.array = CC, this.pos = 0
```

#### 16. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L277-L298` → after: `L144-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L144-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/241.js#L144-L148) · [Before (L277-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/241.js#L277-L298)

```diff
-     const xX = "wasmMemoryRecord",
-       yX = {
-         halvedAt: null,
-         reloadSpent: !1
-       };
- 
-     function kX() {
-       let XX = null;
-       try {
-         var RX;
-         XX = JSON.parse(null !== (RX = (0, LX.k)((0, LX.q)(), xX)) && void 0 !== RX ? RX : "null")
-       } catch {
-         return yX
-       }
-       if ("object" !== typeof XX || null === XX) return yX;
-       const {
- ... (6 more removed lines; see GitHub link above)
+     PC.prototype.readUncompressedLength = function() {
+       for (var CC, DC, lC = 0, oC = 0; oC < 32 && this.pos < this.array.length;) {
+         if (CC = this.array[this.pos], this.pos += 1, (DC = 127 & CC) << oC >>> oC !== DC) return -1;
+         if (lC |= DC << oC, CC < 128) return lC;
+         oC += 7
```

#### 17. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L300-L308` → after: `L150-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L150-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/241.js#L150-L180) · [Before (L300-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/241.js#L300-L308)

```diff
-     }
- 
-     function mX() {
-       return null !== kX().halvedAt
-     }
- 
-     function vX(XX) {
-       const RX = (0, LX.q)(),
-         CX = JSON.stringify(XX);
+       return -1
+     }, PC.prototype.uncompressToBuffer = function(CC) {
+       for (var DC, PC, AC, KC, LC = this.array, vC = LC.length, bC = this.pos, cC = 0; bC < LC.length;)
+         if (DC = LC[bC], bC += 1, 0 === (3 & DC)) {
+           if ((PC = 1 + (DC >>> 2)) > 60) {
+             if (bC + 3 >= vC) return !1;
+             AC = PC - 60, PC = 1 + ((PC = LC[bC] + (LC[bC + 1] << 8) + (LC[bC + 2] << 16) + (LC[bC + 3] << 24)) & lC[AC]), bC += AC
+           }
+           if (bC + PC > vC) return !1;
+           oC(LC, bC, CC, cC, PC), bC += PC, cC += PC
+         } else {
+           switch (3 & DC) {
+             case 1:
+               PC = 4 + (DC >>> 2 & 7), KC = LC[bC] + (DC >>> 5 << 8), bC += 1;
+               break;
+             case 2:
+ ... (15 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L310-L312` → after: `L182-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L182-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/241.js#L182-L198) · [Before (L310-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/241.js#L310-L312)

```diff
-         null === RX || void 0 === RX || RX.setItem(xX, CX)
-       } catch {
-         return !1
+         try {
+           var PC;
+           try {
+             PC = new aC.Blob([CC])
+           } catch (vC) {
+             (PC = new(aC.BlobBuilder || aC.WebKitBlobBuilder || aC.MozBlobBuilder || aC.MSBlobBuilder)).append(CC), PC = PC.getBlob()
+           }
+           var AC = aC.URL || aC.webkitURL,
+             KC = AC.createObjectURL(PC),
+             LC = new aC[DC](KC, lC);
+           return AC.revokeObjectURL(KC), LC
+         } catch (vC) {
+           return new aC[DC]("data:application/javascript,".concat(encodeURIComponent(CC)), lC)
+         }
+       } catch (vC) {
+         if (!oC) throw Error("Inline worker is not supported");
+ ... (1 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L343` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/241.js#L202) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/241.js#L343)

```diff
-   38001: (XX, RX, CX) => {
+   42096: (CC, DC, lC) => {
```

#### 20. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L345-L346` → after: `L204-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/241.js#L204-L205) · [Before (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/241.js#L345-L346)

```diff
-       b: () => JX,
-       g: () => jX,
+       c: () => PC,
+       e: () => aC,
```

#### 21. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L350-L352` → after: `L208-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/241.js#L208-L209) · [Before (L350-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/241.js#L350-L352)

```diff
-       l: () => WX,
-       p: () => ZX,
-       t: () => hX
+       n: () => AC,
+       q: () => QC
```

#### 22. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L354-L383` → after: `L211-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L211-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/241.js#L211-L245) · [Before (L354-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/241.js#L354-L383)

```diff
-     var fX = CX(37558),
-       aX = CX(37994);
-     const nX = 64 * fX.d,
-       AX = 40 * fX.h,
-       oX = 36 * fX.h,
-       iX = 20 * fX.h,
-       LX = 2 * fX.h,
-       cX = 5 * fX.h;
- 
-     function dX(XX) {
-       return "footprint" !== XX && "gcPressure" !== XX
-     }
- 
-     function hX(XX) {
-       return dX(XX) ? "wasm memory was refused" : "gcPressure" === XX ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
-     }
- ... (14 more removed lines; see GitHub link above)
+     var oC = lC(42098);
+     const aC = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
+       PC = [-1, 1, 2, 3, 4, 5, 6, 8],
+       AC = CC => {
+         if (!CC || CC.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
+         const DC = new oC.b(CC),
+           lC = KC(DC),
+           {
+             frequencyIndex: aC,
+             sampleRate: AC
+           } = LC(DC),
+           vC = DC.readBits(4);
+         let bC = null;
+         vC >= 1 && vC <= 7 && (bC = PC[vC]);
+         let cC = lC,
+           hC = !1,
+ ... (19 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L385-L393` → after: `L247-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L247-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/241.js#L247-L301) · [Before (L385-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/241.js#L385-L393)

```diff
-       uX = {
-         targetBytes: oX,
-         leastBytes: iX
-       };
- 
-     function jX(XX) {
-       return {
-         targetBytes: XX,
-         leastBytes: 0
+       KC = CC => {
+         const DC = CC.readBits(5);
+         return 31 === DC ? 32 + CC.readBits(6) : DC
+       },
+       LC = CC => {
+         const DC = CC.readBits(4);
+         return 15 === DC ? {
+           frequencyIndex: DC,
+           sampleRate: CC.readBits(24)
+         } : {
+           frequencyIndex: DC,
+           sampleRate: DC < aC.length ? aC[DC] : null
+         }
+       },
+       vC = CC => {
+         const DC = 5 === CC.objectType || 29 === CC.objectType,
+ ... (39 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L395-L410` → after: `L303-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L303-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/241.js#L303-L307) · [Before (L395-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/241.js#L395-L410)

```diff
-     }
- 
-     function SX(XX) {
-       return XX >= aX.d ? TX : uX
-     }
-     const zX = 2 * nX;
- 
-     function WX(XX, RX, CX) {
-       return XX + RX + zX > CX
-     }
-     const ZX = {
-       now: () => performance.now(),
-       requestIdle: "function" === typeof requestIdleCallback ? XX => {
-         requestIdleCallback(XX)
-       } : null
-     };
+   },
+   42098: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => oC
+     });
```

#### 25. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L412-L417` → after: `L309-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L309-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/241.js#L309-L310) · [Before (L412-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/241.js#L412-L417)

```diff
-       constructor(XX, RX, CX) {
-         let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ZX;
-         this.memory = XX, this.readPeakStoredChunks = RX, this.onError = CX, this.clock = fX, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt … [truncated]
-           reserves: 0,
-           allocations: 0
-         }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
+       constructor(CC) {
+         this.bytes = CC, this.pos = 0
```

#### 26. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L419-L424` → after: `L312-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L312-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/241.js#L312-L313) · [Before (L419-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/241.js#L419-L424)

```diff
-       setShed(XX, RX, CX) {
-         this.shedding = {
-           shed: XX,
-           Wd: RX,
-           readDistanceInUse: CX
-         }
+       seekToByte(CC) {
+         this.pos = 8 * CC
```

#### 27. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L426-L427` → after: `L315-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L315-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/241.js#L315-L320) · [Before (L426-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/241.js#L426-L427)

```diff
-       shedDistanceInUse() {
-         return this.distanceInUse
+       readBit() {
+         const CC = Math.floor(this.pos / 8),
+           DC = this.bytes[CC] ?? 0,
+           lC = 7 - (7 & this.pos),
+           oC = (DC & 1 << lC) >> lC;
+         return this.pos++, oC
```

#### 28. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L429-L430` → after: `L322-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L322-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/241.js#L322-L326) · [Before (L429-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/241.js#L429-L430)

```diff
-       setFootprint(XX) {
-         this.footprint = XX
+       readBits(CC) {
+         if (1 === CC) return this.readBit();
+         let DC = 0;
+         for (let lC = 0; lC < CC; lC++) DC <<= 1, DC |= this.readBit();
+         return DC
```

#### 29. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L432-L436` → after: `L328-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L328-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/241.js#L328-L334) · [Before (L432-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/241.js#L432-L436)

```diff
-       setGcPressure(XX) {
-         this.gcPressure = {
-           highEpisode: XX,
-           shedEpisode: null,
-           nextAt: null
+       writeBits(CC, DC) {
+         const lC = this.pos + CC;
+         for (let oC = this.pos; oC < lC; oC++) {
+           const CC = Math.floor(oC / 8);
+           let aC = this.bytes[CC];
+           const PC = 7 - (7 & oC);
+           aC &= ~(1 << PC), aC |= (DC & 1 << lC - oC - 1) >> lC - oC - 1 << PC, this.bytes[CC] = aC
```

#### 30. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L439-L487` → after: `L338-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L338-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/241.js#L338-L342) · [Before (L439-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/241.js#L439-L487)

```diff
-       setCeiling(XX) {
-         this.ceilingBytes = XX, this.call((() => {
-           this.memory.setCeiling(XX)
-         }), void 0)
-       }
-       ceilingMayRefuse(XX, RX) {
-         var CX;
-         return WX(this.memory.memoryBytes(), XX, null !== (CX = this.ceilingBytes) && void 0 !== CX ? CX : RX)
-       }
-       reserveAtJoin(XX) {
-         let {
-           targetBytes: RX,
-           leastBytes: CX
-         } = XX;
-         const fX = this.memory.memoryBytes(),
-           aX = fX + CX,
- ... (33 more removed lines; see GitHub link above)
+       copyBits(CC, DC) {
+         let lC = 0;
+         for (; lC < CC - 7; lC += 8) this.writeBits(8, DC.readBits(8));
+         const oC = CC - lC;
+         oC > 0 && this.writeBits(oC, DC.readBits(oC))
```

#### 31. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L489-L490` → after: `L344-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L344-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/241.js#L344-L348) · [Before (L489-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/241.js#L489-L490)

```diff
-       noteMeshWorker(XX, RX) {
-         this.noteWorker(`Mesh${XX}`, RX)
+       readAlignedByte() {
+         if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
+         const CC = this.pos / 8,
+           DC = this.bytes[CC] ?? 0;
+         return this.pos += 8, DC
```

#### 32. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L492-L493` → after: `L350-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L350-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/241.js#L350-L351) · [Before (L492-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/241.js#L492-L493)

```diff
-       meshWorkerGone(XX) {
-         this.workerGone(`Mesh${XX}`)
+       skipBits(CC) {
+         this.pos += CC
```

#### 33. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L495-L496` → after: `L353-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L353-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/241.js#L353-L354) · [Before (L495-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/241.js#L495-L496)

```diff
-       noteWorldgen(XX) {
-         this.noteWorker("Worldgen", XX)
+       getBitsLeft() {
+         return 8 * this.bytes.length - this.pos
```

#### 34. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L498-L499` → after: `L356-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L356-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/241.js#L356-L358) · [Before (L498-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/241.js#L498-L499)

```diff
-       worldgenGone() {
-         this.workerGone("Worldgen")
+       clone() {
+         const CC = new oC(this.bytes);
+         return CC.pos = this.pos, CC
```

#### 35. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L501-L505` → after: `L360-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L360-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/241.js#L360-L421) · [Before (L501-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/241.js#L501-L505)

```diff
-       noteWorker(XX, RX) {
-         const CX = this.workers.get(XX);
-         null !== CX && void 0 !== CX && CX.gone && (this.replacedRefusals.reserves += CX.stats.reservesRefused, this.replacedRefusals.allocations += CX.stats.allocationsRefused), this.workers.set(XX, {
-           stats: RX,
-           gone: !1
+     }
+   },
+   42115: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => pC,
+       g: () => LC,
+       i: () => CD,
+       m: () => zC,
+       q: () => vC,
+       s: () => HC,
+       u: () => QD,
+       x: () => iC,
+       y: () => XC,
+       C: () => YC,
+       E: () => xC,
+       F: () => qC,
+ ... (46 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L507-L549` → after: `L423-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L423-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/241.js#L423-L432) · [Before (L507-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/241.js#L507-L549)

```diff
-       }
-       workerGone(XX) {
-         const RX = this.workers.get(XX);
-         RX && (RX.gone = !0)
-       }
-       details() {
-         var XX, RX;
-         const CX = this.memory.memoryBytes(),
-           aX = {
-             wasmMemoryNow: `${(0,fX.m)(CX)} MiB`,
-             wasmMemoryMiB: String(Math.floor(CX / fX.h))
-           };
-         null !== this.joinReserveTaken && (aX.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (aX.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
-         const nX = this.main;
-         if (nX) {
-           aX.wasmMemoryMain = pX(nX);
- ... (27 more removed lines; see GitHub link above)
+       },
+       kC = function*(CC, DC) {
+         let lC = 0;
+         const oC = new DataView(CC.buffer, CC.byteOffset, CC.byteLength);
+         for (; lC + DC <= CC.length;) {
+           let CC;
+           1 === DC ? CC = oC.getUint8(lC) : 2 === DC ? CC = oC.getUint16(lC, !1) : 3 === DC ? CC = (0, aC.wb)(oC, lC, !1) : ((0, aC.O)(4 === DC), CC = oC.getUint32(lC, !1)), lC += DC, yield {
+             offset: lC,
+             length: CC
+           }, lC += CC
```

#### 37. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L551-L552` → after: `L434-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L434-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/241.js#L434-L445) · [Before (L551-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/241.js#L551-L552)

```diff
-       }
-       workersMemoryBytes() {
+       },
+       QC = CC => 31 & CC,
+       rC = CC => {
+         const DC = [],
+           lC = CC.length;
+         for (let oC = 0; oC < lC; oC++) oC + 2 < lC && 0 === CC[oC] && 0 === CC[oC + 1] && 3 === CC[oC + 2] ? (DC.push(0, 0), oC += 2) : DC.push(CC[oC]);
+         return new Uint8Array(DC)
+       },
+       yC = new Uint8Array([0, 0, 0, 1]),
+       iC = CC => {
+         const DC = CC.reduce(((CC, DC) => CC + yC.byteLength + DC.byteLength), 0),
+           lC = new Uint8Array(DC);
```

#### 38. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L554-L556` → after: `L447-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L447-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/241.js#L447-L467) · [Before (L554-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/241.js#L554-L556)

```diff
-         for (const {
-             stats: RX,
-             gone: CX
+         for (const aC of CC) lC.set(yC, oC), oC += yC.byteLength, lC.set(aC, oC), oC += aC.byteLength;
+         return lC
+       },
+       XC = (CC, DC) => {
+         const lC = CC.reduce(((CC, lC) => CC + DC + lC.byteLength), 0),
+           oC = new Uint8Array(lC);
+         let PC = 0;
+         for (const AC of CC) {
+           const CC = new DataView(oC.buffer, oC.byteOffset, oC.byteLength);
+           switch (DC) {
+             case 1:
+               CC.setUint8(PC, AC.byteLength);
+               break;
+             case 2:
+               CC.setUint16(PC, AC.byteLength, !1);
+               break;
+ ... (5 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L558` → after: `L469-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L469-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/241.js#L469-L470) · [Before (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/241.js#L558)

```diff
-           of this.workers.values()) XX += CX ? 0 : RX.memoryBytes;
+           PC += DC, oC.set(AC, PC), PC += AC.byteLength
+         }
```

#### 40. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L560-L604` → after: `L472-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L472-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/241.js#L472-L473) · [Before (L560-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/241.js#L560-L604)

```diff
-       }
-       checkFootprint() {
-         null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
-       }
-       checkGcPressure(XX) {
-         const RX = this.gcPressure;
-         if (null === RX) return;
-         if (null !== RX.nextAt || "undefined" !== typeof document && document.hidden || (RX.nextAt = XX + 6e4), null === RX.nextAt || XX < RX.nextAt) return;
-         if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
-         const CX = RX.highEpisode();
-         null !== CX && CX !== RX.shedEpisode && (RX.shedEpisode = CX, RX.nextAt = XX + 3e4, this.shedFor("gcPressure"))
-       }
-       step() {
-         this.pendingSince = null, this.call((() => this.memory.reserveAhead(LX)), !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
-       }
-       ballastOn() {
- ... (29 more removed lines; see GitHub link above)
+       },
+       RC = CC => {
```

#### 41. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L606` → after: `L475-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L475-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/241.js#L475-L501) · [Before (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/241.js#L606)

```diff
-           return XX()
+           const DC = [],
+             lC = [],
+             oC = [];
+           for (const aC of hC(CC)) {
+             const PC = CC.subarray(aC.offset, aC.offset + aC.length),
+               AC = QC(PC[0]);
+             AC === LC.SPS ? DC.push(PC) : AC === LC.PPS ? lC.push(PC) : AC === LC.SPS_EXT && oC.push(PC)
+           }
+           if (0 === DC.length) return null;
+           if (0 === lC.length) return null;
+           const PC = DC[0],
+             AC = wC(PC);
+           (0, aC.O)(null !== AC);
+           const KC = 100 === AC.profileIdc || 110 === AC.profileIdc || 122 === AC.profileIdc || 144 === AC.profileIdc;
+           return {
+             configurationVersion: 1,
+ ... (11 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L608` → after: `L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/241.js#L503) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/241.js#L608)

```diff
-           return this.stop(), this.onError(CX), RX
+           return PC.b._error("Error building AVC Decoder Configuration Record:", DC), null
```

#### 43. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L610-L615` → after: `L505-L8303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L505-L8303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/241.js#L505-L8303) · [Before (L610-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/241.js#L610-L615)

```diff
-       }
-     }
- 
-     function pX(XX) {
-       const RX = (XX, RX) => `${XX}/${(0,fX.m)(RX)}`;
-       return `memory ${(0,fX.m)(XX.memoryBytes)} live ${(0,fX.m)(XX.liveBytes)} peak ${(0,fX.m)(XX.peakLiveBytes)} unused ${(0,fX.m)(XX.unusedBytes)} ceiling ${(0,fX.m)(XX.ceilingBytes)} MiB; grows upFront ${RX(XX.grows.upFront,XX.grownBytes.upFront)} ahead ${RX(XX.grows.ahead,XX … [truncated]
+       },
+       EC = CC => {
+         const DC = [];
+         DC.push(CC.configurationVersion), DC.push(CC.avcProfileIndication), DC.push(CC.profileCompatibility), DC.push(CC.avcLevelIndication), DC.push(252 | 3 & CC.lengthSizeMinusOne), DC.push(224 | 31 & CC.sequenceParameterSets.length);
+         for (const lC of CC.sequenceParameterSets) {
+           const CC = lC.byteLength;
+           DC.push(CC >> 8), DC.push(255 & CC);
+           for (let oC = 0; oC < CC; oC++) DC.push(lC[oC])
+         }
+         DC.push(CC.pictureParameterSets.length);
+         for (const lC of CC.pictureParameterSets) {
+           const CC = lC.byteLength;
+           DC.push(CC >> 8), DC.push(255 & CC);
+           for (let oC = 0; oC < CC; oC++) DC.push(lC[oC])
+         }
+         if ((100 === CC.avcProfileIndication || 110 === CC.avcProfileIndication || 122 === CC.avcProfileIndication || 144 === CC.avcProfileIndication) && null !== CC.chromaFormat) {
+ ... (7783 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/242.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/242.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee)

#### 1. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/242.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/242.js#L4)

```diff
-   37612: (XX, RX, CX) => {
+   43534: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/242.js#L6) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/242.js#L6-L10)

```diff
-       ITEM_FILES_WITHOUT_SPRITE: () => oX,
-       ITEM_SPRITES: () => nX,
-       ITEM_SPRITES_WITHOUT_FILE: () => AX,
-       ITEM_SPRITE_RUNS: () => aX,
-       MAX_SPRITE_ITEM_ID: () => fX
+       default: () => PC
```

#### 3. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L12-L16` → after: `L8-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L8-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/242.js#L8-L37) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/242.js#L12-L16)

```diff
-     const fX = 10113,
-       aX = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
-       nX = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
-       AX = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
-       oX = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
+     var oC = lC(37970),
+       aC = lC.n(oC);
+ 
+     function PC() {
+       return aC()('/*! For license information please see replayMoments.worker.ef875095.worker.js.LICENSE.txt */\n(()=>{var CC={14:(CC,DC,lC)=>{var oC=lC(17),aC=lC(26);CC.exports={Protocol:oC.Service,assemble:oC.assembleProtocol},aC.copyOwnProperties(oC,CC.exports)},17:(CC,DC,lC) … [truncated]
+     }
+   },
+   37970: CC => {
+     CC.exports = function(CC, DC, lC, oC) {
+       var aC = self || window;
+       try {
+         try {
+           var PC;
+           try {
+             PC = new aC.Blob([CC])
+           } catch (vC) {
+ ... (14 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/243.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/243.js` (62 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9)

#### 1. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L4-L7) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L4-L7)

```diff
-   42987: (XX, RX, CX) => {
-     CX.d(RX, {
-       d: () => AX,
-       e: () => nX
+   54361: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       loadGlbAsset: () => SD,
+       loadGlbTree: () => jD
```

#### 2. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L9-L10` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L9-L11) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L9-L10)

```diff
-     var fX = CX(2385),
-       aX = CX(1157);
+     var oC = lC(40003),
+       aC = lC(157),
+       PC = lC(1323);
```

#### 3. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L12-L13` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L13-L14) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L12-L13)

```diff
-     function nX(XX, RX) {
-       return null !== XX.gameSource && (0, fX.j)(RX, XX.gameSource)
+     function AC(CC) {
+       return (0, aC.isDiscordClient)() ? `https://${PC.c.discordDomain}/${CC.href}` : CC.href
```

#### 4. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L16-L41` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L24-L25) · [Before (L16-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L16-L41)

```diff
-     function AX(XX, RX) {
-       if (null === XX.gameSource || "" === XX.gameSource || null === RX) return !0;
-       const CX = (0, aX.j)(RX) ? (0, aX.o)(RX) : null;
-       return null !== CX && nX(XX, CX)
-     }
-   },
-   42967: (XX, RX, CX) => {
-     CX.d(RX, {
-       b: () => oX
-     });
-     var fX = CX(671),
-       aX = CX(42974),
-       nX = CX(42842);
-     async function AX(XX) {
-       const RX = await (0, aX.h)({
-         Helmet: CX(39487),
- ... (10 more removed lines; see GitHub link above)
+     function cC() {
+       return bC()('(()=>{class CC extends Error{}function DC(DC,lC){const oC=DC._malloc(lC);if(0===oC)throw new CC(`Draco: the decoder\'s heap refused ${lC} bytes`);return oC}function lC(lC,oC,aC,PC){let AC=null,KC=null,LC=null;try{AC=new lC.Decoder,KC=new lC.DecoderBuffer,KC.Ini … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L43-L51` → after: `L27-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L27-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L27-L70) · [Before (L43-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L43-L51)

```diff
-     const oX = new class {
-       constructor() {
-         let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AX,
-           RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aX.n;
-         this.decode = XX, this.register = RX, this.decoded = new Map
-       }
-       warm() {
-         for (let XX = 0; XX < fX.e.length; XX++) this.part(XX).catch((RX => {
-           console.warn(`The grayscale armour ${fX.e[XX]} image didn't decode ahead of use`, RX)
+     var hC = lC(125),
+       kC = lC(5424),
+       QC = lC(346);
+     const rC = 2;
+     const yC = 1e3;
+     let iC = null,
+       XC = null;
+     const RC = [],
+       EC = [];
+     let xC = 0;
+     const nC = {
+       decodes: 0,
+       workersStarted: 0,
+       mostWorkers: 0
+     };
+     let wC = null;
+ ... (28 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L53-L92` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L72) · [Before (L53-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L53-L92)

```diff
-       }
-       async load(XX, RX) {
-         const {
-           width: CX,
-           height: nX,
-           pixels: AX
-         } = await this.part(XX), oX = new ImageData(function(XX, RX) {
-           const CX = new Uint8ClampedArray(XX.length);
-           for (let fX = 0; fX < XX.length; fX += 4) CX[fX] = Math.round(XX[fX] * RX[0] / 255), CX[fX + 1] = Math.round(XX[fX + 1] * RX[1] / 255), CX[fX + 2] = Math.round(XX[fX + 2] * RX[2] / 255), CX[fX + 3] = XX[fX + 3];
-           return CX
-         }(AX, function(XX) {
-           return [XX >>> 16 & 255, XX >>> 8 & 255, 255 & XX]
-         }(RX)), CX, nX);
-         let iX;
-         try {
-           iX = await createImageBitmap(oX, {
- ... (24 more removed lines; see GitHub link above)
+       }))
```

#### 7. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L130-L145` → after: `L76-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L76-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L76-L78) · [Before (L130-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L130-L145)

```diff
-       const RX = (0, fX.r)();
-       RX.catch((() => {}));
-       let aX = null;
-       return {
-         glbUrl: XX,
-         lifeformAtlasUrl: async XX => (await RX).lifeformAtlasUrl(XX),
-         armourAtlasUrl: async () => (await CX.e(235).then((() => CX(35613)))).armourAtlasUrl,
-         capeUrl: async XX => (await RX).capeUrl(XX),
-         attachmentImageUrl: async XX => (await RX).attachmentImageUrl(XX),
-         blockImageUrl: async XX => (await RX).blockImageUrl(XX),
-         groupAtlasUrl: async XX => (await RX).groupAtlasUrl(XX),
-         particleTextureUrl: async XX => (await RX).particleTextureUrl(XX),
-         particleItemUrl: async XX => (aX ??= CX.e(45).then((() => CX(55102))).catch((XX => {
-           throw aX = null, XX
-         })), (await aX).particleItemUrl(XX))
-       }
+       const DC = RC.indexOf(CC); - 1 !== DC && RC.splice(DC, 1);
+       const lC = EC.shift();
+       lC && BC(lC)
```

#### 8. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L147-L217` → after: `L80-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L80-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L80-L102) · [Before (L147-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L147-L217)

```diff
-     class eX {
-       constructor(XX, RX) {
-         var CX, AX, oX, iX;
-         let LX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.sources = XX, this.onFailure = RX, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.grey … [truncated]
-       }
-       get waiting() {
-         return this.ready.length
-       }
-       get inFlight() {
-         return this.loading.size
-       }
-       glbWritten(XX, RX) {
-         this.glbWrittenImages.set(XX, zX(RX))
-       }
-       glbTaken(XX, RX) {
- ... (55 more removed lines; see GitHub link above)
+ 
+     function SC(CC, DC) {
+       CC.busy = !0, CC.releaseTimer && (clearTimeout(CC.releaseTimer), CC.releaseTimer = null);
+       CC.worker.then((lC => {
+         const oC = xC++;
+         lC.onmessage = aC => {
+           let {
+             data: PC
+           } = aC;
+           if (("decoded" === PC.id || "decodeError" === PC.id) && PC.seq === oC) {
+             if (lC.onmessage = null, lC.onerror = null, "decoded" === PC.id) return nC.decodes++, DC.resolve({
+               indices: PC.indices,
+               attributes: PC.attributes,
+               totalVertices: PC.totalVertices
+             }), void(() => {
+               const DC = EC.shift();
+ ... (7 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L219-L227` → after: `L104-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L104-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L104-L106) · [Before (L219-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L219-L227)

```diff
-       }
-       dispose() {
-         this.vG = !0, this.loading.clear(), this.ready.length = 0;
-         for (const XX of this.answered.keys()) this.release(XX);
-         this.answered.clear()
-       }
-       want(XX) {
-         const RX = bX(XX);
-         if (this.loading.has(RX)) return;
+         }, lC.onerror = oC => {
+           lC.onmessage = null, lC.onerror = null, lC.terminate(), DC.reject(new Error(`Draco: the decode worker failed: ${oC.message}`)), jC(CC)
+         };
```

#### 10. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L229` → after: `L108-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L108-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L108-L112) · [Before (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L229)

```diff
-           key: XX
+           id: "decode",
+           seq: oC,
+           data: DC.data,
+           attributeIds: DC.attributeIds,
+           expected: DC.expected
```

#### 11. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L231-L299` → after: `L114-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L114-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L114-L117) · [Before (L231-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L231-L299)

```diff
-         this.loading.set(RX, CX), this.loadKey(XX).then((fX => {
-           this.vG || this.loading.get(RX) !== CX ? this.release(fX.id) : (this.loading.delete(RX), this.answered.set(fX.id, XX), this.ready.push({
-             record: TX(XX, hX, fX),
-             key: XX,
-             id: fX.id
-           }))
-         }), (fX => {
-           if (this.vG || this.loading.get(RX) !== CX) return;
-           this.loading.delete(RX), this.onFailure({
-             key: XX,
-             error: fX
-           });
-           const aX = fX instanceof nX.b && "decode" === fX.stage ? PX : GX;
-           this.ready.push({
-             record: TX(XX, aX, null),
-             key: XX,
- ... (53 more removed lines; see GitHub link above)
+         lC.postMessage(aC, [DC.data.buffer])
+       }), (lC => {
+         DC.reject(lC instanceof Error ? lC : new Error(String(lC))), jC(CC)
+       }))
```

#### 12. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L303-L315` → after: `L121-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L121-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L121-L136) · [Before (L303-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L303-L315)

```diff
-       let {
-         kind: RX,
-         index: CX,
-         word: fX
-       } = XX;
-       return `${RX}:${CX}:${fX}`
-     }
- 
-     function QX(XX, RX) {
-       if (null === XX) throw new nX.b("fetch", `no URL for image ${bX(RX)}`, {
-         cause: null
-       });
-       return XX
+       const DC = RC.find((CC => !CC.busy));
+       if (DC) SC(DC, CC);
+       else {
+         if (wC ??= (0, kC.g)() ? 1 : function(CC, DC) {
+             const lC = CC ? Math.max(1, Math.min(Math.floor(.5 * CC), 4)) : 1;
+             return DC ? Math.min(lC, rC) : lC
+           }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, hC.isMobile)()), RC.length < wC) {
+           const DC = {
+             worker: uC(),
+             busy: !0,
+             releaseTimer: null
+           };
+           return RC.push(DC), nC.mostWorkers = Math.max(nC.mostWorkers, RC.length), void SC(DC, CC)
+         }
+         EC.push(CC)
+       }
```

#### 13. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L319-L322` → after: `L140-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L140-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L140-L148) · [Before (L319-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L319-L322)

```diff
-       var fX, aX, nX;
-       const AX = new Uint8Array(16),
-         oX = new DataView(AX.buffer);
-       return oX.setUint8(0, XX.kind), oX.setUint8(1, XX.index), oX.setUint8(2, RX), oX.setUint32(4, XX.word, !0), oX.setUint32(8, null !== (fX = null === CX || void 0 === CX ? void 0 : CX.id) && void 0 !== fX ? fX : 0, !0), oX.setUint16(12, Math.min(null !== (aX = null === CX ||  … [truncated]
+       return new Promise(((oC, aC) => {
+         BC({
+           data: new Int8Array(CC.buffer, CC.byteOffset, CC.byteLength).slice(),
+           attributeIds: DC,
+           expected: lC,
+           resolve: oC,
+           reject: aC
+         })
+       }))
```

#### 14. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L324-L326` → after: `L150-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L150-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L150-L160) · [Before (L324-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L324-L326)

```diff
-     const uX = 1179937895,
-       jX = 1313821514,
-       SX = 5130562;
+     var ZC = lC(39441),
+       UC = lC(39458),
+       TC = lC(36004),
+       dC = lC(35997);
+     const MC = {
+       index: -1,
+       magFilter: void 0,
+       minFilter: void 0,
+       wrapS: void 0,
+       wrapT: void 0
+     };
```

#### 15. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L329-L332` → after: `L163-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L163-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L163-L169) · [Before (L329-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L329-L332)

```diff
-       var RX;
-       const CX = new DataView(XX.buffer, XX.byteOffset, XX.byteLength);
-       if (XX.byteLength < 20 || CX.getUint32(0, !0) !== uX || CX.getUint32(16, !0) !== jX) return [];
-       let fX, aX = 20 + CX.getUint32(12, !0);
+       const DC = (0, dC.i)(CC.byteLength);
+       if (DC) throw new TC.n(DC);
+       const {
+         json: lC,
+         bin: oC
+       } = (0, TC.w)(CC), aC = (0, dC.f)(lC, oC);
+       if (aC) throw new TC.n(aC);
```

#### 16. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L334-L404` → after: `L171-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L171-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L171-L338) · [Before (L334-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L334-L404)

```diff
-         fX = JSON.parse((new TextDecoder).decode(XX.subarray(20, aX)))
-       } catch {
-         return []
-       }
-       for (; aX + 8 <= XX.byteLength && CX.getUint32(aX + 4, !0) !== SX;) aX += 8 + CX.getUint32(aX, !0);
-       const nX = null !== (RX = fX.images) && void 0 !== RX ? RX : [];
-       if (0 === nX.length || aX + 8 > XX.byteLength) return nX.map((() => null));
-       const AX = XX.subarray(aX + 8, Math.min(XX.byteLength, aX + 8 + CX.getUint32(aX, !0)));
-       return nX.map((XX => {
-         var RX, CX, aX;
-         const nX = void 0 === XX.bufferView || null === (RX = fX.bufferViews) || void 0 === RX ? void 0 : RX[XX.bufferView];
-         if (!nX || 0 !== (null !== (CX = nX.buffer) && void 0 !== CX ? CX : 0) || void 0 === nX.byteLength) return null;
-         const oX = null !== (aX = nX.byteOffset) && void 0 !== aX ? aX : 0,
-           iX = oX + nX.byteLength;
-         return iX <= AX.byteLength ? AX.slice(oX, iX) : null
-       }))
- ... (55 more removed lines; see GitHub link above)
+         return function(CC, DC) {
+           var lC, oC, aC, PC, AC, KC, LC, vC, bC, cC, hC, kC, QC, rC, yC;
+           const iC = new Map,
+             XC = lC => {
+               let oC = iC.get(lC);
+               if (!oC) {
+                 var aC;
+                 const PC = CC.bufferViews[lC],
+                   AC = null !== (aC = PC.byteOffset) && void 0 !== aC ? aC : 0;
+                 oC = {
+                   index: lC,
+                   bytes: DC.subarray(AC, AC + PC.byteLength),
+                   byteStride: PC.byteStride
+                 }, iC.set(lC, oC)
+               }
+               return oC
+ ... (152 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L406-L410` → after: `L340-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L340-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L340-L349) · [Before (L406-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L406-L410)

```diff
-       startFollower() {
-         const XX = this.follower;
-         this.isWanted && null !== XX && (this.follower = null, XX((() => {
-           this.follower = XX
-         })))
+     }
+     async function eC(CC, DC) {
+       var lC, oC;
+       const aC = CC.draco;
+       if (!aC) throw new TC.j("not a Draco primitive");
+       let PC;
+       try {
+         PC = await DC(aC.bufferView.bytes, aC.attributeIds, aC.expected)
+       } catch (vC) {
+         throw new TC.j(`Draco decoding failed: ${vC instanceof Error?vC.message:String(vC)}`)
```

#### 18. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L412-L415` → after: `L351-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L351-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L351-L359) · [Before (L412-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L412-L415)

```diff
-       change(XX) {
-         const RX = this.current;
-         if (XX(), this.current !== RX)
-           for (const CX of this.listeners) CX()
+       const {
+         vertices: AC,
+         indices: KC,
+         components: LC
+       } = aC.expected;
+       if (PC.totalVertices !== AC || (null !== (lC = null === (oC = PC.indices) || void 0 === oC ? void 0 : oC.length) && void 0 !== lC ? lC : 0) !== KC || PC.attributes.some((CC => CC.size !== LC[CC.kind] || CC.data.length !== AC * CC.size))) throw new TC.j("Draco decoding gave  … [truncated]
+       for (const bC of PC.attributes) {
+         const CC = aC.normalized[bC.kind];
+         void 0 !== CC && (bC.normalized = CC)
```

#### 19. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L417-L440` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L361) · [Before (L417-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L417-L440)

```diff
-     };
- 
-     function AX(XX, RX) {
-       return {
-         ...XX,
-         armourAtlasUrl: () => {
-           var CX, fX;
-           return null !== (CX = null === (fX = RX()) || void 0 === fX ? void 0 : fX.armourAtlasUrl()) && void 0 !== CX ? CX : XX.armourAtlasUrl()
-         },
-         lifeformAtlasUrl: CX => iX(RX(), (XX => XX.LIFEFORM_ATLAS_PATHS[CX]), (() => XX.lifeformAtlasUrl(CX))),
-         groupAtlasUrl: CX => iX(RX(), (XX => XX.GROUP_ATLAS_PATHS[CX]), (() => XX.groupAtlasUrl(CX))),
-         particleItemUrl: fX => LX(RX(), (async () => {
-           const XX = await CX.e(45).then((() => CX(55102))).catch((() => null));
-           return (null === XX || void 0 === XX ? void 0 : XX.particleItemSprite(fX)) || null
-         }), (() => XX.particleItemUrl(fX))),
-         blockImageUrl: CX => LX(RX(), (async () => {
- ... (8 more removed lines; see GitHub link above)
+       return PC
```

#### 20. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L443-L458` → after: `L365-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L365-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L365-L368) · [Before (L443-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L443-L458)

```diff
-     function iX(XX, RX, CX) {
-       return LX(XX, (async () => {
-         var XX;
-         const CX = await oX(),
-           fX = null === CX ? null : RX(CX),
-           aX = null !== (XX = null === fX || void 0 === fX ? void 0 : fX.slice(fX.lastIndexOf("/") + 1)) && void 0 !== XX ? XX : null;
-         return "Player_Atlas" === aX ? null : aX
-       }), CX)
-     }
-     async function LX(XX, RX, CX) {
-       if (null !== XX) {
-         const CX = await RX(),
-           fX = null === CX ? null : XX.textureUrl(CX);
-         if (null !== fX) return fX
-       }
-       return CX()
+     function tC(CC, DC) {
+       var lC;
+       const oC = null !== (lC = qC.get(CC)) && void 0 !== lC ? lC : DC(CC);
+       return qC.set(CC, oC), oC
```

#### 21. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L463-L492` → after: `L372-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L372-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L372-L376) · [Before (L463-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L463-L492)

```diff
-       const RX = [fX.e.ArmourAtlas, fX.e.LifeformAtlas, fX.e.GroupAtlas, fX.e.BlockImage, fX.e.Particle];
-       XX.reload(RX, (XX => {
-         switch (XX.kind) {
-           case fX.e.Particle:
-             return XX.index === fX.f.Item;
-           case fX.e.LifeformAtlas:
-             return XX.word !== cX;
-           default:
-             return !0
-         }
-       }))
-     }
-   },
-   42893: (XX, RX, CX) => {
-     CX.d(RX, {
-       e: () => fX,
- ... (14 more removed lines; see GitHub link above)
+       const DC = CC.bufferView,
+         lC = 5125 === CC.componentType ? Uint32Array : Uint16Array,
+         oC = DC.bytes.buffer,
+         aC = DC.bytes.byteOffset + (CC.byteOffset || 0);
+       return aC % lC.BYTES_PER_ELEMENT !== 0 ? new lC(oC.slice(aC, aC + CC.count * lC.BYTES_PER_ELEMENT), 0) : new lC(oC, aC, CC.count)
```

#### 22. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L495-L498` → after: `L379-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L379-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L379-L388) · [Before (L495-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L495-L498)

```diff
-     function AX(XX) {
-       iX((() => {
-         window.location.replace(XX(window.location.href))
-       }))
+     function JC(CC, DC) {
+       if (CC.min && CC.max) return [new Float64Array(CC.min), new Float64Array(CC.max)];
+       const lC = DC.find((CC => {
+           let {
+             kind: DC
+           } = CC;
+           return "position" === DC
+         })),
+         oC = lC ? (0, UC.m)(lC, CC.count) : new Float32Array(0);
+       return (0, UC.y)(oC.length / 3, ((CC, DC) => oC[3 * CC + DC]))
```

#### 23. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L502-L509` → after: `L392-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L392-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L392-L427) · [Before (L502-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L502-L509)

```diff
-       Promise.resolve().then((() => CX(115))).then((RX => {
-         let {
-           currentUrl: CX
-         } = RX;
-         AX((() => CX.mergeSearchParamsInto(XX)))
-       }), (() => {
-         AX((() => XX))
-       }))
+       const DC = CC.attributes.map((CC => {
+           var DC, lC;
+           let {
+             kind: oC,
+             accessor: aC
+           } = CC;
+           const {
+             bufferView: PC,
+             numComponents: AC
+           } = aC;
+           if (!PC) {
+             return {
+               kind: oC,
+               data: tC(aC, (() => new Float32Array(AC * aC.count))),
+               offset: 0,
+               stride: 4 * AC,
+ ... (20 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L512-L513` → after: `L431-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L431-L432) · [Before (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L512-L513)

```diff
-     function iX(XX) {
-       null !== window.onbeforeunload ? Promise.resolve().then((() => CX(1926))).then((RX => {
+     function HC(CC, DC) {
+       const lC = DC.attributes.map((CC => {
```

#### 25. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L515` → after: `L434-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L434-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L434-L439) · [Before (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L515)

```diff
-           prepareForUnloadWithoutConfirmation: CX
+           kind: DC,
+           data: lC,
+           size: oC,
+           byteOffset: aC,
+           byteStride: PC,
+           normalized: AC
```

#### 26. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L517-L520` → after: `L441-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L441-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L441-L448) · [Before (L517-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L517-L520)

```diff
-         try {
-           CX()
-         } catch (fX) {
-           console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", fX), window.onbeforeunload = null
+         return {
+           kind: DC,
+           data: lC,
+           offset: aC,
+           stride: PC,
+           components: oC,
+           glType: 5120 + VC.indexOf(lC.constructor),
+           isNormalized: AC
```

#### 27. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L522-L525` → after: `L450-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L450-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L450-L451) · [Before (L522-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L522-L525)

```diff
-         XX()
-       }), (() => {
-         window.onbeforeunload = null, XX()
-       })) : XX()
+       }));
+       return new UC.i(lC, DC.indices, DC.totalVertices, ...JC(CC.position, lC))
```

#### 28. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L547-L552` → after: `L454-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L454-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L454-L456) · [Before (L547-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L547-L552)

```diff
-     function cX() {
-       0 === nX && (AX = !1, oX = !1), nX++;
-       let XX = !1;
-       return () => {
-         XX || (XX = !0, nX--)
-       }
+     function WC(CC) {
+       const DC = CC.lastIndexOf("/");
+       return DC < 0 ? CC : CC.substring(DC + 1)
```

#### 29. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L556` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L460-L461) · [Before (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L556)

```diff
-       XX && (oX = !0)
+       const DC = CC.lastIndexOf("/");
+       return DC < 0 ? "" : CC.substring(0, DC + 1)
```

#### 30. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L559-L560` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L464-L465) · [Before (L559-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L559-L560)

```diff
-     function hX() {
-       return oX
+     function fC(CC) {
+       return CC.name || `node${CC.index}`
```

#### 31. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L564` → after: `L488-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L488-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L488-L490) · [Before (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L564)

```diff
-       AX = XX
+       var DC, lC, oC, aC;
+       const PC = null !== (DC = CC.minFilter) && void 0 !== DC ? DC : 9987;
+       return 9729 === (null !== (lC = CC.magFilter) && void 0 !== lC ? lC : 9729) ? null !== (oC = gC[PC]) && void 0 !== oC ? oC : 3 : null !== (aC = zC[PC]) && void 0 !== aC ? aC : 4
```

#### 32. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L567-L568` → after: `L497-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L497-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L497-L499) · [Before (L567-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L567-L568)

```diff
-     function GX() {
-       return nX > 0
+     function pC(CC) {
+       var DC;
+       return null !== (DC = NC[null !== CC && void 0 !== CC ? CC : 10497]) && void 0 !== DC ? DC : 1
```

#### 33. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L572` → after: `L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L503) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L572)

```diff
-       return !(nX > 0 && (AX || XX - iX < 1e3 / fX - aX)) && (iX = XX, !0)
+       return 9728 === CC.minFilter || 9729 === CC.minFilter
```

#### 34. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L576-L577` → after: `L507-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L507-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L507-L512) · [Before (L576-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L576-L577)

```diff
-       return LX.push(XX), () => {
-         LX = LX.filter((RX => RX !== XX))
+       var DC, lC, oC;
+       const aC = Float64Array.from(null !== (DC = CC.scale) && void 0 !== DC ? DC : [1, 1, 1]);
+       return CC.hasCamera && (aC[0] = -1), {
+         translation: Float64Array.from(null !== (lC = CC.translation) && void 0 !== lC ? lC : [0, 0, 0]),
+         rotation: Float64Array.from(null !== (oC = CC.rotation) && void 0 !== oC ? oC : [0, 0, 0, 1]),
+         scale: aC
```

#### 35. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L581-L589` → after: `L516-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L516-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L516-L523) · [Before (L581-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L581-L589)

```diff
-     function bX() {
-       if (0 === LX.length) return;
-       const XX = LX;
-       LX = [];
-       for (const CX of XX) try {
-         CX()
-       } catch (RX) {
-         console.warn("[bloxd-previews] an after-draw callback threw", RX)
-       }
+     function lD(CC, DC) {
+       let {
+         translation: lC,
+         rotation: oC,
+         scale: aC
+       } = CC;
+       const PC = new Float32Array(16);
+       return (0, ZC.e)(aC, 0, oC, 0, lC, 0, PC), DC && (0, ZC.q)(PC, DC, 0, PC), PC
```

#### 36. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L591-L618` → after: `L525-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L525-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L525-L649) · [Before (L591-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L591-L618)

```diff
-   },
-   42906: (XX, RX, CX) => {
-     CX.d(RX, {
-       c: () => SX,
-       d: () => hX,
-       h: () => TX,
-       j: () => jX,
-       n: () => uX,
-       q: () => zX
-     });
-     var fX = CX(195),
-       aX = CX(23),
-       nX = CX(27),
-       AX = CX(4025),
-       oX = CX(1400),
-       iX = CX(35421),
- ... (12 more removed lines; see GitHub link above)
+     class oD {
+       constructor(CC, DC, lC, oC) {
+         this.model = CC, this.decode = DC, this.fileInfo = lC, this.uniqueRootUrl = oC, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
+         const aC = new Set,
+           PC = (DC, lC) => {
+             const oC = CC.nodes[DC];
+             if (this.parents.has(oC)) throw new TC.j(`/nodes/${DC}: Invalid recursive node hierarchy`);
+             this.parents.set(oC, lC);
+             const AC = null === oC.mesh ? [] : CC.meshes[oC.mesh].primitives,
+               KC = AC.map((CC => {
+                 const DC = AC.length > 1;
+                 return {
+                   name: DC ? `${fC(oC)}_primitive${CC.index}` : fC(oC),
+                   node: oC,
+                   primitive: CC,
+                   part: DC,
+ ... (109 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L620-L629` → after: `L651-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L651-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L651-L652) · [Before (L620-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L620-L629)

```diff
-         }(aX.d.get("clientEscMenuOptions"), RX);
-       return CX.sampleCount > 1 && (0, iX.b)() && (CX.sampleCount = 1), CX.n = null !== (XX = (0, iX.n)()) && void 0 !== XX ? XX : CX.n, fX.f.includes((0, cX.getSoftwareRenderer)()) && (CX.sampleCount = 1, CX.n = Math.max(CX.n, (0, AX.y)(dX.r.pixelScale, RX))), CX
-     }
-     let PX = null,
-       GX = null;
-     const NX = new Set;
-     let eX = null;
- 
-     function bX() {
-       for (const XX of NX) XX()
+         }
+       }
```

#### 38. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L631-L635` → after: `L654-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L654-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L654-L694) · [Before (L631-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L631-L635)

```diff
- 
-     function QX() {
-       if (null === PX) {
-         const XX = document.createElement("div");
-         XX.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", XX.setAttribute("aria-hidden", "true"), document.body.append(XX), GX = XX, PX = new AX.c(XX, bX)
+     async function aD(CC, DC, lC, oC, aC, PC) {
+       let AC = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
+       const KC = function(CC, DC, lC) {
+           return "string" !== typeof DC ? {
+             url: "",
+             rootUrl: CC,
+             name: lC()
+           } : DC ? DC.startsWith("data:") ? {
+             url: DC,
+             rootUrl: CC,
+             name: ""
+           } : CC ? {
+             url: CC + DC,
+             rootUrl: CC,
+             name: DC
+           } : {
+ ... (25 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L641-L643` → after: `L702-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L702-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L702-L707) · [Before (L641-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L641-L643)

```diff
-       const RX = (0, AX.n)(),
-         [CX, fX] = QX().size(RX);
-       return (0, AX.i)(CX, fX, RX, XX.n)
+       if (null === CC || void 0 === CC || !CC.min || !CC.max) return null;
+       const [DC, lC, oC] = CC.min, [aC, PC, AC] = CC.max, {
+         BoundingInfo: KC,
+         tQ: LC
+       } = (0, PD.d)();
+       return new KC(new LC(DC, lC, oC), new LC(aC, PC, AC))
```

#### 40. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L647-L652` → after: `L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L711) · [Before (L647-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L647-L652)

```diff
-       var RX, CX, fX, aX;
-       const nX = (0, AX.n)(),
-         [iX, LX] = QX().size(nX);
-       if (iX <= 0 || LX <= 0) return null;
-       const cX = (0, AX.i)(iX, LX, nX, hX().n);
-       return (0, AX.g)(XX, cX), XX.style.left = `${null!==(RX=null===(CX=eX)||void 0===CX?void 0:CX.rect.left)&&void 0!==RX?RX:0}px`, XX.style.top = `${null!==(fX=null===(aX=eX)||void 0===aX?void 0:aX.rect.top)&&void 0!==fX?fX:0}px`, (0, oX.Z)(XX.style, eX), cX
+       (0, AD.g)(CC) || (CC.geometry && CC.geometry.useBoundingInfoFromGeometry ? CC._updateBoundingInfo() : CC.refreshBoundingInfo(!0, !0))
```

#### 41. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L655-L656` → after: `L805-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L805-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L805-L809) · [Before (L655-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L655-L656)

```diff
-     function jX(XX) {
-       eX = XX, QX(), (0, oX.P)(GX.style, XX, ""), bX()
+     function RD(CC, DC) {
+       CC.metadata = CC.metadata || {};
+       const lC = CC._internalMetadata = CC._internalMetadata || {},
+         oC = lC.KV = lC.KV || {};
+       (oC.pointers = oC.pointers || []).push(DC)
```

#### 42. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L660` → after: `L813-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L813-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L813-L816) · [Before (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L660)

```diff
-       XX.style.imageRendering = (0, AX.M)(RX.pixelated)
+       if (DC && Object.keys(DC).length > 0) {
+         const lC = CC.metadata = CC.metadata || {};
+         (lC.KV = lC.KV || {}).extras = DC
+       }
```

#### 43. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L664-L670` → after: `L820-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L820-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L820-L856) · [Before (L664-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L664-L670)

```diff
-       const CX = (0, nX.m)("appManagerUpdated|clientEscMenuOptions", (() => {
-           SX(XX, hX()), RX()
-         })),
-         fX = (0, iX.C)(RX),
-         aX = (0, LX.p)(RX);
-       return QX(), NX.add(RX), () => {
-         CX(), fX(), aX(), NX.delete(RX)
+       DC.position = CC.translation ? kD.tQ.FromArray(CC.translation) : kD.tQ.Zero(), DC.rotationQuaternion = CC.rotation ? kD.Quaternion.FromArray(CC.rotation) : kD.Quaternion.Identity(), DC.xc = CC.scale ? kD.tQ.FromArray(CC.scale) : kD.tQ.One()
+     }
+     class nD {
+       constructor(CC, DC) {
+         if (this.mr = CC, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, DC) {
+           const DC = CC.eQ(),
+             lC = CC.DH.add((() => {
+               this.dispose()
+             })),
+             oC = DC.IQ.add((() => {
+               for (const CC of [...this.geometries, ...this.meshes, ...this.textures]) CC._rebuild()
+             }));
+           this.release = () => {
+             CC.DH.remove(lC), DC.IQ.remove(oC)
+           }
+         }
+ ... (21 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L673-L684` → after: `L859-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L859-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L859-L861) · [Before (L673-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L673-L684)

```diff
-   },
-   42984: (XX, RX, CX) => {
-     CX.d(RX, {
-       e: () => nX
-     });
-     var fX = CX(42987),
-       aX = CX(42979);
-     const nX = new class {
-       constructor(XX) {
-         this.pack = XX, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, XX.onWanted((() => {
-           this.release()
-         }))
+     class wD {
+       constructor(CC, DC, lC, oC, aC, PC, AC) {
+         this.asset = CC, this.mr = DC, this.tree = lC, this.geometryData = aC, this.materials = PC, this.lite = AC, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = oC ? lC : null
```

#### 45. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L686-L691` → after: `L863-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L863-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L863-L872) · [Before (L686-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L686-L691)

```diff
-       setGame(XX) {
-         if (void 0 === XX && null !== this.hold) return void(this.endedWhileHeld = !0);
-         this.hold = null, this.endedWhileHeld = !1;
-         const RX = this.inGame();
-         if (this.game = XX, this.update(), this.inGame() !== RX)
-           for (const CX of this.gameListeners) CX()
+       create(CC) {
+         if (this.lite) return CC();
+         const DC = this.mr;
+         DC._blockEntityCollection = !!this.container;
+         try {
+           const DC = CC();
+           return this.container && (DC._parentContainer = this.container), DC
+         } finally {
+           DC._blockEntityCollection = !1
+         }
```

#### 46. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L693-L694` → after: `L874-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L874-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L874-L875) · [Before (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L693-L694)

```diff
-       inGame() {
-         return void 0 !== this.game
+       node(CC, DC) {
+         return this.create((() => this.lite ? DC ? (0, QD.e)(this.lite, CC) : (0, QD.o)(this.lite, CC) : DC ? new((0, PD.d)().Mesh)(CC, this.mr) : new((0, PD.d)().TransformNode)(CC, this.mr)))
```

#### 47. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L696-L698` → after: `L877-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L877-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L877-L903) · [Before (L696-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L696-L698)

```diff
-       onGameChange(XX) {
-         return this.gameListeners.add(XX), () => {
-           this.gameListeners.delete(XX)
+       async load() {
+         var CC;
+         this.asset.model.json.nodes && this.createRoot();
+         const DC = this.lite ? null : this.mr,
+           lC = null !== (CC = null === DC || void 0 === DC ? void 0 : DC.blockMaterialDirtyMechanism) && void 0 !== CC && CC;
+         let oC;
+         DC && (DC.blockMaterialDirtyMechanism = !0);
+         try {
+           oC = this.loadScene()
+         } finally {
+           null === DC || void 0 === DC || DC._forceBlockMaterialDirtyMechanism(lC)
+         }
+         await oC;
+         const {
+           root: aC,
+           tree: PC
+ ... (11 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L701-L704` → after: `L906-L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L906-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L906-L908) · [Before (L701-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L701-L704)

```diff
-       unwantedLeave(XX) {
-         XX && void 0 !== this.game ? this.hold = {
-           game: this.game
-         } : this.release()
+       createRoot() {
+         const CC = this.node("__root__", !0);
+         this.root = CC, CC.fn(!1), this.mr.useRightHandedSystem || xD(GC, CC)
```

#### 49. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L706-L707` → after: `L910-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L910-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L910-L915) · [Before (L706-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L706-L707)

```diff
-       rejoinHold() {
-         return this.hold
+       loadScene() {
+         const CC = [];
+         for (const DC of this.asset.model.rootNodes) CC.push(this.loadNode(this.asset.model.nodes[DC], (CC => {
+           CC.parent = this.root
+         })));
+         return CC.push(Promise.resolve()), Promise.all(CC).then((() => {}))
```

#### 50. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L709-L710` → after: `L917-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L917-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L917-L947) · [Before (L709-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L709-L710)

```diff
-       releaseHold(XX) {
-         null !== XX && XX === this.hold && this.release()
+       loadNode(CC, DC) {
+         const lC = `/nodes/${CC.index}`,
+           oC = [],
+           aC = aC => {
+             if (RD(aC, lC), xD(CC, aC), CC.hasCamera && !this.mr.useRightHandedSystem) {
+               const {
+                 xc: CC
+               } = aC;
+               CC.set(-1, CC.y, CC.z)
+             }
+             for (const DC of CC.children) oC.push(this.loadNode(this.asset.model.nodes[DC], (CC => {
+               CC.parent = aC
+             })));
+             (lC => {
+               ED(lC, CC.extras), DC(lC)
+             })(aC)
+ ... (15 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L712-L715` → after: `L949-L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L949-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L949-L967) · [Before (L712-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L712-L715)

```diff
-       release() {
-         if (null === this.hold) return;
-         const XX = this.endedWhileHeld;
-         this.hold = null, this.endedWhileHeld = !1, XX && this.setGame(void 0)
+       loadMesh(CC, DC, lC, oC) {
+         const aC = [],
+           PC = fC(DC);
+         if (1 === lC.primitives.length) {
+           const oC = lC.primitives[0];
+           aC.push(this.loadPrimitive(`${CC}/primitives/${oC.index}`, PC, oC, (CC => {
+             this.nodeObjects.set(DC.index, CC), this.nodePrimitives.set(DC.index, [CC])
+           })))
+         } else {
+           const oC = this.node(PC, !1);
+           this.nodeObjects.set(DC.index, oC);
+           const AC = [];
+           this.nodePrimitives.set(DC.index, AC);
+           for (const DC of lC.primitives) aC.push(this.loadPrimitive(`${CC}/primitives/${DC.index}`, `${PC}_primitive${DC.index}`, DC, (CC => {
+             CC.parent = oC, AC.push(CC)
+           })))
+ ... (3 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L717-L718` → after: `L969-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L969-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L969-L985) · [Before (L717-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L717-L718)

```diff
-       setSettled(XX) {
-         this.settle = XX, this.update()
+       loadPrimitive(CC, DC, lC, oC) {
+         const aC = [],
+           PC = this.node(DC, !0);
+         if (PC.sideOrientation = this.mr.useRightHandedSystem ? rD.c.CounterClockWiseSideOrientation : rD.c.ClockWiseSideOrientation, aC.push(this.geometryData.load(CC, lC, PC).then((CC => {
+             if ((0, AD.g)(PC)) {
+               var DC, lC;
+               const oC = CC;
+               PC.replaceModel(oC, Int32Array.of(0, null !== (DC = null === (lC = oC.indexData) || void 0 === lC ? void 0 : lC.length) && void 0 !== DC ? DC : oC.vertexCount, 0, oC.vertexCount))
+             } else this.create((() => (CC.applyToMesh(PC), CC)))
+           }))), this.materials) {
+           const CC = 0 === lC.mode ? rD.c.PointListDrawMode : rD.c.TriangleFillMode,
+             DC = null === lC.material ? null : this.asset.model.materials[lC.material];
+           aC.push(this.loadMaterial(DC, CC, (CC => {
+             PC.material = CC
+           })))
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L720-L721` → after: `L987-L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L987-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L987-L991) · [Before (L720-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L720-L721)

```diff
-       update() {
-         void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, fX.d)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
+       loadMaterial(CC, DC, lC) {
+         var oC;
+         const aC = `${null!==(oC=null===CC||void 0===CC?void 0:CC.index)&&void 0!==oC?oC:"default"}:${DC}`;
+         let PC = this.materialData.get(aC);
+         return PC || (PC = this.createMaterial(CC, DC), this.materialData.set(aC, PC)), lC(PC.material), PC.promise
```

#### 54. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L723-L740` → after: `L993-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L993-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L993-L1026) · [Before (L723-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L723-L740)

```diff
-     }(aX.f)
-   },
-   42974: (XX, RX, CX) => {
-     CX.d(RX, {
-       b: () => oX,
-       d: () => NX,
-       h: () => iX,
-       k: () => uX,
-       n: () => TX,
-       p: () => jX
-     });
-     var fX = CX(2480);
-     const aX = 8388608,
-       nX = 1e3,
-       AX = 3e4;
-     class oX extends Error {
- ... (2 more removed lines; see GitHub link above)
+       createMaterial(CC, DC) {
+         const lC = CC ? CC.name || `material${CC.index}` : "__GLTFLoader._default",
+           {
+             style: oC,
+             unlit: aC
+           } = this.materials;
+         let PC;
+         const AC = this.create((() => {
+           const AC = (0, XD.e)({
+             name: lC,
+             mr: this.mr,
+             sets: {
+               ...(0, KD.d)(this.asset, CC, oC, aC),
+               fillMode: DC
+             },
+             unrendered: !0
+ ... (18 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L743-L746` → after: `L1029-L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L1029-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L1029-L1031) · [Before (L743-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L743-L746)

```diff
-     async function iX(XX) {
-       let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fX.H,
-         CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
-       return cX(await LX(XX, RX), "string" === typeof XX ? XX : null, CX)
+ 
+     function uD() {
+       hD.i.dracoDecodes = nC.decodes, hD.i.dracoWorkersStarted = nC.workersStarted, hD.i.dracoMostWorkers = nC.mostWorkers
```

#### 56. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L748-L749` → after: `L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L1033) · [Before (L748-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L748-L749)

```diff
-     async function LX(XX, RX) {
-       if ("string" !== typeof XX) return XX;
+     async function jD(CC, DC, lC, aC, PC) {
```

#### 57. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L751-L755` → after: `L1035-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L1035-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L1035-L1044) · [Before (L751-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L751-L755)

```diff
-         return await RX(XX)
-       } catch (CX) {
-         throw new oX("fetch", XX, {
-           cause: CX
-         })
+         return await async function(CC, DC, lC, aC, PC, AC) {
+           var KC;
+           let LC;
+           const vC = null === (KC = (0, iD.e)()) || void 0 === KC ? void 0 : KC.wc,
+             bC = null !== vC && void 0 !== vC && vC.ar && DC === vC.YV() ? vC : null,
+             cC = PC && !bC;
+           return await aD(CC, DC, lC, aC, oC.e, (CC => (LC = new nD(DC, cC), new wD(CC, DC, LC, cC, new bD(DC, aC), AC, bC).load())), !PC), LC
+         }(CC, DC, lC, sC, aC, PC)
+       } finally {
+         uD()
```

#### 58. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L758` → after: `L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L1047) · [Before (L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L758)

```diff
-     async function cX(XX, RX, CX) {
+     async function SD(CC, DC, lC, aC) {
```

#### 59. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L760-L784` → after: `L1049-L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L1049-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L1049-L1051) · [Before (L760-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L760-L784)

```diff
-         const RX = new Blob([XX.slice()], {
-           type: "image/png"
-         });
-         return await createImageBitmap(RX, {
-           premultiplyAlpha: "none",
-           colorSpaceConversion: "none",
-           imageOrientation: CX
-         })
-       } catch (fX) {
-         throw new oX("decode", null !== RX && void 0 !== RX ? RX : `${XX.byteLength} bytes`, {
-           cause: fX
-         })
-       }
-     }
-     let dX = null;
-     const hX = new Map;
- ... (9 more removed lines; see GitHub link above)
+         return await aD(CC, DC, lC, sC, oC.e, (CC => aC(CC, new bD(DC, sC))))
+       } finally {
+         uD()
```

#### 60. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L787-L832` → after: `L1054-L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L1054-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L1054-L1079) · [Before (L787-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L787-L832)

```diff
- 
-     function eX(XX, RX, CX) {
-       GX.has(RX) && void 0 !== XX.EfX ? XX.EfX(RX, CX) : XX.sfX(RX, CX)
-     }
- 
-     function bX(XX, RX) {
-       dX ? eX(dX, XX, RX) : hX.set(XX, RX)
-     }
- 
-     function QX(XX) {
-       const RX = GX.get(XX);
-       void 0 === RX || RX.decoding || (RX.decoding = !0, cX(RX.bytes, RX.url, RX.orientation).then((CX => {
-         RX.decoding = !1, GX.get(XX) === RX ? (RX.failures = 0, bX(XX, CX)) : CX.close()
-       }), (CX => {
-         RX.decoding = !1, RX.failures++, 1 === RX.failures && console.warn(`shellImages: decoding image ${XX} again failed; trying again until it decodes`, CX), setTimeout((() => {
-           QX(XX)
- ... (30 more removed lines; see GitHub link above)
+     cD = KC, iC || (iC = {
+       scriptUrl: new URL(cD.scriptUrl, location.href).href,
+       wasmBinaryUrl: new URL(cD.wasmBinaryUrl, location.href).href
+     })
+   },
+   37970: CC => {
+     CC.exports = function(CC, DC, lC, oC) {
+       var aC = self || window;
+       try {
+         try {
+           var PC;
+           try {
+             PC = new aC.Blob([CC])
+           } catch (vC) {
+             (PC = new(aC.BlobBuilder || aC.WebKitBlobBuilder || aC.MozBlobBuilder || aC.MSBlobBuilder)).append(CC), PC = PC.getBlob()
+           }
+ ... (10 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L853-L854` → after: `L1083-L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L1083-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L1083-L1084) · [Before (L853-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L853-L854)

```diff
-   39487: XX => {
-     XX.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
+   54375: (CC, DC, lC) => {
+     CC.exports = lC.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
```

#### 62. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L856-L857` → after: `L1086-L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R1086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L1086-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/243.js#L1086-L1087) · [Before (L856-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/243.js#L856-L857)

```diff
-   39493: XX => {
-     XX.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
+   54369: (CC, DC, lC) => {
+     CC.exports = lC.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/244.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/244.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38)

#### 1. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/244.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/244.js#L4-L7)

```diff
-   37735: (XX, RX, CX) => {
-     CX.d(RX, {
-       e: () => oX,
-       h: () => AX
+   54381: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       default: () => PC
```

#### 2. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L9-L11` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/244.js#L8-L9) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/244.js#L9-L11)

```diff
-     var fX = CX(4515);
-     let aX = null,
-       nX = null;
+     var oC = lC(37970),
+       aC = lC.n(oC);
```

#### 3. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L14-L514` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/244.js#L12) · [Before (L14-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/244.js#L14-L514)

```diff
-       return nX ??= CX.e(242).then((() => CX(37612))).then((XX => {
-         let {
-           ITEM_SPRITES: RX,
-           ITEM_SPRITES_WITHOUT_FILE: CX,
-           ITEM_FILES_WITHOUT_SPRITE: nX
-         } = XX;
-         aX = function(XX, RX, CX) {
-           const aX = new Set,
-             nX = (0, fX.C)(RX);
-           let AX = 0;
-           for (const [fX, oX] of XX.entries()) fX === nX[AX] ? AX++ : aX.add(oX);
-           if ("" !== CX)
-             for (const oX of CX.split(fX.x)) aX.add(oX);
-           return aX
-         }(RX.split(fX.x), CX, nX)
-       }), (XX => {
- ... (485 more removed lines; see GitHub link above)
+       return aC()('/*! For license information please see u1vbvt.procGen.worker.ae77cbe0.worker.js.LICENSE.txt */\n(()=>{var CC={60:CC=>{const DC="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,lC=()=>DC.now(),oC=CC=>CC===1/0||(CC= … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L517-L1060` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/244.js#L15-L17) · [Before (L517-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/244.js#L517-L1060)

```diff
-   37726: (XX, RX, CX) => {
-     CX.d(RX, {
-       e: () => OX,
-       f: () => RR,
-       i: () => DX,
-       m: () => wX,
-       o: () => HX,
-       r: () => sX,
-       u: () => aR,
-       x: () => IX,
-       y: () => lX
-     });
-     var fX = CX(5161),
-       aX = CX(5188),
-       nX = CX(35503),
-       AX = CX(4511),
- ... (528 more removed lines; see GitHub link above)
+   37970: CC => {
+     CC.exports = function(CC, DC, lC, oC) {
+       var aC = self || window;
```

#### 5. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L1090-L1093` → after: `L20-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L20-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/244.js#L20-L31) · [Before (L1090-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/244.js#L1090-L1093)

```diff
-           const [XX, RX] = fX ? [hX / LX.width, PX / LX.height] : [cX, cX];
-           1 === XX && 1 === RX || nX.scale(XX, RX), LX.draw(nX)
-         } finally {
-           nX.restore()
+           var PC;
+           try {
+             PC = new aC.Blob([CC])
+           } catch (vC) {
+             (PC = new(aC.BlobBuilder || aC.WebKitBlobBuilder || aC.MozBlobBuilder || aC.MSBlobBuilder)).append(CC), PC = PC.getBlob()
+           }
+           var AC = aC.URL || aC.webkitURL,
+             KC = AC.createObjectURL(PC),
+             LC = new aC[DC](KC, lC);
+           return AC.revokeObjectURL(KC), LC
+         } catch (vC) {
+           return new aC[DC]("data:application/javascript,".concat(encodeURIComponent(CC)), lC)
```

#### 6. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L1097-L1103` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/244.js#L34-L35) · [Before (L1097-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/244.js#L1097-L1103)

```diff
-         ! function(XX, RX) {
-           pX < TX && (pX++, console.warn(`[bloxd-wasm-client] ${XX}`, RX))
-         }("could not raster a text plane", nX);
-         try {
-           RX.width = 1
-         } catch {}
-         return [0, 0]
+         if (!oC) throw Error("Inline worker is not supported");
+         return new aC[DC](oC, lC)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/245.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/245.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc)

#### 1. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L4-L21` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/245.js#L4-L6) · [Before (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/245.js#L4-L21)

```diff
-   37634: (XX, RX, CX) => {
-     function fX(XX, RX, CX) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(XX, RX).getContext("2d", CX);
-       const fX = document.createElement("canvas");
-       return fX.width = XX, fX.height = RX, fX.getContext("2d", CX)
-     }
- 
-     function aX(XX, RX) {
-       return XX.getContext("2d", RX)
-     }
-     CX.d(RX, {
-       b: () => aX,
-       f: () => fX
-     })
-   },
-   42723: (XX, RX, CX) => {
- ... (2 more removed lines; see GitHub link above)
+   54393: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       default: () => PC
```

#### 2. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L23-L26` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/245.js#L8-L9) · [Before (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/245.js#L23-L26)

```diff
-     const fX = 1 << 20,
-       aX = 1 << 21,
-       nX = 1024,
-       AX = 2048;
+     var oC = lC(37970),
+       aC = lC.n(oC);
```

#### 3. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L28-L32` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/245.js#L11-L12) · [Before (L28-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/245.js#L28-L32)

```diff
-     function oX(XX, RX, CX) {
-       const oX = XX + fX,
-         iX = RX + nX,
-         LX = CX + fX;
-       return oX < 0 || oX >= aX || LX < 0 || LX >= aX || iX < 0 || iX >= AX ? -1 : (oX * aX + LX) * AX + iX
+     function PC() {
+       return aC()('(()=>{var CC={20:(CC,DC,lC)=>{CC.exports=lC.p+"static/media/bloxd_wasm_bg.261e76e0d0e05e285715.wasm"},29:(CC,DC,lC)=>{CC.exports=lC.p+"static/media/bloxd_wasm_textures_bg.c4bc19e13ebd3b200257.wasm"},14:(CC,DC,lC)=>{CC.exports=lC.p+"static/media/zstdDecodeWorker … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L35-L344` → after: `L15-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L15-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/245.js#L15-L18) · [Before (L35-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/245.js#L35-L344)

```diff
-   42717: (XX, RX, CX) => {
-     CX.d(RX, {
-       d: () => fX,
-       g: () => AX,
-       k: () => aX,
-       l: () => nX,
-       m: () => cX,
-       q: () => LX,
-       s: () => iX,
-       w: () => oX
-     });
-     CX(4699);
-     CX(42723);
- 
-     function fX(XX) {}
- 
- ... (294 more removed lines; see GitHub link above)
+   37970: CC => {
+     CC.exports = function(CC, DC, lC, oC) {
+       var aC = self || window;
+       try {
```

#### 5. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L346-L421` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/245.js#L20) · [Before (L346-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/245.js#L346-L421)

```diff
-           const RX = (dX ? fX.hb.Draws : 0) | (nX ? fX.hb.NetAll : 0) | (ZX ? fX.hb.StopForSends : 0);
-           eX = (0, PX.e)((() => {
-             let CX = this.core.frame(XX, bX, oX.cursor, TX, RX, uX);
-             for (; CX === fX.sd && ZX;) {
-               var aX;
-               if (jX ??= null === (aX = this.gameHost) || void 0 === aX ? void 0 : aX.takeFault(), void 0 === jX && !this.takeSends(ZX)) return fX.P.Fatal;
-               CX = this.core.cb()
-             }
-             return CX
-           }))
-         } catch (DX) {
-           SX = {
-             error: DX
-           }
-         }
-         jX ??= null === (CX = this.gameHost) || void 0 === CX ? void 0 : CX.takeFault();
- ... (60 more removed lines; see GitHub link above)
+           var PC;
```

#### 6. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L423-L424` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/245.js#L22) · [Before (L423-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/245.js#L423-L424)

```diff
-             var CX, fX;
-             null === (CX = (fX = this.handlers).onEnvEvent) || void 0 === CX || CX.call(fX, nX)
+             PC = new aC.Blob([CC])
```

#### 7. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L426` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/245.js#L24) · [Before (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/245.js#L426)

```diff
-             return this.crashOn(ZX, aX), !1
+             (PC = new(aC.BlobBuilder || aC.WebKitBlobBuilder || aC.MozBlobBuilder || aC.MSBlobBuilder)).append(CC), PC = PC.getBlob()
```

#### 8. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L428-L708` → after: `L26-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L26-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/245.js#L26-L29) · [Before (L428-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/245.js#L428-L708)

```diff
-         }
-         return !this.stopped
-       }
-       setEventWalker(XX) {
-         this.eventWalker = XX
-       }
-       writePendingInput() {
-         if (this.stopped) return !1;
-         const {
-           input: XX
-         } = this.rings;
-         try {
-           const RX = this.unsentUiPrefs;
-           RX && XX.writeRecord(fX.vb.UiPrefs, 0, RX.nametagCutDistance, 0, (0, fX.se)(RX)) && (this.unsentUiPrefs = null);
-           const CX = this.unsentEnvPrefs;
-           CX && XX.writeRecord(fX.vb.EnvPrefs, (0, fX.be)(CX), CX.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
- ... (265 more removed lines; see GitHub link above)
+           var AC = aC.URL || aC.webkitURL,
+             KC = AC.createObjectURL(PC),
+             LC = new aC[DC](KC, lC);
+           return AC.revokeObjectURL(KC), LC
```

#### 9. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L710-L770` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/245.js#L31) · [Before (L710-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/245.js#L710-L770)

```diff
-           this.crashOn(BX, RX)
-         } finally {
-           this.atSendsStop = !1
-         }
-         return !this.stopped
-       }
-       forEachNetOut(XX) {
-         this.forEachOut(uX, "net-out", fX.lb.NetOutPtr, fX.lb.NetOutLen, fX.Xb, 0, ((RX, CX, aX, nX) => {
-           const AX = (0, fX.je)(CX);
-           AX === fX.Yb.Frame ? XX((0, fX.fe)(CX), aX) : this.crash(uX, `net-out record at ${nX} is kind ${AX}, not a frame`)
-         }))
-       }
-       forEachWorkerOut(XX) {
-         this.forEachOut(jX, "worker-out", fX.lb.WorkerOutPtr, fX.lb.WorkerOutLen, fX.Hd, 4, ((RX, CX, aX, nX) => {
-           const AX = 255 & RX,
-             oX = AX === fX.Td.Init ? this.initOf(aX, nX) : aX;
- ... (45 more removed lines; see GitHub link above)
+           return new aC[DC]("data:application/javascript,".concat(encodeURIComponent(CC)), lC)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/246.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/246.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835)

#### 1. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L4` → after: `L4-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/246.js#L4-L19) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/246.js#L4)

```diff
-   37717: (XX, RX, CX) => {
+   38051: (CC, DC, lC) => {
+     function oC(CC, DC, lC) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(CC, DC).getContext("2d", lC);
+       const oC = document.createElement("canvas");
+       return oC.width = CC, oC.height = DC, oC.getContext("2d", lC)
+     }
+ 
+     function aC(CC, DC) {
+       return CC.getContext("2d", DC)
+     }
+     lC.d(DC, {
+       e: () => aC,
+       g: () => oC
+     })
+   },
+   38294: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L8-L13` → after: `L23-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/246.js#L23-L26) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/246.js#L8-L13)

```diff
-     var fX = CX(1314);
- 
-     function aX(XX) {
-       const RX = /(\d*\.?\d+)px/.exec(XX);
-       return RX ? Number(RX[1]) : null
-     }
+     const oC = 1 << 20,
+       aC = 1 << 21,
+       PC = 1024,
+       AC = 2048;
```

#### 3. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L15-L144` → after: `L28-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L28-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/246.js#L28-L32) · [Before (L15-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/246.js#L15-L144)

```diff
-     function nX(XX) {
-       return XX.split(/[\s,]+/).pop()
-     }
-     let AX = !1;
-     const oX = {
-       debug: !1,
-       align: "center",
-       vAlign: "middle",
-       fontSize: 14,
-       fontWeight: "",
-       fontStyle: "",
-       fontVariant: "",
-       font: "Arial",
-       lineHeight: null,
-       justify: !1,
-       drawText: function(XX, RX, fX, oX, iX, LX) {
- ... (114 more removed lines; see GitHub link above)
+     function KC(CC, DC, lC) {
+       const KC = CC + oC,
+         LC = DC + PC,
+         vC = lC + oC;
+       return KC < 0 || KC >= aC || vC < 0 || vC >= aC || LC < 0 || LC >= AC ? -1 : (KC * aC + vC) * AC + LC
```

#### 4. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L147` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/246.js#L35) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/246.js#L147)

```diff
-   37721: (XX, RX, CX) => {
+   38291: (CC, DC, lC) => {
```

#### 5. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L152-L153` → after: `L40-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L40-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/246.js#L40-L44) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/246.js#L152-L153)

```diff
-       i: () => cX,
-       k: () => dX
+       j: () => PC,
+       k: () => bC,
+       o: () => vC,
+       r: () => LC,
+       v: () => KC
```

#### 6. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L155-L163` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/246.js#L46-L47) · [Before (L155-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/246.js#L155-L163)

```diff
-     var fX = CX(3047),
-       aX = CX(395);
-     const nX = 1024,
-       AX = 1536,
-       oX = 2 * fX.m + 1,
-       iX = new Intl.NumberFormat("en", {
-         maximumSignificantDigits: 15
-       }),
-       LX = 1.5;
+     lC(4968);
+     lC(38294);
```

#### 7. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L165-L171` → after: `L49-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L49-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/246.js#L49-L180) · [Before (L165-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/246.js#L165-L171)

```diff
-     function cX(XX, RX, CX) {
-       if ("string" !== typeof XX) return RX;
-       try {
-         const CX = JSON.parse(XX);
-         return CX && "object" === typeof CX ? CX : RX
-       } catch (fX) {
-         return void 0 !== CX && console.error(`Couldn't parse ${CX}`, fX), RX
+     function oC(CC) {}
+ 
+     function aC(CC) {}
+ 
+     function PC(CC) {}
+ 
+     function AC(CC) {}
+ 
+     function KC(CC) {}
+ 
+     function LC(CC, DC, lC) {}
+ 
+     function vC(CC) {}
+ 
+     function bC(CC) {}
+   },
+ ... (116 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L176` → after: `L186-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/246.js#L186-L189) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/246.js#L176)

```diff
-       return cX(XX, null, "a leaderboard's rows")
+       if (0 === CC) return KC;
+       const DC = new PC.c(oC.Qb);
+       for (let lC = 0; lC < oC.Qb; lC++) DC[lC] = CC >>> 8 * lC & 255;
+       return DC
```

#### 9. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L178-L183` → after: `L191-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L191-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/246.js#L191-L212) · [Before (L178-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/246.js#L178-L183)

```diff
- 
-     function hX(XX, RX) {
-       var CX, fX;
-       return null !== RX && void 0 !== RX ? RX : {
-         status: null !== (CX = XX.status) && void 0 !== CX ? CX : "loading",
-         entries: null !== (fX = XX.entries) && void 0 !== fX ? fX : []
+     class vC {
+       constructor(CC, DC) {
+         this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new AC(DC, {
+           ptr: () => CC.Kh(),
+           mc: () => CC.ZPC(),
+           reserve: DC => CC.oAC(DC)
+         }), this.net = new AC(DC, {
+           ptr: () => CC.VPC(),
+           mc: () => CC.JPC(),
+           reserve: DC => CC.aAC(DC)
+         }), this.worker = new AC(DC, {
+           ptr: () => CC.eAC(),
+           mc: () => CC.IAC(),
+           reserve: DC => CC.PAC(DC)
+         }), this.cmd = new AC(DC, {
+           ptr: () => CC.cPC(),
+ ... (6 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L188` → after: `L241-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L241-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/246.js#L241-L253) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/246.js#L188)

```diff
-       return "number" === typeof XX && Number.isFinite(XX) && XX > 0 ? XX : RX
+       CC.forEachWorkerOut(((lC, aC, PC) => {
+         if ((0, oC.fe)(lC)) try {
+           var AC;
+           null === (AC = DC.worldgen) || void 0 === AC || AC.take(lC, PC)
+         } catch (LC) {
+           CC.crash(uC, LC)
+         } else try {
+           var KC;
+           null === (KC = DC.mesh) || void 0 === KC || KC.take(lC, aC, PC)
+         } catch (LC) {
+           CC.crash(MC, LC)
+         }
+       }))
```

#### 11. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L192-L204` → after: `L258-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L258-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/246.js#L258-L263) · [Before (L192-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/246.js#L192-L204)

```diff
-       const CX = PX(XX.size, 1);
-       let fX = PX(XX.width, PX(2.5 * CX, 2.5)),
-         aX = PX(XX.height, PX(3.75 * CX, 3.75));
-       Number.isFinite(nX * aX / fX) && Number.isFinite(AX * fX / aX) || (fX = 2.5, aX = 3.75);
-       const oX = aX / fX,
-         iX = Math.max(1, Math.min(nX, RX / oX));
-       return {
-         width: fX,
-         height: aX,
-         layoutWidth: Math.max(nX, AX / oX),
-         layoutHeight: Math.max(AX, nX * oX),
-         pixelWidth: Math.round(iX),
-         pixelHeight: Math.round(Math.max(1, Math.min(RX, iX * oX)))
+       let lC = !1;
+       const oC = () => {
+         lC = !1, DC()
+       };
+       return () => {
+         !lC && CC.cursor >= eC && (lC = !0, queueMicrotask(oC))
```

#### 12. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L208-L303` → after: `L268-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L268-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/246.js#L268-L269) · [Before (L208-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/246.js#L208-L303)

```diff
-     function NX(XX, RX, CX, AX, cX, dX) {
-       XX.setTransform(1, 0, 0, 1, 0, 0), XX.fillStyle = aX.T.defaultNameTagBackground, XX.fillRect(0, 0, RX, CX), XX.scale(RX / AX.layoutWidth, CX / AX.layoutHeight), XX.translate((AX.layoutWidth - nX) / 2, 0),
-         function(XX, RX, CX, nX) {
-           var AX, cX, dX, hX;
-           const {
-             top: PX,
-             around: GX,
-             showPlayerText: NX,
-             localPlayerDbId: QX
-           } = CX, {
-             whiteUiText: TX,
-             grayUiText: uX,
-             yellowUiText: jX
-           } = aX.T;
-           XX.textBaseline = "middle";
-           const SX = function(RX, CX, fX, aX, nX, AX) {
- ... (80 more removed lines; see GitHub link above)
+     function FC(CC) {
+       return TC.has(CC.site) ? CC.error instanceof WebAssembly.RuntimeError || (0, aC.j)(CC.error) : !tC.has(CC.site) && CC.error instanceof Error
```

#### 13. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L307` → after: `L285-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L285-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/246.js#L285-L298) · [Before (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/246.js#L307)

```diff
-       return Array.isArray(XX) ? XX.slice(0, RX).filter((XX => XX && Number.isFinite(XX.rank) && Number.isFinite(XX.value))) : []
+       const {
+         site: lC,
+         error: aC,
+         header: PC
+       } = CC, AC = PC ? (0, oC.ae)(PC.lastError) : "noFrame", KC = `CORE-${lC===iC?AC:lC}`, LC = null === aC || void 0 === aC ? "" : ` ${(0,cC.l)(aC)}`, vC = {
+         site: lC,
+         wasmBuild: DC.wasm,
+         clientVersion: DC.client
+       };
+       return PC && (vC.status = String(PC.status), vC.lastError = AC, vC.lastErrorCode = String(PC.lastError), vC.lastErrorDetail = String(PC.lastErrorDetail), vC.errorCount = String(PC.errorCount), vC.frameIndex = String(PC.frameIndex), vC.tickIndex = String(PC.tickIndex)), {
+         code: KC,
+         message: `core ${lC}, last error ${AC};${LC}`,
+         details: vC
+       }
```

#### 14. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L309-L317` → after: `L300-L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L300-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/246.js#L300-L831) · [Before (L309-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/246.js#L309-L317)

```diff
- 
-     function bX(XX, RX) {
-       const CX = [];
-       let fX = !1;
-       return XX.forEach(((aX, nX) => {
-         if (null !== RX && aX.value === RX.value) return void CX.push(RX.rank);
-         const AX = nX > 0 && aX.value === XX[nX - 1].value;
-         AX || (fX = 0 === nX && 1 !== aX.rank), CX.push(AX && !fX ? CX[nX - 1] : aX.rank)
-       })), CX
+     class zC {
+       constructor(CC, DC, lC) {
+         let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         this.core = CC, this.memory = DC, this.handlers = lC, this.webGpu = oC, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loa … [truncated]
+           ptr: 0,
+           len: 0,
+           net: OC,
+           netOffsets: this.netOffsets,
+           kind: "none"
+         }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new vC(CC, DC)
+       }
+       get netKeptFrames() {
+         return this.keptFrames
+       }
+       get netWrittenSinceFrame() {
+         return this.rings.net.cursor - this.netKept
+ ... (516 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L320` → after: `L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/246.js#L834) · [Before (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/246.js#L320)

```diff
-   37642: (XX, RX, CX) => {
+   38297: (CC, DC, lC) => {
```

#### 16. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L322-L323` → after: `L836-L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L836-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/246.js#L836-L837) · [Before (L322-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/246.js#L322-L323)

```diff
-       e: () => aX,
-       h: () => nX
+       c: () => AC,
+       g: () => PC
```

#### 17. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L325` → after: `L839-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L839-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/246.js#L839-L840) · [Before (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/246.js#L325)

```diff
-     const fX = 32;
+     var oC = lC(5801);
+     let aC = null;
```

#### 18. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L328` → after: `L843-L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L843-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/246.js#L843-L850) · [Before (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/246.js#L328)

```diff
-       return Array.from(XX).length
+       aC = {
+         scanned: !1
+       };
+       try {
+         return CC()
+       } finally {
+         aC = null
+       }
```

#### 19. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L331-L346` → after: `L853-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L853-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/246.js#L853-L857) · [Before (L331-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/246.js#L331-L346)

```diff
-     function nX(XX) {
-       const RX = [""];
-       let CX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         aX = "";
-       const nX = () => {
-         RX.push(""), CX = 0, aX = ""
-       };
-       for (const AX of XX.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
-         if (/^\r?\n$/.test(AX)) nX();
-         else if (/^\s+$/.test(AX)) aX += AX;
-       else if (AX.length > 0) {
-         const XX = Array.from(AX);
-         CX > 0 && CX + aX.length + XX.length > fX && nX(), RX[RX.length - 1] += aX, CX += aX.length, aX = "";
-         for (const aX of XX) CX >= fX && nX(), RX[RX.length - 1] += aX, CX++
-       }
-       return RX[RX.length - 1] += aX, RX
+     function AC() {
+       const CC = aC;
+       if (null === CC) return (0, oC.e)();
+       const DC = (0, oC.e)(!CC.scanned);
+       return CC.scanned = !0, DC
```

#### 20. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L349` → after: `L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/246.js#L860) · [Before (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/246.js#L349)

```diff
-   37663: (XX, RX, CX) => {
+   38373: (CC, DC, lC) => {
```

#### 21. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L351-L354` → after: `L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/246.js#L862) · [Before (L351-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/246.js#L351-L354)

```diff
-       b: () => SX,
-       e: () => pX,
-       g: () => BX,
-       h: () => VX
+       d: () => oC
```

#### 22. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L375-L393` → after: `L865-L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L865-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/246.js#L865-L873) · [Before (L375-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/246.js#L375-L393)

```diff
-         redTeam: nX.e,
-         blueTeam: eX.h,
-         greenTeam: TX.g,
-         yellowTeam: bX.c,
-         cyanTeam: iX.d,
-         whiteTeam: PX.faPlus,
-         pinkTeam: cX.d,
-         grayTeam: dX.e,
-         blackTeam: NX.e,
-         orangeTeam: QX.e,
-         lilacTeam: AX.e,
-         purpleTeam: hX.h,
-         magentaTeam: oX.c,
-         brownTeam: fX.g,
-         limeTeam: aX.faBolt,
-         lightGrayTeam: LX.e,
- ... (3 more removed lines; see GitHub link above)
+       webgpu: "rust_webgpu",
+       webgl: "rust_webgl2",
+       webgl1: "rust_webgl1"
+     }
+   },
+   38156: (CC, DC, lC) => {
+     function oC() {
+       return lC(38164)
+     }
```

#### 23. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L395-L396` → after: `L875-L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L875-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/246.js#L875-L876) · [Before (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/246.js#L395-L396)

```diff
-     function zX(XX) {
-       return `team-${XX.iconName}`
+     function aC() {
+       return lC(38168)
```

#### 24. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L398-L411` → after: `L878-L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L878-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/246.js#L878-L880) · [Before (L398-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/246.js#L398-L411)

```diff
-     const WX = new Map;
-     for (const [MX, UX] of Object.entries(jX)) {
-       const XX = zX(UX),
-         RX = uX.T[MX];
-       RX && WX.set(RX.toLowerCase(), {
-         icon: XX,
-         mainRGB: "transparent",
-         chatTag: [],
-         nameTag: {
-           iconRGB: "white",
-           iconShadowRGB: "black"
-         },
-         visible: !0
-       })
+ 
+     function PC(CC) {
+       return ["pl", "ru", "tr", "uk", "vi"].includes(CC)
```

#### 25. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L413-L414` → after: `L882-L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L882-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/246.js#L882-L897) · [Before (L413-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/246.js#L413-L414)

```diff
-     let ZX = !1;
-     const JX = new Set;
+     lC.d(DC, {
+       d: () => PC,
+       h: () => oC,
+       k: () => aC
+     })
+   },
+   37988: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => KC,
+       f: () => vC,
+       j: () => AC,
+       l: () => cC
+     });
+     var oC = lC(37977),
+       aC = lC(9);
+     const PC = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
```

#### 26. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L417-L420` → after: `L900-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L900-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/246.js#L900-L902) · [Before (L417-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/246.js#L417-L420)

```diff
-       if (XX !== ZX) {
-         ZX = XX;
-         for (const XX of JX) XX()
-       }
+       if (CC instanceof WebAssembly.RuntimeError) return !0;
+       const DC = CC instanceof Error ? CC.stack : void 0;
+       return "string" === typeof DC && PC.test(DC)
```

#### 27. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L425` → after: `L918-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L918-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/246.js#L918-L925) · [Before (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/246.js#L425)

```diff
-       return "string" === typeof XX && ZX && null !== (RX = WX.get(XX.toLowerCase())) && void 0 !== RX ? RX : null
+       let lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
+       if (!(CC instanceof Error) || !LC.test(CC.message)) return {};
+       if (!("detached" in lC)) return {
+         arrayBufferDetached: "absent"
+       };
+       return {
+         arrayBufferDetached: (0, aC.U)(null === (DC = (0, aC.O)(lC, "detached")) || void 0 === DC ? void 0 : DC.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
+       }
```

#### 28. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L429-L430` → after: `L930-L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L930-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/246.js#L930-L939) · [Before (L429-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/246.js#L429-L430)

```diff
-       return JX.add(XX), () => {
-         JX.delete(XX)
+       let DC = "[object Object]";
+       try {
+         DC = String(CC)
+       } catch {}
+       if ("[object Object]" !== DC) return DC;
+       try {
+         var lC, oC;
+         return null !== (lC = null === (oC = JSON.stringify(CC)) || void 0 === oC ? void 0 : oC.slice(0, bC)) && void 0 !== lC ? lC : DC
+       } catch {
+         return DC
```

#### 29. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L434` → after: `L943-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L943-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/246.js#L943-L949) · [Before (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/246.js#L434)

```diff
-   37719: (XX, RX, CX) => {
+   38164: (CC, DC, lC) => {
+     CC.exports = lC.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
+   },
+   38168: (CC, DC, lC) => {
+     CC.exports = lC.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
+   },
+   37977: (CC, DC, lC) => {
```

#### 30. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L441` → after: `L952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/246.js#L952) · [Before (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/246.js#L441)

```diff
-       f: () => AX,
+       e: () => PC,
```

#### 31. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L443-L449` → after: `L954-L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L954-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/246.js#L954-L955) · [Before (L443-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/246.js#L443-L449)

```diff
-       l: () => QX,
-       o: () => hX,
-       q: () => uX,
-       s: () => nX,
-       v: () => cX,
-       y: () => dX,
-       z: () => NX
+       k: () => AC,
+       l: () => aC
```

#### 32. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L451-L471` → after: `L957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/246.js#L957) · [Before (L451-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/246.js#L451-L471)

```diff
-     var fX = CX(2110);
-     const aX = [{
-       numLines: 7,
-       charsPerLine: 16,
-       uiFontSize: 3.3,
-       ingameFontSize: 25
-     }, {
-       numLines: 5,
-       charsPerLine: 11,
-       uiFontSize: 4.6,
-       ingameFontSize: 36
-     }, {
-       numLines: 3,
-       charsPerLine: 7,
-       uiFontSize: 7.5,
-       ingameFontSize: 58
- ... (5 more removed lines; see GitHub link above)
+     const oC = /^alloc_failed (\d+) bytes$/;
```

#### 33. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L474-L478` → after: `L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/246.js#L960) · [Before (L474-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/246.js#L474-L478)

```diff
-       const {
-         numLines: CX,
-         charsPerLine: fX
-       } = aX[RX];
-       return jX(XX, CX, fX, !1)
+       return PC(CC, DC) ? `trap=alloc_failed ${DC} bytes` : `trap=${CC}`
```

#### 34. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L485-L488` → after: `L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/246.js#L964) · [Before (L485-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/246.js#L485-L488)

```diff
-       return {
-         width: Math.min(XX, LX) - 2 * iX,
-         height: Math.min(RX, LX) - 2 * iX
-       }
+       return "unreachable" === CC && DC > 0
```

#### 35. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L492-L496` → after: `L968-L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L968-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/246.js#L968-L977) · [Before (L492-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/246.js#L492-L496)

```diff
-       const fX = cX(XX, RX),
-         {
-           numLines: nX,
-           charsPerLine: AX
-         } = aX[CX];
+       const oC = function(CC) {
+         return CC instanceof WebAssembly.RuntimeError ? /unreachable/i.test(CC.message) ? "unreachable" : /out of bounds/i.test(CC.message) ? "out_of_bounds" : "runtime_error" : (CC instanceof RangeError || CC instanceof Error && "InternalError" === CC.name) && /call stack|recurs … [truncated]
+       }(CC);
+       if ("unreachable" !== oC) return {
+         kind: oC,
+         panic: null,
+         refusedBytes: 0
+       };
+       const aC = DC(),
+         PC = lC();
```

#### 36. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L498-L499` → after: `L979-L981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L979-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/246.js#L979-L981) · [Before (L498-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/246.js#L498-L499)

```diff
-         numLines: Math.max(1, Math.floor(nX / oX * fX.height)),
-         charsPerLine: Math.max(1, Math.floor(AX * fX.width))
+         kind: oC,
+         panic: PC > 0 ? null : aC,
+         refusedBytes: PC
```

#### 37. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L502-L510` → after: `L984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/246.js#L984) · [Before (L502-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/246.js#L502-L510)

```diff
- 
-     function hX(XX, RX, CX, fX) {
-       const {
-         numLines: aX,
-         charsPerLine: nX
-       } = dX(CX, fX, RX);
-       return jX(XX, aX, nX, !1)
-     }
-     const PX = 32e3;
+     const KC = 300;
```

#### 38. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L513-L558` → after: `L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/246.js#L987) · [Before (L513-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/246.js#L513-L558)

```diff
-       return XX.slice(0, PX)
-     }
-     const NX = 512e3,
-       eX = 64,
-       bX = NX;
- 
-     function QX(XX, RX) {
-       const CX = Math.max(0, bX - RX),
-         fX = Math.min(NX, CX);
-       return XX.slice(0, fX)
-     }
-     const TX = {
-       book: {
-         numLines: 13,
-         charsPerLine: 19,
-         uiFontSize: 1.95
- ... (30 more removed lines; see GitHub link above)
+       return CC.replace(/\s*\n\s*/g, " / ").slice(0, KC)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/247.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/247.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f)

#### 1. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/247.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/247.js#L4)

```diff
-   40694: (XX, RX, CX) => {
+   38277: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/247.js#L8) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/247.js#L7)

```diff
-       e: () => AX
+       f: () => PC
```

#### 3. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L9-L17` → after: `L10-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L10-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/247.js#L10-L64) · [Before (L9-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/247.js#L9-L17)

```diff
-     var fX = CX(27);
-     let aX = !1;
- 
-     function nX() {
-       return aX
-     }
- 
-     function AX(XX) {
-       aX !== XX && (aX = XX, fX.j.ed("replayViewer|videoExportChanged"))
+     var oC = lC(1907);
+     class aC extends Error {
+       constructor(CC) {
+         super("The game server didn't answer in time"), this.leg = CC, this.name = "SeatRequestTimedOut"
+       }
+     }
+     const PC = new class {
+       constructor() {
+         this.count = 0, this.answers = 0, this.waiting = new Set
+       }
+       get answered() {
+         return this.answers
+       }
+       answer() {
+         this.answers++
+       }
+ ... (39 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L20` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/247.js#L67) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/247.js#L20)

```diff
-   37989: (XX, RX, CX) => {
+   37981: (CC, DC, lC) => {
```

#### 5. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L27-L73` → after: `L360-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L360-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/247.js#L360-L425) · [Before (L27-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/247.js#L27-L73)

```diff
-     var fX = CX(395),
-       aX = CX(720),
-       nX = CX(729),
-       AX = CX(34);
-     const oX = {
-         idStorageKey: "playSessionId",
-         lastActivityStorageKey: "playSessionLastActivityMs",
-         expiryMs: 3e5
-       },
-       iX = "playSessionGameNameWithVariation",
-       LX = "wasMatchmakePlayer";
- 
-     function cX() {
-       let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AX.m;
-       (0, nX.h)(XX, oX)
-     }
- ... (31 more removed lines; see GitHub link above)
+     var oC = lC(37981);
+     const aC = 216 * oC.f,
+       PC = 92 * oC.c,
+       AC = 64 * oC.f,
+       KC = 136 * oC.f,
+       LC = 16 * oC.f;
+ 
+     function vC() {
+       var CC, DC;
+       return null !== (CC = null === (DC = performance.memory) || void 0 === DC ? void 0 : DC.pR) && void 0 !== CC ? CC : null
+     }
+ 
+     function bC(CC) {
+       return "floor" === CC ? KC : AC
+     }
+     class cC {
+ ... (50 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L76` → after: `L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/247.js#L428) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/247.js#L76)

```diff
-   42947: (XX, RX, CX) => {
+   38236: (CC, DC, lC) => {
```

#### 7. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L78-L79` → after: `L430-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L430-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/247.js#L430-L432) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/247.js#L78-L79)

```diff
-       c: () => cX,
-       e: () => AX,
+       A: () => jC,
+       B: () => hC,
+       d: () => SC,
```

#### 8. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L82-L83` → after: `L435-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L435-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/247.js#L435-L437) · [Before (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/247.js#L82-L83)

```diff
-       m: () => oX,
-       n: () => LX
+       n: () => nC,
+       p: () => XC,
+       t: () => uC
```

#### 9. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L85-L137` → after: `L439-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L439-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/247.js#L439-L469) · [Before (L85-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/247.js#L85-L137)

```diff
-     let fX = null,
-       aX = null;
- 
-     function nX(XX, RX) {
-       return fX = XX, aX = null, oX(RX), () => {
-         fX === XX && (fX = null, aX = null)
-       }
-     }
- 
-     function AX() {
-       return null === aX ? null : {
-         ...aX
-       }
-     }
- 
-     function oX(XX) {
- ... (37 more removed lines; see GitHub link above)
+     var oC = lC(37981),
+       aC = lC(38229);
+     const PC = 64 * oC.c,
+       AC = 40 * oC.f,
+       KC = 36 * oC.f,
+       LC = 20 * oC.f,
+       vC = 2 * oC.f,
+       bC = 5 * oC.f;
+ 
+     function cC(CC) {
+       return "footprint" !== CC && "gcPressure" !== CC
+     }
+ 
+     function hC(CC) {
+       return cC(CC) ? "wasm memory was refused" : "gcPressure" === CC ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
+     }
+ ... (15 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L139-L186` → after: `L471-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L471-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/247.js#L471-L494) · [Before (L139-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/247.js#L139-L186)

```diff
-         conn: XX,
-         reason: RX
-       }
-     }
- 
-     function nX(XX) {
-       var RX;
-       const CX = (null === (RX = fX) || void 0 === RX ? void 0 : RX.conn) === XX ? fX.reason : null;
-       return fX = null, CX
-     }
-   },
-   37730: (XX, RX, CX) => {
-     CX.d(RX, {
-       e: () => cX,
-       g: () => iX,
-       h: () => oX,
- ... (32 more removed lines; see GitHub link above)
+         targetBytes: KC,
+         leastBytes: LC
+       };
+ 
+     function xC(CC) {
+       return {
+         targetBytes: CC,
+         leastBytes: 0
+       }
+     }
+ 
+     function nC(CC) {
+       return CC >= aC.b ? RC : EC
+     }
+     const wC = 2 * PC;
+ 
+ ... (8 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L188-L194` → after: `L496-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L496-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/247.js#L496-L700) · [Before (L188-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/247.js#L188-L194)

```diff
- 
-     function aX(XX) {
-       fX = XX
-     }
- 
-     function nX() {
-       return fX
+     class SC {
+       constructor(CC, DC, lC) {
+         let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : jC;
+         this.memory = CC, this.readPeakStoredChunks = DC, this.onError = lC, this.clock = oC, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt … [truncated]
+           reserves: 0,
+           allocations: 0
+         }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
+       }
+       setShed(CC, DC, lC) {
+         this.shedding = {
+           shed: CC,
+           Pc: DC,
+           readDistanceInUse: lC
+         }
+       }
+       shedDistanceInUse() {
+ ... (189 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/248.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/248.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6)

#### 1. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L4-L114` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/248.js#L4) · [Before (L4-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/248.js#L4-L114)

```diff
-   37772: (XX, RX, CX) => {
-     CX.d(RX, {
-       e: () => cX,
-       g: () => hX
-     });
-     var fX = CX(58),
-       aX = CX(1503),
-       nX = CX(1275),
-       AX = CX(1479),
-       oX = CX(4726),
-       iX = CX(5665),
-       LX = CX(1373);
- 
-     function cX(XX) {
-       let {
-         loading: RX,
- ... (95 more removed lines; see GitHub link above)
+   38025: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L116` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/248.js#L6-L10) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/248.js#L116)

```diff
-       runClientGameMessage: () => BX
+       ITEM_FILES_WITHOUT_SPRITE: () => KC,
+       ITEM_SPRITES: () => PC,
+       ITEM_SPRITES_WITHOUT_FILE: () => AC,
+       ITEM_SPRITE_RUNS: () => aC,
+       MAX_SPRITE_ITEM_ID: () => oC
```

#### 3. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L118-L542` → after: `L12-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/248.js#L12-L16) · [Before (L118-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/248.js#L118-L542)

```diff
-     var fX = CX(2512),
-       aX = CX(2554),
-       nX = CX(1459),
-       AX = CX(37772),
-       oX = CX(5821),
-       iX = CX(1189),
-       LX = CX.n(iX),
-       cX = CX(58),
-       dX = CX(1503),
-       hX = CX(1590),
-       PX = CX(395),
-       GX = CX(1275),
-       NX = CX(1482),
-       eX = CX(1373);
- 
-     function bX(XX) {
- ... (409 more removed lines; see GitHub link above)
+     const oC = 10113,
+       aC = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
+       PC = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
+       AC = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
+       KC = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/249.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/249.js` (95 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479)

#### 1. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L2)

```diff
- export const ids = [60, 249];
+ export const ids = [249];
```

#### 2. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L4)

```diff
-   40226: (XX, RX, CX) => {
+   43319: (CC, DC, lC) => {
```

#### 3. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L6-L7)

```diff
-       c: () => aX,
-       e: () => nX
+       b: () => AC,
+       c: () => PC
```

#### 4. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L9` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L9-L10) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L9)

```diff
-     const fX = new WeakMap;
+     var oC = lC(2479),
+       aC = lC(1180);
```

#### 5. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L12` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L13) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L12)

```diff
-       return fX.set(XX, RX), XX
+       return null !== CC.gameSource && (0, oC.n)(DC, CC.gameSource)
```

#### 6. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L15-L17` → after: `L16-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L16-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L16-L19) · [Before (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L15-L17)

```diff
-     function nX(XX) {
-       var RX;
-       return null !== (RX = fX.get(XX)) && void 0 !== RX ? RX : null
+     function AC(CC, DC) {
+       if (null === CC.gameSource || "" === CC.gameSource || null === DC) return !0;
+       const lC = (0, aC.l)(DC) ? (0, aC.n)(DC) : null;
+       return null !== lC && PC(CC, lC)
```

#### 7. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L20` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L22) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L20)

```diff
-   40073: (XX, RX, CX) => {
+   43299: (CC, DC, lC) => {
```

#### 8. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L22` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L24) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L22)

```diff
-       d: () => fX
+       e: () => KC
```

#### 9. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L24-L41` → after: `L26-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L26-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L26-L47) · [Before (L24-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L24-L41)

```diff
-     class fX {
-       constructor(XX, RX, CX) {
-         this.ed = XX, this.beforeOpen = RX, this.afterClose = CX, this.open = !1, this.vG = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
-           this.isEnabled() && !this.vG && (this.open = !0, this.beforeOpen(this), this.emit())
-         }, this.close = () => {
-           this.closePanel(!1)
-         }, this.dismiss = () => {
-           this.closePanel(!0)
-         }
-       }
-       isOpen() {
-         return this.open
-       }
-       showOrRefresh() {
-         this.open ? this.emit() : this.show()
-       }
- ... (2 more removed lines; see GitHub link above)
+     var oC = lC(684),
+       aC = lC(43301),
+       PC = lC(38360);
+     async function AC(CC) {
+       const DC = await (0, aC.j)({
+         Helmet: lC(40056),
+         Chestplate: lC(40059),
+         Gauntlets: lC(40073),
+         Leggings: lC(40063),
+         Boots: lC(40065)
+       } [oC.d[CC]]);
+       try {
+         return (0, PC.p)(DC)
+       } finally {
+         DC.close()
+       }
+ ... (6 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L43-L45` → after: `L49-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L49-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L49-L52) · [Before (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L43-L45)

```diff
-       onClosed() {}
-       dispose() {
-         this.open = !1, this.emit(), this.vG = !0
+       warm() {
+         for (let CC = 0; CC < oC.d.length; CC++) this.part(CC).catch((DC => {
+           console.warn(`The grayscale armour ${oC.d[CC]} image didn't decode ahead of use`, DC)
+         }))
```

#### 11. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L47-L48` → after: `L54-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L54-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L54-L81) · [Before (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L47-L48)

```diff
-       isEnabled() {
-         return !0
+       async load(CC, DC) {
+         const {
+           width: lC,
+           height: PC,
+           pixels: AC
+         } = await this.part(CC), KC = new ImageData(function(CC, DC) {
+           const lC = new Uint8ClampedArray(CC.length);
+           for (let oC = 0; oC < CC.length; oC += 4) lC[oC] = Math.round(CC[oC] * DC[0] / 255), lC[oC + 1] = Math.round(CC[oC + 1] * DC[1] / 255), lC[oC + 2] = Math.round(CC[oC + 2] * DC[2] / 255), lC[oC + 3] = CC[oC + 3];
+           return lC
+         }(AC, function(CC) {
+           return [CC >>> 16 & 255, CC >>> 8 & 255, 255 & CC]
+         }(DC)), lC, PC);
+         let LC;
+         try {
+           LC = await createImageBitmap(KC, {
+             premultiplyAlpha: "none",
+ ... (12 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L50-L51` → after: `L83-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L83-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L83-L91) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L50-L51)

```diff
-       emit() {
-         this.vG || (this.snapshot = this.buildSnapshot(), this.ed(this.snapshot))
+       part(CC) {
+         const DC = this.decoded.get(CC);
+         if (void 0 !== DC) return DC;
+         const lC = this.decode(CC).catch((DC => {
+           throw this.decoded.delete(CC), DC instanceof aC.d ? DC : new aC.d("decode", `grayscale armour ${oC.d[CC]}`, {
+             cause: DC
+           })
+         }));
+         return this.decoded.set(CC, lC), lC
```

#### 13. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L55-L58` → after: `L95-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L95-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L95-L101) · [Before (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L55-L58)

```diff
-   40251: (XX, RX, CX) => {
-     CX.r(RX), CX.d(RX, {
-       SkyblockEntityFacing: () => oX,
-       needsSkyblockEntityFacing: () => AX
+   43296: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => AC,
+       g: () => yC,
+       j: () => bC,
+       n: () => cC,
+       p: () => rC
```

#### 14. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L60-L62` → after: `L103-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L103-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L103-L127) · [Before (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L60-L62)

```diff
-     var fX = CX(677),
-       aX = CX(3047),
-       nX = CX(40259);
+     var oC = lC(38353),
+       aC = lC(43299),
+       PC = lC(43301);
+     const AC = 396,
+       KC = 1,
+       LC = 2,
+       vC = 3,
+       bC = {
+         Glb: 1,
+         LifeformAtlas: 2,
+         ArmourAtlas: 3,
+         Cape: 4,
+         GroupAtlas: 5,
+         Particle: 6,
+         AttachmentImage: 7,
+         BlockImage: 8,
+ ... (9 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L64-L72` → after: `L129-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L129-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L129-L144) · [Before (L64-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L64-L72)

```diff
-     function AX(XX, RX) {
-       if (XX.metaInfo === fX.b || "Iron Guardian" === XX.type || "Gold Guardian" === XX.type) return !0;
-       if ("Pig" === XX.type) return "sitting" === XX.pose;
-       if ("Person" !== XX.meshKind || void 0 === XX.meshOpts) return !1;
-       let CX = null === RX || void 0 === RX ? void 0 : RX.get(XX.meshOpts);
-       if (void 0 === CX) {
-         var nX, AX;
-         const fX = (0, aX.i)(XX);
-         CX = !1, "pig_napoleon" === (null === fX || void 0 === fX || null === (nX = fX.opts.textures) || void 0 === nX ? void 0 : nX.head) ? CX = !0 : "npc_pig_head" === (null === fX || void 0 === fX || null === (AX = fX.opts.textures) || void 0 === AX ? void 0 : AX.head) && (CX  … [truncated]
+     function rC(CC) {
+       const DC = (0, oC.r)();
+       DC.catch((() => {}));
+       let aC = null;
+       return {
+         glbUrl: CC,
+         lifeformAtlasUrl: async CC => (await DC).lifeformAtlasUrl(CC),
+         armourAtlasUrl: async () => (await lC.e(239).then((() => lC(36008)))).armourAtlasUrl,
+         capeUrl: async CC => (await DC).capeUrl(CC),
+         attachmentImageUrl: async CC => (await DC).attachmentImageUrl(CC),
+         blockImageUrl: async CC => (await DC).blockImageUrl(CC),
+         groupAtlasUrl: async CC => (await DC).groupAtlasUrl(CC),
+         particleTextureUrl: async CC => (await DC).particleTextureUrl(CC),
+         particleItemUrl: async CC => (aC ??= lC.e(46).then((() => lC(55497))).catch((CC => {
+           throw aC = null, CC
+         })), (await aC).particleItemUrl(CC))
```

#### 16. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L74-L77` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L146) · [Before (L74-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L74-L77)

```diff
-       return "sitting" === CX ? "sitting" === XX.pose : CX
-     }(0, nX.h)("skyblock", ((XX, RX) => {
-       RX.setFacingTolerance(AX(XX) ? 0 : null)
-     }));
+     }
```

#### 17. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L79-L85` → after: `L148-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L148-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L148-L151) · [Before (L79-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L79-L85)

```diff
-       constructor(XX) {
-         let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         this.api = XX, this.alsoVisit = RX, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = XX => {
-           var RX;
-           const CX = this.api.getEntityInfo(XX);
-           CX && (AX(CX, this.meshFacingCache) && (this.api.setFacingTolerance(XX, 0), this.nextFacing.add(XX)), null === (RX = this.alsoVisit) || void 0 === RX || RX.call(this, XX, CX))
-         }
+       constructor(CC, DC) {
+         var lC, AC, KC, LC;
+         let vC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         this.sources = CC, this.onFailure = DC, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.grey … [truncated]
```

#### 18. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L87-L93` → after: `L153-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L153-L154) · [Before (L87-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L87-L93)

```diff
-       Id() {
-         const {
-           api: XX
-         } = this, RX = this.nextFacing;
-         XX.forEachEntity(this.visit);
-         for (const CX of this.facing) RX.has(CX) || XX.setFacingTolerance(CX, null);
-         this.facing.clear(), this.nextFacing = this.facing, this.facing = RX
+       get waiting() {
+         return this.ready.length
```

#### 19. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L95-L97` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L156-L157) · [Before (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L95-L97)

```diff
-       dispose() {
-         for (const XX of this.facing) this.api.setFacingTolerance(XX, null);
-         this.facing.clear(), this.meshFacingCache.clear()
+       get inFlight() {
+         return this.loading.size
```

#### 20. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L99-L187` → after: `L159-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L159-L160) · [Before (L99-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L99-L187)

```diff
-     }
-   },
-   40056: (XX, RX, CX) => {
-     CX.r(RX), CX.d(RX, {
-       default: () => Fo
-     });
-     const fX = "island";
-     var aX = CX(40062);
- 
-     function nX(XX, RX, CX) {
-       const nX = "local" === RX,
-         oX = XX.background,
-         iX = RX => oX ? (0, aX.b)(RX[0] - XX.mapOrigin[0], RX[2] - XX.mapOrigin[2], oX.bounds) : [50, 50],
-         LX = (XX.insideDungeon ? [] : XX.landmarks).map((XX => {
-           var RX, fX;
-           return {
- ... (73 more removed lines; see GitHub link above)
+       glbWritten(CC, DC) {
+         this.glbWrittenImages.set(CC, wC(DC))
```

#### 21. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L189-L244` → after: `L162-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L162-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L162-L191) · [Before (L189-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L189-L244)

```diff
-     }
- 
-     function AX(XX) {
-       const RX = new Set;
-       return XX.flatMap((CX => CX.connections.flatMap((fX => {
-         const aX = XX.find((XX => XX.id === fX)),
-           nX = [CX.id, fX].sort().join("|");
-         return !aX || RX.has(nX) ? [] : (RX.add(nX), [{
-           id: `${CX.id}-${fX}`,
-           start: CX.position,
-           end: aX.position,
-           explored: CX.visited && aX.visited
-         }])
-       }))))
-     }
-     var oX = CX(40073);
- ... (40 more removed lines; see GitHub link above)
+       glbTaken(CC, DC) {
+         const lC = this.glbWrittenImages.get(CC);
+         this.glbWrittenImages.delete(CC), DC && this.setGlbImages(CC, void 0 !== lC && lC.length > 0 ? lC : void 0)
+       }
+       setGlbImages(CC, DC) {
+         var lC;
+         this.glbTakenCount.set(CC, (null !== (lC = this.glbTakenCount.get(CC)) && void 0 !== lC ? lC : 0) + 1), void 0 === DC ? this.glbImages.delete(CC) : this.glbImages.set(CC, DC);
+         const oC = [];
+         for (const {
+             key: aC
+           }
+           of this.loading.values()) aC.kind === bC.Glb && aC.word === CC && oC.push(aC);
+         for (let aC = this.ready.length - 1; aC >= 0; aC--) {
+           const {
+             key: DC,
+             id: lC
+ ... (14 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L248-L252` → after: `L201-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L201-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L201-L208) · [Before (L248-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L248-L252)

```diff
-       getEntities() {
-         return this.entities
-       }
-       setTranslator(XX) {
-         this.translate = XX, this.emit()
+       reload(CC, DC) {
+         const lC = lC => CC.includes(lC.kind) && (void 0 === DC || DC(lC)),
+           oC = new Map;
+         for (const aC of this.answered.values()) lC(aC) && oC.set(iC(aC), aC);
+         for (const [aC, {
+             key: PC
+           }] of this.loading) lC(PC) && oC.set(aC, PC);
+         this.loadAgain(oC.values())
```

#### 23. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L254-L270` → after: `L210-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L210-L211) · [Before (L254-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L254-L270)

```diff
-       ld(XX) {
-         var RX;
-         if (!this.vG)
-           if ("entities" !== XX.kind)
-             if ("open" !== XX.kind) {
-               var CX, fX;
-               if ("snapshot" === XX.kind)(null === (CX = XX.snapshot) || void 0 === CX ? void 0 : CX.zoneId) !== (null === (fX = this.map) || void 0 === fX ? void 0 : fX.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = XX.snapshot, !this.map && this.open && thi … [truncated]
-               else if ("travelQueued" === XX.kind) {
-                 var aX;
-                 XX.requestId === (null === (aX = this.pending) || void 0 === aX ? void 0 : aX.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
-               } else if (XX.requestId === (null === (RX = this.pending) || void 0 === RX ? void 0 : RX.requestId)) {
-                 var nX;
-                 this.pending = null, this.feedbackKey = null !== (nX = XX.errorKey) && void 0 !== nX ? nX : "", null === XX.errorKey && this.close()
-               }
-               this.emit()
-             } else this.show();
- ... (1 more removed lines; see GitHub link above)
+       loadAgain(CC) {
+         for (const DC of CC) this.loading.delete(iC(DC)), this.want(DC)
```

#### 24. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L272-L273` → after: `L213-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L213-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L213-L218) · [Before (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L272-L273)

```diff
-       Id() {
-         this.pending && this.now() >= this.pending.expiresAt && (this.pending = null, this.feedbackKey = "skyblockGame:mapTravelTimeout", this.emit())
+       drain(CC) {
+         if (null !== CC)
+           for (; this.ready.length > 0;) {
+             if (!CC(AC, 0, this.ready[0].record)) return;
+             this.ready.shift()
+           }
```

#### 25. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L276` → after: `L221-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L221-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L221-L249) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L276)

```diff
-         this.map = null, this.pending = null, super.dispose()
+         this.uQ = !0, this.loading.clear(), this.ready.length = 0;
+         for (const CC of this.answered.keys()) this.release(CC);
+         this.answered.clear()
+       }
+       want(CC) {
+         const DC = iC(CC);
+         if (this.loading.has(DC)) return;
+         const lC = {
+           key: CC
+         };
+         this.loading.set(DC, lC), this.loadKey(CC).then((oC => {
+           this.uQ || this.loading.get(DC) !== lC ? this.release(oC.id) : (this.loading.delete(DC), this.answered.set(oC.id, CC), this.ready.push({
+             record: RC(CC, hC, oC),
+             key: CC,
+             id: oC.id
+           }))
+ ... (13 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L278-L279` → after: `L251-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L251-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L251-L277) · [Before (L278-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L278-L279)

```diff
-       isEnabled() {
-         return null !== this.map
+       async loadKey(CC) {
+         switch (CC.kind) {
+           case bC.Glb:
+             return this.load(await this.glbImage(CC), "none");
+           case bC.LifeformAtlas:
+             return this.load(XC(await this.sources.lifeformAtlasUrl(CC.word), CC), "none", !0);
+           case bC.ArmourAtlas:
+             return this.load(XC(await this.sources.armourAtlasUrl(), CC), "none");
+           case bC.Cape:
+             return this.load(XC(await this.sources.capeUrl(CC.word), CC), "none");
+           case bC.AttachmentImage:
+             return this.load(XC(await this.sources.attachmentImageUrl(CC.word), CC), "none");
+           case bC.GroupAtlas:
+             return this.load(XC(await this.sources.groupAtlasUrl(CC.word), CC), "none");
+           case bC.BlockImage:
+             return this.load(XC(await this.sources.blockImageUrl(CC.word), CC), "none");
+ ... (11 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L281-L289` → after: `L279-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L279-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L279-L292) · [Before (L281-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L281-L289)

```diff
-       buildSnapshot() {
-         return {
-           presentation: this.map ? nX(this.map, this.tab, this.translate) : null,
-           enabled: this.isEnabled(),
-           open: this.open,
-           tab: this.tab,
-           map: this.map,
-           pending: null !== this.pending,
-           feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
+       async glbImage(CC) {
+         var DC;
+         let lC = this.glbImages.get(CC.word);
+         if (void 0 === lC) {
+           const DC = this.glbTakenCount.get(CC.word),
+             oC = XC(await this.sources.glbUrl(CC.word), CC);
+           try {
+             lC = wC(await this.fetchFile(oC))
+           } catch (aC) {
+             throw new PC.d("fetch", oC, {
+               cause: aC
+             })
+           }
+           this.glbTakenCount.get(CC.word) === DC && this.glbImages.set(CC.word, lC)
```

#### 28. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L293-L294` → after: `L301-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L301-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L301-L309) · [Before (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L293-L294)

```diff
-     var dX = CX(395);
-     const hX = 67.5 * Math.PI / 180;
+ 
+     function iC(CC) {
+       let {
+         kind: DC,
+         index: lC,
+         word: oC
+       } = CC;
+       return `${DC}:${lC}:${oC}`
+     }
```

#### 29. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L297-L311` → after: `L312-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L312-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L312-L315) · [Before (L297-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L297-L311)

```diff
-       const CX = Math.abs(XX);
-       if (CX > hX || RX.trackHalfWidth <= 0) return null;
-       const fX = RX.trackHalfWidth,
-         aX = RX.screenHalfWidth / (RX.tanHalfFovX * Math.max(.5, Math.cos(RX.pitch))),
-         nX = Math.min(Math.atan(.6 * fX / aX), .75 * hX),
-         AX = aX * Math.tan(nX);
-       let oX;
-       if (CX <= nX) oX = aX * Math.tan(CX);
-       else {
-         const XX = hX - nX,
-           RX = Math.max(0, aX * XX / (Math.cos(nX) ** 2 * (fX - AX)) - 1),
-           iX = (CX - nX) / XX;
-         oX = AX + (fX - AX) * (1 + RX) * iX / (1 + RX * iX)
-       }
-       return 50 + Math.sign(XX) * oX * 50 / fX
+       if (null === CC) throw new PC.d("fetch", `no URL for image ${iC(DC)}`, {
+         cause: null
+       });
+       return CC
```

#### 30. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L313-L315` → after: `L317-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L317-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L317-L363) · [Before (L313-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L313-L315)

```diff
-     class GX {
-       constructor(XX, RX) {
-         this.map = XX, this.visited = RX, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = RX ? "landmarks" : "unknownLandmarks"
+ 
+     function RC(CC, DC, lC) {
+       var oC, aC, PC;
+       const AC = new Uint8Array(16),
+         KC = new DataView(AC.buffer);
+       return KC.setUint8(0, CC.kind), KC.setUint8(1, CC.index), KC.setUint8(2, DC), KC.setUint32(4, CC.word, !0), KC.setUint32(8, null !== (oC = null === lC || void 0 === lC ? void 0 : lC.id) && void 0 !== oC ? oC : 0, !0), KC.setUint16(12, Math.min(null !== (aC = null === lC ||  … [truncated]
+     }
+     const EC = 1179937895,
+       xC = 1313821514,
+       nC = 5130562;
+ 
+     function wC(CC) {
+       var DC;
+       const lC = new DataView(CC.buffer, CC.byteOffset, CC.byteLength);
+       if (CC.byteLength < 20 || lC.getUint32(0, !0) !== EC || lC.getUint32(16, !0) !== xC) return [];
+       let oC, aC = 20 + lC.getUint32(12, !0);
+ ... (31 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L317-L327` → after: `L365-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L365-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L365-L370) · [Before (L317-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L317-L327)

```diff
-       getPoints() {
-         const XX = this.map.getSnapshot().map;
-         return !XX || XX.insideDungeon ? [] : XX.landmarks.filter((XX => XX.visited === this.visited)).map((XX => {
-           var RX, CX;
-           return {
-             id: `landmark:${XX.id}`,
-             position: XX.position,
-             icon: null !== (RX = XX.icon) && void 0 !== RX ? RX : "unknown",
-             nameKey: null !== (CX = XX.nameKey) && void 0 !== CX ? CX : "skyblockGame:compassUnknown",
-             kind: this.visited ? "landmark" : "unknown"
-           }
+       get current() {
+         return void 0 === this.session ? this.page : this.session
+       }
+       setPageFiles(CC) {
+         this.change((() => {
+           this.page = CC
```

#### 32. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L330-L333` → after: `L373-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L373-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L373-L378) · [Before (L330-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L330-L333)

```diff
-     }
-     class NX {
-       constructor(XX, RX, CX, fX) {
-         this.map = XX, this.kind = RX, this.position = CX, this.alive = fX, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = RX, this.range = "enemy" === RX ? 48 : 64, this.limit = 12
+       setSessionFiles(CC) {
+         const DC = void 0 !== this.session && void 0 === CC;
+         if (this.change((() => {
+             this.session = CC
+           })), DC)
+           for (const lC of [...this.pageListeners]) lC()
```

#### 33. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L335-L336` → after: `L380-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L380-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L380-L381) · [Before (L335-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L335-L336)

```diff
-       iW(XX) {
-         if ("enemy" !== this.kind || this.alive(XX.cC)) return this.position(XX.cC)
+       showsPage() {
+         return void 0 === this.session
```

#### 34. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L338-L352` → after: `L383-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L383-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L383-L385) · [Before (L338-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L338-L352)

```diff
-       getPoints() {
-         const XX = [];
-         for (const fX of this.map.getEntities()) {
-           if (fX.kind !== this.kind || "enemy" === this.kind && !this.alive(fX.compassEntityId)) continue;
-           const aX = this.position(fX.compassEntityId);
-           var RX, CX;
-           if (aX) XX.push({
-             id: `${this.kind}:${fX.compassEntityId}`,
-             cC: fX.compassEntityId,
-             kind: this.kind,
-             icon: null !== (RX = fX.icon) && void 0 !== RX ? RX : fX.npcSkin ? `npc_${fX.npcSkin}` : this.kind,
-             displayName: fX.displayName,
-             position: aX,
-             nameKey: null !== (CX = fX.nameKey) && void 0 !== CX ? CX : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
-           })
+       onPageShown(CC) {
+         return this.pageListeners.add(CC), () => {
+           this.pageListeners.delete(CC)
```

#### 35. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L356-L359` → after: `L388-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L388-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L388-L389) · [Before (L356-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L356-L359)

```diff
-     }
-     class eX {
-       constructor(XX) {
-         this.map = XX, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
+       setFollower(CC) {
+         this.follower = CC, this.startFollower()
```

#### 36. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L361-L373` → after: `L391-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L391-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L391-L394) · [Before (L361-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L361-L373)

```diff
-       getPoints() {
-         const XX = this.map.getSnapshot().map;
-         return !XX || XX.insideDungeon ? [] : XX.portals.map((XX => {
-           var RX;
-           return {
-             id: "portal:" + XX.id,
-             kind: "portal",
-             position: XX.position,
-             nameKey: null !== (RX = XX.nameKey) && void 0 !== RX ? RX : "skyblockGame:compassUnvisitedZone",
-             icon: XX.visited ? "dungeons" === XX.destination ? "portal_orange" : "portal" : "unknown",
-             colour: XX.colour
-           }
-         }))
+       wanted() {
+         this.isWanted = !0;
+         for (const CC of [...this.wantedListeners]) CC();
+         this.startFollower()
```

#### 37. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L375-L378` → after: `L396-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L396-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L396-L399) · [Before (L375-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L375-L378)

```diff
-     }
-     class bX {
-       constructor(XX) {
-         this.target = XX, this.id = "quest", this.enabled = !0, this.range = 1 / 0, this.limit = 1
+       onWanted(CC) {
+         return this.wantedListeners.add(CC), () => {
+           this.wantedListeners.delete(CC)
+         }
```

#### 38. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L380-L388` → after: `L401-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L401-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L401-L404) · [Before (L380-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L380-L388)

```diff
-       getPoints() {
-         const XX = this.target();
-         return XX ? [{
-           id: "quest",
-           kind: "quest",
-           icon: "quest",
-           position: XX.position,
-           nameKey: XX.nameKey
-         }] : []
+       onChange(CC) {
+         return this.listeners.add(CC), () => {
+           this.listeners.delete(CC)
+         }
```

#### 39. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L390` → after: `L406-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L406-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L406-L417) · [Before (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L390)

```diff
-     }
+       startFollower() {
+         const CC = this.follower;
+         this.isWanted && null !== CC && (this.follower = null, CC((() => {
+           this.follower = CC
+         })))
+       }
+       change(CC) {
+         const DC = this.current;
+         if (CC(), this.current !== DC)
+           for (const lC of this.listeners) lC()
+       }
+     };
```

#### 40. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L392-L395` → after: `L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L419) · [Before (L392-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L392-L395)

```diff
-     function QX(XX, RX, CX) {
-       let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : XX.position;
-       const aX = fX[0] - RX[0],
-         nX = fX[2] - RX[2];
+     function AC(CC, DC) {
```

#### 41. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L398-L400` → after: `L422-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L422-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L422-L435) · [Before (L398-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L398-L400)

```diff
-         position: fX,
-         offset: dX.e.computeShortestRotation(CX, (0, dX.Wb)([aX, 0, nX])),
-         distance: Math.hypot(aX, fX[1] - RX[1], nX)
+         armourAtlasUrl: () => {
+           var lC, oC;
+           return null !== (lC = null === (oC = DC()) || void 0 === oC ? void 0 : oC.armourAtlasUrl()) && void 0 !== lC ? lC : CC.armourAtlasUrl()
+         },
+         lifeformAtlasUrl: lC => LC(DC(), (CC => CC.LIFEFORM_ATLAS_PATHS[lC]), (() => CC.lifeformAtlasUrl(lC))),
+         groupAtlasUrl: lC => LC(DC(), (CC => CC.GROUP_ATLAS_PATHS[lC]), (() => CC.groupAtlasUrl(lC))),
+         particleItemUrl: oC => vC(DC(), (async () => {
+           const CC = await lC.e(46).then((() => lC(55497))).catch((() => null));
+           return (null === CC || void 0 === CC ? void 0 : CC.particleItemSprite(oC)) || null
+         }), (() => CC.particleItemUrl(oC))),
+         blockImageUrl: lC => vC(DC(), (async () => {
+           var CC, DC;
+           return null !== (CC = null === (DC = await KC()) || void 0 === DC ? void 0 : DC.blockImageName(lC)) && void 0 !== CC ? CC : null
+         }), (() => CC.blockImageUrl(lC)))
```

#### 42. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L405-L417` → after: `L439-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L439-L440) · [Before (L405-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L405-L417)

```diff
-     function uX(XX, RX) {
-       var CX;
-       return (null === (CX = TX) || void 0 === CX ? void 0 : CX.locale) !== RX && (TX = {
-         locale: RX,
-         near: new Intl.NumberFormat(RX, {
-           minimumFractionDigits: 1,
-           maximumFractionDigits: 1
-         }),
-         far: new Intl.NumberFormat(RX, {
-           minimumFractionDigits: 0,
-           maximumFractionDigits: 0
-         })
-       }), (XX < 10 ? TX.near : TX.far).format(XX)
+     function KC() {
+       return (0, aC.r)().catch((() => null))
```

#### 43. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L419-L460` → after: `L442-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L442-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L442-L471) · [Before (L419-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L419-L460)

```diff
-     class jX {
-       constructor() {
-         this.providers = new Map, this.candidates = [], this.refreshAt = 0
-       }
-       register(XX) {
-         return this.providers.set(XX.id, XX), this.refreshAt = 0, () => {
-           this.providers.get(XX.id) === XX && (this.providers.delete(XX.id), this.refreshAt = 0)
-         }
-       }
-       frame(XX, RX, CX) {
-         if (CX >= this.refreshAt) {
-           this.refreshAt = CX + 200, this.candidates = [];
-           for (const RX of this.providers.values()) {
-             if (!RX.enabled) continue;
-             const CX = RX.getPoints().map((RX => {
-               const CX = RX.position;
- ... (26 more removed lines; see GitHub link above)
+ 
+     function LC(CC, DC, lC) {
+       return vC(CC, (async () => {
+         var CC;
+         const lC = await KC(),
+           oC = null === lC ? null : DC(lC),
+           aC = null !== (CC = null === oC || void 0 === oC ? void 0 : oC.slice(oC.lastIndexOf("/") + 1)) && void 0 !== CC ? CC : null;
+         return "Player_Atlas" === aC ? null : aC
+       }), lC)
+     }
+     async function vC(CC, DC, lC) {
+       if (null !== CC) {
+         const lC = await DC(),
+           oC = null === lC ? null : CC.textureUrl(lC);
+         if (null !== oC) return oC
+       }
+ ... (14 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L462-L466` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L473) · [Before (L462-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L462-L466)

```diff
-         return fX
-       }
-       dispose() {
-         this.providers.clear(), this.candidates = []
-       }
+       }))
```

#### 45. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L468-L501` → after: `L475-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L475-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L475-L483) · [Before (L468-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L468-L501)

```diff
-     var SX = CX(3490),
-       zX = CX(58);
-     const WX = [{
-         dailyRewardCoins: 1e3,
-         dailyRewardItems: []
-       }, {
-         dailyRewardCoins: 3e3,
-         dailyRewardItems: []
-       }, {
-         dailyRewardCoins: 4e3,
-         dailyRewardItems: []
-       }, {
-         dailyRewardCoins: 5500,
-         dailyRewardItems: []
-       }, {
-         dailyRewardCoins: 7e3,
- ... (18 more removed lines; see GitHub link above)
+   },
+   43231: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => oC,
+       f: () => KC,
+       h: () => aC,
+       l: () => PC
+     });
+     const oC = 1e3;
```

#### 46. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L503-L504` → after: `L485-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L485-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L485-L488) · [Before (L503-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L503-L504)

```diff
-     function JX(XX) {
-       return XX >= ZX ? 1 : XX + 1
+     function aC() {
+       LC((() => {
+         window.location.reload()
+       }))
```

#### 47. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L520-L531` → after: `L491-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L491-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L491-L492) · [Before (L520-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L520-L531)

```diff
-     function MX(XX) {
-       let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-       const CX = Math.max(0, Math.floor(XX)),
-         fX = Math.floor(CX % 1e3 / 100),
-         aX = Math.floor(CX / 1e3),
-         nX = aX % 60,
-         AX = Math.floor(aX / 60),
-         oX = AX % 60,
-         iX = Math.floor(AX / 60),
-         LX = XX => XX < 10 ? `0${XX}` : String(XX),
-         cX = RX ? `.${fX}` : "";
-       return iX > 0 ? `${iX}:${LX(oX)}:${LX(nX)}${cX}` : `${oX}:${LX(nX)}${cX}`
+     function PC() {
+       return new Promise((() => {}))
```

#### 48. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L598-L600` → after: `L495-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L495-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L495-L498) · [Before (L598-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L598-L600)

```diff
-     function lX(XX, RX) {
-       const CX = Math.floor(5 * XX / (2 * RX + 1));
-       return Math.min(4, Math.max(0, CX))
+     function AC(CC) {
+       LC((() => {
+         window.location.replace(CC(window.location.href))
+       }))
```

#### 49. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L611` → after: `L502-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L502-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L502-L509) · [Before (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L611)

```diff
-       return Math.max(0, XX)
+       Promise.resolve().then((() => lC(137))).then((DC => {
+         let {
+           currentUrl: lC
+         } = DC;
+         AC((() => lC.mergeSearchParamsInto(CC)))
+       }), (() => {
+         AC((() => CC))
+       }))
```

#### 50. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L615` → after: `L513-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L513-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L513-L572) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L615)

```diff
-       return 1 + .01 * gX(XX)
+       null !== window.onbeforeunload ? Promise.resolve().then((() => lC(2004))).then((DC => {
+         let {
+           prepareForUnloadWithoutConfirmation: lC
+         } = DC;
+         try {
+           lC()
+         } catch (oC) {
+           console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", oC), window.onbeforeunload = null
+         }
+         CC()
+       }), (() => {
+         window.onbeforeunload = null, CC()
+       })) : CC()
+     }
+   },
+   43202: (CC, DC, lC) => {
+ ... (44 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L619` → after: `L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L576) · [Before (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L619)

```diff
-       return 1 + .005 * gX(XX)
+       CC && (KC = !0)
```

#### 52. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L622-L623` → after: `L579-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L579-L580) · [Before (L622-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L622-L623)

```diff
-     function rX(XX) {
-       return 1 + .005 * gX(XX)
+     function hC() {
+       return KC
```

#### 53. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L627` → after: `L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L584) · [Before (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L627)

```diff
-       return .01 * gX(XX)
+       AC = CC
```

#### 54. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L630-L631` → after: `L587-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L587-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L587-L588) · [Before (L630-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L630-L631)

```diff
-     function RR(XX) {
-       return 150 / (150 + gX(XX))
+     function QC() {
+       return PC > 0
```

#### 55. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L635` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L592) · [Before (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L635)

```diff
-       return 1 + .002 * gX(XX)
+       return !(PC > 0 && (AC || CC - LC < 1e3 / oC - aC)) && (LC = CC, !0)
```

#### 56. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L639` → after: `L596-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L596-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L596-L598) · [Before (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L639)

```diff
-       return Math.round(10 * XX) / 10
+       return vC.push(CC), () => {
+         vC = vC.filter((DC => DC !== CC))
+       }
```

#### 57. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L642-L664` → after: `L601-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L601-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L601-L634) · [Before (L642-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L642-L664)

```diff
-     function aR(XX, RX) {
-       switch (XX) {
-         case "foraging":
-           return {
-             translationKey: "skyblockGame:foragingBenefit", percent: fR(100 * (tX(RX) - 1))
-           };
-         case "combat":
-           return {
-             translationKey: "skyblockGame:combatBenefit", percent: fR(100 * (EX(RX) - 1))
-           };
-         case "mining":
-           return {
-             translationKey: "skyblockGame:miningBenefit", percent: fR(100 * (rX(RX) - 1))
-           };
-         case "farming":
-           return {
- ... (7 more removed lines; see GitHub link above)
+     function iC() {
+       if (0 === vC.length) return;
+       const CC = vC;
+       vC = [];
+       for (const lC of CC) try {
+         lC()
+       } catch (DC) {
+         console.warn("[bloxd-previews] an after-draw callback threw", DC)
+       }
+     }
+   },
+   43240: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => nC,
+       h: () => hC,
+       j: () => RC,
+ ... (18 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L666` → after: `L636-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L636-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L636-L638) · [Before (L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L666)

```diff
-             translationKey: "skyblockGame:explorationBenefit", percent: fR(100 * (CR(RX) - 1))
+             sampleCount: CC.antiAliasing ? 4 : 1,
+             n: (0, AC.x)(CC.pixelScale, DC),
+             pixelated: (0, AC.w)(CC.pixelSmoothing)
```

#### 59. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L668` → after: `L640-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L640-L641) · [Before (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L668)

```diff
-       }
+         }(aC.e.get("clientEscMenuOptions"), DC);
+       return lC.sampleCount > 1 && (0, LC.c)() && (lC.sampleCount = 1), lC.n = null !== (CC = (0, LC.k)()) && void 0 !== CC ? CC : lC.n, oC.k.includes((0, bC.getSoftwareRenderer)()) && (lC.sampleCount = 1, lC.n = Math.max(lC.n, (0, AC.x)(cC.s.pixelScale, DC))), lC
```

#### 60. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L671-L672` → after: `L648-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L648-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L648-L649) · [Before (L671-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L671-L672)

```diff
-     function nR(XX) {
-       return "farming" === XX ? 200 : 100
+     function iC() {
+       for (const CC of rC) CC()
```

#### 61. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L675-L686` → after: `L652-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L652-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L652-L655) · [Before (L675-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L675-L686)

```diff
-     function AR(XX, RX) {
-       if (!Number.isSafeInteger(XX) || XX < 0) throw new Error("Skill XP must be a non-negative safe integer");
-       const CX = nR(RX),
-         fX = XX => function(XX, RX) {
-           return nR(XX) * RX * (RX + 1) / 2
-         }(RX, XX);
-       let aX = Math.min(OX, Math.floor((Math.sqrt(8 * XX / CX + 1) - 1) / 2));
-       return aX < OX && fX(aX + 1) <= XX ? aX++ : fX(aX) > XX && aX--, {
-         totalXp: XX,
-         level: aX,
-         xpIntoLevel: XX - fX(aX),
-         xpForNextLevel: aX === OX ? null : CX * (aX + 1)
+     function XC() {
+       if (null === kC) {
+         const CC = document.createElement("div");
+         CC.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", CC.setAttribute("aria-hidden", "true"), document.body.append(CC), QC = CC, kC = new AC.c(CC, iC)
```

#### 62. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L692` → after: `L661-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L661-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L661-L663) · [Before (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L692)

```diff
-       return oR.has(XX)
+       const DC = (0, AC.m)(),
+         [lC, oC] = XC().size(DC);
+       return (0, AC.h)(lC, oC, DC, CC.n)
```

#### 63. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L697-L9291` → after: `L667-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L667-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L667-L672) · [Before (L697-L9291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L697-L9291)

```diff
-       return LR.has(XX)
-     }
-     new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato  … [truncated]
-     const dR = {
-         "Maple Log": 10,
-         "Pine Log": 10,
-         "Plum Log": 10,
-         "Cedar Log": 10,
-         "Aspen Log": 10,
-         "Jungle Log": 10,
-         "Palm Log": 10,
-         "Pear Log": 10,
-         "Cherry Log": 10,
-         "Spectral Log": 10,
-         "Mango Log": 10
-       },
- ... (8579 more removed lines; see GitHub link above)
+       var DC, lC, oC, aC;
+       const PC = (0, AC.m)(),
+         [LC, vC] = XC().size(PC);
+       if (LC <= 0 || vC <= 0) return null;
+       const bC = (0, AC.h)(LC, vC, PC, hC().n);
+       return (0, AC.f)(CC, bC), CC.style.left = `${null!==(DC=null===(lC=yC)||void 0===lC?void 0:lC.rect.left)&&void 0!==DC?DC:0}px`, CC.style.top = `${null!==(oC=null===(aC=yC)||void 0===aC?void 0:aC.rect.top)&&void 0!==oC?oC:0}px`, (0, KC.fb)(CC.style, yC), bC
```

#### 64. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L9295-L9354` → after: `L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L676) · [Before (L9295-L9354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L9295-L9354)

```diff
-       var RX;
-       let {
-         controller: CX
-       } = XX;
-       const {
-         selectedLanguage: fX
-       } = (0, ca.E)(), aX = fX.code;
-       (0, zX.useEffect)((() => {
-         CX.setTranslator(((XX, RX) => (0, ca.z)(aX, XX, RX)), aX, ((XX, RX) => (0, ca.r)(aX, XX, RX)))
-       }), [CX, aX]);
-       const nX = (0, da.d)(LX, CX.map.getSnapshot()),
-         {
-           openInGameMenuName: AX
-         } = (0, aa.n)(["openInGameMenuName"]);
-       return (0, ha.jsxs)(ha.Fragment, {
-         children: [(0, ha.jsx)(MA, {
- ... (44 more removed lines; see GitHub link above)
+       yC = CC, XC(), (0, KC.Y)(QC.style, CC, ""), iC()
```

#### 65. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L9357-L9399` → after: `L679-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L679-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L679-L680) · [Before (L9357-L9399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L9357-L9399)

```diff
-     function oo(XX) {
-       let {
-         controller: RX
-       } = XX;
-       return (0, ha.jsxs)(ha.Fragment, {
-         children: [(0, ha.jsx)(Va, {
-           controller: RX.map,
-           navigation: RX.navigation
-         }), (0, ha.jsx)(Fa, {
-           controller: RX.skills,
-           surface: "menu"
-         }), (0, ha.jsx)(la, {
-           controller: RX.quests,
-           surface: "menu"
-         }), (0, ha.jsx)(zn, {
-           controller: RX.dungeons
- ... (27 more removed lines; see GitHub link above)
+     function nC(CC, DC) {
+       CC.style.imageRendering = (0, AC.K)(DC.pixelated)
```

#### 66. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L9405-L9488` → after: `L684-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L684-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L684-L691) · [Before (L9405-L9488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L9405-L9488)

```diff
-       const CX = [{
-         sound: "rpgKnifeSlice1",
-         beat: xC,
-         lead: 260,
-         volume: .5,
-         rate: 1
-       }, {
-         sound: "sweep6",
-         beat: xC,
-         lead: 140,
-         volume: .35,
-         rate: .85
-       }, {
-         sound: "rpgMetalPot1",
-         beat: xC,
-         lead: 100,
- ... (68 more removed lines; see GitHub link above)
+       const lC = (0, PC.j)("appManagerUpdated|clientEscMenuOptions", (() => {
+           nC(CC, hC()), DC()
+         })),
+         oC = (0, LC.w)(DC),
+         aC = (0, vC.k)(DC);
+       return XC(), rC.add(DC), () => {
+         lC(), oC(), aC(), rC.delete(DC)
+       }
```

#### 67. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L9490` → after: `L693-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L693-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L693-L700) · [Before (L9490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L9490)

```diff
-     class ho {
+   },
+   43311: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => PC
+     });
+     var oC = lC(43319),
+       aC = lC(43307);
+     const PC = new class {
```

#### 68. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L9492-L9508` → after: `L702-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L702-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L702-L703) · [Before (L9492-L9508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L9492-L9508)

```diff
-         this.deps = XX, this.pending = new Map, this.localHook = null
-       }
-       hookWaiting(XX, RX) {
-         this.pending.delete(XX);
-         const CX = this.deps.now();
-         if (null === RX) {
-           var fX;
-           if ((null === (fX = this.localHook) || void 0 === fX ? void 0 : fX.hookId) === XX) {
-             const XX = CX >= this.localHook.biteAtMs - 300;
-             this.localHook = null, this.deps.onLocalWaitEnded(XX)
-           }
-           return
-         }
-         const aX = CX + RX;
-         this.settle(XX, aX) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(XX, {
-           untilMs: CX + 1e3,
- ... (1 more removed lines; see GitHub link above)
+         this.pack = CC, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, CC.onWanted((() => {
+           this.release()
```

#### 69. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L9511-L9524` → after: `L706-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L706-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L706-L711) · [Before (L9511-L9524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L9511-L9524)

```diff
-       getLocalHook() {
-         var XX, RX;
-         return null !== (XX = null === (RX = this.localHook) || void 0 === RX ? void 0 : RX.hookId) && void 0 !== XX ? XX : null
-       }
-       afterRender() {
-         if (0 === this.pending.size) return;
-         const XX = this.deps.now();
-         for (const [RX, {
-             untilMs: CX,
-             biteAtMs: fX
-           }] of this.pending)(this.settle(RX, fX) || XX > CX) && this.pending.delete(RX)
-       }
-       dispose() {
-         this.pending.clear(), this.localHook = null
+       setGame(CC) {
+         if (void 0 === CC && null !== this.hold) return void(this.endedWhileHeld = !0);
+         this.hold = null, this.endedWhileHeld = !1;
+         const DC = this.inGame();
+         if (this.game = CC, this.update(), this.inGame() !== DC)
+           for (const lC of this.gameListeners) lC()
```

#### 70. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L9526-L9537` → after: `L713-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L713-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L713-L714) · [Before (L9526-L9537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L9526-L9537)

```diff
-       settle(XX, RX) {
-         const CX = this.deps.getLineOwner(XX);
-         if (null === CX) return !1;
-         if (!this.deps.isLocalPlayer(CX)) return !0;
-         if (this.localHook = {
-             hookId: XX,
-             biteAtMs: RX
-           }, !this.deps.isHushWaiting()) {
-           const [RX, CX] = this.deps.getHookPosition(XX);
-           this.deps.onCastLanded(RX, CX)
-         }
-         return this.deps.onLocalHookSettled(), !0
+       inGame() {
+         return void 0 !== this.game
```

#### 71. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L9539-L9561` → after: `L716-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L716-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L716-L718) · [Before (L9539-L9561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L9539-L9561)

```diff
-     }
-     var Po = CX(3047);
-     const Go = {
-         0: [15],
-         1: [40, 60, 40],
-         2: [40, 60, 40, 60, 60],
-         3: [30, 50, 30, 50, 90]
-       },
-       No = {
-         1: {
-           count: 24,
-           rise: 2.5,
-           colour: [79, 237, 237]
-         },
-         2: {
-           count: 40,
- ... (7 more removed lines; see GitHub link above)
+       onGameChange(CC) {
+         return this.gameListeners.add(CC), () => {
+           this.gameListeners.delete(CC)
```

#### 72. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L9587-L9632` → after: `L721-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L721-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L721-L724) · [Before (L9587-L9632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L9587-L9632)

```diff
-       burstAtHook() {
-         const XX = this.tell,
-           RX = this.deps.getLocalHookPosition();
-         null === XX || XX.burst || null === RX || (XX.burst = !0, this.deps.playParticles(function(XX, RX) {
-           let [CX, fX, aX] = RX;
-           const {
-             count: nX,
-             rise: AX,
-             colour: oX
-           } = No[XX], [iX, LX, cX] = oX;
-           return {
-             texture: "glint",
-             pos1: [CX - .3, fX, aX - .3],
-             pos2: [CX + .3, fX + .2, aX + .3],
-             dir1: [-.6, AX, -.6],
-             dir2: [.6, 1.4 * AX, .6],
- ... (30 more removed lines; see GitHub link above)
+       unwantedLeave(CC) {
+         CC && void 0 !== this.game ? this.hold = {
+           game: this.game
+         } : this.release()
```

#### 73. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L9634-L9643` → after: `L726-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L726-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L726-L727) · [Before (L9634-L9643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L9634-L9643)

```diff
-     }
-     var bo = CX(1335),
-       Qo = CX(2148),
-       To = CX(34),
-       uo = CX(40242),
-       jo = CX(210);
-     const So = jo.d.Nb * jo.d.playerEyeToHeightRatio;
-     class zo {
-       constructor(XX) {
-         this.host = XX, this.lava = [], this.loop = null, this.nextUpdateAt = 0
+       rejoinHold() {
+         return this.hold
```

#### 74. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L9645-L9646` → after: `L729-L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L729-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L729-L730) · [Before (L9645-L9646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L9645-L9646)

```diff
-       ld(XX) {
-         this.lava = XX, this.nextUpdateAt = 0
+       releaseHold(CC) {
+         null !== CC && CC === this.hold && this.release()
```

#### 75. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L9648-L9657` → after: `L732-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L732-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L732-L735) · [Before (L9648-L9657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L9648-L9657)

```diff
-       Id() {
-         var XX;
-         const RX = this.host.now();
-         if (RX < this.nextUpdateAt) return;
-         this.nextUpdateAt = RX + 250;
-         const CX = this.host.playerPosition(),
-           fX = CX && this.findNearest([CX[0], CX[1] + So, CX[2]]);
-         if (!fX || fX.distance >= 40) return void this.stop();
-         const aX = .5 * Math.min(1, (40 - fX.distance) / 8);
-         this.loop ? this.loop.setRelativeVolume(aX) : this.loop = this.host.play("lavaFlow", aX, fX.position, 40 + So, 9, !0), null === (XX = this.loop) || void 0 === XX || XX.setPosition(fX.position)
+       release() {
+         if (null === this.hold) return;
+         const CC = this.endedWhileHeld;
+         this.hold = null, this.endedWhileHeld = !1, CC && this.setGame(void 0)
```

#### 76. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L9659-L9660` → after: `L737-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L737-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L737-L738) · [Before (L9659-L9660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L9659-L9660)

```diff
-       dispose() {
-         this.stop(), this.lava = []
+       setSettled(CC) {
+         this.settle = CC, this.update()
```

#### 77. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L9662-L9664` → after: `L740-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L740-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L740-L741) · [Before (L9662-L9664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L9662-L9664)

```diff
-       stop() {
-         var XX;
-         null === (XX = this.loop) || void 0 === XX || XX.stop(), this.loop = null
+       update() {
+         void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, oC.b)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
```

#### 78. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L9666-L9679` → after: `L743-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L743-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L743-L760) · [Before (L9666-L9679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L9666-L9679)

```diff
-       findNearest(XX) {
-         let RX = -1,
-           CX = 1 / 0;
-         for (let fX = 0; fX < this.lava.length; fX += 3) {
-           const aX = this.lava[fX] - XX[0],
-             nX = this.lava[fX + 1] - XX[1],
-             AX = this.lava[fX + 2] - XX[2],
-             oX = aX * aX + nX * nX + AX * AX;
-           oX < CX && (CX = oX, RX = fX)
-         }
-         return RX < 0 ? null : {
-           position: [this.lava[RX], this.lava[RX + 1], this.lava[RX + 2]],
-           distance: Math.sqrt(CX)
-         }
+     }(aC.d)
+   },
+   43301: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => KC,
+       g: () => rC,
+       j: () => LC,
+       l: () => EC,
+       o: () => RC,
+       p: () => xC
+     });
+     var oC = lC(2571);
+     const aC = 8388608,
+       PC = 1e3,
+       AC = 3e4;
+     class KC extends Error {
+ ... (2 more added lines; see GitHub link above)
```

#### 79. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L9682-L9743` → after: `L763-L775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L763-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L763-L775) · [Before (L9682-L9743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L9682-L9743)

```diff
-     var Wo = CX(2122),
-       Zo = CX(40251);
-     const Jo = {
-       "Grey Portal": "Gray"
-     };
-     for (const xo of dX.ed) Jo[`${xo} Portal`] = xo;
-     const po = Object.keys(Jo),
-       Bo = Object.fromEntries(po.map((XX => [XX, (0, dX.hb)(dX.T[`${(0,dX.df)(Jo[XX])}Team`])])));
-     Object.fromEntries(po.map((XX => [XX, dX.T[`${(0,dX.df)(Jo[XX])}UiText`]])));
-     class Vo {
-       constructor(XX, RX) {
-         this.presentation = XX, this.portal = RX, this.unlocked = void 0
-       }
-       ld(XX) {
-         const RX = !1 === this.unlocked && XX;
-         this.unlocked = XX, this.Id();
- ... (46 more removed lines; see GitHub link above)
+     async function LC(CC) {
+       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oC.R,
+         lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
+       return bC(await vC(CC, DC), "string" === typeof CC ? CC : null, lC)
+     }
+     async function vC(CC, DC) {
+       if ("string" !== typeof CC) return CC;
+       try {
+         return await DC(CC)
+       } catch (lC) {
+         throw new KC("fetch", CC, {
+           cause: lC
+         })
```

#### 80. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L9746-L9902` → after: `L778-L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L778-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L778-L781) · [Before (L9746-L9902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L9746-L9902)

```diff
-     var Mo = CX(40108);
-     CX(40091);
-     const Uo = {
-         farming_1: {
-           raises: XX => "NPC" === XX.type && "chef" === XX.variation,
-           rise: .4
-         },
-         fishing_1: {
-           raises: XX => "Draugr Warper" === XX.type,
-           rise: .4
-         }
-       },
-       Fo = (XX, RX, CX, aX) => {
-         let {
-           localPlayerId: nX
-         } = aX;
- ... (141 more removed lines; see GitHub link above)
+     async function bC(CC, DC, lC) {
+       try {
+         const DC = new Blob([CC.slice()], {
+           type: "image/png"
```

#### 81. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L9904-L10228` → after: `L783-L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L783-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L783-L791) · [Before (L9904-L10228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L9904-L10228)

```diff
-         let oX, iX, cX, hX, PX, QX, TX, uX, jX, WX, JX, BX, VX, MX, FX = null;
-         const mX = Uo[null !== CX && void 0 !== CX ? CX : ""],
-           qX = (XX, RX) => {
-             null !== mX && void 0 !== mX && mX.raises(RX) && MX.setNametagOffset(XX, mX.rise)
-           },
-           lX = new eo({
-             getLocalHookPosition: () => {
-               const XX = sX.getLocalHook();
-               return null !== XX && MX.checkValid(XX) ? MX.iW(XX) : null
-             },
-             playParticles: XX => {
-               MX.playParticleEffect(XX)
-             },
-             vibrate: XX => {
-               HX.f.play("fishBite", XX)
-             },
- ... (309 more removed lines; see GitHub link above)
+         return await createImageBitmap(DC, {
+           premultiplyAlpha: "none",
+           colorSpaceConversion: "none",
+           imageOrientation: lC
+         })
+       } catch (oC) {
+         throw new KC("decode", null !== DC && void 0 !== DC ? DC : `${CC.byteLength} bytes`, {
+           cause: oC
+         })
```

#### 82. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L10230-L10257` → after: `L793-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L793-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L793-L806) · [Before (L10230-L10257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L10230-L10257)

```diff
-   },
-   40071: (XX, RX, CX) => {
-     CX.d(RX, {
-       e: () => nX,
-       g: () => aX
-     });
-     var fX = CX(395);
-     const aX = (0, fX.Wb)([0, 0, -1]),
-       nX = [{
-         name: "S",
-         bearing: (0, fX.Wb)([0, 0, 1])
-       }, {
-         name: "E",
-         bearing: (0, fX.Wb)([-1, 0, 0])
-       }, {
-         name: "N",
- ... (12 more removed lines; see GitHub link above)
+     }
+     let cC = null;
+     const hC = new Map;
+     let kC = 1;
+     const QC = new Map;
+ 
+     function rC(CC) {
+       var DC;
+       if (cC = CC, null !== CC) {
+         null === (DC = CC.WaC) || void 0 === DC || DC.call(CC, XC);
+         for (const [DC, lC] of hC) yC(CC, DC, lC);
+         hC.clear()
+       }
+     }
```

#### 83. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L10260` → after: `L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L809) · [Before (L10260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L10260)

```diff
-       return [100 * (CX.mapMaxX - XX) / (CX.mapMaxX - CX.mapMinX), 100 * (RX - CX.mapMinZ) / (CX.mapMaxZ - CX.mapMinZ)]
+       QC.has(DC) && void 0 !== CC.gaC ? CC.gaC(DC, lC) : CC.maC(DC, lC)
```

#### 84. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L10263-L10268` → after: `L812-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L812-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L812-L813) · [Before (L10263-L10268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L10263-L10268)

```diff
-     function nX(XX, RX, CX, nX) {
-       const [AX, oX] = aX(XX, RX, nX), iX = fX.g - CX;
-       return {
-         rotation: iX,
-         transform: `rotate(${iX}rad) translate(-${AX}%, -${oX}%)`
-       }
+     function iC(CC, DC) {
+       cC ? yC(cC, CC, DC) : hC.set(CC, DC)
```

#### 85. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L10298-L10299` → after: `L817-L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L817-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L817-L824) · [Before (L10298-L10299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L10298-L10299)

```diff
-       var RX = nX(XX);
-       return CX(RX)
+       const DC = QC.get(CC);
+       void 0 === DC || DC.decoding || (DC.decoding = !0, bC(DC.bytes, DC.url, DC.orientation).then((lC => {
+         DC.decoding = !1, QC.get(CC) === DC ? (DC.failures = 0, iC(CC, lC)) : lC.close()
+       }), (lC => {
+         DC.decoding = !1, DC.failures++, 1 === DC.failures && console.warn(`shellImages: decoding image ${CC} again failed; trying again until it decodes`, lC), setTimeout((() => {
+           XC(CC)
+         }), Math.min(PC * 2 ** (DC.failures - 1), AC))
+       })))
```

#### 86. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L10303-L10305` → after: `L828-L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L828-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L828-L852) · [Before (L10303-L10305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L10303-L10305)

```diff
-       if (!CX.o(fX, XX)) {
-         var RX = new Error("Cannot find module '" + XX + "'");
-         throw RX.code = "MODULE_NOT_FOUND", RX
+       const DC = kC++;
+       return iC(DC, CC), DC
+     }
+     async function EC(CC) {
+       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oC.R,
+         lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none",
+         PC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const AC = "string" === typeof CC ? CC : null,
+         KC = await vC(CC, DC),
+         LC = await bC(KC, AC, lC),
+         {
+           width: cC,
+           height: hC
+         } = LC,
+         rC = kC++;
+       return PC && cC * hC * 4 >= aC && QC.set(rC, {
+ ... (9 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L10309-L10329` → after: `L855-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L855-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L855-L862) · [Before (L10309-L10329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L10309-L10329)

```diff
-     aX.keys = function() {
-       return Object.keys(fX)
-     }, aX.resolve = nX, XX.exports = aX, aX.id = 40127
-   },
-   40130: (XX, RX, CX) => {
-     XX.exports = CX.p + "static/media/combat_1.72ac23641446e4f80923.png"
-   },
-   40136: (XX, RX, CX) => {
-     XX.exports = CX.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
-   },
-   40142: (XX, RX, CX) => {
-     XX.exports = CX.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
-   },
-   40150: (XX, RX, CX) => {
-     XX.exports = CX.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
-   },
- ... (5 more removed lines; see GitHub link above)
+ 
+     function xC(CC) {
+       var DC;
+       QC.delete(CC);
+       const lC = hC.get(CC);
+       if (lC) return lC.close(), void hC.delete(CC);
+       null === (DC = cC) || void 0 === DC || DC.zaC(CC)
+     }
```

#### 88. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L10331-L10332` → after: `L864-L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L864-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L864-L865) · [Before (L10331-L10332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L10331-L10332)

```diff
-   40168: (XX, RX, CX) => {
-     XX.exports = CX.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
+   43200: (CC, DC, lC) => {
+     CC.exports = lC.p + "static/media/bloxd_wasm_models_bg.d9e08f72658a5b7cb846.wasm"
```

#### 89. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L10334-L10335` → after: `L867-L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L867-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L867-L868) · [Before (L10334-L10335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L10334-L10335)

```diff
-   40174: (XX, RX, CX) => {
-     XX.exports = CX.p + "static/media/hub.2531ead8f8a327f34b1c.png"
+   43198: (CC, DC, lC) => {
+     CC.exports = lC.p + "static/media/bloxd_wasm_workers_bg.1fb5aa1e79253b53d805.wasm"
```

#### 90. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L10337-L10338` → after: `L870-L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L870-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L870-L871) · [Before (L10337-L10338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L10337-L10338)

```diff
-   40177: (XX, RX, CX) => {
-     XX.exports = CX.p + "static/media/island.205bb9973a65f87b60a3.png"
+   40065: CC => {
+     CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
```

#### 91. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L10340-L10341` → after: `L873-L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L873-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L873-L874) · [Before (L10340-L10341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L10340-L10341)

```diff
-   40181: (XX, RX, CX) => {
-     XX.exports = CX.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
+   40059: CC => {
+     CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
```

#### 92. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L10343-L10344` → after: `L876-L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L876-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L876-L877) · [Before (L10343-L10344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L10343-L10344)

```diff
-   40187: (XX, RX, CX) => {
-     XX.exports = CX.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
+   40073: CC => {
+     CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
```

#### 93. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L10346-L10347` → after: `L879-L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L879-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L879-L880) · [Before (L10346-L10347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L10346-L10347)

```diff
-   40196: (XX, RX, CX) => {
-     XX.exports = CX.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
+   40056: CC => {
+     CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
```

#### 94. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L10349-L10350` → after: `L882-L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L882-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L882-L883) · [Before (L10349-L10350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L10349-L10350)

```diff
-   40199: (XX, RX, CX) => {
-     XX.exports = CX.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
+   40063: CC => {
+     CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
```

#### 95. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L10352-L10353` → after: `L885-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L885-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/249.js#L885-L901) · [Before (L10352-L10353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/249.js#L10352-L10353)

```diff
-   40207: (XX, RX, CX) => {
-     XX.exports = CX.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
+   43191: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => aC,
+       f: () => oC
+     });
+     const oC = {
+       name: "bloxd_wasm_workers",
+       url: function() {
+         return new lC.U(lC(43198))
+       }
+     };
+     const aC = {
+       name: "bloxd_wasm_models",
+       url: function() {
+         return new lC.U(lC(43200))
+       }
+ ... (1 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/250.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/250.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977)

#### 1. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/250.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/250.js#L4-L6)

```diff
-   37794: (XX, RX, CX) => {
-     CX.r(RX), CX.d(RX, {
-       default: () => WX
+   38148: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => KC,
+       e: () => AC
```

#### 2. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L8-L48` → after: `L9-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L9-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/250.js#L9-L31) · [Before (L8-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/250.js#L8-L48)

```diff
-     var fX = CX(1189),
-       aX = CX.n(fX),
-       nX = CX(1676),
-       AX = CX(1180),
-       oX = CX(879),
-       iX = CX(1275),
-       LX = CX(1590),
-       cX = CX(1665),
-       dX = CX(4797),
-       hX = CX(1482),
-       PX = CX(4726),
-       GX = CX(3695),
-       NX = CX(1373);
-     const eX = 2;
- 
-     function bX(XX) {
- ... (25 more removed lines; see GitHub link above)
+     var oC = lC(4747);
+     let aC = null,
+       PC = null;
+ 
+     function AC() {
+       return PC ??= lC.e(248).then((() => lC(38025))).then((CC => {
+         let {
+           ITEM_SPRITES: DC,
+           ITEM_SPRITES_WITHOUT_FILE: lC,
+           ITEM_FILES_WITHOUT_SPRITE: PC
+         } = CC;
+         aC = function(CC, DC, lC) {
+           const aC = new Set,
+             PC = (0, oC.x)(DC);
+           let AC = 0;
+           for (const [oC, KC] of CC.entries()) oC === PC[AC] ? AC++ : aC.add(KC);
+ ... (7 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L52-L128` → after: `L35-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L35-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/250.js#L35-L116) · [Before (L52-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/250.js#L52-L128)

```diff
-       var RX;
-       let {
-         category: CX,
-         title: fX,
-         tintColour: aX,
-         layout: nX,
-         games: AX,
-         landscape: oX = !1
-       } = XX;
-       const {
-         followsLeader: iX
-       } = (0, GX.i)(), LX = null !== (RX = null === AX || void 0 === AX ? void 0 : AX.slice(0, nX.gameCount)) && void 0 !== RX ? RX : [], dX = {
-         "--custom-game-place-tint": aX
-       };
-       return (0, NX.jsxs)("div", {
-         className: "CustomGamePlacePanel AnimFadeIn",
- ... (61 more removed lines; see GitHub link above)
+       var DC, lC;
+       return null !== (DC = null === (lC = aC) || void 0 === lC ? void 0 : lC.has(CC)) && void 0 !== DC && DC
+     }
+   },
+   38135: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => bC,
+       i: () => LC,
+       j: () => KC,
+       n: () => vC
+     });
+     var oC = lC(2223);
+     let aC = null,
+       PC = 0;
+     const AC = new Set;
+ 
+ ... (66 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L130-L132` → after: `L118-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L118-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/250.js#L118-L123) · [Before (L130-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/250.js#L130-L132)

```diff
-         section1: {
-           gameCount: 4,
-           columnCount: 2
+         icon: AC.b,
+         mainRGB: "transparent",
+         chatTag: [],
+         nameTag: {
+           iconRGB: "#f38ab6",
+           iconShadowRGB: "black"
```

#### 5. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L134-L148` → after: `L125-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L125-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/250.js#L125-L203) · [Before (L134-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/250.js#L134-L148)

```diff
-         section2: {
-           gameCount: 6,
-           columnCount: 6
-         },
-         section3: {
-           gameCount: 8,
-           columnCount: 4
-         },
-         section4: {
-           gameCount: 6,
-           columnCount: 3
-         },
-         section5: {
-           gameCount: 3,
-           columnCount: 1
+         visible: !0
+       };
+ 
+     function yC(CC) {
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
+ ... (63 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L150-L152` → after: `L205-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L205-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/250.js#L205-L393) · [Before (L150-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/250.js#L150-L152)

```diff
-         section6: {
-           gameCount: 8,
-           columnCount: 4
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
+ ... (173 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L155` → after: `L432-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L432-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/250.js#L432-L604) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/250.js#L155)

```diff
-     var zX = CX(1200);
+       let oC = 0;
+       for (const PC of CC) oC = Math.max(oC, yC(PC));
+       const aC = [];
+       let AC = rC(void 0, CC[0]);
+       for (let PC = 0; PC < CC.length; PC++) {
+         const oC = AC;
+         AC += iC(CC[PC], DC, lC), AC += rC(CC[PC], CC[PC + 1]), aC.push({
+           x: oC,
+           width: AC - oC
+         })
+       }
+       return {
+         width: AC,
+         height: oC + PC.VERTICAL_PADDING,
+         sizes: aC
+       }
+ ... (157 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L159-L171` → after: `L680-L957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L680-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/250.js#L680-L957) · [Before (L159-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/250.js#L159-L171)

```diff
-       const {
-         t: RX
-       } = (0, iX.E)(), CX = (0, nX.x)(), fX = (0, zX.i)(), hX = (0, dX.e)({
-         refresh: !0
-       }), PX = CX.customGamePlace;
-       if (!(0, AX.k)(PX)) return (0, NX.jsx)(cX.NavigatePreserveSearch, {
-         to: "/"
-       });
-       const GX = oX.c[PX],
-         eX = AX.d[PX],
-         bX = null !== (XX = null === hX || void 0 === hX ? void 0 : hX[PX]) && void 0 !== XX ? XX : null,
-         QX = [];
-       for (let aX = 0; aX < eX.length; aX++) {
+       const aC = lC ? `${CC}#${lC.join(",")}` : CC,
+         PC = zC.get(aC);
+       if (PC) return PC.image;
+       const AC = {
+         image: null !== (oC = YC.get(aC)) && void 0 !== oC ? oC : null
+       };
+       return zC.set(aC, AC), DC().then((async CC => {
+         if (null === CC) return null;
+         const DC = new Image;
+         DC.crossOrigin = "anonymous", DC.src = CC, await DC.decode();
+         const oC = await createImageBitmap(DC);
+         if (!lC) return oC;
+         try {
+           return function(CC, DC) {
+             let [lC, oC, aC] = DC;
+             const PC = (0, vC.g)(CC.width, CC.height),
+ ... (262 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L173-L183` → after: `L959-L980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L959-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/250.js#L959-L980) · [Before (L173-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/250.js#L173-L183)

```diff
-         const XX = jX[aX];
-         if (!XX) continue;
-         const CX = eX[aX];
-         QX.push({
-           id: CX.id,
-           category: CX.category,
-           title: RX(CX.displayTranslationKey),
-           tintColour: CX.tintColour,
-           layout: SX[XX],
-           games: null !== (WX = null === bX || void 0 === bX ? void 0 : bX[CX.id]) && void 0 !== WX ? WX : null
-         })
+         DC && (lC = DC.canvas, TC.map((CC => JC(CC, lC))))
+       }))
+     }
+     let MC = rC.y;
+ 
+     function IC() {
+       jC.clear(), SC.clear()
+     }
+ 
+     function eC(CC, DC) {
+       const lC = CC.get(DC);
+       return void 0 !== lC && (CC.delete(DC), CC.set(DC, lC)), lC
+     }
+ 
+     function qC(CC, DC, lC) {
+       CC.set(DC, lC), CC.size > XC && CC.delete(CC.keys().next().value)
+ ... (6 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L185-L190` → after: `L982-L995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L982-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/250.js#L982-L995) · [Before (L185-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/250.js#L185-L190)

```diff
-       return (0, NX.jsxs)("div", {
-         className: "CustomGamePlaceContainer AnimFadeIn",
-         children: [(0, NX.jsx)("div", {
-           className: "BackgroundImage",
-           style: {
-             backgroundImage: `url(/textures/games/${PX}/${GX.largePicture}.png)`
+       if (CC === yC.MultilineText) {
+         var aC;
+         const CC = JSON.parse(DC),
+           oC = JSON.stringify(null !== (aC = CC.box) && void 0 !== aC ? aC : null),
+           PC = "number" === typeof CC.shown ? CC.shown : null;
+         let AC = eC(SC, oC);
+         void 0 === AC && (AC = KC(CC.box, lC, wC), qC(SC, oC, AC));
+         const LC = null === PC ? null : Math.min(Math.max(0, Math.floor(PC)), AC.chars),
+           vC = AC;
+         return {
+           width: vC.width,
+           height: vC.height,
+           draw: CC => {
+             vC.draw(CC, LC)
```

#### 11. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L192-L213` → after: `L997-L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L997-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/250.js#L997-L1104) · [Before (L192-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/250.js#L192-L213)

```diff
-         }), (0, NX.jsx)("h1", {
-           className: "VisuallyHidden",
-           children: RX(GX.title)
-         }), (0, NX.jsx)("div", {
-           className: "CustomGamePlaceHeaderContainer",
-           children: (0, NX.jsx)(LX.b, {
-             onClick: () => (0, cX.navigatePreserveSearch)("/"),
-             children: RX("homePage:backToGames")
-           })
-         }), !fX && (0, NX.jsx)(uX, {
-           categories: QX
-         }), fX && (0, NX.jsx)("div", {
-           className: aX()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
-           children: QX.map((XX => (0, NX.jsx)(TX, {
-             category: XX.category,
-             title: XX.title,
- ... (6 more removed lines; see GitHub link above)
+         }
+       }
+       if (CC === yC.Board) return function(CC, DC) {
+         var lC;
+         if (!DC.canSeePlayerWrittenText) return null;
+         const {
+           shared: aC,
+           w: PC = 0,
+           h: AC = 0
+         } = CC, KC = !PC;
+         let LC;
+         if (KC) {
+           var kC, QC;
+           LC = null !== (kC = null === aC || void 0 === aC || null === (QC = aC.text) || void 0 === QC ? void 0 : QC.toString()) && void 0 !== kC ? kC : ""
+         } else {
+           if ("string" !== typeof(null === aC || void 0 === aC ? void 0 : aC.text)) return null;
+ ... (92 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/251.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/251.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b)

#### 1. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/251.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/251.js#L4)

```diff
-   37805: (XX, RX, CX) => {
+   38121: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L9-L10` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/251.js#L354) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/251.js#L9-L10)

```diff
-       j: () => iX,
-       k: () => TX
+       j: () => ZC
```

#### 3. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L12-L33` → after: `L356-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L356-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/251.js#L356-L556) · [Before (L12-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/251.js#L12-L33)

```diff
-     var fX = CX(691),
-       aX = CX(1939),
-       nX = CX(5538);
-     class AX {
-       constructor(XX, RX) {
-         this.width = XX, this.dh = RX, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(XX * RX)
-       }
-       push(XX) {
-         let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const CX = this.data,
-           fX = this.next * this.width;
-         for (let aX = 0; aX < this.width; aX++) CX[fX + aX] = XX[RX + aX];
-         this.next = (this.next + 1) % this.dh, this.size = Math.min(this.size + 1, this.dh)
-       }
-       rows() {
-         let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
- ... (6 more removed lines; see GitHub link above)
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
+ ... (185 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L35-L359` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/251.js#L558) · [Before (L35-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/251.js#L35-L359)

```diff
-         return CX
-       }
-       lines() {
-         return this.rows().map((XX => XX.join(",")))
-       }
-     }
-     const oX = 10,
-       iX = {
-         idle: 0,
-         Td: 1,
-         YF: 2,
-         Xx: 3,
-         Fe: 4
-       },
-       LX = {
-         none: 0,
- ... (309 more removed lines; see GitHub link above)
+       return PC.join("\n")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/252.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/252.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f)

#### 1. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/252.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/252.js#L2)

```diff
- export const ids = [252, 611];
+ export const ids = [252];
```

#### 2. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/252.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/252.js#L4-L6)

```diff
-   45481: (XX, RX, CX) => {
-     CX.r(RX), CX.d(RX, {
-       CharacterCustomisationUI: () => NR
+   41939: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => oC,
+       c: () => aC
```

#### 3. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L8-L50` → after: `L9-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/252.js#L9-L14) · [Before (L8-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/252.js#L8-L50)

```diff
-     var fX = CX(58),
-       aX = CX(3059),
-       nX = CX(4721),
-       AX = CX(4707),
-       oX = CX(1213),
-       iX = CX(1216),
-       LX = CX(1189),
-       cX = CX.n(LX),
-       dX = CX(1329),
-       hX = CX(663),
-       PX = CX(658),
-       GX = CX(1275),
-       NX = CX(3191),
-       eX = CX(1717),
-       bX = CX(3643),
-       QX = CX(38134),
- ... (27 more removed lines; see GitHub link above)
+     const oC = "The world isn't loaded, so no blocks can be seen.",
+       aC = "The world isn't loaded, so nothing in it can be seen."
+   },
+   41204: (CC, DC, lC) => {
+     function oC(CC) {
+       return !(!CC.lobbyLeaderboardInfo && !CC.lobbyManage)
```

#### 4. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L52-L115` → after: `L16-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L16-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/252.js#L16-L30) · [Before (L52-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/252.js#L52-L115)

```diff
-     class MX extends JX.e {
-       constructor() {
-         let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new VX;
-         super("saved outfits", (async RX => {
-           const CX = XX.isFor(RX.whamm),
-             fX = new Map(XX.slots),
-             aX = await pX.b.getSavedOutfits(RX);
-           return CX ? XX.overlay(aX, fX) : aX
-         })), this.unsaved = XX, this.started = !1, this.sending = !1
-       }
-       ensureLoaded() {
-         if (this.started) {
-           if (!this.getState().failed) return
-         } else this.started = !0, this.watchAccount();
-         this.refresh()
-       }
- ... (48 more removed lines; see GitHub link above)
+     lC.d(DC, {
+       d: () => oC
+     })
+   },
+   38862: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => aC,
+       e: () => oC
+     });
+     const oC = 3,
+       aC = {
+         recording: !1,
+         clipping: !1,
+         hasClipBuffer: !1,
+         seconds: 0
```

#### 5. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L117-L134` → after: `L32-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L32-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/252.js#L32-L38) · [Before (L117-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/252.js#L117-L134)

```diff
-     }
-     const UX = new MX;
-     var FX = CX(45487),
-       xX = CX(1711),
-       yX = CX(3305),
-       kX = CX(4131),
-       mX = CX(4305),
-       vX = CX(3248),
-       KX = CX(1482);
-     CX(35535), CX(4314);
-     Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
-     var qX = CX(3228),
-       lX = CX(4327),
-       YX = CX(4329),
-       DX = CX(1517),
-       IX = CX(3374),
- ... (2 more removed lines; see GitHub link above)
+   },
+   38868: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => PC,
+       i: () => aC
+     });
+     let oC = () => null;
```

#### 6. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L137-L229` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/252.js#L41) · [Before (L137-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/252.js#L137-L229)

```diff
-       let {
-         wornOutfit: RX,
-         onApply: CX,
-         onOverwrite: aX,
-         onDelete: nX
-       } = XX;
-       const {
-         t: AX
-       } = (0, GX.E)(), {
-         accountId: iX,
-         data: LX
-       } = (0, JX.j)(UX, !1), {
-         userContext: dX
-       } = (0, oX.e)();
-       async function hX(XX, RX) {
-         const CX = await wX.NotificationProvider.showPromptPopup({
- ... (77 more removed lines; see GitHub link above)
+       oC = CC
```

#### 7. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L234-L239` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/252.js#L44-L45) · [Before (L234-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/252.js#L234-L239)

```diff
-     function EX() {
-       (0, zX.p)({
-         mode: "self",
-         source: "characterCustomisation",
-         openItem: "superRank"
-       })
+     function PC(CC, DC) {
+       return oC(CC, DC)
```

#### 8. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L243-L324` → after: `L64-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L64-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/252.js#L64-L66) · [Before (L243-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/252.js#L243-L324)

```diff
-       let {
-         Aa: RX,
-         oa: CX,
-         missingRanks: fX,
-         playerRanks: aX,
-         canBuy: nX,
-         closePopup: AX
-       } = XX;
-       const {
-         t: oX
-       } = (0, GX.E)(), iX = (0, WX.p)(Date.now()), LX = PX.q.find((XX => aX.includes(XX.rank))), cX = oX((void 0 === LX ? iX : (0, WX.j)(LX.id)).nameKey), {
-         title: dX,
-         subtitle: NX,
-         textOpts: eX,
-         soldRankUnlocks: bX
-       } = function(XX, RX, CX, fX) {
- ... (66 more removed lines; see GitHub link above)
+       var DC, lC;
+       const oC = (0, PC.h)();
+       return oC ? null === (DC = (0, aC.b)(oC.api, CC[0], CC[1], CC[2])) || void 0 === DC || null === (lC = DC.persisted) || void 0 === lC ? void 0 : lC.shared : void 0
```

#### 9. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L328` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/252.js#L70) · [Before (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/252.js#L328)

```diff
-       return xX.p.find((RX => (0, xX.f)(RX) === XX))
+       return `${CC[0]},${CC[1]},${CC[2]}`
```

#### 10. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L331-L335` → after: `L76-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/252.js#L76-L77) · [Before (L331-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/252.js#L331-L335)

```diff
-     function fR(XX, RX, CX) {
-       var fX;
-       if (!XR(XX, RX, CX)) return null;
-       const aX = (0, NX.j)(XX, RX).cosmeticPack;
-       return xX.s.includes(aX) ? aX : null !== (fX = (0, yX.d)(XX, RX).find((XX => xX.s.includes(XX)))) && void 0 !== fX ? fX : null
+     function rC() {
+       return QC
```

#### 11. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L338-L366` → after: `L80-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L80-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/252.js#L80-L91) · [Before (L338-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/252.js#L338-L366)

```diff
-     function aR(XX, RX, CX) {
-       const fX = function(XX, RX) {
-           for (const [fX, aX] of Object.entries(eX.b)) {
-             var CX;
-             if (!(0, QX.d)(aX.cosmetics, XX) || !RR(aX.cosmetics, RX)) continue;
-             const nX = null !== (CX = CR(fX)) && void 0 !== CX ? CX : aX.cosmeticPack;
-             if (Object.entries(aX.cosmetics).every((XX => {
-                 let [CX, fX] = XX;
-                 return !XR(CX, fX, RX) || (0, yX.b)(nX, CX, fX)
-               })) && xX.s.includes(nX)) return nX
-           }
-           return null
-         }(RX, CX),
-         aX = null === fX ? [] : [{
-           kind: "characters",
-           pack: fX
- ... (13 more removed lines; see GitHub link above)
+     function yC(CC) {
+       const DC = null !== kC && kC.key === cC(CC.pos) ? kC.type : null;
+       if (null === DC) return CC;
+       let lC = null;
+       if ("Iron" === DC) {
+         const {
+           cachedPasskey: DC,
+           ...oC
+         } = iC(CC.pos);
+         lC = {
+           qA: null !== DC && void 0 !== DC ? DC : [0, 0, 0, 0],
+           ...oC
```

#### 12. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L369` → after: `L94-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L94-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/252.js#L94-L98) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/252.js#L369)

```diff
-       return aX
+       return {
+         ...CC,
+         type: DC,
+         ironChest: lC
+       }
```

#### 13. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L391-L399` → after: `L102-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L102-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/252.js#L102-L162) · [Before (L391-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/252.js#L391-L399)

```diff
-       let {
-         gets: RX
-       } = XX;
-       const {
-         t: CX
-       } = (0, GX.E)();
-       return (0, HX.jsx)("div", {
-         className: "CharCustomisationGetTriedOn",
-         children: RX.map((XX => {
+       const DC = bC(CC),
+         lC = null === DC || void 0 === DC ? void 0 : DC.ownerDbId,
+         oC = function(CC) {
+           var DC;
+           let lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bC(CC);
+           const oC = cC(CC),
+             aC = hC.get(oC);
+           return aC ? aC.lastOpened < (null !== (DC = null === lC || void 0 === lC ? void 0 : lC.passkeyLastUpdated) && void 0 !== DC ? DC : 0) ? (hC.delete(oC), null) : [...aC.qA] : null
+         }(CC, DC);
+       return void 0 === lC ? {
+         cachedPasskey: oC
+       } : {
+         ownerDbId: lC,
+         cachedPasskey: oC
+       }
+     }(0, vC.m)(AC.b, (CC => {
+ ... (45 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L401-L402` → after: `L164-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L164-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/252.js#L164-L167) · [Before (L401-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/252.js#L401-L402)

```diff
-             kind: RX,
-             pack: fX
+             pos: lC,
+             text: oC,
+             hK: aC,
+             textSize: AC
```

#### 15. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L404-L419` → after: `L169-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L169-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/252.js#L169-L215) · [Before (L404-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/252.js#L404-L419)

```diff
-           return (0, HX.jsxs)(SX.n, {
-             className: "CharCustomisationGetPiece",
-             onClick: () => {
-               (0, kX.k)(fX, "triedOnGet")
-             },
-             children: [(0, HX.jsx)(KX.c, {
-               name: "store"
-             }), "characters" === RX ? CX("homePage:getPack", {
-               name: (0, nR.h)(fX)
-             }) : CX(AR[RX])]
-           }, RX + fX)
-         }))
-       })
-     }
-     var iR = CX(3631),
-       LR = CX(3639);
+           null === (DC = (0, PC.h)()) || void 0 === DC || DC.send(KC.b.UpdateBoard, (0, KC.R)({
+             bK: lC,
+             cK: oC,
+             hK: aC,
+             kK: AC
+           }))
+         },
+         writeBook(CC) {
+           var DC;
+           let {
+             pages: lC,
+             title: oC,
+             published: aC
+           } = CC;
+           null === (DC = (0, PC.h)()) || void 0 === DC || DC.send(KC.b.UpdateBook, (0, KC.U)({
+             XA: lC,
+ ... (31 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L421-L422` → after: `L217-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L217-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/252.js#L217-L220) · [Before (L421-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/252.js#L421-L422)

```diff
-     function cR(XX, RX, CX) {
-       return null !== XX && !(0, iR.e)(LR.d, RX, CX, XX.collected, XX.ownedPacks)
+     function AC() {
+       var CC;
+       const DC = null === (CC = (0, PC.h)()) || void 0 === CC ? void 0 : CC.api.localId;
+       return void 0 === DC || DC === oC.Uc ? null : String(DC)
```

#### 17. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L426-L432` → after: `L224-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L224-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/252.js#L224-L234) · [Before (L426-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/252.js#L426-L432)

```diff
-       let {
-         locked: RX,
-         children: CX
-       } = XX;
-       return RX ? (0, HX.jsx)(hR, {
-         children: CX
-       }) : CX
+       const DC = (0, PC.h)();
+       if (null !== DC) return CC(DC);
+       let lC = null;
+       const oC = (0, aC.s)((() => {
+         const DC = (0, PC.h)();
+         null !== DC && null === lC && (oC(), lC = CC(DC))
+       }));
+       return () => {
+         var CC;
+         oC(), null === (CC = lC) || void 0 === CC || CC()
+       }
```

#### 18. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L435-L450` → after: `L237-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L237-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/252.js#L237-L251) · [Before (L435-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/252.js#L435-L450)

```diff
-     function hR(XX) {
-       var RX;
-       let {
-         children: CX
-       } = XX;
-       const {
-         t: fX
-       } = (0, GX.E)(), {
-         userContext: aX
-       } = (0, oX.e)(), nX = null !== (RX = aX.dailyDrop) && void 0 !== RX && RX.hidden ? fX("dailyDrop:lockedFromHidden") : fX("dailyDrop:lockedFrom");
-       return (0, HX.jsx)(DX.e, {
-         tooltipInner: (0, HX.jsx)(HX.Fragment, {
-           children: nX
-         }),
-         children: CX
-       })
+     function LC(CC, DC, lC) {
+       return {
+         current: () => {
+           const lC = (0, PC.h)();
+           return null === lC ? DC : CC(lC)()
+         },
+         watch: DC => KC((oC => {
+           const aC = CC(oC);
+           let PC = aC();
+           return DC(PC), lC((() => {
+             const CC = aC();
+             CC !== PC && (PC = CC, DC(CC))
+           }))
+         }))
+       }
```

#### 19. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L453-L484` → after: `L262-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L262-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/252.js#L262-L264) · [Before (L453-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/252.js#L453-L484)

```diff
-     function PR(XX) {
-       let {
-         pack: RX,
-         ownedPacks: CX,
-         showStoreLink: fX = !1,
-         children: aX
-       } = XX;
-       const {
-         t: nX
-       } = (0, GX.E)(), AX = xX.c[RX].purchasable && !CX.includes(RX) && xX.s.includes(RX), oX = kX.n[RX];
-       return (0, HX.jsxs)("div", {
-         className: cX()("CosmeticPackGroup", {
-           CosmeticPackGroupLocked: AX
-         }),
-         children: [oX && (0, HX.jsx)(oX, {}), (0, HX.jsxs)("div", {
-           className: "CosmeticPackGroupLabel",
- ... (16 more removed lines; see GitHub link above)
+     function AC() {
+       var CC, DC;
+       return null !== (CC = null === (DC = (0, oC.h)()) || void 0 === DC ? void 0 : DC.itemBridgeSources) && void 0 !== CC ? CC : PC.c
```

#### 20. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L488-L508` → after: `L268-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L268-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/252.js#L268-L273) · [Before (L488-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/252.js#L488-L508)

```diff
-       let {
-         equippedEmoteIds: RX,
-         ownedPacks: CX,
-         canBuy: fX,
-         onUpdateLoadout: aX,
-         onEmoteSelected: nX,
-         onEquipPreviewSkin: AX
-       } = XX;
-       const {
-         t: oX
-       } = (0, GX.E)(), iX = new Set(RX), LX = new Map, hX = Object.keys(NX.f.emote).sort(((XX, RX) => {
-         var CX, fX, aX, nX;
-         return (null !== (CX = null === (fX = (0, NX.j)("emote", XX)) || void 0 === fX ? void 0 : fX.clientIdx) && void 0 !== CX ? CX : 0) - (null !== (aX = null === (nX = (0, NX.j)("emote", RX)) || void 0 === nX ? void 0 : nX.clientIdx) && void 0 !== aX ? aX : 0)
-       })).filter((XX => {
-         const RX = (0, NX.k)("emote", XX),
-           aX = (0, yX.G)("emote", XX, CX);
- ... (5 more removed lines; see GitHub link above)
+       return {
+         current: () => AC().states[CC].current(),
+         watch: DC => (0, aC.g)((lC => {
+           const oC = lC.itemBridgeSources.states[CC];
+           return DC(oC.current()), oC.watch(DC)
+         }))
```

#### 21. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L625-L630` → after: `L277-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/252.js#L277-L279) · [Before (L625-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/252.js#L625-L630)

```diff
-       function QR() {
-         null !== eR.current && (clearTimeout(eR.current), eR.current = null);
-         const XX = bR.current;
-         null !== XX && (bR.current = null, (0, rX.b)(JX, [
-           ["emote", XX]
-         ]))
+     function LC(CC) {
+       return {
+         watch: DC => (0, aC.g)((lC => lC.itemBridgeSources.events[CC].watch(DC)))
```

#### 22. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L632-L649` → after: `L281-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L281-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/252.js#L281-L312) · [Before (L632-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/252.js#L632-L649)

```diff
- 
-       function TR(XX, RX, CX) {
-         var fX, aX, nX;
-         iR.current = {
-           ...iR.current,
-           [XX]: RX
-         }, BX(), CX && ((0, rX.b)(JX, [
-           [XX, RX]
-         ]), fR(null));
-         const AX = (0, NX.j)(XX, RX);
-         if (null !== AX && void 0 !== AX && AX.colourGroup && null !== (fX = xX.c[AX.cosmeticPack].colourGroups) && void 0 !== fX && null !== (aX = fX[AX.colourGroup]) && void 0 !== aX && aX.showSwatchSelector) {
-           const CX = (0, NX.h)(RX);
-           CX && IX((RX => ({
-             ...RX,
-             [`${AX.cosmeticPack}_${XX}_${AX.colourGroup}`]: parseInt(CX[1])
-           })))
- ... (2 more removed lines; see GitHub link above)
+     }
+     const vC = {
+       states: {
+         inventory: KC("inventory"),
+         hotbar: KC("hotbar"),
+         crafting: KC("crafting"),
+         heldItemAim: KC("heldItemAim")
+       },
+       events: {
+         hotbarSlotRequested: LC("hotbarSlotRequested"),
+         hotbarScrolled: LC("hotbarScrolled"),
+         numberKeyPressed: LC("numberKeyPressed"),
+         inventoryDropRequested: LC("inventoryDropRequested"),
+         chestToggled: LC("chestToggled"),
+         chestRefreshed: LC("chestRefreshed"),
+         inventorySynced: LC("inventorySynced"),
+ ... (16 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L652-L658` → after: `L323-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L323-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/252.js#L323-L326) · [Before (L652-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/252.js#L652-L658)

```diff
-       function uR(XX) {
-         kX((RX => {
-           const CX = {
-             ...RX
-           };
-           return delete CX[XX], CX
-         }))
+     function PC(CC) {
+       return {
+         current: () => CC,
+         watch: () => () => {}
```

#### 24. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L661-L734` → after: `L330-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L330-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/252.js#L330-L460) · [Before (L661-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/252.js#L661-L734)

```diff
-       function jR(XX, RX) {
-         let {
-           undoable: CX
-         } = RX;
-         Object.keys(MX).length > 0 && kX({});
-         const fX = function(XX, RX, CX, fX) {
-           return Object.entries(XX).filter((XX => {
-             let [aX, nX] = XX;
-             return RX[aX] !== nX && !XR(aX, nX, CX) && !fX(aX, nX)
-           }))
-         }(XX, iR.current, SR, ((XX, RX) => cR(zR, XX, RX)));
-         CX ? fX.length > 0 && fR({
-           kind: "worn",
-           outfit: (0, QX.g)(iR.current)
-         }) : fR(null);
-         for (const [aX, nX] of fX) TR(aX, nX, !1);
- ... (58 more removed lines; see GitHub link above)
+     function AC() {}
+     const KC = Object.freeze([0, 0, 0]),
+       LC = {
+         states: {
+           health: PC({
+             health: null,
+             maxHealth: null,
+             shield: null,
+             maxShield: null
+           }),
+           inventory: PC({
+             player: [],
+             chestOrCreative: [],
+             chest: null,
+             creative: !1,
+             selectedSlot: 0,
+ ... (115 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L736-L745` → after: `L462-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L462-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/252.js#L462-L558) · [Before (L736-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/252.js#L736-L745)

```diff
-           return new Set([...CX].filter((XX => fX.has(XX))))
-         }(TX, SR),
-         xR = new Map;
-       for (const [fX, aX] of MR) {
-         const XX = [],
-           RX = new Map;
-         for (const fX of aX) {
-           var yR, kR;
-           const CX = null !== (yR = null === (kR = (0, NX.j)(TX, fX)) || void 0 === kR ? void 0 : kR.colourGroup) && void 0 !== yR ? yR : null;
-           RX.has(CX) || (RX.set(CX, []), XX.push(CX)), RX.get(CX).push(fX)
+         },
+         commands: {
+           selectHotbarSlot: AC,
+           removeInventoryItem: () => !1,
+           swapInventorySlots: () => !1,
+           moveInventoryItem: () => !1,
+           quickMoveInventoryItem: () => null,
+           closeChest: AC,
+           setInventoryOpen: AC,
+           changeIronChestPasskey: AC,
+           dragReplayCamera: AC,
+           applyTemporaryThirdPerson: AC,
+           holdEmoteWheel: AC,
+           recordFlyingMiddleText: AC,
+           focusCrafting: AC,
+           craftRecipe: () => ({
+ ... (81 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1079-L1081` → after: `L562-L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L562-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/252.js#L562-L568) · [Before (L1079-L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/252.js#L1079-L1081)

```diff
-   45487: (XX, RX, CX) => {
-     CX.r(RX), CX.d(RX, {
-       CharacterPreview: () => PX
+   43107: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => jC,
+       d: () => uC,
+       f: () => SC,
+       h: () => wC,
+       l: () => xC
```

#### 27. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1083-L1089` → after: `L570-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L570-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/252.js#L570-L582) · [Before (L1083-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/252.js#L1083-L1089)

```diff
-     var fX = CX(58),
-       aX = CX(3886),
-       nX = CX(1329),
-       AX = CX(3643),
-       oX = CX(35535),
-       iX = CX(4841),
-       LX = CX(1373);
+     var oC = lC(41366),
+       aC = lC(1355),
+       PC = lC(2238),
+       AC = lC(2250),
+       KC = lC(4738),
+       LC = lC(38868),
+       vC = lC(1541),
+       bC = lC(38313),
+       cC = lC(5949),
+       hC = lC(3533),
+       kC = lC(43111),
+       QC = lC(43115),
+       rC = lC(43157);
```

#### 28. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1091-L1117` → after: `L584-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L584-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/252.js#L584-L590) · [Before (L1091-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/252.js#L1091-L1117)

```diff
-     const dX = [],
-       hX = .6 * Math.PI,
-       PX = (0, fX.memo)((0, fX.forwardRef)((function(XX, RX) {
-         let {
-           onReady: CX,
-           onDrawn: PX,
-           onSetupFailed: GX,
-           owner: NX = "other",
-           framing: eX = "player",
-           forcedCosmetics: bX,
-           Qo: QX,
-           emotePlaySeq: TX,
-           turntableFromYaw: uX = null,
-           nametag: jX
-         } = XX;
-         const SX = (0, fX.useRef)(null),
- ... (11 more removed lines; see GitHub link above)
+ 
+     function iC(CC) {
+       const DC = new Map,
+         lC = lC => {
+           if ("string" !== typeof lC) return;
+           let oC = DC.get(lC);
+           return void 0 === oC && (oC = CC(lC), void 0 !== oC && DC.set(lC, oC)), oC
```

#### 29. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1119-L1154` → after: `L592-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L592-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/252.js#L592-L631) · [Before (L1119-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/252.js#L1119-L1154)

```diff
-         const JX = (0, fX.useRef)(null),
-           pX = (0, fX.useRef)({}),
-           BX = (0, fX.useRef)({}),
-           [VX, MX] = (0, fX.useState)(!1),
-           UX = (0, fX.useRef)(CX);
-         UX.current = CX;
-         const FX = (0, fX.useRef)(PX);
-         FX.current = PX;
-         const xX = (0, fX.useRef)(GX);
-         xX.current = GX;
-         const yX = (0, fX.useRef)(null),
-           kX = (0, fX.useRef)(!1),
-           mX = (0, fX.useRef)(jX);
-         mX.current = jX;
-         const vX = (0, fX.useRef)(!0),
-           KX = (0, fX.useRef)(!1),
- ... (20 more removed lines; see GitHub link above)
+       return new Proxy({}, {
+         get: (CC, DC) => lC(DC),
+         has: (CC, DC) => void 0 !== lC(DC)
+       })
+     }
+ 
+     function XC(CC) {
+       const DC = (0, KC.c)(CC);
+       return void 0 !== DC && (0, KC.g)(DC) === CC
+     }
+ 
+     function RC(CC) {
+       var DC;
+       const lC = null === (DC = (0, bC.h)()) || void 0 === DC ? void 0 : DC.tables;
+       if (void 0 === lC || !XC(CC)) return;
+       const oC = {
+ ... (24 more added lines; see GitHub link above)
```
