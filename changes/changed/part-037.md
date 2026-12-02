# Changed — Bundle Modifications Report (Part 037 / 134)

- **Updated at**: `2026-12-02T20:23 JST`
- **Part**: `37 / 134` (**283** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 036](part-036.md) · [Part 038 →](part-038.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/156.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/156.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb)

#### 4. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L106-L116` → after: `L13-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L13-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/156.js#L13-L158) · [Before (L106-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/156.js#L106-L116)

```diff
-     var HF = pF(4112),
-       oF = pF(4103),
-       vF = pF(4696);
-     const WF = 33554432,
-       tF = 1024,
-       KF = 65536;
-     async function zF(FF) {
-       const jF = (0, vF.j)(FF);
-       if (jF) {
-         if (jF.size > WF) throw new vF.c("shaderPack:loadZipTooBig", {
-           megabytes: String(WF / 1048576)
+     var tV = PV(2732),
+       pV = PV(2750),
+       fV = PV(8108),
+       IV = PV(6085),
+       SV = PV(2745),
+       gV = PV(2741);
+     const jV = "bloxd-wasmDownloaded",
+       ZV = 12;
+ 
+     function cV(VV) {
+       return VV.pathname.slice(VV.pathname.lastIndexOf("/") + 1)
+     }
+ 
+     function bV() {
+       try {
+         if ("undefined" === typeof localStorage) return null;
+ ... (130 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L118-L160` → after: `L160-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L160-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/156.js#L160-L269) · [Before (L118-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/156.js#L118-L160)

```diff
-         return async function(FF) {
-           return qF((0, vF.g)(FF, tF).map((jF => ({
-             path: jF.path,
-             read: pF => (0, vF.i)(FF, jF, pF)
-           }))))
-         }(new Uint8Array(await jF.arrayBuffer()))
-       }
-       return qF(FF.map((FF => ({
-         path: (0, vF.h)(FF),
-         read: jF => async function(FF, jF) {
-           return FF.size > jF ? null : new Uint8Array(await FF.arrayBuffer())
-         }(FF, jF)
-       }))))
-     }
-     async function CF(FF) {
-       return qF(Object.keys(FF).map((jF => {
- ... (27 more removed lines; see GitHub link above)
+         return VV
+       }(),
+       aV = function() {
+         try {
+           return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== dV && (0, IV.n)(rV, "Response", !0) && (0, IV.n)(WV, "ReadableStream", !0) && (0, IV.n)(dV.enqueue, "enqueue") && (0, IV.n)(dV.close, "close") && (0, IV.n)(dV.e … [truncated]
+         } catch {
+           return !1
+         }
+       }();
+     async function iV(VV, XV, PV, tV, fV, IV, jV) {
+       const ZV = new KV(XV),
+         {
+           controller: cV,
+           compiled: bV
+         } = function(VV) {
+           try {
+ ... (94 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L163` → after: `L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/156.js#L272) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/156.js#L163)

```diff
-             jF = JSON.parse(FF)
+             XV = await FV(gV.Q, bV, [])
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L165-L169` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/156.js#L274) · [Before (L165-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/156.js#L165-L169)

```diff
-             throw new vF.c("shaderPack:loadManifestNotJson", {
-               error: zF.message
-             }, {
-               cause: zF
-             })
+             throw new Error(`Downloading ${VV} failed: ${(0,SV.f)(OV)}`)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L171-L195` → after: `L276-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L276-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/156.js#L276-L355) · [Before (L171-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/156.js#L171-L195)

```diff
-           if ("object" !== typeof jF || null === jF || Array.isArray(jF)) throw new vF.c("shaderPack:loadManifestNotObject");
-           const {
-             apiVersion: pF,
-             name: HF,
-             author: WF,
-             description: tF,
-             keepCircleShadows: KF
-           } = jF;
-           if (void 0 === pF) throw new vF.c("shaderPack:loadNoApiVersion", {
-             version: String(oF.b)
-           });
-           if (!(0, oF.g)(pF)) throw new vF.c("shaderPack:loadWrongApiVersion", {
-             packVersion: JSON.stringify(pF),
-             version: String(oF.b)
-           });
-           if ("string" !== typeof HF || "" === HF.trim()) throw new vF.c("shaderPack:loadNoName");
- ... (9 more removed lines; see GitHub link above)
+           if (XV.done) break;
+           tV(), sV.push(XV.value)
+         }
+         if (CV = !0, sV.end(), await sV.decoded, fV(), nV !== XV) throw new Error(`${VV} ended before its module did`)
+       } catch (OV) {
+         throw wV(OV), UV(OV), OV
+       }
+       sV.terminate();
+       try {
+         FV(LV, cV, [])
+       } catch {}
+       const lV = await bV;
+       return void 0 !== IV && await (0, gV.q)(VV, new gV.h(ZV), {
+         sha256: IV.sha256,
+         onMismatch: () => {}
+       }), lV
+ ... (64 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L197-L201` → after: `L357-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L357-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/156.js#L357-L522) · [Before (L197-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/156.js#L197-L201)

```diff
-         }(gF(tF, WF.path)),
-         CF = jF.filter((FF => FF.path.toLowerCase().endsWith(".wgsl"))).sort(((FF, jF) => (0, HF.n)(FF.path, jF.path)));
-       if (0 === CF.length) throw new vF.c("shaderPack:loadNoWgsl");
-       if (CF.length > HF.c) throw new vF.c("shaderPack:loadTooManyWgsl", {
-         count: String(HF.c)
+         }(VV, tV, XV, PV);
+         IV = await qV(VV, tV, XV, fV)
+       } finally {
+         fV?.stop()
+       }
+       var jV;
+       return null !== IV ? oV(IV, "cold-worker") : oV(await hV(VV, XV, PV), "cold-wasm")
+     }
+ 
+     function oV(VV, XV) {
+       return {
+         __proto__: null,
+         module: VV,
+         path: XV
+       }
+     }
+ ... (150 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L203-L236` → after: `L524-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L524-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/156.js#L524-L528) · [Before (L203-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/156.js#L203-L236)

```diff
-       const qF = CF.find(((FF, jF) => jF > 0 && FF.path === CF[jF - 1].path));
-       if (qF) throw new vF.c("shaderPack:loadDuplicatePath", {
-         path: qF.path
-       });
-       const iF = [];
-       let lF = HF.e;
-       for (const oF of CF) {
-         const FF = await oF.read(lF);
-         if (null === FF) throw new vF.c("shaderPack:loadSourceTooBig", {
-           kilobytes: String(HF.e / 1024)
-         });
-         lF -= FF.byteLength, iF.push({
-           path: oF.path,
-           source: gF(FF, oF.path)
-         })
-       }
- ... (18 more removed lines; see GitHub link above)
+       return PV
+     }
+     async function pX(VV) {
+       let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       return await QV(VV, (0, fV.c)(VV.name), XV)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L239-L259` → after: `L531-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L531-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/156.js#L531-L533) · [Before (L239-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/156.js#L239-L259)

```diff
-   7993: (FF, jF, pF) => {
-     pF.r(jF), pF.d(jF, {
-       forgetOwnShaderPack: () => hF,
-       forgetShaderPackActiveHint: () => VF,
-       isOtherApiVersion: () => LF,
-       isShaderPackActive: () => mF,
-       isShaderPackChangePending: () => TF,
-       loadOwnShaderPack: () => DF,
-       markShaderPackChangePending: () => MF,
-       pageShaderPackValidationVersion: () => xF,
-       reconcileStoredShaderPackHint: () => aF,
-       removeShaderPack: () => QF,
-       replaceShaderPack: () => OF,
-       restoreOwnShaderPack: () => RF,
-       saveShaderPack: () => yF,
-       saveShaderPackIfNone: () => bF,
- ... (5 more removed lines; see GitHub link above)
+   8108: (VV, XV, PV) => {
+     PV.d(XV, {
+       c: () => IV
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L261-L358` → after: `L535-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L535-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/156.js#L535-L556) · [Before (L261-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/156.js#L261-L358)

```diff
-     var HF = pF(4112),
-       oF = pF(4103),
-       vF = pF(29),
-       WF = pF(813),
-       tF = pF(4123),
-       KF = pF(4129),
-       zF = pF(807);
-     const CF = "shaderPackChangePending",
-       qF = "shaderPackOwn";
-     let gF = null;
- 
-     function iF(FF, jF, pF) {
-       return {
-         manifest: FF.manifest,
-         files: (0, HF.u)(FF.files),
-         validation: jF,
- ... (82 more removed lines; see GitHub link above)
+     var tV = PV(2741);
+     const pV = {
+       bloxd_wasm: () => "b6fb4d60eb768c74a4aff6623995128faa8249e2657347cca0bd3d9e27aac3af",
+       bloxd_wasm_client: () => "518998ad9c6c8725666b761a3665e47940659f6056430c8daaa6294f8e9ef698",
+       bloxd_wasm_workers: () => "0494b81f3d7b90da70292de1a1c052cc749ea567dc2d80264adf0dd18625a09f",
+       bloxd_wasm_models: () => "56f1634c04429eec9cce4d0cfd29e22206c3580b5c0b0348e908d64612a71e20",
+       bloxd_wasm_webgpu: () => "85a659a9d74209d3fa22f0e8ad42ad1a6bd63d9f6f3243376c227edb68f02339",
+       bloxd_wasm_webgl: () => "c1e636700dd7a6f2bf394d44626845cec1d6e389891b284cc7368f296a118ab2",
+       bloxd_wasm_webgl1: () => "d1c9f38844c53a79c52ae26d40b820e9609bc86d067f3f4ea580c48c25402837",
+       bloxd_wasm_replay: () => "ee6ca64c2040430be0cdcef895604d71f81a5659ab8b91c56697bdc0984ae021",
+       bloxd_wasm_recorder: () => "6ba6f3c1bd9b86112e5816810d05b1e1e61c909e747c33911fe8ca77d4255aac",
+       bloxd_wasm_anim: () => "278e206a60a3e742d65ea14eefd6c33c9c57430786f0944a5f2a03350d2377b5",
+       bloxd_wasm_textures: () => "0ed7bc3899d2098f292f7693bddd19ee59c1420752937dd8b5c8f5875142c5a6",
+       bloxd_wasm_shader_pack: () => "0066ecf5e369f8532291239c997407a95b2a5eaff77ee40e1c4f9cb4ac4c2241"
+     };
+     var fV = PV(6085);
+ ... (6 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L360-L499` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/156.js#L558) · [Before (L360-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/156.js#L360-L499)

```diff
-       if (LF(FF)) return {
-         kind: "none",
-         reason: "otherApiVersion"
-       };
-       if (!1 === (null === (pF = FF.validation) || void 0 === pF ? void 0 : pF.ok) && !FF.validation.fromRecheck) return {
-         kind: "none",
-         reason: "failedWhenLoaded"
-       };
-       if (null === jF) return {
-         kind: "none",
-         reason: "noCompiler"
-       };
-       const HF = fF(FF, jF);
-       return !HF && FF.validation.ok ? {
-         kind: "active"
-       } : void 0 !== FF.preset ? {
- ... (124 more removed lines; see GitHub link above)
+       throw new tV.f(`${VV} has no release digest, so this build refuses it`)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/157.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/157.js` (47 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94)

#### 1. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L2)

```diff
- export const ids = [157, 163];
+ export const ids = [157];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L4` → after: `L4-L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L4-L835) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L4)

```diff
-   35804: (FF, jF, pF) => {
+   36250: (VV, XV, PV) => {
+     PV.d(XV, {
+       b: () => SV,
+       f: () => IV
+     });
+     var tV = PV(298),
+       pV = PV(143),
+       fV = PV(36253);
+ 
+     function IV() {
+       var VV, XV, PV;
+       return null !== (VV = (0, tV.j)(null !== (XV = null === (PV = (0, pV.l)()) || void 0 === PV ? void 0 : PV.renderer) && void 0 !== XV ? XV : null, (0, pV.i)())) && void 0 !== VV ? VV : "unknown"
+     }
+ 
+     function SV(VV, XV, PV, tV, pV) {
+       const IV = null === XV ? "untimed" : `${Math.round(XV)} ms`;
+ ... (816 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6-L10` → after: `L837-L3495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L837-L3495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L837-L3495) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L6-L10)

```diff
-       SHADER_PACK_PRESETS: () => vF,
-       isShaderPackPreset: () => WF,
-       loadShaderPackPreset: () => tF,
-       toStoredPreset: () => KF,
-       withCurrentPreset: () => zF
+       BUILT_IN_ANIMATIONS_SITE: () => XX,
+       CAMERA_DIRECTOR_SITE: () => SX,
+       CORE_ERRORS_SITE: () => JV,
+       EVENT_OVERFLOW_SITE: () => VX,
+       FIRST_VIEW_SITE: () => pX,
+       GraphicsLostError: () => fP,
+       JOIN_SITE: () => RV,
+       LEAVE_SITE: () => MV,
+       MAIN_THREAD_SITE: () => fX,
+       MODEL_FEED_SITE: () => AV,
+       MODEL_POOL_SITE: () => yV,
+       NON_FATAL_LOKI_REPORTS_PER_PAGE: () => ZX,
+       NON_FATAL_REPORTS_PER_SESSION: () => WX,
+       PREVIEW_ANIMATIONS_SITE: () => mV,
+       RENDER_RELOAD_SITE: () => HV,
+       REQUEST_DEVICE_SITE: () => IX,
+ ... (2643 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L12-L14` → after: `L3497-L3526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3497-L3526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L3497-L3526) · [Before (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L12-L14)

```diff
-     var HF = pF(7956),
-       oF = pF(7993);
-     const vF = ["low", "high", "ultra"];
+     var tV = PV(298),
+       pV = PV(112),
+       fV = PV(143);
+     const IV = new Set(["android", "ios"]);
+     let SV = null;
+ 
+     function gV() {
+       return SV ??= function() {
+         let VV = null;
+         try {
+           var XV, PV, pV;
+           const IV = document.createElement("canvas"),
+             SV = {
+               powerPreference: fV.d
+             };
+           if (VV = null !== (XV = IV.getContext("webgl2", SV)) && void 0 !== XV ? XV : IV.getContext("webgl", SV), !VV) return null;
+ ... (14 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L17` → after: `L3529-L3534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3529-L3534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L3529-L3534) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L17)

```diff
-       return vF.includes(FF)
+       const XV = (0, pV.pageOperatingSystem)();
+       return null === XV ? null : function(VV, XV, PV) {
+         const pV = "software_adapter" === VV.reason ? null : VV.adapter,
+           fV = null === pV || "" === pV.vendor ? null : (0, tV.h)(pV.vendor, pV.architecture);
+         return null !== fV && "other_intel" !== fV ? fV : IV.has(XV) ? null : PV()
+       }(VV, XV, gV)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L19-L23` → after: `L3536-L3552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3536-L3552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L3536-L3552) · [Before (L19-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L19-L23)

```diff
-     async function tF(FF) {
-       const {
-         PRESET_SOURCES: jF
-       } = await pF.e(227).then((() => pF(35812)));
-       return (0, HF.e)(jF[FF])
+   },
+   39077: (VV, XV, PV) => {
+     PV.d(XV, {
+       c: () => eV,
+       f: () => nV,
+       h: () => CV
+     });
+     var tV = PV(8121),
+       pV = PV(32),
+       fV = PV(5522),
+       IV = PV(6234),
+       SV = PV(8114),
+       gV = PV(39081);
+ 
+     function jV(VV, XV) {
+       const PV = (0, SV.c)(XV.variants);
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L27-L29` → after: `L3563-L3573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3563-L3573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L3563-L3573) · [Before (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L27-L29)

```diff
-       return {
-         ...(0, oF.toStoredShaderPack)(FF, jF),
-         preset: pF
+       var tV;
+       const pV = null !== (tV = null === VV || void 0 === VV ? void 0 : VV.reason) && void 0 !== tV ? tV : "none";
+       return TV.has(pV) ? {
+         messageKey: XV ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
+         noAdapter: !0
+       } : "not_requested" === pV && "override" === (null === VV || void 0 === VV ? void 0 : VV.source) ? {
+         messageKey: "shaderPack:failedRendererOverride",
+         noAdapter: !1
+       } : {
+         messageKey: wV.has(pV) && !PV ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
+         noAdapter: !1
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L32-L38` → after: `L3576-L3761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3576-L3761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L3576-L3761) · [Before (L32-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L32-L38)

```diff
-     async function zF(FF, jF) {
-       if (!WF(FF.preset)) return FF;
-       let pF;
-       try {
-         pF = KF(await tF(FF.preset), null, FF.preset)
-       } catch (HF) {
-         return console.error(`Failed to load shader pack preset ${FF.preset}`, HF), FF
+     class eV extends Error {
+       constructor(VV) {
+         super(`the shader pack can't run in this game: ${VV}`), this.messageKey = VV, this.name = "ShaderPackJoinError"
+       }
+     }
+     const sV = "strict";
+     class YV {
+       constructor(VV) {
+         this.deps = VV, this.pagePack = void 0, this.loaded = null, this.policy = sV, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.failedWhileJoining = !1, this.offInThisGame = !1, this … [truncated]
+           status: "none"
+         }))).then((VV => (this.loaded = VV, "active" === VV.status && (this.handOverToPreviews(VV), null !== VV.harnessPolicy && (this.policy = VV.harnessPolicy, this.handOver())), VV)))
+       }
+       async join(VV) {
+         this.leave();
+         const XV = this.game,
+           [PV, pV] = await Promise.all([this.pagePack, this.policyOf(VV)]);
+ ... (170 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L40-L43` → after: `L3763-L3772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3763-L3772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L3763-L3772) · [Before (L40-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L40-L43)

```diff
-       return function(FF, jF) {
-         const pF = Object.keys(FF.files);
-         return JSON.stringify(FF.manifest) === JSON.stringify(jF.manifest) && pF.length === Object.keys(jF.files).length && pF.every((pF => Object.hasOwn(jF.files, pF) && FF.files[pF] === jF.files[pF]))
-       }(FF, pF) ? FF : await (0, oF.replaceShaderPack)(FF, pF, jF) ? pF : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), FF)
+     }
+     async function EV(VV) {
+       var XV;
+       const [{
+         shaderPackPage: tV,
+         harnessShaderPackMode: pV
+       }, {
+         getShaderPackPolicy: fV
+       }] = await Promise.all([Promise.resolve().then((() => PV(4394))), PV.e(114).then((() => PV(53344)))]);
+       return await tV.load(), null !== (XV = pV()) && void 0 !== XV ? XV : fV(VV)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L46` → after: `L3775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L3775) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L46)

```diff
-   7956: (FF, jF, pF) => {
+   39108: (VV, XV, PV) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L48-L49` → after: `L3777-L3782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3777-L3782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L3777-L3782) · [Before (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L48-L49)

```diff
-       c: () => zF,
-       e: () => CF
+       e: () => SV,
+       h: () => wV,
+       k: () => gV,
+       o: () => jV,
+       s: () => ZV,
+       u: () => bV
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L51-L75` → after: `L3784-L3791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3784-L3791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L3784-L3791) · [Before (L51-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L51-L75)

```diff
-     var HF = pF(4112),
-       oF = pF(4103),
-       vF = pF(4696);
-     const WF = 33554432,
-       tF = 1024,
-       KF = 65536;
-     async function zF(FF) {
-       const jF = (0, vF.j)(FF);
-       if (jF) {
-         if (jF.size > WF) throw new vF.c("shaderPack:loadZipTooBig", {
-           megabytes: String(WF / 1048576)
-         });
-         return async function(FF) {
-           return qF((0, vF.g)(FF, tF).map((jF => ({
-             path: jF.path,
-             read: pF => (0, vF.i)(FF, jF, pF)
- ... (9 more removed lines; see GitHub link above)
+     var tV = PV(38789),
+       pV = PV(39111);
+     const fV = "atlas:",
+       IV = 3e4;
+     class SV extends Error {
+       constructor(VV, XV) {
+         super(`fetching ${VV} answered HTTP ${XV}`), this.url = VV, this.status = XV, this.name = "TerrainTextureFetchError"
+       }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L77-L82` → after: `L3793-L3805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3793-L3805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L3793-L3805) · [Before (L77-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L77-L82)

```diff
-     async function CF(FF) {
-       return qF(Object.keys(FF).map((jF => {
-         const pF = (new TextEncoder).encode(FF[jF]);
-         return {
-           path: jF,
-           read: async FF => pF.byteLength > FF ? null : pF
+ 
+     function gV(VV) {
+       if (!VV.startsWith(fV)) return null;
+       const XV = Number(VV.slice(fV.length));
+       return Number.isInteger(XV) && XV >= 0 ? XV : null
+     }
+     async function jV() {
+       const VV = await PV.e(249).then((() => PV(36663)));
+       return {
+         atlasSheets: VV.blockAtlasUrls,
+         texture: XV => {
+           var PV, tV, fV;
+           return null !== (PV = null !== (tV = null !== (fV = VV.animatedBlockTextures[XV]) && void 0 !== fV ? fV : VV.rotatedBlockTextures[XV]) && void 0 !== tV ? tV : pV.d[XV]) && void 0 !== PV ? PV : null
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L84` → after: `L3807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L3807) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L84)

```diff
-       })))
+       }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L87-L103` → after: `L3810-L3841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3810-L3841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L3810-L3841) · [Before (L87-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L87-L103)

```diff
-       const jF = function(FF) {
-           const jF = FF.length > 0 ? FF[0].path.indexOf("/") : -1;
-           if (-1 === jF) return FF;
-           const pF = FF[0].path.slice(0, jF + 1);
-           if (!FF.every((FF => FF.path.startsWith(pF)))) return FF;
-           return FF.map((FF => ({
-             ...FF,
-             path: FF.path.slice(pF.length)
-           })))
-         }(FF.filter((FF => !(0, vF.d)(FF.path)))),
-         pF = jF.filter((FF => "pack.json" === FF.path.toLowerCase()));
-       if (0 === pF.length) throw new vF.c("shaderPack:loadNoManifest");
-       if (pF.length > 1) throw new vF.c("shaderPack:loadDuplicateManifest");
-       const WF = pF[0],
-         tF = await WF.read(KF);
-       if (null === tF) throw new vF.c("shaderPack:loadManifestTooBig", {
- ... (1 more removed lines; see GitHub link above)
+       const XV = new AbortController,
+         PV = setTimeout((() => {
+           XV.abort(new DOMException(`${VV} took over ${IV} ms`, "TimeoutError"))
+         }), IV);
+       let tV;
+       try {
+         const PV = await fetch(VV, {
+           signal: XV.signal
+         });
+         if (!PV.ok) throw new SV(VV, PV.status);
+         tV = await PV.blob()
+       } finally {
+         clearTimeout(PV)
+       }
+       const pV = await createImageBitmap(tV, {
+         premultiplyAlpha: "none",
+ ... (16 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L105-L106` → after: `L3843-L3875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3843-L3875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L3843-L3875) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L105-L106)

```diff
-       const zF = function(FF) {
-           let jF;
+       if (!fV) throw new Error("no 2D context to read the texture back");
+       fV.globalCompositeOperation = "copy";
+       const IV = new Uint8Array(XV * PV * 4);
+       for (let tV = 0; tV < PV; tV += pV) {
+         const SV = Math.min(pV, PV - tV);
+         fV.drawImage(VV, 0, tV, XV, SV, 0, 0, XV, SV), IV.set(fV.getImageData(0, 0, XV, SV).data, tV * XV * 4)
+       }
+       return {
+         width: XV,
+         height: PV,
+         pixels: IV
+       }
+     }
+     async function kV(VV, XV) {
+       let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ZV;
+       const tV = [],
+ ... (17 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L108` → after: `L3877-L3882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3877-L3882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L3877-L3882) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L108)

```diff
-             jF = JSON.parse(FF)
+             const XV = await ZV;
+             if (XV.pixels.byteLength !== XV.width * XV.height * 4) throw new Error(`decoded ${XV.pixels.byteLength} bytes for ${XV.width}x${XV.height} texels`);
+             return {
+               name: VV,
+               texture: XV
+             }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L110-L114` → after: `L3884-L3888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3884-L3888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L3884-L3888) · [Before (L110-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L110-L114)

```diff
-             throw new vF.c("shaderPack:loadManifestNotJson", {
-               error: zF.message
-             }, {
-               cause: zF
-             })
+             return tV.push({
+               name: VV,
+               url: jV,
+               error: cV
+             }), null
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L116-L140` → after: `L3890-L3946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3890-L3946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L3890-L3946) · [Before (L116-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L116-L140)

```diff
-           if ("object" !== typeof jF || null === jF || Array.isArray(jF)) throw new vF.c("shaderPack:loadManifestNotObject");
-           const {
-             apiVersion: pF,
-             name: HF,
-             author: WF,
-             description: tF,
-             keepCircleShadows: KF
-           } = jF;
-           if (void 0 === pF) throw new vF.c("shaderPack:loadNoApiVersion", {
-             version: String(oF.b)
-           });
-           if (!(0, oF.g)(pF)) throw new vF.c("shaderPack:loadWrongApiVersion", {
-             packVersion: JSON.stringify(pF),
-             version: String(oF.b)
-           });
-           if ("string" !== typeof HF || "" === HF.trim()) throw new vF.c("shaderPack:loadNoName");
- ... (9 more removed lines; see GitHub link above)
+         }))),
+         IV = pV.filter((VV => null !== VV)),
+         SV = new Uint32Array(2 * IV.length);
+       IV.forEach(((VV, XV) => {
+         let {
+           texture: PV
+         } = VV;
+         SV[2 * XV] = PV.width, SV[2 * XV + 1] = PV.height
+       }));
+       return {
+         handOver: {
+           names: IV.map((VV => {
+             let {
+               name: XV
+             } = VV;
+             return XV
+ ... (41 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L164-L166` → after: `L3950-L4042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3950-L4042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L3950-L4042) · [Before (L164-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L164-L166)

```diff
-       return {
-         manifest: zF,
-         files: iF
+       restore(VV) {
+         var XV;
+         const PV = this.current;
+         if (null === PV) return Promise.resolve(null);
+         if ((null === (XV = this.restoring) || void 0 === XV ? void 0 : XV.mine) === PV.mine) return this.restoring.done;
+         const tV = {
+           mine: PV.mine,
+           done: this.restoreLanded(PV, VV).finally((() => {
+             this.restoring === tV && (this.restoring = null)
+           }))
+         };
+         return this.restoring = tV, tV.done
+       }
+       async restoreLanded(VV, XV) {
+         const PV = () => this.landed !== VV.mine,
+           {
+ ... (77 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L172-L174` → after: `L4074-L4081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4074-L4081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L4074-L4081) · [Before (L172-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L172-L174)

```diff
-         return new TextDecoder("utf-8", {
-           fatal: !0
-         }).decode(FF)
+         const XV = ZV(VV, jV),
+           PV = navigator.gpu;
+         if (void 0 === XV || void 0 === PV) return !1;
+         const tV = await (0, IV.o)(PV, {
+           seed: !1,
+           compatibility: XV
+         });
+         return "string" !== typeof tV && tV.compatibility && !(0, IV.i)(tV.adapter)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L176-L180` → after: `L4083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L4083) · [Before (L176-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L176-L180)

```diff
-         throw new vF.c("shaderPack:loadNotUtf8", {
-           path: jF
-         }, {
-           cause: pF
-         })
+         return console.error("WebGPU compatibility-mode adapter request failed.", XV), !1
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L184-L226` → after: `L4087-L4094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4087-L4094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L4087-L4094) · [Before (L184-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L184-L226)

```diff
-   7993: (FF, jF, pF) => {
-     pF.r(jF), pF.d(jF, {
-       forgetOwnShaderPack: () => hF,
-       forgetShaderPackActiveHint: () => VF,
-       isOtherApiVersion: () => LF,
-       isShaderPackActive: () => mF,
-       isShaderPackChangePending: () => TF,
-       loadOwnShaderPack: () => DF,
-       markShaderPackChangePending: () => MF,
-       pageShaderPackValidationVersion: () => xF,
-       reconcileStoredShaderPackHint: () => aF,
-       removeShaderPack: () => QF,
-       replaceShaderPack: () => OF,
-       restoreOwnShaderPack: () => RF,
-       saveShaderPack: () => yF,
-       saveShaderPackIfNone: () => bF,
- ... (27 more removed lines; see GitHub link above)
+   39010: (VV, XV, PV) => {
+     PV.d(XV, {
+       b: () => gV,
+       f: () => jV
+     });
+     var tV = PV(112),
+       pV = PV(5678);
+     const fV = "webgpuPipeline";
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L229-L232` → after: `L4097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L4097) · [Before (L229-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L229-L232)

```diff
-       return Object.keys(FF.files).map((jF => ({
-         path: jF,
-         source: FF.files[jF]
-       })))
+       return VV.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L234` → after: `L4099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L4099) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L234)

```diff
-     let sF = Promise.resolve();
+     let SV = null;
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L236-L238` → after: `L4101-L4108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4101-L4108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L4101-L4108) · [Before (L236-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L236-L238)

```diff
-     function ZF(FF) {
-       const jF = sF.then(FF);
-       return sF = jF.catch((() => {})), jF
+     function gV() {
+       if (null === SV) try {
+         VV = (0, tV.getBrowserName)(), XV = (0, tV.getBrowserVersion)(), PV = (0, tV.getOperatingSystem)(), pV = (0, tV.getOperatingSystemVersion)(), SV = `${VV.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===XV?"unknown":IV(XV)}-${PV}${void 0===pV?"":`_${IV(pV)}`}`
+       } catch (fV) {
+         console.warn("The user agent couldn't be read for its browser code", fV), SV = "unknown"
+       }
+       var VV, XV, PV, pV;
+       return SV
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L241-L245` → after: `L4111-L4153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4111-L4153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L4111-L4153) · [Before (L241-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L241-L245)

```diff
-     function yF(FF, jF) {
-       return ZF((async () => {
-         const pF = await YF(FF, jF);
-         return pF && (0, zF.p)(), pF && void 0 === FF.preset && await vF.f.removeItem(qF), pF
-       }))
+     function jV() {
+       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
+       const XV = `WGPU-${gV()}`,
+         tV = (VV, tV) => {
+           const {
+             reason: IV,
+             message: SV
+           } = tV, gV = String(SV);
+           if ((0, pV.x)(IV, gV)) return;
+           const jV = {
+             pipeline: null !== VV && void 0 !== VV ? VV : "",
+             reason: String(IV),
+             browserMessage: gV
+           };
+           Promise.resolve().then((() => PV(38995))).then((VV => {
+             let {
+ ... (27 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L248-L255` → after: `L4164-L4175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4164-L4175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L4164-L4175) · [Before (L248-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L248-L255)

```diff
-     function JF(FF, jF) {
-       return ZF((async () => {
-         const pF = await (0, tF.f)(!0);
-         if (null !== pF && void 0 === pF.preset && !await vF.f.setItem(qF, pF)) return !1;
-         if (null === FF) return await XF(), !0;
-         const HF = await YF(FF, jF);
-         return HF && (0, zF.p)(), HF
-       }))
+     function fV() {
+       let VV = null;
+       try {
+         return VV = document.createElement("canvas").getContext("webgl2"), null !== VV
+       } catch {
+         return !1
+       } finally {
+         try {
+           var XV, PV;
+           null === (XV = VV) || void 0 === XV || null === (PV = XV.getExtension("WEBGL_lose_context")) || void 0 === PV || PV.loseContext()
+         } catch {}
+       }
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L258-L263` → after: `L4178-L4179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4178-L4179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L4178-L4179) · [Before (L258-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L258-L263)

```diff
-     function RF(FF) {
-       return ZF((async () => {
-         var jF;
-         const pF = null !== (jF = await vF.f.getItem(qF)) && void 0 !== jF ? jF : null;
-         return null !== pF && await YF(pF, FF) ? (await vF.f.removeItem(qF), (0, zF.p)(), pF) : null
-       }))
+     function IV() {
+       "hidden" === document.visibilityState && (pV = !1, document.removeEventListener("visibilitychange", IV))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L265-L267` → after: `L4181-L4183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4181-L4183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L4181-L4183) · [Before (L265-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L265-L267)

```diff
-     async function DF() {
-       var FF;
-       return null !== (FF = await vF.f.getItem(qF)) && void 0 !== FF ? FF : null
+ 
+     function SV() {
+       pV || "visible" !== document.visibilityState || !(0, tV.m)() && !fV() || (pV = !0, document.addEventListener("visibilitychange", IV))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L271-L273` → after: `L4187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L4187) · [Before (L271-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L271-L273)

```diff
-       return ZF((async () => {
-         await vF.f.removeItem(qF)
-       }))
+       return pV || fV()
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L276-L277` → after: `L4216-L4220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4216-L4220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L4216-L4220) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L276-L277)

```diff
-     function bF(FF, jF) {
-       return ZF((async () => null === await (0, tF.f)(!0) && YF(FF, jF)))
+     function UV(VV) {
+       if (!VV) return 0;
+       const XV = YV.indexOf(VV);
+       if (XV <= 0) throw new Error(`"${VV}" is not a shader pack hook function`);
+       return XV
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L280-L281` → after: `L4223-L4227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4223-L4227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L4223-L4227) · [Before (L280-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L280-L281)

```diff
-     function OF(FF, jF, pF) {
-       return ZF((async () => JSON.stringify(await (0, tF.f)()) === JSON.stringify(FF) && (null === jF ? (await XF(), !0) : YF(jF, pF))))
+     function CV(VV) {
+       if (0 === VV) return null;
+       const XV = YV[VV];
+       if (void 0 === XV) throw new Error(`${VV} is not a shader pack hook function id`);
+       return XV
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L283-L285` → after: `L4229-L4235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4229-L4235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L4229-L4235) · [Before (L283-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L283-L285)

```diff
-     async function YF(FF, jF) {
-       const pF = await vF.f.setItem(tF.c, FF);
-       return pF && EF(FF, jF), pF
+ 
+     function lV(VV) {
+       const XV = tV.c.length;
+       return {
+         strict: VV >= XV,
+         program: tV.c[VV % XV]
+       }
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L287-L288` → after: `L4237-L4239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4237-L4239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L4237-L4239) · [Before (L287-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L287-L288)

```diff
-     async function XF() {
-       await vF.f.removeItem(tF.c), vF.j.removeItem(WF.d)
+ 
+     function EV(VV) {
+       return Number(VV.strict) * tV.c.length + tV.c.indexOf(VV.program)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L291-L292` → after: `L4242-L4243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4242-L4243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L4242-L4243) · [Before (L291-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L291-L292)

```diff
-     function QF() {
-       return ZF(XF)
+     function OV(VV) {
+       return "" === VV ? [] : VV.split(" ")
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L295-L296` → after: `L4246-L4250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4246-L4250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L4246-L4250) · [Before (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L295-L296)

```diff
-     function mF(FF, jF) {
-       return "active" === IF(FF, jF).kind
+     function FV(VV) {
+       if (null === VV) return 0;
+       if (VV === tV.f) return LV;
+       if (VV === tV.e) return TV;
+       throw new Error(`"${VV}" is not what bloxdSky calls`)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L299-L315` → after: `L4253-L4258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4253-L4258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L4253-L4258) · [Before (L299-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L299-L315)

```diff
-     function IF(FF, jF) {
-       var pF;
-       if (null === FF) return {
-         kind: "none",
-         reason: "nothingStored"
-       };
-       if (LF(FF)) return {
-         kind: "none",
-         reason: "otherApiVersion"
-       };
-       if (!1 === (null === (pF = FF.validation) || void 0 === pF ? void 0 : pF.ok) && !FF.validation.fromRecheck) return {
-         kind: "none",
-         reason: "failedWhenLoaded"
-       };
-       if (null === jF) return {
-         kind: "none",
- ... (1 more removed lines; see GitHub link above)
+     function KV(VV) {
+       const XV = {
+         variantFlags: new Uint16Array(pV),
+         hooks: new Uint8Array(pV * fV),
+         moduleCodes: Array(pV).fill(""),
+         reads: Array(2 * pV).fill("")
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L317-L325` → after: `L4260-L4263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4260-L4263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L4260-L4263) · [Before (L317-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L317-L325)

```diff
-       const HF = fF(FF, jF);
-       return !HF && FF.validation.ok ? {
-         kind: "active"
-       } : void 0 !== FF.preset ? {
-         kind: "none",
-         reason: "presetOff"
-       } : {
-         kind: "blocked",
-         messageKey: HF ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
+       for (const PV of VV) {
+         const VV = EV(PV.key),
+           tV = (VV, XV) => null === PV.hooks.surface || PV.reads.fragment.includes(VV) ? 0 : XV;
+         XV.variantFlags[VV] = (PV.sceneDepth ? IV : 0) | (PV.movesVertices ? SV : 0) | (PV.sunShadow ? gV : 0) | (PV.airShadow ? jV : 0) | (PV.discards ? ZV : 0) | tV("localPosition", cV) | tV("enchantSpeed", bV) | tV("enchantTier", kV) | FV(PV.sky) | (PV.noise ? wV : 0) | (PV.st … [truncated]
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L330` → after: `L4378-L4387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4378-L4387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L4378-L4387) · [Before (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L330)

```diff
-       vF.l.setItem(CF, performance.timeOrigin)
+       const VV = LV.map((VV => {
+           let {
+             name: XV,
+             type: PV
+           } = VV;
+           return `    ${XV}: ${PV},\n`
+         })).join(""),
+         XV = `@group(${tV})`,
+         PV = ZV;
+       return `struct ${bV} {\n${VV}}\n${XV} @binding(${pV}) var<uniform> ${kV}: ${bV};\n${XV} @binding(${PV.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${XV} @binding(${PV.sampler}) var bloxdNoiseSampler: sampler;\n`
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L334` → after: `L4391-L4396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4391-L4396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L4391-L4396) · [Before (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L334)

```diff
-       return vF.l.getItem(CF) === performance.timeOrigin
+       const VV = new Uint8Array(cV * cV * 4);
+       for (let XV = 0; XV < VV.length; XV++) {
+         let PV = XV ^ XV >>> 16;
+         PV = Math.imul(PV, 2146121005), PV ^= PV >>> 15, PV = Math.imul(PV, 2221713035), VV[XV] = (PV ^ PV >>> 16) >>> 24
+       }
+       return VV
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L337-L338` → after: `L4399-L4403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4399-L4403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L4399-L4403) · [Before (L337-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L337-L338)

```diff
-     function LF(FF) {
-       return !(0, oF.g)(FF.manifest.apiVersion)
+     function eV(VV, XV) {
+       const PV = new DataView(VV, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, TV),
+         [tV, pV, fV, IV, SV, gV] = LV;
+       PV.setFloat32(tV.offset, XV.seconds, !0), PV.setUint32(pV.offset, XV.lit ? 1 : 0, !0);
+       for (let jV = 0; jV < 3; jV++) PV.setInt32(fV.offset + 4 * jV, XV.renderOffset[jV], !0), PV.setFloat32(IV.offset + 4 * jV, XV.sunDirection[jV], !0), PV.setFloat32(SV.offset + 4 * jV, XV.eyePosition[jV], !0), PV.setFloat32(gV.offset + 4 * jV, XV.shadowDirection[jV], !0)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L342` → after: `L4407-L4414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4407-L4414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L4407-L4414) · [Before (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L342)

```diff
-       return gF ??= FF.XV((0, KF.shaderPackTextures)()), gF
+       const XV = new Uint32Array(Math.max(1, VV.length));
+       return VV.forEach(((VV, PV) => {
+         let {
+           id: tV,
+           rotation: pV
+         } = VV;
+         XV[PV] = 65535 & tV | (3 & pV) << 16
+       })), XV
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L345-L347` → after: `L4438-L4445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4438-L4445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L4438-L4445) · [Before (L345-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L345-L347)

```diff
-     function fF(FF, jF) {
-       var pF;
-       return (null === (pF = FF.validation) || void 0 === pF ? void 0 : pF.headerVersion) !== xF(jF)
+     function SV() {
+       const VV = [];
+       for (const XV of [!1, !0])
+         for (const PV of tV) VV.push({
+           strict: XV,
+           program: PV
+         });
+       return VV
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L351-L353` → after: `L4449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L4449) · [Before (L351-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L351-L353)

```diff
-       return ZF((async () => {
-         EF(await (0, tF.f)(!0), FF)
-       }))
+       return `${VV.strict?"strict":"allow"}.${VV.program}`
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L356-L359` → after: `L4452-L4453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4452-L4453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L4452-L4453) · [Before (L356-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L356-L359)

```diff
-     function VF() {
-       return ZF((async () => {
-         vF.j.removeItem(WF.d)
-       }))
+     function jV(VV) {
+       return !VV.hooks.vertex && !VV.hooks.surface && !VV.hooks.light
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L363` → after: `L4457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/157.js#L4457) · [Before (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/157.js#L363)

```diff
-       mF(FF, jF) ? vF.j.setItem(WF.d, !0) : vF.j.removeItem(WF.d)
+       return "off" !== XV && (null === VV || VV.some((VV => VV.key.strict === ("strict" === XV) && !jV(VV))))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/158.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/158.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961)

#### 1. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L4-L6` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/158.js#L4-L9) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/158.js#L4-L6)

```diff
-   7960: (FF, jF, pF) => {
-     pF.r(jF), pF.d(jF, {
-       loadPageShaderPackCompiler: () => lj
+   8114: (VV, XV, PV) => {
+     PV.d(XV, {
+       c: () => KV,
+       g: () => rV,
+       j: () => EV,
+       l: () => lV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L8-L639` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/158.js#L11) · [Before (L8-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/158.js#L8-L639)

```diff
-     var HF = {};
-     pF.r(HF), pF.d(HF, {
-       tvF: () => oF,
-       YV: () => vF,
-       default: () => SF,
-       KvF: () => WF,
-       zvF: () => tF,
-       initSync: () => GF,
-       Vq: () => KF,
-       mV: () => zF,
-       CvF: () => CF,
-       qvF: () => qF,
-       mY: () => gF,
-       gvF: () => iF,
-       XV: () => lF,
-       ivF: () => sF
- ... (616 more removed lines; see GitHub link above)
+     var tV = PV(8121);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L656` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/158.js#L28) · [Before (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/158.js#L656)

```diff
-       DF = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", HF.j, HF.g];
+       YV = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", tV.f, tV.e];
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L661` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/158.js#L33) · [Before (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/158.js#L661)

```diff
-       if (jF <= 0) throw new Error(`"${FF}" is not a shader pack hook function`);
+       if (XV <= 0) throw new Error(`"${VV}" is not a shader pack hook function`);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L668-L673` → after: `L40-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L40-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/158.js#L40-L45) · [Before (L668-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/158.js#L668-L673)

```diff
-       if (void 0 === jF) throw new Error(`${FF} is not a shader pack hook function id`);
-       return jF
-     }
- 
-     function OF(FF) {
-       const jF = HF.d.length;
+       if (void 0 === XV) throw new Error(`${VV} is not a shader pack hook function id`);
+       return XV
+     }
+ 
+     function lV(VV) {
+       const XV = tV.c.length;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L676` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/158.js#L48) · [Before (L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/158.js#L676)

```diff
-         program: HF.d[FF % jF]
+         program: tV.c[VV % XV]
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L681` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/158.js#L53) · [Before (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/158.js#L681)

```diff
-       return Number(FF.strict) * HF.d.length + HF.d.indexOf(FF.program)
+       return Number(VV.strict) * tV.c.length + tV.c.indexOf(VV.program)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L690-L692` → after: `L62-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L62-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/158.js#L62-L64) · [Before (L690-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/158.js#L690-L692)

```diff
-       if (FF === HF.j) return lF;
-       if (FF === HF.g) return sF;
-       throw new Error(`"${FF}" is not what bloxdSky calls`)
+       if (VV === tV.f) return LV;
+       if (VV === tV.e) return TV;
+       throw new Error(`"${VV}" is not what bloxdSky calls`)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L705` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/158.js#L77) · [Before (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/158.js#L705)

```diff
-         jF.variantFlags[FF] = (pF.sceneDepth ? WF : 0) | (pF.movesVertices ? tF : 0) | (pF.sunShadow ? KF : 0) | (pF.airShadow ? zF : 0) | (pF.discards ? CF : 0) | HF("localPosition", qF) | HF("enchantSpeed", gF) | HF("enchantTier", iF) | QF(pF.sky) | (pF.noise ? ZF : 0) | (pF.st … [truncated]
+         XV.variantFlags[VV] = (PV.sceneDepth ? IV : 0) | (PV.movesVertices ? SV : 0) | (PV.sunShadow ? gV : 0) | (PV.airShadow ? jV : 0) | (PV.discards ? ZV : 0) | tV("localPosition", cV) | tV("enchantSpeed", bV) | tV("enchantTier", kV) | FV(PV.sky) | (PV.noise ? wV : 0) | (PV.st … [truncated]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L731` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/158.js#L103) · [Before (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/158.js#L731)

```diff
-           sky: 0 !== (FF & lF) ? HF.j : 0 !== (FF & sF) ? HF.g : null,
+           sky: 0 !== (VV & LV) ? tV.f : 0 !== (VV & TV) ? tV.e : null,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L745` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/158.js#L117) · [Before (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/158.js#L745)

```diff
-   7985: (FF, jF, pF) => {
+   39081: (VV, XV, PV) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L749` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/158.js#L241) · [Before (L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/158.js#L749)

```diff
-       g: () => WF,
+       f: () => pV,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L753-L754` → after: `L244-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/158.js#L244-L245) · [Before (L753-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/158.js#L753-L754)

```diff
-       n: () => tF,
-       q: () => KF
+       o: () => SV,
+       r: () => gV
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L772` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/158.js#L263) · [Before (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/158.js#L772)

```diff
-       return `${FF.strict?"strict":"allow"}.${FF.program}`
+       return `${VV.strict?"strict":"allow"}.${VV.program}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/159.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/159.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131)

#### 1. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/159.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/159.js#L2)

```diff
- export const ids = [159];
+ export const ids = [159, 160];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/159.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/159.js#L4)

```diff
-   38291: (FF, jF, pF) => {
+   43807: (VV, XV, PV) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L6-L11` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/159.js#L6-L7) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/159.js#L6-L11)

```diff
-       e: () => NF,
-       g: () => Hj,
-       j: () => rF,
-       n: () => jj,
-       r: () => kF,
-       v: () => PF
+       d: () => cV,
+       installListedShaderPack: () => ZV
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L13-L26` → after: `L9-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L9-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/159.js#L9-L289) · [Before (L13-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/159.js#L13-L26)

```diff
-     var HF = pF(2530),
-       oF = pF(2539),
-       vF = pF(7963),
-       WF = pF(5933),
-       tF = pF(2537),
-       KF = pF(2533);
-     const zF = "bloxd-wasmDownloaded",
-       CF = 12;
- 
-     function qF(FF) {
-       return FF.pathname.slice(FF.pathname.lastIndexOf("/") + 1)
-     }
- 
-     function gF() {
+     var tV = PV(8046),
+       pV = PV(4408),
+       fV = PV(1351),
+       IV = PV(8105),
+       SV = PV(4400),
+       gV = PV(8130),
+       jV = PV(8123);
+     async function ZV(VV) {
+       const XV = await (0, IV.loadPageShaderPackCompiler)();
+       if (null === XV) return {
+         kind: "failed",
+         reason: "compiler"
+       };
+       const PV = await cV(VV, XV);
+       return "failed" === PV.kind ? PV : await (0, gV.saveShaderPack)(PV.stored, XV) ? ((0, gV.markShaderPackChangePending)(), PV) : {
+         kind: "failed",
+ ... (265 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L28-L30` → after: `L291-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L291-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/159.js#L291-L310) · [Before (L28-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/159.js#L28-L30)

```diff
-         if ("undefined" === typeof localStorage) return null;
-         const FF = JSON.parse(localStorage.getItem(zF) ?? "[]");
-         return Array.isArray(FF) ? FF.filter((FF => "string" === typeof FF)) : []
+         const XV = await Promise.all(IV.validationModules.map((XV => async function(VV, XV, PV) {
+           XV.pushErrorScope("validation");
+           const tV = XV.createShaderModule({
+               code: PV.code
+             }),
+             pV = XV.popErrorScope(),
+             {
+               messages: fV
+             } = await tV.getCompilationInfo(),
+             IV = fV.filter((VV => "error" === VV.type)).map((XV => VV.mapValidationMessage(PV, XV))),
+             SV = await pV;
+           SV && 0 === IV.length && IV.push({
+             file: null,
+             line: 0,
+             message: SV.message,
+             variants: [PV.key]
+ ... (4 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L32-L155` → after: `L312-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L312-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/159.js#L312-L327) · [Before (L32-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/159.js#L32-L155)

```diff
-         return console.warn("Bloxd wasm: the record of downloaded modules could not be read: asking the HTTP cache for none", FF), null
-       }
-     }
-     const iF = Reflect.apply,
-       lF = "undefined" === typeof Worker ? void 0 : Worker,
-       sF = lF?.prototype.postMessage,
-       ZF = lF?.prototype.terminate,
-       yF = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
-       JF = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
-       RF = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
-       DF = function() {
-         try {
-           return (0, WF.l)(lF, "Worker", !0) && (0, WF.l)(sF, "postMessage") && (0, WF.l)(ZF, "terminate") && (0, WF.l)(RF, "buffer") && void 0 !== yF && void 0 !== JF
-         } catch {
-           return !1
-         }
- ... (108 more removed lines; see GitHub link above)
+         return console.error("Couldn't validate the shader pack on WebGPU.", ZV), null
+       } finally {
+         SV.destroy()
+       }
+     }
+     async function gV(VV, XV) {
+       var PV;
+       if (!(0, tV.shaderPackNeedsCheck)(VV, XV) || (0, tV.isOtherApiVersion)(VV)) return VV;
+       const pV = await SV(XV, (0, tV.storedShaderPackFiles)(VV));
+       if (!pV) return VV;
+       const fV = !1 === (null === (PV = VV.validation) || void 0 === PV ? void 0 : PV.ok) && !VV.validation.fromRecheck,
+         IV = {
+           ...VV,
+           validation: fV ? pV : {
+             ...pV,
+             fromRecheck: !0
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L210-L366` → after: `L330-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L330-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/159.js#L330-L333) · [Before (L210-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/159.js#L210-L366)

```diff
-       let yF = 0;
-       const JF = (pF, HF) => {
-         if (yF + HF > jF) throw new Error(`${FF} decoded past its module's ${jF} bytes`);
-         QF(KF.$, new KF.m(CF), [new KF.m(pF), yF]);
-         try {
-           QF(iF, qF, [new KF.m(CF, yF, HF)])
-         } catch {}
-         yF += HF
-       };
-       let RF, DF;
-       try {
-         RF = new YF(FF, jF, JF, HF, zF)
-       } catch (XF) {
-         throw ZF(XF), XF
-       }
-       const hF = FF => {
- ... (141 more removed lines; see GitHub link above)
+       return await (0, tV.replaceShaderPack)(VV, IV, XV) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), IV
+     }
+ 
+     function jV(VV, XV, PV) {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L368-L558` → after: `L335-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L335-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/159.js#L335-L340) · [Before (L368-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/159.js#L368-L558)

```diff
-         __proto__: null,
-         module: FF,
-         path: jF
-       }
-     }
- 
-     function AF(FF, jF, pF) {
-       return void 0 === dF(FF.name) ? (0, KF.H)(FF.url(), jF, pF) : (0, KF.H)(FF.url(), jF, {
-         ...pF,
-         hideThen: !0,
-         onDownloaded: () => {
-           ! function(FF) {
-             const jF = gF();
-             if (null === jF) return;
-             const pF = qF(FF),
-               HF = jF.filter((FF => FF !== pF));
- ... (175 more removed lines; see GitHub link above)
+         headerVersion: (0, tV.pageShaderPackValidationVersion)(VV),
+         ok: 0 === XV.length,
+         errors: XV.slice(0, IV),
+         moreErrors: Math.max(0, XV.length - IV),
+         offInStrict: PV
+       }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/160.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/160.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4-L121` → after: `L4-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L4-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/160.js#L4-L34) · [Before (L4-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/160.js#L4-L121)

```diff
-   35854: (FF, jF, pF) => {
-     pF.d(jF, {
-       c: () => tF,
-       d: () => WF
-     });
-     var HF = pF(264),
-       oF = pF(117),
-       vF = pF(35862);
- 
-     function WF() {
-       var FF, jF, pF;
-       return null !== (FF = (0, HF.l)(null !== (jF = null === (pF = (0, oF.n)()) || void 0 === pF ? void 0 : pF.renderer) && void 0 !== jF ? jF : null, (0, oF.l)())) && void 0 !== FF ? FF : "unknown"
-     }
- 
-     function tF(FF, jF, pF, HF, oF) {
-       const WF = null === jF ? "untimed" : `${Math.round(jF)} ms`;
- ... (102 more removed lines; see GitHub link above)
+   8130: (VV, XV, PV) => {
+     PV.r(XV), PV.d(XV, {
+       forgetOwnShaderPack: () => YV,
+       forgetShaderPackActiveHint: () => uV,
+       isOtherApiVersion: () => dV,
+       isShaderPackActive: () => FV,
+       isShaderPackChangePending: () => WV,
+       loadOwnShaderPack: () => sV,
+       markShaderPackChangePending: () => rV,
+       pageShaderPackValidationVersion: () => aV,
+       reconcileStoredShaderPackHint: () => zV,
+       removeShaderPack: () => OV,
+       replaceShaderPack: () => CV,
+       restoreOwnShaderPack: () => eV,
+       saveShaderPack: () => wV,
+       saveShaderPackIfNone: () => UV,
+ ... (15 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L123-L138` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/160.js#L36) · [Before (L123-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/160.js#L123-L138)

```diff
-     function KF(FF) {
-       var jF;
-       let pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       const oF = null !== (jF = Object.keys(HF.e).find((jF => HF.e[jF].code === FF))) && void 0 !== jF ? jF : null;
-       if (null === oF) return {
-         code: FF,
-         name: oF,
-         reason: null !== pF && void 0 !== pF ? pF : `${vF}\nCode: ${FF}`,
-         canReconnect: !1,
-         automaticallyReconnect: !1,
-         requiresRefresh: !1
-       };
-       const {
-         text: WF,
-         canReconnect: KF = !1
-       } = HF.e[oF], zF = FF === HF.e.outdatedVersion.code || FF === HF.e.loadRecaptchaError.code;
+     function bV(VV, XV, PV) {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L140-L160` → after: `L38-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L38-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/160.js#L38-L43) · [Before (L140-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/160.js#L140-L160)

```diff
-         code: FF,
-         name: oF,
-         reason: "" !== WF ? WF : null !== pF && void 0 !== pF ? pF : FF === HF.e.gameOrPluginKick.code ? tF : `Code: ${FF}`,
-         canReconnect: KF,
-         automaticallyReconnect: FF === HF.e.customGameUpdated.code || FF === HF.e.duplicateLobbyNameError.code,
-         requiresRefresh: zF
-       }
-     }
-   },
-   38551: (FF, jF, pF) => {
-     pF.d(jF, {
-       c: () => HF,
-       f: () => CF,
-       g: () => WF,
-       h: () => oF,
-       i: () => tF,
- ... (5 more removed lines; see GitHub link above)
+         manifest: VV.manifest,
+         files: (0, tV.x)(VV.files),
+         validation: XV,
+         ...PV && {
+           listing: PV
+         }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L165` → after: `L48-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/160.js#L48-L51) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/160.js#L165)

```diff
-       return FF instanceof RangeError && /call stack/i.test(FF.message) || FF instanceof Error && "InternalError" === FF.name && /recursion/i.test(FF.message)
+       return Object.keys(VV.files).map((XV => ({
+         path: XV,
+         source: VV.files[XV]
+       })))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L167` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/160.js#L53) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/160.js#L167)

```diff
-     const vF = /wasm:\/\/|wasm-function\[|\[wasm code\]/;
+     let LV = Promise.resolve();
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L170-L171` → after: `L56-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/160.js#L56-L57) · [Before (L170-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/160.js#L170-L171)

```diff
-       var jF;
-       return FF instanceof WebAssembly.RuntimeError || FF instanceof HF || oF(FF) && vF.test(null !== (jF = FF.stack) && void 0 !== jF ? jF : "")
+       const XV = LV.then(VV);
+       return LV = XV.catch((() => {})), XV
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L175-L252` → after: `L61-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/160.js#L61-L64) · [Before (L175-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/160.js#L175-L252)

```diff
-       if (WF(FF)) throw FF;
-       console.error(jF, FF)
-     }
- 
-     function KF(FF, jF, pF, oF, vF) {
-       if (jF % oF !== 0 || jF + pF > FF.byteLength) throw new HF(`${vF}: ${pF} bytes at ${jF}, ${oF}-aligned, outside ${FF.byteLength} bytes of memory`)
-     }
- 
-     function zF(FF, jF, pF, HF, oF) {
-       return 0 === pF ? null : (KF(jF, pF, HF * FF.BYTES_PER_ELEMENT, FF.BYTES_PER_ELEMENT, oF), new FF(jF, pF, HF))
-     }
- 
-     function CF(FF, jF, pF, HF, oF) {
-       return 0 === jF ? null : (KF(FF, jF, pF, HF, oF), new DataView(FF, jF, pF))
-     }
-   },
- ... (62 more removed lines; see GitHub link above)
+       return TV((async () => {
+         const PV = await lV(VV, XV);
+         return PV && void 0 === VV.preset && await fV.i.removeItem(ZV), PV
+       }))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L255-L267` → after: `L67-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L67-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/160.js#L67-L71) · [Before (L255-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/160.js#L255-L267)

```diff
-     function VF() {
-       const FF = document.createElement("canvas");
-       let jF = "";
-       FF.addEventListener("webglcontextcreationerror", (FF => {
-         jF = FF.statusMessage
-       }));
-       try {
-         var pF, HF;
-         null === (pF = FF.getContext("webgl")) || void 0 === pF || null === (HF = pF.getExtension("WEBGL_lose_context")) || void 0 === HF || HF.loseContext()
-       } catch (oF) {
-         return String(oF)
-       }
-       return jF
+     function nV(VV, XV) {
+       return TV((async () => {
+         const PV = await (0, SV.f)(!0);
+         return !(null !== PV && void 0 === PV.preset && !await fV.i.setItem(ZV, PV)) && (null === VV ? (await EV(), !0) : lV(VV, XV))
+       }))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L271-L287` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/160.js#L75) · [Before (L271-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/160.js#L271-L287)

```diff
-       let jF;
-       try {
-         jF = FF.getContext("webgl", {
-           powerPreference: hF.e
-         })
-       } catch {
-         jF = null
-       }
-       if (null === jF) return null;
-       let pF = null;
-       try {
-         const FF = jF.getParameter(jF.MAX_TEXTURE_SIZE);
-         pF = "number" === typeof FF && FF > 0 ? FF : null
-       } catch {
-         pF = null
-       }
- ... (1 more removed lines; see GitHub link above)
+       return TV((async () => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L289-L318` → after: `L77-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/160.js#L77-L78) · [Before (L289-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/160.js#L289-L318)

```diff
-         null === (HF = jF.getExtension("WEBGL_lose_context")) || void 0 === HF || HF.loseContext()
-       } catch {}
-       return pF
-     }
-     const dF = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]);
- 
-     function nF() {
-       return "ios" === (0, gF.getOperatingSystem)() ? "ios" : "other"
-     }
-     const BF = "mali_valhall",
-       AF = new Set(["nvidia_pre_turing"]),
-       UF = new Set(["intel_gen7_8"]),
-       eF = new Set(["intel_gen11"]);
-     const GF = new Set(["powervr_rogue"]);
- 
-     function SF(FF, jF, pF) {
- ... (14 more removed lines; see GitHub link above)
+         const PV = null !== (XV = await fV.i.getItem(ZV)) && void 0 !== XV ? XV : null;
+         return null !== PV && await lV(PV, VV) ? (await fV.i.removeItem(ZV), PV) : null
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L321-L322` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/160.js#L81) · [Before (L321-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/160.js#L321-L322)

```diff
- 
-     function cF() {
+     async function sV() {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L324-L398` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/160.js#L83) · [Before (L324-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/160.js#L324-L398)

```diff
-       return {
-         gpu: null !== (FF = navigator.gpu) && void 0 !== FF ? FF : null,
-         webgl2: MF.i,
-         webgl1: () => function(FF) {
-           let jF, pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YF.e;
-           try {
-             jF = FF.getContext("webgl")
-           } catch {
-             jF = null
-           }
-           if (null === jF) return [xF];
-           const HF = [];
-           try {
-             for (const oF of pF.extensions) null === jF.getExtension(oF) && HF.push(oF);
-             for (const [oF, vF] of Object.entries(pF.limits)) {
-               const FF = jF[oF],
- ... (59 more removed lines; see GitHub link above)
+       return null !== (VV = await fV.i.getItem(ZV)) && void 0 !== VV ? VV : null
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L402-L504` → after: `L87-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L87-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/160.js#L87-L89) · [Before (L402-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/160.js#L402-L504)

```diff
-       let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       if ((0, tF.r)("render") && "webgl1" === (0, tF.n)("renderer")) return "webgl1";
-       const jF = [() => new URLSearchParams(window.location.search).get(CF.b), () => sF.j.getItem(CF.f), () => {
-         const jF = localStorage.getItem(LF);
-         return null !== jF && FF && localStorage.removeItem(LF), "1" === jF ? "webgl2" : null
-       }];
-       for (const pF of jF) {
-         let FF = null;
-         try {
-           FF = kF(pF())
-         } catch {}
-         if (null !== FF) return FF
-       }
-       return null
-     }
- 
- ... (87 more removed lines; see GitHub link above)
+       return TV((async () => {
+         await fV.i.removeItem(ZV)
+       }))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L508-L596` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/160.js#L93) · [Before (L508-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/160.js#L508-L596)

```diff
-       let {
-         source: pF,
-         asked: HF
-       } = jF;
-       return HF || "default" === pF ? (0, IF.j)(HF, FF.defaultCompatibility) : void 0
-     }
- 
-     function jj(FF) {
-       const jF = FF.override(),
-         pF = FF.webGpuSetting(),
-         HF = null === jF && !0 !== pF && FF.Yl(),
-         oF = null !== jF || null !== pF || HF ? null : FF.claimed(),
-         vF = null !== jF ? "override" : !0 === pF ? "setting" : HF ? "pack" : !1 === pF ? "setting" : null !== oF ? "claim" : "default",
-         WF = function(FF) {
-           return "override" === FF || "setting" === FF
-         }(vF);
- ... (73 more removed lines; see GitHub link above)
+       return TV((async () => null === await (0, SV.f)(!0) && lV(VV, XV)))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L600-L609` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/160.js#L97) · [Before (L600-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/160.js#L600-L609)

```diff
-       let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, gF.pageOperatingSystem)();
-       if ("webgpu" !== FF.backend) return !1;
-       const oF = ij(FF, jF, "terrainFetch", "texture", "storage");
-       return null !== oF ? oF : null !== FF.adapter && ((0, yF.t)(FF.adapter, pF) || (0, yF.q)(FF.adapter, HF))
-     }
- 
-     function tj(FF, jF) {
-       if ("webgpu" !== FF.backend) return !1;
-       const pF = ij(FF, jF, "skyOrder", "early", "last");
-       return null !== pF ? pF : null !== FF.adapter && (0, vF.g)(FF.adapter.vendor, FF.adapter.architecture) === BF
+       return TV((async () => JSON.stringify(await (0, SV.f)()) === JSON.stringify(VV) && (null === XV ? (await EV(), !0) : lV(XV, PV))))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L611-L615` → after: `L99-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/160.js#L99-L101) · [Before (L611-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/160.js#L611-L615)

```diff
- 
-     function Kj(FF, jF) {
-       if ("webgpu" !== FF.backend) return !1;
-       const pF = ij(FF, jF, "uploadCopies", "off", "on");
-       return null !== pF ? pF : null !== FF.adapter && "powervr_rogue" === (0, vF.g)(FF.adapter.vendor, FF.adapter.architecture)
+     async function lV(VV, XV) {
+       const PV = await fV.i.setItem(SV.d, VV);
+       return PV && vV(VV, XV), PV
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L617-L621` → after: `L103-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/160.js#L103-L104) · [Before (L617-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/160.js#L617-L621)

```diff
- 
-     function zj(FF, jF, pF) {
-       if ("webgpu" !== FF.backend) return !1;
-       const HF = ij(FF, jF, "sceneDepth", "off", "on");
-       return null !== HF ? HF : null !== FF.adapter && (0, yF.u)(FF.adapter, pF)
+     async function EV() {
+       await fV.i.removeItem(SV.d), fV.l.removeItem(IV.d)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L624-L625` → after: `L107-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L107-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/160.js#L107-L108) · [Before (L624-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/160.js#L624-L625)

```diff
-     function Cj(FF, jF) {
-       return "webgl" === FF.backend ? ij(FF, jF, "instancedTerrain", "1", "0") : null
+     function OV() {
+       return TV(EV)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L629-L664` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/160.js#L112) · [Before (L629-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/160.js#L629-L664)

```diff
-       return "webgpu" !== FF.backend || jF && (null === FF.adapter || !(0, ZF.K)(FF.adapter))
-     }
- 
-     function gj(FF, jF, pF, HF) {
-       const oF = new URLSearchParams(jF).get(pF),
-         vF = null !== oF && void 0 !== oF ? oF : null === FF ? null : (0, KF.h)(pF);
-       return null !== vF && HF(vF) ? (Hj ||= null === oF && "webgpu" === (null === FF || void 0 === FF ? void 0 : FF.backend), vF) : null
-     }
- 
-     function ij(FF, jF, pF, HF, oF) {
-       const vF = gj(FF, jF, pF, (FF => FF === HF || FF === oF));
-       return null === vF ? null : vF === HF
-     }
- 
-     function lj(FF) {
-       return null !== FF && "missing" in FF
- ... (20 more removed lines; see GitHub link above)
+       return "active" === KV(VV, XV).kind
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L669-L794` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/160.js#L116) · [Before (L669-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/160.js#L669-L794)

```diff
-       const pF = gj("webgpu" === (null === jF || void 0 === jF ? void 0 : jF.backend) ? jF : null, FF, Zj, (FF => /^\d{1,9}$/.test(FF)));
-       return null === pF ? void 0 : Number(pF)
-     }
- 
-     function Jj() {
-       let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
-       try {
-         return "webgpu" === kF(new URLSearchParams(FF).get(CF.b))
-       } catch {
-         return !1
-       }
-     }
- 
-     function Rj(FF) {
-       return !!Dj(FF) || FF instanceof Error && !(FF instanceof WebAssembly.RuntimeError) && FF.message.startsWith(`${OF.n.RenderSurfaceUnusable}:`)
-     }
- ... (110 more removed lines; see GitHub link above)
+       var PV;
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L796-L798` → after: `L118-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L118-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/160.js#L118-L119) · [Before (L796-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/160.js#L796-L798)

```diff
-         errorKind: jF,
-         fingerprint: oF,
-         dedupe: `${jF}|${HF}`
+         kind: "none",
+         reason: "nothingStored"
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L800-L984` → after: `L121-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/160.js#L121-L123) · [Before (L800-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/160.js#L800-L984)

```diff
-       const {
-         fingerprint: vF
-       } = FF.clientErrorKey(jF, pF, HF);
-       return {
-         errorKind: jF,
-         fingerprint: vF,
-         dedupe: vF
-       }
-     }
- 
-     function lF(FF, jF, pF, HF) {
-       return null === tF ? HF ? (qF(), iF(null, FF, jF, pF)) : null : iF(tF, FF, jF, pF)
-     }
-     async function sF(FF, jF, pF) {
-       let oF;
-       const vF = new Promise((FF => {
- ... (169 more removed lines; see GitHub link above)
+       if (dV(VV)) return {
+         kind: "none",
+         reason: "otherApiVersion"
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L986-L1010` → after: `L125-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L125-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/160.js#L125-L127) · [Before (L986-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/160.js#L986-L1010)

```diff
- 
-     function lj(FF, jF, pF, HF) {
-       let {
-         backend: oF,
-         adPreload: vF
-       } = pF;
-       const {
-         kind: WF,
-         code: KF,
-         site: zF,
-         fatal: qF,
-         details: gF
-       } = FF;
-       if (!qF)
-         if (null === HF || (0, CF.e)(HF.errorKind) || gj.has(HF.dedupe)) {
-           if (qj >= Cj) return;
- ... (9 more removed lines; see GitHub link above)
+       if (!1 === (null === (PV = VV.validation) || void 0 === PV ? void 0 : PV.ok) && !VV.validation.fromRecheck) return {
+         kind: "none",
+         reason: "failedWhenLoaded"
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L1012-L1018` → after: `L129-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L129-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/160.js#L129-L142) · [Before (L1012-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/160.js#L1012-L1018)

```diff
-       vF && (iF.adPreload = "true"), null !== HF && (iF.errorKind = HF.errorKind, iF.fingerprint = HF.fingerprint), jF instanceof Error && "string" === typeof jF.stack && (iF.causeStack = jF.stack.slice(0, 2e3)), (0, tF.es)(Vj(FF, jF), iF)
-     }
-     let sj = ij;
- 
-     function Zj(FF) {
-       const jF = sj;
-       return sj = FF, jF
+       if (null === XV) return {
+         kind: "none",
+         reason: "noCompiler"
+       };
+       const tV = iV(VV, XV);
+       return !tV && VV.validation.ok ? {
+         kind: "active"
+       } : void 0 !== VV.preset ? {
+         kind: "none",
+         reason: "presetOff"
+       } : {
+         kind: "blocked",
+         messageKey: tV ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
+       }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L1022-L1024` → after: `L145-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/160.js#L145-L146) · [Before (L1022-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/160.js#L1022-L1024)

```diff
-     function Jj(FF) {
-       const jF = yj;
-       return yj = FF, jF
+     function rV() {
+       fV.p.setItem(jV, performance.timeOrigin)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L1029-L1030` → after: `L149-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/160.js#L149-L150) · [Before (L1029-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/160.js#L1029-L1030)

```diff
-     function hj(FF) {
-       Rj = FF
+     function WV() {
+       return fV.p.getItem(jV) === performance.timeOrigin
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L1034` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/160.js#L154) · [Before (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/160.js#L1034)

```diff
-       Dj = FF
+       return !(0, pV.f)(VV.manifest.apiVersion)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L1075` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/160.js#L158) · [Before (L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/160.js#L1075)

```diff
-       return Qj.has(FF) || Xj.has(FF)
+       return cV ??= VV.ZJ((0, gV.shaderPackTextures)()), cV
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L1086-L1169` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/160.js#L162-L163) · [Before (L1086-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/160.js#L1086-L1169)

```diff
-       const pF = Object.assign(new Error(`${FF.code}: ${FF.message}`), {
-         name: "WasmClientCrash",
-         cause: null !== jF && void 0 !== jF ? jF : void 0
-       });
-       return jF instanceof Error && jF.stack && (pF.stack = jF.stack), pF
-     }
- 
-     function Ej(FF) {
-       var jF, HF;
-       const {
-         kind: oF,
-         code: vF,
-         site: WF,
-         fatal: tF,
-         message: zF,
-         error: CF
- ... (68 more removed lines; see GitHub link above)
+       var PV;
+       return (null === (PV = VV.validation) || void 0 === PV ? void 0 : PV.headerVersion) !== aV(XV)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L1173-L1177` → after: `L167-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/160.js#L167-L168) · [Before (L1173-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/160.js#L1173-L1177)

```diff
-       ej("counts", (async () => {
-         const {
-           peekVisitSessionId: jF
-         } = await Promise.resolve().then((() => pF(708)));
-         null !== jF() && (await FF(), Ij = !0)
+       return TV((async () => {
+         vV(await (0, SV.f)(!0), VV)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L1182-L1203` → after: `L173-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/160.js#L173-L174) · [Before (L1182-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/160.js#L1182-L1203)

```diff
-       Promise.all([Promise.resolve().then((() => pF(708))), pF.e(230).then((() => pF(35847)))]).catch((FF => {
-         console.warn(`${eF} the counts' modules didn't load ahead`, FF)
-       }))
-     }
- 
-     function Bj(FF) {
-       fj.has(FF.errorKind) || (fj.add(FF.errorKind), dj((async () => {
-         const {
-           reportClientError: jF
-         } = await Promise.resolve().then((() => pF(2038)));
-         jF(FF.errorKind, FF.error, FF.code, !0, void 0, FF.fields)
-       })))
-     }
- 
-     function Aj(FF, jF) {
-       ej("render_lost", (async () => {
- ... (6 more removed lines; see GitHub link above)
+       return TV((async () => {
+         fV.l.removeItem(IV.d)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4450` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/160.js#L179) · [Before (L4450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/160.js#L4450)

```diff
-       return "off" !== jF && (null === FF || FF.some((FF => FF.key.strict === ("strict" === jF) && !zF(FF))))
+       FV(VV, XV) ? fV.l.setItem(IV.d, !0) : fV.l.removeItem(IV.d)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/161.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/161.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/161.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/161.js#L4)

```diff
-   7979: (FF, jF, pF) => {
+   8150: (VV, XV, PV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/161.js#L6) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/161.js#L6-L9)

```diff
-       b: () => mF,
-       f: () => IF,
-       g: () => YF,
-       k: () => OF
+       encodeBinaryMessageWithMetricsCookies: () => pV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L11-L28` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/161.js#L8) · [Before (L11-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/161.js#L11-L28)

```diff
-     var HF = pF(7985);
-     const oF = 8,
-       vF = 3,
-       WF = 1,
-       tF = 2,
-       KF = 4,
-       zF = 8,
-       CF = 16,
-       qF = 32,
-       gF = 64,
-       iF = 128,
-       lF = 256,
-       sF = 512,
-       ZF = 1024,
-       yF = 2048,
-       JF = 16384,
- ... (2 more removed lines; see GitHub link above)
+     var tV = PV(2824);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L31-L34` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/161.js#L11) · [Before (L31-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/161.js#L31-L34)

```diff
-       if (!FF) return 0;
-       const jF = DF.indexOf(FF);
-       if (jF <= 0) throw new Error(`"${FF}" is not a shader pack hook function`);
-       return jF
+       return tV.k.toBuffer(VV)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/162.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/162.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567)

#### 1. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/162.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/162.js#L2)

```diff
- export const ids = [162, 163];
+ export const ids = [162];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L4-L7` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/162.js#L4-L8) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/162.js#L4-L7)

```diff
-   43271: (FF, jF, pF) => {
-     pF.d(jF, {
-       c: () => qF,
-       installListedShaderPack: () => CF
+   8163: (VV, XV, PV) => {
+     PV.r(XV), PV.d(XV, {
+       BloxdDiscordSDK: () => wV,
+       DiscordLoginCancelledError: () => TV,
+       discordPopupTimeoutMs: () => LV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L9-L25` → after: `L10-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L10-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/162.js#L10-L24) · [Before (L9-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/162.js#L9-L25)

```diff
-     var HF = pF(7917),
-       oF = pF(4112),
-       vF = pF(1324),
-       WF = pF(7960),
-       tF = pF(4103),
-       KF = pF(7993),
-       zF = pF(7989);
-     async function CF(FF) {
-       const jF = await (0, WF.loadPageShaderPackCompiler)();
-       if (null === jF) return {
-         kind: "failed",
-         reason: "compiler"
-       };
-       const pF = await qF(FF, jF);
-       return "failed" === pF.kind ? pF : await (0, KF.saveShaderPack)(pF.stored, jF) ? ((0, KF.markShaderPackChangePending)(), pF) : {
-         kind: "failed",
- ... (1 more removed lines; see GitHub link above)
+     var tV = PV(185),
+       pV = PV(1382),
+       fV = PV(1272),
+       IV = PV(1289),
+       SV = PV.n(IV),
+       gV = PV(1351),
+       jV = PV(42),
+       ZV = PV(674),
+       cV = PV(2189),
+       bV = PV(1634),
+       kV = PV(1353);
+     const LV = 6e5;
+     class TV extends Error {
+       constructor() {
+         super(...arguments), this.name = fV.discordLoginCancelledErrorName
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L28-L33` → after: `L27-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L27-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/162.js#L27-L112) · [Before (L28-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/162.js#L28-L33)

```diff
-     async function qF(FF, jF) {
-       const pF = await async function(FF) {
-         let {
-           packId: jF,
-           sourceHash: pF
-         } = FF;
+     class wV {
+       constructor() {
+         this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirect … [truncated]
+         const VV = new URL(this.discordRedirectUrl).origin;
+         window.addEventListener("message", (XV => {
+           var PV;
+           if (XV.origin !== VV || "oauth_authentication_discord" !== (null === (PV = XV.data) || void 0 === PV ? void 0 : PV.type)) return;
+           if ("string" !== typeof XV.data.code || !XV.data.code) return void this.failPopup(new TV("Discord authentication was cancelled on Discord"));
+           const tV = this.popupWindowPromiseResolve;
+           this.resetPopupState(), null === tV || void 0 === tV || tV(XV.data.code)
+         }))
+       }
+       resetPopupState() {
+         null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseRe … [truncated]
+       }
+       failPopup(VV) {
+ ... (70 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L35-L37` → after: `L114-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L114-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/162.js#L114-L123) · [Before (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/162.js#L35-L37)

```diff
-           const FF = await fetch(`${vF.clientSideServerUrls.s3Url}/${(0,HF.M)(jF,pF)}`, {
-             headers: {
-               Accept: "application/json"
+           const tV = await SV()((async () => {
+             try {
+               return await (0, fV.postJsonWithMetricsCookiesAndJsonResponse)(`${gV.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
+                 refreshToken: XV
+               }, {
+                 retries: 0
+               }, VV.getMetricsCookies())
+             } catch (PV) {
+               if (nV(PV)) throw new(SV().AbortError)(PV);
+               (0, cV.i)(PV)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L40-L42` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/162.js#L128) · [Before (L40-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/162.js#L40-L42)

```diff
-           if (!FF.ok) return console.error(`Failed to download shader pack ${jF} (${FF.status})`), null;
-           const oF = await FF.json();
-           return "object" !== typeof oF || null === oF ? (console.error(`Shader pack ${jF}'s source isn't an object`), null) : oF
+           PV = tV.accessToken, jV.e.setItem(this.bloxdDiscordRefreshTokenKey, tV.refreshToken)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L44` → after: `L130-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L130-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/162.js#L130-L132) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/162.js#L44)

```diff
-           return console.error(`Failed to download shader pack ${jF}`, oF), null
+           if (nV(tV)) return jV.e.removeItem(this.bloxdDiscordRefreshTokenKey), null;
+           if ((0, cV.f)(tV)) throw tV;
+           return console.error("Failed to refresh Discord access token:", tV), null
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L46-L80` → after: `L134-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L134-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/162.js#L134-L136) · [Before (L46-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/162.js#L46-L80)

```diff
-       }(FF);
-       if (null === pF) return {
-         kind: "failed",
-         reason: "download"
-       };
-       if (!(0, tF.g)(pF.apiVersion)) return {
-         kind: "failed",
-         reason: "apiVersion"
-       };
-       const WF = (0, oF.t)(pF.files);
-       if ("string" === typeof WF) return console.error(`A listed shader pack breaks the pack rules: ${WF}`), {
-         kind: "failed",
-         reason: "invalid"
-       };
-       const CF = await (0, zF.f)(jF, WF);
-       if (!1 === (null === CF || void 0 === CF ? void 0 : CF.ok)) return {
- ... (19 more removed lines; see GitHub link above)
+         return {
+           accessToken: PV
+         }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L82-L124` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/162.js#L138-L139) · [Before (L82-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/162.js#L82-L124)

```diff
-     }
-   },
-   7993: (FF, jF, pF) => {
-     pF.r(jF), pF.d(jF, {
-       forgetOwnShaderPack: () => hF,
-       forgetShaderPackActiveHint: () => VF,
-       isOtherApiVersion: () => LF,
-       isShaderPackActive: () => mF,
-       isShaderPackChangePending: () => TF,
-       loadOwnShaderPack: () => DF,
-       markShaderPackChangePending: () => MF,
-       pageShaderPackValidationVersion: () => xF,
-       reconcileStoredShaderPackHint: () => aF,
-       removeShaderPack: () => QF,
-       replaceShaderPack: () => OF,
-       restoreOwnShaderPack: () => RF,
- ... (27 more removed lines; see GitHub link above)
+       signOut() {
+         this.failPopup(new TV("Signed out of Discord during login")), jV.e.removeItem(this.bloxdDiscordRefreshTokenKey)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L129-L344` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/162.js#L144) · [Before (L129-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/162.js#L129-L344)

```diff
-       return Object.keys(FF.files).map((jF => ({
-         path: jF,
-         source: FF.files[jF]
-       })))
-     }
-     let sF = Promise.resolve();
- 
-     function ZF(FF) {
-       const jF = sF.then(FF);
-       return sF = jF.catch((() => {})), jF
-     }
- 
-     function yF(FF, jF) {
-       return ZF((async () => {
-         const pF = await YF(FF, jF);
-         return pF && (0, zF.p)(), pF && void 0 === FF.preset && await vF.f.removeItem(qF), pF
- ... (200 more removed lines; see GitHub link above)
+       return VV instanceof tV.e && 435 === VV.httpCode
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/163.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/163.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L4-L24` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/163.js#L4-L7) · [Before (L4-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/163.js#L4-L24)

```diff
-   7993: (FF, jF, pF) => {
-     pF.r(jF), pF.d(jF, {
-       forgetOwnShaderPack: () => hF,
-       forgetShaderPackActiveHint: () => VF,
-       isOtherApiVersion: () => LF,
-       isShaderPackActive: () => mF,
-       isShaderPackChangePending: () => TF,
-       loadOwnShaderPack: () => DF,
-       markShaderPackChangePending: () => MF,
-       pageShaderPackValidationVersion: () => xF,
-       reconcileStoredShaderPackHint: () => aF,
-       removeShaderPack: () => QF,
-       replaceShaderPack: () => OF,
-       restoreOwnShaderPack: () => RF,
-       saveShaderPack: () => yF,
-       saveShaderPackIfNone: () => bF,
- ... (5 more removed lines; see GitHub link above)
+   8171: (VV, XV, PV) => {
+     PV.d(XV, {
+       e: () => IV,
+       f: () => SV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L26-L35` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/163.js#L9-L11) · [Before (L26-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/163.js#L26-L35)

```diff
-     var HF = pF(4112),
-       oF = pF(4103),
-       vF = pF(29),
-       WF = pF(813),
-       tF = pF(4123),
-       KF = pF(4129),
-       zF = pF(807);
-     const CF = "shaderPackChangePending",
-       qF = "shaderPackOwn";
-     let gF = null;
+     var tV = PV(112);
+     const pV = "AW-16469618203",
+       fV = !(0, tV.isMobileApp)();
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L37-L87` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/163.js#L13-L14) · [Before (L37-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/163.js#L37-L87)

```diff
-     function iF(FF, jF, pF) {
-       return {
-         manifest: FF.manifest,
-         files: (0, HF.u)(FF.files),
-         validation: jF,
-         ...pF && {
-           listing: pF
-         }
-       }
-     }
- 
-     function lF(FF) {
-       return Object.keys(FF.files).map((jF => ({
-         path: jF,
-         source: FF.files[jF]
-       })))
- ... (35 more removed lines; see GitHub link above)
+     function IV() {
+       fV && window.gtag("config", pV)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L91-L93` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/163.js#L18-L20) · [Before (L91-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/163.js#L91-L93)

```diff
-       return ZF((async () => {
-         await vF.f.removeItem(qF)
-       }))
+       fV && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${pV}/ipUBCJKWoJUZEJvcqa09`
+       }) : console.error("window.gtag not defined"))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L95-L145` → after: `L22-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L22-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/163.js#L22-L51) · [Before (L95-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/163.js#L95-L145)

```diff
- 
-     function bF(FF, jF) {
-       return ZF((async () => null === await (0, tF.f)(!0) && YF(FF, jF)))
-     }
- 
-     function OF(FF, jF, pF) {
-       return ZF((async () => JSON.stringify(await (0, tF.f)()) === JSON.stringify(FF) && (null === jF ? (await XF(), !0) : YF(jF, pF))))
-     }
-     async function YF(FF, jF) {
-       const pF = await vF.f.setItem(tF.c, FF);
-       return pF && EF(FF, jF), pF
-     }
-     async function XF() {
-       await vF.f.removeItem(tF.c), vF.j.removeItem(WF.d)
-     }
- 
- ... (35 more removed lines; see GitHub link above)
+   },
+   8166: (VV, XV, PV) => {
+     PV.r(XV), PV.d(XV, {
+       BloxdFirebaseSdk: () => kV
+     });
+     var tV = PV(1326),
+       pV = PV(4548),
+       fV = PV(8171),
+       IV = PV(121),
+       SV = PV(112),
+       gV = PV(1999),
+       jV = PV(2469);
+     const ZV = {
+       apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+       authDomain: "bloxd-ee1aa.firebaseapp.com",
+       projectId: "bloxd-ee1aa",
+ ... (14 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L147-L183` → after: `L53-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L53-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/163.js#L53-L181) · [Before (L147-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/163.js#L147-L183)

```diff
-     }
- 
-     function MF() {
-       vF.l.setItem(CF, performance.timeOrigin)
-     }
- 
-     function TF() {
-       return vF.l.getItem(CF) === performance.timeOrigin
-     }
- 
-     function LF(FF) {
-       return !(0, oF.g)(FF.manifest.apiVersion)
-     }
- 
-     function xF(FF) {
-       return gF ??= FF.XV((0, KF.shaderPackTextures)()), gF
- ... (21 more removed lines; see GitHub link above)
+       static async setupInternal() {
+         const VV = await Promise.all([PV.e(319), PV.e(318)]).then((() => PV(43815))),
+           XV = await Promise.all([PV.e(319), PV.e(320)]).then((() => PV(43844))),
+           LV = await Promise.all([PV.e(319), PV.e(321)]).then((() => PV(43846))),
+           TV = VV.initializeApp({
+             ...ZV,
+             measurementId: pV.bloxdGa4MeasurementId
+           });
+         (0, pV.setUpGtag)(), window.gtag("config", pV.bloxdGa4MeasurementId), (0, pV.markBloxdGa4Configured)(), (0, fV.e)();
+         const wV = XV.getAnalytics(TV),
+           nV = {
+             portal: IV.currentUrl.getSearchParam("portal") || "root",
+             loggedIn: !1
+           };
+         XV.setUserProperties(wV, nV);
+         const eV = LV.initializeAuth(TV, {
+ ... (113 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/164.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/164.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/164.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/164.js#L4-L6)

```diff
-   8010: (FF, jF, pF) => {
-     pF.d(jF, {
-       encodeBinaryMessageWithMetricsCookies: () => oF
+   8178: (VV, XV, PV) => {
+     PV.r(XV), PV.d(XV, {
+       BloxdDiscordActivitySdk: () => sV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L8-L11` → after: `L8-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L8-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/164.js#L8-L272) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/164.js#L8-L11)

```diff
-     var HF = pF(2614);
- 
-     function oF(FF) {
-       return HF.m.toBuffer(FF)
+     var tV = PV(8186),
+       pV = PV(1382),
+       fV = PV(1338),
+       IV = PV(674),
+       SV = PV(1406),
+       gV = PV(2068),
+       jV = PV(1559),
+       ZV = PV(961),
+       cV = PV(24),
+       bV = PV(1353),
+       kV = PV(3631),
+       LV = function(VV) {
+         return VV.APPLICATION_COMMANDS = "applications.commands", VV.IDENTIFY = "identify", VV.EMAIL = "email", VV.GUILDS = "guilds", VV.READ_DM_CHANNELS = "dm_channels.read", VV.WRITE_ACTIVITIES = "rpc.activities.write", VV
+       }(LV || {}),
+       TV = function(VV) {
+         return VV[VV.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", VV[VV.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", VV[VV.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", VV[VV.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", VV[VV.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", VV[VV.RATELIMITE … [truncated]
+ ... (249 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/165.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/165.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/165.js#L4-L9) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/165.js#L4)

```diff
-   8030: (FF, jF, pF) => {
+   8186: (VV, XV, PV) => {
+     PV.d(XV, {
+       b: () => If,
+       e: () => uP
+     });
+     var tV = {};
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L6-L21` → after: `L11-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L11-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/165.js#L11-L198) · [Before (L6-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/165.js#L6-L21)

```diff
-       BloxdDiscordSDK: () => ZF,
-       DiscordLoginCancelledError: () => sF,
-       discordPopupTimeoutMs: () => lF
-     });
-     var HF = pF(147),
-       oF = pF(1354),
-       vF = pF(1252),
-       WF = pF(1267),
-       tF = pF.n(WF),
-       KF = pF(1324),
-       zF = pF(29),
-       CF = pF(654),
-       qF = pF(2113),
-       gF = pF(1571),
-       iF = pF(1329);
-     const lF = 6e5;
+       d: () => tt,
+       i: () => It,
+       g: () => ft,
+       j: () => AP,
+       l: () => MP,
+       n: () => rt,
+       q: () => HP,
+       u: () => it,
+       v: () => Ct,
+       z: () => dt,
+       A: () => yP,
+       C: () => Et,
+       F: () => Kt,
+       J: () => Wt,
+       R: () => xP,
+       N: () => Xt,
+ ... (172 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L23-L24` → after: `L200-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L200-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/165.js#L200-L318) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/165.js#L23-L24)

```diff
-       constructor() {
-         super(...arguments), this.name = vF.discordLoginCancelledErrorName
+       constructor(VV) {
+         var XV;
+         super(), XV = this, this.issues = [], this.addIssue = VV => {
+           this.issues = [...this.issues, VV]
+         }, this.addIssues = function() {
+           let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
+           XV.issues = [...XV.issues, ...VV]
+         };
+         const PV = new.target.prototype;
+         Object.setPrototypeOf ? Object.setPrototypeOf(this, PV) : this.__proto__ = PV, this.name = "ZodError", this.issues = VV
+       }
+       get errors() {
+         return this.issues
+       }
+       format(VV) {
+         const XV = VV || function(VV) {
+ ... (103 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L29-L37` → after: `L363-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L363-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/165.js#L363-L478) · [Before (L29-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/165.js#L29-L37)

```diff
-         this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirect … [truncated]
-         const FF = new URL(this.discordRedirectUrl).origin;
-         window.addEventListener("message", (jF => {
-           var pF;
-           if (jF.origin !== FF || "oauth_authentication_discord" !== (null === (pF = jF.data) || void 0 === pF ? void 0 : pF.type)) return;
-           if ("string" !== typeof jF.data.code || !jF.data.code) return void this.failPopup(new sF("Discord authentication was cancelled on Discord"));
-           const HF = this.popupWindowPromiseResolve;
-           this.resetPopupState(), null === HF || void 0 === HF || HF(jF.data.code)
-         }))
+         this.value = "valid"
+       }
+       ML() {
+         "valid" === this.value && (this.value = "ML")
+       }
+       abort() {
+         "aborted" !== this.value && (this.value = "aborted")
+       }
+       static mergeArray(VV, XV) {
+         const PV = [];
+         for (const tV of XV) {
+           if ("aborted" === tV.status) return YV;
+           "ML" === tV.status && VV.ML(), PV.push(tV.value)
+         }
+         return {
+           status: VV.value,
+ ... (100 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L39-L40` → after: `L480-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L480-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/165.js#L480-L481) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/165.js#L39-L40)

```diff
-       resetPopupState() {
-         null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseRe … [truncated]
+       get description() {
+         return this._def.description
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L42` → after: `L483-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L483-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/165.js#L483-L523) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/165.js#L42)

```diff
-       failPopup(FF) {
+       _getType(VV) {
+         return cV(VV.data)
+       }
+       _getOrReturnCtx(VV, XV) {
+         return XV || {
+           common: VV.parent.common,
+           data: VV.data,
+           parsedType: cV(VV.data),
+           schemaErrorMap: this._def.errorMap,
+           path: VV.path,
+           parent: VV.parent
+         }
+       }
+       _processInputParams(VV) {
+         return {
+           status: new sV,
+ ... (25 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L44-L61` → after: `L525-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L525-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/165.js#L525-L580) · [Before (L44-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/165.js#L44-L61)

```diff
-         const pF = this.popupWindowPromiseReject;
-         null === (jF = this.popupWindow) || void 0 === jF || jF.close(), this.resetPopupState(), null === pF || void 0 === pF || pF(FF)
-       }
-       openDiscordOAuthWindow() {
-         const FF = iF.b.discordClientID;
-         return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${FF}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${wi … [truncated]
-       }
-       async showDiscordAuthPrompt() {
-         return new Promise(((FF, jF) => {
-           gF.NotificationProvider.showPromptPopup({
-             title: "Discord Login Required",
-             confirmText: "Continue",
-             confirmTooltip: "Open Discord login window",
-             cancelText: "Cancel",
-             cancelTooltip: "Cancel Discord login"
-           }).getResult().then((pF => {
- ... (2 more removed lines; see GitHub link above)
+         const tV = {
+             common: {
+               issues: [],
+               async: null !== (PV = null === XV || void 0 === XV ? void 0 : XV.async) && void 0 !== PV && PV,
+               contextualErrorMap: null === XV || void 0 === XV ? void 0 : XV.errorMap
+             },
+             path: (null === XV || void 0 === XV ? void 0 : XV.path) || [],
+             schemaErrorMap: this._def.errorMap,
+             parent: null,
+             data: VV,
+             parsedType: cV(VV)
+           },
+           pV = this._parseSync({
+             data: VV,
+             path: tV.path,
+             parent: tV
+ ... (40 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L64-L73` → after: `L583-L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L583-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/165.js#L583-L584) · [Before (L64-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/165.js#L64-L73)

```diff
-       signInWithPopup() {
-         if (null !== this.popupWindowPromise) return this.popupWindowPromise;
-         const FF = new Promise(((FF, jF) => {
-           this.popupWindowPromiseResolve = FF, this.popupWindowPromiseReject = jF
-         }));
-         return this.popupWindowPromise = FF, zF.b.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
-           this.failPopup(new Error("Discord authentication timed out"))
-         }), lF), this.openPopup(FF).catch((jF => {
-           this.popupWindowPromise === FF && this.failPopup(jF instanceof Error ? jF : new Error(String(jF)))
-         })), FF
+       refinement(VV, XV) {
+         return this._refinement(((PV, tV) => !!VV(PV) || (tV.addIssue("function" === typeof XV ? XV(PV, tV) : XV), !1)))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L75-L103` → after: `L586-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L586-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/165.js#L586-L594) · [Before (L75-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/165.js#L75-L103)

```diff
-       async openPopup(FF) {
-         let jF = this.openDiscordOAuthWindow();
-         if (!jF) {
-           if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== FF) return;
-           jF = this.openDiscordOAuthWindow()
-         }
-         if (console.log("Discord OAuth window opened:", jF), !jF) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
-         this.popupWindow = jF;
-         const pF = window.setInterval((() => {
-           jF.closed && this.popupWindowPromise === FF && (window.clearInterval(pF), this.popupWindowCheckInterval = null, window.setTimeout((() => {
-             this.popupWindowPromise === FF && this.failPopup(new sF("Discord authentication was cancelled - popup window was closed"))
-           }), 1e3))
-         }), 200);
-         this.popupWindowCheckInterval = pF
-       }
-       async exchangeAuthorizationCodeForAccessToken(FF, jF) {
- ... (13 more removed lines; see GitHub link above)
+       _refinement(VV) {
+         return new YX({
+           schema: this,
+           typeName: iX.ZodEffects,
+           effect: {
+             type: "refinement",
+             refinement: VV
+           }
+         })
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L105-L107` → after: `L596-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L596-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/165.js#L596-L597) · [Before (L105-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/165.js#L105-L107)

```diff
-       hasCurrentUser() {
-         const FF = zF.b.getItem(this.bloxdDiscordRefreshTokenKey);
-         return !(0, CF.P)(FF)
+       superRefine(VV) {
+         return this._refinement(VV)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L109-L111` → after: `L599-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L599-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/165.js#L599-L693) · [Before (L109-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/165.js#L109-L111)

```diff
-       async getCurrentUser(FF) {
-         const jF = zF.b.getItem(this.bloxdDiscordRefreshTokenKey);
-         if (!jF) return null;
+       optional() {
+         return UX.create(this, this._def)
+       }
+       nullable() {
+         return CX.create(this, this._def)
+       }
+       nullish() {
+         return this.nullable().optional()
+       }
+       array() {
+         return XX.create(this, this._def)
+       }
+       promise() {
+         return sX.create(this, this._def)
+       }
+       or(VV) {
+ ... (79 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L113-L128` → after: `L695-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L695-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/165.js#L695-L761) · [Before (L113-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/165.js#L113-L128)

```diff
-         try {
-           const HF = await tF()((async () => {
-             try {
-               return await (0, vF.postJsonWithMetricsCookiesAndJsonResponse)(`${KF.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
-                 refreshToken: jF
-               }, {
-                 retries: 0
-               }, FF.getMetricsCookies())
-             } catch (pF) {
-               if (yF(pF)) throw new(tF().AbortError)(pF);
-               (0, qF.j)(pF)
-             }
-           }), {
-             retries: 3
-           });
-           pF = HF.accessToken, zF.b.setItem(this.bloxdDiscordRefreshTokenKey, HF.refreshToken)
+         for (const gV of this._def.checks)
+           if ("min" === gV.kind) VV.data.length < gV.value && (PV = this._getOrReturnCtx(VV, PV), eV(PV, {
+             code: bV.too_small,
+             minimum: gV.value,
+             type: "string",
+             inclusive: !0,
+             exact: !1,
+             message: gV.message
+           }), XV.ML());
+           else if ("max" === gV.kind) VV.data.length > gV.value && (PV = this._getOrReturnCtx(VV, PV), eV(PV, {
+           code: bV.too_big,
+           maximum: gV.value,
+           type: "string",
+           inclusive: !0,
+           exact: !1,
+           message: gV.message
+ ... (51 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L130-L132` → after: `L763-L1358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L763-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/165.js#L763-L1358) · [Before (L130-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/165.js#L130-L132)

```diff
-           if (yF(HF)) return zF.b.removeItem(this.bloxdDiscordRefreshTokenKey), null;
-           if ((0, qF.g)(HF)) throw HF;
-           return console.error("Failed to refresh Discord access token:", HF), null
+           PV = this._getOrReturnCtx(VV, PV), eV(PV, {
+             validation: "url",
+             code: bV.invalid_string,
+             message: gV.message
+           }), XV.ML()
+         } else if ("regex" === gV.kind) {
+           gV.regex.lastIndex = 0;
+           gV.regex.test(VV.data) || (PV = this._getOrReturnCtx(VV, PV), eV(PV, {
+             validation: "regex",
+             code: bV.invalid_string,
+             message: gV.message
+           }), XV.ML())
+         } else if ("trim" === gV.kind) VV.data = VV.data.trim();
+         else if ("includes" === gV.kind) VV.data.includes(gV.value, gV.position) || (PV = this._getOrReturnCtx(VV, PV), eV(PV, {
+           code: bV.invalid_string,
+           validation: {
+ ... (580 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L135` → after: `L1383-L1552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR1383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L1383-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/165.js#L1383-L1552) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/165.js#L135)

```diff
-           accessToken: pF
+           status: XV.value,
+           value: new Date(VV.data.getTime())
+         }
+       }
+       _addCheck(VV) {
+         return new RV({
+           ...this._def,
+           checks: [...this._def.checks, VV]
+         })
+       }
+       min(VV, XV) {
+         return this._addCheck({
+           kind: "min",
+           value: VV.getTime(),
+           message: KV.toString(XV)
+         })
+ ... (154 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L138-L139` → after: `L1593-L1603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR1593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L1593-L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/165.js#L1593-L1603) · [Before (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/165.js#L138-L139)

```diff
-       signOut() {
-         this.failPopup(new sF("Signed out of Discord during login")), zF.b.removeItem(this.bloxdDiscordRefreshTokenKey)
+       length(VV, XV) {
+         return new XX({
+           ...this._def,
+           exactLength: {
+             value: VV,
+             message: KV.toString(XV)
+           }
+         })
+       }
+       nonempty(VV) {
+         return this.min(1, VV)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L144` → after: `L1608-L1622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR1608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L1608-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/165.js#L1608-L1622) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/165.js#L144)

```diff
-       return FF instanceof HF.e && 435 === FF.httpCode
+       if (VV instanceof tX) {
+         const XV = {};
+         for (const PV in VV.shape) {
+           const tV = VV.shape[PV];
+           XV[PV] = UX.create(PX(tV))
+         }
+         return new tX({
+           ...VV._def,
+           shape: () => XV
+         })
+       }
+       return VV instanceof XX ? new XX({
+         ...VV._def,
+         type: PX(VV.element)
+       }) : VV instanceof UX ? UX.create(PX(VV.unwrap())) : VV instanceof CX ? CX.create(PX(VV.unwrap())) : VV instanceof jX ? jX.create(VV.items.map((VV => PX(VV)))) : VV
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/166.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/166.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172)

#### 1. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/166.js#L4-L7) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/166.js#L4-L7)

```diff
-   8041: (FF, jF, pF) => {
-     pF.d(jF, {
-       e: () => WF,
-       i: () => tF
+   8194: (VV, XV, PV) => {
+     PV.r(XV), PV.d(XV, {
+       BloxdMsnAccountSdk: () => cV,
+       MsnSdkAdaptor: () => TV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L9-L11` → after: `L9-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/166.js#L9-L15) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/166.js#L9-L11)

```diff
-     var HF = pF(84);
-     const oF = "AW-16469618203",
-       vF = !(0, HF.isMobileApp)();
+     var tV = PV(1553),
+       pV = PV(1319),
+       fV = PV(5314),
+       IV = PV(674),
+       SV = PV(2045);
+     const gV = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
+     let jV = null;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L14-L43` → after: `L18-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L18-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/166.js#L18-L22) · [Before (L14-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/166.js#L14-L43)

```diff
-       vF && window.gtag("config", oF)
-     }
- 
-     function tF() {
-       vF && (window.gtag ? window.gtag("event", "conversion", {
-         send_to: `${oF}/ipUBCJKWoJUZEJvcqa09`
-       }) : console.error("window.gtag not defined"))
-     }
-   },
-   8035: (FF, jF, pF) => {
-     pF.r(jF), pF.d(jF, {
-       BloxdFirebaseSdk: () => iF
-     });
-     var HF = pF(1307),
-       oF = pF(4240),
-       vF = pF(8041),
- ... (14 more removed lines; see GitHub link above)
+       return jV ??= async function() {
+         await (0, pV.e)(gV, {}, !1);
+         for (let VV = 0; VV < 50 && !window.$msstart; VV++) await (0, IV.U)(100)
+       }(), jV
+     }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L48` → after: `L28-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L28-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/166.js#L28-L30) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/166.js#L48)

```diff
-           return await iF.setupInternal()
+           await Promise.race([ZV(), (0, IV.U)(1e4).then((() => {
+             throw new Error("Not loaded after 10000ms")
+           }))])
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L50-L65` → after: `L32-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L32-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/166.js#L32-L177) · [Before (L50-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/166.js#L50-L65)

```diff
-           return console.error("Failed to setup Firebase SDK:", FF), null
-         }
-       }
-       static async setupInternal() {
-         const FF = await Promise.all([pF.e(316), pF.e(315)]).then((() => pF(43279))),
-           jF = await Promise.all([pF.e(316), pF.e(317)]).then((() => pF(43308))),
-           lF = await Promise.all([pF.e(316), pF.e(318)]).then((() => pF(43310))),
-           sF = FF.initializeApp({
-             ...CF,
-             measurementId: oF.bloxdGa4MeasurementId
-           });
-         (0, oF.setUpGtag)(), window.gtag("config", oF.bloxdGa4MeasurementId), (0, oF.markBloxdGa4Configured)(), (0, vF.e)();
-         const ZF = jF.getAnalytics(sF),
-           yF = {
-             portal: WF.currentUrl.getSearchParam("portal") || "root",
-             loggedIn: !1
+           return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", VV), null
+         }
+         return window.$msstart ? new cV : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
+       }
+       async getSignedInUser() {
+         const VV = (0, SV.e)();
+         if (null !== VV) return VV;
+         try {
+           return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, IV.U)(1e4).then((() => {
+             throw new Error("No answer after 10000ms")
+           }))])
+         } catch (XV) {
+           return "USER_NOT_CONSENTED" !== (null === XV || void 0 === XV ? void 0 : XV.code) && console.error("Failed to get the signed-in MSN Play player:", XV), null
+         }
+       }
+       async signIn() {
+ ... (130 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L67-L181` → after: `L179-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L179-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/166.js#L179-L209) · [Before (L67-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/166.js#L67-L181)

```diff
-         jF.setUserProperties(ZF, yF);
-         const JF = lF.initializeAuth(sF, {
-           persistence: [lF.indexedDBLocalPersistence, lF.browserLocalPersistence, lF.browserSessionPersistence],
-           popupRedirectResolver: (0, tF.isMobileApp)() ? void 0 : lF.browserPopupRedirectResolver
-         });
-         lF.useDeviceLanguage(JF);
-         const RF = new lF.GoogleAuthProvider;
-         RF.setCustomParameters({
-           prompt: "select_account"
-         });
-         const DF = new lF.OAuthProvider(HF.h[HF.c.APPLE]),
-           hF = new lF.OAuthProvider(HF.h[HF.c.MICROSOFT]);
-         hF.setCustomParameters({
-           prompt: "select_account",
-           tenant: "consumers"
-         });
- ... (99 more removed lines; see GitHub link above)
+           window.adStartSoPause(null, {
+             preventMovement: !0
+           }), PV()
+         } else tV(`AD: Can't play MSN ${VV} ad because sdk is not loaded`)
+       }
+     }
+ 
+     function wV(VV) {
+       let XV, PV;
+       switch (VV.placement) {
+         case "top":
+           XV = (window.innerWidth - VV.width) / 2, PV = bV;
+           break;
+         case "right":
+           XV = window.innerWidth - VV.width - bV, PV = window.innerHeight / 2 - VV.height / 2 - 10;
+           break;
+ ... (15 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/167.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/167.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73)

#### 1. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/167.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/167.js#L4)

```diff
-   8044: (FF, jF, pF) => {
+   8202: (VV, XV, PV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/167.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/167.js#L6)

```diff
-       BloxdDiscordActivitySdk: () => RF
+       GameDistributionSdkAdaptor: () => fV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L8-L66` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/167.js#L8-L10) · [Before (L8-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/167.js#L8-L66)

```diff
-     var HF = pF(8049),
-       oF = pF(1354),
-       vF = pF(1314),
-       WF = pF(654),
-       tF = pF(1389),
-       KF = pF(2007),
-       zF = pF(1518),
-       CF = pF(930),
-       qF = pF(20),
-       gF = pF(1329),
-       iF = pF(3442),
-       lF = function(FF) {
-         return FF.APPLICATION_COMMANDS = "applications.commands", FF.IDENTIFY = "identify", FF.EMAIL = "email", FF.GUILDS = "guilds", FF.READ_DM_CHANNELS = "dm_channels.read", FF.WRITE_ACTIVITIES = "rpc.activities.write", FF
-       }(lF || {}),
-       sF = function(FF) {
-         return FF[FF.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", FF[FF.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", FF[FF.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", FF[FF.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", FF[FF.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", FF[FF.RATELIMITE … [truncated]
- ... (43 more removed lines; see GitHub link above)
+     var tV = PV(1553),
+       pV = PV(1319);
+     class fV extends tV.e {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L68` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/167.js#L12) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/167.js#L68)

```diff
-         this.discordSdk = FF, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0
+         super(), this.setOnEndCb = VV, this.name = "gamedistribution"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L71-L113` → after: `L15-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L15-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/167.js#L15-L46) · [Before (L71-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/167.js#L71-L113)

```diff
-         console.log("Setting up Discord SDK with client id", gF.b.discordClientID);
-         const FF = new HF.d(gF.b.discordClientID);
-         let jF = !1;
-         setTimeout((() => {
-           jF || (console.warn("Discord SDK took too long to initialize"), (0, KF.reloadBloxd)())
-         }), 15e3), await FF.ready(), jF = !0;
-         try {
-           const {
-             enabled: jF
-           } = await FF.commands.encourageHardwareAcceleration();
-           jF || console.warn("Hardware acceleration not enabled in the Discord client")
-         } catch (oF) {
-           console.error("Failed to encourage hardware acceleration in the Discord client", oF)
-         }
-         const pF = new RF(FF);
-         return pF.isMobilePlatform() && (pF.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
- ... (27 more removed lines; see GitHub link above)
+         let VV;
+         let XV;
+         return window.GD_OPTIONS = {
+           gameId: "b35b336d21654aa5a378480d13ed7225",
+           onEvent: PV => {
+             const tV = () => {
+               XV && (window.adCompleteSoResume(), XV = !1), VV && (VV(), VV = null)
+             };
+             switch (PV.name) {
+               case "SDK_GAME_START":
+                 console.log("Gamedis SDK_GAME_START"), XV = !1, VV ? (VV(), VV = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
+                 break;
+               case "SDK_GAME_PAUSE":
+                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
+                   preventMovement: !0
+                 }), XV = !0;
+ ... (16 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L116-L117` → after: `L49-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L49-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/167.js#L49-L52) · [Before (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/167.js#L116-L117)

```diff
-         }).catch((FF => {
-           console.error(`Failed to update Discord activity rich presence with description="${pF}":`, FF)
+         }, await (0, pV.e)("https://html5.api.gamedistribution.com/main.min.js", {
+           id: "gamedistribution-jssdk"
+         }), new fV((XV => {
+           VV = XV
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L120-L135` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/167.js#L55-L56) · [Before (L120-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/167.js#L120-L135)

```diff
-       async getInGameDescriptions() {
-         const FF = (0, zF.b)(),
-           {
-             verb: jF,
-             title: pF
-           } = await this.getGameVerbAndTitle(FF.requestedGameNameWithVariation);
-         if ((0, zF.e)(FF)) return {
-           primary: `${jF} in a Discord World`
-         };
-         const HF = `${jF} in ${pF}`;
-         return (0, WF.P)(FF.lobbyName) ? {
-           primary: HF
-         } : {
-           primary: HF,
-           secondary: `Lobby ${FF.lobbyName}`
-         }
+       playVideoAd(VV, XV) {
+         this.setOnEndCb(VV), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L137-L154` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/167.js#L58-L59) · [Before (L137-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/167.js#L137-L154)

```diff
-       async getGameVerbAndTitle(FF) {
-         var jF;
-         const pF = "Playing";
-         if ((0, WF.P)(FF)) return {
-           verb: pF,
-           title: "Bloxd"
-         };
-         const HF = (0, CF.j)(FF);
-         var oF;
-         if (null !== HF) return {
-           verb: null !== (oF = JF[FF]) && void 0 !== oF ? oF : yF[HF.type],
-           title: await (0, vF.y)(tF.e.ENGLISH, HF.title)
-         };
-         const KF = await (0, iF.e)(FF);
-         return {
-           verb: null !== (jF = KF && yF[KF.gameCategory]) && void 0 !== jF ? jF : pF,
- ... (2 more removed lines; see GitHub link above)
+       willRequestBanner() {
+         return void 0 !== window.gdsdk.AdType.Display
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L156-L271` → after: `L61-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/167.js#L61-L64) · [Before (L156-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/167.js#L156-L271)

```diff
-       getCurrentChannelType() {
-         const {
-           channelId: FF,
-           guildId: jF
-         } = this.getCurrentChannelAndGuild();
-         return null !== jF ? oF.e.GUILD : null !== FF ? oF.e.DM : null
-       }
-       getRequiredScopeForCurrentChannel() {
-         const FF = this.getCurrentChannelType(),
-           jF = [lF.APPLICATION_COMMANDS, lF.IDENTIFY, lF.EMAIL, lF.GUILDS, lF.WRITE_ACTIVITIES];
-         switch (FF) {
-           case oF.e.DM:
-           case oF.e.GUILD:
-             return [...jF];
-           default:
-             throw new Error(`Unknown Discord channel type: ${FF}`)
- ... (100 more removed lines; see GitHub link above)
+       renderBanner(VV) {
+         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(VV.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, VV.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
+           containerId: VV.divId
+         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((VV => console.info(VV)))) : console.error("window.gdsdk.AdType.Display is undefined")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/168.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/168.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L4-L9` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/168.js#L4) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/168.js#L4-L9)

```diff
-   8049: (FF, jF, pF) => {
-     pF.d(jF, {
-       d: () => tv,
-       g: () => ap
-     });
-     var HF = {};
+   8210: (VV, XV, PV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L11-L1630` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/168.js#L6) · [Before (L11-L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/168.js#L11-L1630)

```diff
-       d: () => oH,
-       j: () => tH,
-       g: () => WH,
-       l: () => rp,
-       p: () => cp,
-       t: () => MH,
-       u: () => Np,
-       x: () => xH,
-       y: () => OH,
-       A: () => LH,
-       B: () => kp,
-       D: () => XH,
-       F: () => IH,
-       H: () => TH,
-       K: () => Pp,
-       I: () => pH,
- ... (1604 more removed lines; see GitHub link above)
+       CoolMathGamesSdkAdaptor: () => fV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L1632` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/168.js#L8-L10) · [Before (L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/168.js#L1632)

```diff
-     class Hj extends LF {
+     var tV = PV(1553),
+       pV = PV(1319);
+     class fV extends tV.e {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L1634-L1719` → after: `L12-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/168.js#L12-L16) · [Before (L1634-L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/168.js#L1634-L1719)

```diff
-         super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
-       }
-       _getCached() {
-         if (null !== this._cached) return this._cached;
-         const FF = this._def.shape(),
-           jF = tF.objectKeys(FF);
-         return this._cached = {
-           shape: FF,
-           keys: jF
-         }
-       }
-       _parse(FF) {
-         if (this._getType(FF) !== CF.object) {
-           const jF = this._getOrReturnCtx(FF);
-           return JF(jF, {
-             code: gF.invalid_type,
- ... (70 more removed lines; see GitHub link above)
+         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
+           console.error("adBreakStartCallback not set")
+         }, this.adBreakCompleteCallback = () => {
+           console.error("adBreakCompleteCallback not set")
+         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L1721-L1722` → after: `L18-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L18-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/168.js#L18-L21) · [Before (L1721-L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/168.js#L1721-L1722)

```diff
-       get shape() {
-         return this._def.shape()
+       doAdBreakStart() {
+         this.adBreakStartCallback();
+         const VV = document.getElementsByClassName("ads-popup");
+         for (const XV of VV) XV instanceof HTMLElement && (XV.style.position = "fixed")
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L1724-L1739` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/168.js#L23-L24) · [Before (L1724-L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/168.js#L1724-L1739)

```diff
-       strict(FF) {
-         return mF.errToObj, new Hj({
-           ...this._def,
-           unknownKeys: "strict",
-           ...void 0 !== FF ? {
-             errorMap: (jF, pF) => {
-               var HF, oF, vF, WF;
-               const tF = null !== (vF = null === (oF = (HF = this._def).errorMap) || void 0 === oF ? void 0 : oF.call(HF, jF, pF).message) && void 0 !== vF ? vF : pF.defaultError;
-               return "unrecognized_keys" === jF.code ? {
-                 message: null !== (WF = mF.errToObj(FF).message) && void 0 !== WF ? WF : tF
-               } : {
-                 message: tF
-               }
-             }
-           } : {}
-         })
+       doAdBreakComplete() {
+         this.adBreakCompleteCallback()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L1741-L1745` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/168.js#L26-L27) · [Before (L1741-L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/168.js#L1741-L1745)

```diff
-       strip() {
-         return new Hj({
-           ...this._def,
-           unknownKeys: "strip"
-         })
+       static async setup() {
+         return await (0, pV.e)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, pV.e)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new fV
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L1747-L1758` → after: `L29-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L29-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/168.js#L29-L32) · [Before (L1747-L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/168.js#L1747-L1758)

```diff
-       passthrough() {
-         return new Hj({
-           ...this._def,
-           unknownKeys: "passthrough"
-         })
-       }
-       extend(FF) {
-         return new Hj({
-           ...this._def,
-           shape: () => ({
-             ...this._def.shape(),
-             ...FF
+       playVideoAd(VV, XV) {
+         this.adBreakStartCallback = () => {
+           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
+             preventMovement: !0
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L1760-L1771` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/168.js#L34-L36) · [Before (L1760-L1771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/168.js#L1760-L1771)

```diff
-         })
-       }
-       merge(FF) {
-         return new Hj({
-           unknownKeys: FF._def.unknownKeys,
-           catchall: FF._def.catchall,
-           shape: () => ({
-             ...this._def.shape(),
-             ...FF._def.shape()
-           }),
-           typeName: xj.ZodObject
-         })
+         }, this.adBreakCompleteCallback = () => {
+           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), VV()
+         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L1773-L2005` → after: `L38-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L38-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/168.js#L38-L42) · [Before (L1773-L2005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/168.js#L1773-L2005)

```diff
-       setKey(FF, jF) {
-         return this.augment({
-           [FF]: jF
-         })
-       }
-       catchall(FF) {
-         return new Hj({
-           ...this._def,
-           catchall: FF
-         })
-       }
-       Di(FF) {
-         const jF = {};
-         return tF.objectKeys(FF).forEach((pF => {
-           FF[pF] && this.shape[pF] && (jF[pF] = this.shape[pF])
-         })), new Hj({
- ... (217 more removed lines; see GitHub link above)
+       onGameplayStart() {
+         try {
+           window.parent.cmgGameEvent("start")
+         } catch {
+           console.log("Couldn't access cmgGameEvent on parent")
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L2008-L2022` → after: `L45-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L45-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/168.js#L45-L50) · [Before (L2008-L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/168.js#L2008-L2022)

```diff
-       if (pF === CF.array && HF === CF.array) {
-         if (FF.length !== jF.length) return {
-           valid: !1
-         };
-         const pF = [];
-         for (let HF = 0; HF < FF.length; HF++) {
-           const oF = tj(FF[HF], jF[HF]);
-           if (!oF.valid) return {
-             valid: !1
-           };
-           pF.push(oF.data)
-         }
-         return {
-           valid: !0,
-           data: pF
+       onGameplayStop() {}
+       onGameEntered() {
+         try {
+           window.parent.cmgGameEvent("start")
+         } catch {
+           console.log("Couldn't access cmgGameEvent on parent")
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L2025-L2067` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/168.js#L53) · [Before (L2025-L2067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/168.js#L2025-L2067)

```diff
-       return pF === CF.date && HF === CF.date && +FF === +jF ? {
-         valid: !0,
-         data: FF
-       } : {
-         valid: !1
-       }
-     }
-     class Kj extends LF {
-       _parse(FF) {
-         const {
-           status: jF,
-           ctx: pF
-         } = this._processInputParams(FF), HF = (FF, HF) => {
-           if (OF(FF) || OF(HF)) return DF;
-           const oF = tj(FF.value, HF.value);
-           return oF.valid ? ((YF(FF) || YF(HF)) && jF.Pl(), {
- ... (27 more removed lines; see GitHub link above)
+       onGameExited() {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/169.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/169.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/169.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/169.js#L4)

```diff
-   8057: (FF, jF, pF) => {
+   8218: (VV, XV, PV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/169.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/169.js#L6-L7)

```diff
-       BloxdMsnAccountSdk: () => qF,
-       MsnSdkAdaptor: () => sF
+       AdMobSdkAdaptor: () => lV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L9-L15` → after: `L8-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/169.js#L8-L15) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/169.js#L9-L15)

```diff
-     var HF = pF(1516),
-       oF = pF(1291),
-       vF = pF(5106),
-       WF = pF(654),
-       tF = pF(1996);
-     const KF = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
-     let zF = null;
+     var tV = PV(1553),
+       pV = PV(24),
+       fV = PV(1999),
+       IV = PV(2036),
+       SV = PV(207),
+       gV = PV(1768),
+       jV = PV(1780),
+       ZV = PV(1772);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L17-L49` → after: `L17-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L17-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/169.js#L17-L29) · [Before (L17-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/169.js#L17-L49)

```diff
-     function CF() {
-       return zF ??= async function() {
-         await (0, oF.e)(KF, {}, !1);
-         for (let FF = 0; FF < 50 && !window.$msstart; FF++) await (0, WF.Z)(100)
-       }(), zF
-     }
-     class qF {
-       constructor() {}
-       static async setup() {
-         if (null !== (0, tF.d)()) return new qF;
-         try {
-           await Promise.race([CF(), (0, WF.Z)(1e4).then((() => {
-             throw new Error("Not loaded after 10000ms")
-           }))])
-         } catch (FF) {
-           return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", FF), null
- ... (17 more removed lines; see GitHub link above)
+     function cV(VV, XV, PV) {
+       try {
+         (0, jV.reportClientAnalyticsEvent)({
+           type: "milestone",
+           milestone: VV,
+           durationMs: (0, ZV.b)(XV, SV.W),
+           ...void 0 !== PV && {
+             elementValue: PV
+           },
+           ...(0, gV.d)()
+         })
+       } catch (tV) {
+         console.error("App ad milestones failed:", tV)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L52-L183` → after: `L32-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L32-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/169.js#L32-L38) · [Before (L52-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/169.js#L52-L183)

```diff
-     const gF = 20,
-       iF = {
-         top: [{
-           width: 970,
-           height: 250
-         }, {
-           width: 728,
-           height: 90
-         }, {
-           width: 320,
-           height: 50
-         }],
-         right: [{
-           width: 300,
-           height: 600
-         }, {
- ... (116 more removed lines; see GitHub link above)
+     const bV = new Set(["busy", "unsupported", "notInApp"]);
+     const kV = [];
+     let LV = !1;
+ 
+     function TV(VV) {
+       const XV = kV.find((XV => XV.requestName === VV));
+       void 0 === XV || XV.opened || (XV.opened = !0, cV("app_ad_opened", performance.now() - XV.requestedAtMs))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L186-L203` → after: `L41-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L41-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/169.js#L41-L68) · [Before (L186-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/169.js#L186-L203)

```diff
-     function ZF(FF) {
-       let jF, pF;
-       switch (FF.placement) {
-         case "top":
-           jF = (window.innerWidth - FF.width) / 2, pF = gF;
-           break;
-         case "right":
-           jF = window.innerWidth - FF.width - gF, pF = window.innerHeight / 2 - FF.height / 2 - 10;
-           break;
-         case "left":
-           jF = gF, pF = window.innerHeight / 2 - FF.height / 2 - 10
-       }
-       return {
-         x1: jF,
-         y1: pF,
-         x2: jF + FF.width,
- ... (2 more removed lines; see GitHub link above)
+     function wV(VV, XV, PV, tV, pV) {
+       const SV = performance.now();
+       queueMicrotask((() => {
+         ! function(VV, XV, PV, tV, pV, SV) {
+           cV("app_ad_requested", PV, VV), LV || (LV = !0, (0, fV.observeAppRequestProgress)(TV));
+           const gV = {
+             requestName: XV,
+             requestedAtMs: PV,
+             opened: !1
+           };
+           kV.push(gV);
+           let jV = !1;
+           const ZV = () => {
+             !jV && document.hidden && (jV = !0, cV("app_ad_hidden_proxy", performance.now() - PV))
+           };
+           document.addEventListener("visibilitychange", ZV);
+ ... (12 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L207-L209` → after: `L72-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L72-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/169.js#L72-L194) · [Before (L207-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/169.js#L207-L209)

```diff
-       const pF = ZF(FF),
-         HF = ZF(jF);
-       return !(pF.x2 <= HF.x1 || HF.x2 <= pF.x1 || pF.y2 <= HF.y1 || HF.y2 <= pF.y1)
+       document.removeEventListener("visibilitychange", XV), kV.splice(kV.indexOf(VV), 1)
+     }
+     var eV = PV(146),
+       sV = PV(5314),
+       YV = PV(411),
+       UV = PV(2054);
+     const CV = {
+       mobileAndroid: {
+         banners: {
+           leaderboard_1: "ca-app-pub-5991928098122027/7081016880",
+           leaderboard_4: "ca-app-pub-5991928098122027/6301601920",
+           leaderboard_5: "ca-app-pub-5991928098122027/7592152779",
+           skyscraper_1: "ca-app-pub-5991928098122027/1026744422",
+           skyscraper_2: "ca-app-pub-5991928098122027/3483866894",
+           square_1: "ca-app-pub-5991928098122027/6381115670"
+         },
+ ... (107 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/170.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/170.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/170.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/170.js#L4)

```diff
-   8066: (FF, jF, pF) => {
+   8227: (VV, XV, PV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/170.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/170.js#L6)

```diff
-       GameDistributionSdkAdaptor: () => vF
+       AdinPlaySdkAdaptor: () => ZV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L8-L12` → after: `L8-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L8-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/170.js#L8-L36) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/170.js#L8-L12)

```diff
-     var HF = pF(1516),
-       oF = pF(1291);
-     class vF extends HF.c {
-       constructor(FF) {
-         super(), this.setOnEndCb = FF, this.name = "gamedistribution"
+     var tV = PV(1553),
+       pV = PV(1319),
+       fV = PV(254),
+       IV = PV(4548),
+       SV = PV(4553);
+ 
+     function gV(VV) {
+       let XV = 0;
+       VV("addEventListener", 2, ((VV, PV) => {
+         if (!PV) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
+         !1 === VV.gdprApplies && (0, IV.noteNoGdprChoiceComing)();
+         const tV = function(VV) {
+           const XV = "useractioncomplete" === VV.eventStatus || "tcloaded" === VV.eventStatus && !!VV.tcString;
+           return VV.gdprApplies && XV ? SV.c.every((XV => !0 === VV.purpose.consents[XV])) : null
+         }(VV);
+         if (null === tV) return;
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L15-L52` → after: `L39-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L39-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/170.js#L39-L95) · [Before (L15-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/170.js#L15-L52)

```diff
-         let FF;
-         let jF;
-         return window.GD_OPTIONS = {
-           gameId: "b35b336d21654aa5a378480d13ed7225",
-           onEvent: pF => {
-             const HF = () => {
-               jF && (window.adCompleteSoResume(), jF = !1), FF && (FF(), FF = null)
-             };
-             switch (pF.name) {
-               case "SDK_GAME_START":
-                 console.log("Gamedis SDK_GAME_START"), jF = !1, FF ? (FF(), FF = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
-                 break;
-               case "SDK_GAME_PAUSE":
-                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
-                   preventMovement: !0
-                 }), jF = !0;
- ... (22 more removed lines; see GitHub link above)
+         return (0, fV.canonicaliseZonesWhenIdle)(jV), (0, IV.setUpGtag)({
+             tcfCmp: !0
+           }), await (0, pV.e)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
+           function() {
+             if (window.__tcfapi) return void gV(window.__tcfapi);
+             let VV = 0;
+             const XV = window.setInterval((() => {
+               VV++;
+               const PV = window.__tcfapi;
+               PV ? (window.clearInterval(XV), gV(PV)) : VV >= 150 && window.clearInterval(XV)
+             }), 200)
+           }(), new ZV
+       }
+       playRewarded(VV, XV) {
+         if ("undefined" !== typeof window.aiptag.adplayer) {
+           console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
+ ... (41 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L55-L64` → after: `L98-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L98-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/170.js#L98-L103) · [Before (L55-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/170.js#L55-L64)

```diff
-       playVideoAd(FF, jF) {
-         this.setOnEndCb(FF), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
-       }
-       willRequestBanner() {
-         return void 0 !== window.gdsdk.AdType.Display
-       }
-       renderBanner(FF) {
-         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(FF.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, FF.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
-           containerId: FF.divId
-         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((FF => console.info(FF)))) : console.error("window.gdsdk.AdType.Display is undefined")
+       newPageSession() {
+         console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
+           window.__VM.push((function(VV, XV) {
+             XV.Instances.pageManager.newPageSession(!1)
+           }))
+         }))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/171.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/171.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/171.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/171.js#L4)

```diff
-   8070: (FF, jF, pF) => {
+   8234: (VV, XV, PV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/171.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/171.js#L6)

```diff
-       CoolMathGamesSdkAdaptor: () => vF
+       AdsenseForGamesSdkAdaptor: () => fV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/171.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/171.js#L8-L10)

```diff
-     var HF = pF(1516),
-       oF = pF(1291);
-     class vF extends HF.c {
+     var tV = PV(1553),
+       pV = PV(1319);
+     class fV extends tV.e {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L12-L24` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/171.js#L12) · [Before (L12-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/171.js#L12-L24)

```diff
-         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
-           console.error("adBreakStartCallback not set")
-         }, this.adBreakCompleteCallback = () => {
-           console.error("adBreakCompleteCallback not set")
-         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
-       }
-       doAdBreakStart() {
-         this.adBreakStartCallback();
-         const FF = document.getElementsByClassName("ads-popup");
-         for (const jF of FF) jF instanceof HTMLElement && (jF.style.position = "fixed")
-       }
-       doAdBreakComplete() {
-         this.adBreakCompleteCallback()
+         super(), this.name = "adsense"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L27` → after: `L15-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L15-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/171.js#L15-L27) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/171.js#L27)

```diff
-         return await (0, oF.e)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, oF.e)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new vF
+         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(VV) {
+           window.adsbygoogle.push(VV)
+         }, window.adConfig({
+           preloadAdBreaks: "on",
+           sound: "on",
+           onReady: () => {
+             console.log("adsense for games ready")
+           }
+         }), await (0, pV.e)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
+           "data-ad-client": "ca-pub-5991928098122027",
+           "data-ad-frequency-hint": "120s",
+           type: "text/javascript"
+         }), console.log("Loaded adsense for games"), new fV
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L30-L36` → after: `L30-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L30-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/171.js#L30-L49) · [Before (L30-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/171.js#L30-L36)

```diff
-         this.adBreakStartCallback = () => {
-           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
-             preventMovement: !0
-           })
-         }, this.adBreakCompleteCallback = () => {
-           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), FF()
-         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
+         console.log("playPreroll requested");
+         let PV = !1;
+         const tV = setTimeout((() => {
+           console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), PV = !0, VV()
+         }), 3e3);
+         window.adBreak({
+           type: "video_start" === XV ? "start" : "next",
+           name: XV,
+           beforeAd: () => {
+             console.log("beforeAd called"), clearTimeout(tV), window.adStartSoPause(null, {
+               preventMovement: !0
+             })
+           },
+           afterAd: () => {
+             console.log("afterAd called"), window.adCompleteSoResume()
+           },
+ ... (4 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/172.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/172.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049)

#### 1. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/172.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/172.js#L4)

```diff
-   8072: (FF, jF, pF) => {
+   8242: (VV, XV, PV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/172.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/172.js#L6)

```diff
-       AdMobSdkAdaptor: () => OF
+       AditudeSdkAdaptor: () => IV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L8-L29` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/172.js#L8-L16) · [Before (L8-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/172.js#L8-L29)

```diff
-     var HF = pF(1516),
-       oF = pF(20),
-       vF = pF(1937),
-       WF = pF(1985),
-       tF = pF(175),
-       KF = pF(1695),
-       zF = pF(1710),
-       CF = pF(1702);
- 
-     function qF(FF, jF, pF) {
-       try {
-         (0, zF.reportClientAnalyticsEvent)({
-           type: "milestone",
-           milestone: FF,
-           durationMs: (0, CF.c)(jF, tF.S),
-           ...void 0 !== pF && {
- ... (6 more removed lines; see GitHub link above)
+     var tV = PV(1553),
+       pV = PV(1319);
+     const fV = {
+       video: "pb-slot-interstitial-video",
+       rewarded: "pb-slot-rewarded-video"
+     };
+     class IV extends tV.e {
+       constructor() {
+         super(), this.name = "aditude"
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L31-L101` → after: `L18-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L18-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/172.js#L18-L21) · [Before (L31-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/172.js#L31-L101)

```diff
-     }
-     const gF = new Set(["busy", "unsupported", "notInApp"]);
-     const iF = [];
-     let lF = !1;
- 
-     function sF(FF) {
-       const jF = iF.find((jF => jF.requestName === FF));
-       void 0 === jF || jF.opened || (jF.opened = !0, qF("app_ad_opened", performance.now() - jF.requestedAtMs))
-     }
- 
-     function ZF(FF, jF, pF, HF, oF) {
-       const tF = performance.now();
-       queueMicrotask((() => {
-         ! function(FF, jF, pF, HF, oF, tF) {
-           qF("app_ad_requested", pF, FF), lF || (lF = !0, (0, vF.e)(sF));
-           const KF = {
- ... (55 more removed lines; see GitHub link above)
+       static async setup() {
+         return window.tude = window.tude || {
+           cmd: []
+         }, await (0, pV.e)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new IV
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L103-L113` → after: `L23-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L23-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/172.js#L23-L35) · [Before (L103-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/172.js#L103-L113)

```diff
-     };
-     class OF extends HF.c {
-       constructor(FF) {
-         super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.bannerFirstResponseSeen = new Set, this.fullScreenAdsInFlight = 0, this.adUnitIds = bF[FF], vF.c.on("ads.bannerStatus", (FF => {
-           let {
-             placementId: jF,
-             shown: pF,
-             error: HF
-           } = FF;
-           const oF = !this.bannerFirstResponseSeen.has(jF);
-           this.bannerFirstResponseSeen.add(jF), oF ? ((0, hF.k)(pF), pF ? console.log(`AD ${jF}: AdMob banner loaded`) : console.warn(`AD ${jF}: AdMob banner failed to load: ${HF}`)) : pF || console.warn(`AD ${jF}: AdMob banner refresh failed: ${HF}`)
+       playVideoAd(VV, XV) {
+         this.playVideoOrRewarded("video", VV, VV)
+       }
+       playRewarded(VV, XV) {
+         this.playVideoOrRewarded("rewarded", VV, XV)
+       }
+       renderBanner(VV) {
+         const XV = this.getBaseDivId(VV.adId, VV.width, VV.height);
+         window.tude.cmd.push((function() {
+           window.tude.refreshAdsViaDivMappings([{
+             divId: VV.divId,
+             baseDivId: XV
+           }])
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L116-L118` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/172.js#L38-L39) · [Before (L116-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/172.js#L116-L118)

```diff
-       static async setup() {
-         const FF = "mobileIos" === JF.siteUsed ? "mobileIos" : "mobileAndroid";
-         return console.log(`AD: AdMobSDK initialised for ${FF}`), new OF(FF)
+       getBaseDivId(VV, XV, PV) {
+         return `pb-slot-bloxdio-${XV}-${PV}${VV>1?`-${VV}`:""}`
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L120-L126` → after: `L41-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L41-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/172.js#L41-L77) · [Before (L120-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/172.js#L120-L126)

```diff
-       muteGameDuring(FF) {
-         return this.fullScreenAdsInFlight++, oF.e.set({
-           soundOnFromAd: !1
-         }), FF.finally((() => {
-           this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && oF.e.set({
-             soundOnFromAd: !0
-           })
+       playVideoOrRewarded(VV, XV, PV) {
+         var tV;
+         let pV = !1;
+         const IV = () => {
+             document.getElementById("GenericVideoWrapper").style.display = "none", pV = !0
+           },
+           SV = (VV, XV) => {
+             console.error(`AD: Error while playing Aditude video ad: ${VV}:`, XV), IV(), PV()
+           };
+         if (console.log(`AD: Requesting Aditude ${VV} ad`), void 0 === (null === (tV = window.tude) || void 0 === tV ? void 0 : tV.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${VV} ad playing`), void SV("Aditude ad lib not loaded", null);
+         document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
+           console.log("AD: Inside Aditude window.tude.cmd.push");
+           try {
+             window.tude.requestInstreamPlayer({
+               code: fV[VV],
+               divId: "GenericVideoInner",
+ ... (21 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/173.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/173.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L4-L105` → after: `L5-L2953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L5-L2953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/173.js#L5-L2953) · [Before (L4-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/173.js#L4-L105)

```diff
-   8079: (FF, jF, pF) => {
-     pF.r(jF), pF.d(jF, {
-       AdinPlaySdkAdaptor: () => CF
-     });
-     var HF = pF(1516),
-       oF = pF(1291),
-       vF = pF(215),
-       WF = pF(4240),
-       tF = pF(4243);
- 
-     function KF(FF) {
-       let jF = 0;
-       FF("addEventListener", 2, ((FF, pF) => {
-         if (!pF) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
-         !1 === FF.gdprApplies && (0, WF.noteNoGdprChoiceComing)();
-         const HF = function(FF) {
- ... (86 more removed lines; see GitHub link above)
+   8262: (VV, XV, PV) => {
+     var tV = PV(8264);
+     XV.e = {
+       prefix: tV.prefix,
+       iconName: tV.iconName,
+       icon: [tV.width, tV.height, tV.aliases, tV.unicode, tV.svgPathData]
+     }, XV.f = XV.e, tV.prefix, tV.iconName, tV.width, tV.height, tV.aliases, tV.unicode, tV.svgPathData, tV.aliases
+   },
+   8272: (VV, XV) => {
+     var PV = "alarm-clock",
+       tV = [9200],
+       pV = "f34e",
+       fV = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
+     XV.b = {
+       prefix: "fas",
+       iconName: PV,
+ ... (2933 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/174.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/174.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390)

#### 1. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L4-L6` → after: `L4-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/174.js#L4-L28) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/174.js#L4-L6)

```diff
-   8087: (FF, jF, pF) => {
-     pF.r(jF), pF.d(jF, {
-       AdsenseForGamesSdkAdaptor: () => vF
+   9879: (VV, XV) => {
+     var PV = "youtube",
+       tV = [61802],
+       pV = "f167",
+       fV = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
+     XV.d = {
+       prefix: "fab",
+       iconName: PV,
+       icon: [576, 512, tV, pV, fV]
+     }, XV.e = XV.d
+   },
+   38827: (VV, XV) => {
+     var PV = "anchor",
+       tV = [9875],
+       pV = "f13d",
+       fV = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+ ... (9 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L8-L51` → after: `L30-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L30-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/174.js#L30-L270) · [Before (L8-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/174.js#L8-L51)

```diff
-     var HF = pF(1516),
-       oF = pF(1291);
-     class vF extends HF.c {
-       constructor() {
-         super(), this.name = "adsense"
-       }
-       static async setup() {
-         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(FF) {
-           window.adsbygoogle.push(FF)
-         }, window.adConfig({
-           preloadAdBreaks: "on",
-           sound: "on",
-           onReady: () => {
-             console.log("adsense for games ready")
-           }
-         }), await (0, oF.e)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
- ... (28 more removed lines; see GitHub link above)
+     var PV = "bolt",
+       tV = [9889, "zap"],
+       pV = "f0e7",
+       fV = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     XV.definition = {
+       prefix: "fas",
+       iconName: PV,
+       icon: [448, 512, tV, pV, fV]
+     }, XV.faBolt = XV.definition, XV.prefix = "fas", XV.iconName = PV, XV.width = 448, XV.height = 512, XV.ligatures = tV, XV.unicode = pV, XV.svgPathData = fV, XV.aliases = tV
+   },
+   8513: (VV, XV) => {
+     var PV = "circle",
+       tV = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
+       pV = "f111",
+       fV = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
+     XV.e = {
+ ... (225 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/175.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/175.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L4-L6` → after: `L5-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/175.js#L5-L18) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/175.js#L4-L6)

```diff
-   8094: (FF, jF, pF) => {
-     pF.r(jF), pF.d(jF, {
-       AditudeSdkAdaptor: () => WF
+   38827: (VV, XV) => {
+     var PV = "anchor",
+       tV = [9875],
+       pV = "f13d",
+       fV = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+     XV.d = {
+       prefix: "fas",
+       iconName: PV,
+       icon: [576, 512, tV, pV, fV]
+     }, XV.g = XV.d
+   },
+   8429: (VV, XV) => {
+     Object.defineProperty(XV, "__esModule", {
+       value: !0
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L8-L12` → after: `L20-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L20-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/175.js#L20-L216) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/175.js#L8-L12)

```diff
-     var HF = pF(1516),
-       oF = pF(1291);
-     const vF = {
-       video: "pb-slot-interstitial-video",
-       rewarded: "pb-slot-rewarded-video"
+     var PV = "bolt",
+       tV = [9889, "zap"],
+       pV = "f0e7",
+       fV = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     XV.definition = {
+       prefix: "fas",
+       iconName: PV,
+       icon: [448, 512, tV, pV, fV]
+     }, XV.faBolt = XV.definition, XV.prefix = "fas", XV.iconName = PV, XV.width = 448, XV.height = 512, XV.ligatures = tV, XV.unicode = pV, XV.svgPathData = fV, XV.aliases = tV
+   },
+   8513: (VV, XV) => {
+     var PV = "circle",
+       tV = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
+       pV = "f111",
+       fV = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
+     XV.e = {
+ ... (181 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L14-L76` → after: `L218-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L218-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/175.js#L218-L314) · [Before (L14-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/175.js#L14-L76)

```diff
-     class WF extends HF.c {
-       constructor() {
-         super(), this.name = "aditude"
-       }
-       static async setup() {
-         return window.tude = window.tude || {
-           cmd: []
-         }, await (0, oF.e)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new WF
-       }
-       playVideoAd(FF, jF) {
-         this.playVideoOrRewarded("video", FF, FF)
-       }
-       playRewarded(FF, jF) {
-         this.playVideoOrRewarded("rewarded", FF, jF)
-       }
-       renderBanner(FF) {
- ... (47 more removed lines; see GitHub link above)
+     var tV = (XV = VV.exports = PV).code = XV.codes = {
+         backspace: 8,
+         tab: 9,
+         enter: 13,
+         shift: 16,
+         ctrl: 17,
+         alt: 18,
+         "pause/break": 19,
+         "caps lock": 20,
+         esc: 27,
+         space: 32,
+         "page up": 33,
+         "page down": 34,
+         end: 35,
+         home: 36,
+         left: 37,
+ ... (81 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L78-L79` → after: `L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/175.js#L316) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/175.js#L78-L79)

```diff
-         }))
-       }
+       }), [])
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/176.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/176.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L5-L2211` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/176.js#L4-L6) · [Before (L5-L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/176.js#L5-L2211)

```diff
-   8119: (FF, jF, pF) => {
-     var HF = pF(8123);
-     jF.d = {
-       prefix: HF.prefix,
-       iconName: HF.iconName,
-       icon: [HF.width, HF.height, HF.aliases, HF.unicode, HF.svgPathData]
-     }, jF.h = jF.d, HF.prefix, HF.iconName, HF.width, HF.height, HF.aliases, HF.unicode, HF.svgPathData, HF.aliases
-   },
-   8132: (FF, jF) => {
-     var pF = "alarm-clock",
-       HF = [9200],
-       oF = "f34e",
-       vF = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
-     jF.e = {
-       prefix: "fas",
-       iconName: pF,
- ... (2191 more removed lines; see GitHub link above)
+   10617: (VV, XV, PV) => {
+     PV.d(XV, {
+       d: () => SV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L2213-L2241` → after: `L8-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L8-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/176.js#L8-L38) · [Before (L2213-L2241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/176.js#L2213-L2241)

```diff
-     var pF = "shield",
-       HF = [128737, "shield-blank"],
-       oF = "f132",
-       vF = "M256 0c4.6 0 9.2 1 13.4 2.9L457.8 82.8c22 9.3 38.4 31 38.3 57.2-.5 99.2-41.3 280.7-213.6 363.2-16.7 8-36.1 8-52.8 0-172.4-82.5-213.1-264-213.6-363.2-.1-26.2 16.3-47.9 38.3-57.2L242.7 2.9C246.9 1 251.4 0 256 0z";
-     jF.definition = {
-       prefix: "fas",
-       iconName: pF,
-       icon: [512, 512, HF, oF, vF]
-     }, jF.faShield = jF.definition, jF.prefix = "fas", jF.iconName = pF, jF.width = 512, jF.height = 512, jF.ligatures = HF, jF.unicode = oF, jF.svgPathData = vF, jF.aliases = HF
-   },
-   9221: (FF, jF, pF) => {
-     var HF = pF(9226);
-     jF.c = {
-       prefix: HF.prefix,
-       iconName: HF.iconName,
-       icon: [HF.width, HF.height, HF.aliases, HF.unicode, HF.svgPathData]
- ... (13 more removed lines; see GitHub link above)
+     var tV = PV(24),
+       pV = PV(1338),
+       fV = PV(6442),
+       IV = PV(1452);
+ 
+     function SV(VV) {
+       let {
+         note: XV
+       } = VV;
+       const {
+         t: PV
+       } = (0, pV.F)(), {
+         clientEscMenuOptions: SV
+       } = (0, tV.k)(["clientEscMenuOptions"]);
+       return (0, IV.jsx)(fV.b, {
+         label: PV("touchSettings:actionButtons"),
+ ... (15 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L2243-L2367` → after: `L40-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L40-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/176.js#L40-L277) · [Before (L2243-L2367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/176.js#L2243-L2367)

```diff
-     var pF = "shield-halved",
-       HF = ["shield-alt"],
-       oF = "f3ed",
-       vF = "M256 0c4.6 0 9.2 1 13.4 2.9L457.8 82.8c22 9.3 38.4 31 38.3 57.2-.5 99.2-41.3 280.7-213.6 363.2-16.7 8-36.1 8-52.8 0-172.4-82.5-213.1-264-213.6-363.2-.1-26.2 16.3-47.9 38.3-57.2L242.7 2.9C246.9 1 251.4 0 256 0zm0 66.8l0 378.1c138-66.8 175.1-214.8 176-303.4l-176-74.6 0  … [truncated]
-     jF.definition = {
-       prefix: "fas",
-       iconName: pF,
-       icon: [512, 512, HF, oF, vF]
-     }, jF.faShieldHalved = jF.definition, jF.prefix = "fas", jF.iconName = pF, jF.width = 512, jF.height = 512, jF.ligatures = HF, jF.unicode = oF, jF.svgPathData = vF, jF.aliases = HF
-   },
-   9240: (FF, jF) => {
-     var pF = "shirt",
-       HF = [128085, "t-shirt", "tshirt"],
-       oF = "f553",
-       vF = "M320.2 112c44.2 0 80-35.8 80-80l53.5 0c17 0 33.3 6.7 45.3 18.7L617.6 169.4c12.5 12.5 12.5 32.8 0 45.3l-50.7 50.7c-12.5 12.5-32.8 12.5-45.3 0l-41.4-41.4 0 224c0 35.3-28.7 64-64 64l-192 0c-35.3 0-64-28.7-64-64l0-224-41.4 41.4c-12.5 12.5-32.8 12.5-45.3 0L22.9 214.6c-12.5 … [truncated]
-     jF.d = {
- ... (109 more removed lines; see GitHub link above)
+     var tV = PV(1338),
+       pV = PV(70),
+       fV = PV(2363),
+       IV = PV(2370),
+       SV = PV(1250),
+       gV = PV.n(SV),
+       jV = PV(1736),
+       ZV = PV(24),
+       cV = PV(112),
+       bV = PV(124),
+       kV = PV(6442),
+       LV = PV(3727),
+       TV = PV(306),
+       wV = PV(2375),
+       nV = PV(2382),
+       eV = PV(10610),
+ ... (222 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L2369-L2567` → after: `L279-L3263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L279-L3263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/176.js#L279-L3263) · [Before (L2369-L2567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/176.js#L2369-L2567)

```diff
-     var pF = "square-minus",
-       HF = [61767, "minus-square"],
-       oF = "f146",
-       vF = "M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm72 200l176 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-176 0c-13.3 0-24-10.7-24-24s10.7-24 24-24z";
-     jF.definition = {
-       prefix: "fas",
-       iconName: pF,
-       icon: [448, 512, HF, oF, vF]
-     }, jF.faSquareMinus = jF.definition, jF.prefix = "fas", jF.iconName = pF, jF.width = 448, jF.height = 512, jF.ligatures = HF, jF.unicode = oF, jF.svgPathData = vF, jF.aliases = HF
-   },
-   9315: (FF, jF) => {
-     var pF = "star",
-       HF = [11088, 61446],
-       oF = "f005",
-       vF = "M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 1 … [truncated]
-     jF.b = {
- ... (183 more removed lines; see GitHub link above)
+ 
+     function tX(VV) {
+       let {
+         id: XV,
+         slot: PV,
+         icon: tV,
+         label: fV,
+         hidden: IV,
+         className: SV,
+         face: jV
+       } = VV;
+       const ZV = (0, pV.useRef)(null);
+       return (0, pV.useLayoutEffect)((() => {
+         jV && ZV.current && (0, XX.p)(ZV.current, jV)
+       }), [jV]), (0, UV.jsxs)("div", {
+         className: gV()("TouchKeyHit", `TouchSlot${PV}`, SV, {
+ ... (2969 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L2569-L2677` → after: `L3265-L3303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR3265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L3265-L3303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/176.js#L3265-L3303) · [Before (L2569-L2677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/176.js#L2569-L2677)

```diff
-     var pF = "triangle-exclamation",
-       HF = [9888, "exclamation-triangle", "warning"],
-       oF = "f071",
-       vF = "M256 0c14.7 0 28.2 8.1 35.2 21l216 400c6.7 12.4 6.4 27.4-.8 39.5S486.1 480 472 480L40 480c-14.1 0-27.2-7.4-34.4-19.5s-7.5-27.1-.8-39.5l216-400c7-12.9 20.5-21 35.2-21zm0 352a32 32 0 1 0 0 64 32 32 0 1 0 0-64zm0-192c-18.2 0-32.7 15.5-31.4 33.7l7.4 104c.9 12.5 11.4 22.3  … [truncated]
-     jF.definition = {
-       prefix: "fas",
-       iconName: pF,
-       icon: [512, 512, HF, oF, vF]
-     }, jF.faTriangleExclamation = jF.definition, jF.prefix = "fas", jF.iconName = pF, jF.width = 512, jF.height = 512, jF.ligatures = HF, jF.unicode = oF, jF.svgPathData = vF, jF.aliases = HF
-   },
-   9405: (FF, jF) => {
-     var pF = "trophy",
-       HF = [127942],
-       oF = "f091",
-       vF = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14 … [truncated]
-     jF.c = {
- ... (93 more removed lines; see GitHub link above)
+     var tV = PV(70),
+       pV = PV(1596),
+       fV = PV(1452);
+     const IV = (0, tV.forwardRef)((function(VV, XV) {
+       let {
+         icon: PV,
+         title: tV,
+         sub: IV,
+         expanded: SV,
+         onClick: gV
+       } = VV;
+       return (0, fV.jsxs)("button", {
+         ref: XV,
+         type: "button",
+         className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
+         "aria-expanded": SV,
+ ... (23 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L2679-L2691` → after: `L3305-L3366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR3305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L3305-L3366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/176.js#L3305-L3366) · [Before (L2679-L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/176.js#L2679-L2691)

```diff
-     var pF = "user-group",
-       HF = [128101, "user-friends"],
-       oF = "f500",
-       vF = "M64 128a112 112 0 1 1 224 0 112 112 0 1 1 -224 0zM0 464c0-97.2 78.8-176 176-176s176 78.8 176 176l0 6c0 23.2-18.8 42-42 42L42 512c-23.2 0-42-18.8-42-42l0-6zM432 64a96 96 0 1 1 0 192 96 96 0 1 1 0-192zm0 240c79.5 0 144 64.5 144 144l0 22.4c0 23-18.6 41.6-41.6 41.6l-144.8 … [truncated]
-     jF.definition = {
-       prefix: "fas",
-       iconName: pF,
-       icon: [576, 512, HF, oF, vF]
-     }, jF.faUserGroup = jF.definition, jF.prefix = "fas", jF.iconName = pF, jF.width = 576, jF.height = 512, jF.ligatures = HF, jF.unicode = oF, jF.svgPathData = vF, jF.aliases = HF
-   },
-   9449: (FF, jF) => {
-     Object.defineProperty(jF, "__esModule", {
-       value: !0
+     var tV = PV(1250),
+       pV = PV.n(tV),
+       fV = PV(1452);
+ 
+     function IV(VV) {
+       let {
+         label: XV,
+         value: PV,
+         swatches: tV,
+         customLabel: IV,
+         onChange: SV
+       } = VV;
+       const gV = !tV.some((VV => VV.colour === PV));
+       return (0, fV.jsxs)("div", {
+         className: "SettingBox SettingsColourRow",
+         children: [(0, fV.jsx)("div", {
+ ... (46 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L2693-L2790` → after: `L3368-L3384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR3368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L3368-L3384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/176.js#L3368-L3384) · [Before (L2693-L2790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/176.js#L2693-L2790)

```diff
-     var pF = "user-group-crown",
-       HF = ["users-crown"],
-       oF = "f6a5",
-       vF = "M240 128c0 35.3-28.7 64-64 64s-64-28.7-64-64l128 0zM64 25.9L64 128c0 61.9 50.1 112 112 112s112-50.1 112-112l0-102.1c0-11.9-12.5-19.6-23.2-14.3L234.3 26.8c-6.2 3.1-13.6 1.9-18.5-3L187.3-4.7c-6.2-6.2-16.4-6.2-22.6 0L136.2 23.8c-4.9 4.9-12.3 6.1-18.5 3L87.2 11.6C76.5 6.3 … [truncated]
-     jF.definition = {
-       prefix: "fas",
-       iconName: pF,
-       icon: [576, 512, HF, oF, vF]
-     }, jF.faUserGroupCrown = jF.definition, jF.prefix = "fas", jF.iconName = pF, jF.width = 576, jF.height = 512, jF.ligatures = HF, jF.unicode = oF, jF.svgPathData = vF, jF.aliases = HF
-   },
-   9453: (FF, jF) => {
-     var pF = "user-magnifying-glass",
-       HF = [],
-       oF = "e5c5",
-       vF = "M224 248c20.9 0 40.5-5.3 57.7-14.7 10.7-12.2 23.2-22.9 37.1-31.6 15.8-20.3 25.2-45.9 25.2-73.6 0-66.3-53.7-120-120-120S104 61.7 104 128 157.7 248 224 248zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c.6 0 1.1 0 1.7 0-90.9-2.1-164-76.5-164-168 … [truncated]
-     jF.b = {
- ... (82 more removed lines; see GitHub link above)
+     var tV = PV(70);
+ 
+     function pV(VV, XV) {
+       (0, tV.useEffect)((() => {
+         var PV;
+         null === (PV = VV.current) || void 0 === PV || PV.toggleAttribute("inert", XV)
+       }), [VV, XV])
+     }
+   },
+   10400: (VV, XV, PV) => {
+     PV.d(XV, {
+       d: () => nV,
+       h: () => wV,
+       k: () => ZV,
+       o: () => eV,
+       s: () => sV,
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L2792-L2808` → after: `L3386-L3457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR3386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L3386-L3457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/176.js#L3386-L3457) · [Before (L2792-L2808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/176.js#L2792-L2808)

```diff
-     var pF = "video",
-       HF = ["video-camera"],
-       oF = "f03d",
-       vF = "M96 64c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64l256 0c35.3 0 64-28.7 64-64l0-256c0-35.3-28.7-64-64-64L96 64zM464 336l73.5 58.8c4.2 3.4 9.4 5.2 14.8 5.2 13.1 0 23.7-10.6 23.7-23.7l0-240.6c0-13.1-10.6-23.7-23.7-23.7-5.4 0-10.6 1.8-14.8 5.2L464 176 464 336z";
-     jF.definition = {
-       prefix: "fas",
-       iconName: pF,
-       icon: [576, 512, HF, oF, vF]
-     }, jF.faVideo = jF.definition, jF.prefix = "fas", jF.iconName = pF, jF.width = 576, jF.height = 512, jF.ligatures = HF, jF.unicode = oF, jF.svgPathData = vF, jF.aliases = HF
-   },
-   9512: (FF, jF, pF) => {
-     var HF = pF(9504);
-     jF.e = {
-       prefix: HF.prefix,
-       iconName: HF.iconName,
-       icon: [HF.width, HF.height, HF.aliases, HF.unicode, HF.svgPathData]
- ... (1 more removed lines; see GitHub link above)
+     var tV = PV(1975),
+       pV = PV(2077);
+     const fV = VV => VV >= 56320 && VV <= 57343,
+       IV = VV => VV >= 55296 && VV <= 56319,
+       SV = (VV, XV) => XV >= 2 && fV(VV.charCodeAt(XV - 1)) && IV(VV.charCodeAt(XV - 2)) ? XV - 2 : Math.max(0, XV - 1),
+       gV = (VV, XV) => {
+         let PV;
+         var tV, pV;
+         return PV = VV.start !== VV.end ? XV < 0 ? VV.start : VV.end : XV < 0 ? SV(VV.value, VV.start) : (tV = VV.value, (pV = VV.start) + 1 < tV.length && IV(tV.charCodeAt(pV)) && fV(tV.charCodeAt(pV + 1)) ? pV + 2 : Math.min(tV.length, pV + 1)), {
+           value: VV.value,
+           start: PV,
+           end: PV
+         }
+       },
+       jV = ["text", "search", "url", "email", "tel", "password", "number"],
+       ZV = VV => !(!(0, pV.d)(VV) || VV.isContentEditable || VV.hasAttribute("data-pad-no-osk")) && (VV instanceof HTMLTextAreaElement || VV instanceof HTMLInputElement && jV.includes(VV.type)),
+ ... (56 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L2810-L2812` → after: `L3459-L3461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR3459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L3459-L3461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/176.js#L3459-L3461) · [Before (L2810-L2812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/176.js#L2810-L2812)

```diff
-   9519: (FF, jF) => {
-     Object.defineProperty(jF, "__esModule", {
-       value: !0
+   10594: (VV, XV, PV) => {
+     PV.d(XV, {
+       d: () => gV
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L2814-L2834` → after: `L3463-L3487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR3463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L3463-L3487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/176.js#L3463-L3487) · [Before (L2814-L2834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/176.js#L2814-L2834)

```diff
-     var pF = "volume",
-       HF = [128265, "volume-medium"],
-       oF = "f6a8",
-       vF = "M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 … [truncated]
-     jF.definition = {
-       prefix: "fas",
-       iconName: pF,
-       icon: [512, 512, HF, oF, vF]
-     }, jF.faVolume = jF.definition, jF.prefix = "fas", jF.iconName = pF, jF.width = 512, jF.height = 512, jF.ligatures = HF, jF.unicode = oF, jF.svgPathData = vF, jF.aliases = HF
-   },
-   9528: (FF, jF, pF) => {
-     var HF = pF(9530);
-     jF.b = {
-       prefix: HF.prefix,
-       iconName: HF.iconName,
-       icon: [HF.width, HF.height, HF.aliases, HF.unicode, HF.svgPathData]
- ... (5 more removed lines; see GitHub link above)
+     var tV = PV(24),
+       pV = PV(2619),
+       fV = PV(1634),
+       IV = PV(1669),
+       SV = PV(5513);
+     const gV = async () => {
+       if ((0, IV.i)()) {
+         if (!0 !== await fV.NotificationProvider.showPromptPopup({
+             title: "controller:menusLeaveGameTitle",
+             confirmText: "controller:menusLeaveGameLeave",
+             cancelText: "controller:menusLeaveGameStay",
+             destructive: !0
+           }).getResult() || "inGame" !== tV.b.get("gameState")) return
+       }
+       const VV = await (0, SV.e)();
+       "stay" !== VV && "inGame" === tV.b.get("gameState") && ("save" === VV && (0, SV.i)(), (0, pV.e)())
+ ... (9 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L2836-L2871` → after: `L3489-L3499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR3489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L3489-L3499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/176.js#L3489-L3499) · [Before (L2836-L2871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/176.js#L2836-L2871)

```diff
-     var pF = "volume-low",
-       HF = [128264, "volume-down"],
-       oF = "f027",
-       vF = "M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227 … [truncated]
-     jF.definition = {
-       prefix: "fas",
-       iconName: pF,
-       icon: [448, 512, HF, oF, vF]
-     }, jF.faVolumeLow = jF.definition, jF.prefix = "fas", jF.iconName = pF, jF.width = 448, jF.height = 512, jF.ligatures = HF, jF.unicode = oF, jF.svgPathData = vF, jF.aliases = HF
-   },
-   9535: (FF, jF, pF) => {
-     var HF = pF(9519);
-     jF.d = {
-       prefix: HF.prefix,
-       iconName: HF.iconName,
-       icon: [HF.width, HF.height, HF.aliases, HF.unicode, HF.svgPathData]
- ... (20 more removed lines; see GitHub link above)
+     var tV = PV(2329);
+     const pV = "controllerPadShopOpen",
+       fV = VV => tV.o.includes(VV),
+       IV = VV => Object.values(VV).some((VV => !1 !== VV.canBuy && !VV.isRewardedAd)),
+       SV = (VV, XV, PV) => {
+         var tV, pV, IV, SV;
+         const gV = VV.filter((VV => !fV(VV))),
+           jV = null !== XV && VV.includes(XV) ? XV : null;
+         return null !== jV && !fV(jV) && PV(jV) ? jV : null !== (tV = null !== (pV = null !== (IV = null !== (SV = gV.find(PV)) && void 0 !== SV ? SV : gV[0]) && void 0 !== IV ? IV : jV) && void 0 !== pV ? pV : VV[0]) && void 0 !== tV ? tV : null
+       },
+       gV = VV => VV.userInput || VV.isRewardedAd || "boolean" === typeof VV.isSelected ? null : JSON.stringify([VV.image, VV.cost, VV.currency, VV.amount, VV.customTitle, VV.buyButtonText, VV.description, VV.canBuy])
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L2873-L2875` → after: `L3501-L3504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR3501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L3501-L3504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/176.js#L3501-L3504) · [Before (L2873-L2875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/176.js#L2873-L2875)

```diff
-   9561: (FF, jF) => {
-     Object.defineProperty(jF, "__esModule", {
-       value: !0
+   10610: (VV, XV, PV) => {
+     PV.d(XV, {
+       d: () => jV,
+       h: () => ZV
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L2877-L2942` → after: `L3506-L3531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR3506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L3506-L3531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/176.js#L3506-L3531) · [Before (L2877-L2942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/176.js#L2877-L2942)

```diff
-     var pF = "wifi",
-       HF = ["wifi-3", "wifi-strong"],
-       oF = "f1eb",
-       vF = "M288 96c-90.9 0-173.2 36-233.7 94.6-12.7 12.3-33 12-45.2-.7s-12-33 .7-45.2C81.7 74.9 179.9 32 288 32S494.3 74.9 566.3 144.7c12.7 12.3 13 32.6 .7 45.2s-32.6 13-45.2 .7C461.2 132 378.9 96 288 96zM240 432a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM168 326.2c-11.7 13.3-31.9 14.5 … [truncated]
-     jF.definition = {
-       prefix: "fas",
-       iconName: pF,
-       icon: [576, 512, HF, oF, vF]
-     }, jF.faWifi = jF.definition, jF.prefix = "fas", jF.iconName = pF, jF.width = 576, jF.height = 512, jF.ligatures = HF, jF.unicode = oF, jF.svgPathData = vF, jF.aliases = HF
-   },
-   9565: (FF, jF, pF) => {
-     var HF = pF(9561);
-     jF.b = {
-       prefix: HF.prefix,
-       iconName: HF.iconName,
-       icon: [HF.width, HF.height, HF.aliases, HF.unicode, HF.svgPathData]
- ... (50 more removed lines; see GitHub link above)
+     var tV = PV(70),
+       pV = PV(1728),
+       fV = PV(2385),
+       IV = PV(1682),
+       SV = PV(1709),
+       gV = PV(1452);
+     const jV = () => {
+         const VV = (0, IV.s)();
+         if ((0, tV.useEffect)((() => {
+             (0, IV.m)()
+           }), []), !VV) return null;
+         const {
+           ControllerCategory: XV
+         } = VV;
+         return (0, gV.jsx)(SV.b, {
+           children: (0, gV.jsx)(XV, {})
+ ... (10 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L2945` → after: `L3540-L3548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR3540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L3540-L3548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/176.js#L3540-L3548) · [Before (L2945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/176.js#L2945)

```diff
-       d: () => vF
+       f: () => OV,
+       h: () => UV,
+       i: () => YV,
+       l: () => LV,
+       n: () => TV,
+       o: () => bV,
+       q: () => kV,
+       u: () => EV,
+       w: () => jV
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L2947-L2950` → after: `L3550-L3668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR3550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L3550-L3668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/176.js#L3550-L3668) · [Before (L2947-L2950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/176.js#L2947-L2950)

```diff
-     var HF = {
-         prefix: "fas",
-         iconName: "shirt",
-         icon: [640, 512, [128085, "t-shirt", "tshirt"], "f553", "M320.2 112c44.2 0 80-35.8 80-80l53.5 0c17 0 33.3 6.7 45.3 18.7L617.6 169.4c12.5 12.5 12.5 32.8 0 45.3l-50.7 50.7c-12.5 12.5-32.8 12.5-45.3 0l-41.4-41.4 0 224c0 35.3-28.7 64-64 64l-192 0c-35.3 0-64-28.7-64-64l0-224-4 … [truncated]
+     var tV = PV(32),
+       pV = PV(1975),
+       fV = PV(10397),
+       IV = PV(10400),
+       SV = PV(3652);
+     const gV = VV => (0, IV.k)(VV),
+       jV = VV => {
+         const XV = VV.getBoundingClientRect();
+         return {
+           x: XV.left + XV.width / 2,
+           y: XV.top + XV.height / 2
+         }
+       },
+       ZV = (VV, XV, PV) => ({
+         bubbles: !0,
+         cancelable: !0,
+ ... (103 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L2952-L2953` → after: `L3670-L3673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR3670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L3670-L3673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/176.js#L3670-L3673) · [Before (L2952-L2953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/176.js#L2952-L2953)

```diff
-       oF = HF,
-       vF = HF
+       FV = VV => {
+         var XV, PV, tV, pV;
+         return null !== (XV = null !== (PV = null !== (tV = VV.getAttribute("data-pad-key")) && void 0 !== tV ? tV : VV.getAttribute("href")) && void 0 !== PV ? PV : null === (pV = VV.querySelector("a[href]")) || void 0 === pV ? void 0 : pV.getAttribute("href")) && void 0 !== XV  … [truncated]
+       }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/177.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/177.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703)

#### 1. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L4-L28` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/177.js#L4-L7) · [Before (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/177.js#L4-L28)

```diff
-   9706: (FF, jF) => {
-     var pF = "youtube",
-       HF = [61802],
-       oF = "f167",
-       vF = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
-     jF.e = {
-       prefix: "fab",
-       iconName: pF,
-       icon: [576, 512, HF, oF, vF]
-     }, jF.h = jF.e
-   },
-   38336: (FF, jF) => {
-     var pF = "anchor",
-       HF = [9875],
-       oF = "f13d",
-       vF = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
- ... (9 more removed lines; see GitHub link above)
+   10671: (VV, XV, PV) => {
+     PV.d(XV, {
+       b: () => zV,
+       c: () => DV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L30-L82` → after: `L9-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L9-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/177.js#L9-L313) · [Before (L30-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/177.js#L30-L82)

```diff
-     var pF = "bolt",
-       HF = [9889, "zap"],
-       oF = "f0e7",
-       vF = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
-     jF.definition = {
-       prefix: "fas",
-       iconName: pF,
-       icon: [448, 512, HF, oF, vF]
-     }, jF.faBolt = jF.definition, jF.prefix = "fas", jF.iconName = pF, jF.width = 448, jF.height = 512, jF.ligatures = HF, jF.unicode = oF, jF.svgPathData = vF, jF.aliases = HF
-   },
-   8373: (FF, jF) => {
-     var pF = "circle",
-       HF = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       oF = "f111",
-       vF = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     jF.c = {
- ... (37 more removed lines; see GitHub link above)
+     var tV = PV(70),
+       pV = PV(32),
+       fV = PV(3860),
+       IV = PV(5213),
+       SV = PV(10673);
+     const gV = 6,
+       jV = 4,
+       ZV = ["HudMove-inventory", "HudLocked-inventory"];
+ 
+     function cV(VV) {
+       let {
+         left: XV,
+         right: PV,
+         height: tV,
+         rowTop: pV,
+         besideBottom: fV,
+ ... (289 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L84-L141` → after: `L315-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L315-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/177.js#L315-L318) · [Before (L84-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/177.js#L84-L141)

```diff
-   8653: (FF, jF) => {
-     var pF = "flag",
-       HF = [127988, 61725],
-       oF = "f024",
-       vF = "M64 32C64 14.3 49.7 0 32 0S0 14.3 0 32L0 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-121.6 62.7-18.8c41.9-12.6 87.1-8.7 126.2 10.9 42.7 21.4 92.5 24 137.2 7.2l37.1-13.9c12.5-4.7 20.8-16.6 20.8-30l0-247.7c0-23-24.2-38-44.8-27.7l-11.8 5.9c-44.9 22.5-97.8 22.5-142.8 0-36.4- … [truncated]
-     jF.e = {
-       prefix: "fas",
-       iconName: pF,
-       icon: [448, 512, HF, oF, vF]
-     }, jF.h = jF.e
-   },
-   8791: (FF, jF) => {
-     var pF = "heart",
-       HF = [128153, 128154, 128155, 128156, 128420, 129293, 129294, 129505, 9829, 10084, 61578],
-       oF = "f004",
-       vF = "M241 87.1l15 20.7 15-20.7C296 52.5 336.2 32 378.9 32 452.4 32 512 91.6 512 165.1l0 2.6c0 112.2-139.9 242.5-212.9 298.2-12.4 9.4-27.6 14.1-43.1 14.1s-30.8-4.6-43.1-14.1C139.9 410.2 0 279.9 0 167.7l0-2.6C0 91.6 59.6 32 133.1 32 175.8 32 216 52.5 241 87.1z";
- ... (42 more removed lines; see GitHub link above)
+   10673: (VV, XV, PV) => {
+     PV.d(XV, {
+       b: () => cV,
+       c: () => TV
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L143-L161` → after: `L320-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L320-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/177.js#L320-L438) · [Before (L143-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/177.js#L143-L161)

```diff
-     var pF = "plus",
-       HF = [10133, 61543, "add"],
-       oF = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
-     jF.definition = {
-       prefix: "fas",
-       iconName: pF,
-       icon: [448, 512, HF, "2b", oF]
-     }, jF.faPlus = jF.definition, jF.prefix = "fas", jF.iconName = pF, jF.width = 448, jF.height = 512, jF.ligatures = HF, jF.unicode = "2b", jF.svgPathData = oF, jF.aliases = HF
-   },
-   9284: (FF, jF) => {
-     var pF = "snowflake",
-       HF = [10052, 10054],
-       oF = "f2dc",
-       vF = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
-     jF.c = {
-       prefix: "fas",
- ... (3 more removed lines; see GitHub link above)
+     var tV = PV(70),
+       pV = PV(32),
+       fV = PV(10652),
+       IV = PV(3860),
+       SV = PV(10662),
+       gV = PV(10659),
+       jV = PV(5213);
+ 
+     function ZV(VV) {
+       const XV = VV.getBoundingClientRect();
+       return XV.width > 0 && XV.height > 0 ? (0, fV.g)(XV) : null
+     }
+ 
+     function cV(VV) {
+       const XV = VV.ownerDocument.documentElement.classList,
+         PV = VV.classList.contains("ShopKey") ? "HudHide-shop" : VV.classList.contains("BagKey") ? "HudHide-bag" : null;
+ ... (103 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L163-L183` → after: `L440-L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L440-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/177.js#L440-L584) · [Before (L163-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/177.js#L163-L183)

```diff
-   38371: (FF, jF) => {
-     var pF = "spade",
-       HF = [9824],
-       oF = "f2f4",
-       vF = "M220.6 14.9C230.1 5.3 243 0 256.5 0s26.4 5.3 35.9 14.9L475 197.5c50 50 50 131 0 181s-131 50-181 0l-5.5-5.5 0 75 32 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-128 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l32 0 0-75-5.5 5.5c-50 50-131 50-181 0s-50-131 0-181L220.6 14.9z";
-     jF.d = {
-       prefix: "fas",
-       iconName: pF,
-       icon: [512, 512, HF, oF, vF]
-     }, jF.e = jF.d
-   },
-   9297: (FF, jF) => {
-     var pF = "sparkle",
-       HF = [],
-       oF = "e5d6",
-       vF = "M278.5 15.6C275 6.2 266 0 256 0s-19 6.2-22.5 15.6L174.2 174.2 15.6 233.5C6.2 237 0 246 0 256s6.2 19 15.6 22.5l158.6 59.4 59.4 158.6C237 505.8 246 512 256 512s19-6.2 22.5-15.6l59.4-158.6 158.6-59.4C505.8 275 512 266 512 256s-6.2-19-15.6-22.5L337.8 174.2 278.5 15.6z";
- ... (5 more removed lines; see GitHub link above)
+   10652: (VV, XV, PV) => {
+     PV.d(XV, {
+       B: () => jV,
+       F: () => LV,
+       I: () => fV,
+       c: () => pV,
+       d: () => SV,
+       g: () => tV,
+       i: () => TV,
+       k: () => kV,
+       l: () => ZV,
+       p: () => IV,
+       q: () => wV,
+       u: () => cV,
+       y: () => gV,
+       z: () => bV
+ ... (129 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L185-L194` → after: `L586-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L586-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/177.js#L586-L684) · [Before (L185-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/177.js#L185-L194)

```diff
-   38380: (FF, jF) => {
-     var pF = "square",
-       HF = [9632, 9723, 9724, 61590],
-       oF = "f0c8",
-       vF = "M64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32z";
-     jF.c = {
-       prefix: "fas",
-       iconName: pF,
-       icon: [448, 512, HF, oF, vF]
-     }, jF.e = jF.c
+   10649: (VV, XV, PV) => {
+     PV.d(XV, {
+       A: () => UV,
+       C: () => jV,
+       G: () => kV,
+       I: () => bV,
+       L: () => cV,
+       e: () => SV,
+       h: () => YV,
+       l: () => sV,
+       p: () => eV,
+       q: () => gV,
+       t: () => LV,
+       v: () => ZV,
+       z: () => CV
+     });
+ ... (83 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L196-L205` → after: `L686-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L686-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/177.js#L686-L787) · [Before (L196-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/177.js#L196-L205)

```diff
-   9315: (FF, jF) => {
-     var pF = "star",
-       HF = [11088, 61446],
-       oF = "f005",
-       vF = "M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 1 … [truncated]
-     jF.b = {
-       prefix: "fas",
-       iconName: pF,
-       icon: [576, 512, HF, oF, vF]
-     }, jF.c = jF.b
+   10662: (VV, XV, PV) => {
+     PV.d(XV, {
+       c: () => SV,
+       g: () => fV,
+       i: () => pV,
+       l: () => IV,
+       p: () => bV,
+       q: () => jV,
+       u: () => cV,
+       x: () => ZV,
+       z: () => gV
+     });
+     var tV = PV(3771);
+     const pV = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
+       fV = {
+         J: "jump",
+ ... (86 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L207-L215` → after: `L789-L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L789-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/177.js#L789-L833) · [Before (L207-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/177.js#L207-L215)

```diff
-   38382: (FF, jF) => {
-     var pF = [9728],
-       HF = "f185",
-       oF = "M288-32c8.4 0 16.3 4.4 20.6 11.7L364.1 72.3 468.9 46c8.2-2 16.9 .4 22.8 6.3S500 67 498 75.1l-26.3 104.7 92.7 55.5c7.2 4.3 11.7 12.2 11.7 20.6s-4.4 16.3-11.7 20.6L471.7 332.1 498 436.8c2 8.2-.4 16.9-6.3 22.8S477 468 468.9 466l-104.7-26.3-55.5 92.7c-4.3 7.2-12.2 11.7-20 … [truncated]
-     jF.b = {
-       prefix: "fas",
-       iconName: "sun",
-       icon: [576, 512, pF, HF, oF]
-     }, jF.e = jF.b
+   10659: (VV, XV, PV) => {
+     PV.d(XV, {
+       d: () => SV,
+       e: () => ZV
+     });
+     var tV = PV(10652),
+       pV = PV(10649),
+       fV = PV(3771),
+       IV = PV(3839);
+     const SV = 2,
+       gV = new Set(["effects"]),
+       jV = (VV, XV, PV) => {
+         const tV = (0, pV.v)(XV).includes(VV) ? VV : (0, pV.v)(VV).includes(XV) ? XV : null;
+         if (null === tV || "joystick" === tV || "chat" === tV) return !1;
+         const SV = tV === VV ? XV : VV;
+         if ("menu" === tV) return (0, IV.t)(SV, PV.hudElements[SV]);
+ ... (29 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L217-L226` → after: `L835-L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L835-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/177.js#L835-L841) · [Before (L217-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/177.js#L217-L226)

```diff
-   38384: (FF, jF) => {
-     var pF = "triangle",
-       HF = [9650],
-       oF = "f2ec",
-       vF = "M291.2 21C284.2 8.1 270.7 0 256 0s-28.2 8.1-35.2 21L4.8 421c-6.7 12.4-6.4 27.4 .8 39.5S25.9 480 40 480l432 0c14.1 0 27.1-7.4 34.4-19.5s7.5-27.1 .8-39.5L291.2 21z";
-     jF.e = {
-       prefix: "fas",
-       iconName: pF,
-       icon: [512, 512, HF, oF, vF]
-     }, jF.f = jF.e
+   10397: (VV, XV, PV) => {
+     PV.d(XV, {
+       c: () => pV,
+       d: () => tV
+     });
+     const tV = "controllerOpenKeyboard",
+       pV = "controllerKeyboardVisible"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L228-L237` → after: `L843-L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L843-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/177.js#L843-L932) · [Before (L228-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/177.js#L228-L237)

```diff
-   9405: (FF, jF) => {
-     var pF = "trophy",
-       HF = [127942],
-       oF = "f091",
-       vF = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14 … [truncated]
-     jF.c = {
-       prefix: "fas",
-       iconName: pF,
-       icon: [512, 512, HF, oF, vF]
-     }, jF.e = jF.c
+   10531: (VV, XV, PV) => {
+     PV.d(XV, {
+       b: () => nV,
+       d: () => UV,
+       e: () => YV,
+       i: () => sV,
+       m: () => CV,
+       n: () => lV
+     });
+     var tV = PV(411),
+       pV = PV(70),
+       fV = PV(1728),
+       IV = PV(1338),
+       SV = PV(32),
+       gV = PV(42),
+       jV = PV(10522);
+ ... (74 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L239-L248` → after: `L934-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L934-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/177.js#L934-L960) · [Before (L239-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/177.js#L239-L248)

```diff
-   9415: (FF, jF) => {
-     var pF = "user",
-       HF = [128100, 62144, 62470, "user-alt", "user-large"],
-       oF = "f007",
-       vF = "M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z";
-     jF.d = {
-       prefix: "fas",
-       iconName: pF,
-       icon: [448, 512, HF, oF, vF]
-     }, jF.g = jF.d
+   10522: (VV, XV, PV) => {
+     PV.d(XV, {
+       e: () => fV,
+       f: () => tV,
+       j: () => pV
+     });
+     const tV = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
+     const pV = new class {
+         constructor() {
+           this.lastSendMs = -1 / 0
+         }
+         claim(VV) {
+           return !(VV - this.lastSendMs < 2e3) && (this.lastSendMs = VV, !0)
+         }
+         nextClaimMs() {
+           return this.lastSendMs + 2e3
+ ... (11 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L250-L252` → after: `L962-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L962-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/177.js#L962-L965) · [Before (L250-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/177.js#L250-L252)

```diff
-   9561: (FF, jF) => {
-     Object.defineProperty(jF, "__esModule", {
-       value: !0
+   10632: (VV, XV, PV) => {
+     PV.d(XV, {
+       d: () => SV,
+       g: () => gV
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L254-L262` → after: `L967-L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L967-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/177.js#L967-L1035) · [Before (L254-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/177.js#L254-L262)

```diff
-     var pF = "wifi",
-       HF = ["wifi-3", "wifi-strong"],
-       oF = "f1eb",
-       vF = "M288 96c-90.9 0-173.2 36-233.7 94.6-12.7 12.3-33 12-45.2-.7s-12-33 .7-45.2C81.7 74.9 179.9 32 288 32S494.3 74.9 566.3 144.7c12.7 12.3 13 32.6 .7 45.2s-32.6 13-45.2 .7C461.2 132 378.9 96 288 96zM240 432a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM168 326.2c-11.7 13.3-31.9 14.5 … [truncated]
-     jF.definition = {
-       prefix: "fas",
-       iconName: pF,
-       icon: [576, 512, HF, oF, vF]
-     }, jF.faWifi = jF.definition, jF.prefix = "fas", jF.iconName = pF, jF.width = 576, jF.height = 512, jF.ligatures = HF, jF.unicode = oF, jF.svgPathData = vF, jF.aliases = HF
+     var tV = PV(24),
+       pV = PV(1559),
+       fV = PV(112);
+     const IV = {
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

#### 14. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L264-L273` → after: `L1037-L1058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1037-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/177.js#L1037-L1058) · [Before (L264-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/177.js#L264-L273)

```diff
-   9576: (FF, jF) => {
-     var pF = "wrench",
-       HF = [128295],
-       oF = "f0ad",
-       vF = "M509.4 98.6c7.6-7.6 20.3-5.7 24.1 4.3 6.8 17.7 10.5 37 10.5 57.1 0 88.4-71.6 160-160 160-17.5 0-34.4-2.8-50.2-8L146.9 498.9c-28.1 28.1-73.7 28.1-101.8 0s-28.1-73.7 0-101.8L232 210.2c-5.2-15.8-8-32.6-8-50.2 0-88.4 71.6-160 160-160 20.1 0 39.4 3.7 57.1 10.5 10 3.8 11.8  … [truncated]
-     jF.b = {
-       prefix: "fas",
-       iconName: pF,
-       icon: [576, 512, HF, oF, vF]
-     }, jF.c = jF.b
+   10624: (VV, XV, PV) => {
+     PV.d(XV, {
+       e: () => pV,
+       i: () => IV,
+       m: () => SV,
+       n: () => gV
+     });
+     var tV = PV(32);
+     const pV = "touchSprintChanged";
+     let fV = !0;
+ 
+     function IV() {
+       return fV
+     }
+ 
+     function SV(VV) {
+ ... (6 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L275-L281` → after: `L1060-L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R1060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L1060-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/177.js#L1060-L1089) · [Before (L275-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/177.js#L275-L281)

```diff
-   9588: (FF, jF, pF) => {
-     var HF = pF(8284);
-     jF.e = {
-       prefix: HF.prefix,
-       iconName: HF.iconName,
-       icon: [HF.width, HF.height, HF.aliases, HF.unicode, HF.svgPathData]
-     }, jF.f = jF.e, HF.prefix, HF.iconName, HF.width, HF.height, HF.aliases, HF.unicode, HF.svgPathData, HF.aliases
+   10516: (VV, XV, PV) => {
+     function tV(VV, XV) {
+       return !VV.hidden && (XV || !VV.isRewardedAd)
+     }
+ 
+     function pV(VV) {
+       return "object" === typeof VV ? VV.option : VV
+     }
+ 
+     function fV(VV, XV) {
+       var PV;
+       if ("dropdown" === (null === (PV = VV.userInput) || void 0 === PV ? void 0 : PV.type) && "object" === typeof VV.userInput.dropdownOptions[0]) {
+         for (const PV of VV.userInput.dropdownOptions)
+           if (pV(PV) === XV) return "object" === typeof PV ? PV.cost : VV.cost;
+         console.error("Didn't find matching option for dropdown item. Item:", VV, "input:", XV)
+       }
+ ... (14 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/178.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/178.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L5-L14` → after: `L4-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L4-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/178.js#L4-L88) · [Before (L5-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/178.js#L5-L14)

```diff
-   38336: (FF, jF) => {
-     var pF = "anchor",
-       HF = [9875],
-       oF = "f13d",
-       vF = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
-     jF.e = {
-       prefix: "fas",
-       iconName: pF,
-       icon: [576, 512, HF, oF, vF]
-     }, jF.f = jF.e
+   39510: (VV, XV, PV) => {
+     PV.d(XV, {
+       d: () => wV,
+       g: () => nV,
+       i: () => bV,
+       m: () => cV
+     });
+     var tV = PV(36429),
+       pV = PV(3750),
+       fV = PV(3759),
+       IV = PV(10445),
+       SV = PV(1728),
+       gV = PV(70),
+       jV = PV(87),
+       ZV = PV(1452);
+ 
+ ... (69 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L16-L18` → after: `L90-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L90-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/178.js#L90-L93) · [Before (L16-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/178.js#L16-L18)

```diff
-   8284: (FF, jF) => {
-     Object.defineProperty(jF, "__esModule", {
-       value: !0
+   10445: (VV, XV, PV) => {
+     PV.d(XV, {
+       b: () => fV,
+       d: () => pV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L20-L28` → after: `L95-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L95-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/178.js#L95-L108) · [Before (L20-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/178.js#L20-L28)

```diff
-     var pF = "bolt",
-       HF = [9889, "zap"],
-       oF = "f0e7",
-       vF = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
-     jF.definition = {
-       prefix: "fas",
-       iconName: pF,
-       icon: [448, 512, HF, oF, vF]
-     }, jF.faBolt = jF.definition, jF.prefix = "fas", jF.iconName = pF, jF.width = 448, jF.height = 512, jF.ligatures = HF, jF.unicode = oF, jF.svgPathData = vF, jF.aliases = HF
+     let tV = null;
+     const pV = function(VV) {
+         const XV = {
+           cycle: VV,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return tV = XV, () => {
+           tV === XV && (tV = null)
+         }
+       },
+       fV = () => {
+         var VV;
+         return null !== (VV = tV) && void 0 !== VV && VV.canCycle() ? tV.cycle : null
+       }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L30-L39` → after: `L110-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L110-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/178.js#L110-L144) · [Before (L30-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/178.js#L30-L39)

```diff
-   8373: (FF, jF) => {
-     var pF = "circle",
-       HF = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       oF = "f111",
-       vF = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     jF.c = {
-       prefix: "fas",
-       iconName: pF,
-       icon: [512, 512, HF, oF, vF]
-     }, jF.e = jF.c
+   41632: (VV, XV, PV) => {
+     PV.d(XV, {
+       c: () => IV
+     });
+     var tV = PV(41625),
+       pV = PV(1452);
+     const fV = 1.5;
+ 
+     function IV(VV) {
+       let {
+         zoom: XV,
+         zoomInLabel: PV,
+         zoomOutLabel: IV
+       } = VV;
+       return (0, pV.jsxs)("div", {
+         className: "ClientGameMapZoomControls",
+ ... (19 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L41-L50` → after: `L146-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L146-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/178.js#L146-L168) · [Before (L41-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/178.js#L41-L50)

```diff
-   38345: (FF, jF) => {
-     var pF = "cloud",
-       HF = [9729],
-       oF = "f0c2",
-       vF = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
-     jF.b = {
-       prefix: "fas",
-       iconName: pF,
-       icon: [576, 512, HF, oF, vF]
-     }, jF.c = jF.b
+   41491: (VV, XV, PV) => {
+     function tV(VV, XV, PV) {
+       var tV;
+       const {
+         width: pV,
+         height: fV
+       } = PV, IV = null !== (tV = VV.text) && void 0 !== tV ? tV : VV, SV = (IV.x / 100 - .5) * pV, gV = (IV.y / 100 - .5) * fV, jV = pV / 2 - XV.x;
+       if (null !== VV.text && Math.abs(SV) <= jV && gV >= XV.top - fV / 2 && gV <= fV / 2 - XV.bottom) return {
+         x: IV.x,
+         y: IV.y
+       };
+       const ZV = Math.min(0 === SV ? 1 / 0 : jV / Math.abs(SV), gV > 0 ? (fV / 2 - XV.bottom) / gV : gV < 0 ? (XV.top - fV / 2) / gV : 1 / 0);
+       return !Number.isFinite(ZV) || ZV < 0 ? {
+         x: 50,
+         y: 50
+       } : {
+ ... (7 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L52-L61` → after: `L170-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L170-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/178.js#L170-L242) · [Before (L52-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/178.js#L52-L61)

```diff
-   38354: (FF, jF) => {
-     var pF = "club",
-       HF = [9827],
-       oF = "f327",
-       vF = "M380 160.1c2.6-10.2 4-21 4-32.1 0-70.7-57.3-128-128-128S128 57.3 128 128c0 11.1 1.4 21.8 4 32.1-1.3 0-2.7-.1-4-.1-70.7 0-128 57.3-128 128S57.3 416 128 416c38.2 0 72.5-16.8 96-43.3l0 75.3-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32s-14.3-32-32-3 … [truncated]
-     jF.b = {
-       prefix: "fas",
-       iconName: pF,
-       icon: [512, 512, HF, oF, vF]
-     }, jF.f = jF.b
+   41625: (VV, XV, PV) => {
+     PV.d(XV, {
+       b: () => pV,
+       d: () => tV,
+       h: () => gV,
+       j: () => ZV,
+       l: () => bV,
+       m: () => cV
+     });
+     const tV = {
+         zoom: 1,
+         x: 0,
+         y: 0
+       },
+       pV = 12,
+       fV = {
+ ... (57 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L63-L72` → after: `L244-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L244-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/178.js#L244-L263) · [Before (L63-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/178.js#L63-L72)

```diff
-   38361: (FF, jF) => {
-     var pF = "diamond",
-       HF = [9830],
-       oF = "f219",
-       vF = "M17 215L215 17C225.9 6.1 240.6 0 256 0s30.1 6.1 41 17L495 215c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41L297 495c-10.9 10.9-25.6 17-41 17s-30.1-6.1-41-17L17 297C6.1 286.1 0 271.4 0 256s6.1-30.1 17-41z";
-     jF.d = {
-       prefix: "fas",
-       iconName: pF,
-       icon: [512, 512, HF, oF, vF]
-     }, jF.h = jF.d
+   41524: (VV, XV, PV) => {
+     PV.d(XV, {
+       d: () => IV
+     });
+     var tV = PV(70),
+       pV = PV(41496),
+       fV = PV(1452);
+ 
+     function IV(VV) {
+       let {
+         icon: XV
+       } = VV;
+       const PV = (0, tV.useCallback)((VV => {
+         null === VV || void 0 === VV || VV.replaceChildren((0, pV.b)(XV))
+       }), [XV]);
+       return (0, fV.jsx)("span", {
+ ... (4 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L74-L83` → after: `L265-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L265-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/178.js#L265-L393) · [Before (L74-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/178.js#L74-L83)

```diff
-   8653: (FF, jF) => {
-     var pF = "flag",
-       HF = [127988, 61725],
-       oF = "f024",
-       vF = "M64 32C64 14.3 49.7 0 32 0S0 14.3 0 32L0 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-121.6 62.7-18.8c41.9-12.6 87.1-8.7 126.2 10.9 42.7 21.4 92.5 24 137.2 7.2l37.1-13.9c12.5-4.7 20.8-16.6 20.8-30l0-247.7c0-23-24.2-38-44.8-27.7l-11.8 5.9c-44.9 22.5-97.8 22.5-142.8 0-36.4- … [truncated]
-     jF.e = {
-       prefix: "fas",
-       iconName: pF,
-       icon: [448, 512, HF, oF, vF]
-     }, jF.h = jF.e
+   41496: (VV, XV, PV) => {
+     PV.d(XV, {
+       b: () => lV,
+       e: () => CV
+     });
+     const tV = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoAD8h2L8Cqz6T4IxLsVwyZwTb+CYAZ9imCI5Gx+cisEK73/7jYLRFcKtxqcIwzPE+BymgXwAABikVOyJwpyoAAAAAElFTkSuQmCC",
+       pV = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAUUlEQVR4nGNgIAP8x4FRwH8w+OqOim+LYyiGSLzQR8G/DipgKgy2Vvqfc+INmEZm4zQRphCniTA3wRXeFseuECQIwlfbmMEYxsfqc2KChyAAANDbei83hMJpAAAAAElFTkSuQmCC",
+       fV = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAVElEQVR4nGNgIAP8x4FRwH8QePfuFQq+dO44hmKwxOMHN1Hw4b3bMRW6unv/zznxBkwjs3GaCFOI00SYm2AKQWysCkGCILxm6TwwhvGx+pyY4CEIAG45h2BiJfmeAAAAAElFTkSuQmCC";
+     var IV = PV(41504);
+     const SV = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIAP8J0bs//M750GCKPg5Qgyh8OT2Vf870vxR8MntqzAVysnL/wcBmCIQAIlhVQjCMIUwPobCjAC7/+XZSSgYJIZVoZGWKlwRiI1NISwosGHSAAAPvV+9cOwRMQAAAABJRU5ErkJggg==";
+     var gV = PV(41508);
+     var jV = PV(41511);
+     var ZV = PV(41516);
+     const cV = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADwAAAA8CAYAAAA6/NlyAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAf0lEQVR4nO3VsQkEIRCG0ek/MbwWbMXk4u1kOBi4bWANhA0U3oM/9zOZCAAAAAAm8lf/Nza+1+NiNym4BKfgEjxOCR6Th7ZPX9rsI2I3Q/AluAnugvOU4Fw8M6vnKnaTgkvwEFyC8/TgtniWZovdpOAS3AR3we2UYAAAAI … [truncated]
+     PV(70);
+     const bV = PV.p + "static/media/quest_search.b4f00072d5f134fdf189ecb8a48edc99.svg";
+ ... (113 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L85-L94` → after: `L395-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L395-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/178.js#L395-L414) · [Before (L85-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/178.js#L85-L94)

```diff
-   8791: (FF, jF) => {
-     var pF = "heart",
-       HF = [128153, 128154, 128155, 128156, 128420, 129293, 129294, 129505, 9829, 10084, 61578],
-       oF = "f004",
-       vF = "M241 87.1l15 20.7 15-20.7C296 52.5 336.2 32 378.9 32 452.4 32 512 91.6 512 165.1l0 2.6c0 112.2-139.9 242.5-212.9 298.2-12.4 9.4-27.6 14.1-43.1 14.1s-30.8-4.6-43.1-14.1C139.9 410.2 0 279.9 0 167.7l0-2.6C0 91.6 59.6 32 133.1 32 175.8 32 216 52.5 241 87.1z";
-     jF.b = {
-       prefix: "fas",
-       iconName: pF,
-       icon: [512, 512, HF, oF, vF]
-     }, jF.f = jF.b
+   41639: (VV, XV, PV) => {
+     PV.d(XV, {
+       d: () => fV
+     });
+     var tV = PV(4349),
+       pV = PV(1338);
+ 
+     function fV(VV, XV, PV) {
+       const {
+         t: fV
+       } = (0, pV.F)();
+       (0, tV.b)(15e3, PV);
+       const IV = Math.ceil((XV - Date.now()) / 6e4);
+       return IV <= 0 ? fV(VV.rotatesSoon) : IV < 60 ? fV(VV.rotatesMinutes, {
+         minutes: String(IV)
+       }) : fV(VV.rotatesHours, {
+ ... (4 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L96-L105` → after: `L416-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L416-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/178.js#L416-L424) · [Before (L96-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/178.js#L96-L105)

```diff
-   38368: (FF, jF) => {
-     var pF = "hexagon",
-       HF = [11043],
-       oF = "f312",
-       vF = "M33.5 220.3c-12.7 22.2-12.7 49.4 0 71.5l96.2 168.1c12.8 22.4 36.7 36.2 62.5 36.2l191.6 0c25.8 0 49.7-13.8 62.5-36.2l96.2-168.1c12.7-22.2 12.7-49.4 0-71.5L446.3 52.2C433.5 29.8 409.6 16 383.8 16L192.2 16c-25.8 0-49.7 13.8-62.5 36.2L33.5 220.3z";
-     jF.b = {
-       prefix: "fas",
-       iconName: pF,
-       icon: [576, 512, HF, oF, vF]
-     }, jF.c = jF.b
+   41641: (VV, XV, PV) => {
+     PV.d(XV, {
+       e: () => pV
+     });
+     var tV = PV(39215);
+ 
+     function pV(VV, XV) {
+       VV.playSound(XV, (0, tV.g)("rpgHandleSmallLeather"), 1, 1), VV.playSound(XV, "chestOpen", .6, 1)
+     }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L107-L116` → after: `L426-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L426-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/178.js#L426-L504) · [Before (L107-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/178.js#L107-L116)

```diff
-   9009: (FF, jF) => {
-     var pF = "moon",
-       HF = [127769, 9214],
-       oF = "f186",
-       vF = "M256 0C114.6 0 0 114.6 0 256S114.6 512 256 512c68.8 0 131.3-27.2 177.3-71.4 7.3-7 9.4-17.9 5.3-27.1s-13.7-14.9-23.8-14.1c-4.9 .4-9.8 .6-14.8 .6-101.6 0-184-82.4-184-184 0-72.1 41.5-134.6 102.1-164.8 9.1-4.5 14.3-14.3 13.1-24.4S322.6 8.5 312.7 6.3C294.4 2.2 275.4 0 256 … [truncated]
-     jF.c = {
-       prefix: "fas",
-       iconName: pF,
-       icon: [512, 512, HF, oF, vF]
-     }, jF.f = jF.c
+   41617: (VV, XV, PV) => {
+     PV.d(XV, {
+       e: () => SV
+     });
+     var tV = PV(70),
+       pV = PV(41625);
+     const fV = 4,
+       IV = .0015;
+ 
+     function SV(VV, XV, PV, SV) {
+       const [gV, jV] = (0, tV.useState)(pV.d);
+       (0, tV.useEffect)((() => {
+         jV(pV.d)
+       }), [PV]), (0, tV.useEffect)((() => {
+         const PV = VV.current;
+         if (!XV || !PV) return;
+ ... (63 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L118-L120` → after: `L506-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L506-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/178.js#L506-L509) · [Before (L118-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/178.js#L118-L120)

```diff
-   8123: (FF, jF) => {
-     Object.defineProperty(jF, "__esModule", {
-       value: !0
+   36489: (VV, XV, PV) => {
+     PV.d(XV, {
+       b: () => pV,
+       c: () => IV
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L122-L129` → after: `L511-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L511-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/178.js#L511-L752) · [Before (L122-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/178.js#L122-L129)

```diff
-     var pF = "plus",
-       HF = [10133, 61543, "add"],
-       oF = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
-     jF.definition = {
-       prefix: "fas",
-       iconName: pF,
-       icon: [448, 512, HF, "2b", oF]
-     }, jF.faPlus = jF.definition, jF.prefix = "fas", jF.iconName = pF, jF.width = 448, jF.height = 512, jF.ligatures = HF, jF.unicode = "2b", jF.svgPathData = oF, jF.aliases = HF
+     const tV = [{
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

#### 14. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L131-L140` → after: `L754-L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L754-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/178.js#L754-L755) · [Before (L131-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/178.js#L131-L140)

```diff
-   9284: (FF, jF) => {
-     var pF = "snowflake",
-       HF = [10052, 10054],
-       oF = "f2dc",
-       vF = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
-     jF.c = {
-       prefix: "fas",
-       iconName: pF,
-       icon: [512, 512, HF, oF, vF]
-     }, jF.f = jF.c
+   20396: VV => {
+     VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAFT2lUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNS41LjAiPgog … [truncated]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L142-L151` → after: `L757-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L757-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/178.js#L757-L758) · [Before (L142-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/178.js#L142-L151)

```diff
-   38371: (FF, jF) => {
-     var pF = "spade",
-       HF = [9824],
-       oF = "f2f4",
-       vF = "M220.6 14.9C230.1 5.3 243 0 256.5 0s26.4 5.3 35.9 14.9L475 197.5c50 50 50 131 0 181s-131 50-181 0l-5.5-5.5 0 75 32 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-128 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l32 0 0-75-5.5 5.5c-50 50-131 50-181 0s-50-131 0-181L220.6 14.9z";
-     jF.d = {
-       prefix: "fas",
-       iconName: pF,
-       icon: [512, 512, HF, oF, vF]
-     }, jF.e = jF.d
+   22460: VV => {
+     VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAABgWlDQ1BzUkdCIElFQzYxOTY2LTIuMQAAKJF1kc8rRFEUxz9miMYIsbCweGlYDflREymLmRgKizHKYPPmmTejZsbrvZFkq2wVJTZ+LfgL2CprpYiUbFkTG/ScZ6Zmkjm3c8/nfu89p3vPBVc0rWWsym7IZHNmJBxUZmKzSvUzNbTSyCAeVbOMiamRKGXt444K … [truncated]
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L153-L162` → after: `L760-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L760-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/178.js#L760-L761) · [Before (L153-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/178.js#L153-L162)

```diff
-   38380: (FF, jF) => {
-     var pF = "square",
-       HF = [9632, 9723, 9724, 61590],
-       oF = "f0c8",
-       vF = "M64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32z";
-     jF.c = {
-       prefix: "fas",
-       iconName: pF,
-       icon: [448, 512, HF, oF, vF]
-     }, jF.e = jF.c
+   24846: VV => {
+     VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGtJREFUGJVjYKAC+A/FDAwMDAxMuBR9fr6D4esduAasCv9/fr6D4cX7yyiC6Ar/f36+g4GBgYFBQlAXp0K4InTTGBgYGBjRrYOZxPTVg4FbBUUNROHXO6iYgYHhv3eYEHafImMXfz6siggCADC+M1RlDaxOAAAAAElFTkSuQmCC"
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L164-L173` → after: `L763-L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L763-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/178.js#L763-L764) · [Before (L164-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/178.js#L164-L173)

```diff
-   9315: (FF, jF) => {
-     var pF = "star",
-       HF = [11088, 61446],
-       oF = "f005",
-       vF = "M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 1 … [truncated]
-     jF.b = {
-       prefix: "fas",
-       iconName: pF,
-       icon: [576, 512, HF, oF, vF]
-     }, jF.c = jF.b
+   26417: VV => {
+     VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAE9JREFUGJVjYCASMKLx/+OSR1b4/z9PMqqqL3OxGcbwHxl3MXj9/8+T/B+LLQgNNVHm/6E24FT4f2qRG9xUXAqRFTHgUoiuCNnNWD1COQAAFWcvZJ927BwAAAAASUVORK5CYII="
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L175-L183` → after: `L766-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L766-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/178.js#L766-L767) · [Before (L175-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/178.js#L175-L183)

```diff
-   38382: (FF, jF) => {
-     var pF = [9728],
-       HF = "f185",
-       oF = "M288-32c8.4 0 16.3 4.4 20.6 11.7L364.1 72.3 468.9 46c8.2-2 16.9 .4 22.8 6.3S500 67 498 75.1l-26.3 104.7 92.7 55.5c7.2 4.3 11.7 12.2 11.7 20.6s-4.4 16.3-11.7 20.6L471.7 332.1 498 436.8c2 8.2-.4 16.9-6.3 22.8S477 468 468.9 466l-104.7-26.3-55.5 92.7c-4.3 7.2-12.2 11.7-20 … [truncated]
-     jF.b = {
-       prefix: "fas",
-       iconName: "sun",
-       icon: [576, 512, pF, HF, oF]
-     }, jF.e = jF.b
+   28148: VV => {
+     VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAH1JREFUGJVjYKAC+A/FDAwMDAxMuBSdyDdkWLzBGKYBq8L/J+wNGR4se4IiiK7w/wl7QwYGBgYGBS0ZnArhih5cQzUNWeH/E/mGcAUKWjIMtwuZGGIDzjIwMDAwwgkGBob/UIfDQWzAWQbvMCHGraveYXoCGbv482HxJxEAAJssJtLE … [truncated]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L185-L194` → after: `L769-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L769-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/178.js#L769-L770) · [Before (L185-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/178.js#L185-L194)

```diff
-   38384: (FF, jF) => {
-     var pF = "triangle",
-       HF = [9650],
-       oF = "f2ec",
-       vF = "M291.2 21C284.2 8.1 270.7 0 256 0s-28.2 8.1-35.2 21L4.8 421c-6.7 12.4-6.4 27.4 .8 39.5S25.9 480 40 480l432 0c14.1 0 27.1-7.4 34.4-19.5s7.5-27.1 .8-39.5L291.2 21z";
-     jF.e = {
-       prefix: "fas",
-       iconName: pF,
-       icon: [512, 512, HF, oF, vF]
-     }, jF.f = jF.e
+   28163: VV => {
+     VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAItJREFUGJVjYKAA/Ifh3nJb/Arv7E79X+Mp+p+BgeH/1EYX7Ir299n8v7M79f/+PhuYyQwMDAwMTOgqZXU1GR5fvs4gq6vJcGd3KswpDCzoCmGKHl++zrB3901UybBACwYGBob/NZ6icLfBMFSOgRHJbQwMDAwMjkVHGMICLRiRDVq1 … [truncated]
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L196-L291` → after: `L772-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L772-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/178.js#L772-L773) · [Before (L196-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/178.js#L196-L291)

```diff
-   38923: (FF, jF) => {
-     function pF(FF) {
-       if (FF && "object" === typeof FF) {
-         var jF = FF.which || FF.keyCode || FF.charCode;
-         jF && (FF = jF)
-       }
-       if ("number" === typeof FF) return WF[FF];
-       var pF, vF = String(FF);
-       return (pF = HF[vF.toLowerCase()]) ? pF : (pF = oF[vF.toLowerCase()]) || (1 === vF.length ? vF.charCodeAt(0) : void 0)
-     }
-     pF.isEventKey = function(FF, jF) {
-       if (FF && "object" === typeof FF) {
-         var pF = FF.which || FF.keyCode || FF.charCode;
-         if (null === pF || void 0 === pF) return !1;
-         if ("string" === typeof jF) {
-           var vF;
- ... (80 more removed lines; see GitHub link above)
+   41504: VV => {
+     VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAASElEQVR4nGNgIAP8x4FRwP9sF+X/XVEGKDjbRRlDMVjww44uFHyyKw5TIUjC2n4BXBGIjVMh0SaSpHBBkC0Y41IIVkxM8BAEAGLKe3rsiWx2AAAAAElFTkSuQmCC"
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L293-L317` → after: `L775-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L775-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/178.js#L775-L776) · [Before (L293-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/178.js#L293-L317)

```diff
-   39052: (FF, jF, pF) => {
-     pF.d(jF, {
-       b: () => WF
-     });
-     var HF = pF(51);
-     const oF = HF.useLayoutEffect;
-     const vF = function(FF) {
-       var jF = (0, HF.useRef)(FF);
-       return oF((function() {
-         jF.current = FF
-       })), jF
-     };
-     var WF = function(FF) {
-       var jF = vF(FF);
-       (0, HF.useEffect)((function() {
-         var FF = function(FF) {
- ... (9 more removed lines; see GitHub link above)
+   41508: VV => {
+     VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L319-L432` → after: `L778-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L778-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/178.js#L778-L782) · [Before (L319-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/178.js#L319-L432)

```diff
-   38971: FF => {
-     var jF, pF = "undefined" !== typeof window ? window.navigator.userAgent : "",
-       HF = /OS X/.test(pF),
-       oF = /Opera/.test(pF),
-       vF = !/like Gecko/.test(pF) && !oF,
-       WF = FF.exports = {
-         0: HF ? "<menu>" : "<UNK>",
-         1: "<mouse 1>",
-         2: "<mouse 2>",
-         3: "<break>",
-         4: "<mouse 3>",
-         5: "<mouse 4>",
-         6: "<mouse 5>",
-         8: "<backspace>",
-         9: "<tab>",
-         12: "<clear>",
- ... (98 more removed lines; see GitHub link above)
+   41511: VV => {
+     VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
+   },
+   41516: VV => {
+     VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAT0lEQVR4nGNgIAP8h2JcfDD4X2lg/D9RRhQmCWbnq6piKAYrRMf52BSCTHAU54QrArGRbEA18ev3X3CFIDZOq2GmwkzDqxAdY/U5DkwaAACgalVtqFSm5wAAAABJRU5ErkJggg=="
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/179.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/179.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L4-L84` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/179.js#L4) · [Before (L4-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/179.js#L4-L84)

```diff
-   9405: (FF, jF) => {
-     var pF = "trophy",
-       HF = [127942],
-       oF = "f091",
-       vF = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14 … [truncated]
-     jF.c = {
-       prefix: "fas",
-       iconName: pF,
-       icon: [512, 512, HF, oF, vF]
-     }, jF.e = jF.c
-   },
-   42157: (FF, jF, pF) => {
-     FF.exports = oF;
-     var HF = pF(375);
- 
-     function oF(FF, jF) {
- ... (65 more removed lines; see GitHub link above)
+   39510: (VV, XV, PV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L86-L87` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/179.js#L6-L9) · [Before (L86-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/179.js#L86-L87)

```diff
-       c: () => tF,
-       e: () => vF
+       d: () => wV,
+       g: () => nV,
+       i: () => bV,
+       m: () => cV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L89-L94` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/179.js#L11-L18) · [Before (L89-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/179.js#L89-L94)

```diff
-     var HF = pF(2939);
-     let oF = null;
- 
-     function vF(FF) {
-       return null !== oF && FF === oF
-     }
+     var tV = PV(36429),
+       pV = PV(3750),
+       fV = PV(3759),
+       IV = PV(10445),
+       SV = PV(1728),
+       gV = PV(70),
+       jV = PV(87),
+       ZV = PV(1452);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L97-L148` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/179.js#L21-L24) · [Before (L97-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/179.js#L97-L148)

```diff
-       this.O4 = !1, this.stopPropagation = !1, this.A4 = !1, this.disabled = !1
-     }
-     class tF {
-       constructor(FF, jF) {
-         this.version = "0.7.0";
-         var pF = Object.assign({}, new WF, jF || {});
-         this.element = FF || document, this.O4 = !!pF.O4, this.stopPropagation = !!pF.stopPropagation, this.A4 = !!pF.A4, this.disabled = !!pF.disabled, this.filterEvents = (FF, jF) => !0, this.ignoreEvent = FF => !1, this.down = new HF.EventEmitter, this.up = new HF.EventEmitter … [truncated]
-           dx: 0,
-           dy: 0,
-           KHF: 0,
-           zHF: 0,
-           qHF: 0
-         }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
-           lastX: 0,
-           lastY: 0,
-           currID: null
- ... (36 more removed lines; see GitHub link above)
+       var VV;
+       return (0, SV.j)(pV.f, (0, pV.C)()), (0, ZV.jsx)(ZV.Fragment, {
+         children: null === (VV = (0, pV.C)()) || void 0 === VV ? void 0 : VV.content
+       })
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L152-L158` → after: `L28-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L28-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/179.js#L28-L41) · [Before (L152-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/179.js#L152-L158)

```diff
-       window.addEventListener("keydown", ZF.bind(null, FF, !0), !1), window.addEventListener("keyup", ZF.bind(null, FF, !1), !1);
-       var jF = {
-         passive: !0
-       };
-       FF.element.addEventListener("touchstart", iF.bind(void 0, FF), {
-         passive: !1
-       }), FF.element.addEventListener("touchend", sF.bind(void 0, FF), jF), FF.element.addEventListener("mousedown", yF.bind(null, FF, !0), jF), window.document.addEventListener("mouseup", yF.bind(null, FF, !1), jF), FF.element.addEventListener("touchmove", JF.bind(null, FF), jF) … [truncated]
+       var XV;
+       let {
+         show: PV
+       } = VV;
+       (0, SV.j)(pV.f, (0, pV.C)());
+       const jV = null === (XV = (0, pV.C)()) || void 0 === XV ? void 0 : XV.menu;
+       return (0, gV.useEffect)((() => {
+         var VV;
+         PV || (null === jV || void 0 === jV || null === (VV = jV.onClose) || void 0 === VV || VV.call(jV), (0, fV.p)())
+       }), [PV, jV]), (0, gV.useEffect)((() => PV ? (0, IV.d)(fV.v, fV.g) : void 0), [PV]), (0, ZV.jsx)(tV.b, {
+         showing: PV,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === jV || void 0 === jV ? void 0 : jV.content
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L160-L162` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/179.js#L43-L44) · [Before (L160-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/179.js#L160-L162)

```diff
-     var CF = 0,
-       qF = 0,
-       gF = null;
+     const kV = new Map,
+       LV = new Set;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L165` → after: `L47-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/179.js#L47-L48) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/179.js#L165)

```diff
-       jF.preventDefault(), lF(jF)
+       XV ? kV.set(VV, XV) : kV.delete(VV);
+       for (const PV of LV) PV()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L169-L268` → after: `L52-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L52-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/179.js#L52-L65) · [Before (L169-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/179.js#L169-L268)

```diff
-       let jF = !1;
-       for (let pF = 0; pF < FF.touches.length; ++pF)
-         if (FF.touches[pF].identifier === gF) {
-           jF = !0;
-           break
-         } if (!jF) {
-         const jF = FF.changedTouches[0];
-         CF = jF.clientX, qF = jF.clientY, gF = jF.identifier
-       }
-     }
- 
-     function sF(FF, jF) {
-       for (var pF = jF.changedTouches, HF = 0; HF < pF.length; ++HF) pF[HF].identifier === gF && (gF = null)
-     }
- 
-     function ZF(FF, jF, pF) {
- ... (84 more removed lines; see GitHub link above)
+       let {
+         placement: XV = "bottom"
+       } = VV;
+       const PV = (0, gV.useRef)(null);
+       return (0, gV.useLayoutEffect)((() => {
+         const VV = PV.current;
+         return TV(XV, VV), () => {
+           kV.get(XV) === VV && TV(XV, null)
+         }
+       }), [XV]), (0, ZV.jsx)("div", {
+         ref: PV,
+         id: `clientGameHud-${XV}`,
+         style: {
+           display: "contents"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L270-L399` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/179.js#L67) · [Before (L270-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/179.js#L270-L399)

```diff
-       }() && (clearTimeout(FF._blurRelease), FF._blurRelease = setTimeout((function() {
-         if (!document.hasFocus())
-           for (var jF in FF._modifiersHeldThroughBlur = {}, FF._keyStates) FF._keyStates[jF] && !/^Mouse\d/.test(jF) && XF(FF, jF)
-       }), 0))
-     }
- 
-     function YF(FF, jF) {
-       var pF = FF._modifiersHeldThroughBlur;
-       if (pF && jF.isTrusted && document.hasFocus())
-         for (var HF in pF) delete pF[HF], FF._keyStates[HF] && HF !== jF.code && (bF(jF, HF) || XF(FF, HF))
-     }
- 
-     function XF(FF, jF) {
-       const pF = {
-           code: jF,
-           preventDefault: () => {},
- ... (114 more removed lines; see GitHub link above)
+       })
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L405-L580` → after: `L71-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L71-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/179.js#L71-L87) · [Before (L405-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/179.js#L405-L580)

```diff
-       for (var jF = FF._data, pF = 1e3 / FF.NZ, HF = jF.nowObject.now() + WF, oF = 0; jF.nowObject.now() >= jF.lastTickStarted + pF && jF.nowObject.now() < HF && ++oF <= vF;) FF.mJ(pF), jF.lastTickStarted += pF;
-       var tF = 5 * (pF + 5),
-         KF = jF.nowObject.now();
-       if (KF - jF.lastTickStarted > tF)
-         for (; KF >= jF.lastTickStarted + pF;) jF.lastTickStarted += pF
-     }
-   },
-   41391: (FF, jF, pF) => {
-     function HF(FF, jF, pF, HF, oF) {
-       var vF = {};
-       return Object.keys(HF).forEach((function(FF) {
-         vF[FF] = HF[FF]
-       })), vF.enumerable = !!vF.enumerable, vF.configurable = !!vF.configurable, ("value" in vF || vF.initializer) && (vF.writable = !0), vF = pF.slice().reverse().reduce((function(pF, HF) {
-         return HF(FF, jF, pF) || pF
-       }), vF), oF && void 0 !== vF.initializer && (vF.value = vF.initializer ? vF.initializer.call(oF) : void 0, vF.initializer = void 0), void 0 === vF.initializer && (Object.defineProperty(FF, jF, vF), vF = null), vF
-     }
- ... (160 more removed lines; see GitHub link above)
+       let {
+         children: XV,
+         placement: PV = "bottom"
+       } = VV;
+       const [tV, pV] = (0, gV.useState)((() => {
+         var VV;
+         return null !== (VV = kV.get(PV)) && void 0 !== VV ? VV : null
+       }));
+       return (0, gV.useEffect)((() => {
+         const VV = () => {
+           var VV;
+           pV(null !== (VV = kV.get(PV)) && void 0 !== VV ? VV : null)
+         };
+         return LV.add(VV), VV(), () => {
+           LV.delete(VV)
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L596` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/179.js#L90) · [Before (L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/179.js#L596)

```diff
-   41129: (FF, jF, pF) => {
+   36429: (VV, XV, PV) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L600-L643` → after: `L94-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L94-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/179.js#L94-L106) · [Before (L600-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/179.js#L600-L643)

```diff
-     var HF = pF(39410),
-       oF = pF(39433),
-       vF = pF(41087);
-     class WF {
-       constructor() {
-         this.direction1 = new HF.q(0, 1, 0), this.direction2 = new HF.q(0, 1, 0), this.minEmitBox = new HF.q(-.5, -.5, -.5), this.maxEmitBox = new HF.q(.5, .5, .5)
-       }
-       startDirectionFunction(FF, jF, pF, vF) {
-         const WF = (0, oF.RandomRange)(this.direction1.x, this.direction2.x),
-           tF = (0, oF.RandomRange)(this.direction1.y, this.direction2.y),
-           KF = (0, oF.RandomRange)(this.direction1.z, this.direction2.z);
-         if (vF) return jF.x = WF, jF.y = tF, void(jF.z = KF);
-         HF.q.TransformNormalFromFloatsToRef(WF, tF, KF, FF, jF)
-       }
-       startPositionFunction(FF, jF, pF, vF) {
-         const WF = (0, oF.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
- ... (28 more removed lines; see GitHub link above)
+     var tV = PV(5852),
+       pV = PV(5858);
+ 
+     function fV(VV) {
+       let {
+         children: XV,
+         showing: PV,
+         globallyUniqueKey: fV,
+         alwaysMountChildren: IV = !1,
+         doGameplayStartStopOnShow: SV = !0,
+         keepsMovement: gV = !1
+       } = VV;
+       return (0, pV.b)(!0, PV, fV, gV), (0, tV.c)(SV, PV), PV || IV ? XV : null
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L646` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/179.js#L109) · [Before (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/179.js#L646)

```diff
-   41080: (FF, jF, pF) => {
+   10445: (VV, XV, PV) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L648` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/179.js#L111) · [Before (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/179.js#L648)

```diff
-       c: () => tF,
+       b: () => fV,
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L651-L737` → after: `L114-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L114-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/179.js#L114-L126) · [Before (L651-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/179.js#L651-L737)

```diff
-     var HF = pF(39410),
-       oF = pF(39433),
-       vF = pF(41087);
-     class WF {
-       constructor() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
-           jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
-           oF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         this.radius = FF, this.height = jF, this.radiusRange = pF, this.directionRandomizer = oF, this._tempVector = HF.q.Zero()
-       }
-       startDirectionFunction(FF, jF, pF, vF, WF) {
-         pF.position.subtractToRef(FF.getTranslation(), this._tempVector), this._tempVector.normalize(), HF.q.TransformNormalToRef(this._tempVector, WF, this._tempVector);
-         const tF = (0, oF.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
-         let KF = Math.atan2(this._tempVector.x, this._tempVector.z);
-         KF += (0, oF.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = tF, this._tempVector.x = Math.sin(KF), this._tempVector.z = Math.cos(KF), this._tempVector.normalize(), vF ? jF.wT(this._tempVector) : HF.q.TransformNormalFromFloatsToRef … [truncated]
- ... (71 more removed lines; see GitHub link above)
+     let tV = null;
+     const pV = function(VV) {
+         const XV = {
+           cycle: VV,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return tV = XV, () => {
+           tV === XV && (tV = null)
+         }
+       },
+       fV = () => {
+         var VV;
+         return null !== (VV = tV) && void 0 !== VV && VV.canCycle() ? tV.cycle : null
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L741-L743` → after: `L129-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/179.js#L129-L131) · [Before (L741-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/179.js#L741-L743)

```diff
-   41207: (FF, jF, pF) => {
-     pF.d(jF, {
-       e: () => qF
+   55507: (VV, XV, PV) => {
+     PV.r(XV), PV.d(XV, {
+       Smp2OnboardingUi: () => TV
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L745-L770` → after: `L133-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L133-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/179.js#L133-L157) · [Before (L745-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/179.js#L745-L770)

```diff
-     const HF = .5 * (Math.sqrt(3) - 1),
-       oF = (3 - Math.sqrt(3)) / 6,
-       vF = 1 / 3,
-       WF = 1 / 6,
-       tF = (Math.sqrt(5) - 1) / 4,
-       KF = (5 - Math.sqrt(5)) / 20,
-       zF = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
-       CF = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0,  … [truncated]
-     const qF = class {
-       constructor() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
-         const jF = "function" == typeof FF ? FF : function(FF) {
-           let jF = 0,
-             pF = 0,
-             HF = 0,
-             oF = 1;
- ... (10 more removed lines; see GitHub link above)
+     var tV = PV(70),
+       pV = PV(1250),
+       fV = PV.n(pV),
+       IV = PV(42334),
+       SV = PV(32),
+       gV = PV(39510),
+       jV = PV(3468),
+       ZV = PV(2288),
+       cV = PV(4036),
+       bV = PV(24),
+       kV = PV(42327),
+       LV = PV(1452);
+ 
+     function TV(VV) {
+       let {
+         store: XV
+ ... (9 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L772-L963` → after: `L159-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L159-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/179.js#L159-L242) · [Before (L772-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/179.js#L772-L963)

```diff
-           }();
-           jF = vF(" "), pF = vF(" "), HF = vF(" "), jF -= vF(FF), jF < 0 && (jF += 1);
-           pF -= vF(FF), pF < 0 && (pF += 1);
-           HF -= vF(FF), HF < 0 && (HF += 1);
-           return function() {
-             const FF = 2091639 * jF + 2.3283064365386963e-10 * oF;
-             return jF = pF, pF = HF, HF = FF - (oF = 0 | FF)
-           }
-         }(FF);
-         this.p = function(FF) {
-           const jF = new Uint8Array(256);
-           for (let pF = 0; pF < 256; pF++) jF[pF] = pF;
-           for (let pF = 0; pF < 255; pF++) {
-             const HF = pF + ~~(FF() * (256 - pF)),
-               oF = jF[pF];
-             jF[pF] = jF[HF], jF[HF] = oF
- ... (176 more removed lines; see GitHub link above)
+           }), [VV]), XV
+         }(XV),
+         pV = (0, cV.c)(),
+         {
+           openInGameMenuName: fV,
+           openEverythingMenuName: IV
+         } = (0, bV.k)(["openInGameMenuName", "openEverythingMenuName"]),
+         TV = !pV && null === fV && null === IV;
+       (0, tV.useEffect)((() => {
+         XV.setShowing(TV)
+       }), [XV, TV]);
+       const nV = Boolean(PV.path);
+       return (0, tV.useEffect)((() => {
+         if (nV) return (0, jV.h)()
+       }), [nV]), TV ? (0, LV.jsxs)(LV.Fragment, {
+         children: [PV.path && (0, LV.jsx)(gV.g, {
+ ... (68 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/180.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/180.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/180.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/180.js#L4)

```diff
-   10415: (FF, jF, pF) => {
+   10507: (VV, XV, PV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/180.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/180.js#L6)

```diff
-       b: () => tF
+       d: () => IV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L8-L32` → after: `L8-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/180.js#L8-L22) · [Before (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/180.js#L8-L32)

```diff
-     var HF = pF(20),
-       oF = pF(1314),
-       vF = pF(6274),
-       WF = pF(1429);
- 
-     function tF(FF) {
-       let {
-         note: jF
-       } = FF;
-       const {
-         t: pF
-       } = (0, oF.C)(), {
-         clientEscMenuOptions: tF
-       } = (0, HF.p)(["clientEscMenuOptions"]);
-       return (0, WF.jsx)(vF.e, {
-         label: pF("touchSettings:actionButtons"),
- ... (9 more removed lines; see GitHub link above)
+     var tV = PV(10516),
+       pV = PV(674),
+       fV = PV(146);
+ 
+     function IV(VV) {
+       var XV, PV;
+       if ((0, pV.K)(VV)) return !0;
+       const IV = null !== (XV = null === (PV = fV.siteUsedData[fV.siteUsed]) || void 0 === PV ? void 0 : PV.adConfig.showRewardedAds) && void 0 !== XV && XV;
+       for (const pV in VV) {
+         const XV = VV[pV];
+         if (null !== XV && void 0 !== XV && XV.items)
+           for (const VV in XV.items)
+             if ((0, tV.i)(XV.items[VV], IV)) return !1
+       }
+       return !0
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L35-L38` → after: `L25-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L25-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/180.js#L25-L29) · [Before (L35-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/180.js#L35-L38)

```diff
-   10402: (FF, jF, pF) => {
-     pF.d(jF, {
-       b: () => Ap,
-       c: () => Bp
+   65825: (VV, XV, PV) => {
+     PV.r(XV), PV.d(XV, {
+       getClientGameLeaderboardKey: () => tV.s,
+       getClientGameMapKey: () => tV.w,
+       shopIsEmpty: () => pV.d
```
