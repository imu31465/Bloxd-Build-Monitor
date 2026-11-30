# Changed — Bundle Modifications Report (Part 006 / 073)

- **Updated at**: `2026-12-01T00:58 JST`
- **Part**: `6 / 73` (**285** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 005](part-005.md) · [Part 007 →](part-007.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/157.js` (rsoc6a.fa9d956b → u1vbvt.471173eb · continued)

- **File**: `bundles/bloxd.io/chunks/js/157.js` (78 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076)

#### 68. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L605-L620` → after: `L4121-L4122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R4121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L4121-L4122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L4121-L4122) · [Before (L605-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L605-L620)

```diff
-     var fX = CX(2480);
-     const aX = {
-       bloxd_wasm: () => "06a42a29fe12b2374299299a0478bde99b57265ac64d89d3242ff3b602dcb87b",
-       bloxd_wasm_client: () => "9f2209ba1a2a3618e6ca2d5573c56e22ad8d5296c5ba5019c4a9f138c4ae4438",
-       bloxd_wasm_workers: () => "42b4a816a7d32a753595969074eb22c438ff1c63d57038cbd584923d6d4ad674",
-       bloxd_wasm_models: () => "299d1264403931e692dadc20d029a5f28e769db85905e1e9e741cf7648f27757",
-       bloxd_wasm_webgpu: () => "53e79e4e52a416b43a6c9767b82d417085880ad2fd2af5cd5d625268f056a464",
-       bloxd_wasm_webgl: () => "6686e6bb08a64ac5b603e7cf7085da4b1697a01c3ebbdf576c8cee1e0cdfb19f",
-       bloxd_wasm_webgl1: () => "643e9fa9f5b3b8299dba51fceaeef66482e0e0ae8027a5d2ac53278226d14f20",
-       bloxd_wasm_replay: () => "885b5f4c347d0b068be328d0ccc3e269b7d67050892498592dfed3b31f0605d3",
-       bloxd_wasm_recorder: () => "d75fc316a926e1f1b957671d925da17105775909d5553cd8e1892371210d9e89",
-       bloxd_wasm_anim: () => "778dbf53e9661a13b1688d00838e62c6959ef0f2e9ca9addebed617f99bc3b0e",
-       bloxd_wasm_textures: () => "1c927cdfc8943fd166c4bfde3665b39bdbd6ad27a30a32676cfe50b6890672ea",
-       bloxd_wasm_shader_pack: () => "1dcbbf72c6db732e998caa3312f557ab13ecd902fb03156b45d6ba325742bcce"
-     };
-     var nX = CX(5438);
+     var oC = lC(152);
+     let aC = !1;
```

#### 69. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L622-L628` → after: `L4124-L4147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R4124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L4124-L4147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L4124-L4147) · [Before (L622-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L622-L628)

```diff
-     function AX(XX) {
-       const RX = Object.prototype.hasOwnProperty.call(aX, XX) ? aX[XX]() : void 0;
-       if (void 0 !== RX) return {
-         sha256: RX,
-         onMismatch: nX.x
-       };
-       throw new fX.g(`${XX} has no release digest, so this build refuses it`)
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

#### 70. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L631` → after: `L4150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R4150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L4150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L4150) · [Before (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L631)

```diff
-   7611: (XX, RX, CX) => {
+   7872: (CC, DC, lC) => {
```

#### 71. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L634-L636` → after: `L4154-L4155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R4154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L4154-L4155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L4154-L4155) · [Before (L634-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L634-L636)

```diff
-       g: () => jX,
-       h: () => QX,
-       j: () => bX
+       d: () => XC,
+       f: () => iC
```

#### 72. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L638` → after: `L4157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R4157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L4157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L4157) · [Before (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L638)

```diff
-     var fX = CX(7618);
+     var oC = lC(7874);
```

#### 73. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L654` → after: `L4173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R4173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L4173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L4173) · [Before (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L654)

```diff
-       if (RX <= 0) throw new Error(`"${XX}" is not a shader pack hook function`);
+       if (DC <= 0) throw new Error(`"${CC}" is not a shader pack hook function`);
```

#### 74. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L661` → after: `L4180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R4180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L4180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L4180) · [Before (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L661)

```diff
-       if (void 0 === RX) throw new Error(`${XX} is not a shader pack hook function id`);
+       if (void 0 === DC) throw new Error(`${CC} is not a shader pack hook function id`);
```

#### 75. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L691` → after: `L4210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R4210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L4210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L4210) · [Before (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L691)

```diff
-         RX.variantFlags[XX] = (CX.sceneDepth ? AX : 0) | (CX.movesVertices ? oX : 0) | (CX.sunShadow ? iX : 0) | (CX.airShadow ? LX : 0) | (CX.discards ? cX : 0) | fX("localPosition", dX) | fX("enchantSpeed", hX) | fX("enchantTier", PX), RX.hooks[XX * nX] = NX(CX.hooks.vertex), R … [truncated]
+         DC.variantFlags[CC] = (lC.sceneDepth ? AC : 0) | (lC.movesVertices ? KC : 0) | (lC.sunShadow ? LC : 0) | (lC.airShadow ? vC : 0) | (lC.discards ? bC : 0) | oC("localPosition", cC) | oC("enchantSpeed", hC) | oC("enchantTier", kC), DC.hooks[CC * PC] = rC(lC.hooks.vertex), D … [truncated]
```

#### 76. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L725` → after: `L4244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R4244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L4244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L4244) · [Before (L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L725)

```diff
-   7618: (XX, RX, CX) => {
+   38342: (CC, DC, lC) => {
```

#### 77. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L731` → after: `L4253-L4342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R4253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L4253-L4342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L4253-L4342) · [Before (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L731)

```diff
-       n: () => nX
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
+         sampler: 7,
+ ... (74 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L746` → after: `L4357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R4357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L4357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/157.js#L4357) · [Before (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/157.js#L746)

```diff
-       return `${XX.strict?"strict":"allow"}.${XX.program}`
+       return `${CC.strict?"strict":"allow"}.${CC.program}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/158.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/158.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056)

#### 1. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L4` → after: `L4-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L4-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/158.js#L4-L190) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/158.js#L4)

```diff
-   37566: (XX, RX, CX) => {
+   7872: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => EC,
+       c: () => xC,
+       d: () => XC,
+       f: () => iC
+     });
+     var oC = lC(7874);
+     const aC = 6,
+       PC = 3,
+       AC = 1,
+       KC = 2,
+       LC = 4,
+       vC = 8,
+       bC = 16,
+       cC = 32,
+ ... (171 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L7-L64` → after: `L193-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/158.js#L193-L194) · [Before (L7-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/158.js#L7-L64)

```diff
-       h: () => LX,
-       i: () => AX,
-       m: () => dX
-     });
-     var fX = CX(37550),
-       aX = CX(15);
-     const nX = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
- 
-     function AX(XX) {
-       if (XX instanceof WebAssembly.RuntimeError) return !0;
-       const RX = XX instanceof Error ? XX.stack : void 0;
-       return "string" === typeof RX && nX.test(RX)
-     }
- 
-     function oX(XX, RX, CX) {
-       var aX;
- ... (42 more removed lines; see GitHub link above)
+       g: () => AC,
+       j: () => KC,
```

#### 3. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L68-L79` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/158.js#L198) · [Before (L68-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/158.js#L68-L79)

```diff
-     var fX = CX(2471),
-       aX = CX(2486),
-       nX = CX(7590),
-       AX = CX(5438),
-       oX = CX(2484),
-       iX = CX(2480);
-     const LX = "bloxd-wasmDownloaded",
-       cX = 12;
- 
-     function dX(XX) {
-       return XX.pathname.slice(XX.pathname.lastIndexOf("/") + 1)
-     }
+     const oC = ["terrain", "liquid", "model"];
```

#### 4. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L82-L213` → after: `L201-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L201-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/158.js#L201-L205) · [Before (L82-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/158.js#L82-L213)

```diff
-       try {
-         if ("undefined" === typeof localStorage) return null;
-         const XX = JSON.parse(localStorage.getItem(LX) ?? "[]");
-         return Array.isArray(XX) ? XX.filter((XX => "string" === typeof XX)) : []
-       } catch (XX) {
-         return console.warn("Bloxd wasm: the record of downloaded modules could not be read: asking the HTTP cache for none", XX), null
-       }
-     }
-     const PX = Reflect.apply,
-       GX = "undefined" === typeof Worker ? void 0 : Worker,
-       NX = GX?.prototype.postMessage,
-       eX = GX?.prototype.terminate,
-       bX = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
-       QX = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
-       TX = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
-       uX = function() {
- ... (116 more removed lines; see GitHub link above)
+       const CC = [];
+       for (const DC of [!1, !0])
+         for (const lC of oC) CC.push({
+           strict: DC,
+           program: lC
```

#### 5. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L215-L418` → after: `L207-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L207-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/158.js#L207-L215) · [Before (L215-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/158.js#L215-L418)

```diff
-         return XX
-       }(),
-       UX = function() {
-         try {
-           return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== MX && (0, AX.j)(BX, "Response", !0) && (0, AX.j)(VX, "ReadableStream", !0) && (0, AX.j)(MX.enqueue, "enqueue") && (0, AX.j)(MX.close, "close") && (0, AX.j)(MX.e … [truncated]
-         } catch {
-           return !1
-         }
-       }();
-     async function FX(XX, RX, CX, fX, nX, AX, LX) {
-       const cX = new pX(RX),
-         {
-           controller: dX,
-           compiled: hX
-         } = function(XX) {
-           try {
- ... (188 more removed lines; see GitHub link above)
+       return CC
+     }
+ 
+     function PC(CC) {
+       return `${CC.strict?"strict":"allow"}.${CC.program}`
+     }
+ 
+     function AC(CC) {
+       return !CC.hooks.vertex && !CC.hooks.surface && !CC.hooks.light
```

#### 6. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L422-L583` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/158.js#L219) · [Before (L422-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/158.js#L422-L583)

```diff
-       return {
-         __proto__: null,
-         module: XX,
-         path: RX
-       }
-     }
- 
-     function lX(XX, RX, CX) {
-       return void 0 === vX(XX.name) ? (0, iX.G)(XX.url(), RX, CX) : (0, iX.G)(XX.url(), RX, {
-         ...CX,
-         hideThen: !0,
-         onDownloaded: () => {
-           ! function(XX) {
-             const RX = hX();
-             if (null === RX) return;
-             const CX = dX(XX),
- ... (146 more removed lines; see GitHub link above)
+       return "off" !== DC && (null === CC || CC.some((CC => CC.key.strict === ("strict" === DC) && !AC(CC))))
```

#### 7. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L586-L655` → after: `L222-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L222-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/158.js#L222-L245) · [Before (L586-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/158.js#L586-L655)

```diff
-   7590: (XX, RX, CX) => {
-     CX.d(RX, {
-       c: () => AX
-     });
-     var fX = CX(2480);
-     const aX = {
-       bloxd_wasm: () => "06a42a29fe12b2374299299a0478bde99b57265ac64d89d3242ff3b602dcb87b",
-       bloxd_wasm_client: () => "9f2209ba1a2a3618e6ca2d5573c56e22ad8d5296c5ba5019c4a9f138c4ae4438",
-       bloxd_wasm_workers: () => "42b4a816a7d32a753595969074eb22c438ff1c63d57038cbd584923d6d4ad674",
-       bloxd_wasm_models: () => "299d1264403931e692dadc20d029a5f28e769db85905e1e9e741cf7648f27757",
-       bloxd_wasm_webgpu: () => "53e79e4e52a416b43a6c9767b82d417085880ad2fd2af5cd5d625268f056a464",
-       bloxd_wasm_webgl: () => "6686e6bb08a64ac5b603e7cf7085da4b1697a01c3ebbdf576c8cee1e0cdfb19f",
-       bloxd_wasm_webgl1: () => "643e9fa9f5b3b8299dba51fceaeef66482e0e0ae8027a5d2ac53278226d14f20",
-       bloxd_wasm_replay: () => "885b5f4c347d0b068be328d0ccc3e269b7d67050892498592dfed3b31f0605d3",
-       bloxd_wasm_recorder: () => "d75fc316a926e1f1b957671d925da17105775909d5553cd8e1892371210d9e89",
-       bloxd_wasm_anim: () => "778dbf53e9661a13b1688d00838e62c6959ef0f2e9ca9addebed617f99bc3b0e",
- ... (54 more removed lines; see GitHub link above)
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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/159.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/159.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb)

#### 1. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/159.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/159.js#L4)

```diff
-   7604: (XX, RX, CX) => {
+   54607: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/159.js#L6-L8) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/159.js#L6-L7)

```diff
-       loadShaderPackTextures: () => AX,
-       shaderPackTextures: () => oX
+       compilePagePack: () => vC,
+       prefetchCompiler: () => KC,
+       reconcileHint: () => LC
```

#### 3. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L9-L26` → after: `L10-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L10-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/159.js#L10-L268) · [Before (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/159.js#L9-L26)

```diff
-     var fX = CX(5929);
-     let aX = null,
-       nX = null;
- 
-     function AX() {
-       return nX ??= Promise.all([CX.e(85), CX.e(126)]).then((() => CX(42469))).then((XX => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: RX,
-           textureNameToIndex: CX,
-           textureAnimationData: nX
-         } = XX;
-         return aX ??= (0, fX.i)(CX, nX, RX), aX
-       })), nX
-     }
- 
-     function oX() {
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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/160.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/160.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786)

#### 1. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/160.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/160.js#L2)

```diff
- export const ids = [159, 160];
+ export const ids = [160];
```

#### 2. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4-L19` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/160.js#L4-L6) · [Before (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/160.js#L4-L19)

```diff
-   7633: (XX, RX, CX) => {
-     CX.r(RX), CX.d(RX, {
-       forgetShaderPackActiveHint: () => BX,
-       isOtherApiVersion: () => WX,
-       isShaderPackActive: () => uX,
-       isShaderPackChangePending: () => zX,
-       markShaderPackChangePending: () => SX,
-       pageShaderPackValidationVersion: () => ZX,
-       reconcileStoredShaderPackHint: () => pX,
-       removeShaderPack: () => TX,
-       replaceShaderPack: () => eX,
-       saveShaderPack: () => NX,
-       shaderPackNeedsCheck: () => JX,
-       storedPackOutcome: () => jX,
-       storedShaderPackFiles: () => hX,
-       toStoredShaderPack: () => dX
+   7918: (CC, DC, lC) => {
+     lC.d(DC, {
+       encodeBinaryMessageWithMetricsCookies: () => aC
```

#### 3. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L21-L39` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/160.js#L8) · [Before (L21-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/160.js#L21-L39)

```diff
-     var fX = CX(5929),
-       aX = CX(5922),
-       nX = CX(34),
-       AX = CX(4694),
-       oX = CX(7642),
-       iX = CX(7604);
-     const LX = "shaderPackChangePending";
-     let cX = null;
- 
-     function dX(XX, RX, CX) {
-       return {
-         manifest: XX.manifest,
-         files: (0, fX.y)(XX.files),
-         validation: RX,
-         ...CX && {
-           listing: CX
- ... (3 more removed lines; see GitHub link above)
+     var oC = lC(2656);
```

#### 4. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L42-L161` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/160.js#L11) · [Before (L42-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/160.js#L42-L161)

```diff
-       return Object.keys(XX.files).map((RX => ({
-         path: RX,
-         source: XX.files[RX]
-       })))
-     }
-     let PX = Promise.resolve();
- 
-     function GX(XX) {
-       const RX = PX.then(XX);
-       return PX = RX.catch((() => {})), RX
-     }
- 
-     function NX(XX, RX) {
-       return GX((() => bX(XX, RX)))
-     }
- 
- ... (104 more removed lines; see GitHub link above)
+       return oC.l.toBuffer(CC)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/161.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/161.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907)

#### 1. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L4-L3497` → after: `L4-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/161.js#L4-L21) · [Before (L4-L3497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/161.js#L4-L3497)

```diff
-   35335: (XX, RX, CX) => {
-     CX.d(RX, {
-       b: () => oX,
-       e: () => AX
-     });
-     var fX = CX(289),
-       aX = CX(139),
-       nX = CX(35342);
- 
-     function AX() {
-       var XX, RX, CX;
-       return null !== (XX = (0, fX.e)(null !== (RX = null === (CX = (0, aX.r)()) || void 0 === CX ? void 0 : CX.renderer) && void 0 !== RX ? RX : null, (0, aX.n)())) && void 0 !== XX ? XX : "unknown"
-     }
- 
-     function oX(XX, RX, CX, fX, aX) {
-       const AX = null === RX ? "untimed" : `${Math.round(RX)} ms`;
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

#### 2. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L3499-L3500` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/161.js#L23-L24) · [Before (L3499-L3500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/161.js#L3499-L3500)

```diff
-       constructor(XX) {
-         super(`the shader pack can't run in this game: ${XX}`), this.messageKey = XX, this.name = "ShaderPackJoinError"
+       constructor() {
+         super(...arguments), this.name = PC.discordLoginCancelledErrorName
```

#### 3. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L3505-L3536` → after: `L28-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L28-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/161.js#L28-L37) · [Before (L3505-L3536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/161.js#L3505-L3536)

```diff
-       constructor(XX) {
-         this.deps = XX, this.pagePack = void 0, this.loaded = null, this.policy = QX, this.failedPolicies = new Set, this.failedModelPolicies = new Set, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.failedWhileJoining = !1, this.offInThisGame = !1, t … [truncated]
-           status: "none"
-         }))).then((XX => (this.loaded = XX, "active" === XX.status && (this.handOverToPreviews(XX), null !== XX.harnessPolicy && (this.policy = XX.harnessPolicy, this.handOver())), XX)))
-       }
-       async join(XX) {
-         this.leave();
-         const RX = this.game,
-           [CX, aX] = await Promise.all([this.pagePack, this.policyOf(XX)]);
-         if (RX !== this.game || "none" === CX.status) return null;
-         const nX = "active" === CX.status ? CX.pack.variants : CX.variants,
-           AX = (0, fX.h)(nX, aX);
-         if (AX && "active" === CX.status && null === this.deps.core) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
-         if (AX) {
-           const XX = this.cantRun(CX, aX);
-           if (null !== XX) return XX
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

#### 4. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L3538-L3539` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/161.js#L39-L40) · [Before (L3538-L3539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/161.js#L3538-L3539)

```diff
-       runsInJoinedGame() {
-         return this.joined && !this.offInThisGame
+       resetPopupState() {
+         null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseRe … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L3541` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/161.js#L42) · [Before (L3541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/161.js#L3541)

```diff
-       reachInJoinedGame() {
+       failPopup(CC) {
```

#### 6. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L3543-L3590` → after: `L44-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L44-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/161.js#L44-L62) · [Before (L3543-L3590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/161.js#L3543-L3590)

```diff
-         return this.runsInJoinedGame() && "active" === (null === (XX = this.loaded) || void 0 === XX ? void 0 : XX.status) ? function(XX, RX) {
-           const CX = XX.filter((XX => (0, fX.h)([XX], RX))),
-             aX = XX => CX.some((RX => RX[XX]));
-           return {
-             sceneDepth: aX("sceneDepth"),
-             sunShadow: aX("sunShadow"),
-             airShadow: aX("airShadow")
-           }
-         }(this.loaded.pack.variants, this.policy) : null
-       }
-       couldntRunInJoinedGame() {
-         return this.couldntRun
-       }
-       playable() {
-         this.joined && !this.playing && (this.playing = !0, this.failedWhileJoining ? this.fail(PX) : (null !== this.couldntRun ? this.notify(nX.d, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame"), this.failedModelPolicies.has(this.policy) && this. … [truncated]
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

#### 7. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L3592-L3600` → after: `L64-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L64-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/161.js#L64-L73) · [Before (L3592-L3600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/161.js#L3592-L3600)

```diff
-       handOver() {
-         var XX;
-         const {
-           core: RX
-         } = this.deps;
-         null !== RX && "active" === (null === (XX = this.loaded) || void 0 === XX ? void 0 : XX.status) && (LX(RX, {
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

#### 8. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L3602-L3606` → after: `L75-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L75-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/161.js#L75-L90) · [Before (L3602-L3606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/161.js#L3602-L3606)

```diff
-       handOverToPreviews(XX) {
-         let {
-           pack: RX,
-           harnessPolicy: CX
-         } = XX;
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

#### 9. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L3608-L3719` → after: `L92-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L92-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/161.js#L92-L101) · [Before (L3608-L3719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/161.js#L3608-L3719)

```diff
-           previews: fX
-         } = this.deps;
-         null !== fX && LX(fX, {
-           ...RX,
-           policy: null !== CX && void 0 !== CX ? CX : QX
-         })
-       }
-       policyOf(XX) {
-         return this.deps.policyOf(XX).catch((XX => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", XX), QX)))
-       }
-     }
-     const uX = "wasmShaderPackNotice";
- 
-     function jX(XX, RX, CX, fX) {
-       return aX.j.subscribe(uX, (XX => {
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

#### 10. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L3721-L3882` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/161.js#L103) · [Before (L3721-L3882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/161.js#L3721-L3882)

```diff
-         if (!CX.ok) throw new oX(XX, CX.status);
-         fX = await CX.blob()
-       } finally {
-         clearTimeout(CX)
-       }
-       const aX = await createImageBitmap(fX, {
-         premultiplyAlpha: "none",
-         colorSpaceConversion: "none"
-       });
-       try {
-         return hX(aX)
-       } finally {
-         aX.close()
-       }
-     }
-     const dX = 8192;
- ... (146 more removed lines; see GitHub link above)
+         return vC.e.setItem(this.bloxdDiscordRefreshTokenKey, oC), lC
```

#### 11. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L3884-L3885` → after: `L105-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L105-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/161.js#L105-L107) · [Before (L3884-L3885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/161.js#L3884-L3885)

```diff
-       stopped() {
-         return !0 === this.core.isStopped
+       hasCurrentUser() {
+         const CC = vC.e.getItem(this.bloxdDiscordRefreshTokenKey);
+         return !(0, bC.O)(CC)
```

#### 12. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L3887-L3893` → after: `L109-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L109-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/161.js#L109-L112) · [Before (L3887-L3893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/161.js#L3887-L3893)

```diff
-       async loadAndHandOver(XX, RX, CX, fX) {
-         let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
-         if (this.stopped()) return null;
-         const nX = this.core.terrainTextureNames();
-         var AX;
-         if (0 === nX.length) return null === (AX = aX.onTaken) || void 0 === AX || AX.call(aX, null, new Set), !0;
-         let oX, LX;
+       async getCurrentUser(CC) {
+         const DC = vC.e.getItem(this.bloxdDiscordRefreshTokenKey);
+         if (!DC) return null;
+         let lC;
```

#### 13. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L3895` → after: `L114-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L114-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/161.js#L114-L128) · [Before (L3895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/161.js#L3895)

```diff
-           oX = await XX(), LX = await PX(nX, oX, RX.decode)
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

#### 14. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L3897-L3901` → after: `L130-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L130-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/161.js#L130-L132) · [Before (L3897-L3901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/161.js#L3897-L3901)

```diff
-           return fX() ? null : (CX({
-             name: null,
-             url: null,
-             error: eX
-           }), !1)
+           if (iC(oC)) return vC.e.removeItem(this.bloxdDiscordRefreshTokenKey), null;
+           if ((0, cC.e)(oC)) throw oC;
+           return console.error("Failed to refresh Discord access token:", oC), null
```

#### 15. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L3903-L3942` → after: `L134-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/161.js#L134-L135) · [Before (L3903-L3942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/161.js#L3903-L3942)

```diff
-         if (fX() || this.stopped()) return null;
-         for (const iX of LX.failures) CX(iX);
-         const cX = aX.allOrNothingExcept;
-         if (void 0 !== cX && LX.failures.some((XX => {
-             let {
-               name: RX
-             } = XX;
-             return null === RX || !cX.has(RX)
-           })) || !0 === RX.wholeAtlas && LX.failures.some((XX => {
-             let {
-               name: RX
-             } = XX;
-             return null === RX || null !== iX(RX)
-           }))) return !1;
-         const {
-           handOver: dX
- ... (24 more removed lines; see GitHub link above)
+         return {
+           accessToken: lC
```

#### 16. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L4156-L4176` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/161.js#L138-L139) · [Before (L4156-L4176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/161.js#L4156-L4176)

```diff
-     }
- 
-     function QX(XX) {
-       return Number(XX.strict) * fX.d.length + fX.d.indexOf(XX.program)
-     }
- 
-     function TX(XX) {
-       return "" === XX ? [] : XX.split(" ")
-     }
- 
-     function uX(XX) {
-       const RX = {
-         variantFlags: new Uint8Array(aX),
-         hooks: new Uint8Array(aX * nX),
-         moduleCodes: Array(aX).fill(""),
-         reads: Array(2 * aX).fill("")
- ... (5 more removed lines; see GitHub link above)
+       signOut() {
+         this.failPopup(new rC("Signed out of Discord during login")), vC.e.removeItem(this.bloxdDiscordRefreshTokenKey)
```

#### 17. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L4327-L4331` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/161.js#L144) · [Before (L4327-L4331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/161.js#L4327-L4331)

```diff
-       return !XX.hooks.vertex && !XX.hooks.surface && !XX.hooks.light
-     }
- 
-     function oX(XX, RX) {
-       return "off" !== RX && (null === XX || XX.some((XX => XX.key.strict === ("strict" === RX) && !AX(XX))))
+       return CC instanceof oC.e && 435 === CC.httpCode
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/162.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/162.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e)

#### 1. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L4-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/162.js#L4-L6) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/162.js#L4-L9)

```diff
-   7611: (XX, RX, CX) => {
-     CX.d(RX, {
-       c: () => uX,
-       g: () => jX,
-       h: () => QX,
-       j: () => bX
+   7945: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       BloxdFirebaseSdk: () => hC
```

#### 2. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L11-L42` → after: `L8-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L8-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/162.js#L8-L160) · [Before (L11-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/162.js#L11-L42)

```diff
-     var fX = CX(7618);
-     const aX = 6,
-       nX = 3,
-       AX = 1,
-       oX = 2,
-       iX = 4,
-       LX = 8,
-       cX = 16,
-       dX = 32,
-       hX = 64,
-       PX = 128,
-       GX = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight"];
- 
-     function NX(XX) {
-       if (!XX) return 0;
-       const RX = GX.indexOf(XX);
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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/163.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/163.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838)

#### 1. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/163.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/163.js#L4)

```diff
-   54132: (XX, RX, CX) => {
+   7954: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/163.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/163.js#L6-L8)

```diff
-       compilePagePack: () => LX,
-       prefetchCompiler: () => oX,
-       reconcileHint: () => iX
+       BloxdDiscordActivitySdk: () => RC
```

#### 3. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L10-L25` → after: `L8-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L8-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/163.js#L8-L64) · [Before (L10-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/163.js#L10-L25)

```diff
-     var fX = CX(7582),
-       aX = CX(7633),
-       nX = CX(7604),
-       AX = CX(7625);
- 
-     function oX() {
-       (0, fX.loadPageShaderPackCompiler)()
-     }
-     async function iX() {
-       const XX = await (0, fX.loadPageShaderPackCompiler)();
-       await (XX ? (0, aX.reconcileStoredShaderPackHint)(XX) : (0, aX.forgetShaderPackActiveHint)())
-     }
-     async function LX(XX) {
-       const RX = await (0, fX.loadPageShaderPackCompiler)();
-       if (!RX) return {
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

#### 4. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L27-L205` → after: `L66-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L66-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/163.js#L66-L76) · [Before (L27-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/163.js#L27-L205)

```diff
-       const CX = await (0, AX.d)(XX, RX),
-         oX = (0, aX.storedPackOutcome)(CX, RX);
-       if ("none" === oX.kind) return {
-         status: "none"
-       };
-       const iX = RX.bXX((0, aX.storedShaderPackFiles)(CX), (0, nX.shaderPackTextures)());
-       if ("blocked" === oX.kind) return {
-         status: "blocked",
-         messageKey: oX.messageKey,
-         variants: 0 === iX.errors.length ? iX.variants : null
-       };
-       if (iX.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", iX.errors), {
-         status: "none"
-       };
-       const {
-         name: LX,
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

#### 5. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L207-L208` → after: `L78-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L78-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/163.js#L78-L81) · [Before (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/163.js#L207-L208)

```diff
-           const RX = await (0, nX.w)(XX);
-           return RX ? await RX.requestDevice() : null
+           const {
+             enabled: DC
+           } = await CC.commands.encourageHardwareAcceleration();
+           DC || console.warn("Hardware acceleration not enabled in the Discord client")
```

#### 6. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L210-L234` → after: `L83-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L83-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/163.js#L83-L196) · [Before (L210-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/163.js#L210-L234)

```diff
-           return console.error("Couldn't get a WebGPU device to validate the shader pack.", RX), null
-         }
-       }(fX);
-       if (!oX) return null;
-       let iX = !1;
-       oX.lost.then((() => {
-         iX = !0
-       }));
-       try {
-         const RX = await Promise.all(AX.validationModules.map((RX => async function(XX, RX, CX) {
-           RX.pushErrorScope("validation");
-           const fX = RX.createShaderModule({
-               code: CX.code
-             }),
-             aX = RX.popErrorScope(),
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

#### 7. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L237-L255` → after: `L220-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L220-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/163.js#L220-L269) · [Before (L237-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/163.js#L237-L255)

```diff
-         }(XX, oX, RX))));
-         return iX ? null : LX(XX, XX.ofX(RX.flat()), AX.offInStrict)
-       } catch (cX) {
-         return console.error("Couldn't validate the shader pack on WebGPU.", cX), null
-       } finally {
-         oX.destroy()
-       }
-     }
-     async function iX(XX, RX) {
-       var CX;
-       if (!(0, fX.shaderPackNeedsCheck)(XX, RX) || (0, fX.isOtherApiVersion)(XX)) return XX;
-       const aX = await oX(RX, (0, fX.storedShaderPackFiles)(XX));
-       if (!aX) return XX;
-       const nX = !1 === (null === (CX = XX.validation) || void 0 === CX ? void 0 : CX.ok) && !XX.validation.fromRecheck,
-         AX = {
-           ...XX,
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

#### 8. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L257-L267` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/163.js#L271) · [Before (L257-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/163.js#L257-L267)

```diff
-         };
-       return await (0, fX.replaceShaderPack)(XX, AX, RX) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), AX
-     }
- 
-     function LX(XX, RX, CX) {
-       return {
-         headerVersion: (0, fX.pageShaderPackValidationVersion)(XX),
-         ok: 0 === RX.length,
-         errors: RX.slice(0, AX),
-         moreErrors: Math.max(0, RX.length - AX),
-         offInStrict: CX
+         })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/164.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/164.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711)

#### 1. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/164.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/164.js#L4)

```diff
-   7654: (XX, RX, CX) => {
+   7960: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/164.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/164.js#L6)

```diff
-       encodeBinaryMessageWithMetricsCookies: () => aX
+       c: () => AP,
+       e: () => Il
```

#### 3. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L8` → after: `L9-L1605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L9-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/164.js#L9-L1605) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/164.js#L8)

```diff
-     var fX = CX(2554);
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

#### 4. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L11` → after: `L1608-L3832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1608-L3832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/164.js#L1608-L3832) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/164.js#L11)

```diff
-       return fX.j.toBuffer(XX)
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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/165.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/165.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c)

#### 1. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/165.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/165.js#L4)

```diff
-   7674: (XX, RX, CX) => {
+   7968: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L6-L8` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/165.js#L6-L7) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/165.js#L6-L8)

```diff
-       BloxdDiscordSDK: () => NX,
-       DiscordLoginCancelledError: () => GX,
-       discordPopupTimeoutMs: () => PX
+       BloxdMsnAccountSdk: () => cC,
+       MsnSdkAdaptor: () => rC
```

#### 3. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L10-L21` → after: `L9-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L9-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/165.js#L9-L103) · [Before (L10-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/165.js#L10-L21)

```diff
-     var fX = CX(177),
-       aX = CX(1317),
-       nX = CX(1216),
-       AX = CX(1233),
-       oX = CX.n(AX),
-       iX = CX(1288),
-       LX = CX(34),
-       cX = CX(685),
-       dX = CX(1503),
-       hX = CX(1293);
-     const PX = 6e5;
-     class GX extends Error {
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

#### 4. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L23-L111` → after: `L105-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L105-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/165.js#L105-L154) · [Before (L23-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/165.js#L23-L111)

```diff
-         super(...arguments), this.name = nX.discordLoginCancelledErrorName
-       }
-     }
-     class NX {
-       constructor() {
-         this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirect … [truncated]
-         const XX = new URL(this.discordRedirectUrl).origin;
-         window.addEventListener("message", (RX => {
-           var CX;
-           if (RX.origin !== XX || "oauth_authentication_discord" !== (null === (CX = RX.data) || void 0 === CX ? void 0 : CX.type)) return;
-           if ("string" !== typeof RX.data.code || !RX.data.code) return void this.failPopup(new GX("Discord authentication was cancelled on Discord"));
-           const fX = this.popupWindowPromiseResolve;
-           this.resetPopupState(), null === fX || void 0 === fX || fX(RX.data.code)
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

#### 5. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L113` → after: `L156-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L156-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/165.js#L156-L170) · [Before (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/165.js#L113)

```diff
-           const fX = await oX()((async () => {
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

#### 6. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L115-L119` → after: `L172-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L172-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/165.js#L172-L174) · [Before (L115-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/165.js#L115-L119)

```diff
-               return await (0, nX.postJsonWithMetricsCookiesAndJsonResponse)(`${iX.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
-                 refreshToken: RX
-               }, {
-                 retries: 0
-               }, XX.getMetricsCookies())
+               const lC = await window.$msstart.loadAdsAsync("rewarded" === CC),
+                 oC = await window.$msstart.showAdsAsync(lC.instanceId);
+               this.clearAllBannerAds(), await oC.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${CC} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), DC()
```

#### 7. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L121-L122` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/165.js#L176) · [Before (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/165.js#L121-L122)

```diff
-               if (eX(CX)) throw new(oX().AbortError)(CX);
-               throw CX
+               oC(lC)
```

#### 8. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L124-L136` → after: `L178-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L178-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/165.js#L178-L182) · [Before (L124-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/165.js#L124-L136)

```diff
-           }), {
-             retries: 3
-           });
-           CX = fX.accessToken, LX.c.setItem(this.bloxdDiscordRefreshTokenKey, fX.refreshToken)
-         } catch (fX) {
-           return eX(fX) ? (LX.c.removeItem(this.bloxdDiscordRefreshTokenKey), null) : (console.error("Failed to refresh Discord access token:", fX), null)
-         }
-         return {
-           accessToken: CX
-         }
-       }
-       signOut() {
-         this.failPopup(new GX("Signed out of Discord during login")), LX.c.removeItem(this.bloxdDiscordRefreshTokenKey)
+           };
+           window.adStartSoPause(null, {
+             preventMovement: !0
+           }), lC()
+         } else oC(`AD: Can't play MSN ${CC} ad because sdk is not loaded`)
```

#### 9. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L141` → after: `L187-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L187-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/165.js#L187-L209) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/165.js#L141)

```diff
-       return XX instanceof fX.e && 435 === XX.httpCode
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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/166.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/166.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122)

#### 1. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/166.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/166.js#L4)

```diff
-   7682: (XX, RX, CX) => {
+   7971: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/166.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/166.js#L6)

```diff
-       BloxdFirebaseSdk: () => hX
+       GameDistributionSdkAdaptor: () => PC
```

#### 3. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L8-L25` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/166.js#L8-L13) · [Before (L8-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/166.js#L8-L25)

```diff
-     var fX = CX(2051),
-       aX = CX(4035),
-       nX = CX(115),
-       AX = CX(104),
-       oX = CX(1864),
-       iX = CX(2272);
-     const LX = {
-       apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
-       authDomain: "bloxd-ee1aa.firebaseapp.com",
-       projectId: "bloxd-ee1aa",
-       storageBucket: "bloxd-ee1aa.appspot.com",
-       messagingSenderId: "758847442742",
-       appId: "1:758847442742:web:7bb74eb261641e30f02d97"
-     };
-     var cX = CX(1961),
-       dX = CX(1897);
- ... (2 more removed lines; see GitHub link above)
+     var oC = lC(1532),
+       aC = lC(1290);
+     class PC extends oC.c {
+       constructor(CC) {
+         super(), this.setOnEndCb = CC, this.name = "gamedistribution"
+       }
```

#### 4. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L27-L127` → after: `L15-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L15-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/166.js#L15-L46) · [Before (L27-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/166.js#L27-L127)

```diff
-         try {
-           return await hX.setupInternal()
-         } catch (XX) {
-           return console.error("Failed to setup Firebase SDK:", XX), null
-         }
-       }
-       static async setupInternal() {
-         const XX = await Promise.all([CX.e(304), CX.e(303)]).then((() => CX(42478))),
-           RX = await Promise.all([CX.e(304), CX.e(305)]).then((() => CX(42504))),
-           PX = await Promise.all([CX.e(304), CX.e(306)]).then((() => CX(42509))),
-           GX = XX.initializeApp({
-             ...LX,
-             measurementId: aX.bloxdGa4MeasurementId
-           });
-         (0, aX.setUpGtag)(), window.gtag("config", aX.bloxdGa4MeasurementId), (0, aX.markBloxdGa4Configured)(), window.gtag("config", "AW-16469618203");
-         const NX = RX.getAnalytics(GX),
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

#### 5. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L130-L160` → after: `L49-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L49-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/166.js#L49-L64) · [Before (L130-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/166.js#L130-L160)

```diff
-           async getCurrentUser(XX) {
-             const RX = bX.currentUser;
-             if (RX) {
-               const {
-                 signInProvider: CX
-               } = await RX.getIdTokenResult(!1);
-               if (CX === fX.m[XX]) return RX
-             }
-             const CX = (0, iX.b)(XX);
-             if (null === CX) return null;
-             try {
-               return await zX(CX, "getCurrentUser")
-             } catch (aX) {
-               return console.error(`Failed to get the current ${XX} user from the app:`, aX), null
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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/167.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/167.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9)

#### 1. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/167.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/167.js#L4)

```diff
-   7690: (XX, RX, CX) => {
+   7979: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/167.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/167.js#L6)

```diff
-       BloxdDiscordActivitySdk: () => TX
+       CoolMathGamesSdkAdaptor: () => PC
```

#### 3. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L8-L67` → after: `L8-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/167.js#L8-L24) · [Before (L8-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/167.js#L8-L67)

```diff
-     var fX = CX(7694),
-       aX = CX(1317),
-       nX = CX(1275),
-       AX = CX(685),
-       oX = CX(1335),
-       iX = CX(1926),
-       LX = CX(1459),
-       cX = CX(879),
-       dX = CX(23),
-       hX = CX(1293),
-       PX = CX(3371),
-       GX = function(XX) {
-         return XX.APPLICATION_COMMANDS = "applications.commands", XX.IDENTIFY = "identify", XX.EMAIL = "email", XX.GUILDS = "guilds", XX.READ_DM_CHANNELS = "dm_channels.read", XX.WRITE_ACTIVITIES = "rpc.activities.write", XX
-       }(GX || {}),
-       NX = function(XX) {
-         return XX[XX.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", XX[XX.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", XX[XX.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", XX[XX.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", XX[XX.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", XX[XX.RATELIMITE … [truncated]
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

#### 4. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L70-L75` → after: `L27-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L27-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/167.js#L27-L38) · [Before (L70-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/167.js#L70-L75)

```diff
-         console.log("Setting up Discord SDK with client id", hX.e.discordClientID);
-         const XX = new fX.e(hX.e.discordClientID);
-         let RX = !1;
-         setTimeout((() => {
-           RX || (console.warn("Discord SDK took too long to initialize"), (0, iX.reloadBloxd)())
-         }), 15e3), await XX.ready(), RX = !0;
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

#### 5. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L77-L133` → after: `L40-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L40-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/167.js#L40-L42) · [Before (L77-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/167.js#L77-L133)

```diff
-           const {
-             enabled: RX
-           } = await XX.commands.encourageHardwareAcceleration();
-           RX || console.warn("Hardware acceleration not enabled in the Discord client")
-         } catch (aX) {
-           console.error("Failed to encourage hardware acceleration in the Discord client", aX)
-         }
-         const CX = new TX(XX);
-         return CX.isMobilePlatform() && (CX.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
-           CX.applyDiscordSafeAreaNotch()
-         }))), CX
-       }
-       async updateActivityDescription(XX) {
-         const RX = ++this.activityUpdateId;
-         let CX, fX;
-         switch (XX) {
- ... (41 more removed lines; see GitHub link above)
+           window.parent.cmgGameEvent("start")
+         } catch {
+           console.log("Couldn't access cmgGameEvent on parent")
```

#### 6. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L136-L152` → after: `L45-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L45-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/167.js#L45-L50) · [Before (L136-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/167.js#L136-L152)

```diff
-       async getGameVerbAndTitle(XX) {
-         var RX;
-         const CX = "Playing";
-         if ((0, AX.E)(XX)) return {
-           verb: CX,
-           title: "Bloxd"
-         };
-         const fX = (0, cX.m)(XX);
-         var aX;
-         if (null !== fX) return {
-           verb: null !== (aX = QX[XX]) && void 0 !== aX ? aX : bX[fX.type],
-           title: await (0, nX.B)(oX.b.ENGLISH, fX.title)
-         };
-         const iX = await (0, PX.c)(XX);
-         return {
-           verb: null !== (RX = iX && bX[iX.gameCategory]) && void 0 !== RX ? RX : CX,
- ... (1 more removed lines; see GitHub link above)
+       onGameplayStop() {}
+       onGameEntered() {
+         try {
+           window.parent.cmgGameEvent("start")
+         } catch {
+           console.log("Couldn't access cmgGameEvent on parent")
```

#### 7. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L155-L271` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/167.js#L53) · [Before (L155-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/167.js#L155-L271)

```diff
-       getCurrentChannelType() {
-         const {
-           channelId: XX,
-           guildId: RX
-         } = this.getCurrentChannelAndGuild();
-         return null !== RX ? aX.b.GUILD : null !== XX ? aX.b.DM : null
-       }
-       getRequiredScopeForCurrentChannel() {
-         const XX = this.getCurrentChannelType(),
-           RX = [GX.APPLICATION_COMMANDS, GX.IDENTIFY, GX.EMAIL, GX.GUILDS, GX.WRITE_ACTIVITIES];
-         switch (XX) {
-           case aX.b.DM:
-           case aX.b.GUILD:
-             return [...RX];
-           default:
-             throw new Error(`Unknown Discord channel type: ${XX}`)
- ... (101 more removed lines; see GitHub link above)
+       onGameExited() {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/168.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/168.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf)

#### 1. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L4-L4793` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/168.js#L4-L6) · [Before (L4-L4793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/168.js#L4-L4793)

```diff
-   7694: (XX, RX, CX) => {
-     CX.d(RX, {
-       e: () => An,
-       f: () => yC
-     });
-     var fX = {};
-     CX.r(fX), CX.d(fX, {
-       e: () => ff,
-       j: () => Af,
-       g: () => nf,
-       m: () => OC,
-       p: () => sC,
-       q: () => Mf,
-       t: () => tC,
-       v: () => xf,
-       w: () => Wf,
- ... (4774 more removed lines; see GitHub link above)
+   7986: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       AdMobSdkAdaptor: () => wC
```

#### 2. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L4795-L4940` → after: `L8-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/168.js#L8-L15) · [Before (L4795-L4940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/168.js#L4795-L4940)

```diff
-     const ca = OR({
-         code: yR(),
-         message: xR().optional()
-       }),
-       da = OR({
-         evt: xR().nullable(),
-         nonce: xR().nullable(),
-         data: IR().nullable(),
-         cmd: xR()
-       }).passthrough();
- 
-     function ha(XX) {
-       const RX = da.parse(XX);
-       return null != RX.evt ? RX.evt === yf ? vf.parse(RX) : function(XX) {
-         const RX = XX.evt;
-         if (!(RX in kf)) throw new Error(`Unrecognized event type ${XX.evt}`);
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

#### 3. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L4962-L5000` → after: `L19-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L19-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/168.js#L19-L29) · [Before (L4962-L5000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/168.js#L4962-L5000)

```diff
-         fX.name = XX
-       } catch (aX) {}
-       return fX.DNS = "6ba7b810-9dad-11d1-80b4-00c04fd430c8", fX.URL = "6ba7b811-9dad-11d1-80b4-00c04fd430c8", fX
-     }
- 
-     function Da(XX) {
-       return 14 + (XX + 64 >>> 9 << 4) + 1
-     }
- 
-     function Ia(XX, RX) {
-       var CX = (65535 & XX) + (65535 & RX);
-       return (XX >> 16) + (RX >> 16) + (CX >> 16) << 16 | 65535 & CX
-     }
- 
-     function wa(XX, RX, CX, fX, aX, nX) {
-       return Ia((AX = Ia(Ia(RX, XX), Ia(fX, nX))) << (oX = aX) | AX >>> 32 - oX, CX);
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

#### 4. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L5032-L5039` → after: `L36-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L36-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/168.js#L36-L38) · [Before (L5032-L5039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/168.js#L5032-L5039)

```diff
-     function ra(XX, RX, CX) {
-       var fX = (XX = XX || {}).random || (XX.rng || ta)();
-       if (fX[6] = 15 & fX[6] | 64, fX[8] = 63 & fX[8] | 128, RX) {
-         CX = CX || 0;
-         for (var aX = 0; aX < 16; ++aX) RX[CX + aX] = fX[aX];
-         return RX
-       }
-       return qa(fX)
+     function rC(CC) {
+       const DC = kC.find((DC => DC.requestName === CC));
+       void 0 === DC || DC.opened || (DC.opened = !0, cC("app_ad_opened", performance.now() - DC.requestedAtMs))
```

#### 5. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L5042-L5051` → after: `L41-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L41-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/168.js#L41-L68) · [Before (L5042-L5051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/168.js#L5042-L5051)

```diff
-     function Xn(XX, RX, CX, fX) {
-       switch (XX) {
-         case 0:
-           return RX & CX ^ ~RX & fX;
-         case 1:
-         case 3:
-           return RX ^ CX ^ fX;
-         case 2:
-           return RX & CX ^ RX & fX ^ CX & fX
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

#### 6. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L5055` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/168.js#L72) · [Before (L5055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/168.js#L5055)

```diff
-       return XX << RX | XX >>> 32 - RX
+       document.removeEventListener("visibilitychange", DC), kC.splice(kC.indexOf(CC), 1)
```

#### 7. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L5057-L5079` → after: `L74-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L74-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/168.js#L74-L101) · [Before (L5057-L5079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/168.js#L5057-L5079)

```diff
-     Ya("v5", 80, (function(XX) {
-       var RX = [1518500249, 1859775393, 2400959708, 3395469782],
-         CX = [1732584193, 4023233417, 2562383102, 271733878, 3285377520];
-       if ("string" === typeof XX) {
-         var fX = unescape(encodeURIComponent(XX));
-         XX = [];
-         for (var aX = 0; aX < fX.length; ++aX) XX.push(fX.charCodeAt(aX))
-       } else Array.isArray(XX) || (XX = Array.prototype.slice.call(XX));
-       XX.push(128);
-       for (var nX = XX.length / 4 + 2, AX = Math.ceil(nX / 16), oX = new Array(AX), iX = 0; iX < AX; ++iX) {
-         for (var LX = new Uint32Array(16), cX = 0; cX < 16; ++cX) LX[cX] = XX[64 * iX + 4 * cX] << 24 | XX[64 * iX + 4 * cX + 1] << 16 | XX[64 * iX + 4 * cX + 2] << 8 | XX[64 * iX + 4 * cX + 3];
-         oX[iX] = LX
-       }
-       oX[AX - 1][14] = 8 * (XX.length - 1) / Math.pow(2, 32), oX[AX - 1][14] = Math.floor(oX[AX - 1][14]), oX[AX - 1][15] = 8 * (XX.length - 1) & 4294967295;
-       for (var dX = 0; dX < AX; ++dX) {
-         for (var hX = new Uint32Array(80), PX = 0; PX < 16; ++PX) hX[PX] = oX[dX][PX];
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

#### 8. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L5081-L5083` → after: `L103-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/168.js#L103-L104) · [Before (L5081-L5083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/168.js#L5081-L5083)

```diff
-       return [CX[0] >> 24 & 255, CX[0] >> 16 & 255, CX[0] >> 8 & 255, 255 & CX[0], CX[1] >> 24 & 255, CX[1] >> 16 & 255, CX[1] >> 8 & 255, 255 & CX[1], CX[2] >> 24 & 255, CX[2] >> 16 & 255, CX[2] >> 8 & 255, 255 & CX[2], CX[3] >> 24 & 255, CX[3] >> 16 & 255, CX[3] >> 8 & 255, 255 … [truncated]
-     }));
-     class Cn extends Error {
+     };
+     class wC extends oC.c {
```

#### 9. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L5085-L5206` → after: `L106-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L106-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/168.js#L106-L113) · [Before (L5085-L5206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/168.js#L5085-L5206)

```diff
-         let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
-         super(RX), this.code = XX, this.message = RX, this.name = "Discord SDK Error"
-       }
-     }
-     const fn = ["log", "warn", "debug", "info", "error"];
-     var an;
-     ! function(XX) {
-       XX[XX.HANDSHAKE = 0] = "HANDSHAKE", XX[XX.FRAME = 1] = "FRAME", XX[XX.CLOSE = 2] = "CLOSE", XX[XX.HELLO = 3] = "HELLO"
-     }(an || (an = {}));
-     const nn = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.c … [truncated]
-     class An {
-       getTransfer(XX) {
-         var RX;
-         switch (XX.cmd) {
-           case OC.SUBSCRIBE:
-           case OC.UNSUBSCRIBE:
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

#### 10. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L5209-L5221` → after: `L116-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L116-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/168.js#L116-L118) · [Before (L5209-L5221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/168.js#L5209-L5221)

```diff
-       handshake() {
-         var XX;
-         null === (XX = this.source) || void 0 === XX || XX.postMessage([an.HANDSHAKE, {
-           v: 1,
-           encoding: "json",
-           client_id: this.clientId,
-           frame_id: this.frameId
-         }], this.sourceOrigin)
-       }
-       addOnReadyListener() {
-         this.eventBus.once(kf.READY, (() => {
-           this.overrideConsoleLogging(), this.isReady = !0
-         }))
+       static async setup() {
+         const CC = "mobileIos" === XC.siteUsed ? "mobileIos" : "mobileAndroid";
+         return console.log(`AD: AdMobSDK initialised for ${CC}`), new wC(CC)
```

#### 11. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L5223-L5228` → after: `L120-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L120-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/168.js#L120-L125) · [Before (L5223-L5228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/168.js#L5223-L5228)

```diff
-       overrideConsoleLogging() {
-         if (this.configuration.disableConsoleLogOverride) return;
-         const XX = (XX, RX) => {
-           this.commands.captureLog({
-             level: XX,
-             message: RX
+       muteGameDuring(CC) {
+         return this.fullScreenAdsInFlight++, aC.e.set({
+           soundOnFromAd: !1
+         }), CC.finally((() => {
+           this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && aC.e.set({
+             soundOnFromAd: !0
```

#### 12. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L5243-L6236` → after: `L129-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L129-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/168.js#L129-L146) · [Before (L5243-L6236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/168.js#L5243-L6236)

```diff
-       handleClose(XX) {
-         ca.parse(XX)
-       }
-       handleHandshake() {}
-       handleFrame(XX) {
-         var RX, CX;
-         let fX;
-         try {
-           fX = ha(XX)
-         } catch (aX) {
-           return console.error("Failed to parse", XX), void console.error(aX)
-         }
-         if ("DISPATCH" === fX.cmd) this.eventBus.emit(fX.evt, fX.data);
-         else {
-           if (fX.evt === yf) {
-             if (null != fX.nonce) return null === (RX = this.pendingCommands.get(fX.nonce)) || void 0 === RX || RX.reject(fX.data), void this.pendingCommands.delete(fX.nonce);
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

#### 13. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L6238-L6248` → after: `L148-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L148-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/168.js#L148-L162) · [Before (L6238-L6248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/168.js#L6238-L6248)

```diff
- 
-       function ER(XX) {
-         if (null != XX) {
-           try {
-             return EX.call(XX)
-           } catch (RX) {}
-           try {
-             return XX + ""
-           } catch (RX) {}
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

#### 14. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L6250-L6259` → after: `L164-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L164-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/168.js#L164-L178) · [Before (L6250-L6259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/168.js#L6250-L6259)

```diff
- 
-       function tR(XX, RX) {
-         if ("function" != typeof XX || RX && "function" != typeof RX) throw new TypeError("Expected a function");
-         var CX = function() {
-           var fX = arguments,
-             aX = RX ? RX.apply(this, fX) : fX[0],
-             nX = CX.cache;
-           if (nX.has(aX)) return nX.get(aX);
-           var AX = XX.apply(this, fX);
-           return CX.cache = nX.set(aX, AX), AX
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

#### 15. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L6261-L6308` → after: `L180-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L180-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/168.js#L180-L183) · [Before (L6261-L6308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/168.js#L6261-L6308)

```diff
-         return CX.cache = new(tR.Cache || WR), CX
-       }
- 
-       function rR(XX, RX) {
-         return XX === RX || XX !== XX && RX !== RX
-       }
- 
-       function XC(XX) {
-         return function(XX) {
-           return AC(XX) && CC(XX)
-         }(XX) && tX.call(XX, "callee") && (!nR.call(XX, "callee") || rX.call(XX) == nX)
-       }
-       tR.Cache = WR;
-       var RC = Array.isArray;
- 
-       function CC(XX) {
- ... (32 more removed lines; see GitHub link above)
+         this.bannerPlacementByBloxdId.set(DC, lC), console.log(`AD ${DC}: AdMob renderBanner placementId=${lC} box=`, LC), (0, xC.g)("site_sdk"), PC.d.emit("ads.showBanner", {
+           placementId: lC,
+           ...LC
+         })
```

#### 16. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L6310-L6312` → after: `L185-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L185-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/168.js#L185-L190) · [Before (L6310-L6312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/168.js#L6310-L6312)

```diff
- 
-       function dC(XX) {
-         return XX
+       clearBanner(CC) {
+         const DC = (0, RC.b)(CC),
+           lC = this.bannerPlacementByBloxdId.get(DC);
+         void 0 !== lC && (this.bannerPlacementByBloxdId.delete(DC), this.bannerFirstResponseSeen.delete(lC), console.log(`AD ${DC}: AdMob clearBanner placementId=${lC}`), PC.d.emit("ads.hideBanner", {
+           placementId: lC
+         }))
```

#### 17. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L6314-L6323` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/168.js#L192-L193) · [Before (L6314-L6323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/168.js#L6314-L6323)

```diff
-       XX.exports = function(XX, RX, CX) {
-         var fX, aX = RC(XX) || LC(XX);
-         if (RX = mR(RX), null == CX)
-           if (aX || nC(XX)) {
-             var nX = XX.constructor;
-             CX = aX ? RC(XX) ? new nX : [] : fC(nX) ? nC(fX = fR(XX)) ? aR(fX) : {} : {}
-           } else CX = {};
-         return (aX ? KX : UR)(XX, (function(XX, fX, aX) {
-           return RX(CX, XX, fX, aX)
-         })), CX
+       canShowBloxdAd(CC) {
+         return !1
```

#### 18. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L6325-L6329` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/168.js#L195) · [Before (L6325-L6329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/168.js#L6325-L6329)

```diff
-     }(qn, qn.exports);
-     "function" === typeof SuppressedError && SuppressedError;
-     const {
-       m: Yn
-     } = fX
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/169.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/169.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2)

#### 1. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/169.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/169.js#L4)

```diff
-   7700: (XX, RX, CX) => {
+   7991: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/169.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/169.js#L6-L7)

```diff
-       BloxdMsnAccountSdk: () => dX,
-       MsnSdkAdaptor: () => NX
+       AdinPlaySdkAdaptor: () => bC
```

#### 3. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L9-L15` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/169.js#L8-L12) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/169.js#L9-L15)

```diff
-     var fX = CX(1451),
-       aX = CX(1262),
-       nX = CX(4724),
-       AX = CX(685),
-       oX = CX(1904);
-     const iX = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
-     let LX = null;
+     var oC = lC(1532),
+       aC = lC(1290),
+       PC = lC(264),
+       AC = lC(4178),
+       KC = lC(4183);
```

#### 4. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L17-L21` → after: `L14-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L14-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/169.js#L14-L31) · [Before (L17-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/169.js#L17-L21)

```diff
-     function cX() {
-       return LX ??= async function() {
-         await (0, aX.c)(iX, {}, !1);
-         for (let XX = 0; XX < 50 && !window.$msstart; XX++) await (0, AX.L)(100)
-       }(), LX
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

#### 5. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L23-L103` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/169.js#L33-L34) · [Before (L23-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/169.js#L23-L103)

```diff
-     class dX {
-       constructor() {}
-       static async setup() {
-         if (null !== (0, oX.c)()) return new dX;
-         try {
-           await Promise.race([cX(), (0, AX.L)(1e4).then((() => {
-             throw new Error("Not loaded after 10000ms")
-           }))])
-         } catch (XX) {
-           return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", XX), null
-         }
-         return window.$msstart ? new dX : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
-       }
-       async getSignedInUser() {
-         const XX = (0, oX.c)();
-         if (null !== XX) return XX;
- ... (65 more removed lines; see GitHub link above)
+     const vC = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"];
+     class bC extends oC.c {
```

#### 6. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L105` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/169.js#L36) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/169.js#L105)

```diff
-         super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
+         super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = vC
```

#### 7. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L108` → after: `L39-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L39-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/169.js#L39-L63) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/169.js#L108)

```diff
-         return await cX(), new NX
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

#### 8. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L111` → after: `L66-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L66-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/169.js#L66-L70) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/169.js#L111)

```diff
-         this.playVideoOrRewarded("video", XX, XX)
+         "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (DC ? ` (alias: ${DC})` : "")), window.aiptag.cmd.player.push((function() {
+           window.aiptag.adplayer.startPreRoll({
+             alias: DC
+           })
+         })), window.adStartSoPause(CC)) : (CC(), console.error("AIP ad lib not loaded, no ad playing"))
```

#### 9. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L113-L114` → after: `L72-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/169.js#L72-L73) · [Before (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/169.js#L113-L114)

```diff
-       playRewarded(XX, RX) {
-         this.playVideoOrRewarded("rewarded", XX, RX)
+       willRequestBanner() {
+         return "undefined" !== typeof window.aiptag.adplayer
```

#### 10. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L116-L119` → after: `L75-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L75-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/169.js#L75-L86) · [Before (L116-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/169.js#L116-L119)

```diff
-       canShowBloxdAd(XX) {
-         for (const RX in GX)
-           if (XX.adId in GX[RX]) return !1;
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

#### 11. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L121-L149` → after: `L88-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L88-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/169.js#L88-L91) · [Before (L121-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/169.js#L121-L149)

```diff
-       async renderBanner(XX) {
-         if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,nX.e)(XX)}: msn placement is already showing so not requesting`);
-         const RX = GX[XX.adType][XX.adId];
-         if ((0, AX.E)(RX)) return void console.warn(`AD ${(0,nX.e)(XX)}: no msn placement is configured for this bloxd placement so not showing any ad`);
-         const CX = [];
-         for (const fX of RX)
-           for (const XX of PX[fX])
-             if (XX.width <= window.innerWidth - 40 && XX.height <= window.innerHeight - 40) {
-               const RX = {
-                 placement: fX,
-                 width: XX.width,
-                 height: XX.height
-               };
-               if (!CX.some((XX => bX(RX, XX)))) {
-                 CX.push(RX);
-                 break
- ... (13 more removed lines; see GitHub link above)
+       clearBanner(CC) {
+         "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
+           window.aipDisplayTag.destroy(CC.divId)
+         })), console.log(`AD: Clearing aip banner ad ${CC.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
```

#### 12. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L151-L152` → after: `L93-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L93-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/169.js#L93-L96) · [Before (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/169.js#L151-L152)

```diff
-       async clearBanner(XX) {
-         null !== this.currentlyShowingBannerPlacement && (0, nX.e)(XX) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,nX.e)(XX)}: Attempting to clear msn banner ads for banner`, XX), await this.clearAllBannerAds())
+       setBannerAutoRefreshEnabled(CC, DC) {
+         window.aiptag.cmd.display.push((function() {
+           window.aipDisplayTag.setAutoRefresh(CC.divId, DC)
+         }))
```

#### 13. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L154-L162` → after: `L98-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L98-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/169.js#L98-L103) · [Before (L154-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/169.js#L154-L162)

```diff
-       async clearAllBannerAds() {
-         try {
-           if (this.isCurrentlyClearingAllBanners) return;
-           this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
-         } catch (XX) {
-           console.log("AD: Error while clearing all msn banner ads", XX)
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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/170.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/170.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251)

#### 1. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/170.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/170.js#L4)

```diff
-   7705: (XX, RX, CX) => {
+   8e3: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/170.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/170.js#L6)

```diff
-       GameDistributionSdkAdaptor: () => nX
+       AdsenseForGamesSdkAdaptor: () => PC
```

#### 3. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L8-L12` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/170.js#L8-L12) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/170.js#L8-L12)

```diff
-     var fX = CX(1451),
-       aX = CX(1262);
-     class nX extends fX.e {
-       constructor(XX) {
-         super(), this.setOnEndCb = XX, this.name = "gamedistribution"
+     var oC = lC(1532),
+       aC = lC(1290);
+     class PC extends oC.c {
+       constructor() {
+         super(), this.name = "adsense"
```

#### 4. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L15-L47` → after: `L15-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L15-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/170.js#L15-L21) · [Before (L15-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/170.js#L15-L47)

```diff
-         let XX;
-         let RX;
-         return window.GD_OPTIONS = {
-           gameId: "b35b336d21654aa5a378480d13ed7225",
-           onEvent: CX => {
-             const fX = () => {
-               RX && (window.adCompleteSoResume(), RX = !1), XX && (XX(), XX = null)
-             };
-             switch (CX.name) {
-               case "SDK_GAME_START":
-                 console.log("Gamedis SDK_GAME_START"), RX = !1, XX ? (XX(), XX = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
-                 break;
-               case "SDK_GAME_PAUSE":
-                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
-                   preventMovement: !0
-                 }), RX = !0;
- ... (17 more removed lines; see GitHub link above)
+         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(CC) {
+           window.adsbygoogle.push(CC)
+         }, window.adConfig({
+           preloadAdBreaks: "on",
+           sound: "on",
+           onReady: () => {
+             console.log("adsense for games ready")
```

#### 5. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L49-L53` → after: `L23-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L23-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/170.js#L23-L27) · [Before (L49-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/170.js#L49-L53)

```diff
-         }, await (0, aX.c)("https://html5.api.gamedistribution.com/main.min.js", {
-           id: "gamedistribution-jssdk"
-         }), new nX((RX => {
-           XX = RX
-         }))
+         }), await (0, aC.b)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
+           "data-ad-client": "ca-pub-5991928098122027",
+           "data-ad-frequency-hint": "120s",
+           type: "text/javascript"
+         }), console.log("Loaded adsense for games"), new PC
```

#### 6. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L56-L64` → after: `L30-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L30-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/170.js#L30-L49) · [Before (L56-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/170.js#L56-L64)

```diff
-         this.setOnEndCb(XX), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
-       }
-       willRequestBanner() {
-         return void 0 !== window.gdsdk.AdType.Display
-       }
-       renderBanner(XX) {
-         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(XX.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, XX.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
-           containerId: XX.divId
-         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((XX => console.info(XX)))) : console.error("window.gdsdk.AdType.Display is undefined")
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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/171.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/171.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d)

#### 1. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/171.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/171.js#L4)

```diff
-   7714: (XX, RX, CX) => {
+   8007: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/171.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/171.js#L6)

```diff
-       CoolMathGamesSdkAdaptor: () => nX
+       AditudeSdkAdaptor: () => AC
```

#### 3. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L8-L10` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/171.js#L8-L14) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/171.js#L8-L10)

```diff
-     var fX = CX(1451),
-       aX = CX(1262);
-     class nX extends fX.e {
+     var oC = lC(1532),
+       aC = lC(1290);
+     const PC = {
+       video: "pb-slot-interstitial-video",
+       rewarded: "pb-slot-rewarded-video"
+     };
+     class AC extends oC.c {
```

#### 4. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L12-L24` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/171.js#L16) · [Before (L12-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/171.js#L12-L24)

```diff
-         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
-           console.error("adBreakStartCallback not set")
-         }, this.adBreakCompleteCallback = () => {
-           console.error("adBreakCompleteCallback not set")
-         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
-       }
-       doAdBreakStart() {
-         this.adBreakStartCallback();
-         const XX = document.getElementsByClassName("ads-popup");
-         for (const RX of XX) RX instanceof HTMLElement && (RX.style.position = "fixed")
-       }
-       doAdBreakComplete() {
-         this.adBreakCompleteCallback()
+         super(), this.name = "aditude"
```

#### 5. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L27` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/171.js#L19-L21) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/171.js#L27)

```diff
-         return await (0, aX.c)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, aX.c)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new nX
+         return window.tude = window.tude || {
+           cmd: []
+         }, await (0, aC.b)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new AC
```

#### 6. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L30-L36` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/171.js#L24) · [Before (L30-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/171.js#L30-L36)

```diff
-         this.adBreakStartCallback = () => {
-           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
-             preventMovement: !0
-           })
-         }, this.adBreakCompleteCallback = () => {
-           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), XX()
-         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
+         this.playVideoOrRewarded("video", CC, CC)
```

#### 7. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L38-L43` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/171.js#L26-L27) · [Before (L38-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/171.js#L38-L43)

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

#### 8. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L45-L51` → after: `L29-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L29-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/171.js#L29-L36) · [Before (L45-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/171.js#L45-L51)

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

#### 9. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L53` → after: `L38-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L38-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/171.js#L38-L79) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/171.js#L53)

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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/172.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/172.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413)

#### 1. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L4-L26` → after: `L5-L2863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L5-L2863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/172.js#L5-L2863) · [Before (L4-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/172.js#L4-L26)

```diff
-   7721: (XX, RX, CX) => {
-     CX.r(RX), CX.d(RX, {
-       AdMobSdkAdaptor: () => dX
-     });
-     var fX = CX(1451),
-       aX = CX(23),
-       nX = CX(1864),
-       AX = CX(148),
-       oX = CX(4724),
-       iX = CX(395),
-       LX = CX(1912);
-     const cX = {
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

#### 2. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L28-L120` → after: `L2865-L2866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R2865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L2865-L2866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/172.js#L2865-L2866) · [Before (L28-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/172.js#L28-L120)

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
-     class dX extends fX.e {
-       constructor(XX) {
-         super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.bannerFirstResponseSeen = new Set, this.fullScreenAdsInFlight = 0, this.adUnitIds = cX[XX], nX.e.on("ads.bannerStatus", (XX => {
- ... (77 more removed lines; see GitHub link above)
+       aC = oC,
+       PC = oC
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/173.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/173.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e)

#### 1. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L4-L6` → after: `L4-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/173.js#L4-L28) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/173.js#L4-L6)

```diff
-   7729: (XX, RX, CX) => {
-     CX.r(RX), CX.d(RX, {
-       AdinPlaySdkAdaptor: () => cX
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

#### 2. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L8-L105` → after: `L30-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L30-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/173.js#L30-L256) · [Before (L8-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/173.js#L8-L105)

```diff
-     var fX = CX(1451),
-       aX = CX(1262),
-       nX = CX(246),
-       AX = CX(4035),
-       oX = CX(4040);
- 
-     function iX(XX) {
-       let RX = 0;
-       XX("addEventListener", 2, ((XX, CX) => {
-         if (!CX) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
-         !1 === XX.gdprApplies && (0, AX.noteNoGdprChoiceComing)();
-         const fX = function(XX) {
-           const RX = "useractioncomplete" === XX.eventStatus || "tcloaded" === XX.eventStatus && !!XX.tcString;
-           return XX.gdprApplies && RX ? oX.c.every((RX => !0 === XX.purpose.consents[RX])) : null
-         }(XX);
-         if (null === fX) return;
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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/174.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/174.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045)

#### 1. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L4-L6` → after: `L5-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/174.js#L5-L18) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/174.js#L4-L6)

```diff
-   7735: (XX, RX, CX) => {
-     CX.r(RX), CX.d(RX, {
-       AdsenseForGamesSdkAdaptor: () => nX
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

#### 2. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L8-L12` → after: `L20-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L20-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/174.js#L20-L200) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/174.js#L8-L12)

```diff
-     var fX = CX(1451),
-       aX = CX(1262);
-     class nX extends fX.e {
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

#### 3. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L14-L21` → after: `L202-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L202-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/174.js#L202-L314) · [Before (L14-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/174.js#L14-L21)

```diff
-       static async setup() {
-         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(XX) {
-           window.adsbygoogle.push(XX)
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

#### 4. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L23-L50` → after: `L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/174.js#L316) · [Before (L23-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/174.js#L23-L50)

```diff
-         }), await (0, aX.c)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
-           "data-ad-client": "ca-pub-5991928098122027",
-           "data-ad-frequency-hint": "120s",
-           type: "text/javascript"
-         }), console.log("Loaded adsense for games"), new nX
-       }
-       playVideoAd(XX, RX) {
-         console.log("playPreroll requested");
-         let CX = !1;
-         const fX = setTimeout((() => {
-           console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), CX = !0, XX()
-         }), 3e3);
-         window.adBreak({
-           type: "video_start" === RX ? "start" : "next",
-           name: RX,
-           beforeAd: () => {
- ... (12 more removed lines; see GitHub link above)
+       }), [])
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/175.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/175.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9)

#### 1. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/175.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/175.js#L4-L6)

```diff
-   7737: (XX, RX, CX) => {
-     CX.r(RX), CX.d(RX, {
-       AditudeSdkAdaptor: () => AX
+   10256: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => KC
```

#### 2. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L8-L9` → after: `L8-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L8-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/175.js#L8-L58) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/175.js#L8-L9)

```diff
-     var fX = CX(1451),
-       aX = CX(1262);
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

#### 3. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L11-L12` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/175.js#L60-L62) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/175.js#L11-L12)

```diff
-       video: "pb-slot-interstitial-video",
-       rewarded: "pb-slot-rewarded-video"
+       floating: "settingsMenu:joystickFloating",
+       fixed_shown: "settingsMenu:joystickFixed",
+       fixed_hidden: "settingsMenu:joystickHidden"
```

#### 4. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L14-L16` → after: `L64-L1171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L64-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/175.js#L64-L1171) · [Before (L14-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/175.js#L14-L16)

```diff
-     class AX extends fX.e {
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

#### 5. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L18-L21` → after: `L1173-L1251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R1173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L1173-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/175.js#L1173-L1251) · [Before (L18-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/175.js#L18-L21)

```diff
-       static async setup() {
-         return window.tude = window.tude || {
-           cmd: []
-         }, await (0, aX.c)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new AX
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

#### 6. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L23-L24` → after: `L1253-L1478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R1253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L1253-L1478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/175.js#L1253-L1478) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/175.js#L23-L24)

```diff
-       playVideoAd(XX, RX) {
-         this.playVideoOrRewarded("video", XX, XX)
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

#### 7. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L26-L27` → after: `L1480-L1506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R1480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L1480-L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/175.js#L1480-L1506) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/175.js#L26-L27)

```diff
-       playRewarded(XX, RX) {
-         this.playVideoOrRewarded("rewarded", XX, RX)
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

#### 8. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L29-L36` → after: `L1508-L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R1508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L1508-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/175.js#L1508-L1523) · [Before (L29-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/175.js#L29-L36)

```diff
-       renderBanner(XX) {
-         const RX = this.getBaseDivId(XX.adId, XX.width, XX.height);
-         window.tude.cmd.push((function() {
-           window.tude.refreshAdsViaDivMappings([{
-             divId: XX.divId,
-             baseDivId: RX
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

#### 9. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L38-L39` → after: `L1525-L1530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R1525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L1525-L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/175.js#L1525-L1530) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/175.js#L38-L39)

```diff
-       getBaseDivId(XX, RX, CX) {
-         return `pb-slot-bloxdio-${RX}-${CX}${XX>1?`-${XX}`:""}`
+       const PC = CC.querySelector(".TouchInventoryKeys"),
+         AC = PC ? (0, gC.i)(PC.getBoundingClientRect()) : null;
+       return {
+         boxes: aC,
+         pieces: DC,
+         pairHome: AC
```

#### 10. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L41` → after: `L1532-L1870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R1532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L1532-L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/175.js#L1532-L1870) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/175.js#L41)

```diff
-       playVideoOrRewarded(XX, RX, CX) {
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

#### 11. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L43` → after: `L1872-L1890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R1872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L1872-L1890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/175.js#L1872-L1890) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/175.js#L43)

```diff
-         let aX = !1;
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

#### 12. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L45` → after: `L1892-L1929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R1892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L1892-L1929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/175.js#L1892-L1929) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/175.js#L45)

```diff
-             document.getElementById("GenericVideoWrapper").style.display = "none", aX = !0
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

#### 13. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L47-L48` → after: `L1931-L2040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R1931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L1931-L2040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/175.js#L1931-L2040) · [Before (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/175.js#L47-L48)

```diff
-           oX = (XX, RX) => {
-             console.error(`AD: Error while playing Aditude video ad: ${XX}:`, RX), AX(), CX()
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

#### 14. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L50-L76` → after: `L2042-L2044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R2042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L2042-L2044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/175.js#L2042-L2044) · [Before (L50-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/175.js#L50-L76)

```diff
-         if (console.log(`AD: Requesting Aditude ${XX} ad`), void 0 === (null === (fX = window.tude) || void 0 === fX ? void 0 : fX.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${XX} ad playing`), void oX("Aditude ad lib not loaded", null);
-         document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
-           console.log("AD: Inside Aditude window.tude.cmd.push");
-           try {
-             window.tude.requestInstreamPlayer({
-               code: nX[XX],
-               divId: "GenericVideoInner",
-               mode: "adOnly"
-             }).then((CX => {
-               console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), CX.on("playerClose", ((CX, fX) => {
-                 console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${XX} ad`), AX(), RX()
-               })).on("adPrefetchError", ((XX, RX) => {
-                 console.log("AD: Inside Aditude player.on adPrefetchError"), oX("Prefetch error", RX)
-               })).on("adError", ((XX, RX) => {
-                 console.log("AD: Inside Aditude player.on adError"), oX("Generic error", RX)
-               }));
- ... (11 more removed lines; see GitHub link above)
+           return window.addEventListener("popstate", lC), () => {
+             var DC;
+             window.removeEventListener("popstate", lC), !CC && null !== (DC = window.history.state) && void 0 !== DC && DC[cl] && window.history.back()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/176.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/176.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c)

#### 1. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L5-L2136` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/176.js#L4-L7) · [Before (L5-L2136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/176.js#L5-L2136)

```diff
-   7762: (XX, RX, CX) => {
-     var fX = CX(7770);
-     RX.e = {
-       prefix: fX.prefix,
-       iconName: fX.iconName,
-       icon: [fX.width, fX.height, fX.aliases, fX.unicode, fX.svgPathData]
-     }, RX.h = RX.e, fX.prefix, fX.iconName, fX.width, fX.height, fX.aliases, fX.unicode, fX.svgPathData, fX.aliases
-   },
-   7779: (XX, RX) => {
-     var CX = "alarm-clock",
-       fX = [9200],
-       aX = "f34e",
-       nX = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
-     RX.e = {
-       prefix: "fas",
-       iconName: CX,
- ... (2116 more removed lines; see GitHub link above)
+   10296: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => MC,
+       g: () => qC
```

#### 2. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L2138-L2166` → after: `L9-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L9-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/176.js#L9-L318) · [Before (L2138-L2166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/176.js#L2138-L2166)

```diff
-     var CX = "shield",
-       fX = [128737, "shield-blank"],
-       aX = "f132",
-       nX = "M256 0c4.6 0 9.2 1 13.4 2.9L457.8 82.8c22 9.3 38.4 31 38.3 57.2-.5 99.2-41.3 280.7-213.6 363.2-16.7 8-36.1 8-52.8 0-172.4-82.5-213.1-264-213.6-363.2-.1-26.2 16.3-47.9 38.3-57.2L242.7 2.9C246.9 1 251.4 0 256 0z";
-     RX.definition = {
-       prefix: "fas",
-       iconName: CX,
-       icon: [512, 512, fX, aX, nX]
-     }, RX.faShield = RX.definition, RX.prefix = "fas", RX.iconName = CX, RX.width = 512, RX.height = 512, RX.ligatures = fX, RX.unicode = aX, RX.svgPathData = nX, RX.aliases = fX
-   },
-   8850: (XX, RX, CX) => {
-     var fX = CX(8859);
-     RX.e = {
-       prefix: fX.prefix,
-       iconName: fX.iconName,
-       icon: [fX.width, fX.height, fX.aliases, fX.unicode, fX.svgPathData]
- ... (13 more removed lines; see GitHub link above)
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

#### 3. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L2168-L2292` → after: `L320-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L320-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/176.js#L320-L434) · [Before (L2168-L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/176.js#L2168-L2292)

```diff
-     var CX = "shield-halved",
-       fX = ["shield-alt"],
-       aX = "f3ed",
-       nX = "M256 0c4.6 0 9.2 1 13.4 2.9L457.8 82.8c22 9.3 38.4 31 38.3 57.2-.5 99.2-41.3 280.7-213.6 363.2-16.7 8-36.1 8-52.8 0-172.4-82.5-213.1-264-213.6-363.2-.1-26.2 16.3-47.9 38.3-57.2L242.7 2.9C246.9 1 251.4 0 256 0zm0 66.8l0 378.1c138-66.8 175.1-214.8 176-303.4l-176-74.6 0  … [truncated]
-     RX.definition = {
-       prefix: "fas",
-       iconName: CX,
-       icon: [512, 512, fX, aX, nX]
-     }, RX.faShieldHalved = RX.definition, RX.prefix = "fas", RX.iconName = CX, RX.width = 512, RX.height = 512, RX.ligatures = fX, RX.unicode = aX, RX.svgPathData = nX, RX.aliases = fX
-   },
-   8876: (XX, RX) => {
-     var CX = "shirt",
-       fX = [128085, "t-shirt", "tshirt"],
-       aX = "f553",
-       nX = "M320.2 112c44.2 0 80-35.8 80-80l53.5 0c17 0 33.3 6.7 45.3 18.7L617.6 169.4c12.5 12.5 12.5 32.8 0 45.3l-50.7 50.7c-12.5 12.5-32.8 12.5-45.3 0l-41.4-41.4 0 224c0 35.3-28.7 64-64 64l-192 0c-35.3 0-64-28.7-64-64l0-224-41.4 41.4c-12.5 12.5-32.8 12.5-45.3 0L22.9 214.6c-12.5 … [truncated]
-     RX.d = {
- ... (109 more removed lines; see GitHub link above)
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

#### 4. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L2294-L2434` → after: `L436-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L436-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/176.js#L436-L440) · [Before (L2294-L2434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/176.js#L2294-L2434)

```diff
-     var CX = "square-minus",
-       fX = [61767, "minus-square"],
-       aX = "f146",
-       nX = "M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm72 200l176 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-176 0c-13.3 0-24-10.7-24-24s10.7-24 24-24z";
-     RX.definition = {
-       prefix: "fas",
-       iconName: CX,
-       icon: [448, 512, fX, aX, nX]
-     }, RX.faSquareMinus = RX.definition, RX.prefix = "fas", RX.iconName = CX, RX.width = 448, RX.height = 512, RX.ligatures = fX, RX.unicode = aX, RX.svgPathData = nX, RX.aliases = fX
-   },
-   8942: (XX, RX) => {
-     var CX = "star",
-       fX = [11088, 61446],
-       aX = "f005",
-       nX = "M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 1 … [truncated]
-     RX.b = {
- ... (125 more removed lines; see GitHub link above)
+     const oC = CC => ({
+       left: CC.left,
+       top: CC.top,
+       right: CC.right,
+       bottom: CC.bottom
```

#### 5. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L2436-L2459` → after: `L442-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L442-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/176.js#L442-L579) · [Before (L2436-L2459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/176.js#L2436-L2459)

```diff
-     var CX = "trash-can",
-       fX = [61460, "trash-alt"],
-       aX = "f2ed",
-       nX = "M136.7 5.9C141.1-7.2 153.3-16 167.1-16l113.9 0c13.8 0 26 8.8 30.4 21.9L320 32 416 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l96 0 8.7-26.1zM32 144l384 0 0 304c0 35.3-28.7 64-64 64L96 512c-35.3 0-64-28.7-64-64l0-304zm88 64c-13.3 0-24 … [truncated]
-     RX.definition = {
-       prefix: "fas",
-       iconName: CX,
-       icon: [448, 512, fX, aX, nX]
-     }, RX.faTrashCan = RX.definition, RX.prefix = "fas", RX.iconName = CX, RX.width = 448, RX.height = 512, RX.ligatures = fX, RX.unicode = aX, RX.svgPathData = nX, RX.aliases = fX
-   },
-   9021: (XX, RX) => {
-     var CX = "tree-christmas",
-       fX = [127876],
-       aX = "f7db",
-       nX = "M403.8 170.2l1.8 2.6c3.7 6.2 4.2 13.9 1 20.6-3.6 7.6-11.3 12.5-19.7 12.5l-27.8 0 91.2 106.6c6.1 7.1 7.5 17.1 3.6 25.6-3.9 8.5-12.5 14-21.8 14l-53 0 103.2 120.4 2.1 2.8c4.3 6.8 5 15.4 1.5 22.8-3.9 8.5-12.5 14-21.8 14L48 512c-9.4 0-17.9-5.5-21.8-14-3.9-8.5-2.5-18.5 3.6- … [truncated]
-     RX.e = {
- ... (8 more removed lines; see GitHub link above)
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

#### 6. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L2461-L2569` → after: `L581-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L581-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/176.js#L581-L675) · [Before (L2461-L2569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/176.js#L2461-L2569)

```diff
-     var CX = "triangle-exclamation",
-       fX = [9888, "exclamation-triangle", "warning"],
-       aX = "f071",
-       nX = "M256 0c14.7 0 28.2 8.1 35.2 21l216 400c6.7 12.4 6.4 27.4-.8 39.5S486.1 480 472 480L40 480c-14.1 0-27.2-7.4-34.4-19.5s-7.5-27.1-.8-39.5l216-400c7-12.9 20.5-21 35.2-21zm0 352a32 32 0 1 0 0 64 32 32 0 1 0 0-64zm0-192c-18.2 0-32.7 15.5-31.4 33.7l7.4 104c.9 12.5 11.4 22.3  … [truncated]
-     RX.definition = {
-       prefix: "fas",
-       iconName: CX,
-       icon: [512, 512, fX, aX, nX]
-     }, RX.faTriangleExclamation = RX.definition, RX.prefix = "fas", RX.iconName = CX, RX.width = 512, RX.height = 512, RX.ligatures = fX, RX.unicode = aX, RX.svgPathData = nX, RX.aliases = fX
-   },
-   9025: (XX, RX) => {
-     var CX = "trophy",
-       fX = [127942],
-       aX = "f091",
-       nX = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14 … [truncated]
-     RX.b = {
- ... (93 more removed lines; see GitHub link above)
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

#### 7. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L2571-L2583` → after: `L677-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L677-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/176.js#L677-L705) · [Before (L2571-L2583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/176.js#L2571-L2583)

```diff
-     var CX = "user-group",
-       fX = [128101, "user-friends"],
-       aX = "f500",
-       nX = "M64 128a112 112 0 1 1 224 0 112 112 0 1 1 -224 0zM0 464c0-97.2 78.8-176 176-176s176 78.8 176 176l0 6c0 23.2-18.8 42-42 42L42 512c-23.2 0-42-18.8-42-42l0-6zM432 64a96 96 0 1 1 0 192 96 96 0 1 1 0-192zm0 240c79.5 0 144 64.5 144 144l0 22.4c0 23-18.6 41.6-41.6 41.6l-144.8 … [truncated]
-     RX.definition = {
-       prefix: "fas",
-       iconName: CX,
-       icon: [576, 512, fX, aX, nX]
-     }, RX.faUserGroup = RX.definition, RX.prefix = "fas", RX.iconName = CX, RX.width = 576, RX.height = 512, RX.ligatures = fX, RX.unicode = aX, RX.svgPathData = nX, RX.aliases = fX
-   },
-   9093: (XX, RX) => {
-     Object.defineProperty(RX, "__esModule", {
-       value: !0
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

#### 8. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L2585-L2682` → after: `L707-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L707-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/176.js#L707-L771) · [Before (L2585-L2682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/176.js#L2585-L2682)

```diff
-     var CX = "user-group-crown",
-       fX = ["users-crown"],
-       aX = "f6a5",
-       nX = "M240 128c0 35.3-28.7 64-64 64s-64-28.7-64-64l128 0zM64 25.9L64 128c0 61.9 50.1 112 112 112s112-50.1 112-112l0-102.1c0-11.9-12.5-19.6-23.2-14.3L234.3 26.8c-6.2 3.1-13.6 1.9-18.5-3L187.3-4.7c-6.2-6.2-16.4-6.2-22.6 0L136.2 23.8c-4.9 4.9-12.3 6.1-18.5 3L87.2 11.6C76.5 6.3 … [truncated]
-     RX.definition = {
-       prefix: "fas",
-       iconName: CX,
-       icon: [576, 512, fX, aX, nX]
-     }, RX.faUserGroupCrown = RX.definition, RX.prefix = "fas", RX.iconName = CX, RX.width = 576, RX.height = 512, RX.ligatures = fX, RX.unicode = aX, RX.svgPathData = nX, RX.aliases = fX
-   },
-   9096: (XX, RX) => {
-     var CX = "user-magnifying-glass",
-       fX = [],
-       aX = "e5c5",
-       nX = "M224 248c20.9 0 40.5-5.3 57.7-14.7 10.7-12.2 23.2-22.9 37.1-31.6 15.8-20.3 25.2-45.9 25.2-73.6 0-66.3-53.7-120-120-120S104 61.7 104 128 157.7 248 224 248zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c.6 0 1.1 0 1.7 0-90.9-2.1-164-76.5-164-168 … [truncated]
-     RX.e = {
- ... (82 more removed lines; see GitHub link above)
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

#### 9. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L2684-L2704` → after: `L773-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L773-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/176.js#L773-L817) · [Before (L2684-L2704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/176.js#L2684-L2704)

```diff
-     var CX = "video",
-       fX = ["video-camera"],
-       aX = "f03d",
-       nX = "M96 64c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64l256 0c35.3 0 64-28.7 64-64l0-256c0-35.3-28.7-64-64-64L96 64zM464 336l73.5 58.8c4.2 3.4 9.4 5.2 14.8 5.2 13.1 0 23.7-10.6 23.7-23.7l0-240.6c0-13.1-10.6-23.7-23.7-23.7-5.4 0-10.6 1.8-14.8 5.2L464 176 464 336z";
-     RX.definition = {
-       prefix: "fas",
-       iconName: CX,
-       icon: [576, 512, fX, aX, nX]
-     }, RX.faVideo = RX.definition, RX.prefix = "fas", RX.iconName = CX, RX.width = 576, RX.height = 512, RX.ligatures = fX, RX.unicode = aX, RX.svgPathData = nX, RX.aliases = fX
-   },
-   9149: (XX, RX, CX) => {
-     var fX = CX(9143);
-     RX.d = {
-       prefix: fX.prefix,
-       iconName: fX.iconName,
-       icon: [fX.width, fX.height, fX.aliases, fX.unicode, fX.svgPathData]
- ... (5 more removed lines; see GitHub link above)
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

#### 10. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L2706-L2722` → after: `L819-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L819-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/176.js#L819-L820) · [Before (L2706-L2722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/176.js#L2706-L2722)

```diff
-     var CX = "volume",
-       fX = [128265, "volume-medium"],
-       aX = "f6a8",
-       nX = "M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 … [truncated]
-     RX.definition = {
-       prefix: "fas",
-       iconName: CX,
-       icon: [512, 512, fX, aX, nX]
-     }, RX.faVolume = RX.definition, RX.prefix = "fas", RX.iconName = CX, RX.width = 512, RX.height = 512, RX.ligatures = fX, RX.unicode = aX, RX.svgPathData = nX, RX.aliases = fX
-   },
-   9162: (XX, RX, CX) => {
-     var fX = CX(9166);
-     RX.e = {
-       prefix: fX.prefix,
-       iconName: fX.iconName,
-       icon: [fX.width, fX.height, fX.aliases, fX.unicode, fX.svgPathData]
- ... (1 more removed lines; see GitHub link above)
+     const oC = "controllerOpenKeyboard",
+       aC = "controllerKeyboardVisible"
```

#### 11. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L2724-L2726` → after: `L822-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L822-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/176.js#L822-L829) · [Before (L2724-L2726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/176.js#L2724-L2726)

```diff
-   9166: (XX, RX) => {
-     Object.defineProperty(RX, "__esModule", {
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

#### 12. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L2728-L2767` → after: `L831-L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L831-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/176.js#L831-L917) · [Before (L2728-L2767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/176.js#L2728-L2767)

```diff
-     var CX = "volume-low",
-       fX = [128264, "volume-down"],
-       aX = "f027",
-       nX = "M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227 … [truncated]
-     RX.definition = {
-       prefix: "fas",
-       iconName: CX,
-       icon: [448, 512, fX, aX, nX]
-     }, RX.faVolumeLow = RX.definition, RX.prefix = "fas", RX.iconName = CX, RX.width = 448, RX.height = 512, RX.ligatures = fX, RX.unicode = aX, RX.svgPathData = nX, RX.aliases = fX
-   },
-   9173: (XX, RX, CX) => {
-     var fX = CX(9157);
-     RX.c = {
-       prefix: fX.prefix,
-       iconName: fX.iconName,
-       icon: [fX.width, fX.height, fX.aliases, fX.unicode, fX.svgPathData]
- ... (24 more removed lines; see GitHub link above)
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

#### 13. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L2769-L2834` → after: `L919-L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L919-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/176.js#L919-L941) · [Before (L2769-L2834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/176.js#L2769-L2834)

```diff
-     var CX = "wifi",
-       fX = ["wifi-3", "wifi-strong"],
-       aX = "f1eb",
-       nX = "M288 96c-90.9 0-173.2 36-233.7 94.6-12.7 12.3-33 12-45.2-.7s-12-33 .7-45.2C81.7 74.9 179.9 32 288 32S494.3 74.9 566.3 144.7c12.7 12.3 13 32.6 .7 45.2s-32.6 13-45.2 .7C461.2 132 378.9 96 288 96zM240 432a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM168 326.2c-11.7 13.3-31.9 14.5 … [truncated]
-     RX.definition = {
-       prefix: "fas",
-       iconName: CX,
-       icon: [576, 512, fX, aX, nX]
-     }, RX.faWifi = RX.definition, RX.prefix = "fas", RX.iconName = CX, RX.width = 576, RX.height = 512, RX.ligatures = fX, RX.unicode = aX, RX.svgPathData = nX, RX.aliases = fX
-   },
-   9191: (XX, RX, CX) => {
-     var fX = CX(9186);
-     RX.b = {
-       prefix: fX.prefix,
-       iconName: fX.iconName,
-       icon: [fX.width, fX.height, fX.aliases, fX.unicode, fX.svgPathData]
- ... (50 more removed lines; see GitHub link above)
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
+ ... (7 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L2837` → after: `L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/176.js#L944) · [Before (L2837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/176.js#L2837)

```diff
-       e: () => nX
+       f: () => LC
```

#### 15. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L2839-L2842` → after: `L946-L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L946-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/176.js#L946-L958) · [Before (L2839-L2842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/176.js#L2839-L2842)

```diff
-     var fX = {
-         prefix: "fas",
-         iconName: "shirt",
-         icon: [640, 512, [128085, "t-shirt", "tshirt"], "f553", "M320.2 112c44.2 0 80-35.8 80-80l53.5 0c17 0 33.3 6.7 45.3 18.7L617.6 169.4c12.5 12.5 12.5 32.8 0 45.3l-50.7 50.7c-12.5 12.5-32.8 12.5-45.3 0l-41.4-41.4 0 224c0 35.3-28.7 64-64 64l-192 0c-35.3 0-64-28.7-64-64l0-224-4 … [truncated]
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
```

#### 16. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L2844-L2845` → after: `L960-L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L960-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/176.js#L960-L1068) · [Before (L2844-L2845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/176.js#L2844-L2845)

```diff
-       aX = fX,
-       nX = fX
+       damageTaken: {
+         pattern: [45],
+         priority: 3,
+         minGapMs: 250
+       },
+       fishBite: {
+         pattern: null,
+         priority: 3,
+         minGapMs: 0
+       },
+       death: {
+         pattern: [60, 70, 120],
+         priority: 4,
+         minGapMs: 0
+       },
+       lockReady: {
+ ... (93 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/177.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/177.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046)

#### 1. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L4-L24` → after: `L4-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L4-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/177.js#L4-L88) · [Before (L4-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/177.js#L4-L24)

```diff
-   9338: (XX, RX) => {
-     var CX = "youtube",
-       fX = [61802],
-       aX = "f167",
-       nX = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
-     RX.c = {
-       prefix: "fab",
-       iconName: CX,
-       icon: [576, 512, fX, aX, nX]
-     }, RX.g = RX.c
-   },
-   37668: (XX, RX) => {
-     var CX = "anchor",
-       fX = [9875],
-       aX = "f13d",
-       nX = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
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

#### 2. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L26-L28` → after: `L90-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L90-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/177.js#L90-L93) · [Before (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/177.js#L26-L28)

```diff
-   7899: (XX, RX) => {
-     Object.defineProperty(RX, "__esModule", {
-       value: !0
+   10116: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => PC,
+       g: () => aC
```

#### 3. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L30-L38` → after: `L95-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L95-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/177.js#L95-L108) · [Before (L30-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/177.js#L30-L38)

```diff
-     var CX = "bolt",
-       fX = [9889, "zap"],
-       aX = "f0e7",
-       nX = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
-     RX.definition = {
-       prefix: "fas",
-       iconName: CX,
-       icon: [448, 512, fX, aX, nX]
-     }, RX.faBolt = RX.definition, RX.prefix = "fas", RX.iconName = CX, RX.width = 448, RX.height = 512, RX.ligatures = fX, RX.unicode = aX, RX.svgPathData = nX, RX.aliases = fX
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

#### 4. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L40-L49` → after: `L110-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L110-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/177.js#L110-L144) · [Before (L40-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/177.js#L40-L49)

```diff
-   7970: (XX, RX) => {
-     var CX = "circle",
-       fX = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       aX = "f111",
-       nX = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     RX.b = {
-       prefix: "fas",
-       iconName: CX,
-       icon: [512, 512, fX, aX, nX]
-     }, RX.e = RX.b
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

#### 5. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L51-L60` → after: `L146-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L146-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/177.js#L146-L168) · [Before (L51-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/177.js#L51-L60)

```diff
-   37673: (XX, RX) => {
-     var CX = "cloud",
-       fX = [9729],
-       aX = "f0c2",
-       nX = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
-     RX.b = {
-       prefix: "fas",
-       iconName: CX,
-       icon: [576, 512, fX, aX, nX]
-     }, RX.e = RX.b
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

#### 6. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L62-L71` → after: `L170-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L170-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/177.js#L170-L239) · [Before (L62-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/177.js#L62-L71)

```diff
-   37680: (XX, RX) => {
-     var CX = "club",
-       fX = [9827],
-       aX = "f327",
-       nX = "M380 160.1c2.6-10.2 4-21 4-32.1 0-70.7-57.3-128-128-128S128 57.3 128 128c0 11.1 1.4 21.8 4 32.1-1.3 0-2.7-.1-4-.1-70.7 0-128 57.3-128 128S57.3 416 128 416c38.2 0 72.5-16.8 96-43.3l0 75.3-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32s-14.3-32-32-3 … [truncated]
-     RX.b = {
-       prefix: "fas",
-       iconName: CX,
-       icon: [512, 512, fX, aX, nX]
-     }, RX.c = RX.b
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

#### 7. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L73-L82` → after: `L241-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L241-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/177.js#L241-L313) · [Before (L73-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/177.js#L73-L82)

```diff
-   37689: (XX, RX) => {
-     var CX = "diamond",
-       fX = [9830],
-       aX = "f219",
-       nX = "M17 215L215 17C225.9 6.1 240.6 0 256 0s30.1 6.1 41 17L495 215c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41L297 495c-10.9 10.9-25.6 17-41 17s-30.1-6.1-41-17L17 297C6.1 286.1 0 271.4 0 256s6.1-30.1 17-41z";
-     RX.b = {
-       prefix: "fas",
-       iconName: CX,
-       icon: [512, 512, fX, aX, nX]
-     }, RX.d = RX.b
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

#### 8. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L84-L93` → after: `L315-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L315-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/177.js#L315-L334) · [Before (L84-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/177.js#L84-L93)

```diff
-   8306: (XX, RX) => {
-     var CX = "flag",
-       fX = [127988, 61725],
-       aX = "f024",
-       nX = "M64 32C64 14.3 49.7 0 32 0S0 14.3 0 32L0 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-121.6 62.7-18.8c41.9-12.6 87.1-8.7 126.2 10.9 42.7 21.4 92.5 24 137.2 7.2l37.1-13.9c12.5-4.7 20.8-16.6 20.8-30l0-247.7c0-23-24.2-38-44.8-27.7l-11.8 5.9c-44.9 22.5-97.8 22.5-142.8 0-36.4- … [truncated]
-     RX.d = {
-       prefix: "fas",
-       iconName: CX,
-       icon: [448, 512, fX, aX, nX]
-     }, RX.e = RX.d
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

#### 9. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L95-L104` → after: `L336-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L336-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/177.js#L336-L464) · [Before (L95-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/177.js#L95-L104)

```diff
-   8439: (XX, RX) => {
-     var CX = "heart",
-       fX = [128153, 128154, 128155, 128156, 128420, 129293, 129294, 129505, 9829, 10084, 61578],
-       aX = "f004",
-       nX = "M241 87.1l15 20.7 15-20.7C296 52.5 336.2 32 378.9 32 452.4 32 512 91.6 512 165.1l0 2.6c0 112.2-139.9 242.5-212.9 298.2-12.4 9.4-27.6 14.1-43.1 14.1s-30.8-4.6-43.1-14.1C139.9 410.2 0 279.9 0 167.7l0-2.6C0 91.6 59.6 32 133.1 32 175.8 32 216 52.5 241 87.1z";
-     RX.b = {
-       prefix: "fas",
-       iconName: CX,
-       icon: [512, 512, fX, aX, nX]
-     }, RX.d = RX.b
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

#### 10. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L106-L115` → after: `L466-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L466-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/177.js#L466-L664) · [Before (L106-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/177.js#L106-L115)

```diff
-   37694: (XX, RX) => {
-     var CX = "hexagon",
-       fX = [11043],
-       aX = "f312",
-       nX = "M33.5 220.3c-12.7 22.2-12.7 49.4 0 71.5l96.2 168.1c12.8 22.4 36.7 36.2 62.5 36.2l191.6 0c25.8 0 49.7-13.8 62.5-36.2l96.2-168.1c12.7-22.2 12.7-49.4 0-71.5L446.3 52.2C433.5 29.8 409.6 16 383.8 16L192.2 16c-25.8 0-49.7 13.8-62.5 36.2L33.5 220.3z";
-     RX.d = {
-       prefix: "fas",
-       iconName: CX,
-       icon: [576, 512, fX, aX, nX]
-     }, RX.e = RX.d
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

#### 11. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L117-L126` → after: `L666-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L666-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/177.js#L666-L674) · [Before (L117-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/177.js#L117-L126)

```diff
-   8649: (XX, RX) => {
-     var CX = "moon",
-       fX = [127769, 9214],
-       aX = "f186",
-       nX = "M256 0C114.6 0 0 114.6 0 256S114.6 512 256 512c68.8 0 131.3-27.2 177.3-71.4 7.3-7 9.4-17.9 5.3-27.1s-13.7-14.9-23.8-14.1c-4.9 .4-9.8 .6-14.8 .6-101.6 0-184-82.4-184-184 0-72.1 41.5-134.6 102.1-164.8 9.1-4.5 14.3-14.3 13.1-24.4S322.6 8.5 312.7 6.3C294.4 2.2 275.4 0 256 … [truncated]
-     RX.d = {
-       prefix: "fas",
-       iconName: CX,
-       icon: [512, 512, fX, aX, nX]
-     }, RX.h = RX.d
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

#### 12. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L128-L137` → after: `L676-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L676-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/177.js#L676-L754) · [Before (L128-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/177.js#L128-L137)

```diff
-   8752: (XX, RX) => {
-     var CX = "person-military-pointing",
-       fX = [],
-       aX = "e54a",
-       nX = "M214.9 14.1C202 15.2 192 26 192 39 192 52.8 203.2 64 217 64l151 0c8.8 0 16-7.2 16-16l0-30.6C384 8 376 .7 366.7 1.4L214.9 14.1zM208 112c0 44.2 35.8 80 80 80s80-35.8 80-80c0-5.5-.6-10.8-1.6-16L209.6 96c-1 5.2-1.6 10.5-1.6 16zM40 224c-22.1 0-40 17.9-40 40s17.9 40 40 40l1 … [truncated]
-     RX.c = {
-       prefix: "fas",
-       iconName: CX,
-       icon: [512, 512, fX, aX, nX]
-     }, RX.d = RX.c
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

#### 13. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L139-L141` → after: `L756-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L756-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/177.js#L756-L759) · [Before (L139-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/177.js#L139-L141)

```diff
-   7770: (XX, RX) => {
-     Object.defineProperty(RX, "__esModule", {
-       value: !0
+   35868: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => aC,
+       f: () => AC
```

#### 14. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L143-L150` → after: `L761-L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L761-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/177.js#L761-L1002) · [Before (L143-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/177.js#L143-L150)

```diff
-     var CX = "plus",
-       fX = [10133, 61543, "add"],
-       aX = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
-     RX.definition = {
-       prefix: "fas",
-       iconName: CX,
-       icon: [448, 512, fX, "2b", aX]
-     }, RX.faPlus = RX.definition, RX.prefix = "fas", RX.iconName = CX, RX.width = 448, RX.height = 512, RX.ligatures = fX, RX.unicode = "2b", RX.svgPathData = aX, RX.aliases = fX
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

#### 15. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L152-L161` → after: `L1004-L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1004-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/177.js#L1004-L1005) · [Before (L152-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/177.js#L152-L161)

```diff
-   8924: (XX, RX) => {
-     var CX = "snowflake",
-       fX = [10052, 10054],
-       aX = "f2dc",
-       nX = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
-     RX.c = {
-       prefix: "fas",
-       iconName: CX,
-       icon: [512, 512, fX, aX, nX]
-     }, RX.g = RX.c
+   20008: CC => {
+     CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAFT2lUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNS41LjAiPgog … [truncated]
```

#### 16. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L163-L172` → after: `L1007-L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1007-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/177.js#L1007-L1008) · [Before (L163-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/177.js#L163-L172)

```diff
-   37698: (XX, RX) => {
-     var CX = "spade",
-       fX = [9824],
-       aX = "f2f4",
-       nX = "M220.6 14.9C230.1 5.3 243 0 256.5 0s26.4 5.3 35.9 14.9L475 197.5c50 50 50 131 0 181s-131 50-181 0l-5.5-5.5 0 75 32 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-128 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l32 0 0-75-5.5 5.5c-50 50-131 50-181 0s-50-131 0-181L220.6 14.9z";
-     RX.b = {
-       prefix: "fas",
-       iconName: CX,
-       icon: [512, 512, fX, aX, nX]
-     }, RX.e = RX.b
+   22049: CC => {
+     CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAABgWlDQ1BzUkdCIElFQzYxOTY2LTIuMQAAKJF1kc8rRFEUxz9miMYIsbCweGlYDflREymLmRgKizHKYPPmmTejZsbrvZFkq2wVJTZ+LfgL2CprpYiUbFkTG/ScZ6Zmkjm3c8/nfu89p3vPBVc0rWWsym7IZHNmJBxUZmKzSvUzNbTSyCAeVbOMiamRKGXt444K … [truncated]
```

#### 17. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L174-L183` → after: `L1010-L1011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1010-L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/177.js#L1010-L1011) · [Before (L174-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/177.js#L174-L183)

```diff
-   8931: (XX, RX) => {
-     var CX = "sparkle",
-       fX = [],
-       aX = "e5d6",
-       nX = "M278.5 15.6C275 6.2 266 0 256 0s-19 6.2-22.5 15.6L174.2 174.2 15.6 233.5C6.2 237 0 246 0 256s6.2 19 15.6 22.5l158.6 59.4 59.4 158.6C237 505.8 246 512 256 512s19-6.2 22.5-15.6l59.4-158.6 158.6-59.4C505.8 275 512 266 512 256s-6.2-19-15.6-22.5L337.8 174.2 278.5 15.6z";
-     RX.b = {
-       prefix: "fas",
-       iconName: CX,
-       icon: [512, 512, fX, aX, nX]
-     }, RX.e = RX.b
+   24421: CC => {
+     CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGtJREFUGJVjYKAC+A/FDAwMDAxMuBR9fr6D4esduAasCv9/fr6D4cX7yyiC6Ar/f36+g4GBgYFBQlAXp0K4InTTGBgYGBjRrYOZxPTVg4FbBUUNROHXO6iYgYHhv3eYEHafImMXfz6siggCADC+M1RlDaxOAAAAAElFTkSuQmCC"
```

#### 18. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L185-L194` → after: `L1013-L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1013-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/177.js#L1013-L1014) · [Before (L185-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/177.js#L185-L194)

```diff
-   37705: (XX, RX) => {
-     var CX = "square",
-       fX = [9632, 9723, 9724, 61590],
-       aX = "f0c8",
-       nX = "M64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32z";
-     RX.d = {
-       prefix: "fas",
-       iconName: CX,
-       icon: [448, 512, fX, aX, nX]
-     }, RX.h = RX.d
+   26042: CC => {
+     CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAE9JREFUGJVjYCASMKLx/+OSR1b4/z9PMqqqL3OxGcbwHxl3MXj9/8+T/B+LLQgNNVHm/6E24FT4f2qRG9xUXAqRFTHgUoiuCNnNWD1COQAAFWcvZJ927BwAAAAASUVORK5CYII="
```

#### 19. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L196-L205` → after: `L1016-L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1016-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/177.js#L1016-L1017) · [Before (L196-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/177.js#L196-L205)

```diff
-   8942: (XX, RX) => {
-     var CX = "star",
-       fX = [11088, 61446],
-       aX = "f005",
-       nX = "M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 1 … [truncated]
-     RX.b = {
-       prefix: "fas",
-       iconName: CX,
-       icon: [576, 512, fX, aX, nX]
-     }, RX.c = RX.b
+   27708: CC => {
+     CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAH1JREFUGJVjYKAC+A/FDAwMDAxMuBSdyDdkWLzBGKYBq8L/J+wNGR4se4IiiK7w/wl7QwYGBgYGBS0ZnArhih5cQzUNWeH/E/mGcAUKWjIMtwuZGGIDzjIwMDAwwgkGBob/UIfDQWzAWQbvMCHGraveYXoCGbv482HxJxEAAJssJtLE … [truncated]
```

#### 20. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L207-L215` → after: `L1019-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1019-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/177.js#L1019-L1020) · [Before (L207-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/177.js#L207-L215)

```diff
-   37711: (XX, RX) => {
-     var CX = [9728],
-       fX = "f185",
-       aX = "M288-32c8.4 0 16.3 4.4 20.6 11.7L364.1 72.3 468.9 46c8.2-2 16.9 .4 22.8 6.3S500 67 498 75.1l-26.3 104.7 92.7 55.5c7.2 4.3 11.7 12.2 11.7 20.6s-4.4 16.3-11.7 20.6L471.7 332.1 498 436.8c2 8.2-.4 16.9-6.3 22.8S477 468 468.9 466l-104.7-26.3-55.5 92.7c-4.3 7.2-12.2 11.7-20 … [truncated]
-     RX.d = {
-       prefix: "fas",
-       iconName: "sun",
-       icon: [576, 512, CX, fX, aX]
-     }, RX.e = RX.d
+   27729: CC => {
+     CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAItJREFUGJVjYKAA/Ifh3nJb/Arv7E79X+Mp+p+BgeH/1EYX7Ir299n8v7M79f/+PhuYyQwMDAwMTOgqZXU1GR5fvs4gq6vJcGd3KswpDCzoCmGKHl++zrB3901UybBACwYGBob/NZ6icLfBMFSOgRHJbQwMDAwMjkVHGMICLRiRDVq1 … [truncated]
```

#### 21. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L217-L226` → after: `L1022-L1023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1022-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/177.js#L1022-L1023) · [Before (L217-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/177.js#L217-L226)

```diff
-   37714: (XX, RX) => {
-     var CX = "triangle",
-       fX = [9650],
-       aX = "f2ec",
-       nX = "M291.2 21C284.2 8.1 270.7 0 256 0s-28.2 8.1-35.2 21L4.8 421c-6.7 12.4-6.4 27.4 .8 39.5S25.9 480 40 480l432 0c14.1 0 27.1-7.4 34.4-19.5s7.5-27.1 .8-39.5L291.2 21z";
-     RX.c = {
-       prefix: "fas",
-       iconName: CX,
-       icon: [512, 512, fX, aX, nX]
-     }, RX.g = RX.c
+   40630: CC => {
+     CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAASElEQVR4nGNgIAP8x4FRwP9sF+X/XVEGKDjbRRlDMVjww44uFHyyKw5TIUjC2n4BXBGIjVMh0SaSpHBBkC0Y41IIVkxM8BAEAGLKe3rsiWx2AAAAAElFTkSuQmCC"
```

#### 22. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L228-L237` → after: `L1025-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1025-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/177.js#L1025-L1026) · [Before (L228-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/177.js#L228-L237)

```diff
-   9050: (XX, RX) => {
-     var CX = "user",
-       fX = [128100, 62144, 62470, "user-alt", "user-large"],
-       aX = "f007",
-       nX = "M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z";
-     RX.e = {
-       prefix: "fas",
-       iconName: CX,
-       icon: [448, 512, fX, aX, nX]
-     }, RX.h = RX.e
+   40638: CC => {
+     CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
```

#### 23. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L239-L248` → after: `L1028-L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1028-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/177.js#L1028-L1029) · [Before (L239-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/177.js#L239-L248)

```diff
-   9204: (XX, RX) => {
-     var CX = "wrench",
-       fX = [128295],
-       aX = "f0ad",
-       nX = "M509.4 98.6c7.6-7.6 20.3-5.7 24.1 4.3 6.8 17.7 10.5 37 10.5 57.1 0 88.4-71.6 160-160 160-17.5 0-34.4-2.8-50.2-8L146.9 498.9c-28.1 28.1-73.7 28.1-101.8 0s-28.1-73.7 0-101.8L232 210.2c-5.2-15.8-8-32.6-8-50.2 0-88.4 71.6-160 160-160 20.1 0 39.4 3.7 57.1 10.5 10 3.8 11.8  … [truncated]
-     RX.c = {
-       prefix: "fas",
-       iconName: CX,
-       icon: [576, 512, fX, aX, nX]
-     }, RX.d = RX.c
+   40645: CC => {
+     CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
```

#### 24. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L250-L256` → after: `L1031-L1032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1031-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/177.js#L1031-L1032) · [Before (L250-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/177.js#L250-L256)

```diff
-   9216: (XX, RX, CX) => {
-     var fX = CX(7899);
-     RX.b = {
-       prefix: fX.prefix,
-       iconName: fX.iconName,
-       icon: [fX.width, fX.height, fX.aliases, fX.unicode, fX.svgPathData]
-     }, RX.c = RX.b, fX.prefix, fX.iconName, fX.width, fX.height, fX.aliases, fX.unicode, fX.svgPathData, fX.aliases
+   40652: CC => {
+     CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAT0lEQVR4nGNgIAP8h2JcfDD4X2lg/D9RRhQmCWbnq6piKAYrRMf52BSCTHAU54QrArGRbEA18ev3X3CFIDZOq2GmwkzDqxAdY/U5DkwaAACgalVtqFSm5wAAAABJRU5ErkJggg=="
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/178.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/178.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2)

#### 1. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L5-L14` → after: `L4-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L4-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/178.js#L4-L88) · [Before (L5-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/178.js#L5-L14)

```diff
-   37668: (XX, RX) => {
-     var CX = "anchor",
-       fX = [9875],
-       aX = "f13d",
-       nX = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
-     RX.e = {
-       prefix: "fas",
-       iconName: CX,
-       icon: [576, 512, fX, aX, nX]
-     }, RX.g = RX.e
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

#### 2. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L16-L28` → after: `L90-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L90-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/178.js#L90-L107) · [Before (L16-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/178.js#L16-L28)

```diff
-   7899: (XX, RX) => {
-     Object.defineProperty(RX, "__esModule", {
-       value: !0
-     });
-     var CX = "bolt",
-       fX = [9889, "zap"],
-       aX = "f0e7",
-       nX = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
-     RX.definition = {
-       prefix: "fas",
-       iconName: CX,
-       icon: [448, 512, fX, aX, nX]
-     }, RX.faBolt = RX.definition, RX.prefix = "fas", RX.iconName = CX, RX.width = 448, RX.height = 512, RX.ligatures = fX, RX.unicode = aX, RX.svgPathData = nX, RX.aliases = fX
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

#### 3. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L30-L39` → after: `L109-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L109-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/178.js#L109-L127) · [Before (L30-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/178.js#L30-L39)

```diff
-   7970: (XX, RX) => {
-     var CX = "circle",
-       fX = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       aX = "f111",
-       nX = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     RX.b = {
-       prefix: "fas",
-       iconName: CX,
-       icon: [512, 512, fX, aX, nX]
-     }, RX.e = RX.b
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

#### 4. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L41-L432` → after: `L129-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L129-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/178.js#L129-L243) · [Before (L41-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/178.js#L41-L432)

```diff
-   37673: (XX, RX) => {
-     var CX = "cloud",
-       fX = [9729],
-       aX = "f0c2",
-       nX = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
-     RX.b = {
-       prefix: "fas",
-       iconName: CX,
-       icon: [576, 512, fX, aX, nX]
-     }, RX.e = RX.b
-   },
-   37680: (XX, RX) => {
-     var CX = "club",
-       fX = [9827],
-       aX = "f327",
-       nX = "M380 160.1c2.6-10.2 4-21 4-32.1 0-70.7-57.3-128-128-128S128 57.3 128 128c0 11.1 1.4 21.8 4 32.1-1.3 0-2.7-.1-4-.1-70.7 0-128 57.3-128 128S57.3 416 128 416c38.2 0 72.5-16.8 96-43.3l0 75.3-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32s-14.3-32-32-3 … [truncated]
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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/179.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/179.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14)

#### 1. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/179.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/179.js#L4)

```diff
-   10057: (XX, RX, CX) => {
+   10156: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/179.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/179.js#L6)

```diff
-       e: () => oX
+       c: () => AC
```

#### 3. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L8-L32` → after: `L8-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/179.js#L8-L22) · [Before (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/179.js#L8-L32)

```diff
-     var fX = CX(23),
-       aX = CX(1275),
-       nX = CX(5869),
-       AX = CX(1373);
- 
-     function oX(XX) {
-       let {
-         note: RX
-       } = XX;
-       const {
-         t: CX
-       } = (0, aX.E)(), {
-         clientEscMenuOptions: oX
-       } = (0, fX.n)(["clientEscMenuOptions"]);
-       return (0, AX.jsx)(nX.e, {
-         label: CX("touchSettings:actionButtons"),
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

#### 4. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L35-L38` → after: `L25-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L25-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/179.js#L25-L29) · [Before (L35-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/179.js#L35-L38)

```diff
-   10047: (XX, RX, CX) => {
-     CX.d(RX, {
-       e: () => lC,
-       h: () => qC
+   64999: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       getClientGameLeaderboardKey: () => oC.m,
+       getClientGameMapKey: () => oC.p,
+       shopIsEmpty: () => aC.c
```

#### 5. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L40-L220` → after: `L31-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L31-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/179.js#L31-L34) · [Before (L40-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/179.js#L40-L220)

```diff
-     var fX = CX(1275),
-       aX = CX(58),
-       nX = CX(2206),
-       AX = CX(2214),
-       oX = CX(1189),
-       iX = CX.n(oX),
-       LX = CX(1590),
-       cX = CX(23),
-       dX = CX(104),
-       hX = CX(123),
-       PX = CX(5869),
-       GX = CX(3460),
-       NX = CX(305),
-       eX = CX(2220),
-       bX = CX(2225),
-       QX = CX(10053),
- ... (165 more removed lines; see GitHub link above)
+     var oC = lC(3597),
+       aC = lC(10156)
+   },
+   10159: (CC, DC, lC) => {
```

#### 6. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L222-L225` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/179.js#L36) · [Before (L222-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/179.js#L222-L225)

```diff
-       var CX;
-       XX.contains(document.activeElement) && RX.focus({
-         preventScroll: !0
-       }), null === (CX = (0, MX.h)()) || void 0 === CX || CX.handOverPadFocus(XX, RX)
+       return !CC.hidden && (DC || !CC.isRewardedAd)
```

#### 7. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L229-L231` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/179.js#L40) · [Before (L229-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/179.js#L229-L231)

```diff
-       const RX = XX.closest("[data-hud-row]"),
-         CX = null === RX || void 0 === RX ? void 0 : RX.querySelector(".HudElementRowName");
-       return !(!RX || !CX) && (KX(RX, CX), !0)
+       return "object" === typeof CC ? CC.option : CC
```

#### 8. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L967-L1530` → after: `L45-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L45-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/179.js#L45-L48) · [Before (L967-L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/179.js#L967-L1530)

```diff
-       let {
-         selected: CX,
-         layout: aX,
-         actionButtons: nX,
-         keyNames: AX,
-         overlaps: oX,
-         scaleCaps: cX,
-         joystickFixed: dX,
-         onScale: hX,
-         onHidden: PX,
-         onReset: GX,
-         locked: NX,
-         lockable: eX,
-         onLocked: bX,
-         extra: QX
-       } = XX;
- ... (548 more removed lines; see GitHub link above)
+       if ("dropdown" === (null === (lC = CC.userInput) || void 0 === lC ? void 0 : lC.type) && "object" === typeof CC.userInput.dropdownOptions[0]) {
+         for (const lC of CC.userInput.dropdownOptions)
+           if (aC(lC) === DC) return "object" === typeof lC ? lC.cost : CC.cost;
+         console.error("Didn't find matching option for dropdown item. Item:", CC, "input:", DC)
```

#### 9. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L1700-L3264` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/179.js#L55-L56) · [Before (L1700-L3264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/179.js#L1700-L3264)

```diff
-       const {
-         layout: CX,
-         orientation: nX,
-         selected: AX,
-         onSelect: oX,
-         onMove: LX,
-         canMove: cX,
-         actionButtons: dX,
-         joystickFixed: hX,
-         presence: PX,
-         keyNames: NX,
-         maxHeight: eX,
-         fill: bX = !1,
-         apiRef: QX
-       } = XX, {
-         t: TX
- ... (1549 more removed lines; see GitHub link above)
+       const aC = null !== (oC = lC.excludedPlayers) && void 0 !== oC ? oC : [DC];
+       return CC.filter((CC => !aC.includes(CC)))
```

#### 10. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L3538-L3666` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/179.js#L62-L63) · [Before (L3538-L3666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/179.js#L3538-L3666)

```diff
-       p: () => GX,
-       s: () => NX,
-       u: () => hX,
-       y: () => PX
-     });
-     var fX = CX(27),
-       aX = CX(1851),
-       nX = CX(9854),
-       AX = CX(9857),
-       oX = CX(3403);
-     const iX = XX => (0, AX.i)(XX),
-       LX = XX => {
-         const RX = XX.getBoundingClientRect();
-         return {
-           x: RX.left + RX.width / 2,
-           y: RX.top + RX.height / 2
- ... (113 more removed lines; see GitHub link above)
+       n: () => oC
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/180.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/180.js` (97 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19)

#### 1. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L4)

```diff
-   10105: (XX, RX, CX) => {
+   10211: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L7` → after: `L7-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L7-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L7-L11) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L7)

```diff
-       f: () => xX
+       g: () => vC,
+       h: () => cC,
+       j: () => bC,
+       n: () => LC,
+       o: () => kC
```

#### 3. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L9-L32` → after: `L13-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L13-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L13-L56) · [Before (L9-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L9-L32)

```diff
-     var fX = CX(58),
-       aX = CX(27),
-       nX = CX(3570),
-       AX = CX(4641),
-       oX = CX(10114);
-     const iX = 6,
-       LX = 4,
-       cX = ["HudMove-inventory", "HudLocked-inventory"];
- 
-     function dX(XX) {
-       let {
-         left: RX,
-         right: CX,
-         height: fX,
-         rowTop: aX,
-         besideBottom: nX,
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

#### 4. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L42-L52` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L61-L62) · [Before (L42-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L42-L52)

```diff
-       return function(XX) {
-         const RX = [],
-           CX = (XX, fX) => {
-             const aX = XX.getBoundingClientRect();
-             if (aX.width > 0 && aX.height > 0) RX.push(XX);
-             else if (fX < 2)
-               for (const RX of Array.from(XX.children)) CX(RX, fX + 1)
-           };
-         for (const fX of XX) CX(fX, 0);
-         return RX
-       }(hX(XX).flatMap((XX => XX.classList.contains("AuraBarWrapper") ? [] : XX.classList.contains("BottomScreenStatBarList") ? Array.from(XX.children) : [XX]))).filter((XX => !XX.matches(GX)))
+       CC.unfreezeWorldMatrix();
+       for (const DC of CC.getChildren()) LC(DC)
```

#### 5. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L54-L69` → after: `L64-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L64-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L64-L79) · [Before (L54-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L54-L69)

```diff
-     const GX = "[data-over-keys]",
-       NX = 8;
- 
-     function eX(XX, RX, CX) {
-       const fX = (XX.top + XX.bottom) / 2;
-       let aX = XX.bottom;
-       for (let AX = 0; AX <= RX.length; AX++) {
-         const CX = aX - (XX.bottom - XX.top),
-           nX = RX.filter((RX => RX.left < XX.right && RX.right > XX.left && RX.top < aX + NX && RX.bottom > CX));
-         if (0 === nX.length) break;
-         const AX = Math.min(...nX.map((XX => XX.top)));
-         if (AX < fX) return 0;
-         aX = AX - NX
-       }
-       const nX = Math.ceil(XX.bottom - aX);
-       return XX.top - nX < CX ? 0 : nX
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

#### 6. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L73-L75` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L83) · [Before (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L73-L75)

```diff
-       var CX;
-       const fX = null === (CX = XX.querySelector(":scope > .AuraBarWrapper")) || void 0 === CX ? void 0 : CX.getBoundingClientRect();
-       return (fX && fX.height > 0 ? fX.top : RX) - LX
+       for (const lC of [CC, ...CC.getChildMeshes()]) "isVisible" in lC && (lC.isVisible = DC)
```

#### 7. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L79-L98` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L86-L89) · [Before (L79-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L79-L98)

```diff
-     function TX(XX, RX, CX, fX, aX) {
-       const nX = XX => XX.map((XX => XX.getBoundingClientRect())),
-         AX = dX({
-           ...CX,
-           obstacles: nX(CX.obstacles.filter((XX => !XX.matches(QX))))
-         }),
-         oX = RX.ownerDocument.defaultView,
-         iX = `${null===oX||void 0===oX?void 0:oX.innerWidth}x${null===oX||void 0===oX?void 0:oX.innerHeight}:${fX}:${Math.round(CX.rowTop)}`,
-         LX = XX.get(RX),
-         cX = (null === LX || void 0 === LX ? void 0 : LX.at) === iX ? (hX = LX.rise, PX = AX, null === hX ? PX : null === PX ? hX : Math.max(hX, PX)) : AX;
-       var hX, PX;
-       const GX = dX({
-         ...CX,
-         besideBottom: null === cX ? CX.besideBottom : CX.rowTop - cX,
-         obstacles: nX(CX.obstacles)
-       });
- ... (4 more removed lines; see GitHub link above)
+     function cC(CC) {
+       const DC = new Map;
+       for (const lC of CC.getNodes()) DC.set(lC.name, lC);
+       return DC
```

#### 8. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L102` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L93) · [Before (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L102)

```diff
-       XX.classList.toggle(RX, null !== fX), null === fX ? XX.style.removeProperty(CX) : XX.style.setProperty(CX, `${fX}px`)
+       bC(CC, !0), (0, PC.q)(CC, DC.overlayColour), lC.attachTransformNode(CC, oC, lC.getNamedNode(oC, DC.destNode))
```

#### 9. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L104-L116` → after: `L95-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L95-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L95-L159) · [Before (L104-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L104-L116)

```diff
-     const jX = new WeakMap,
-       SX = new WeakMap,
-       zX = "(orientation: portrait) and (max-width: 600px)";
- 
-     function WX(XX, RX) {
-       const CX = XX.getBoundingClientRect();
-       if (0 === CX.width) return null;
-       const fX = [CX, ...Array.from(XX.children).filter((XX => !(XX => RX.contains(XX.classList.contains("ShopKey") ? "HudMove-shop" : "HudMove-bag"))(XX))).map((XX => XX.getBoundingClientRect())).filter((XX => XX.width > 0))];
-       return {
-         left: Math.min(...fX.map((XX => XX.left))),
-         top: Math.min(...fX.map((XX => XX.top))),
-         right: Math.max(...fX.map((XX => XX.right))),
-         bottom: Math.max(...fX.map((XX => XX.bottom)))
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

#### 10. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L119-L136` → after: `L162-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L162-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L162-L215) · [Before (L119-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L119-L136)

```diff
- 
-     function ZX(XX) {
-       let {
-         slotsLeft: RX,
-         slotsRight: CX,
-         width: fX,
-         zoneRight: aX
-       } = XX;
-       const nX = Math.max(0, Math.floor(CX - RX - fX));
-       return null === aX ? 0 : Math.min(nX, Math.max(0, Math.ceil(aX + iX - RX)))
-     }
- 
-     function JX(XX) {
-       var RX;
-       const CX = XX.getBoundingClientRect();
-       if (0 === CX.width) return null;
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

#### 11. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L143-L180` → after: `L219-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L219-L220) · [Before (L143-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L143-L180)

```diff
-       UX(XX) && UX(XX),
-         function(XX) {
-           var RX, CX;
-           const fX = XX.documentElement.classList;
-           if (!fX.contains("TouchHotbar") || !fX.contains("TouchHotbarKeysAbove") || cX.some((XX => fX.contains(XX))) || !1 !== (null === (RX = XX.defaultView) || void 0 === RX || null === (CX = RX.matchMedia) || void 0 === CX ? void 0 : CX.call(RX, zX).matches)) return;
-           const aX = XX.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
-             nX = null === aX || void 0 === aX ? void 0 : aX.closest(".BottomMiddleElements"),
-             AX = null === aX || void 0 === aX ? void 0 : aX.parentElement;
-           if (!aX || !nX || !AX || nX.classList.contains("TouchInventoryOpen") || aX.querySelector("[data-pressing]")) return;
-           const oX = WX(aX, fX),
-             iX = AX.getBoundingClientRect().top,
-             LX = oX && TX(jX, nX, {
-               left: oX.left,
-               right: oX.right,
-               height: oX.bottom - oX.top,
-               rowTop: iX,
- ... (22 more removed lines; see GitHub link above)
+       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+       return new hC.tQ(CC[0] * DC, CC[1] * DC, CC[2] * DC)
```

#### 12. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L182-L221` → after: `L222-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L222-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L222-L226) · [Before (L182-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L182-L221)

```diff
- 
-     function UX(XX) {
-       var RX, CX, fX, aX;
-       const nX = XX.documentElement.classList;
-       if (!nX.contains("TouchHotbar") || nX.contains("TouchHotbarKeysAbove") || cX.some((XX => nX.contains(XX))) || null === (RX = XX.defaultView) || void 0 === RX || null === (CX = RX.matchMedia) || void 0 === CX || !CX.call(RX, FX).matches) return !1;
-       const AX = XX.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
-         oX = null === AX || void 0 === AX ? void 0 : AX.parentElement,
-         iX = null === AX || void 0 === AX ? void 0 : AX.closest(".BottomMiddleElements"),
-         LX = null === iX || void 0 === iX ? void 0 : iX.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
-       if (!AX || !oX || !iX || !LX || iX.classList.contains("TouchInventoryOpen")) return !1;
-       const dX = AX.getBoundingClientRect();
-       if (0 === dX.width) return !1;
-       const hX = XX.querySelector(".JoystickZone"),
-         GX = LX.getBoundingClientRect(),
-         NX = oX.getBoundingClientRect().top,
-         eX = ZX({
- ... (24 more removed lines; see GitHub link above)
+     class TC {
+       constructor(CC, DC) {
+         this.mr = CC, this.scale = DC, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promi … [truncated]
+       }
+       async setPet(CC) {
```

#### 13. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L223-L264` → after: `L228-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L228-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L228-L235) · [Before (L223-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L223-L264)

```diff
-         const fX = null === (RX = XX.current) || void 0 === RX ? void 0 : RX.closest(".BottomMiddleElements");
-         if (!fX || CX) return;
-         const oX = new ResizeObserver((() => {
-             dX(!1)
-           })),
-           iX = () => {
-             oX.disconnect();
-             const XX = document.querySelector(".JoystickZone");
-             for (const RX of [XX, fX, fX.querySelector(".HotBarGameItemsContainer"), ...PX(fX), ...fX.querySelectorAll(GX)]) RX && oX.observe(RX)
-           };
-         let LX = null,
-           cX = !1;
-         const dX = XX => {
-             cX ||= XX, LX ??= requestAnimationFrame((() => {
-               LX = null, cX && (cX = !1, iX()), MX(document)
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

#### 14. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L266` → after: `L237-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L237-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L237-L324) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L266)

```diff
-       }), [XX, RX, CX])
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

#### 15. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L268-L280` → after: `L326-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L326-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L326-L328) · [Before (L268-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L268-L280)

```diff
-   },
-   10114: (XX, RX, CX) => {
-     CX.d(RX, {
-       b: () => dX,
-       d: () => eX
-     });
-     var fX = CX(58),
-       aX = CX(27),
-       nX = CX(10088),
-       AX = CX(3570),
-       oX = CX(10099),
-       iX = CX(10095),
-       LX = CX(4641);
+     var dC = lC(42942),
+       MC = lC(42951),
+       IC = lC(42964);
```

#### 16. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L283-L284` → after: `L331-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L331-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L331-L342) · [Before (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L283-L284)

```diff
-       const RX = XX.getBoundingClientRect();
-       return RX.width > 0 && RX.height > 0 ? (0, nX.i)(RX) : null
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

#### 17. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L288-L290` → after: `L346-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L346-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L346-L350) · [Before (L288-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L288-L290)

```diff
-       const RX = XX.ownerDocument.documentElement.classList,
-         CX = XX.classList.contains("ShopKey") ? "HudHide-shop" : XX.classList.contains("BagKey") ? "HudHide-bag" : null;
-       return null !== CX && (RX.contains(CX) || RX.contains("HudHide-inventory")) ? null : cX(XX)
+       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const oC = new dC.b(CC, lC);
+       DC.sideOrientation = dC.b._GetDefaultSideOrientation(DC.sideOrientation), oC._originalBuilderSideOrientation = DC.sideOrientation;
+       return eC(DC).applyToMesh(oC, DC.updatable), DC.sourcePlane && (oC.translate(DC.sourcePlane.normal, -DC.sourcePlane.d), oC.setDirection(DC.sourcePlane.normal.scale(-1))), oC
```

#### 18. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L292-L305` → after: `L352-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L352-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L352-L565) · [Before (L292-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L292-L305)

```diff
- 
-     function hX(XX) {
-       const RX = cX(XX),
-         CX = XX.firstElementChild;
-       if (null === RX) return null;
-       const {
-         x: fX,
-         y: aX
-       } = (0, nX.b)(RX), AX = CX.offsetWidth / 2, oX = CX.offsetHeight / 2;
-       return {
-         left: fX - AX,
-         top: aX - oX,
-         right: fX + AX,
-         bottom: aX + oX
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

#### 19. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L310-L313` → after: `L612-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L612-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L612-L623) · [Before (L310-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L310-L313)

```diff
-       const CX = XX.ownerDocument.createElement("div");
-       CX.className = `TouchSlotProbe TouchSlot${RX}`, XX.append(CX);
-       const fX = cX(CX);
-       return CX.remove(), fX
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

#### 20. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L318-L334` → after: `L627-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L627-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L627-L660) · [Before (L318-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L318-L334)

```diff
-       const CX = RX.map((RX => ({
-         slot: RX,
-         face: PX(XX, RX)
-       })));
-       if (CX.every((XX => {
-           let {
-             face: RX
-           } = XX;
-           return null === RX
-         }))) return null;
-       return function(XX, RX) {
-         const CX = [...RX],
-           fX = [],
-           aX = [];
-         for (const {
-             face: oX,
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

#### 21. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L336-L343` → after: `L662-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L662-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L662-L668) · [Before (L336-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L336-L343)

```diff
-           of XX) null !== oX && (CX.some((XX => (0, nX.n)(oX, XX, iX.d))) ? aX.push(LX) : (fX.push(LX), CX.push(oX)));
-         const AX = [...fX, ...aX];
-         return XX.map((XX => {
-           let {
-             slot: RX,
-             face: CX
-           } = XX;
-           return null === CX ? RX : AX.shift()
+         }, this.closed = !1, this.resetCamera(), null === (lC = kD) || void 0 === lC || lC.set(null);
+         const oC = CC.getBoundingClientRect();
+         xD(oC.width, oC.height), nD++, oD.stopRenderLoop(), oD.runRenderLoop((() => {
+           var CC, DC, lC, oC;
+           null === (CC = bD) || void 0 === CC || CC.render(oD.getDeltaTime());
+           const aC = performance.now() / 1e3;
+           null === (DC = cD) || void 0 === DC || DC.writePoses(aC), null === (lC = hD) || void 0 === lC || lC.writePose(aC), null === (oC = kD) || void 0 === oC || oC.update(aD, QD.rise), PD.render()
```

#### 22. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L345-L350` → after: `L670-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L670-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L670-L677) · [Before (L345-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L345-L350)

```diff
-       }(CX, [...[...XX.querySelectorAll(":scope > .TouchKeyHit")].filter((XX => XX.classList.contains("BoostKey") || !RX.some((RX => XX.classList.contains(`TouchSlot${RX}`))))).map(hX), ...[...XX.ownerDocument.querySelectorAll(GX)].map(dX)].filter((XX => null !== XX)))
-     }
- 
-     function eX(XX, RX) {
-       const [CX, nX] = (0, fX.useState)((() => (0, oX.n)(XX)));
-       return (0, fX.useLayoutEffect)((() => {
+       }
+       isReady() {
+         return !!AD
+       }
+       setCosmetic(CC, DC) {
+         ED(CC, DC)
+       }
+       setNametag(CC) {
```

#### 23. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L352` → after: `L679-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L679-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L679-L681) · [Before (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L352)

```diff
-         const fX = RX.current;
+         null === (DC = kD) || void 0 === DC || DC.set(CC)
+       }
+       playEmote(CC) {
```

#### 24. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L354-L359` → after: `L683-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L683-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L683-L693) · [Before (L354-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L354-L359)

```diff
-         const iX = (0, oX.n)(XX),
-           cX = () => {
-             const XX = NX(fX, iX);
-             nX((RX => {
-               const CX = null !== XX && void 0 !== XX ? XX : RX.length === iX.length ? RX : iX;
-               return CX.join() === RX.join() ? RX : CX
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

#### 25. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L361-L368` → after: `L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L695) · [Before (L361-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L361-L368)

```diff
-           };
-         cX(), window.addEventListener("resize", cX);
-         const dX = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(cX);
-         null === dX || void 0 === dX || dX.observe(null !== (CX = fX.closest(".BottomRightElements")) && void 0 !== CX ? CX : fX);
-         const hX = [(0, aX.m)(AX.f, cX), (0, aX.m)(LX.b, cX), (0, aX.m)(AX.q, cX)];
-         return () => {
-           window.removeEventListener("resize", cX), null === dX || void 0 === dX || dX.disconnect();
-           for (const XX of hX) XX()
+           })), await XD())
```

#### 26. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L370-L400` → after: `L697-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L697-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L697-L714) · [Before (L370-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L370-L400)

```diff
-       }), [XX, RX]), CX.length === (0, oX.n)(XX).length ? CX : (0, oX.n)(XX)
-     }
-   },
-   10088: (XX, RX, CX) => {
-     CX.d(RX, {
-       C: () => dX,
-       E: () => iX,
-       G: () => hX,
-       I: () => LX,
-       J: () => GX,
-       K: () => nX,
-       b: () => aX,
-       f: () => oX,
-       i: () => fX,
-       k: () => NX,
-       n: () => PX,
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

#### 27. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L405-L410` → after: `L719-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L719-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L719-L727) · [Before (L405-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L405-L410)

```diff
-       return 0 === XX.length ? null : XX.reduce(((XX, RX) => ({
-         left: Math.min(XX.left, RX.left),
-         top: Math.min(XX.top, RX.top),
-         right: Math.max(XX.right, RX.right),
-         bottom: Math.max(XX.bottom, RX.bottom)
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

#### 28. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L414-L420` → after: `L731-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L731-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L731-L777) · [Before (L414-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L414-L420)

```diff
-       const CX = Math.max(0, (RX - (XX.right - XX.left)) / 2),
-         fX = Math.max(0, (RX - (XX.bottom - XX.top)) / 2);
-       return {
-         left: XX.left - CX,
-         top: XX.top - fX,
-         right: XX.right + CX,
-         bottom: XX.bottom + fX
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
+ ... (31 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L424-L425` → after: `L827-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L827-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L827-L829) · [Before (L424-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L424-L425)

```diff
-     function oX(XX, RX) {
-       return RX.x >= XX.left && RX.x <= XX.right && RX.y >= XX.top && RX.y <= XX.bottom
+     function KC(CC) {
+       var DC, lC;
+       return null !== (DC = null === (lC = aC) || void 0 === lC ? void 0 : lC.has(CC)) && void 0 !== DC && DC
```

#### 30. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L428-L433` → after: `L838-L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L838-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L838-L845) · [Before (L428-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L428-L433)

```diff
-     function iX(XX, RX, CX) {
-       let fX = null,
-         nX = 1 / 0;
-       for (const {
-           id: aX,
-           box: AX
+     function aC() {
+       var CC, DC;
+       return null !== (CC = null === (DC = screen.orientation) || void 0 === DC ? void 0 : DC.type) && void 0 !== CC ? CC : innerWidth > innerHeight ? "landscape" : "portrait"
+     }
+     const PC = new class {
+       constructor() {
+         this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
+           document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
```

#### 31. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L439-L449` → after: `L848-L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L848-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L848-L849) · [Before (L439-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L439-L449)

```diff
-       if (null !== fX) return fX;
-       let iX = 1 / 0;
-       for (const {
-           id: LX,
-           box: cX
-         }
-         of RX) {
-         if (!oX(AX(cX, CX), XX)) continue;
-         const RX = aX(cX),
-           nX = Math.hypot(XX.x - RX.x, XX.y - RX.y);
-         nX < iX && (iX = nX, fX = LX)
+       isHeld() {
+         return this.holding && aC() !== this.heldOrientation && (this.holding = !1), this.holding
```

#### 32. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L451-L459` → after: `L851-L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L851-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L851-L854) · [Before (L451-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L451-L459)

```diff
-       return fX
-     }
- 
-     function LX(XX, RX, CX) {
-       return {
-         left: CX.left,
-         top: CX.top,
-         right: XX - CX.right,
-         bottom: RX - CX.bottom
+       hold() {
+         this.heldOrientation = aC(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
+           this.holding && (0, oC.sr)(new Error("Game view size held for 60 s"))
+         }), 6e4)
```

#### 33. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L461-L467` → after: `L856-L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L856-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L856-L863) · [Before (L461-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L461-L467)

```diff
-     }
- 
-     function cX(XX, RX, CX, fX) {
-       const aX = (XX, RX, CX) => Math.max(Math.min(RX, 0), Math.min(Math.max(CX, 0), XX));
-       return {
-         x: aX(RX, fX.left - XX.left, fX.right - XX.right),
-         y: aX(CX, fX.top - XX.top, fX.bottom - XX.bottom)
+       release() {
+         clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
+           if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
+           else {
+             this.holding = !1;
+             for (const CC of this.resizers) CC()
+           }
+         }), 1e3)
```

#### 34. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L469-L477` → after: `L865-L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L865-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L865-L876) · [Before (L469-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L469-L477)

```diff
-     }
- 
-     function dX(XX, RX, CX, fX, aX) {
-       const nX = XX.dx * fX + RX,
-         AX = XX.dy * aX + CX,
-         oX = XX => Math.max(-1, Math.min(1, XX));
-       return {
-         dx: oX(nX / fX),
-         dy: oX(AX / aX)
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

#### 35. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L480-L484` → after: `L879-L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L879-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L879-L880) · [Before (L480-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L480-L484)

```diff
- 
-     function hX(XX, RX, CX, fX) {
-       return RX <= 0 || CX <= 0 ? 1 : Math.max(.05, Math.min(1, XX / RX, fX / CX))
-     }
- 
+   },
+   38051: (CC, DC, lC) => {
```

#### 36. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L486` → after: `L882-L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L882-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L882-L884) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L486)

```diff
-       return Math.min(XX.right, RX.right) - Math.max(XX.left, RX.left) > CX && Math.min(XX.bottom, RX.bottom) - Math.max(XX.top, RX.top) > CX
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(CC, DC).getContext("2d", lC);
+       const oC = document.createElement("canvas");
+       return oC.width = CC, oC.height = DC, oC.getContext("2d", lC)
```

#### 37. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L490-L494` → after: `L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L888) · [Before (L490-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L490-L494)

```diff
-       const CX = (XX, RX, CX, fX) => RX - XX > fX - CX ? CX - XX > RX - fX ? fX - RX : CX - XX : XX < CX ? CX - XX : RX > fX ? fX - RX : 0;
-       return {
-         x: CX(XX.left, XX.right, RX.left, RX.right),
-         y: CX(XX.top, XX.bottom, RX.top, RX.bottom)
-       }
+       return CC.getContext("2d", DC)
```

#### 38. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L496` → after: `L890-L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L890-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L890-L895) · [Before (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L496)

```diff
- 
+     lC.d(DC, {
+       e: () => aC,
+       g: () => oC
+     })
+   },
+   43526: (CC, DC, lC) => {
```

#### 39. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L498-L503` → after: `L897-L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L897-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L897-L912) · [Before (L498-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L498-L503)

```diff
-       return PX(XX, {
-         left: 0,
-         top: 0,
-         right: RX,
-         bottom: CX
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

#### 40. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L506-L516` → after: `L926-L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L926-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L926-L929) · [Before (L506-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L506-L516)

```diff
-     function eX(XX, RX) {
-       let {
-         avoid: CX = null,
-         bounds: fX = null
-       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, aX = 0, nX = 1 / 0;
-       return XX.forEach(((XX, AX) => {
-         const oX = RX.filter((RX => PX(XX, RX, 0))).length,
-           iX = null !== fX && (XX.left < fX.left || XX.top < fX.top || XX.right > fX.right || XX.bottom > fX.bottom),
-           LX = oX + (CX && PX(XX, CX, 0) ? 1e3 : 0) + (iX ? 1e6 : 0);
-         LX < nX && (aX = AX, nX = LX)
-       })), aX
+     function PC(CC, DC, lC) {
+       let [PC, AC] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [CC, DC], KC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : oC, LC = Math.min(Number.isFinite(lC) && lC > 0 ? lC : 1, aC);
+       const vC = Math.max(0, PC, CC) * Math.max(0, AC, DC) * LC * LC;
+       return vC > KC && (LC *= Math.sqrt(KC / vC)), [Math.max(1, Math.floor(Math.max(0, CC) * LC)), Math.max(1, Math.floor(Math.max(0, DC) * LC))]
```

#### 41. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L519` → after: `L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L932) · [Before (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L519)

```diff
-   10082: (XX, RX, CX) => {
+   38076: (CC, DC, lC) => {
```

#### 42. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L521-L526` → after: `L934-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L934-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L934-L935) · [Before (L521-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L521-L526)

```diff
-       A: () => LX,
-       B: () => PX,
-       E: () => hX,
-       H: () => dX,
-       c: () => oX,
-       f: () => uX,
+       d: () => nC,
+       e: () => BC,
```

#### 43. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L528-L533` → after: `L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L937) · [Before (L528-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L528-L533)

```diff
-       l: () => QX,
-       m: () => iX,
-       n: () => GX,
-       p: () => cX,
-       s: () => SX,
-       w: () => jX
+       j: () => ZC
```

#### 44. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L535-L536` → after: `L939-L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L939-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L939-L956) · [Before (L535-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L535-L536)

```diff
-     var fX = CX(10088),
-       aX = CX(3500);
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

#### 45. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L538-L586` → after: `L958-L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L958-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L958-L974) · [Before (L538-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L538-L586)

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
-         ...Object.fromEntries(aX.J.map((XX => [XX, "menu"])))
-       },
- ... (33 more removed lines; see GitHub link above)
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

#### 46. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L588-L602` → after: `L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L976) · [Before (L588-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L588-L602)

```diff
-       GX = new Map([
-         ["cluster", oX],
-         ["inventory", iX]
-       ]),
-       NX = ["cluster"],
-       eX = [...NX, ...aX.z.filter((XX => !NX.includes(XX) && !nX[XX]))],
-       bX = XX => [XX, ...AX(XX).flatMap(bX)],
-       QX = eX.flatMap(bX).map((XX => ({
-         id: XX,
-         label: `hudLayout:${XX}`,
-         ...aX.y[XX],
-         parent: nX[XX]
-       }))),
-       TX = Object.fromEntries(QX.map((XX => [XX.id, XX]))),
-       uX = "data-hud-el";
+       nC = Object.fromEntries(Object.values(xC).map((CC => [wC(CC), CC])));
```

#### 47. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L604-L612` → after: `L978-L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L978-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L978-L979) · [Before (L604-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L604-L612)

```diff
-     function jX(XX, RX, CX, fX) {
-       const aX = CX(function(XX, RX) {
-           return "attack" !== XX || RX ? TX[XX].label : "hudLayout:attackContext"
-         }(XX, RX)),
-         nX = fX[XX];
-       return nX ? CX("hudLayout:slotWithKey", {
-         slot: aX,
-         key: nX
-       }) : aX
+     function wC(CC) {
+       return `team-${CC.iconName}`
```

#### 48. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L615-L616` → after: `L999-L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L999-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L999-L1014) · [Before (L615-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L615-L616)

```diff
-     function SX(XX, RX, CX, fX) {
-       return XX.map((XX => jX(XX, RX, CX, fX))).join(", ")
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

#### 49. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L619` → after: `L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L1017) · [Before (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L619)

```diff
-   10099: (XX, RX, CX) => {
+   10262: (CC, DC, lC) => {
```

#### 50. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L621-L629` → after: `L1019-L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1019-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L1019-L1022) · [Before (L621-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L621-L629)

```diff
-       A: () => iX,
-       d: () => oX,
-       g: () => nX,
-       k: () => aX,
-       n: () => AX,
-       q: () => hX,
-       r: () => LX,
-       v: () => dX,
-       x: () => cX
+       e: () => aC,
+       i: () => AC,
+       m: () => KC,
+       n: () => LC
```

#### 51. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L631-L632` → after: `L1024-L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1024-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L1024-L1117) · [Before (L631-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L631-L632)

```diff
-     var fX = CX(3500);
-     const aX = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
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
+ ... (78 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L634-L642` → after: `L1119-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1119-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L1119-L1126) · [Before (L634-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L634-L642)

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

#### 53. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L646-L660` → after: `L1130-L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1130-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L1130-L1151) · [Before (L646-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L646-L660)

```diff
-       return XX ? ["X"] : ["P", "X"]
-     }
-     const oX = Object.freeze({
-       faces: null,
-       names: Object.freeze({}),
-       shop: !0,
-       bag: !0,
-       sprint: !0,
-       items: null,
-       rowIcons: fX.J,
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

#### 54. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L663-L674` → after: `L1154-L1182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1154-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L1154-L1182) · [Before (L663-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L663-L674)

```diff
-       const fX = XX.querySelector(".InGameUi .TouchComponentsButtons");
-       if (!fX) return oX;
-       const nX = {},
-         AX = {};
-       for (const oX of aX) {
-         const XX = fX.querySelector(`.TouchSlot${oX} > .TouchKey`);
-         if (XX) {
-           var iX, LX;
-           nX[oX] = XX.cloneNode(!0);
-           const RX = (null !== (iX = null === (LX = XX.querySelector(".TouchKeyLabel")) || void 0 === LX ? void 0 : LX.textContent) && void 0 !== iX ? iX : "").split(/\s+/).filter((XX => !/[\d\xd7]/.test(XX))).join(" ");
-           RX && (AX[oX] = RX)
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

#### 55. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L676-L678` → after: `L1184-L1204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1184-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L1184-L1204) · [Before (L676-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L676-L678)

```diff
-       const cX = RX => {
-           const CX = XX.querySelector(`.InGameUi ${RX}`);
-           return null !== CX && !CX.classList.contains("Hidden")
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

#### 56. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L680` → after: `L1206-L1222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1206-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L1206-L1222) · [Before (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L680)

```diff
-         dX = [...XX.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((XX => XX.cloneNode(!0)));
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

#### 57. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L682-L689` → after: `L1224-L1292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1224-L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L1224-L1292) · [Before (L682-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L682-L689)

```diff
-         faces: Object.keys(nX).length > 0 ? nX : null,
-         names: AX,
-         shop: cX(".TouchInventoryKey.ShopKey"),
-         bag: cX(".TouchInventoryKey.BagKey"),
-         sprint: cX(".TouchSprintHit"),
-         items: dX.length > 0 ? dX : null,
-         rowIcons: RX,
-         pinnedIcons: CX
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

#### 58. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L694-L697` → after: `L1329-L1339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1329-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L1329-L1339) · [Before (L694-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L694-L697)

```diff
-       const {
-         faces: CX
-       } = XX;
-       return null === CX || aX.some((XX => nX[XX] === RX && void 0 !== CX[XX]))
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

#### 59. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L701-L704` → after: `L1343-L1401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1343-L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L1343-L1401) · [Before (L701-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L701-L704)

```diff
-       const CX = {};
-       for (const fX of [...AX(RX), "G"]) {
-         const RX = XX.names[fX];
-         RX && (CX[nX[fX]] = RX)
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

#### 60. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L709-L715` → after: `L1406-L1407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1406-L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L1406-L1407) · [Before (L709-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L709-L715)

```diff
-     function dX(XX, RX) {
-       const {
-         faces: CX
-       } = XX;
-       if (null === CX) return [];
-       const fX = new Set(Object.keys(CX).map((XX => nX[XX])));
-       return AX(RX).filter((XX => !fX.has(nX[XX])))
+     function QC(CC) {
+       return void 0 !== CC && "rank" !== CC.kind
```

#### 61. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L719` → after: `L1411-L1413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1411-L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L1411-L1413) · [Before (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L719)

```diff
-       XX.replaceChildren(...[...RX.childNodes].map((XX => XX.cloneNode(!0))))
+       const lC = QC(CC),
+         oC = QC(DC);
+       return void 0 === CC && !oC || !lC && void 0 === DC ? 0 : lC !== oC ? .5 * PC.HORIZONTAL_PADDING : 0
```

#### 62. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L721-L740` → after: `L1415-L1431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1415-L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L1415-L1431) · [Before (L721-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L721-L740)

```diff
-   },
-   10095: (XX, RX, CX) => {
-     CX.d(RX, {
-       d: () => oX,
-       e: () => cX
-     });
-     var fX = CX(10088),
-       aX = CX(10082),
-       nX = CX(3500),
-       AX = CX(3548);
-     const oX = 2,
-       iX = new Set(["effects"]),
-       LX = (XX, RX, CX) => {
-         const fX = (0, aX.p)(RX).includes(XX) ? XX : (0, aX.p)(XX).includes(RX) ? RX : null;
-         if (null === fX || "joystick" === fX || "chat" === fX) return !1;
-         const oX = fX === XX ? RX : XX;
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

#### 63. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L743-L746` → after: `L1451-L1472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1451-L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L1451-L1472) · [Before (L743-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L743-L746)

```diff
-     function cX(XX, RX, CX, cX) {
-       const dX = XX => (0, aX.H)(XX).some((XX => (0, nX.w)(CX.hudElements, XX) || (0, AX.v)(XX, CX, cX)));
-       if (dX(XX) || iX.has(XX)) return [];
-       const hX = XX => {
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

#### 64. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L748-L753` → after: `L1474-L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1474-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L1474-L1475) · [Before (L748-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L748-L753)

```diff
-           return "bag" === XX && 1 !== (null !== (RX = null === (fX = CX.hudElements.shop) || void 0 === fX ? void 0 : fX[2]) && void 0 !== RX ? RX : 1) || (0, aX.H)(XX).some((XX => void 0 !== CX.hudElements[XX]))
-         },
-         PX = aX.n.get(XX),
-         GX = RX.filter((RX => {
-           let {
-             id: CX
+           const {
+             rank: cC
```

#### 65. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L755-L765` → after: `L1477-L1515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1477-L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L1477-L1515) · [Before (L755-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L755-L765)

```diff
-           return PX ? PX.has(CX) && !dX(CX) : CX === XX
-         })),
-         NX = new Set;
-       for (const aX of RX) aX.id === XX || null !== PX && void 0 !== PX && PX.has(aX.id) || NX.has(aX.id) || dX(aX.id) || iX.has(aX.id) || GX.some((XX => {
-         let {
-           id: RX,
-           box: nX
-         } = XX;
-         return !LX(RX, aX.id, CX) && (hX(RX) || hX(aX.id)) && (0, fX.n)(nX, aX.box, oX)
-       })) && NX.add(aX.id);
-       return [...NX]
+           KC.fillStyle = cC.mainRGB, KC.fillRect(DC, lC, oC, aC);
+           const hC = LC.rankIcon(cC.icon);
+           if (!hC) return;
+           const kC = AC / hC.height,
+             QC = DC + (oC - hC.width * kC) / 2,
+             rC = lC + (aC - AC) / 2,
+             yC = new Path2D(hC.path),
+             iC = PC.TEXT_SHADOW_WIDTH,
+             XC = (null === (vC = cC.nameTag) || void 0 === vC ? void 0 : vC.iconShadowRGB) || "black";
+           for (const PC of [-1, 1])
+             for (const CC of [-1, 1]) nC(KC, yC, QC + iC * PC, rC + iC * CC, kC, XC);
+           nC(KC, yC, QC, rC, kC, (null === (bC = cC.nameTag) || void 0 === bC ? void 0 : bC.iconRGB) || "white")
+         }(CC, DC, lC, KC, oC, aC, LC), KC
+       }
+       if (0 === CC.text.length) return 0;
+       const hC = KC(CC.size);
+ ... (23 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L768` → after: `L1518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L1518) · [Before (L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L768)

```diff
-   9854: (XX, RX, CX) => {
+   38131: (CC, DC, lC) => {
```

#### 67. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L771-L780` → after: `L1521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L1521) · [Before (L771-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L771-L780)

```diff
-       h: () => fX
-     });
-     const fX = "controllerOpenKeyboard",
-       aX = "controllerKeyboardVisible"
-   },
-   9970: (XX, RX, CX) => {
-     CX.d(RX, {
-       b: () => bX,
-       d: () => jX,
-       h: () => uX,
+       f: () => DD,
```

#### 68. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L782-L783` → after: `L1523-L1528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1523-L1528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L1523-L1528) · [Before (L782-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L782-L783)

```diff
-       j: () => SX,
-       l: () => zX
+       k: () => mC,
+       o: () => fC,
+       p: () => GC,
+       s: () => aD,
+       u: () => WC,
+       y: () => OC
```

#### 69. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L785-L807` → after: `L1530-L1585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1530-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L1530-L1585) · [Before (L785-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L785-L807)

```diff
-     var fX = CX(395),
-       aX = CX(58),
-       nX = CX(1585),
-       AX = CX(1275),
-       oX = CX(27),
-       iX = CX(34),
-       LX = CX(9963);
-     const cX = "quickChatPhrases",
-       dX = "quickChatCustomPhrasesChanged",
-       hX = {
-         "quickChat:gg": "gg",
-         "quickChat:hi": "hi",
-         "quickChat:thanks": "thanks",
-         "quickChat:gl": "gl",
-         "quickChat:brb": "brb",
-         "quickChat:yes": "yes",
- ... (7 more removed lines; see GitHub link above)
+     var oC = lC(5516),
+       aC = lC(5546),
+       PC = lC(35846),
+       AC = lC(4738),
+       KC = lC(4731),
+       LC = lC(1596),
+       vC = lC(38051),
+       bC = lC(125),
+       cC = lC(1396),
+       hC = lC(38076),
+       kC = lC(38135),
+       QC = lC(38142),
+       rC = lC(9562),
+       yC = lC(8998),
+       iC = lC(9152),
+       XC = lC(9271),
+ ... (40 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L809-L816` → after: `L1587-L1646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1587-L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L1587-L1646) · [Before (L809-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L809-L816)

```diff
-       GX = XX => {
-         const RX = {};
-         if (!Array.isArray(XX)) return RX;
-         for (const CX of XX) {
-           if (!Array.isArray(CX)) continue;
-           const XX = LX.h.find((XX => hX[XX] === CX[0])),
-             fX = PX(CX[1]);
-           void 0 !== XX && null !== fX && (RX[XX] = fX)
+       dC = new RegExp(`[${TC.rest.map((CC=>{let[DC,lC]=CC;return`\\u{${DC.toString(16)}}-\\u{${lC.toString(16)}}`})).join("")}]`, "u");
+ 
+     function MC(CC) {
+       return DC => {
+         console.warn(`[bloxd-wasm-client] the text font's ${CC} file did not load`, DC)
+       }
+     }
+     const IC = 397,
+       eC = 1,
+       qC = {
+         translate: CC => [CC],
+         keyBindingText: CC => CC,
+         isFriend: () => !1,
+         hiddenNames: {},
+         loadsFontRest: !1
+       };
+ ... (44 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L818` → after: `L1648-L1685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1648-L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L1648-L1685) · [Before (L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L818)

```diff
-         return RX
+         return this.latin
+       }
+       loadRest() {
+         var CC;
+         this.restWanted || (this.restWanted = !0, null === (CC = this.rest) || void 0 === CC || CC.load())
+       }
+       async untilLoadedFor(CC) {
+         await this.load(), this.loadFor(CC), await document.fonts.load(`16px '${BC}'`, CC).catch((DC => {
+           console.warn("[bloxd-wasm-client] the text font did not load for", CC, DC)
+         }))
+       }
+       loadFor(CC) {
+         !this.restWanted && dC.test(CC) && this.loadRest()
+       }
+     }(WC);
+ 
+ ... (22 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L820-L825` → after: `L1687-L1715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1687-L1715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L1687-L1715) · [Before (L820-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L820-L825)

```diff
-     let NX = GX(iX.k.getItem(cX));
-     const eX = () => {
-       NX = GX(iX.k.getItem(cX))
-     };
-     "undefined" !== typeof window && window.addEventListener("storage", (XX => {
-       XX.key !== iX.k.userKeyToStorageKey(cX) && null !== XX.key || (eX(), oX.j.ed(dX, NX))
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
+               {
+                 canvas: AC
+               } = PC;
+             return PC.drawImage(CC, 0, 0), PC.globalCompositeOperation = "multiply", PC.fillStyle = `rgb(${lC}, ${oC}, ${aC})`, PC.fillRect(0, 0, AC.width, AC.height), PC.globalCompositeOperation = "destination-in", PC.drawImage(CC, 0, 0), AC
+           }(oC, lC)
+         } finally {
+ ... (13 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L827-L836` → after: `L1717-L1733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1717-L1733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L1717-L1733) · [Before (L827-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L827-L836)

```diff
-     const bX = () => NX,
-       QX = XX => {
-         NX = XX;
-         const RX = (XX => LX.h.flatMap((RX => {
-           const CX = XX[RX];
-           return void 0 === CX ? [] : [
-             [hX[RX], CX]
-           ]
-         })))(XX);
-         0 === RX.length ? iX.k.removeItem(cX) : iX.k.setItem(cX, RX), oX.j.ed(dX, XX)
+     const pC = new Set(oC.e),
+       CD = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);
+ 
+     function DD() {
+       (0, QC.i)().catch((() => {}))
+     }
+ 
+     function lD(CC) {
+       return pC.has(CC) ? NC(`icon:${CC}`, (async () => {
+         var DC, lC;
+         return null !== (DC = null === (lC = (0, kC.j)()) || void 0 === lC ? void 0 : lC.textureUrl(CC)) && void 0 !== DC ? DC : (await (0, QC.e)()).ingameIconUrl(CC)
+       })) : null
+     }
+     let oD = "unasked";
+     const aD = {
+       get canSeeRealPlayerNames() {
+ ... (1 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L838-L843` → after: `L1735-L1736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1735-L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L1735-L1736) · [Before (L838-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L838-L843)

```diff
-       TX = (XX, RX, CX) => {
-         const fX = PX(RX),
-           aX = {
-             ...NX
-           };
-         null === fX || fX === CX ? delete aX[XX] : aX[XX] = fX, aX[XX] !== NX[XX] && QX(aX)
+       get canSeePlayerWrittenText() {
+         return bC.featureFlags.canSeePlayerWrittenText
```

#### 75. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L845-L851` → after: `L1738-L1739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1738-L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L1738-L1739) · [Before (L845-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L845-L851)

```diff
-       uX = XX => {
-         if (void 0 !== NX[XX]) {
-           const RX = {
-             ...NX
-           };
-           delete RX[XX], QX(RX)
-         }
+       get localPlayerDbId() {
+         return tC
```

#### 76. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L853-L854` → after: `L1741-L1744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1741-L1744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L1741-L1744) · [Before (L853-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L853-L854)

```diff
-       jX = () => {
-         Object.keys(NX).length > 0 && QX({})
+       shownPlayerName: CC => (0, cC.f)(CC, qC.hiddenNames),
+       translate: (CC, DC) => {
+         const lC = "object" === typeof DC && null !== DC ? DC : void 0;
+         return qC.translate(CC, (0, cC.i)(lC, qC.hiddenNames))
```

#### 77. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L856-L864` → after: `L1746-L1780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1746-L1780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L1746-L1780) · [Before (L856-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L856-L864)

```diff
-       SX = () => (0, nX.d)(dX, NX),
-       zX = () => {
-         const {
-           t: XX
-         } = (0, AX.E)(), RX = SX();
-         return (0, aX.useMemo)((() => LX.h.map((CX => {
-           var fX;
-           return null !== (fX = RX[CX]) && void 0 !== fX ? fX : XX(CX)
-         }))), [XX, RX])
+       keyBindingText: CC => qC.keyBindingText(CC),
+       isFriend: CC => qC.isFriend(CC, qC.hiddenNames),
+       iconImage: function(CC) {
+         if (pC.has(CC)) return lD(CC);
+         if ("unasked" === oD && (oD = "loading", (0, KC.e)().then((() => {
+             oD = "in", WC(!1)
+           }), (CC => {
+             oD = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", CC)
+           }))), "in" !== oD) return null;
+         const DC = (0, AC.c)(CC),
+           lC = void 0 === DC ? void 0 : (0, PC.itemTypeNameOf)(DC);
+         if ("Gun" === lC) return null;
+         const oC = (0, KC.b)(CC),
+           LC = void 0 !== lC && CD.has(lC);
+         if (LC && void 0 === oC) return null;
+         const vC = void 0 !== DC && "GrayscaleArmour" === (0, PC.itemTypeOf)(DC) || Object.hasOwn(aC.c, CC),
+ ... (19 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L867` → after: `L1784-L1795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1784-L1795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L1784-L1795) · [Before (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L867)

```diff
-   9963: (XX, RX, CX) => {
+   38156: (CC, DC, lC) => {
+     function oC() {
+       return lC(38164)
+     }
+ 
+     function aC() {
+       return lC(38168)
+     }
+ 
+     function PC(CC) {
+       return ["pl", "ru", "tr", "uk", "vi"].includes(CC)
+     }
```

#### 79. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L872-L893` → after: `L1800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L1800) · [Before (L872-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L872-L893)

```diff
-     });
-     const fX = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
-     const aX = new class {
-         constructor() {
-           this.lastSendMs = -1 / 0
-         }
-         claim(XX) {
-           return !(XX - this.lastSendMs < 2e3) && (this.lastSendMs = XX, !0)
-         }
-         nextClaimMs() {
-           return this.lastSendMs + 2e3
-         }
-       },
-       nX = (XX, RX, CX) => {
-         if (!XX.startsWith("/")) return [];
-         const fX = [];
- ... (6 more removed lines; see GitHub link above)
+     })
```

#### 80. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L895` → after: `L1802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L1802) · [Before (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L895)

```diff
-   10070: (XX, RX, CX) => {
+   43459: (CC, DC, lC) => {
```

#### 81. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L898` → after: `L1805-L1806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1805-L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L1805-L1806) · [Before (L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L898)

```diff
-       f: () => iX
+       d: () => RC,
+       g: () => zC
```

#### 82. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L900-L902` → after: `L1808-L1939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1808-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L1808-L1939) · [Before (L900-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L900-L902)

```diff
-     var fX = CX(23),
-       aX = CX(1459),
-       nX = CX(104);
+     var oC = lC(42810),
+       aC = lC(43464),
+       PC = lC(43512),
+       AC = lC(43471),
+       KC = lC(39924),
+       LC = lC(39933),
+       vC = lC(39937),
+       bC = lC(39942),
+       cC = lC(39359),
+       hC = lC(39324),
+       kC = lC(39327),
+       QC = lC(43476),
+       rC = lC(39297),
+       yC = lC(39313),
+       iC = lC(39279);
+ 
+ ... (116 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L904-L917` → after: `L1941-L2028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1941-L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L1941-L2028) · [Before (L904-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L904-L917)

```diff
-       blockMined: {
-         pattern: [18],
-         priority: 1,
-         minGapMs: 120
-       },
-       hitLanded: {
-         pattern: [20],
-         priority: 2,
-         minGapMs: 80
-       },
-       damageTaken: {
-         pattern: [45],
-         priority: 3,
-         minGapMs: 250
+       Mesh: TC.c,
+       TransformNode: IC.d,
+       Yb: sC.b,
+       VertexBuffer: sC.d,
+       BoundingInfo: ZC.d,
+       tQ: UC.tQ,
+       ArenaBuffer: tC,
+       SubMesh: MC.d,
+       VertexData: dC.e,
+       MirroredGeometry: qC.e,
+       meshFromArrays: qC.i,
+       plainMeshFromArrays: qC.j
+     };
+     (0, eC.g)(FC);
+     var JC = lC(39408);
+     class OC extends(RC(bC.i)) {
+ ... (72 more added lines; see GitHub link above)
```

#### 84. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L919-L922` → after: `L2030-L2031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2030-L2031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L2030-L2031) · [Before (L919-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L919-L922)

```diff
-       fishBite: {
-         pattern: null,
-         priority: 3,
-         minGapMs: 0
+       write: (CC, DC, lC) => {
+         (0, HC.V)(CC.mirror, DC, lC)
```

#### 85. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L924-L927` → after: `L2033-L2036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2033-L2036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L2033-L2036) · [Before (L924-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L924-L927)

```diff
-       death: {
-         pattern: [60, 70, 120],
-         priority: 4,
-         minGapMs: 0
+       addFeature: (CC, DC, lC) => {
+         const oC = gC.get(DC.feature);
+         if (!oC) throw new Error(`${DC.feature.name} has no plugin class (registerPluginClass)`);
+         new oC(CC.mirror, DC.state, ...lC)
```

#### 86. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L929-L932` → after: `L2038-L2074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2038-L2074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/180.js#L2038-L2074) · [Before (L929-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/180.js#L929-L932)

```diff
-       lockReady: {
-         pattern: [8],
-         priority: 2,
-         minGapMs: 0
+       texture: (CC, DC, lC) => {
+         let {
+           url: oC,
+           noMipmap: aC,
+           invertY: PC,
+           samplingMode: KC,
+           data: LC,
+           sets: vC
+         } = lC;
+         if (!LC) {
+           const lC = new AC.d(oC, DC, aC, PC, KC);
+           return Object.assign(lC, vC), void(0, kC.I)(CC, lC)
+         }
+         const bC = {},
+           cC = new Promise(((CC, DC) => {
+             bC.onLoad = CC, bC.onError = (CC, lC) => {
+ ... (21 more added lines; see GitHub link above)
```
