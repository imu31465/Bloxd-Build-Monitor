# Changed — Bundle Modifications Report (Part 030 / 085)

- **Updated at**: `2026-12-09T00:35 JST`
- **Part**: `30 / 85` (**288** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 029](part-029.md) · [Part 031 →](part-031.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/667.js` (c6caxy.bad429cd → i61msn.7a9e44af · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/667.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee)

#### 8. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L61-L100` → after: `L106-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L106-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/667.js#L106-L138) · [Before (L61-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/667.js#L61-L100)

```diff
-       static ConvertCubeMapTextureToSphericalPolynomial(bb) {
-         if (!bb.isCube) return null;
-         bb.N_()?.MG().flushFramebuffer();
-         const Lb = bb.getSize().width,
-           Qb = bb._sphericalPolynomialTargetSize,
-           Yb = Qb > 0 ? this._NearestPow2Floor(Qb) : 0,
-           Vb = !bb.noMipmap && !0 === bb._texture?.generateMipMaps,
-           Hb = Yb > 0 && Yb < Lb && Vb,
-           Sb = Hb ? Math.max(0, Math.round(Math.log2(Lb / Yb))) : 0,
-           rb = Hb ? Math.max(1, Math.floor(Lb / Math.pow(2, Sb))) : Lb,
-           fb = bb.readPixels(0, Sb, void 0, !1),
-           mb = bb.readPixels(1, Sb, void 0, !1);
-         let Ab, Fb;
-         bb.isRenderTarget ? (Ab = bb.readPixels(3, Sb, void 0, !1), Fb = bb.readPixels(2, Sb, void 0, !1)) : (Ab = bb.readPixels(2, Sb, void 0, !1), Fb = bb.readPixels(3, Sb, void 0, !1));
-         const wb = bb.readPixels(4, Sb, void 0, !1),
-           Xb = bb.readPixels(5, Sb, void 0, !1),
- ... (24 more removed lines; see GitHub link above)
+     }
+     var jP = 0;
+ 
+     function vP(PP, JP) {
+       return -1 !== PP._renderingContexts.indexOf(JP)
+     }
+ 
+     function yP(PP, JP) {
+       return -1 === PP._renderingContexts.indexOf(JP) && (PP._renderingContexts.push(JP), !0)
+     }
+     var zP = null;
+     var pP = ["float32-filterable", "texture-compression-astc", "texture-compression-bc", "texture-compression-etc2", "texture-compression-unaligned", "timestamp-query", "primitive-index"];
+     async function xP(PP, JP) {
+       const sP = await navigator.gpu.requestAdapter({
+         powerPreference: "high-performance",
+         ...zP ? zP() : {}
+ ... (17 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L102-L103` → after: `L140-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L140-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/667.js#L140-L149) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/667.js#L102-L103)

```diff
-       static _AreaElement(bb, Lb) {
-         return Math.atan2(bb * Lb, Math.sqrt(bb * bb + Lb * Lb + 1))
+       let vP, yP, xP, LP;
+       if (jP) {
+         const [{
+           wrapRenderableForFO: PP,
+           lightFoVersion: JP,
+           applyLightFoOffset: AP
+         }, {
+           makePackMeshWorld: fP
+         }] = await Promise.all([RP.e(720).then((() => RP(68335))), RP.e(721).then((() => RP(68339)))]);
+         vP = PP, yP = fP, xP = JP, LP = AP
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L105-L142` → after: `L151-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L151-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/667.js#L151-L209) · [Before (L105-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/667.js#L105-L142)

```diff
-       static _DownsampleFace(bb, Lb, Qb, Yb) {
-         const Vb = bb instanceof Float32Array ? bb : Float32Array.from(bb),
-           Hb = Qb * Qb * Yb,
-           Sb = new Float32Array(Hb),
-           rb = Lb / Qb,
-           fb = 1 / (rb * rb);
-         for (let Ab = 0; Ab < Qb; Ab++) {
-           const bb = Math.floor(Ab * rb),
-             Hb = Math.floor((Ab + 1) * rb);
-           for (let mb = 0; mb < Qb; mb++) {
-             const Fb = Math.floor(mb * rb),
-               wb = Math.floor((mb + 1) * rb),
-               Xb = (Ab * Qb + mb) * Yb;
-             for (let Qb = 0; Qb < Yb; Qb++) {
-               let rb = 0;
-               for (let Sb = bb; Sb < Hb; Sb++)
- ... (22 more removed lines; see GitHub link above)
+       const HP = {
+           _device: GP
+         },
+         ZP = [HP];
+       return Object.assign(HP, {
+         engine: HP,
+         surfaces: ZP,
+         _surfaces: ZP,
+         _device: GP,
+         _options: JP,
+         drawCallCount: 0,
+         gpuFrameTimeMs: 0,
+         useHighPrecisionMatrix: gP,
+         useFloatingOrigin: jP,
+         _animFrameId: 0,
+         _renderFn: null,
+ ... (43 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L145-L178` → after: `L212-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L212-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/667.js#L212-L215) · [Before (L145-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/667.js#L145-L178)

```diff
-         const Yb = new Hb.e;
-         let fb = 0;
-         const mb = 2 / bb.size,
-           Ab = mb,
-           Fb = .5 * mb,
-           wb = Fb - 1;
-         for (let Hb = 0; Hb < 6; Hb++) {
-           const Lb = this._FileFaces[Hb],
-             Qb = bb[Lb.name];
-           let Xb = wb;
-           const Gb = 5 === bb.format ? 4 : 3;
-           for (let Hb = 0; Hb < bb.size; Hb++) {
-             let Tb = wb;
-             for (let Ab = 0; Ab < bb.size; Ab++) {
-               const wb = Lb.worldAxisForFileX.scale(Tb).add(Lb.worldAxisForFileY.scale(Xb)).add(Lb.worldAxisForNormal);
-               wb.normalize();
- ... (18 more removed lines; see GitHub link above)
+         const JP = PP._currentEncoder;
+         for (let PP = 0; PP < RP.length; PP++) {
+           const AP = RP[PP];
+           AP._captureService?.(AP, JP)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L180-L181` → after: `L217-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L217-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/667.js#L217-L219) · [Before (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/667.js#L180-L181)

```diff
-         const Xb = 6 * (4 * Math.PI) / 6 / fb;
-         return Yb.scaleInPlace(Xb), Yb.convertIncidentRadianceToIrradiance(), Yb.convertIrradianceToLambertianRadiance(), Hb.h.FromHarmonics(Yb)
+         PP._gpuTimerEnd?.(JP), PP._cbs[0] = JP.finish(), PP._device.queue.submit(PP._cbs), PP._flushGpuRetirements?.(PP), PP.drawCallCount = AP, PP._gpuTimerResolve?.()
+       } finally {
+         PP._currentEncoder = void 0
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L186` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/667.js#L223) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/667.js#L186)

```diff
-   57390: (bb, Lb, Qb) => {
+   57716: (PP, JP, RP) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L188` → after: `L225-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L225-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/667.js#L225-L227) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/667.js#L188)

```diff
-       DDSTools: () => Gb
+       b: () => fP,
+       e: () => sP,
+       i: () => AP
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L190-L195` → after: `L229-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L229-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/667.js#L229-L237) · [Before (L190-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/667.js#L190-L195)

```diff
-     var Yb = Qb(40659),
-       Vb = Qb(42366),
-       Hb = Qb(57397),
-       Sb = Qb(44260);
-     const rb = 131072,
-       fb = 131072;
+     var AP = globalThis.GPUTextureUsage,
+       fP = globalThis.GPUBufferUsage,
+       sP = globalThis.GPUShaderStage;
+     globalThis.GPUColorWrite
+   },
+   57775: (PP, JP, RP) => {
+     function AP(PP) {
+       fP(PP.splice(0))
+     }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L198-L241` → after: `L240-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L240-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/667.js#L240-L243) · [Before (L198-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/667.js#L198-L241)

```diff
-       return bb.charCodeAt(0) + (bb.charCodeAt(1) << 8) + (bb.charCodeAt(2) << 16) + (bb.charCodeAt(3) << 24)
-     }
-     const Ab = mb("DXT1"),
-       Fb = mb("DXT3"),
-       wb = mb("DXT5"),
-       Xb = mb("DX10");
-     class Gb {
-       static GetDDSInfo(bb) {
-         const Lb = new Int32Array(bb.buffer, bb.byteOffset, 31),
-           Qb = new Int32Array(bb.buffer, bb.byteOffset, 35);
-         let Yb = 1;
-         Lb[2] & rb && (Yb = Math.max(1, Lb[7]));
-         const Vb = Lb[21],
-           Hb = Vb === Xb ? Qb[32] : 0;
-         let Sb = 0;
-         switch (Vb) {
- ... (28 more removed lines; see GitHub link above)
+       for (const RP of PP) try {
+         RP()
+       } catch (JP) {
+         console.error("GPU resource retirement failed.", JP)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L243-L252` → after: `L245-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L245-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/667.js#L245-L295) · [Before (L243-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/667.js#L243-L252)

```diff
-       static _GetHalfFloatAsFloatRGBAArrayBuffer(bb, Lb, Qb, Yb, Vb, Hb) {
-         const rb = new Float32Array(Yb),
-           fb = new Uint16Array(Vb, Qb);
-         let mb = 0;
-         for (let Ab = 0; Ab < Lb; Ab++)
-           for (let Lb = 0; Lb < bb; Lb++) {
-             const Qb = 4 * (Lb + Ab * bb);
-             rb[mb] = (0, Sb.c)(fb[Qb]), rb[mb + 1] = (0, Sb.c)(fb[Qb + 1]), rb[mb + 2] = (0, Sb.c)(fb[Qb + 2]), Gb.StoreLODInAlphaChannel ? rb[mb + 3] = Hb : rb[mb + 3] = (0, Sb.c)(fb[Qb + 3]), mb += 4
-           }
-         return rb
+     }
+ 
+     function sP(PP, JP) {
+       PP._flushGpuRetirements ??= SP, (PP._retirements ??= []).push(JP)
+     }
+ 
+     function SP(PP) {
+       const JP = PP._retirements;
+       if (!JP) return;
+       PP._retirements = null;
+       const RP = PP._retiring ??= new Set;
+       RP.add(JP), queueMicrotask((() => {
+         PP._device.queue.onSubmittedWorkDone().then((() => {
+           RP.delete(JP), AP(JP)
+         })).catch((() => {}))
+       }))
+ ... (35 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L254-L266` → after: `L297-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L297-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/667.js#L297-L338) · [Before (L254-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/667.js#L254-L266)

```diff
-       static _GetHalfFloatRGBAArrayBuffer(bb, Lb, Qb, Yb, Vb, Hb) {
-         if (Gb.StoreLODInAlphaChannel) {
-           const rb = new Uint16Array(Yb),
-             fb = new Uint16Array(Vb, Qb);
-           let mb = 0;
-           for (let Qb = 0; Qb < Lb; Qb++)
-             for (let Lb = 0; Lb < bb; Lb++) {
-               const Yb = 4 * (Lb + Qb * bb);
-               rb[mb] = fb[Yb], rb[mb + 1] = fb[Yb + 1], rb[mb + 2] = fb[Yb + 2], rb[mb + 3] = (0, Sb.j)(Hb), mb += 4
-             }
-           return rb
-         }
-         return new Uint16Array(Vb, Qb, Yb)
+     }
+ 
+     function SP(PP, JP) {
+       if (PP._eager) return void PP._syncEager?.(JP);
+       GP(PP);
+       const RP = PP._descriptor,
+         {
+           width: sP,
+           height: SP
+         } = (PP._resolveSize ?? fP)(RP);
+       PP._width = sP, PP._height = SP;
+       const lP = JP._device;
+       RP.format && (PP._colorTexture = lP.createTexture({
+         label: RP.lbl,
+         size: {
+           width: sP,
+ ... (26 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L268-L280` → after: `L340-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L340-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/667.js#L340-L427) · [Before (L268-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/667.js#L268-L280)

```diff
-       static _GetFloatRGBAArrayBuffer(bb, Lb, Qb, Yb, Vb, Hb) {
-         if (Gb.StoreLODInAlphaChannel) {
-           const Sb = new Float32Array(Yb),
-             rb = new Float32Array(Vb, Qb);
-           let fb = 0;
-           for (let Qb = 0; Qb < Lb; Qb++)
-             for (let Lb = 0; Lb < bb; Lb++) {
-               const Yb = 4 * (Lb + Qb * bb);
-               Sb[fb] = rb[Yb], Sb[fb + 1] = rb[Yb + 1], Sb[fb + 2] = rb[Yb + 2], Sb[fb + 3] = Hb, fb += 4
-             }
-           return Sb
-         }
-         return new Float32Array(Vb, Qb, Yb)
+     }
+   },
+   57783: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => AP,
+       e: () => fP,
+       i: () => sP
+     });
+     var AP = Float32Array,
+       fP = Float64Array,
+       sP = Uint32Array
+   },
+   57790: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => AP
+     });
+ ... (72 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L282-L288` → after: `L429-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L429-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/667.js#L429-L446) · [Before (L282-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/667.js#L282-L288)

```diff
-       static _GetFloatAsHalfFloatRGBAArrayBuffer(bb, Lb, Qb, Yb, Vb, Hb) {
-         const rb = new Uint16Array(Yb),
-           fb = new Float32Array(Vb, Qb);
-         let mb = 0;
-         for (let Ab = 0; Ab < Lb; Ab++)
-           for (let Lb = 0; Lb < bb; Lb++) rb[mb] = (0, Sb.j)(fb[mb]), rb[mb + 1] = (0, Sb.j)(fb[mb + 1]), rb[mb + 2] = (0, Sb.j)(fb[mb + 2]), Gb.StoreLODInAlphaChannel ? rb[mb + 3] = (0, Sb.j)(Hb) : rb[mb + 3] = (0, Sb.j)(fb[mb + 3]), mb += 4;
-         return rb
+       let wP = GP.get(lP);
+       return wP || GP.set(lP, wP = fP.createSampler(JP)), wP
+     }
+   },
+   57777: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => FP,
+       i: () => eP
+     });
+     var AP = RP(57767),
+       fP = RP(57761);
+ 
+     function sP(PP, JP) {
+       JP._passes.length = 0, PP._currentProcessedTask = JP;
+       try {
+         JP.record()
+ ... (2 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L290-L297` → after: `L448-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L448-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/667.js#L448-L501) · [Before (L290-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/667.js#L290-L297)

```diff
-       static _GetFloatAsUIntRGBAArrayBuffer(bb, Lb, Qb, Vb, Hb, Sb) {
-         const rb = new Uint8Array(Vb),
-           fb = new Float32Array(Hb, Qb);
-         let mb = 0;
-         for (let Ab = 0; Ab < Lb; Ab++)
-           for (let Lb = 0; Lb < bb; Lb++) {
-             const Qb = 4 * (Lb + Ab * bb);
-             rb[mb] = 255 * (0, Yb.Clamp)(fb[Qb]), rb[mb + 1] = 255 * (0, Yb.Clamp)(fb[Qb + 1]), rb[mb + 2] = 255 * (0, Yb.Clamp)(fb[Qb + 2]), Gb.StoreLODInAlphaChannel ? rb[mb + 3] = Sb : rb[mb + 3] = 255 * (0, Yb.Clamp)(fb[Qb + 3]), mb += 4
+     }
+     var SP = RP(57783);
+ 
+     function GP(PP) {
+       const JP = PP.worldMatrixVersion;
+       if (PP._viewVer === JP) return PP._viewCache;
+       const RP = PP._viewCache,
+         AP = PP.worldMatrix,
+         fP = PP._useFloatingOrigin,
+         sP = fP ? 0 : AP[12],
+         SP = fP ? 0 : AP[13],
+         GP = fP ? 0 : AP[14];
+       return RP[0] = AP[0], RP[1] = AP[4], RP[2] = AP[8], RP[3] = 0, RP[4] = AP[1], RP[5] = AP[5], RP[6] = AP[9], RP[7] = 0, RP[8] = AP[2], RP[9] = AP[6], RP[10] = AP[10], RP[11] = 0, RP[12] = -(AP[0] * sP + AP[1] * SP + AP[2] * GP), RP[13] = -(AP[4] * sP + AP[5] * SP + AP[6] * G … [truncated]
+     }
+     var lP = null;
+ 
+ ... (38 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L299-L308` → after: `L503-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L503-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/667.js#L503-L507) · [Before (L299-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/667.js#L299-L308)

```diff
-         return rb
-       }
-       static _GetHalfFloatAsUIntRGBAArrayBuffer(bb, Lb, Qb, Vb, Hb, rb) {
-         const fb = new Uint8Array(Vb),
-           mb = new Uint16Array(Hb, Qb);
-         let Ab = 0;
-         for (let Fb = 0; Fb < Lb; Fb++)
-           for (let Lb = 0; Lb < bb; Lb++) {
-             const Qb = 4 * (Lb + Fb * bb);
-             fb[Ab] = 255 * (0, Yb.Clamp)((0, Sb.c)(mb[Qb])), fb[Ab + 1] = 255 * (0, Yb.Clamp)((0, Sb.c)(mb[Qb + 1])), fb[Ab + 2] = 255 * (0, Yb.Clamp)((0, Sb.c)(mb[Qb + 2])), Gb.StoreLODInAlphaChannel ? fb[Ab + 3] = rb : fb[Ab + 3] = 255 * (0, Yb.Clamp)((0, Sb.c)(mb[Qb + 3])), Ab … [truncated]
+         }, {
+           binding: 1,
+           visibility: gP.e.FRAGMENT,
+           buffer: {
+             type: "uniform"
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L310` → after: `L509-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L509-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/667.js#L509-L519) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/667.js#L310)

```diff
-         return fb
+         }]
+       }), RP.set(JP, AP)), AP
+     }
+ 
+     function pP(PP, JP, RP) {
+       const AP = PP._device,
+         fP = jP(PP, JP.byteLength, RP);
+       try {
+         AP.queue.writeBuffer(fP, 0, JP.buffer, JP.byteOffset, JP.byteLength)
+       } catch (sP) {
+         throw fP.destroy(), sP
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L312-L319` → after: `L521-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L521-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/667.js#L521-L719) · [Before (L312-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/667.js#L312-L319)

```diff
-       static _GetRGBAArrayBuffer(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb) {
-         const mb = new Uint8Array(Yb),
-           Ab = new Uint8Array(Vb, Qb);
-         let Fb = 0;
-         for (let wb = 0; wb < Lb; wb++)
-           for (let Lb = 0; Lb < bb; Lb++) {
-             const Qb = 4 * (Lb + wb * bb);
-             mb[Fb] = Ab[Qb + Hb], mb[Fb + 1] = Ab[Qb + Sb], mb[Fb + 2] = Ab[Qb + rb], mb[Fb + 3] = Ab[Qb + fb], Fb += 4
+       return fP
+     }
+     var xP = RP(57790),
+       LP = new SP.i(1),
+       HP = new SP.b(LP.buffer);
+ 
+     function ZP(PP) {
+       let JP = 0;
+       for (const RP of PP) JP += RP._lightVersion ?? 0;
+       return JP
+     }
+ 
+     function nP(PP, JP) {
+       PP.fill(0);
+       let RP = 0;
+       for (const AP of JP) {
+ ... (183 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L321` → after: `L721-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L721-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/667.js#L721-L760) · [Before (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/667.js#L321)

```diff
-         return mb
+         };
+       return gP
+     }
+ 
+     function iP(PP, JP) {
+       return JP._sortDistance - PP._sortDistance || PP.renderable.order - JP.renderable.order
+     }
+ 
+     function WP(PP, JP) {
+       return PP.renderable.order - JP.renderable.order
+     }
+ 
+     function mP(PP) {
+       let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PP._renderables,
+         RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         fP = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
+ ... (24 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L323-L324` → after: `L762-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L762-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/667.js#L762-L806) · [Before (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/667.js#L323-L324)

```diff
-       static _ExtractLongWordOrder(bb) {
-         return 0 === bb || 255 === bb || -16777216 === bb ? 0 : 1 + Gb._ExtractLongWordOrder(bb >> 8)
+       return RP && (! function(PP, JP) {
+         const RP = PP._config,
+           AP = PP._colorAttachment;
+         AP.view = JP._colorView, PP._renderPassDescriptor.colorAttachments = JP._colorView ? [AP] : [];
+         const fP = RP.depth ?? JP,
+           sP = fP._depthView;
+         let SP;
+         if (sP) {
+           const PP = fP._descriptor,
+             JP = (RP.depth ? fP._eager : !1 === RP.depthClear) ? "load" : "clear";
+           SP = {
+             view: sP,
+             depthClearValue: PP.depthClearValue ?? 0,
+             depthLoadOp: JP,
+             depthStoreOp: "store"
+           }, PP.dFormat?.includes("stencil") && (SP.stencilClearValue = 0, SP.stencilLoadOp = JP, SP.stencilStoreOp = "store")
+ ... (29 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L326-L333` → after: `L808-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L808-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/667.js#L808-L826) · [Before (L326-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/667.js#L326-L333)

```diff
-       static _GetRGBArrayBuffer(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb) {
-         const fb = new Uint8Array(Yb),
-           mb = new Uint8Array(Vb, Qb);
-         let Ab = 0;
-         for (let Fb = 0; Fb < Lb; Fb++)
-           for (let Lb = 0; Lb < bb; Lb++) {
-             const Qb = 3 * (Lb + Fb * bb);
-             fb[Ab] = mb[Qb + Hb], fb[Ab + 1] = mb[Qb + Sb], fb[Ab + 2] = mb[Qb + rb], Ab += 3
+       let IP = GP.length;
+       return JP.executeBundles(lP), JP.setBindGroup(0, wP), IP += oP(JP, PP._directBindings, RP), IP += oP(JP, PP._transparentBindings, RP), IP
+     }
+ 
+     function rP(PP, JP) {
+       let RP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+       const AP = DP(JP, PP.Rp)._buffer;
+       if (AP === PP._lightsUBO) return;
+       const fP = JP._device.createBindGroup({
+         layout: zP(JP),
+         entries: [{
+           binding: 0,
+           resource: {
+             buffer: PP._sceneUBO
+           }
+         }, {
+ ... (3 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L335` → after: `L828-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L828-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/667.js#L828-L842) · [Before (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/667.js#L335)

```diff
-         return fb
+         }]
+       });
+       PP._lightsUBO = AP, PP._sceneBG = fP, RP && (PP._ob = [])
+     }
+ 
+     function XP(PP, JP) {
+       for (const RP of PP) RP.update?.(JP)
+     }
+ 
+     function oP(PP, JP, RP) {
+       let AP = null,
+         fP = 0;
+       for (const sP of JP) {
+         const JP = sP.renderable.mesh;
+         JP && !1 === JP.visible || (sP.pipeline !== AP && (PP.setPipeline(sP.pipeline), AP = sP.pipeline), fP += sP.draw(PP, RP))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L337-L344` → after: `L844-L948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L844-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/667.js#L844-L948) · [Before (L337-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/667.js#L337-L344)

```diff
-       static _GetLuminanceArrayBuffer(bb, Lb, Qb, Yb, Vb) {
-         const Hb = new Uint8Array(Yb),
-           Sb = new Uint8Array(Vb, Qb);
-         let rb = 0;
-         for (let fb = 0; fb < Lb; fb++)
-           for (let Lb = 0; Lb < bb; Lb++) {
-             const Qb = Lb + fb * bb;
-             Hb[rb] = Sb[Qb], rb++
+       return fP
+     }
+ 
+     function NP(PP) {
+       const JP = PP._materialSwapQueue;
+       if (!JP[0] || PP._runtimeBuilds?.w) return;
+       let AP, fP, sP;
+       const SP = PP._renderables;
+       for (const RP of JP) {
+         const JP = RP.material;
+         if (!JP) continue;
+         const GP = RP._runtimeThinBuild;
+         if (GP) {
+           fP = GP(PP, RP, fP);
+           continue
+         }
+ ... (89 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L346` → after: `L950-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L950-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/667.js#L950-L1006) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/667.js#L346)

```diff
-         return Hb
+         },
+         SP = function() {
+           const PP = {
+             _tasks: [],
+             _currentProcessedTask: null,
+             build() {
+               for (let JP = 0; JP < PP._tasks.length; JP++) sP(PP, PP._tasks[JP]);
+               for (const JP of PP._tasks)
+                 for (const PP of JP._passes) PP._initialize()
+             },
+             execute() {
+               let JP = 0;
+               for (const RP of PP._tasks)
+                 if (!1 !== RP.executionEnabled)
+                   if (RP.execute) JP += RP.execute();
+                   else
+ ... (41 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L348-L393` → after: `L1008-L1169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L1008-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/667.js#L1008-L1169) · [Before (L348-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/667.js#L348-L393)

```diff
-       static UploadDDSLevels(bb, Lb, Qb, Yb, Sb, fb) {
-         let mb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
-           Tb = arguments.length > 7 ? arguments[7] : void 0,
-           kb = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
-           ib = null;
-         Yb.sphericalPolynomial && (ib = []);
-         const ab = !!bb.getCaps().s3tc;
-         Lb.generateMipMaps = Sb;
-         const lb = new Int32Array(Qb.buffer, Qb.byteOffset, 31);
-         let Nb, sb, xb, zb, Pb, gb, Jb, eb = 0,
-           Kb = 0,
-           pb = 1;
-         if (542327876 !== lb[0]) return void Vb.d.Error("Invalid magic number in DDS header");
-         if (!Yb.isFourCC && !Yb.isRGB && !Yb.isLuminance) return void Vb.d.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
-         if (Yb.isCompressed && !ab) return void Vb.d.Error("Compressed textures are not supported on this platform.");
-         let Mb = lb[22];
- ... (30 more removed lines; see GitHub link above)
+       await NP(JP), cP?.get(JP)?.() || (JP._runtimeBuilds?._e(), JP._renderableVersion++, JP._built = !0), await (JP._rebuildHook?.(JP))
+     }
+     var qP = null;
+     async function eP(PP) {
+       const JP = PP,
+         AP = JP.surface;
+       (0, fP.j)(AP, JP) || (await kP(PP), JP._renderables.sort(dP), await Promise.all(JP._frameGraph._tasks.map((PP => PP._preload?.()))), qP && await qP(JP), JP._frameGraph.build(), AP._renderingContexts[0] && (await RP.e(723).then((() => RP(68349)))).configureSwapchainOverlaySc … [truncated]
+     }
+     var dP = (PP, JP) => PP.order - JP.order
+   },
+   57752: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => wP,
+       h: () => IP
+     });
+     var AP = RP(57712),
+ ... (146 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L395-L448` → after: `L1171-L1183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR1171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L1171-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/667.js#L1171-L1183) · [Before (L395-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/667.js#L395-L448)

```diff
-             if (bb) break
-           }
-           default:
-             return void Vb.d.Error(["Unsupported FourCC code:", (jb = Nb, String.fromCharCode(255 & jb, jb >> 8 & 255, jb >> 16 & 255, jb >> 24 & 255))])
-         }
-         var jb;
-         const Ib = Gb._ExtractLongWordOrder(lb[23]),
-           Eb = Gb._ExtractLongWordOrder(lb[24]),
-           Ob = Gb._ExtractLongWordOrder(lb[25]),
-           Bb = Gb._ExtractLongWordOrder(lb[26]);
-         ob && (Kb = bb._getRGBABufferInternalSizedFormat(Yb.textureType)), gb = 1, lb[2] & rb && !1 !== Sb && (gb = Math.max(1, lb[7]));
-         const hb = Tb || 0,
-           tb = bb.getCaps();
-         for (let Vb = hb; Vb < fb; Vb++) {
-           for (sb = lb[4], xb = lb[3], Jb = 0; Jb < gb; ++Jb) {
-             if (-1 === mb || mb === Jb) {
- ... (38 more removed lines; see GitHub link above)
+             const [GP, lP] = await Promise.all([LP.popErrorScope(), LP.popErrorScope()]);
+             if (RP) throw RP;
+             const wP = lP ?? GP;
+             if (wP) throw new Error(`createTexture2DFromExternalImage: GPU upload failed: ${wP.message}`, {
+               cause: wP
+             });
+             const IP = xP.texture;
+             return IP && sP || (0, AP.d)(677), {
+               texture: IP,
+               view: IP.createView(),
+               sampler: sP,
+               width: gP,
+               height: jP
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L450` → after: `L1185-L1223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L1185-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/667.js#L1185-L1223) · [Before (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/667.js#L450)

```diff
-             zb += Mb ? sb * xb * (Mb / 8) : eb, sb *= .5, xb *= .5, sb = Math.max(1, sb), xb = Math.max(1, xb)
+           }, aP = await (PP._dlr?.x(zP, gP, jP, HP, ZP, DP, TP, yP, hP)) ?? await hP(zP);
+         return (0, sP.c)(aP), aP
+       } catch (LP) {
+         throw xP.texture?.destroy(), LP
+       } finally {
+         pP?.close()
+       }
+     }
+   },
+   57737: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       generateMipmaps: () => vP,
+       recordMipmaps: () => yP
+     });
+     var AP = RP(57716),
+       fP = RP(57729),
+ ... (23 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L452-L465` → after: `L1225-L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR1225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L1225-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/667.js#L1225-L1305) · [Before (L452-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/667.js#L452-L465)

```diff
-           if (void 0 !== Tb) break
-         }
-         ib && ib.length > 0 ? Yb.sphericalPolynomial = Hb.b.ConvertCubeMapToSphericalPolynomial({
-           size: lb[4],
-           right: ib[0],
-           left: ib[1],
-           up: ib[2],
-           down: ib[3],
-           front: ib[4],
-           back: ib[5],
-           format: 5,
-           type: 1,
-           gammaSpace: !1
-         }) : Yb.sphericalPolynomial = void 0
+         }, {
+           binding: 1,
+           visibility: AP.e.FRAGMENT,
+           sampler: {}
+         }]
+       })
+     }
+ 
+     function vP(PP, JP, RP) {
+       const AP = PP._device,
+         fP = AP.createCommandEncoder();
+       yP(PP, JP, fP, RP), AP.queue.submit([fP.finish()])
+     }
+ 
+     function yP(PP, JP, RP, AP) {
+       if (JP.mipLevelCount <= 1) return;
+ ... (65 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L468` → after: `L1308-L1379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR1308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L1308-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/667.js#L1308-L1379) · [Before (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/667.js#L468)

```diff
-     Gb.StoreLODInAlphaChannel = !1
+   },
+   57740: (PP, JP, RP) => {
+     function AP(PP, JP) {
+       return Math.floor(Math.log2(Math.max(PP, JP))) + 1
+     }
+     RP.d(JP, {
+       b: () => AP
+     })
+   },
+   57707: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => wP,
+       i: () => IP
+     });
+     var AP = RP(57712),
+       fP = RP(57716),
+ ... (56 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/668.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/668.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/668.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/668.js#L4-L6)

```diff
-   57415: (bb, Lb, Qb) => {
-     Qb.r(Lb), Qb.d(Lb, {
-       _ENVTextureLoader: () => gb
+   57818: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => wP
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L8-L285` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/668.js#L8-L12) · [Before (L8-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/668.js#L8-L285)

```diff
-     var Yb = Qb(44115),
-       Vb = Qb(40628),
-       Hb = Qb(40659),
-       Sb = Qb(44178),
-       rb = Qb(44007),
-       fb = Qb(44180),
-       mb = (Qb(44283), Qb(57417)),
-       Ab = Qb(42366),
-       Fb = (Qb(57424), Qb(57446), Qb(44258));
-     const wb = "image/png",
-       Xb = [134, 22, 135, 150, 246, 214, 150, 54];
- 
-     function Gb(bb) {
-       const Lb = new DataView(bb.buffer, bb.byteOffset, bb.byteLength);
-       let Qb = 0;
-       for (let Sb = 0; Sb < Xb.length; Sb++)
- ... (262 more removed lines; see GitHub link above)
+     var AP = RP(40968),
+       fP = RP(41003),
+       sP = RP(44538),
+       SP = RP(40976),
+       GP = RP(41088);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L297` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/668.js#L24) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/668.js#L297)

```diff
-         bb.N_()?.MG().flushFramebuffer();
+         PP.YM()?.Ky().flushFramebuffer();
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L340` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/668.js#L67) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/668.js#L340)

```diff
-         const Vb = bb instanceof Float32Array ? bb : Float32Array.from(bb),
+         const fP = PP instanceof Float32Array ? PP : Float32Array.from(PP),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L379` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/668.js#L106) · [Before (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/668.js#L379)

```diff
-         const Yb = new Hb.e;
+         const AP = new sP.b;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L399` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/668.js#L126) · [Before (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/668.js#L399)

```diff
-               isNaN(ib) && (ib = 0), isNaN(ab) && (ab = 0), isNaN(lb) && (lb = 0), 0 === bb.type && (ib /= 255, ab /= 255, lb /= 255), bb.gammaSpace && (ib = Math.pow((0, Vb.Clamp)(ib), Sb.i), ab = Math.pow((0, Vb.Clamp)(ab), Sb.i), lb = Math.pow((0, Vb.Clamp)(lb), Sb.i));
+               isNaN(xP) && (xP = 0), isNaN(LP) && (LP = 0), isNaN(HP) && (HP = 0), 0 === PP.type && (xP /= 255, LP /= 255, HP /= 255), PP.gammaSpace && (xP = Math.pow((0, fP.Clamp)(xP), SP.j), LP = Math.pow((0, fP.Clamp)(LP), SP.j), HP = Math.pow((0, fP.Clamp)(HP), SP.j));
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L415` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/668.js#L142) · [Before (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/668.js#L415)

```diff
-         return Yb.scaleInPlace(Xb), Yb.convertIncidentRadianceToIrradiance(), Yb.convertIrradianceToLambertianRadiance(), Hb.h.FromHarmonics(Yb)
+         return AP.scaleInPlace(vP), AP.convertIncidentRadianceToIrradiance(), AP.convertIrradianceToLambertianRadiance(), sP.f.FromHarmonics(AP)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L418` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/668.js#L145) · [Before (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/668.js#L418)

```diff
-     mb._FileFaces = [new fb("right", new Yb.l(1, 0, 0), new Yb.l(0, 0, -1), new Yb.l(0, -1, 0)), new fb("left", new Yb.l(-1, 0, 0), new Yb.l(0, 0, 1), new Yb.l(0, -1, 0)), new fb("up", new Yb.l(0, 1, 0), new Yb.l(1, 0, 0), new Yb.l(0, 0, 1)), new fb("down", new Yb.l(0, -1, 0), ne … [truncated]
+     wP._FileFaces = [new lP("right", new AP.s(1, 0, 0), new AP.s(0, 0, -1), new AP.s(0, -1, 0)), new lP("left", new AP.s(-1, 0, 0), new AP.s(0, 0, 1), new AP.s(0, -1, 0)), new lP("up", new AP.s(0, 1, 0), new AP.s(1, 0, 0), new AP.s(0, 0, 1)), new lP("down", new AP.s(0, -1, 0), ne … [truncated]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L420` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/668.js#L147) · [Before (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/668.js#L420)

```diff
-   57424: (bb, Lb, Qb) => {
+   57810: (PP, JP, RP) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L422` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/668.js#L149) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/668.js#L422)

```diff
-       e: () => Hb
+       DDSTools: () => yP
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L424-L425` → after: `L151-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L151-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/668.js#L151-L164) · [Before (L424-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/668.js#L424-L425)

```diff
-     var Yb = Qb(57417),
-       Vb = Qb(57427);
+     var AP = RP(41003),
+       fP = RP(42702),
+       sP = RP(57818),
+       SP = RP(44618);
+     const GP = 131072,
+       lP = 131072;
+ 
+     function wP(PP) {
+       return PP.charCodeAt(0) + (PP.charCodeAt(1) << 8) + (PP.charCodeAt(2) << 16) + (PP.charCodeAt(3) << 24)
+     }
+     const IP = wP("DXT1"),
+       gP = wP("DXT3"),
+       jP = wP("DXT5"),
+       vP = wP("DX10");
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L427-L432` → after: `L166-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L166-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/668.js#L166-L325) · [Before (L427-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/668.js#L427-L432)

```diff
-       static ExpandRGBDTexture(bb) {
-         const Lb = bb._texture;
-         if (!Lb || !bb.isRGBD) return;
-         const Vb = Lb.MG(),
-           Hb = Vb.getCaps(),
-           Sb = Lb.isReady;
+       static GetDDSInfo(PP) {
+         const JP = new Int32Array(PP.buffer, PP.byteOffset, 31),
+           RP = new Int32Array(PP.buffer, PP.byteOffset, 35);
+         let AP = 1;
+         JP[2] & GP && (AP = Math.max(1, JP[7]));
+         const fP = JP[21],
+           sP = fP === vP ? RP[32] : 0;
+         let SP = 0;
+         switch (fP) {
+           case 113:
+             SP = 2;
+             break;
+           case 116:
+             SP = 1;
+             break;
+           case vP:
+ ... (144 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L434-L461` → after: `L327-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L327-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/668.js#L327-L426) · [Before (L434-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/668.js#L434-L461)

```diff
-         Hb.textureHalfFloatRender && Hb.textureHalfFloatLinearFiltering ? (rb = !0, Lb.type = 2) : Hb.textureFloatRender && Hb.textureFloatLinearFiltering && (rb = !0, Lb.type = 1), rb && (Lb.isReady = !1, Lb._isRGBD = !1, Lb.invertY = !1);
-         const fb = async () => {
-           const Hb = Vb.isWebGPU,
-             Sb = Hb ? 1 : 0;
-           Lb.isReady = !1, Hb ? await Qb.e(702).then((() => Qb(68174))) : await Qb.e(684).then((() => Qb(68183)));
-           const rb = new Yb.d("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, Vb, !1, void 0, Lb.type, void 0, null, !1, void 0, Sb);
-           rb.externalTextureSamplerBinding = !0;
-           const fb = Vb.createRenderTargetTexture(Lb.width, {
-             generateDepthBuffer: !1,
-             generateMipMaps: !1,
-             generateStencilBuffer: !1,
-             samplingMode: Lb.samplingMode,
-             type: Lb.type,
-             format: 5
-           });
-           rb.onEffectCreatedObservable.addOnce((Qb => {
- ... (12 more removed lines; see GitHub link above)
+         if (AP.isFourCC) switch (ZP = HP[21], ZP) {
+           case IP:
+             mP = 8, WP = 33777;
+             break;
+           case gP:
+             mP = 16, WP = 33778;
+             break;
+           case jP:
+             mP = 16, WP = 33779;
+             break;
+           case 113:
+             rP = !0, OP = 64;
+             break;
+           case 116:
+             rP = !0, OP = 128;
+             break;
+ ... (84 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/669.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/669.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93)

#### 1. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/669.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/669.js#L2)

```diff
- export const ids = [669];
+ export const ids = [668, 669];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/669.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/669.js#L4)

```diff
-   57400: (bb, Lb, Qb) => {
+   57829: (PP, JP, RP) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/669.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/669.js#L6)

```diff
-       _IESTextureLoader: () => rb
+       _DDSTextureLoader: () => sP
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L8` → after: `L8-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L8-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/669.js#L8-L195) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/669.js#L8)

```diff
-     var Yb = Qb(40659);
+     var AP = RP(44538),
+       fP = RP(57810);
+     class sP {
+       constructor() {
+         this.supportCascades = !0
+       }
+       loadCubeData(PP, JP, RP, sP) {
+         const SP = JP.Ky();
+         let GP, lP = !1,
+           wP = 1e3;
+         if (Array.isArray(PP))
+           for (let AP = 0; AP < PP.length; AP++) {
+             const RP = PP[AP];
+             GP = fP.DDSTools.GetDDSInfo(RP), JP.width = GP.width, JP.height = GP.height, lP = (GP.isRGB || GP.isLuminance || GP.mipmapCount > 1) && JP.generateMipMaps, SP._unpackFlipY(GP.isCompressed), fP.DDSTools.UploadDDSLevels(SP, JP, RP, GP, lP, 6, -1, AP), GP.isFourCC || 1 ! … [truncated]
+           } else {
+             const sP = PP;
+ ... (172 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L11` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/669.js#L198) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/669.js#L11)

```diff
-       return bb.split(" ").filter((bb => "" !== bb)).map((bb => parseFloat(bb)))
+       return PP.charCodeAt(0) + (PP.charCodeAt(1) << 8) + (PP.charCodeAt(2) << 16) + (PP.charCodeAt(3) << 24)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L13-L17` → after: `L200-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L200-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/669.js#L200-L465) · [Before (L13-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/669.js#L13-L17)

```diff
- 
-     function Hb(bb, Lb, Qb) {
-       for (; Qb.length !== Lb;) {
-         const Lb = Vb(bb.lines[bb.index++]);
-         Qb.push(...Lb)
+     const IP = wP("DXT1"),
+       gP = wP("DXT3"),
+       jP = wP("DXT5"),
+       vP = wP("DX10");
+     class yP {
+       static GetDDSInfo(PP) {
+         const JP = new Int32Array(PP.buffer, PP.byteOffset, 31),
+           RP = new Int32Array(PP.buffer, PP.byteOffset, 35);
+         let AP = 1;
+         JP[2] & GP && (AP = Math.max(1, JP[7]));
+         const fP = JP[21],
+           sP = fP === vP ? RP[32] : 0;
+         let SP = 0;
+         switch (fP) {
+           case 113:
+             SP = 2;
+ ... (250 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L20-L101` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/669.js#L468) · [Before (L20-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/669.js#L20-L101)

```diff
- 
-     function Sb(bb, Lb, Qb) {
-       let Vb = 0,
-         Hb = 0,
-         Sb = 0,
-         rb = 0,
-         fb = 0,
-         mb = 0;
-       for (let Yb = 0; Yb < bb.numberOfHorizontalAngles - 1; Yb++)
-         if (Qb < bb.horizontalAngles[Yb + 1] || Yb === bb.numberOfHorizontalAngles - 2) {
-           Hb = Yb, Sb = bb.horizontalAngles[Yb], rb = bb.horizontalAngles[Yb + 1];
-           break
-         } for (let Yb = 0; Yb < bb.numberOfVerticalAngles - 1; Yb++)
-         if (Lb < bb.verticalAngles[Yb + 1] || Yb === bb.numberOfVerticalAngles - 2) {
-           Vb = Yb, fb = bb.verticalAngles[Yb], mb = bb.verticalAngles[Yb + 1];
-           break
- ... (66 more removed lines; see GitHub link above)
+     yP.StoreLODInAlphaChannel = !1
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/670.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/670.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/670.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/670.js#L4)

```diff
-   57411: (bb, Lb, Qb) => {
+   57842: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/670.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/670.js#L6)

```diff
-       _BasisTextureLoader: () => ab
+       _ENVTextureLoader: () => aP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L8-L28` → after: `L8-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L8-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/670.js#L8-L85) · [Before (L8-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/670.js#L8-L28)

```diff
-     var Yb, Vb = Qb(44290),
-       Hb = Qb(42366),
-       Sb = Qb(44671),
-       rb = Qb(44007);
- 
-     function fb() {
-       const bb = 0,
-         Lb = 1,
-         Qb = 2,
-         Yb = 3,
-         Vb = 6,
-         Hb = 8,
-         Sb = 9,
-         rb = 10,
-         fb = 14;
-       let mb = null;
- ... (5 more removed lines; see GitHub link above)
+     var AP = RP(44483),
+       fP = RP(40968),
+       sP = RP(41003),
+       SP = RP(44538),
+       GP = RP(44389),
+       lP = RP(44543),
+       wP = (RP(44646), RP(57846)),
+       IP = RP(42702),
+       gP = (RP(57856), RP(57884), RP(44616));
+     const jP = "image/png",
+       vP = [134, 22, 135, 150, 246, 214, 150, 54];
+ 
+     function yP(PP) {
+       const JP = new DataView(PP.buffer, PP.byteOffset, PP.byteLength);
+       let RP = 0;
+       for (let SP = 0; SP < vP.length; SP++)
+ ... (62 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L30-L43` → after: `L87-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L87-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/670.js#L87-L186) · [Before (L30-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/670.js#L30-L43)

```diff
-           Sb = function(bb, Lb, Qb, Yb) {
-             const Vb = new Uint16Array(4),
-               Hb = new Uint16Array(Qb * Yb),
-               Sb = Qb / 4,
-               rb = Yb / 4;
-             for (let fb = 0; fb < rb; fb++)
-               for (let Yb = 0; Yb < Sb; Yb++) {
-                 const rb = Lb + 8 * (fb * Sb + Yb);
-                 Vb[0] = bb[rb] | bb[rb + 1] << 8, Vb[1] = bb[rb + 2] | bb[rb + 3] << 8, Vb[2] = (2 * (31 & Vb[0]) + 1 * (31 & Vb[1])) / 3 | (2 * (2016 & Vb[0]) + 1 * (2016 & Vb[1])) / 3 & 2016 | (2 * (63488 & Vb[0]) + 1 * (63488 & Vb[1])) / 3 & 63488, Vb[3] = (2 * (31 & Vb[1]) +  … [truncated]
-                 for (let Lb = 0; Lb < 4; Lb++) {
-                   const Sb = bb[rb + 4 + Lb];
-                   let mb = (4 * fb + Lb) * Qb + 4 * Yb;
-                   Hb[mb++] = Vb[3 & Sb], Hb[mb++] = Vb[Sb >> 2 & 3], Hb[mb++] = Vb[Sb >> 4 & 3], Hb[mb] = Vb[Sb >> 6 & 3]
-                 }
+           const RP = JP.createTexture(null, !0, !0, null, 1, null, (PP => {
+             jP(PP)
+           }), PP);
+           AP?.onEffectCreatedObservable.addOnce((GP => {
+             GP.executeWhenCompiled((() => {
+               AP.externalTextureSamplerBinding = !0, AP.onApply = AP => {
+                 AP._bindTexture("textureSampler", RP), AP.setFloat2("scale", 1, JP._features.needsInvertingBitmap && PP instanceof ImageBitmap ? -1 : 1)
+               }, JP.scenes.length && (JP.scenes[0].postProcessManager.directRender([AP], wP, !0, sP, SP), JP.restoreDefaultFramebuffer(), RP.dispose(), URL.revokeObjectURL(fP), gP())
+             }))
+           }))
+         } else {
+           if (JP._uploadImageToTexture(IP, PP, sP, SP), GP) {
+             const RP = lP[SP];
+             RP && JP._uploadImageToTexture(RP._texture, PP, sP, 0)
+           }
+           gP()
+ ... (84 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L198-L212` → after: `L190-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L190-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/670.js#L190-L192) · [Before (L198-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/670.js#L198-L212)

```diff
-         else {
-           bb.width = fb.width, bb.height = fb.height, bb.generateMipMaps = Lb.fileInfo.images[Vb].levels.length > 1;
-           const Yb = ib.GetInternalFormatFromBasisFormat(Lb.format, Qb);
-           bb.format = Yb, Tb(bb, Qb);
-           const rb = Lb.fileInfo.images[Vb].levels;
-           for (let Lb = 0; Lb < rb.length; Lb++) {
-             const Hb = rb[Lb];
-             Qb._uploadCompressedDataToTextureDirectly(bb, Yb, Hb.width, Hb.height, Hb.transcodedPixels, Vb, Lb)
-           }!Qb._features.basisNeedsPOT || Math.log2(bb.width) % 1 === 0 && Math.log2(bb.height) % 1 === 0 || (Hb.d.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with  … [truncated]
-         }
-       }
-     }, ib = {
-       JSModuleURL: mb.JSModuleURL,
-       WasmModuleURL: mb.WasmModuleURL,
-       GetInternalFormatFromBasisFormat: (bb, Lb) => {
+           DP.push(wP)
+         }
+       if (await Promise.all(DP), JP.length < IP) {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L214-L216` → after: `L194-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L194-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/670.js#L194-L198) · [Before (L214-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/670.js#L214-L216)

```diff
-         switch (bb) {
-           case Yb.cTFETC1:
-             Qb = 36196;
+         const AP = Math.pow(2, IP - 1 - JP.length),
+           fP = AP * AP * 4;
+         switch (PP.type) {
+           case 0:
+             RP = new Uint8Array(fP);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L218-L219` → after: `L200-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/670.js#L200-L201) · [Before (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/670.js#L218-L219)

```diff
-           case Yb.cTFBC1:
-             Qb = 33776;
+           case 2:
+             RP = new Uint16Array(fP);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L221-L238` → after: `L203-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L203-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/670.js#L203-L222) · [Before (L221-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/670.js#L221-L238)

```diff
-           case Yb.cTFBC4:
-             Qb = 33779;
-             break;
-           case Yb.cTFASTC_4x4:
-             Qb = 37808;
-             break;
-           case Yb.cTFETC2:
-             Qb = 37496;
-             break;
-           case Yb.cTFBC7:
-             Qb = 36492
-         }
-         if (void 0 === Qb) throw "The chosen Basis transcoder format is not currently supported";
-         return Qb
-       },
-       TranscodeAsync: Gb,
- ... (2 more removed lines; see GitHub link above)
+           case 1:
+             RP = new Float32Array(fP)
+         }
+         for (let sP = JP.length; sP < IP; sP++)
+           for (let JP = 0; JP < 6; JP++) vP._uploadArrayBufferViewToTexture(xP?.texture || PP, RP, JP, sP)
+       }
+       if (xP) {
+         const JP = PP._irradianceTexture;
+         PP._irradianceTexture = null, vP._releaseTexture(PP), xP._swapAndDie(PP), PP._irradianceTexture = JP
+       }
+       pP && pP.dispose(), zP && (PP._lodTextureHigh && PP._lodTextureHigh._texture && (PP._lodTextureHigh._texture.isReady = !0), PP._lodTextureMid && PP._lodTextureMid._texture && (PP._lodTextureMid._texture.isReady = !0), PP._lodTextureLow && PP._lodTextureLow._texture && (PP._ … [truncated]
+     }
+ 
+     function TP(PP, JP) {
+       const RP = (JP = zP(JP)).irradiance;
+       if (!RP) return;
+ ... (4 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L245` → after: `L229-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L229-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/670.js#L229-L372) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/670.js#L245)

```diff
-         const Sb = Lb.MG().getCaps(),
+         const sP = yP(PP);
+         if (sP) {
+           JP.width = sP.width, JP.height = sP.width;
+           try {
+             (0, hP.d)(), TP(JP, sP), LP(JP, PP, sP).then((() => {
+               JP.isReady = !0, JP.onLoadedObservable.notifyObservers(JP), JP.onLoadedObservable.clear(), AP && AP()
+             }), (PP => {
+               fP?.("Can not upload environment levels", PP)
+             }))
+           } catch (SP) {
+             fP?.("Can not upload environment file", SP)
+           }
+         } else fP && fP("Can not parse the environment file", null)
+       }
+       loadData() {
+         throw ".env not supported in 2d."
+ ... (128 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L247-L253` → after: `L374-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L374-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/670.js#L374-L409) · [Before (L247-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/670.js#L247-L253)

```diff
-             supportedCompressionFormats: {
-               etc1: !!Sb.etc1,
-               s3tc: !!Sb.s3tc,
-               pvrtc: !!Sb.pvrtc,
-               etc2: !!Sb.etc2,
-               astc: !!Sb.astc,
-               bc7: !!Sb.bptc
+             ...PP,
+             ...fP,
+             size: RP
+           }
+         }
+         const AP = new sP.b;
+         let lP = 0;
+         const wP = 2 / PP.size,
+           IP = wP,
+           gP = .5 * wP,
+           jP = gP - 1;
+         for (let sP = 0; sP < 6; sP++) {
+           const JP = this._FileFaces[sP],
+             RP = PP[JP.name];
+           let vP = jP;
+           const yP = 5 === PP.format ? 4 : 3;
+ ... (20 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L255-L279` → after: `L411-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L411-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/670.js#L411-L454) · [Before (L255-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/670.js#L255-L279)

```diff
-           };
-         Gb(bb, rb).then((bb => {
-           const Qb = bb.fileInfo.images[0].levels.length > 1 && Lb.generateMipMaps;
-           kb(Lb, bb), Lb.MG()._setCubeMapTextureParams(Lb, Qb), Lb.isReady = !0, Lb.onLoadedObservable.notifyObservers(Lb), Lb.onLoadedObservable.clear(), Yb && Yb()
-         })).catch((bb => {
-           Vb.g.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), Lb.isReady = !0, Hb && Hb(bb)
-         }))
-       }
-       loadData(bb, Lb, Qb) {
-         const Yb = Lb.MG().getCaps(),
-           Hb = {
-             supportedCompressionFormats: {
-               etc1: !!Yb.etc1,
-               s3tc: !!Yb.s3tc,
-               pvrtc: !!Yb.pvrtc,
-               etc2: !!Yb.etc2,
- ... (9 more removed lines; see GitHub link above)
+             vP += IP
+           }
+         }
+         const vP = 6 * (4 * Math.PI) / 6 / lP;
+         return AP.scaleInPlace(vP), AP.convertIncidentRadianceToIrradiance(), AP.convertIrradianceToLambertianRadiance(), sP.f.FromHarmonics(AP)
+       }
+     }
+     wP._FileFaces = [new lP("right", new AP.s(1, 0, 0), new AP.s(0, 0, -1), new AP.s(0, -1, 0)), new lP("left", new AP.s(-1, 0, 0), new AP.s(0, 0, 1), new AP.s(0, -1, 0)), new lP("up", new AP.s(0, 1, 0), new AP.s(1, 0, 0), new AP.s(0, 0, 1)), new lP("down", new AP.s(0, -1, 0), ne … [truncated]
+   },
+   57856: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => sP
+     });
+     var AP = RP(57846),
+       fP = RP(57865);
+     class sP {
+ ... (28 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L281-L283` → after: `L456-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L456-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/670.js#L456-L461) · [Before (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/670.js#L281-L283)

```diff
-         })).catch((bb => {
-           Vb.g.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), Vb.g.Warn(`Failed to transcode Basis file: ${bb}`), Qb(0, 0, !1, !1, (() => {}), !0)
-         }))
+         };
+         GP && (SP ? lP() : PP.onLoadObservable.addOnce(lP))
+       }
+       static async EncodeTextureToRGBD(PP, JP) {
+         let AP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         return JP.Ky().isWebGPU ? await RP.e(705).then((() => RP(68389))) : await RP.e(687).then((() => RP(68383))), await (0, fP.d)("rgbdEncode", PP, JP, AP, 1, 5)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/671.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/671.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59)

#### 1. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L4-L936` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/671.js#L4) · [Before (L4-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/671.js#L4-L936)

```diff
-   57432: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       b: () => ib
-     });
-     var Yb = Qb(40655),
-       Vb = Qb(40628),
-       Hb = Qb(44671),
-       Sb = Qb(44345),
-       rb = Qb(44115),
-       fb = Qb(42366),
-       mb = Qb(44326),
-       Ab = Qb(44362),
-       Fb = Qb(40638),
-       wb = Qb(44076),
-       Xb = Qb(44306),
-       Gb = Qb(44395);
- ... (917 more removed lines; see GitHub link above)
+   57823: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L938-L944` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/671.js#L6) · [Before (L938-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/671.js#L938-L944)

```diff
-       Dispose: () => ab,
-       DumpData: () => ib,
-       DumpDataAsync: () => kb,
-       DumpFramebuffer: () => Tb,
-       DumpTools: () => lb,
-       EncodeImageAsync: () => Gb,
-       RegisterDumpTools: () => sb
+       _IESTextureLoader: () => GP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L946-L1057` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/671.js#L8) · [Before (L946-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/671.js#L946-L1057)

```diff
-     var Yb = Qb(44185),
-       Vb = Qb(57420),
-       Hb = Qb(44290),
-       Sb = Qb(40659),
-       rb = Qb(40647),
-       fb = Qb(42366),
-       mb = Qb(44250),
-       Ab = Qb(44189);
-     let Fb = null;
-     async function wb() {
-       return Fb || (Fb = async function() {
-         const bb = rb.e.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
-         bb instanceof OffscreenCanvas && fb.d.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
-         const {
-           ThinEngine: Lb
-         } = await Promise.resolve().then((() => Qb(44018)));
- ... (96 more removed lines; see GitHub link above)
+     var AP = RP(41003);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L1059-L1063` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/671.js#L10-L11) · [Before (L1059-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/671.js#L1059-L1063)

```diff
-     function ib(bb, Lb, Qb, Yb) {
-       let Vb = arguments.length > 5 ? arguments[5] : void 0;
-       void 0 !== Vb || Yb || (Vb = ""), kb(bb, Lb, Qb, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", Vb, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.len … [truncated]
-         Yb && Yb(bb)
-       }))
+     function fP(PP) {
+       return PP.split(" ").filter((PP => "" !== PP)).map((PP => parseFloat(PP)))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L1066-L1069` → after: `L14-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L14-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/671.js#L14-L18) · [Before (L1066-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/671.js#L1066-L1069)

```diff
-     function ab() {
-       Fb && (Fb?.then((bb => {
-         bb.canvas instanceof HTMLCanvasElement && bb.canvas.remove(), bb.dumpEngine && (bb.dumpEngine.engine.dispose(), bb.dumpEngine.renderer.dispose(), bb.dumpEngine.wrapper.dispose())
-       })), Fb = null)
+     function sP(PP, JP, RP) {
+       for (; RP.length !== JP;) {
+         const JP = fP(PP.lines[PP.index++]);
+         RP.push(...JP)
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L1079-L1082` → after: `L21-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L21-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/671.js#L21-L44) · [Before (L1079-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/671.js#L1079-L1082)

```diff
-     function sb() {
-       if (Nb) return;
-       Nb = !0;
-       Hb.g.DumpData = ib, Hb.g.DumpDataAsync = kb, Hb.g.DumpFramebuffer = Tb
+     function SP(PP, JP, RP) {
+       let fP = 0,
+         sP = 0,
+         SP = 0,
+         GP = 0,
+         lP = 0,
+         wP = 0;
+       for (let AP = 0; AP < PP.numberOfHorizontalAngles - 1; AP++)
+         if (RP < PP.horizontalAngles[AP + 1] || AP === PP.numberOfHorizontalAngles - 2) {
+           sP = AP, SP = PP.horizontalAngles[AP], GP = PP.horizontalAngles[AP + 1];
+           break
+         } for (let AP = 0; AP < PP.numberOfVerticalAngles - 1; AP++)
+         if (JP < PP.verticalAngles[AP + 1] || AP === PP.numberOfVerticalAngles - 2) {
+           fP = AP, lP = PP.verticalAngles[AP], wP = PP.verticalAngles[AP + 1];
+           break
+         } const IP = GP - SP,
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L1084-L1117` → after: `L46-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L46-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/671.js#L46-L48) · [Before (L1084-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/671.js#L1084-L1117)

```diff
-   },
-   57427: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       d: () => Xb,
-       f: () => Gb,
-       i: () => Tb
-     });
-     var Yb = Qb(44671),
-       Vb = Qb(57432),
-       Hb = Qb(44185),
-       Sb = Qb(57417),
-       rb = Qb(44202),
-       fb = Qb(57440),
-       mb = Qb(44189);
-     class Ab extends Sb.d {
-       getClassName() {
- ... (18 more removed lines; see GitHub link above)
+     class GP {
+       constructor() {
+         this.supportCascades = !1
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L1119-L1120` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/671.js#L50-L51) · [Before (L1119-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/671.js#L1119-L1120)

```diff
-       static _Parse(bb, Lb, Qb, Yb) {
-         return rb.b.Parse((() => new Ab(bb.name, bb.options, Lb, bb.renderTargetSamplingMode, bb._engine, bb.reusable)), bb, Qb, Yb)
+       loadCubeData() {
+         throw ".ies not supported in Cube."
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L1122-L1137` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/671.js#L53-L54) · [Before (L1122-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/671.js#L1122-L1137)

```diff
-     }(() => {
-       var bb;
-       let Lb, Qb = Sb.d,
-         Yb = [];
-       bb = class extends Qb {
-         get face() {
-           return this._effectWrapper.face
-         }
-         set face(bb) {
-           this._effectWrapper.face = bb
-         }
-         getClassName() {
-           return "PassCubePostProcess"
-         }
-         constructor(bb, Lb) {
-           let Qb = arguments.length > 4 ? arguments[4] : void 0;
+       loadData(PP, JP, RP) {
+         const AP = function(PP) {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L1139-L1382` → after: `L56-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L56-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/671.js#L56-L65) · [Before (L1139-L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/671.js#L1139-L1382)

```diff
-             size: "number" === typeof Lb ? Lb : void 0,
-             camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-             samplingMode: arguments.length > 3 ? arguments[3] : void 0,
-             engine: Qb,
-             reusable: arguments.length > 5 ? arguments[5] : void 0,
-             textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
-             blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-             ...Lb
-           };
-           super(bb, fb.f.FragmentUrl, {
-             effectWrapper: "number" !== typeof Lb && Lb.effectWrapper ? void 0 : new fb.c(bb, Qb, Vb),
-             ...Vb
-           }), (0, Hb.l)(this, Yb)
-         }
-         static _Parse(Lb, Qb, Yb, Vb) {
-           return rb.b.Parse((() => new bb(Lb.name, Lb.options, Qb, Lb.renderTargetSamplingMode, Lb._engine, Lb.reusable)), Lb, Yb, Vb)
- ... (228 more removed lines; see GitHub link above)
+               lines: new TextDecoder("utf-8").decode(PP).split("\n"),
+               index: 0
+             },
+             RP = {
+               version: JP.lines[0],
+               candelaValues: [],
+               horizontalAngles: [],
+               verticalAngles: [],
+               numberOfHorizontalAngles: 0,
+               numberOfVerticalAngles: 0
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L1384-L2017` → after: `L67-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L67-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/671.js#L67-L99) · [Before (L1384-L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/671.js#L1384-L2017)

```diff
-             const Lb = fb.renderTarget;
-             Lb && (Sb.postProcessManager.directRender([mb], Lb), rb.unBindFramebuffer(Lb), fb.disposeFramebufferObjects(), mb.dispose(), fb.getInternalTexture().isReady = !0)
-           }))
-         })), fb
-       },
-       ApplyPostProcess: Xb,
-       ToHalfFloat: wb.j,
-       FromHalfFloat: wb.c,
-       GetTextureDataAsync: Gb
-     }
-   },
-   57417: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       d: () => Gb
-     });
-     var Yb = Qb(44185),
- ... (618 more removed lines; see GitHub link above)
+           for (JP.index = 1; JP.lines.length > 0 && !JP.lines[JP.index].includes("TILT=");) JP.index++;
+           JP.lines[JP.index].includes("INCLUDE"), JP.index++;
+           const AP = fP(JP.lines[JP.index++]);
+           RP.numberOfLights = AP[0], RP.lumensPerLamp = AP[1], RP.numberOfVerticalAngles = AP[3], RP.numberOfHorizontalAngles = AP[4], RP.photometricType = AP[5], RP.unitsType = AP[6], RP.width = AP[7], RP.length = AP[8], RP.height = AP[9], JP.index++;
+           for (let fP = 0; fP < RP.numberOfHorizontalAngles; fP++) RP.candelaValues[fP] = [];
+           sP(JP, RP.numberOfVerticalAngles, RP.verticalAngles), sP(JP, RP.numberOfHorizontalAngles, RP.horizontalAngles);
+           for (let fP = 0; fP < RP.numberOfHorizontalAngles; fP++) sP(JP, RP.numberOfVerticalAngles, RP.candelaValues[fP]);
+           let GP = -1;
+           for (let fP = 0; fP < RP.numberOfHorizontalAngles; fP++)
+             for (let PP = 0; PP < RP.numberOfVerticalAngles; PP++) GP = Math.max(GP, RP.candelaValues[fP][PP]);
+           if (GP > 0)
+             for (let fP = 0; fP < RP.numberOfHorizontalAngles; fP++)
+               for (let PP = 0; PP < RP.numberOfVerticalAngles; PP++) RP.candelaValues[fP][PP] /= GP;
+           const lP = 180,
+             wP = 360,
+             IP = new Float32Array(64800),
+ ... (17 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/672.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/672.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989)

#### 1. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/672.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/672.js#L4)

```diff
-   57455: (bb, Lb, Qb) => {
+   57836: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/672.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/672.js#L6)

```diff
-       _HDRTextureLoader: () => Ab
+       _BasisTextureLoader: () => LP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L8-L44` → after: `L8-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/672.js#L8-L34) · [Before (L8-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/672.js#L8-L44)

```diff
-     var Yb = Qb(40628);
-     class Vb {
-       static ConvertPanoramaToCubemap(bb, Lb, Qb, Yb) {
-         let Vb, Hb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           Sb = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-         if (!bb) throw "ConvertPanoramaToCubemap: input cannot be null";
-         if (bb.length != Lb * Qb * 3) {
-           if (bb.length != Lb * Qb * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
-           Vb = 4
-         } else Vb = 3;
-         return {
-           front: this.CreateCubemapTexture(Yb, this.FACE_FRONT, bb, Lb, Qb, Hb, Sb, Vb),
-           back: this.CreateCubemapTexture(Yb, this.FACE_BACK, bb, Lb, Qb, Hb, Sb, Vb),
-           left: this.CreateCubemapTexture(Yb, this.FACE_LEFT, bb, Lb, Qb, Hb, Sb, Vb),
-           right: this.CreateCubemapTexture(Yb, this.FACE_RIGHT, bb, Lb, Qb, Hb, Sb, Vb),
-           up: this.CreateCubemapTexture(Yb, this.FACE_UP, bb, Lb, Qb, Hb, Sb, Vb),
- ... (21 more removed lines; see GitHub link above)
+     var AP, fP = RP(44651),
+       sP = RP(42702),
+       SP = RP(45023),
+       GP = RP(44389);
+ 
+     function lP() {
+       const PP = 0,
+         JP = 1,
+         RP = 2,
+         AP = 3,
+         fP = 6,
+         sP = 8,
+         SP = 9,
+         GP = 10,
+         lP = 14;
+       let wP = null;
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L47-L52` → after: `L37-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L37-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/672.js#L37-L58) · [Before (L47-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/672.js#L47-L52)

```diff
-                 const Ab = fb.subtract(Hb).scale(kb).add(Hb);
-                 Ab.normalize();
-                 const Fb = this.CalcProjectionSpherical(Ab, Qb, Yb, Vb, rb, Sb);
-                 mb[ib * bb * 3 + 3 * Lb + 0] += Fb.r * wb, mb[ib * bb * 3 + 3 * Lb + 1] += Fb.g * wb, mb[ib * bb * 3 + 3 * Lb + 2] += Fb.b * wb, Hb = Hb.add(Xb), fb = fb.add(Gb)
-               }
-             kb += Tb * Fb
+                 const GP = JP + 8 * (lP * SP + AP);
+                 fP[0] = PP[GP] | PP[GP + 1] << 8, fP[1] = PP[GP + 2] | PP[GP + 3] << 8, fP[2] = (2 * (31 & fP[0]) + 1 * (31 & fP[1])) / 3 | (2 * (2016 & fP[0]) + 1 * (2016 & fP[1])) / 3 & 2016 | (2 * (63488 & fP[0]) + 1 * (63488 & fP[1])) / 3 & 63488, fP[3] = (2 * (31 & fP[1]) +  … [truncated]
+                 for (let JP = 0; JP < 4; JP++) {
+                   const SP = PP[GP + 4 + JP];
+                   let wP = (4 * lP + JP) * RP + 4 * AP;
+                   sP[wP++] = fP[3 & SP], sP[wP++] = fP[SP >> 2 & 3], sP[wP++] = fP[SP >> 4 & 3], sP[wP] = fP[SP >> 6 & 3]
+                 }
+               }
+             return sP
+           }(SP, 0, PP.getImageWidth(JP, RP) + 3 & -4, PP.getImageHeight(JP, RP) + 3 & -4)
+         }
+         return SP
+       }
+       onmessage = gP => {
+         if ("init" === gP.data.action) {
+           if (gP.data.url) try {
+ ... (6 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L55-L152` → after: `L235-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L235-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/672.js#L235-L238) · [Before (L55-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/672.js#L55-L152)

```diff
-       }
-       static CalcProjectionSpherical(bb, Lb, Qb, Yb, Vb, Hb) {
-         let Sb = Math.atan2(bb.z, bb.x);
-         const rb = Math.acos(bb.y);
-         for (; Sb < -Math.PI;) Sb += 2 * Math.PI;
-         for (; Sb > Math.PI;) Sb -= 2 * Math.PI;
-         let fb = Sb / Math.PI;
-         const mb = rb / Math.PI;
-         fb = .5 * fb + .5;
-         let Ab = Math.round(fb * Qb);
-         Ab < 0 ? Ab = 0 : Ab >= Qb && (Ab = Qb - 1);
-         let Fb = Math.round(mb * Yb);
-         Fb < 0 ? Fb = 0 : Fb >= Yb && (Fb = Yb - 1);
-         const wb = Hb ? Yb - Fb - 1 : Fb;
-         return {
-           r: Lb[wb * Qb * Vb + Ab * Vb + 0],
- ... (82 more removed lines; see GitHub link above)
+       },
+       TranscodeAsync: yP,
+       LoadTextureFromTranscodeResult: pP
+     };
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L157-L158` → after: `L243-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L243-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/672.js#L243-L261) · [Before (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/672.js#L157-L158)

```diff
-       loadCubeData() {
-         throw ".hdr not supported in Cube."
+       loadCubeData(PP, JP, RP, AP, sP) {
+         if (Array.isArray(PP)) return;
+         const SP = JP.Ky().getCaps(),
+           GP = {
+             supportedCompressionFormats: {
+               etc1: !!SP.etc1,
+               s3tc: !!SP.s3tc,
+               pvrtc: !!SP.pvrtc,
+               etc2: !!SP.etc2,
+               astc: !!SP.astc,
+               bc7: !!SP.bptc
+             }
+           };
+         yP(PP, GP).then((PP => {
+           const RP = PP.fileInfo.images[0].levels.length > 1 && JP.generateMipMaps;
+           pP(JP, PP), JP.Ky()._setCubeMapTextureParams(JP, RP), JP.isReady = !0, JP.onLoadedObservable.notifyObservers(JP), JP.onLoadedObservable.clear(), AP && AP()
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L161-L169` → after: `L264-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L264-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/672.js#L264-L282) · [Before (L161-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/672.js#L161-L169)

```diff
-         const Yb = new Uint8Array(bb.buffer, bb.byteOffset, bb.byteLength),
-           Vb = rb(Yb),
-           Hb = fb(Yb, Vb),
-           Sb = Vb.width * Vb.height,
-           mb = new Float32Array(4 * Sb);
-         for (let rb = 0; rb < Sb; rb += 1) mb[4 * rb] = Hb[3 * rb], mb[4 * rb + 1] = Hb[3 * rb + 1], mb[4 * rb + 2] = Hb[3 * rb + 2], mb[4 * rb + 3] = 1;
-         Qb(Vb.width, Vb.height, Lb.generateMipMaps, !1, (() => {
-           const bb = Lb.MG();
-           Lb.type = 1, Lb.format = 5, Lb._gammaSpace = !1, bb._uploadDataToTextureDirectly(Lb, mb)
+         const AP = JP.Ky().getCaps(),
+           sP = {
+             supportedCompressionFormats: {
+               etc1: !!AP.etc1,
+               s3tc: !!AP.s3tc,
+               pvrtc: !!AP.pvrtc,
+               etc2: !!AP.etc2,
+               astc: !!AP.astc,
+               bc7: !!AP.bptc
+             }
+           };
+         yP(PP, sP).then((PP => {
+           const AP = PP.fileInfo.images[0].levels[0],
+             fP = PP.fileInfo.images[0].levels.length > 1 && JP.generateMipMaps;
+           RP(AP.width, AP.height, fP, -1 !== PP.format, (() => {
+             pP(JP, PP)
+ ... (3 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/673.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/673.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/673.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/673.js#L4-L6)

```diff
-   57463: (bb, Lb, Qb) => {
-     Qb.r(Lb), Qb.d(Lb, {
-       _KTXTextureLoader: () => Gb
+   57872: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => xP
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L8` → after: `L8-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/673.js#L8-L19) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/673.js#L8)

```diff
-     var Yb = Qb(42366);
+     var AP = RP(40997),
+       fP = RP(40968),
+       sP = RP(45023),
+       SP = RP(44688),
+       GP = RP(44483),
+       lP = RP(42702),
+       wP = RP(44672),
+       IP = RP(44697),
+       gP = RP(40981),
+       jP = RP(44446),
+       vP = RP(44662),
+       yP = RP(44748);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L10-L23` → after: `L21-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L21-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/673.js#L21-L50) · [Before (L10-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/673.js#L10-L23)

```diff
-       constructor(bb, Lb) {
-         if (this.data = bb, this.isInvalid = !1, !Vb.IsValid(bb)) return this.isInvalid = !0, void Yb.d.Error("texture missing KTX identifier");
-         const Qb = Uint32Array.BYTES_PER_ELEMENT,
-           Hb = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * Qb),
-           Sb = 67305985 === Hb.getUint32(0, !0);
-         return this.glType = Hb.getUint32(1 * Qb, Sb), this.glTypeSize = Hb.getUint32(2 * Qb, Sb), this.glFormat = Hb.getUint32(3 * Qb, Sb), this.glInternalFormat = Hb.getUint32(4 * Qb, Sb), this.glBaseInternalFormat = Hb.getUint32(5 * Qb, Sb), this.pixelWidth = Hb.getUint32(6 *  … [truncated]
-       }
-       uploadLevels(bb, Lb) {
-         switch (this.loadType) {
-           case Vb.COMPRESSED_2D:
-             this._upload2DCompressedLevels(bb, Lb);
-           case Vb.TEX_2D:
-           case Vb.COMPRESSED_3D:
-           case Vb.TEX_3D:
+       get renderList() {
+         return this._renderList
+       }
+       set renderList(PP) {
+         this._renderList !== PP && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), PP && (this._unObserveRenderList = (0, gP.g)(PP, this._renderListHasChanged)), this._renderList = PP)
+       }
+       get disableImageProcessing() {
+         return this._disableImageProcessing
+       }
+       set disableImageProcessing(PP) {
+         PP !== this._disableImageProcessing && (this._disableImageProcessing = PP, this._scene.markAllMaterialsAsDirty(64))
+       }
+       get disableDepthPrePass() {
+         return this._disableDepthPrePass
+       }
+       set disableDepthPrePass(PP) {
+ ... (14 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L26-L36` → after: `L53-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L53-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/673.js#L53-L68) · [Before (L26-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/673.js#L26-L36)

```diff
-       _upload2DCompressedLevels(bb, Lb) {
-         let Qb = Vb.HEADER_LEN + this.bytesOfKeyValueData,
-           Yb = this.pixelWidth,
-           Hb = this.pixelHeight;
-         const Sb = Lb ? this.numberOfMipmapLevels : 1;
-         for (let Vb = 0; Vb < Sb; Vb++) {
-           const Lb = new Int32Array(this.data.buffer, this.data.byteOffset + Qb, 1)[0];
-           Qb += 4;
-           for (let Sb = 0; Sb < this.numberOfFaces; Sb++) {
-             const rb = new Uint8Array(this.data.buffer, this.data.byteOffset + Qb, Lb);
-             bb.MG()._uploadCompressedDataToTextureDirectly(bb, bb.format, Yb, Hb, rb, Sb, Vb), Qb += Lb, Qb += 3 - (Lb + 3) % 4
+       get renderPassIds() {
+         return this._renderPassIds
+       }
+       get currentRefreshId() {
+         return this._currentRefreshId
+       }
+       getActiveMeshes() {
+         return this._activeMeshes
+       }
+       setMaterialForRendering(PP, JP) {
+         let RP;
+         RP = Array.isArray(PP) ? PP : [PP];
+         for (let AP = 0; AP < RP.length; ++AP)
+           for (let PP = 0; PP < this.options.numPasses; ++PP) {
+             let fP = RP[AP];
+             RP[AP].jU && (fP = RP[AP].uIP), fP.setMaterialForRenderPass(this._renderPassIds[PP], void 0 !== JP ? Array.isArray(JP) ? JP[PP] : JP : void 0)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L41-L46` → after: `L71-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L71-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/673.js#L71-L78) · [Before (L41-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/673.js#L41-L46)

```diff
-       static IsValid(bb) {
-         if (bb.byteLength >= 12) {
-           const Lb = new Uint8Array(bb.buffer, bb.byteOffset, 12);
-           if (171 === Lb[0] && 75 === Lb[1] && 84 === Lb[2] && 88 === Lb[3] && 32 === Lb[4] && 49 === Lb[5] && 49 === Lb[6] && 187 === Lb[7] && 13 === Lb[8] && 10 === Lb[9] && 26 === Lb[10] && 10 === Lb[11]) return !0
-         }
-         return !1
+       _freezeActiveMeshes(PP) {
+         this._freezeActiveMeshesCancel = (0, jP.d)((() => this._checkReadiness()), (() => {
+           if (this._freezeActiveMeshesCancel = null, PP)
+             for (let PP = 0; PP < this._activeMeshes.length; PP++) this._activeMeshes.data[PP]._freeze();
+           this._prepareRenderingManager(0, !0), this._isFrozen = !0
+         }), ((PP, JP) => {
+           this._freezeActiveMeshesCancel = null, JP ? (lP.e.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), PP && lP.e.Error(PP)) : (lP.e.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), PP && (lP.e.E … [truncated]
+         }))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L48-L70` → after: `L80-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L80-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/673.js#L80-L149) · [Before (L48-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/673.js#L48-L70)

```diff
-     }
-     Vb.HEADER_LEN = 64, Vb.COMPRESSED_2D = 0, Vb.COMPRESSED_3D = 1, Vb.TEX_2D = 2, Vb.TEX_3D = 3;
-     var Hb, Sb, rb, fb = Qb(57466),
-       mb = Qb(44290);
- 
-     function Ab(bb, Lb) {
-       const Qb = Lb?.jsDecoderModule || KTX2DECODER;
-       bb && (bb.wasmBaseUrl && (Qb.Transcoder.WasmBaseUrl = bb.wasmBaseUrl), bb.wasmUASTCToASTC && (Qb.LiteTranscoder_UASTC_ASTC.WasmModuleURL = bb.wasmUASTCToASTC), bb.wasmUASTCToBC7 && (Qb.LiteTranscoder_UASTC_BC7.WasmModuleURL = bb.wasmUASTCToBC7), bb.wasmUASTCToRGBA_UNORM &&  … [truncated]
-     }
- 
-     function Fb(bb) {
-       let Lb;
-       "undefined" === typeof bb && "undefined" !== typeof KTX2DECODER && (bb = KTX2DECODER), onmessage = Qb => {
-         if (Qb.data) switch (Qb.data.action) {
-           case "init": {
-             const Yb = Qb.data.urls;
- ... (7 more removed lines; see GitHub link above)
+       _unfreezeActiveMeshes() {
+         this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
+         for (let PP = 0; PP < this._activeMeshes.length; PP++) this._activeMeshes.data[PP]._unFreeze();
+         this._isFrozen = !1
+       }
+       constructor(PP, JP, RP) {
+         this._unObserveRenderList = null, this._renderListHasChanged = (PP, JP) => {
+           const RP = this._renderList ? this._renderList.length : 0;
+           if (0 === JP && RP > 0 || 0 === RP)
+             for (const AP of this._scene.meshes) AP._markSubMeshesAsLightDirty()
+         }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticl … [truncated]
+           numPasses: 1,
+           doNotChangeAspectRatio: !0,
+           enableClusteredLights: !1,
+           ...RP
+         }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new IP.d(JP), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
+ ... (54 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L72-L93` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/673.js#L151) · [Before (L72-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/673.js#L72-L93)

```diff
-           case "setDefaultDecoderOptions":
-             bb.KTX2Decoder.DefaultDecoderOptions = Qb.data.options;
-             break;
-           case "decode":
-             Lb.decode(Qb.data.data, Qb.data.caps, Qb.data.options).then((bb => {
-               const Lb = [];
-               for (let Qb = 0; Qb < bb.mipmaps.length; ++Qb) {
-                 const Yb = bb.mipmaps[Qb];
-                 Yb && Yb.data && Lb.push(Yb.data.buffer)
-               }
-               postMessage({
-                 action: "decoded",
-                 success: !0,
-                 decodedData: bb
-               }, Lb)
-             })).catch((bb => {
- ... (6 more removed lines; see GitHub link above)
+           this._waitingRenderList = void 0
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L96-L107` → after: `L163-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L163-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/673.js#L163-L165) · [Before (L96-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/673.js#L96-L107)

```diff
-     }! function(bb) {
-       bb[bb.ETC1S = 0] = "ETC1S", bb[bb.UASTC4x4 = 1] = "UASTC4x4", bb[bb.RGBA32 = 2] = "RGBA32"
-     }(Hb || (Hb = {})),
-     function(bb) {
-       bb[bb.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", bb[bb.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", bb[bb.BC7_RGBA = 1] = "BC7_RGBA", bb[bb.BC3_RGBA = 2] = "BC3_RGBA", bb[bb.BC1_RGB = 3] = "BC1_RGB", bb[bb.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", bb[bb.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB",  … [truncated]
-     }(Sb || (Sb = {})),
-     function(bb) {
-       bb[bb.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", bb[bb.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", bb[bb.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", bb[bb.COMPRESSED_RGBA_S3TC_DXT5_EXT  … [truncated]
-     }(rb || (rb = {}));
-     class wb {
-       static GetDefaultNumWorkers() {
-         return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
+       initRender(PP, JP) {
+         const RP = this.activeCamera ?? this._scene.activeCamera;
+         this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers … [truncated]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L109-L144` → after: `L167-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L167-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/673.js#L167-L169) · [Before (L109-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/673.js#L109-L144)

```diff
-       static _Initialize(bb) {
-         if (wb._WorkerPoolPromise || wb._DecoderModulePromise) return;
-         const Lb = {
-           wasmBaseUrl: mb.g.ScriptBaseUrl,
-           jsDecoderModule: mb.g.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
-           wasmUASTCToASTC: mb.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
-           wasmUASTCToBC7: mb.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
-           wasmUASTCToRGBA_UNORM: mb.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
-           wasmUASTCToRGBA_SRGB: mb.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
-           wasmUASTCToR8_UNORM: mb.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
-           wasmUASTCToRG8_UNORM: mb.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
-           jsMSCTranscoder: mb.g.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
-           wasmMSCTranscoder: mb.g.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
-           wasmZSTDDecoder: mb.g.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
-         };
-         bb && "function" === typeof Worker && "undefined" !== typeof URL ? wb._WorkerPoolPromise = new Promise((Qb => {
- ... (20 more removed lines; see GitHub link above)
+       finishRender() {
+         const PP = this._scene;
+         this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (PP.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), PP._activeCamera = this._currentSceneCamera, this._currentSceneCamera  … [truncated]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L146-L150` → after: `L171-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L171-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/673.js#L171-L176) · [Before (L146-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/673.js#L146-L150)

```diff
-       constructor(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wb.DefaultNumWorkers;
-         this._engine = bb;
-         const Qb = "object" === typeof Lb && Lb.workerPool || wb.WorkerPool;
-         if (Qb) wb._WorkerPoolPromise = Promise.resolve(Qb);
+       render() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const RP = this._engine.currentRenderPassId;
+         this._engine.currentRenderPassId = this._renderPassIds[PP], this.onBeforeRenderObservable.notifyObservers(PP);
+         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(PP);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L152-L154` → after: `L178-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L178-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/673.js#L178-L181) · [Before (L152-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/673.js#L152-L154)

```diff
-           "object" === typeof Lb ? wb._KTX2DecoderModule = Lb?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (wb._KTX2DecoderModule = KTX2DECODER);
-           const bb = "number" === typeof Lb ? Lb : Lb.numWorkers ?? wb.DefaultNumWorkers;
-           wb._Initialize(bb)
+           const JP = this._prepareRenderingManager(PP),
+             RP = this._scene.getOutlineRenderer?.(),
+             AP = RP?.enabled;
+           RP && (RP.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(PP), this._renderingManager.render(this.customRenderFunction, JP, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshe … [truncated]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L157-L207` → after: `L185-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L185-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/673.js#L185-L227) · [Before (L157-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/673.js#L157-L207)

```diff
-       async _uploadAsync(bb, Lb, Qb) {
-         const Yb = await this._decodeAsync(bb, Qb);
-         this._createTexture(Yb, Lb, Qb)
-       }
-       async _decodeAsync(bb, Lb) {
-         const Qb = this._engine.getCaps(),
-           Yb = {
-             astc: !!Qb.astc,
-             bptc: !!Qb.bptc,
-             s3tc: !!Qb.s3tc,
-             pvrtc: !!Qb.pvrtc,
-             etc2: !!Qb.etc2,
-             etc1: !!Qb.etc1
-           };
-         if (wb._WorkerPoolPromise) {
-           const Qb = await wb._WorkerPoolPromise;
- ... (35 more removed lines; see GitHub link above)
+       _checkReadiness() {
+         const PP = this._scene,
+           JP = this._engine.currentRenderPassId;
+         let RP = !0;
+         PP.getViewMatrix() || PP.updateTransformMatrix();
+         const AP = this.options.numPasses;
+         for (let fP = 0; fP < AP && RP; fP++) {
+           const JP = this.renderList ? this.renderList : PP.frameGraph ? PP.meshes : PP.getActiveMeshes().data,
+             sP = this.renderList || PP.frameGraph ? JP.length : PP.getActiveMeshes().length;
+           this._engine.currentRenderPassId = this._renderPassIds[fP], this.onBeforeRenderObservable.notifyObservers(fP);
+           let SP = null,
+             GP = sP;
+           this.getCustomRenderList && (SP = this.getCustomRenderList(fP, JP, sP), SP && (GP = SP.length)), SP || (SP = JP), this.options.doNotChangeAspectRatio || PP.updateTransformMatrix(!0);
+           for (let PP = 0; PP < GP && RP; ++PP) {
+             const JP = SP[PP];
+             if (!JP.isEnabled() || JP.isBlocked || !JP.isVisible || !JP.wW) continue;
+ ... (27 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L209` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/673.js#L229) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/673.js#L209)

```diff
-         throw new Error("KTX2 decoder module is not available")
+         return this._engine.currentRenderPassId = JP, RP
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L211-L226` → after: `L231-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L231-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/673.js#L231-L288) · [Before (L211-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/673.js#L211-L226)

```diff
-       _createTexture(bb, Lb, Qb) {
-         if ((bb.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
-         this._engine._bindTextureDirectly(3553, Lb), Qb && (Qb.transcodedFormat = bb.transcodedFormat, Qb.isInGammaSpace = bb.isInGammaSpace, Qb.hasAlpha = bb.hasAlpha, Qb.transcoderName = bb.transcoderName);
-         let Yb = !0;
-         switch (bb.transcodedFormat) {
-           case 32856:
-             Lb.type = 0, Lb.format = 5;
-             break;
-           case 33321:
-             Lb.type = 0, Lb.format = 6;
-             break;
-           case 33323:
-             Lb.type = 0, Lb.format = 7;
-             break;
-           default:
-             Lb.format = bb.transcodedFormat, Yb = !1
+       _prepareRenderingManager() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const RP = this._scene;
+         let AP, fP, sP = null;
+         const SP = this.renderList ? this.renderList : RP.frameGraph ? RP.meshes : RP.getActiveMeshes().data,
+           GP = this.renderList || RP.frameGraph ? SP.length : RP.getActiveMeshes().length;
+         if (this.getCustomRenderList && (sP = this.getCustomRenderList(PP, SP, GP)), sP) AP = sP.length, fP = this.forceLayerMaskCheck;
+         else {
+           if (this._defaultRenderListPrepared && !JP && !this._engine.isWebGPU) return SP;
+           this._defaultRenderListPrepared = !0, sP = SP, AP = GP, fP = !this.renderList || this.forceLayerMaskCheck
+         }
+         const lP = RP.activeCamera,
+           wP = this.cameraForLOD ?? lP,
+           IP = RP.getBoundingBoxRenderer?.();
+         if (RP._activeMeshesFrozen && this._isFrozen) {
+ ... (42 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L228-L232` → after: `L290-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L290-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/673.js#L290-L303) · [Before (L228-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/673.js#L228-L232)

```diff
-         if (Lb._gammaSpace = bb.isInGammaSpace, Lb.generateMipMaps = bb.mipmaps.length > 1, Lb.width = bb.mipmaps[0].width, Lb.height = bb.mipmaps[0].height, bb.errors) throw new Error("KTX2 container - could not transcode the data. " + bb.errors);
-         for (let Vb = 0; Vb < bb.mipmaps.length; ++Vb) {
-           const Qb = bb.mipmaps[Vb];
-           if (!Qb || !Qb.data) throw new Error("KTX2 container - could not transcode one of the image");
-           Yb ? (Lb.width = Qb.width, Lb.height = Qb.height, this._engine._uploadDataToTextureDirectly(Lb, Qb.data, 0, Vb, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(Lb, bb.transcodedFormat, Qb.width, Qb.height, Qb.data, 0, Vb)
+         if (this.enableBoundingBoxRendering && IP && JP)
+           for (let gP = 0; gP < IP.renderList.length; gP++) {
+             const PP = IP.renderList.data[gP];
+             this._activeBoundingBoxes.push(PP)
+           }
+         if (this._scene.particlesEnabled && this.renderParticles) {
+           this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
+           const PP = this.particleSystemList || RP.jW;
+           for (let JP = 0; JP < PP.length; JP++) {
+             const RP = PP[JP],
+               AP = RP.emitter;
+             RP.isStarted() && AP && (!AP.position || AP.isEnabled()) && this._renderingManager.dispatchParticles(RP)
+           }
+           this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L234` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/673.js#L305) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/673.js#L234)

```diff
-         Lb._extension = ".ktx2", Lb.isReady = !0, this._engine._bindTextureDirectly(3553, null)
+         return sP
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L236-L239` → after: `L307-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L307-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/673.js#L307-L330) · [Before (L236-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/673.js#L236-L239)

```diff
-       static IsValid(bb) {
-         if (bb.byteLength >= 12) {
-           const Lb = new Uint8Array(bb.buffer, bb.byteOffset, 12);
-           if (171 === Lb[0] && 75 === Lb[1] && 84 === Lb[2] && 88 === Lb[3] && 32 === Lb[4] && 50 === Lb[5] && 48 === Lb[6] && 187 === Lb[7] && 13 === Lb[8] && 10 === Lb[9] && 26 === Lb[10] && 10 === Lb[11]) return !0
+       get renderingManager() {
+         return this._renderingManager
+       }
+       setRenderingOrder(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         this._renderingManager.setRenderingOrder(PP, JP, RP, AP)
+       }
+       setRenderingAutoClearDepthStencil(PP, JP) {
+         let RP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           AP = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         this._renderingManager.setRenderingAutoClearDepthStencil(PP, JP, RP, AP), this._renderingManager._useSceneAutoClearSetup = !1
+       }
+       clone() {
+         const PP = new zP(this.name, this._scene, this.options);
+ ... (8 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L241` → after: `L332-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L332-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/673.js#L332-L340) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/673.js#L241)

```diff
-         return !1
+         if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(),  … [truncated]
+           for (const RP of this._sceneUBOs) RP.dispose();
+         this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
+       }
+       _rebuild() {
+         this.refreshRate === zP.REFRESHRATE_RENDER_ONCE && (this.refreshRate = zP.REFRESHRATE_RENDER_ONCE)
+       }
+       freeRenderingGroups() {
+         this._renderingManager && this._renderingManager.freeRenderingGroups()
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L244-L357` → after: `L343-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L343-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/673.js#L343-L569) · [Before (L244-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/673.js#L244-L357)

```diff
- 
-     function Xb(bb) {
-       switch (bb) {
-         case 35916:
-           return 33776;
-         case 35918:
-           return 33778;
-         case 35919:
-           return 33779;
-         case 37493:
-           return 37492;
-         case 37497:
-           return 37496;
-         case 37495:
-           return 37494;
-         case 37840:
- ... (98 more removed lines; see GitHub link above)
+     zP.REFRESHRATE_RENDER_ONCE = 0, zP.REFRESHRATE_RENDER_ONEVERYFRAME = 1, zP.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
+     var pP = RP(44430);
+     class xP extends sP.h {
+       get renderListPredicate() {
+         return this._objectRenderer.renderListPredicate
+       }
+       set renderListPredicate(PP) {
+         this._objectRenderer.renderListPredicate = PP
+       }
+       get renderList() {
+         return this._objectRenderer.renderList
+       }
+       set renderList(PP) {
+         this._objectRenderer.renderList = PP
+       }
+       get particleSystemList() {
+ ... (211 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L359` → after: `L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/673.js#L571) · [Before (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/673.js#L359)

```diff
-         }), this._ktx2DecoderOptions = bb, bb
+         } else this._size = PP
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L361-L390` → after: `L573-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L573-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/673.js#L573-L741) · [Before (L361-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/673.js#L361-L390)

```diff
-     };
-     class Gb {
-       constructor() {
-         this.supportCascades = !1
-       }
-       loadCubeData(bb, Lb, Qb, Yb) {
-         if (Array.isArray(bb)) return;
-         Lb._invertVScale = !Lb.invertY;
-         const Hb = Lb.MG(),
-           Sb = new Vb(bb, 6),
-           rb = Xb(Sb.glInternalFormat);
-         null !== rb ? (Lb.format = rb, Lb._useSRGBBuffer = Hb._getUseSRGBBuffer(!0, !Lb.generateMipMaps), Lb._gammaSpace = !0) : Lb.format = Sb.glInternalFormat;
-         const fb = Sb.numberOfMipmapLevels > 1 && Lb.generateMipMaps;
-         Hb._unpackFlipY(!0), Sb.uploadLevels(Lb, Lb.generateMipMaps), Lb.width = Sb.pixelWidth, Lb.height = Sb.pixelHeight, Hb._setCubeMapTextureParams(Lb, fb, Sb.numberOfMipmapLevels - 1), Lb.isReady = !0, Lb.onLoadedObservable.notifyObservers(Lb), Lb.onLoadedObservable.clear(), … [truncated]
-       }
-       loadData(bb, Lb, Qb, Hb) {
- ... (14 more removed lines; see GitHub link above)
+       get samples() {
+         return this._renderTarget?.samples ?? this._samples
+       }
+       set samples(PP) {
+         this._renderTarget && (this._samples = this._renderTarget.setSamples(PP))
+       }
+       addPostProcess(PP) {
+         if (!this._postProcessManager) {
+           const PP = this.YM();
+           if (!PP) return;
+           this._postProcessManager = new SP.b(PP), this._postProcesses = new Array
+         }
+         this._postProcesses.push(PP), this._postProcesses[0].autoClear = !1
+       }
+       clearPostProcesses() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+ ... (153 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L394` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/673.js#L747) · [Before (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/673.js#L394)

```diff
-   57466: (bb, Lb, Qb) => {
+   57852: (PP, JP, RP) => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L396` → after: `L749-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/673.js#L749-L750) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/673.js#L396)

```diff
-       b: () => Vb
+       c: () => wP,
+       g: () => IP
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L400-L403` → after: `L763-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L763-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/673.js#L763-L805) · [Before (L400-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/673.js#L400-L403)

```diff
-         this._pendingActions = new Array, this._workerInfos = bb.map((bb => ({
-           workerPromise: Promise.resolve(bb),
-           idle: !0
-         })))
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lP;
+         this._fullscreenViewport = new fP.b(0, 0, 1, 1);
+         const RP = JP.positions ?? lP.positions,
+           sP = JP.indices ?? lP.indices;
+         this.engine = PP, this._vertexBuffers = {
+           [AP.k.PositionKind]: new AP.k(PP, RP, AP.k.PositionKind, !1, !1, 2)
+         }, this._indexBuffer = PP.createIndexBuffer(sP), this._indexBufferLength = sP.length, this._onContextRestoredObserver = PP.ey.add((() => {
+           this._indexBuffer = PP.createIndexBuffer(sP);
+           for (const PP in this._vertexBuffers) {
+             this._vertexBuffers[PP]._rebuild()
+           }
+         }))
+       }
+       setViewport() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
+         this.engine.setViewport(PP)
+ ... (27 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L406-L423` → after: `L808-L1007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L808-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/673.js#L808-L1007) · [Before (L406-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/673.js#L406-L423)

```diff
-         for (const bb of this._workerInfos) bb.workerPromise.then((bb => {
-           bb.terminate()
-         }));
-         this._workerInfos.length = 0, this._pendingActions.length = 0
-       }
-       push(bb) {
-         this._executeOnIdleWorker(bb) || this._pendingActions.push(bb)
-       }
-       _executeOnIdleWorker(bb) {
-         for (const Lb of this._workerInfos)
-           if (Lb.idle) return this._execute(Lb, bb), !0;
-         return !1
-       }
-       _execute(bb, Lb) {
-         bb.idle = !1, bb.workerPromise.then((Qb => {
-           Lb(Qb, (() => {
- ... (2 more removed lines; see GitHub link above)
+         const PP = this._vertexBuffers[AP.k.PositionKind];
+         PP && (PP.dispose(), delete this._vertexBuffers[AP.k.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.ey.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
+       }
+     }
+     class IP {
+       static RegisterShaderCodeProcessing(PP, JP) {
+         JP ? IP._CustomShaderCodeProcessing[PP ?? ""] = JP : delete IP._CustomShaderCodeProcessing[PP ?? ""]
+       }
+       static _GetShaderCodeProcessing(PP) {
+         return IP._CustomShaderCodeProcessing[PP] ?? IP._CustomShaderCodeProcessing[""]
+       }
+       get name() {
+         return this.options.name
+       }
+       set name(PP) {
+         this.options.name = PP
+ ... (184 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L425` → after: `L1009-L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L1009-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/673.js#L1009-L1051) · [Before (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/673.js#L425)

```diff
-         }))
+         }
+       }, (() => {
+         const fP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         JP = [IP.f], (0, AP.j)(PP, null, JP, {
+           kind: "method",
+           name: "EncodeImageAsync",
+           static: !0,
+           private: !1,
+           access: {
+             has: PP => "EncodeImageAsync" in PP,
+             get: PP => PP.EncodeImageAsync
+           },
+           metadata: fP
+         }, null, RP), fP && Object.defineProperty(PP, Symbol.metadata, {
+           enumerable: !0,
+           configurable: !0,
+ ... (27 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L428` → after: `L1065-L1101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R1065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L1065-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/673.js#L1065-L1101) · [Before (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/673.js#L428)

```diff
-     class Vb extends Yb {
+ 
+     function LP() {
+       gP && (gP?.then((PP => {
+         PP.canvas instanceof HTMLCanvasElement && PP.canvas.remove(), PP.dumpEngine && (PP.dumpEngine.engine.dispose(), PP.dumpEngine.renderer.dispose(), PP.dumpEngine.wrapper.dispose())
+       })), gP = null)
+     }
+     const HP = {
+       DumpData: xP,
+       DumpDataAsync: pP,
+       DumpFramebuffer: zP,
+       Dispose: LP
+     };
+     let ZP = !1;
+ 
+     function nP() {
+       if (ZP) return;
+ ... (21 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L430-L451` → after: `L1103-L1199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R1103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L1103-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/673.js#L1103-L1199) · [Before (L430-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/673.js#L430-L451)

```diff
-         let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Vb.DefaultOptions;
-         super([]), this._maxWorkers = bb, this._createWorkerAsync = Lb, this._options = Qb
-       }
-       push(bb) {
-         if (!this._executeOnIdleWorker(bb))
-           if (this._workerInfos.length < this._maxWorkers) {
-             const Lb = {
-               workerPromise: this._createWorkerAsync(),
-               idle: !1
-             };
-             this._workerInfos.push(Lb), this._execute(Lb, bb)
-           } else this._pendingActions.push(bb)
-       }
-       _execute(bb, Lb) {
-         bb.timeoutId && (clearTimeout(bb.timeoutId), delete bb.timeoutId), super._execute(bb, ((Qb, Yb) => {
-           Lb(Qb, (() => {
- ... (6 more removed lines; see GitHub link above)
+         let RP = arguments.length > 4 ? arguments[4] : void 0;
+         const AP = {
+           size: "number" === typeof JP ? JP : void 0,
+           camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           samplingMode: arguments.length > 3 ? arguments[3] : void 0,
+           engine: RP,
+           reusable: arguments.length > 5 ? arguments[5] : void 0,
+           textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
+           blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+           ...JP
+         };
+         super(PP, lP.d.FragmentUrl, {
+           effectWrapper: "number" !== typeof JP && JP.effectWrapper ? void 0 : new lP.d(PP, RP, AP),
+           ...AP
+         })
+       }
+ ... (81 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L456-L457` → after: `L1979-L2018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R1979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L1979-L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/673.js#L1979-L2018) · [Before (L456-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/673.js#L456-L457)

```diff
-     Vb.DefaultOptions = {
-       idleTimeElapsedBeforeRelease: 1e3
+     sP.FragmentUrl = "pass";
+     class SP extends AP.g {
+       _gatherImports(PP, JP) {
+         PP ? (this._webGPUReady = !0, JP.push(Promise.all([RP.e(735).then((() => RP(68447)))]))) : JP.push(Promise.all([RP.e(736).then((() => RP(68456)))])), super._gatherImports(PP, JP)
+       }
+       constructor(PP) {
+         super({
+           ...arguments.length > 2 ? arguments[2] : void 0,
+           name: PP,
+           engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || fP.b.LastCreatedEngine,
+           useShaderStore: !0,
+           useAsPostProcess: !0,
+           fragmentShader: SP.FragmentUrl,
+           defines: "#define POSITIVEX"
+         }), this._face = 0
+       }
+ ... (24 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/674.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/674.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/674.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/674.js#L4)

```diff
-   57472: (bb, Lb, Qb) => {
+   57899: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/674.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/674.js#L6)

```diff
-       _TGATextureLoader: () => rb
+       _HDRTextureLoader: () => IP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L8` → after: `L8-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L8-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/674.js#L8-L87) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/674.js#L8)

```diff
-     var Yb = Qb(42366);
+     var AP = RP(40968);
+     class fP {
+       static ConvertPanoramaToCubemap(PP, JP, RP, AP) {
+         let fP, sP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           SP = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+         if (!PP) throw "ConvertPanoramaToCubemap: input cannot be null";
+         if (PP.length != JP * RP * 3) {
+           if (PP.length != JP * RP * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
+           fP = 4
+         } else fP = 3;
+         return {
+           front: this.CreateCubemapTexture(AP, this.FACE_FRONT, PP, JP, RP, sP, SP, fP),
+           back: this.CreateCubemapTexture(AP, this.FACE_BACK, PP, JP, RP, sP, SP, fP),
+           left: this.CreateCubemapTexture(AP, this.FACE_LEFT, PP, JP, RP, sP, SP, fP),
+           right: this.CreateCubemapTexture(AP, this.FACE_RIGHT, PP, JP, RP, sP, SP, fP),
+           up: this.CreateCubemapTexture(AP, this.FACE_UP, PP, JP, RP, sP, SP, fP),
+ ... (64 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L11-L23` → after: `L90-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L90-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/674.js#L90-L108) · [Before (L11-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/674.js#L11-L23)

```diff
-       let Lb = 0;
-       return {
-         id_length: bb[Lb++],
-         colormap_type: bb[Lb++],
-         image_type: bb[Lb++],
-         colormap_index: bb[Lb++] | bb[Lb++] << 8,
-         colormap_length: bb[Lb++] | bb[Lb++] << 8,
-         colormap_size: bb[Lb++],
-         origin: [bb[Lb++] | bb[Lb++] << 8, bb[Lb++] | bb[Lb++] << 8],
-         width: bb[Lb++] | bb[Lb++] << 8,
-         height: bb[Lb++] | bb[Lb++] << 8,
-         pixel_size: bb[Lb++],
-         flags: bb[17]
+       let JP = SP(PP, 0);
+       if ("#" != JP[0] || "?" != JP[1]) throw "Bad HDR Format.";
+       let RP = !1,
+         AP = !1,
+         fP = 0;
+       do {
+         fP += JP.length + 1, JP = SP(PP, fP), "FORMAT=32-bit_rle_rgbe" == JP ? AP = !0 : 0 == JP.length && (RP = !0)
+       } while (!RP);
+       if (!AP) throw "HDR Bad header format, unsupported FORMAT";
+       fP += JP.length + 1, JP = SP(PP, fP);
+       const sP = /^-Y (.*) \+X (.*)$/g.exec(JP);
+       if (!sP || sP.length < 3) throw "HDR Bad header format, no size";
+       const GP = parseInt(sP[2]),
+         lP = parseInt(sP[1]);
+       if (GP < 8 || GP > 32767) throw "HDR Bad header format, unsupported size";
+       return fP += JP.length + 1, {
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L28-L49` → after: `L113-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L113-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/674.js#L113-L148) · [Before (L28-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/674.js#L28-L49)

```diff
-       if (Lb.length < 19) return void Yb.d.Error("Unable to load TGA file - Not enough data to contain header");
-       let Qb = 18;
-       const Hb = Vb(Lb);
-       if (Hb.id_length + Qb > Lb.length) return void Yb.d.Error("Unable to load TGA file - Not enough data");
-       Qb += Hb.id_length;
-       let rb, fb = !1,
-         mb = !1,
-         Ab = !1;
-       switch (Hb.image_type) {
-         case 9:
-           fb = !0;
-         case 1:
-           mb = !0;
-           break;
-         case 10:
-           fb = !0;
- ... (6 more removed lines; see GitHub link above)
+       return function(PP, JP) {
+         let RP = JP.height;
+         const AP = JP.width;
+         let fP, SP, GP, lP, IP, gP, jP, vP, yP = JP.dataPosition;
+         const zP = new ArrayBuffer(4 * AP),
+           pP = new Uint8Array(zP),
+           xP = new ArrayBuffer(JP.width * JP.height * 4 * 3),
+           LP = new Float32Array(xP);
+         for (; RP > 0;) {
+           if (fP = PP[yP++], SP = PP[yP++], GP = PP[yP++], lP = PP[yP++], 2 != fP || 2 != SP || 128 & GP || JP.width < 8 || JP.width > 32767) return wP(PP, JP);
+           if ((GP << 8 | lP) != AP) throw "HDR Bad header format, wrong scan line width";
+           for (gP = 0, vP = 0; vP < 4; vP++)
+             for (jP = (vP + 1) * AP; gP < jP;)
+               if (fP = PP[yP++], SP = PP[yP++], fP > 128) {
+                 if (IP = fP - 128, 0 == IP || IP > jP - gP) throw "HDR Bad Format, bad scanline data (run)";
+                 for (; IP-- > 0;) pP[gP++] = SP
+ ... (20 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L51-L85` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/674.js#L150) · [Before (L51-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/674.js#L51-L85)

```diff
-       const Fb = Hb.pixel_size >> 3,
-         wb = Hb.width * Hb.height * Fb;
-       let Xb, Gb, Tb, kb, ib, ab, lb;
-       if (mb && (Xb = Lb.subarray(Qb, Qb += Hb.colormap_length * (Hb.colormap_size >> 3))), fb) {
-         let bb, Yb, Vb;
-         rb = new Uint8Array(wb);
-         let Hb = 0;
-         const Sb = new Uint8Array(Fb);
-         for (; Qb < wb && Hb < wb;)
-           if (bb = Lb[Qb++], Yb = 1 + (127 & bb), 128 & bb) {
-             for (Vb = 0; Vb < Fb; ++Vb) Sb[Vb] = Lb[Qb++];
-             for (Vb = 0; Vb < Yb; ++Vb) rb.set(Sb, Hb + Vb * Fb);
-             Hb += Fb * Yb
-           } else {
-             for (Yb *= Fb, Vb = 0; Vb < Yb; ++Vb) rb[Hb + Vb] = Lb[Qb++];
-             Hb += Yb
- ... (19 more removed lines; see GitHub link above)
+       return jP
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L87-L157` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/674.js#L152) · [Before (L87-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/674.js#L87-L157)

```diff
-     const Sb = {
-       GetTGAHeader: Vb,
-       UploadContent: Hb,
-       _getImageData8bits: function(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb) {
-         const mb = Qb,
-           Ab = Lb,
-           Fb = bb.width,
-           wb = bb.height;
-         let Xb, Gb, Tb, kb = 0;
-         const ib = new Uint8Array(Fb * wb * 4);
-         for (Tb = Yb; Tb !== Hb; Tb += Vb)
-           for (Gb = Sb; Gb !== fb; Gb += rb, kb++) Xb = mb[kb], ib[4 * (Gb + Fb * Tb) + 3] = 255, ib[4 * (Gb + Fb * Tb) + 2] = Ab[3 * Xb + 0], ib[4 * (Gb + Fb * Tb) + 1] = Ab[3 * Xb + 1], ib[4 * (Gb + Fb * Tb) + 0] = Ab[3 * Xb + 2];
-         return ib
-       },
-       _getImageData16bits: function(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb) {
-         const mb = Qb,
- ... (55 more removed lines; see GitHub link above)
+     fP.FACE_LEFT = [new AP.s(-1, -1, -1), new AP.s(1, -1, -1), new AP.s(-1, 1, -1), new AP.s(1, 1, -1)], fP.FACE_RIGHT = [new AP.s(1, -1, 1), new AP.s(-1, -1, 1), new AP.s(1, 1, 1), new AP.s(-1, 1, 1)], fP.FACE_FRONT = [new AP.s(1, -1, -1), new AP.s(1, -1, 1), new AP.s(1, 1, -1), … [truncated]
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L163` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/674.js#L158) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/674.js#L163)

```diff
-         throw ".env not supported in Cube."
+         throw ".hdr not supported in Cube."
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L167` → after: `L162-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L162-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/674.js#L162-L166) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/674.js#L167)

```diff
-           Sb = Vb(Yb);
+           fP = GP(AP),
+           sP = lP(AP, fP),
+           SP = fP.width * fP.height,
+           wP = new Float32Array(4 * SP);
+         for (let GP = 0; GP < SP; GP += 1) wP[4 * GP] = sP[3 * GP], wP[4 * GP + 1] = sP[3 * GP + 1], wP[4 * GP + 2] = sP[3 * GP + 2], wP[4 * GP + 3] = 1;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L169` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/674.js#L168-L169) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/674.js#L169)

```diff
-           Hb(Lb, Yb)
+           const PP = JP.Ky();
+           JP.type = 1, JP.format = 5, JP._gammaSpace = !1, PP._uploadDataToTextureDirectly(JP, wP)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/675.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/675.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/675.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/675.js#L4)

```diff
-   57480: (bb, Lb, Qb) => {
+   57906: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/675.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/675.js#L6-L7)

```diff
-       ReadExrDataAsync: () => FL,
-       _ExrTextureLoader: () => AL
+       _KTXTextureLoader: () => yP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L9-L53` → after: `L8-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L8-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/675.js#L8-L47) · [Before (L9-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/675.js#L9-L53)

```diff
-     var Yb = Qb(42366),
-       Vb = Qb(40659),
-       Hb = Qb(44260);
-     const Sb = 4,
-       rb = 4,
-       fb = 1,
-       mb = 2,
-       Ab = 8,
-       Fb = 65536,
-       wb = Fb >> 3,
-       Xb = 14,
-       Gb = 65537,
-       Tb = 1 << Xb,
-       kb = Tb - 1,
-       ib = 59,
-       ab = 63,
- ... (29 more removed lines; see GitHub link above)
+     var AP = RP(42702);
+     class fP {
+       constructor(PP, JP) {
+         if (this.data = PP, this.isInvalid = !1, !fP.IsValid(PP)) return this.isInvalid = !0, void AP.e.Error("texture missing KTX identifier");
+         const RP = Uint32Array.BYTES_PER_ELEMENT,
+           sP = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * RP),
+           SP = 67305985 === sP.getUint32(0, !0);
+         return this.glType = sP.getUint32(1 * RP, SP), this.glTypeSize = sP.getUint32(2 * RP, SP), this.glFormat = sP.getUint32(3 * RP, SP), this.glInternalFormat = sP.getUint32(4 * RP, SP), this.glBaseInternalFormat = sP.getUint32(5 * RP, SP), this.pixelWidth = sP.getUint32(6 *  … [truncated]
+       }
+       uploadLevels(PP, JP) {
+         switch (this.loadType) {
+           case fP.COMPRESSED_2D:
+             this._upload2DCompressedLevels(PP, JP);
+           case fP.TEX_2D:
+           case fP.COMPRESSED_3D:
+           case fP.TEX_3D:
+ ... (24 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L57-L58` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/675.js#L54-L55) · [Before (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/675.js#L57-L58)

```diff
-       const Qb = bb[Lb.value];
-       return Lb.value += fb, Qb
+       const RP = JP?.jsDecoderModule || KTX2DECODER;
+       PP && (PP.wasmBaseUrl && (RP.Transcoder.WasmBaseUrl = PP.wasmBaseUrl), PP.wasmUASTCToASTC && (RP.LiteTranscoder_UASTC_ASTC.WasmModuleURL = PP.wasmUASTCToASTC), PP.wasmUASTCToBC7 && (RP.LiteTranscoder_UASTC_BC7.WasmModuleURL = PP.wasmUASTCToBC7), PP.wasmUASTCToRGBA_UNORM &&  … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L61` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/675.js#L58) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/675.js#L61)

```diff
-     function Kb(bb, Lb) {
+     function gP(PP) {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L63-L104` → after: `L60-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L60-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/675.js#L60-L91) · [Before (L63-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/675.js#L63-L104)

```diff
-       return Qb = "getBigInt64" in DataView.prototype ? Number(bb.getBigInt64(Lb.value, !0)) : bb.getUint32(Lb.value + 4, !0) + Number(bb.getUint32(Lb.value, !0) << 32), Lb.value += Ab, Qb
-     }
- 
-     function pb(bb, Lb) {
-       const Qb = bb.getFloat32(Lb.value, !0);
-       return Lb.value += rb, Qb
-     }
- 
-     function Mb(bb, Lb) {
-       return (0, Hb.c)(Jb(bb, Lb))
-     }
- 
-     function ob(bb, Lb) {
-       return (0, Hb.j)((0, Vb.Clamp)(pb(bb, Lb), -Hb.g, Hb.g))
-     }
- 
- ... (26 more removed lines; see GitHub link above)
+       "undefined" === typeof PP && "undefined" !== typeof KTX2DECODER && (PP = KTX2DECODER), onmessage = RP => {
+         if (RP.data) switch (RP.data.action) {
+           case "init": {
+             const AP = RP.data.urls;
+             AP && (AP.jsDecoderModule && "undefined" === typeof PP && (importScripts(AP.jsDecoderModule), PP = KTX2DECODER), IP(AP)), RP.data.wasmBinaries && IP(void 0, {
+               ...RP.data.wasmBinaries,
+               jsDecoderModule: PP
+             }), JP = new PP.KTX2Decoder, postMessage({
+               action: "init"
+             });
+             break
+           }
+           case "setDefaultDecoderOptions":
+             PP.KTX2Decoder.DefaultDecoderOptions = RP.data.options;
+             break;
+           case "decode":
+ ... (16 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L106-L170` → after: `L93-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/675.js#L93-L94) · [Before (L106-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/675.js#L106-L170)

```diff
-             }
-             return Lb.value += 1, Vb
-           }(bb, Lb, Yb);
-         case "chromaticities":
-           return function(bb, Lb) {
-             return {
-               redX: pb(bb, Lb),
-               redY: pb(bb, Lb),
-               greenX: pb(bb, Lb),
-               greenY: pb(bb, Lb),
-               blueX: pb(bb, Lb),
-               blueY: pb(bb, Lb),
-               whiteX: pb(bb, Lb),
-               whiteY: pb(bb, Lb)
-             }
-           }(bb, Lb);
- ... (49 more removed lines; see GitHub link above)
+             }))
+         }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L181` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/675.js#L97) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/675.js#L181)

```diff
-       bb[bb.NO_COMPRESSION = 0] = "NO_COMPRESSION", bb[bb.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", bb[bb.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", bb[bb.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", bb[bb.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", bb[bb.PXR24_COMPRESSION = 5] = "PX … [truncated]
+       PP[PP.ETC1S = 0] = "ETC1S", PP[PP.UASTC4x4 = 1] = "UASTC4x4", PP[PP.RGBA32 = 2] = "RGBA32"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L184` → after: `L100-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L100-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/675.js#L100-L103) · [Before (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/675.js#L184)

```diff
-       bb[bb.INCREASING_Y = 0] = "INCREASING_Y", bb[bb.DECREASING_Y = 1] = "DECREASING_Y"
+       PP[PP.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", PP[PP.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", PP[PP.BC7_RGBA = 1] = "BC7_RGBA", PP[PP.BC3_RGBA = 2] = "BC3_RGBA", PP[PP.BC1_RGB = 3] = "BC1_RGB", PP[PP.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", PP[PP.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB",  … [truncated]
+     }(SP || (SP = {})),
+     function(PP) {
+       PP[PP.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", PP[PP.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", PP[PP.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", PP[PP.COMPRESSED_RGBA_S3TC_DXT5_EXT  … [truncated]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L186-L224` → after: `L105-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L105-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/675.js#L105-L107) · [Before (L186-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/675.js#L186-L224)

```diff
-     const Ob = 20000630;
- 
-     function Bb(bb, Lb) {
-       if (bb.getUint32(0, !0) != Ob) throw new Error("Incorrect OpenEXR format");
-       const Qb = bb.getUint8(4),
-         Vb = bb.getUint8(5),
-         Hb = {
-           singleTile: !!(2 & Vb),
-           longName: !!(4 & Vb),
-           deepFormat: !!(8 & Vb),
-           multiPart: !!(16 & Vb)
-         };
-       Lb.value = 8;
-       const Sb = {};
-       let rb = !0;
-       for (; rb;) {
- ... (23 more removed lines; see GitHub link above)
+     class jP {
+       static GetDefaultNumWorkers() {
+         return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L226-L231` → after: `L109-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L109-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/675.js#L109-L144) · [Before (L226-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/675.js#L226-L231)

```diff
-     }
- 
-     function qb(bb, Lb, Qb, Yb) {
-       return {
-         c: bb = bb << 8 | eb(Qb, Yb),
-         lc: Lb += 8
+       static _Initialize(PP) {
+         if (jP._WorkerPoolPromise || jP._DecoderModulePromise) return;
+         const JP = {
+           wasmBaseUrl: wP.e.ScriptBaseUrl,
+           jsDecoderModule: wP.e.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
+           wasmUASTCToASTC: wP.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
+           wasmUASTCToBC7: wP.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
+           wasmUASTCToRGBA_UNORM: wP.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
+           wasmUASTCToRGBA_SRGB: wP.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
+           wasmUASTCToR8_UNORM: wP.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
+           wasmUASTCToRG8_UNORM: wP.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
+           jsMSCTranscoder: wP.e.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
+           wasmMSCTranscoder: wP.e.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
+           wasmZSTDDecoder: wP.e.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
+         };
+         PP && "function" === typeof Worker && "undefined" !== typeof URL ? jP._WorkerPoolPromise = new Promise((RP => {
+ ... (20 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L233-L239` → after: `L146-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L146-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/675.js#L146-L154) · [Before (L233-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/675.js#L233-L239)

```diff
-     }
- 
-     function ub(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb) {
-       if (bb == Lb) {
-         if (Yb < 8) {
-           const bb = qb(Qb, Yb, Vb, Hb);
-           Qb = bb.c, Yb = bb.lc
+       constructor(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jP.DefaultNumWorkers;
+         this._engine = PP;
+         const RP = "object" === typeof JP && JP.workerPool || jP.WorkerPool;
+         if (RP) jP._WorkerPoolPromise = Promise.resolve(RP);
+         else {
+           "object" === typeof JP ? jP._KTX2DecoderModule = JP?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (jP._KTX2DecoderModule = KTX2DECODER);
+           const PP = "number" === typeof JP ? JP : JP.numWorkers ?? jP.DefaultNumWorkers;
+           jP._Initialize(PP)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L253-L283` → after: `L157-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L157-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/675.js#L157-L195) · [Before (L253-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/675.js#L253-L283)

```diff
-     }
-     const cb = new Array(59);
- 
-     function yb(bb, Lb, Qb, Yb, Vb, Hb) {
-       const Sb = Lb;
-       let rb = 0,
-         fb = 0;
-       for (; Yb <= Vb; Yb++) {
-         if (Sb.value - Lb.value > Qb) return;
-         let mb = Cb(6, rb, fb, bb, Sb);
-         const Ab = mb.l;
-         if (rb = mb.c, fb = mb.lc, Hb[Yb] = Ab, Ab == ab) {
-           if (Sb.value - Lb.value > Qb) throw new Error("Error in HufUnpackEncTable");
-           mb = Cb(8, rb, fb, bb, Sb);
-           let Ab = mb.l + lb;
-           if (rb = mb.c, fb = mb.lc, Yb + Ab > Vb + 1) throw new Error("Error in HufUnpackEncTable");
- ... (15 more removed lines; see GitHub link above)
+       async _uploadAsync(PP, JP, RP) {
+         const AP = await this._decodeAsync(PP, RP);
+         this._createTexture(AP, JP, RP)
+       }
+       async _decodeAsync(PP, JP) {
+         const RP = this._engine.getCaps(),
+           AP = {
+             astc: !!RP.astc,
+             bptc: !!RP.bptc,
+             s3tc: !!RP.s3tc,
+             pvrtc: !!RP.pvrtc,
+             etc2: !!RP.etc2,
+             etc1: !!RP.etc1
+           };
+         if (jP._WorkerPoolPromise) {
+           const RP = await jP._WorkerPoolPromise;
+ ... (23 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L285-L287` → after: `L197-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L197-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/675.js#L197-L207) · [Before (L285-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/675.js#L285-L287)

```diff
-         for (let Qb = 0; Qb < Gb; ++Qb) {
-           const Lb = bb[Qb];
-           Lb > 0 && (bb[Qb] = Lb | cb[Lb]++ << 6)
+         if (jP._DecoderModulePromise) {
+           const AP = await jP._DecoderModulePromise;
+           return jP.DefaultDecoderOptions.isDirty && (jP._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = jP.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((fP, sP) => {
+             AP.decode(PP, RP, JP).then((PP => {
+               fP(PP)
+             })).catch((PP => {
+               sP({
+                 message: PP
+               })
+             }))
+           }))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L289-L334` → after: `L209-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L209-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/675.js#L209-L226) · [Before (L289-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/675.js#L289-L334)

```diff
-       }(Hb)
-     }
- 
-     function Wb(bb) {
-       return 63 & bb
-     }
- 
-     function Db(bb) {
-       return bb >> 6
-     }
- 
-     function Ub(bb, Lb, Qb, Yb, Vb, Hb) {
-       const Sb = Qb.value,
-         rb = Pb(Lb, Qb),
-         fb = Pb(Lb, Qb);
-       Qb.value += 4;
- ... (30 more removed lines; see GitHub link above)
+         throw new Error("KTX2 decoder module is not available")
+       }
+       _createTexture(PP, JP, RP) {
+         if ((PP.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
+         this._engine._bindTextureDirectly(3553, JP), RP && (RP.transcodedFormat = PP.transcodedFormat, RP.isInGammaSpace = PP.isInGammaSpace, RP.hasAlpha = PP.hasAlpha, RP.transcoderName = PP.transcoderName);
+         let AP = !0;
+         switch (PP.transcodedFormat) {
+           case 32856:
+             JP.type = 0, JP.format = 5;
+             break;
+           case 33321:
+             JP.type = 0, JP.format = 6;
+             break;
+           case 33323:
+             JP.type = 0, JP.format = 7;
+             break;
+ ... (2 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L336-L365` → after: `L228-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L228-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/675.js#L228-L232) · [Before (L336-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/675.js#L336-L365)

```diff
-       }(Ab, rb, fb, Fb),
-       function(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb) {
-         let mb = 0,
-           Ab = 0;
-         const Fb = Sb,
-           wb = Math.trunc(Yb.value + (Vb + 7) / 8);
-         for (; Yb.value < wb;) {
-           let Vb = qb(mb, Ab, Qb, Yb);
-           for (mb = Vb.c, Ab = Vb.lc; Ab >= Xb;) {
-             const Sb = Lb[mb >> Ab - Xb & kb];
-             if (Sb.len) {
-               Ab -= Sb.len;
-               const bb = ub(Sb.lit, Hb, mb, Ab, Qb, Yb, rb, fb, Fb);
-               bb && (mb = bb.c, Ab = bb.lc)
-             } else {
-               if (!Sb.p) throw new Error("hufDecode issues");
- ... (14 more removed lines; see GitHub link above)
+         if (JP._gammaSpace = PP.isInGammaSpace, JP.generateMipMaps = PP.mipmaps.length > 1, JP.width = PP.mipmaps[0].width, JP.height = PP.mipmaps[0].height, PP.errors) throw new Error("KTX2 container - could not transcode the data. " + PP.errors);
+         for (let fP = 0; fP < PP.mipmaps.length; ++fP) {
+           const RP = PP.mipmaps[fP];
+           if (!RP || !RP.data) throw new Error("KTX2 container - could not transcode one of the image");
+           AP ? (JP.width = RP.width, JP.height = RP.height, this._engine._uploadDataToTextureDirectly(JP, RP.data, 0, fP, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(JP, PP.transcodedFormat, RP.width, RP.height, RP.data, 0, fP)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L367-L375` → after: `L234-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L234-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/675.js#L234-L239) · [Before (L367-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/675.js#L367-L375)

```diff
-         const Gb = 8 - Vb & 7;
-         for (mb >>= Gb, Ab -= Gb; Ab > 0;) {
-           const bb = Lb[mb << Xb - Ab & kb];
-           if (!bb.len) throw new Error("HufDecode issues");
-           {
-             Ab -= bb.len;
-             const Lb = ub(bb.lit, Hb, mb, Ab, Qb, Yb, rb, fb, Fb);
-             Lb && (mb = Lb.c, Ab = Lb.lc)
-           }
+         JP._extension = ".ktx2", JP.isReady = !0, this._engine._bindTextureDirectly(3553, null)
+       }
+       static IsValid(PP) {
+         if (PP.byteLength >= 12) {
+           const JP = new Uint8Array(PP.buffer, PP.byteOffset, 12);
+           if (171 === JP[0] && 75 === JP[1] && 84 === JP[2] && 88 === JP[3] && 32 === JP[4] && 50 === JP[5] && 48 === JP[6] && 187 === JP[7] && 13 === JP[8] && 10 === JP[9] && 26 === JP[10] && 10 === JP[11]) return !0
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L377-L383` → after: `L241-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/675.js#L241-L242) · [Before (L377-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/675.js#L377-L383)

```diff
-       }(Ab, Fb, bb, Qb, mb, fb, Hb, Vb, {
-         value: 0
-       })
-     }
- 
-     function Zb(bb) {
-       return 65535 & bb
+         return !1
+       }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L387-L397` → after: `L246-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L246-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/675.js#L246-L288) · [Before (L387-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/675.js#L387-L397)

```diff
-       const Lb = Zb(bb);
-       return Lb > 32767 ? Lb - 65536 : Lb
-     }
- 
-     function vb(bb, Lb) {
-       const Qb = nb(bb),
-         Yb = nb(Lb),
-         Vb = Qb + (1 & Yb) + (Yb >> 1);
-       return {
-         a: Vb,
-         b: Vb - Yb
+       switch (PP) {
+         case 35916:
+           return 33776;
+         case 35918:
+           return 33778;
+         case 35919:
+           return 33779;
+         case 37493:
+           return 37492;
+         case 37497:
+           return 37496;
+         case 37495:
+           return 37494;
+         case 37840:
+           return 37808;
+         case 37841:
+ ... (27 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L399-L407` → after: `L290-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L290-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/675.js#L290-L305) · [Before (L399-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/675.js#L399-L407)

```diff
-     }
- 
-     function Rb(bb, Lb) {
-       const Qb = Zb(bb),
-         Yb = Zb(Lb),
-         Vb = Qb - (Yb >> 1) & tb;
-       return {
-         a: Yb + Vb - hb & tb,
-         b: Vb
+       return null
+     }
+     jP.URLConfig = {
+       jsDecoderModule: "https://cdn.babylonjs.com/babylon.ktx2Decoder.js",
+       wasmUASTCToASTC: null,
+       wasmUASTCToBC7: null,
+       wasmUASTCToRGBA_UNORM: null,
+       wasmUASTCToRGBA_SRGB: null,
+       wasmUASTCToR8_UNORM: null,
+       wasmUASTCToRG8_UNORM: null,
+       jsMSCTranscoder: null,
+       wasmMSCTranscoder: null,
+       wasmZSTDDecoder: null
+     }, jP.DefaultNumWorkers = jP.GetDefaultNumWorkers(), jP.DefaultDecoderOptions = new class {
+       constructor() {
+         this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L409-L454` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/675.js#L307-L308) · [Before (L409-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/675.js#L409-L454)

```diff
-     }
- 
-     function db(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
-       const rb = Sb < 16384,
-         fb = Qb > Vb ? Vb : Qb;
-       let mb, Ab, Fb = 1;
-       for (; Fb <= fb;) Fb <<= 1;
-       for (Fb >>= 1, mb = Fb, Fb >>= 1; Fb >= 1;) {
-         Ab = 0;
-         const Sb = Ab + Hb * (Vb - mb),
-           fb = Hb * Fb,
-           wb = Hb * mb,
-           Xb = Yb * Fb,
-           Gb = Yb * mb;
-         let Tb, kb, ib, ab;
-         for (; Ab <= Sb; Ab += wb) {
- ... (30 more removed lines; see GitHub link above)
+       get isDirty() {
+         return this._isDirty
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L456-L654` → after: `L310-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L310-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/675.js#L310-L311) · [Before (L456-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/675.js#L456-L654)

```diff
-       return Ab
-     }
- 
-     function bL(bb) {
-       return new DataView(bb.array.buffer, bb.offset.value, bb.size)
-     }
- 
-     function LL(bb) {
-       const Lb = bb.viewer.buffer.slice(bb.offset.value, bb.offset.value + bb.size),
-         Qb = new Uint8Array(function(bb) {
-           let Lb = bb.byteLength;
-           const Qb = [];
-           let Yb = 0;
-           const Vb = new DataView(bb);
-           for (; Lb > 0;) {
-             const bb = Vb.getInt8(Yb++);
- ... (183 more removed lines; see GitHub link above)
+       get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
+         return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L656-L670` → after: `L313-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/675.js#L313-L314) · [Before (L656-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/675.js#L656-L670)

```diff
-       if (1 === Vb.type) switch (Yb) {
-         case HL.Float:
-           Vb.getter = Mb, Vb.inputSize = mb;
-           break;
-         case HL.HalfFloat:
-           Vb.getter = Jb, Vb.inputSize = mb
-       } else {
-         if (2 !== Vb.type) throw new Error("Unsupported pixelType " + Vb.type + " for " + bb.compression);
-         switch (Yb) {
-           case HL.Float:
-             Vb.getter = pb, Vb.inputSize = rb;
-             break;
-           case HL.HalfFloat:
-             Vb.getter = ob, Vb.inputSize = rb
-         }
+       set useRGBAIfASTCBC7NotAvailableWhenUASTC(PP) {
+         this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== PP && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = PP, this._isDirty = !0)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L672-L714` → after: `L316-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L316-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/675.js#L316-L356) · [Before (L672-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/675.js#L672-L714)

```diff
-       Vb.blockCount = Vb.height / Vb.scanlineBlockSize;
-       for (let rb = 0; rb < Vb.blockCount; rb++) Kb(Lb, Qb);
-       const fb = Vb.width * Vb.height * Vb.outputChannels;
-       switch (Yb) {
-         case HL.Float:
-           Vb.byteArray = new Float32Array(fb), Vb.textureType = 1, Sb && Vb.byteArray.fill(1, 0, fb);
-           break;
-         case HL.HalfFloat:
-           Vb.byteArray = new Uint16Array(fb), Vb.textureType = 2, Sb && Vb.byteArray.fill(15360, 0, fb);
-           break;
-         default:
-           throw new Error("Unsupported type: " + Yb)
-       }
-       let Ab = 0;
-       for (const rb of bb.channels) void 0 !== Vb.decodeChannels[rb.name] && (Vb.channelLineOffsets[rb.name] = Ab * Vb.width), Ab += 2 * rb.pixelType;
-       return Vb.bytesPerLine = Vb.width * Ab, Vb.outLineWidth = Vb.width * Vb.outputChannels, "INCREASING_Y" === bb.lineOrder ? Vb.scanOrder = bb => bb : Vb.scanOrder = bb => Vb.height - 1 - bb, 4 == Vb.outputChannels ? (Vb.format = 5, Vb.linearSpace = !0) : (Vb.format = 6, Vb.li … [truncated]
- ... (27 more removed lines; see GitHub link above)
+       get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
+         return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
+       }
+       set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(PP) {
+         this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== PP && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = PP, this._isDirty = !0)
+       }
+       get forceRGBA() {
+         return this._forceRGBA
+       }
+       set forceRGBA(PP) {
+         this._forceRGBA !== PP && (this._forceRGBA = PP, this._isDirty = !0)
+       }
+       get forceR8() {
+         return this._forceR8
+       }
+       set forceR8(PP) {
+ ... (25 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L717` → after: `L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/675.js#L359) · [Before (L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/675.js#L717)

```diff
-         }
+         }), this._ktx2DecoderOptions = PP, PP
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L719-L720` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/675.js#L361) · [Before (L719-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/675.js#L719-L720)

```diff
-     }
-     rL.DefaultOutputType = HL.HalfFloat, rL.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
+     };
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L725-L726` → after: `L366-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L366-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/675.js#L366-L374) · [Before (L725-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/675.js#L725-L726)

```diff
-       loadCubeData(bb, Lb, Qb, Yb, Vb) {
-         throw ".exr not supported in Cube."
+       loadCubeData(PP, JP, RP, AP) {
+         if (Array.isArray(PP)) return;
+         JP._invertVScale = !JP.invertY;
+         const sP = JP.Ky(),
+           SP = new fP(PP, 6),
+           GP = vP(SP.glInternalFormat);
+         null !== GP ? (JP.format = GP, JP._useSRGBBuffer = sP._getUseSRGBBuffer(!0, !JP.generateMipMaps), JP._gammaSpace = !0) : JP.format = SP.glInternalFormat;
+         const lP = SP.numberOfMipmapLevels > 1 && JP.generateMipMaps;
+         sP._unpackFlipY(!0), SP.uploadLevels(JP, JP.generateMipMaps), JP.width = SP.pixelWidth, JP.height = SP.pixelHeight, sP._setCubeMapTextureParams(JP, lP, SP.numberOfMipmapLevels - 1), JP.isReady = !0, JP.onLoadedObservable.notifyObservers(JP), JP.onLoadedObservable.clear(), … [truncated]
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L728-L740` → after: `L376-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L376-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/675.js#L376-L423) · [Before (L728-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/675.js#L728-L740)

```diff
-       loadData(bb, Lb, Qb) {
-         const Vb = new DataView(bb.buffer),
-           Hb = {
-             value: 0
-           },
-           Sb = Bb(Vb, Hb);
-         fL(Sb, Vb, Hb, rL.DefaultOutputType).then((bb => {
-           mL(bb, Sb, Vb, Hb);
-           const Yb = Sb.dataWindow.xMax - Sb.dataWindow.xMin + 1,
-             rb = Sb.dataWindow.yMax - Sb.dataWindow.yMin + 1;
-           Qb(Yb, rb, Lb.generateMipMaps, !1, (() => {
-             const Qb = Lb.MG();
-             Lb.format = Sb.format, Lb.type = bb.textureType, Lb.invertY = !1, Lb._gammaSpace = !Sb.linearSpace, bb.byteArray && Qb._uploadDataToTextureDirectly(Lb, bb.byteArray, 0, 0, void 0, !0)
+       loadData(PP, JP, RP, sP) {
+         if (fP.IsValid(PP)) {
+           JP._invertVScale = !JP.invertY;
+           const AP = new fP(PP, 1),
+             sP = vP(AP.glInternalFormat);
+           null !== sP ? (JP.format = sP, JP._useSRGBBuffer = JP.Ky()._getUseSRGBBuffer(!0, !JP.generateMipMaps), JP._gammaSpace = !0) : JP.format = AP.glInternalFormat, RP(AP.pixelWidth, AP.pixelHeight, JP.generateMipMaps, !0, (() => {
+             AP.uploadLevels(JP, JP.generateMipMaps)
+           }), AP.isInvalid)
+         } else if (jP.IsValid(PP)) {
+           new jP(JP.Ky())._uploadAsync(PP, JP, sP).then((() => {
+             RP(JP.width, JP.height, JP.generateMipMaps, !0, (() => {}), !1)
+           }), (PP => {
+             AP.e.Warn(`Failed to load KTX2 texture data: ${PP.message}`), RP(0, 0, !1, !1, (() => {}), !0)
+           }))
+         } else AP.e.Error("texture missing KTX identifier"), RP(0, 0, !1, !1, (() => {}), !0)
+       }
+ ... (32 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L747-L770` → after: `L428-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L428-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/675.js#L428-L431) · [Before (L747-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/675.js#L747-L770)

```diff
-     async function FL(bb) {
-       const Lb = new DataView(bb),
-         Qb = {
-           value: 0
-         },
-         Vb = Bb(Lb, Qb);
-       try {
-         const bb = await fL(Vb, Lb, Qb, HL.Float);
-         return mL(bb, Vb, Lb, Qb), bb.byteArray ? {
-           width: Vb.dataWindow.xMax - Vb.dataWindow.xMin + 1,
-           height: Vb.dataWindow.yMax - Vb.dataWindow.yMin + 1,
-           data: new Float32Array(bb.byteArray)
-         } : (Yb.d.Error("Failed to decode EXR data: No byte array available."), {
-           width: 0,
-           height: 0,
-           data: null
- ... (8 more removed lines; see GitHub link above)
+     class fP extends AP {
+       constructor(PP, JP) {
+         let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fP.DefaultOptions;
+         super([]), this._maxWorkers = PP, this._createWorkerAsync = JP, this._options = RP
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/676.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/676.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/676.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/676.js#L4-L6)

```diff
-   57643: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => Sb
+   57918: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       _TGATextureLoader: () => GP
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L8-L11` → after: `L8-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L8-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/676.js#L8-L86) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/676.js#L8-L11)

```diff
-     var Yb = Qb(44028);
-     const Vb = "bumpVertex",
-       Hb = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     var AP = RP(42702);
+ 
+     function fP(PP) {
+       let JP = 0;
+       return {
+         id_length: PP[JP++],
+         colormap_type: PP[JP++],
+         image_type: PP[JP++],
+         colormap_index: PP[JP++] | PP[JP++] << 8,
+         colormap_length: PP[JP++] | PP[JP++] << 8,
+         colormap_size: PP[JP++],
+         origin: [PP[JP++] | PP[JP++] << 8, PP[JP++] | PP[JP++] << 8],
+         width: PP[JP++] | PP[JP++] << 8,
+         height: PP[JP++] | PP[JP++] << 8,
+         pixel_size: PP[JP++],
+         flags: PP[17]
+ ... (63 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L13-L55` → after: `L88-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L88-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/676.js#L88-L156) · [Before (L13-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/676.js#L13-L55)

```diff
-       name: Vb,
-       shader: Hb
-     }
-   },
-   57564: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       b: () => Sb
-     });
-     var Yb = Qb(44028);
-     const Vb = "bumpVertexDeclaration",
-       Hb = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#endif\n";
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
-     const Sb = {
-       name: Vb,
-       shader: Hb
-     }
- ... (27 more removed lines; see GitHub link above)
+       GetTGAHeader: fP,
+       UploadContent: sP,
+       _getImageData8bits: function(PP, JP, RP, AP, fP, sP, SP, GP, lP) {
+         const wP = RP,
+           IP = JP,
+           gP = PP.width,
+           jP = PP.height;
+         let vP, yP, zP, pP = 0;
+         const xP = new Uint8Array(gP * jP * 4);
+         for (zP = AP; zP !== sP; zP += fP)
+           for (yP = SP; yP !== lP; yP += GP, pP++) vP = wP[pP], xP[4 * (yP + gP * zP) + 3] = 255, xP[4 * (yP + gP * zP) + 2] = IP[3 * vP + 0], xP[4 * (yP + gP * zP) + 1] = IP[3 * vP + 1], xP[4 * (yP + gP * zP) + 0] = IP[3 * vP + 2];
+         return xP
+       },
+       _getImageData16bits: function(PP, JP, RP, AP, fP, sP, SP, GP, lP) {
+         const wP = RP,
+           IP = PP.width,
+ ... (53 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L57-L104` → after: `L158-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L158-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/676.js#L158-L171) · [Before (L57-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/676.js#L57-L104)

```diff
-     var fb = Qb(57494),
-       mb = Qb(57502),
-       Ab = Qb(57506),
-       Fb = Qb(57515),
-       wb = Qb(57519),
-       Xb = Qb(57526),
-       Gb = Qb(57528),
-       Tb = Qb(57535),
-       kb = Qb(57543),
-       ib = Qb(57550),
-       ab = Qb(57559),
-       lb = Qb(57564),
-       Nb = Qb(57573),
-       sb = Qb(57576),
-       xb = Qb(57579),
-       zb = Qb(57583),
- ... (32 more removed lines; see GitHub link above)
+     class GP {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData() {
+         throw ".env not supported in Cube."
+       }
+       loadData(PP, JP, RP) {
+         const AP = new Uint8Array(PP.buffer, PP.byteOffset, PP.byteLength),
+           SP = fP(AP);
+         RP(SP.width, SP.height, JP.generateMipMaps, !1, (() => {
+           sP(JP, AP)
+         }))
+       }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/677.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/677.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/677.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/677.js#L4-L6)

```diff
-   57615: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => Sb
+   57923: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       ReadExrDataAsync: () => gJ,
+       _ExrTextureLoader: () => IJ
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L8-L404` → after: `L9-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L9-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/677.js#L9-L771) · [Before (L8-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/677.js#L8-L404)

```diff
-     var Yb = Qb(44028);
-     const Vb = "bakedVertexAnimation",
-       Hb = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
-     const Sb = {
-       name: Vb,
-       shader: Hb
-     }
-   },
-   57528: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       d: () => Sb
-     });
-     var Yb = Qb(44028);
-     const Vb = "bakedVertexAnimationDeclaration",
-       Hb = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
- ... (381 more removed lines; see GitHub link above)
+     var AP = RP(42702),
+       fP = RP(41003),
+       sP = RP(44618);
+     const SP = 4,
+       GP = 4,
+       lP = 1,
+       wP = 2,
+       IP = 8,
+       gP = 65536,
+       jP = gP >> 3,
+       vP = 14,
+       yP = 65537,
+       zP = 1 << vP,
+       pP = zP - 1,
+       xP = 59,
+       LP = 63,
+ ... (747 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/678.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/678.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/678.js` (Changed code · before: `L4-L69` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/678.js#L4) · [Before (L4-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/678.js#L4-L69)

```diff
-   57686: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       d: () => Sb
-     });
-     var Yb = Qb(44028);
-     const Vb = "decalFragmentDeclaration",
-       Hb = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
-     const Sb = {
-       name: Vb,
-       shader: Hb
-     }
-   },
-   57805: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       d: () => Sb
- ... (50 more removed lines; see GitHub link above)
+   58099: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/678.js` (Changed code · before: `L73-L76` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1d) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/678.js#L8-L11) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/678.js#L73-L76)

```diff
-     var Yb = Qb(44028);
-     const Vb = "mainUVVaryingDeclaration",
-       Hb = "#ifdef MAINUV{X}\nvarying vec2 vMainUV{X};\n#endif\n";
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     var AP = RP(44399);
+     const fP = "bumpVertex",
+       sP = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/678.js` (Changed code · before: `L82` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1dR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1d) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/678.js#L17) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/678.js#L82)

```diff
-   57502: (bb, Lb, Qb) => {
+   57996: (PP, JP, RP) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/678.js` (Changed code · before: `L86-L102` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1dR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1d) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/678.js#L21-L24) · [Before (L86-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/678.js#L86-L102)

```diff
-     var Yb = Qb(44028);
-     const Vb = "meshUboDeclaration",
-       Hb = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
-     const Sb = {
-       name: Vb,
-       shader: Hb
-     }
-   },
-   57702: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => Sb
-     });
-     var Yb = Qb(44028);
-     const Vb = "oitDeclaration",
-       Hb = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\n#extension GL_EXT_draw_buffers : require\nlayout(location=0) out vec2 depth; \nlayout(location=1) out vec4 frontColor;layout(location=2) out vec4 backColor;\n#define MAX_DEPTH 99999.0\nhighp vec4 gl_FragColor;uniform sampler2D oi … [truncated]
- ... (1 more removed lines; see GitHub link above)
+     var AP = RP(44399);
+     const fP = "bumpVertexDeclaration",
+       sP = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#endif\n";
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/678.js` (Changed code · before: `L108` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1dR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1d) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/678.js#L30) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/678.js#L108)

```diff
-   57823: (bb, Lb, Qb) => {
+   57947: (PP, JP, RP) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/678.js` (Changed code · before: `L112-L141` → after: `L34-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1dR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1d) · [After (L34-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/678.js#L34-L38) · [Before (L112-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/678.js#L112-L141)

```diff
-     var Yb = Qb(44028);
-     const Vb = "oitFragment",
-       Hb = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\nfloat fragDepth=gl_FragCoord.z; \n#ifdef ORDER_INDEPENDENT_TRANSPARENCY_16BITS\nuint halfFloat=packHalf2x16(vec2(fragDepth));vec2 full=unpackHalf2x16(halfFloat);fragDepth=full.x;\n#endif\nivec2 fragCoord=ivec2(gl_FragCoord.xy);ve … [truncated]
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
-     const Sb = {
-       name: Vb,
-       shader: Hb
-     }
-   },
-   57743: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       b: () => Sb
-     });
-     var Yb = Qb(44028);
-     const Vb = "reflectionFunction",
-       Hb = "vec3 computeFixedEquirectangularCoords(vec4 worldPos,vec3 worldNormal,vec3 direction)\n{float lon=atan(direction.z,direction.x);float lat=acos(direction.y);vec2 sphereCoords=vec2(lon,lat)*RECIPROCAL_PI2*2.0;float s=sphereCoords.x*0.5+0.5;float t=sphereCoords.y;return  … [truncated]
- ... (14 more removed lines; see GitHub link above)
+     var AP = RP(44399);
+     RP(57942), RP(57945);
+     const fP = "defaultUboDeclaration",
+       sP = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/678.js` (Changed code · before: `L147-L149` → after: `L44-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1dR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1d) · [After (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/678.js#L44-L46) · [Before (L147-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/678.js#L147-L149)

```diff
-   57494: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       d: () => Sb
+   57931: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       defaultVertexShader: () => tP
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/678.js` (Changed code · before: `L151-L154` → after: `L48-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1dR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1d) · [After (L48-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/678.js#L48-L52) · [Before (L151-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/678.js#L151-L154)

```diff
-     var Yb = Qb(44028);
-     const Vb = "sceneUboDeclaration",
-       Hb = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     var AP = RP(44399),
+       fP = RP(57935);
+     const sP = "defaultVertexDeclaration",
+       SP = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nuniform mat4 view;\n#ifdef DIFFUSE\nuniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform mat4 ambientMatrix;uniform vec2 vAmbientInfos;\n#endif\n#ifdef O … [truncated]
+     AP.c.IncludesShadersStore[sP] || (AP.c.IncludesShadersStore[sP] = SP);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/678.js` (Changed code · before: `L158-L167` → after: `L56-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1dR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1d) · [After (L56-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/678.js#L56-L91) · [Before (L158-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/678.js#L158-L167)

```diff
-     }
-   },
-   57734: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => Sb
-     });
-     var Yb = Qb(44028);
-     const Vb = "shadowsFragmentFunctions",
-       Hb = "#ifdef SHADOWS\n#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#define TEXTUREFUNC(s,c,l) texture2DLodEXT(s,c,l)\n#else\n#define TEXTUREFUNC(s,c,b) texture2D(s,c,b)\n#endif\n#ifndef SHADOWFLOAT\nfloat unpack(vec4 color)\n{const vec4 bit_shift=vec4(1.0/(255 … [truncated]
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     };
+     var lP = RP(57942),
+       wP = RP(57945),
+       IP = RP(57947),
+       gP = RP(57949),
+       jP = RP(57957),
+       vP = RP(57962),
+       yP = RP(57964),
+       zP = RP(57967),
+       pP = RP(57976),
+       xP = RP(57983),
+       LP = RP(57990),
+       HP = RP(57996),
+       ZP = RP(58e3),
+       nP = RP(58009),
+       DP = RP(58014),
+ ... (20 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/678.js` (Changed code · before: `L171-L180` → after: `L95-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1dR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1d) · [After (L95-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/678.js#L95-L101) · [Before (L171-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/678.js#L171-L180)

```diff
-     }
-   },
-   57758: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => Sb
-     });
-     var Yb = Qb(44028);
-     const Vb = "textureRepetitionFunctions",
-       Hb = "#if TEXTURE_REPETITION_MODE>0\nvec4 _texRepHash4(vec2 p) {return fract(sin(vec4(\n1.0+dot(p,vec2(37.0,17.0)),\n2.0+dot(p,vec2(11.0,47.0)),\n3.0+dot(p,vec2(41.0,29.0)),\n4.0+dot(p,vec2(23.0,31.0))\n))*103.0);}\n#endif\n#if TEXTURE_REPETITION_MODE==1\nvec4 _texRepSample … [truncated]
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     };
+     var QP = RP(58132);
+     const CP = "defaultVertexShader",
+       MP = "#define CUSTOM_VERTEX_EXTENSION\n#include<__decl__defaultVertex>\n#define CUSTOM_VERTEX_BEGIN\nattribute vec3 position;\n#ifdef NORMAL\nattribute vec3 normal;\n#endif\n#ifdef TANGENT\nattribute vec4 tangent;\n#endif\n#ifdef UV1\nattribute vec2 uv;\n#endif\n#include<uv … [truncated]
+     AP.c.ShadersStore[CP] || (AP.c.ShadersStore[CP] = MP);
+     const UP = [fP.c, GP, lP.e, wP.c, IP.c, gP.b, jP.c, vP.c, yP.e, zP.b, pP.d, xP.b, LP.d, HP.e, ZP.d, nP.c, DP.c, TP.c, hP.e, aP.c, YP.b, iP.e, WP.e, mP.b, OP.e, rP.b, XP.d, oP.b, NP.d, cP.c, FP.d, kP.c, qP.e, eP.e, BP, QP.e];
+     for (const bP of UP) AP.c.IncludesShadersStore[bP.name] || (AP.c.IncludesShadersStore[bP.name] = bP.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/679.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/679.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L4)

```diff
-   57788: (bb, Lb, Qb) => {
+   58070: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L6)

```diff
-       c: () => Sb
+       b: () => SP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L8-L11)

```diff
-     var Yb = Qb(44028);
-     const Vb = "bumpFragment",
-       Hb = "vec2 uvOffset=vec2(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nfloat normalScale=1.0;\n#elif defined(BUMP)\nfloat normalScale=vBumpInfos.y;\n#else\nfloat normalScale=1.0;\n#endif\n#if defined(TANGENT) && defined(NORMAL)\ … [truncated]
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     var AP = RP(44399);
+     const fP = "bakedVertexAnimation",
+       sP = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L17)

```diff
-   57763: (bb, Lb, Qb) => {
+   57964: (PP, JP, RP) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L19)

```diff
-       b: () => Sb
+       e: () => SP
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L21-L25` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L21-L24) · [Before (L21-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L21-L25)

```diff
-     var Yb = Qb(44028);
-     Qb(57741);
-     const Vb = "bumpFragmentFunctions",
-       Hb = "#if defined(BUMP)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BUMP,_VARYINGNAME_,Bump,_SAMPLERNAME_,bump)\n#endif\n#if defined(DETAIL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,DETAIL,_VARYINGNAME_,Detail,_SAMPLERNAME_,detail)\n#endif\n#if defined(BUMP … [truncated]
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     var AP = RP(44399);
+     const fP = "bakedVertexAnimationDeclaration",
+       sP = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L31` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L30) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L31)

```diff
-   57760: (bb, Lb, Qb) => {
+   57962: (PP, JP, RP) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L33` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L32) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L33)

```diff
-       e: () => Sb
+       c: () => SP
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L35-L38` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L34-L37) · [Before (L35-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L35-L38)

```diff
-     var Yb = Qb(44028);
-     const Vb = "bumpFragmentMainFunctions",
-       Hb = "#ifndef TEXRD_DEFINED\n#define TEXRD(s,uv) texture2D(s,uv)\n#define TEXRD_DEFINED\n#endif\n#if defined(BUMP) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC) || defined(DETAIL)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#ifdef OBJECTSPACE … [truncated]
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     var AP = RP(44399);
+     const fP = "bonesDeclaration",
+       sP = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L44` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L43) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L44)

```diff
-   57779: (bb, Lb, Qb) => {
+   58064: (PP, JP, RP) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L46` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L45) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L46)

```diff
-       b: () => Sb
+       e: () => SP
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L48-L51` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L47-L50) · [Before (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L48-L51)

```diff
-     var Yb = Qb(44028);
-     const Vb = "clipPlaneFragment",
-       Hb = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     var AP = RP(44399);
+     const fP = "bonesVertex",
+       sP = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L57` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L56) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L57)

```diff
-   57767: (bb, Lb, Qb) => {
+   58103: (PP, JP, RP) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L61-L64` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L60-L63) · [Before (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L61-L64)

```diff
-     var Yb = Qb(44028);
-     const Vb = "clipPlaneFragmentDeclaration",
-       Hb = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     var AP = RP(44399);
+     const fP = "clipPlaneVertex",
+       sP = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L70` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L69) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L70)

```diff
-   57519: (bb, Lb, Qb) => {
+   58e3: (PP, JP, RP) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L74` → after: `L73-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L73-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L73-L125) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L74)

```diff
-     var Yb = Qb(44028);
+     var AP = RP(44399);
+     const fP = "clipPlaneVertexDeclaration",
+       sP = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     const SP = {
+       name: fP,
+       shader: sP
+     }
+   },
+   57935: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "decalVertexDeclaration",
+       sP = "#ifdef DECAL\nuniform vec4 vDecalInfos;uniform mat4 decalMatrix;\n#endif\n";
+ ... (37 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L77` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L128) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L77)

```diff
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L83` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L134) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L83)

```diff
-   57694: (bb, Lb, Qb) => {
+   57967: (PP, JP, RP) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L87-L90` → after: `L138-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L138-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L138-L141) · [Before (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L87-L90)

```diff
-     var Yb = Qb(44028);
-     const Vb = "objectIdFunctions",
-       Hb = "highp vec4 encodeObjectId(highp float objectId) {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4(objectId/255.0,0.0,0.0,1.0);\n#else\nhighp float id=floor(objectId);highp vec3 encodedId=vec3(\nfloor(mod(id,16777216.0)/65536.0),\nfloor(mod(id,65536.0)/256.0),\nmod(id,256.0) … [truncated]
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     var AP = RP(44399);
+     const fP = "instancesDeclaration",
+       sP = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L96` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L147) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L96)

```diff
-   68536: (bb, Lb, Qb) => {
+   58055: (PP, JP, RP) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L98` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L149) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L98)

```diff
-       e: () => Sb
+       b: () => SP
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L100-L103` → after: `L151-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L151-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L151-L154) · [Before (L100-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L100-L103)

```diff
-     var Yb = Qb(44028);
-     const Vb = "openpbrDielectricReflectance",
-       Hb = "struct ReflectanceParams\n{float F0;float F90;vec3 coloredF0;vec3 coloredF90;};\n#define pbr_inline\nReflectanceParams dielectricReflectance(\nin float insideIOR,in float outsideIOR,in vec3 specularColor,in float specularWeight\n)\n{ReflectanceParams outParams;float d … [truncated]
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     var AP = RP(44399);
+     const fP = "instancesVertex",
+       sP = "#ifdef INSTANCES\nmat4 finalWorld=mat4(world0,world1,world2,world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nmat4 finalPreviousWorld=mat4(previousWorld0,previousWorld1,\npreviousWorld2,previo … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L109` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L160) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L109)

```diff
-   68543: (bb, Lb, Qb) => {
+   58014: (PP, JP, RP) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L111` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L162) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L111)

```diff
-       b: () => Sb
+       c: () => SP
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L113-L116` → after: `L164-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L164-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L164-L167) · [Before (L113-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L113-L116)

```diff
-     var Yb = Qb(44028);
-     const Vb = "openpbrGeometryInfo",
-       Hb = "struct geometryInfoOutParams\n{float NdotV;float NdotVUnclamped;vec3 environmentBrdf;float horizonOcclusion;};struct geometryInfoAnisoOutParams\n{float NdotV;float NdotVUnclamped;vec3 environmentBrdf;float horizonOcclusion;float anisotropy;vec3 anisotropicTangent;vec3 … [truncated]
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     var AP = RP(44399);
+     const fP = "lightVxFragmentDeclaration",
+       sP = "#ifdef LIGHT{X}\nuniform vec4 vLightData{X};uniform vec4 vLightDiffuse{X};\n#ifdef SPECULARTERM\nuniform vec4 vLightSpecular{X};\n#else\nvec4 vLightSpecular{X}=vec4(0.);\n#endif\n#ifdef SHADOW{X}\n#ifdef SHADOWCSM{X}\nuniform mat4 lightMatrix{X}[SHADOWCSMNUM_CASCADES{ … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L122` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L173) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L122)

```diff
-   68549: (bb, Lb, Qb) => {
+   58021: (PP, JP, RP) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L126-L129` → after: `L177-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L177-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L177-L180) · [Before (L126-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L126-L129)

```diff
-     var Yb = Qb(44028);
-     const Vb = "openpbrIblFunctions",
-       Hb = "#ifdef REFLECTION\nvec3 sampleIrradiance(\nin vec3 surfaceNormal\n#if defined(NORMAL) && defined(USESPHERICALINVERTEX)\n,in vec3 vEnvironmentIrradianceSH\n#endif\n#if (defined(USESPHERICALFROMREFLECTIONMAP) && (!defined(NORMAL) || !defined(USESPHERICALINVERTEX))) || ( … [truncated]
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     var AP = RP(44399);
+     const fP = "lightVxUboDeclaration",
+       sP = "#ifdef LIGHT{X}\nuniform Light{X}\n{vec4 vLightData;vec4 vLightDiffuse;vec4 vLightSpecular;\n#ifdef SPOTLIGHT{X}\nvec4 vLightDirection;vec4 vLightFalloff;\n#elif defined(POINTLIGHT{X})\nvec4 vLightFalloff;\n#elif defined(HEMILIGHT{X})\nvec3 vLightGround;\n#elif define … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L135` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L186) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L135)

```diff
-   68556: (bb, Lb, Qb) => {
+   58038: (PP, JP, RP) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L137` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L188) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L137)

```diff
-       d: () => Sb
+       b: () => SP
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L139-L142` → after: `L190-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L190-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L190-L193) · [Before (L139-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L139-L142)

```diff
-     var Yb = Qb(44028);
-     const Vb = "openpbrSubsurfaceLayerData",
-       Hb = "float subsurface_weight=vSubsurfaceWeight;vec3 subsurface_color=vSubsurfaceColor.rgb;float subsurface_radius=vSubsurfaceRadius;vec3 subsurface_radius_scale=vSubsurfaceRadiusScale;float subsurface_scatter_anisotropy=clamp(vSubsurfaceScatterAnisotropy,-0.9999,0.9999);\n … [truncated]
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     var AP = RP(44399);
+     const fP = "logDepthDeclaration",
+       sP = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L148` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L199) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L148)

```diff
-   68552: (bb, Lb, Qb) => {
+   58132: (PP, JP, RP) => {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L152-L155` → after: `L203-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L203-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L203-L219) · [Before (L152-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L152-L155)

```diff
-     var Yb = Qb(44028);
-     const Vb = "openpbrTransmissionLayerData",
-       Hb = "float transmission_weight=vTransmissionWeight;vec3 transmission_color=vTransmissionColor.rgb;float transmission_depth=vTransmissionDepth;vec3 transmission_scatter=vTransmissionScatter.rgb;float transmission_scatter_anisotropy=clamp(vTransmissionScatterAnisotropy,-0.99 … [truncated]
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     var AP = RP(44399);
+     const fP = "logDepthVertex",
+       sP = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     const SP = {
+       name: fP,
+       shader: sP
+     }
+   },
+   57983: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "mainUVVaryingDeclaration",
+       sP = "#ifdef MAINUV{X}\nvarying vec2 vMainUV{X};\n#endif\n";
+ ... (1 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L161` → after: `L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L225) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L161)

```diff
-   68304: (bb, Lb, Qb) => {
+   57945: (PP, JP, RP) => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L165-L168` → after: `L229-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L229-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L229-L232) · [Before (L165-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L165-L168)

```diff
-     var Yb = Qb(44028);
-     const Vb = "pbrBRDFFunctions",
-       Hb = "#define FRESNEL_MAXIMUM_ON_ROUGH 0.25\n#define BRDF_DIFFUSE_MODEL_EON 0\n#define BRDF_DIFFUSE_MODEL_BURLEY 1\n#define BRDF_DIFFUSE_MODEL_LAMBERT 2\n#define BRDF_DIFFUSE_MODEL_LEGACY 3\n#define DIELECTRIC_SPECULAR_MODEL_GLTF 0\n#define DIELECTRIC_SPECULAR_MODEL_OPENPBR … [truncated]
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     var AP = RP(44399);
+     const fP = "meshUboDeclaration",
+       sP = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L174` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L238) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L174)

```diff
-   68319: (bb, Lb, Qb) => {
+   58046: (PP, JP, RP) => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L176` → after: `L240-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L240-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L240-L253) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L176)

```diff
-       b: () => Sb
+       e: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "morphTargetsVertex",
+       sP = "#ifdef MORPHTARGETS\n#ifdef MORPHTARGETS_TEXTURE\n#if {X}==0\nfor (int i=0; i<NUM_MORPH_INFLUENCERS; i++) {if (float(i)>=morphTargetCount) break;vertexID=float(gl_VertexID)*morphTargetTextureInfo.x;\n#ifdef MORPHTARGETS_POSITION\npositionUpdated+=(readVector3FromRawSa … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     const SP = {
+       name: fP,
+       shader: sP
+     }
+   },
+   58030: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => SP
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L178-L181` → after: `L255-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L255-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L255-L258) · [Before (L178-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L178-L181)

```diff
-     var Yb = Qb(44028);
-     const Vb = "pbrFragmentReflectionDeclaration",
-       Hb = "#ifdef REFLECTION\n#ifdef REFLECTIONMAP_3D\n#define sampleReflection(s,c) textureCube(s,c)\nuniform samplerCube reflectionSampler;\n#ifdef LODBASEDMICROSFURACE\n#define sampleReflectionLod(s,c,l) textureCubeLodEXT(s,c,l)\n#else\nuniform samplerCube reflectionSamplerLo … [truncated]
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     var AP = RP(44399);
+     const fP = "morphTargetsVertexDeclaration",
+       sP = "#ifdef MORPHTARGETS\n#ifndef MORPHTARGETS_TEXTURE\n#ifdef MORPHTARGETS_POSITION\nattribute vec3 position{X};\n#endif\n#ifdef MORPHTARGETS_NORMAL\nattribute vec3 normal{X};\n#endif\n#ifdef MORPHTARGETS_TANGENT\nattribute vec3 tangent{X};\n#endif\n#ifdef MORPHTARGETS_UV … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L187` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L264) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L187)

```diff
-   68371: (bb, Lb, Qb) => {
+   58042: (PP, JP, RP) => {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L191-L194` → after: `L268-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L268-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L268-L271) · [Before (L191-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L191-L194)

```diff
-     var Yb = Qb(44028);
-     const Vb = "pbrIBLFunctions",
-       Hb = "#if defined(REFLECTION) || defined(SS_REFRACTION)\nfloat getLodFromAlphaG(float cubeMapDimensionPixels,float microsurfaceAverageSlope) {float microsurfaceAverageSlopeTexels=cubeMapDimensionPixels*microsurfaceAverageSlope;float lod=log2(microsurfaceAverageSlopeTexels); … [truncated]
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     var AP = RP(44399);
+     const fP = "morphTargetsVertexGlobal",
+       sP = "#ifdef MORPHTARGETS\n#ifdef MORPHTARGETS_TEXTURE\nfloat vertexID;\n#endif\n#endif\n";
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L200` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L277) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L200)

```diff
-   57743: (bb, Lb, Qb) => {
+   58023: (PP, JP, RP) => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L202` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L279) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L202)

```diff
-       b: () => Sb
+       e: () => SP
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L204-L207` → after: `L281-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L281-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L281-L284) · [Before (L204-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L204-L207)

```diff
-     var Yb = Qb(44028);
-     const Vb = "reflectionFunction",
-       Hb = "vec3 computeFixedEquirectangularCoords(vec4 worldPos,vec3 worldNormal,vec3 direction)\n{float lon=atan(direction.z,direction.x);float lat=acos(direction.y);vec2 sphereCoords=vec2(lon,lat)*RECIPROCAL_PI2*2.0;float s=sphereCoords.x*0.5+0.5;float t=sphereCoords.y;return  … [truncated]
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     var AP = RP(44399);
+     const fP = "morphTargetsVertexGlobalDeclaration",
+       sP = "#ifdef MORPHTARGETS\nuniform float morphTargetInfluences[NUM_MORPH_INFLUENCERS];\n#ifdef MORPHTARGETS_TEXTURE \nuniform float morphTargetTextureIndices[NUM_MORPH_INFLUENCERS];uniform vec3 morphTargetTextureInfo;uniform highp sampler2DArray morphTargets;vec3 readVector … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L213` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L290) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L213)

```diff
-   57741: (bb, Lb, Qb) => {
+   58079: (PP, JP, RP) => {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L217-L220` → after: `L294-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L294-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L294-L297) · [Before (L217-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L217-L220)

```diff
-     var Yb = Qb(44028);
-     const Vb = "samplerFragmentDeclaration",
-       Hb = "#ifdef _DEFINENAME_\n#if _DEFINENAME_DIRECTUV==1\n#define v_VARYINGNAME_UV vMainUV1\n#elif _DEFINENAME_DIRECTUV==2\n#define v_VARYINGNAME_UV vMainUV2\n#elif _DEFINENAME_DIRECTUV==3\n#define v_VARYINGNAME_UV vMainUV3\n#elif _DEFINENAME_DIRECTUV==4\n#define v_VARYINGNAM … [truncated]
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     var AP = RP(44399);
+     const fP = "prePassVertex",
+       sP = "#ifdef PREPASS_DEPTH\nvViewPos=(view*worldPos).rgb;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvNormViewDepth=((view*worldPos).z-cameraInfo.x)/(cameraInfo.y-cameraInfo.x);\n#endif\n#ifdef PREPASS_LOCAL_POSITION\nvPosition=positionUpdated.xyz;\n#endif\n#if (defined … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L226` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L303) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L226)

```diff
-   68530: (bb, Lb, Qb) => {
+   57976: (PP, JP, RP) => {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L228` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L305) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L228)

```diff
-       b: () => Sb
+       d: () => SP
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L230-L233` → after: `L307-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L307-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L307-L310) · [Before (L230-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L230-L233)

```diff
-     var Yb = Qb(44028);
-     const Vb = "sceneFragmentDeclaration",
-       Hb = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nuniform mat4 viewProjectionR;\n#endif\nuniform mat4 view;uniform mat4 projection;uniform vec4 vEyePosition;uniform mat4 inverseProjection;\n";
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     var AP = RP(44399);
+     const fP = "prePassVertexDeclaration",
+       sP = "#ifdef PREPASS\n#ifdef PREPASS_LOCAL_POSITION\nvarying vec3 vPosition;\n#endif\n#ifdef PREPASS_DEPTH\nvarying vec3 vViewPos;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvarying float vNormViewDepth;\n#endif\n#if defined(PREPASS_VELOCITY) || defined(PREPASS_VELOCITY … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L239` → after: `L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L316) · [Before (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L239)

```diff
-   57494: (bb, Lb, Qb) => {
+   57990: (PP, JP, RP) => {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L243` → after: `L320-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L320-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L320-L346) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L243)

```diff
-     var Yb = Qb(44028);
+     var AP = RP(44399);
+     const fP = "samplerVertexDeclaration",
+       sP = "#if defined(_DEFINENAME_) && _DEFINENAME_DIRECTUV==0\nvarying vec2 v_VARYINGNAME_UV;\n#endif\n";
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     const SP = {
+       name: fP,
+       shader: sP
+     }
+   },
+   58093: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "samplerVertexImplementation",
+       sP = "#if defined(_DEFINENAME_) && _DEFINENAME_DIRECTUV==0\nif (v_INFONAME_==0.)\n{v_VARYINGNAME_UV=vec2(_MATRIXNAME_Matrix*vec4(uvUpdated,1.0,0.0));}\n#ifdef UV2\nelse if (v_INFONAME_==1.)\n{v_VARYINGNAME_UV=vec2(_MATRIXNAME_Matrix*vec4(uv2Updated,1.0,0.0));}\n#endif\n#ifd … [truncated]
+ ... (11 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L246` → after: `L349-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L349-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L349-L375) · [Before (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L246)

```diff
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     const SP = {
+       name: fP,
+       shader: sP
+     }
+   },
+   58119: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "shadowsVertex",
+       sP = "#ifdef SHADOWS\n#if defined(SHADOWCSM{X})\nvPositionFromCamera{X}=view*worldPos;for (int i=0; i<SHADOWCSMNUM_CASCADES{X}; i++) {vPositionFromLight{X}[i]=lightMatrix{X}[i]*worldPos;\n#ifdef USE_REVERSE_DEPTHBUFFER\nvDepthMetric{X}[i]=(-vPositionFromLight{X}[i].z+light{ … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     const SP = {
+       name: fP,
+ ... (11 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L252-L254` → after: `L381-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L381-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L381-L383) · [Before (L252-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L252-L254)

```diff
-   68631: (bb, Lb, Qb) => {
-     Qb.r(Lb), Qb.d(Lb, {
-       geometryPixelShader: () => pb
+   58086: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => SP
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L256-L261` → after: `L385-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L385-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L385-L388) · [Before (L256-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L256-L261)

```diff
-     var Yb = Qb(44028),
-       Vb = Qb(57694),
-       Hb = Qb(57767);
-     const Sb = "mrtFragmentDeclaration",
-       rb = "#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#ifdef MESH_BLEND_TAG\n#if {X}>0\n#if MESH_BLEND_TAG_INDEX==0\nlayout(location=0) out highp uvec4 meshBlendTagOutput;\n#else\nlayout(location=0) out highp vec4 glFragData0;\n#endif\n#endif\n#if {X}>1\n#if MESH … [truncated]
-     Yb.e.IncludesShadersStore[Sb] || (Yb.e.IncludesShadersStore[Sb] = rb);
+     var AP = RP(44399);
+     const fP = "uvVariableDeclaration",
+       sP = "#if !defined(UV{X}) && defined(MAINUV{X})\nvec2 uv{X}=vec2(0.,0.);\n#endif\n#ifdef MAINUV{X}\nvMainUV{X}=uv{X};\n#endif\n";
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L265-L287` → after: `L392-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L392-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/679.js#L392-L401) · [Before (L265-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/679.js#L265-L287)

```diff
-     };
-     var mb = Qb(57760),
-       Ab = Qb(57741),
-       Fb = Qb(57763),
-       wb = Qb(57519),
-       Xb = Qb(68319),
-       Gb = Qb(68530),
-       Tb = Qb(57494),
-       kb = Qb(68304),
-       ib = Qb(68536),
-       ab = Qb(68371),
-       lb = Qb(57743),
-       Nb = Qb(68543),
-       sb = Qb(68549),
-       xb = Qb(57779),
-       zb = Qb(57788),
- ... (7 more removed lines; see GitHub link above)
+     }
+   },
+   58126: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "vertexColorMixing",
+       sP = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvColor=vec4(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvColor*=colorUpdated;\n#else\nvColor.rgb*=colorUpdated.rgb;\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvColor*=instanceColor;\n#endif\n#e … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/680.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/680.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/680.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/680.js#L4)

```diff
-   57615: (bb, Lb, Qb) => {
+   58143: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/680.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/680.js#L6)

```diff
-       c: () => Sb
+       b: () => SP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/680.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/680.js#L8-L11)

```diff
-     var Yb = Qb(44028);
-     const Vb = "bakedVertexAnimation",
-       Hb = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     var AP = RP(44399);
+     const fP = "decalFragmentDeclaration",
+       sP = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/680.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/680.js#L17)

```diff
-   57528: (bb, Lb, Qb) => {
+   58254: (PP, JP, RP) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/680.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/680.js#L19)

```diff
-       d: () => Sb
+       e: () => SP
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/680.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/680.js#L21-L24)

```diff
-     var Yb = Qb(44028);
-     const Vb = "bakedVertexAnimationDeclaration",
-       Hb = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     var AP = RP(44399);
+     const fP = "depthPrePass",
+       sP = "#ifdef DEPTHPREPASS\ngl_FragColor=vec4(0.,0.,0.,1.0);return;\n#endif\n";
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/680.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/680.js#L30)

```diff
-   57526: (bb, Lb, Qb) => {
+   58166: (PP, JP, RP) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/680.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/680.js#L32)

```diff
-       c: () => Sb
+       b: () => SP
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L34-L37` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/680.js#L34-L37) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/680.js#L34-L37)

```diff
-     var Yb = Qb(44028);
-     const Vb = "bonesDeclaration",
-       Hb = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     var AP = RP(44399);
+     const fP = "lightFragmentDeclaration",
+       sP = "#ifdef LIGHT{X}\nuniform vec4 vLightData{X};uniform vec4 vLightDiffuse{X};\n#ifdef SPECULARTERM\nuniform vec4 vLightSpecular{X};\n#else\nvec4 vLightSpecular{X}=vec4(0.);\n#endif\n#ifdef SHADOW{X}\n#ifdef SHADOWCSM{X}\nuniform mat4 lightMatrix{X}[SHADOWCSMNUM_CASCADES{ … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/680.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/680.js#L43)

```diff
-   57611: (bb, Lb, Qb) => {
+   58171: (PP, JP, RP) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/680.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/680.js#L45)

```diff
-       e: () => Sb
+       d: () => SP
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L47-L50` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/680.js#L47-L50) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/680.js#L47-L50)

```diff
-     var Yb = Qb(44028);
-     const Vb = "bonesVertex",
-       Hb = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     var AP = RP(44399);
+     const fP = "lightUboDeclaration",
+       sP = "#ifdef LIGHT{X}\nuniform Light{X}\n{vec4 vLightData;vec4 vLightDiffuse;vec4 vLightSpecular;\n#ifdef SPOTLIGHT{X}\nvec4 vLightDirection;vec4 vLightFalloff;\n#elif defined(POINTLIGHT{X})\nvec4 vLightFalloff;\n#elif defined(HEMILIGHT{X})\nvec3 vLightGround;\n#elif define … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/680.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/680.js#L56)

```diff
-   57643: (bb, Lb, Qb) => {
+   58177: (PP, JP, RP) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/680.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/680.js#L58)

```diff
-       c: () => Sb
+       b: () => SP
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L60-L63` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/680.js#L60-L63) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/680.js#L60-L63)

```diff
-     var Yb = Qb(44028);
-     const Vb = "bumpVertex",
-       Hb = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     var AP = RP(44399);
+     const fP = "ltcHelperFunctions",
+       sP = "vec2 LTCUv( const in vec3 N,const in vec3 V,const in float roughness ) {const float LUTSIZE=64.0;const float LUTSCALE=( LUTSIZE-1.0 )/LUTSIZE;const float LUTBIAS=0.5/LUTSIZE;float dotNV=saturate( dot( N,V ) );vec2 uv=vec2( roughness,sqrt( 1.0-dotNV ) );uv=uv*LUTSCALE+ … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/680.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/680.js#L69)

```diff
-   57650: (bb, Lb, Qb) => {
+   57983: (PP, JP, RP) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/680.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/680.js#L71)

```diff
-       c: () => Sb
+       b: () => SP
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L73-L76` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/680.js#L73-L76) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/680.js#L73-L76)

```diff
-     var Yb = Qb(44028);
-     const Vb = "clipPlaneVertex",
-       Hb = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     var AP = RP(44399);
+     const fP = "mainUVVaryingDeclaration",
+       sP = "#ifdef MAINUV{X}\nvarying vec2 vMainUV{X};\n#endif\n";
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/680.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/680.js#L82)

```diff
-   57573: (bb, Lb, Qb) => {
+   57945: (PP, JP, RP) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/680.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/680.js#L84)

```diff
-       d: () => Sb
+       c: () => SP
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L86-L89` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/680.js#L86-L89) · [Before (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/680.js#L86-L89)

```diff
-     var Yb = Qb(44028);
-     const Vb = "clipPlaneVertexDeclaration",
-       Hb = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     var AP = RP(44399);
+     const fP = "meshUboDeclaration",
+       sP = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/680.js#L95) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/680.js#L95)

```diff
-   68308: (bb, Lb, Qb) => {
+   58159: (PP, JP, RP) => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L99-L115` → after: `L99-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L99-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/680.js#L99-L102) · [Before (L99-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/680.js#L99-L115)

```diff
-     var Yb = Qb(44028);
-     const Vb = "harmonicsFunctions",
-       Hb = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
-     const Sb = {
-       name: Vb,
-       shader: Hb
-     }
-   },
-   57535: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => Sb
-     });
-     var Yb = Qb(44028);
-     const Vb = "instancesDeclaration",
-       Hb = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
- ... (1 more removed lines; see GitHub link above)
+     var AP = RP(44399);
+     const fP = "oitDeclaration",
+       sP = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\n#extension GL_EXT_draw_buffers : require\nlayout(location=0) out vec2 depth; \nlayout(location=1) out vec4 frontColor;layout(location=2) out vec4 backColor;\n#define MAX_DEPTH 99999.0\nhighp vec4 gl_FragColor;uniform sampler2D oi … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L121` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/680.js#L108) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/680.js#L121)

```diff
-   57608: (bb, Lb, Qb) => {
+   58281: (PP, JP, RP) => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L125-L128` → after: `L112-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L112-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/680.js#L112-L115) · [Before (L125-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/680.js#L125-L128)

```diff
-     var Yb = Qb(44028);
-     const Vb = "instancesVertex",
-       Hb = "#ifdef INSTANCES\nmat4 finalWorld=mat4(world0,world1,world2,world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nmat4 finalPreviousWorld=mat4(previousWorld0,previousWorld1,\npreviousWorld2,previo … [truncated]
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     var AP = RP(44399);
+     const fP = "oitFragment",
+       sP = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\nfloat fragDepth=gl_FragCoord.z; \n#ifdef ORDER_INDEPENDENT_TRANSPARENCY_16BITS\nuint halfFloat=packHalf2x16(vec2(fragDepth));vec2 full=unpackHalf2x16(halfFloat);fragDepth=full.x;\n#endif\nivec2 fragCoord=ivec2(gl_FragCoord.xy);ve … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L134` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/680.js#L121) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/680.js#L134)

```diff
-   57604: (bb, Lb, Qb) => {
+   58196: (PP, JP, RP) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L136` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/680.js#L123) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/680.js#L136)

```diff
-       c: () => Sb
+       e: () => SP
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L138-L141` → after: `L125-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L125-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/680.js#L125-L128) · [Before (L138-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/680.js#L138-L141)

```diff
-     var Yb = Qb(44028);
-     const Vb = "morphTargetsVertex",
-       Hb = "#ifdef MORPHTARGETS\n#ifdef MORPHTARGETS_TEXTURE\n#if {X}==0\nfor (int i=0; i<NUM_MORPH_INFLUENCERS; i++) {if (float(i)>=morphTargetCount) break;vertexID=float(gl_VertexID)*morphTargetTextureInfo.x;\n#ifdef MORPHTARGETS_POSITION\npositionUpdated+=(readVector3FromRawSa … [truncated]
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     var AP = RP(44399);
+     const fP = "reflectionFunction",
+       sP = "vec3 computeFixedEquirectangularCoords(vec4 worldPos,vec3 worldNormal,vec3 direction)\n{float lon=atan(direction.z,direction.x);float lat=acos(direction.y);vec2 sphereCoords=vec2(lon,lat)*RECIPROCAL_PI2*2.0;float s=sphereCoords.x*0.5+0.5;float t=sphereCoords.y;return  … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L147` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/680.js#L134) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/680.js#L147)

```diff
-   57590: (bb, Lb, Qb) => {
+   58189: (PP, JP, RP) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L149` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/680.js#L136) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/680.js#L149)

```diff
-       d: () => Sb
+       b: () => SP
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L151-L154` → after: `L138-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L138-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/680.js#L138-L141) · [Before (L151-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/680.js#L151-L154)

```diff
-     var Yb = Qb(44028);
-     const Vb = "morphTargetsVertexDeclaration",
-       Hb = "#ifdef MORPHTARGETS\n#ifndef MORPHTARGETS_TEXTURE\n#ifdef MORPHTARGETS_POSITION\nattribute vec3 position{X};\n#endif\n#ifdef MORPHTARGETS_NORMAL\nattribute vec3 normal{X};\n#endif\n#ifdef MORPHTARGETS_TANGENT\nattribute vec3 tangent{X};\n#endif\n#ifdef MORPHTARGETS_UV … [truncated]
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     var AP = RP(44399);
+     const fP = "samplerFragmentDeclaration",
+       sP = "#ifdef _DEFINENAME_\n#if _DEFINENAME_DIRECTUV==1\n#define v_VARYINGNAME_UV vMainUV1\n#elif _DEFINENAME_DIRECTUV==2\n#define v_VARYINGNAME_UV vMainUV2\n#elif _DEFINENAME_DIRECTUV==3\n#define v_VARYINGNAME_UV vMainUV3\n#elif _DEFINENAME_DIRECTUV==4\n#define v_VARYINGNAM … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L160` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/680.js#L147) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/680.js#L160)

```diff
-   57602: (bb, Lb, Qb) => {
+   57942: (PP, JP, RP) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L162` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/680.js#L149) · [Before (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/680.js#L162)

```diff
-       c: () => Sb
+       e: () => SP
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L164-L167` → after: `L151-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L151-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/680.js#L151-L154) · [Before (L164-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/680.js#L164-L167)

```diff
-     var Yb = Qb(44028);
-     const Vb = "morphTargetsVertexGlobal",
-       Hb = "#ifdef MORPHTARGETS\n#ifdef MORPHTARGETS_TEXTURE\nfloat vertexID;\n#endif\n#endif\n";
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     var AP = RP(44399);
+     const fP = "sceneUboDeclaration",
+       sP = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L173` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/680.js#L160) · [Before (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/680.js#L173)

```diff
-   57588: (bb, Lb, Qb) => {
+   58185: (PP, JP, RP) => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L177-L180` → after: `L164-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L164-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/680.js#L164-L167) · [Before (L177-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/680.js#L177-L180)

```diff
-     var Yb = Qb(44028);
-     const Vb = "morphTargetsVertexGlobalDeclaration",
-       Hb = "#ifdef MORPHTARGETS\nuniform float morphTargetInfluences[NUM_MORPH_INFLUENCERS];\n#ifdef MORPHTARGETS_TEXTURE \nuniform float morphTargetTextureIndices[NUM_MORPH_INFLUENCERS];uniform vec3 morphTargetTextureInfo;uniform highp sampler2DArray morphTargets;vec3 readVector … [truncated]
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     var AP = RP(44399);
+     const fP = "shadowsFragmentFunctions",
+       sP = "#ifdef SHADOWS\n#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#define TEXTUREFUNC(s,c,l) texture2DLodEXT(s,c,l)\n#else\n#define TEXTUREFUNC(s,c,b) texture2D(s,c,b)\n#endif\n#ifndef SHADOWFLOAT\nfloat unpack(vec4 color)\n{const vec4 bit_shift=vec4(1.0/(255 … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L186` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/680.js#L173) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/680.js#L186)

```diff
-   57494: (bb, Lb, Qb) => {
+   58213: (PP, JP, RP) => {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L190-L237` → after: `L177-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L177-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/680.js#L177-L180) · [Before (L190-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/680.js#L190-L237)

```diff
-     var Yb = Qb(44028);
-     const Vb = "sceneUboDeclaration",
-       Hb = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
-     const Sb = {
-       name: Vb,
-       shader: Hb
-     }
-   },
-   68628: (bb, Lb, Qb) => {
-     Qb.r(Lb), Qb.d(Lb, {
-       geometryVertexShader: () => Kb
-     });
-     var Yb = Qb(44028),
-       Vb = Qb(57526),
-       Hb = Qb(57528),
- ... (32 more removed lines; see GitHub link above)
+     var AP = RP(44399);
+     const fP = "textureRepetitionFunctions",
+       sP = "#if TEXTURE_REPETITION_MODE>0\nvec4 _texRepHash4(vec2 p) {return fract(sin(vec4(\n1.0+dot(p,vec2(37.0,17.0)),\n2.0+dot(p,vec2(11.0,47.0)),\n3.0+dot(p,vec2(41.0,29.0)),\n4.0+dot(p,vec2(23.0,31.0))\n))*103.0);}\n#endif\n#if TEXTURE_REPETITION_MODE==1\nvec4 _texRepSample … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/681.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/681.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/681.js` (Changed code · before: `L4` → after: `L4-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7) · [After (L4-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/681.js#L4-L31) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/681.js#L4)

```diff
-   57506: (bb, Lb, Qb) => {
+   58239: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "bumpFragment",
+       sP = "vec2 uvOffset=vec2(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nfloat normalScale=1.0;\n#elif defined(BUMP)\nfloat normalScale=vBumpInfos.y;\n#else\nfloat normalScale=1.0;\n#endif\n#if defined(TANGENT) && defined(NORMAL)\ … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     const SP = {
+       name: fP,
+       shader: sP
+     }
+   },
+   58221: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => SP
+ ... (12 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/681.js` (Changed code · before: `L8-L12` → after: `L35-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7) · [After (L35-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/681.js#L35-L38) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/681.js#L8-L12)

```diff
-     var Yb = Qb(44028);
-     Qb(57494), Qb(57502);
-     const Vb = "defaultUboDeclaration",
-       Hb = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     var AP = RP(44399);
+     const fP = "bumpFragmentMainFunctions",
+       sP = "#ifndef TEXRD_DEFINED\n#define TEXRD(s,uv) texture2D(s,uv)\n#define TEXRD_DEFINED\n#endif\n#if defined(BUMP) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC) || defined(DETAIL)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#ifdef OBJECTSPACE … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/681.js` (Changed code · before: `L18-L20` → after: `L44-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7) · [After (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/681.js#L44-L46) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/681.js#L18-L20)

```diff
-   57681: (bb, Lb, Qb) => {
-     Qb.r(Lb), Qb.d(Lb, {
-       defaultPixelShader: () => db
+   58235: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => SP
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/681.js` (Changed code · before: `L22-L26` → after: `L48-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7) · [After (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/681.js#L48-L51) · [Before (L22-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/681.js#L22-L26)

```diff
-     var Yb = Qb(44028),
-       Vb = Qb(57686);
-     const Hb = "defaultFragmentDeclaration",
-       Sb = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
-     Yb.e.IncludesShadersStore[Hb] || (Yb.e.IncludesShadersStore[Hb] = Sb);
+     var AP = RP(44399);
+     const fP = "clipPlaneFragment",
+       sP = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/681.js` (Changed code · before: `L30-L45` → after: `L55-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7) · [After (L55-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/681.js#L55-L64) · [Before (L30-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/681.js#L30-L45)

```diff
-     };
-     var fb = Qb(57494),
-       mb = Qb(57502),
-       Ab = Qb(57506),
-       Fb = Qb(57694),
-       wb = Qb(57696),
-       Xb = Qb(57702),
-       Gb = Qb(57550),
-       Tb = Qb(57519),
-       kb = Qb(57706),
-       ib = Qb(57714),
-       ab = Qb(57723),
-       lb = Qb(57726);
-     const Nb = "lightsFragmentFunctions",
-       sb = "struct lightingInfo\n{vec3 diffuse;\n#ifdef SPECULARTERM\nvec3 specular;\n#endif\n#ifdef NDOTL\nfloat ndl;\n#endif\n};lightingInfo computeLighting(vec3 viewDirectionW,vec3 vNormal,vec4 lightData,vec3 diffuseColor,vec3 specularColor,float range,float glossiness) {light … [truncated]
-     Yb.e.IncludesShadersStore[Nb] || (Yb.e.IncludesShadersStore[Nb] = sb);
+     }
+   },
+   58226: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "clipPlaneFragmentDeclaration",
+       sP = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/681.js` (Changed code · before: `L49-L54` → after: `L68-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7) · [After (L68-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/681.js#L68-L77) · [Before (L49-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/681.js#L49-L54)

```diff
-     };
-     var zb = Qb(57734),
-       Pb = Qb(57741);
-     const gb = "fresnelFunction",
-       Jb = "#ifdef FRESNEL\nfloat computeFresnelTerm(vec3 viewDirection,vec3 worldNormal,float bias,float power)\n{float fresnelTerm=pow(bias+abs(dot(viewDirection,worldNormal)),power);return clamp(fresnelTerm,0.,1.);}\n#endif\n";
-     Yb.e.IncludesShadersStore[gb] || (Yb.e.IncludesShadersStore[gb] = Jb);
+     }
+   },
+   57957: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "helperFunctions",
+       sP = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/681.js` (Changed code · before: `L58-L73` → after: `L81-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7) · [After (L81-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/681.js#L81-L261) · [Before (L58-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/681.js#L58-L73)

```diff
-     };
-     var Kb = Qb(57743),
-       pb = Qb(57748),
-       Mb = Qb(57755),
-       ob = Qb(57758),
-       jb = Qb(57760),
-       Ib = Qb(57763),
-       Eb = Qb(57767),
-       Ob = Qb(57596),
-       Bb = Qb(57772),
-       hb = Qb(57779),
-       tb = Qb(57788),
-       Cb = Qb(57797);
-     const qb = "defaultFragmentAlpha",
-       ub = "#ifdef OPACITY\nvec4 opacityMap=TEXRD(opacitySampler,vOpacityUV+uvOffset);\n#ifdef OPACITYRGB\nopacityMap.rgb=opacityMap.rgb*vec3(0.3,0.59,0.11);alpha*=(opacityMap.x+opacityMap.y+opacityMap.z)* vOpacityInfos.y;\n#else\nalpha*=opacityMap.a*vOpacityInfos.y;\n#endif\n#en … [truncated]
-     Yb.e.IncludesShadersStore[qb] || (Yb.e.IncludesShadersStore[qb] = ub);
+     }
+   },
+   58148: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "objectIdFunctions",
+       sP = "highp vec4 encodeObjectId(highp float objectId) {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4(objectId/255.0,0.0,0.0,1.0);\n#else\nhighp float id=floor(objectId);highp vec3 encodedId=vec3(\nfloor(mod(id,16777216.0)/65536.0),\nfloor(mod(id,65536.0)/256.0),\nmod(id,256.0) … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     const SP = {
+       name: fP,
+       shader: sP
+     }
+   },
+   68734: (PP, JP, RP) => {
+ ... (165 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/681.js` (Changed code · before: `L78-L87` → after: `L266-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7) · [After (L266-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/681.js#L266-L287) · [Before (L78-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/681.js#L78-L87)

```diff
-     var yb = Qb(57805),
-       Wb = Qb(57808),
-       Db = Qb(57817),
-       Ub = Qb(57819),
-       Zb = Qb(57823);
-     const nb = "defaultPixelShader",
-       vb = "#define CUSTOM_FRAGMENT_EXTENSION\n#include<__decl__defaultFragment>\n#if defined(BUMP) || !defined(NORMAL)\n#extension GL_OES_standard_derivatives : enable\n#endif\n#include<prePassDeclaration>[SCENE_MRT_COUNT]\n#include<oitDeclaration>\n#define CUSTOM_FRAGMENT_BEGIN … [truncated]
-     Yb.e.ShadersStore[nb] || (Yb.e.ShadersStore[nb] = vb);
-     const Rb = [Vb.d, rb, fb.d, mb.e, Ab.b, Fb.b, wb.b, Xb.c, Gb.c, Tb.d, kb.b, ib.b, ab.d, lb.c, xb, zb.c, Pb.d, eb, Kb.b, pb.b, Mb.d, ob.c, jb.e, Ib.b, Eb.d, Ob.c, Bb.b, hb.b, tb.c, Cb.e, cb, yb.d, Wb.b, Db.e, Ub.d, Zb.c];
-     for (const bL of Rb) Yb.e.IncludesShadersStore[bL.name] || (Yb.e.IncludesShadersStore[bL.name] = bL.shader);
+     var wP = RP(58219),
+       IP = RP(58189),
+       gP = RP(58221),
+       jP = RP(57957),
+       vP = RP(68532),
+       yP = RP(68729),
+       zP = RP(57942),
+       pP = RP(68509),
+       xP = RP(68734),
+       LP = RP(68574),
+       HP = RP(58196),
+       ZP = RP(68738),
+       nP = RP(68741),
+       DP = RP(58235),
+       TP = RP(58239),
+       hP = RP(68755),
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/682.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/682.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/682.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/682.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/682.js#L4)

```diff
-   57779: (bb, Lb, Qb) => {
+   58070: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/682.js` (Changed code · before: `L8-L17` → after: `L8-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340e) · [After (L8-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/682.js#L8-L69) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/682.js#L8-L17)

```diff
-     var Yb = Qb(44028);
-     const Vb = "clipPlaneFragment",
-       Hb = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
-     const Sb = {
-       name: Vb,
-       shader: Hb
-     }
-   },
-   57767: (bb, Lb, Qb) => {
+     var AP = RP(44399);
+     const fP = "bakedVertexAnimation",
+       sP = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     const SP = {
+       name: fP,
+       shader: sP
+     }
+   },
+   57964: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "bakedVertexAnimationDeclaration",
+       sP = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
+ ... (46 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/682.js` (Changed code · before: `L21-L30` → after: `L73-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340eR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340e) · [After (L73-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/682.js#L73-L82) · [Before (L21-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/682.js#L21-L30)

```diff
-     var Yb = Qb(44028);
-     const Vb = "clipPlaneFragmentDeclaration",
-       Hb = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
-     const Sb = {
-       name: Vb,
-       shader: Hb
-     }
-   },
-   57819: (bb, Lb, Qb) => {
+     var AP = RP(44399);
+     const fP = "clipPlaneVertex",
+       sP = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     const SP = {
+       name: fP,
+       shader: sP
+     }
+   },
+   58e3: (PP, JP, RP) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/682.js` (Changed code · before: `L34-L43` → after: `L86-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340eR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340e) · [After (L86-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/682.js#L86-L108) · [Before (L34-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/682.js#L34-L43)

```diff
-     var Yb = Qb(44028);
-     const Vb = "fogFragment",
-       Hb = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
-     const Sb = {
-       name: Vb,
-       shader: Hb
-     }
-   },
-   57772: (bb, Lb, Qb) => {
+     var AP = RP(44399);
+     const fP = "clipPlaneVertexDeclaration",
+       sP = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     const SP = {
+       name: fP,
+       shader: sP
+     }
+   },
+   68516: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "harmonicsFunctions",
+       sP = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/682.js` (Changed code · before: `L47-L69` → after: `L112-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340eR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340e) · [After (L112-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/682.js#L112-L121) · [Before (L47-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/682.js#L47-L69)

```diff
-     var Yb = Qb(44028);
-     const Vb = "fogFragmentDeclaration",
-       Hb = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
-     const Sb = {
-       name: Vb,
-       shader: Hb
-     }
-   },
-   57519: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       d: () => Sb
-     });
-     var Yb = Qb(44028);
-     const Vb = "helperFunctions",
-       Hb = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
- ... (7 more removed lines; see GitHub link above)
+     var AP = RP(44399);
+     const fP = "instancesDeclaration",
+       sP = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     const SP = {
+       name: fP,
+       shader: sP
+     }
+   },
+   58055: (PP, JP, RP) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/682.js` (Changed code · before: `L73-L95` → after: `L125-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340eR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340e) · [After (L125-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/682.js#L125-L147) · [Before (L73-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/682.js#L73-L95)

```diff
-     var Yb = Qb(44028);
-     const Vb = "imageProcessingDeclaration",
-       Hb = "#ifdef EXPOSURE\nuniform float exposureLinear;\n#endif\n#ifdef CONTRAST\nuniform float contrast;\n#endif\n#ifdef WHITEBALANCE\nuniform mat3 whiteBalanceMatrix;\n#endif\n#if defined(VIGNETTE) || defined(DITHER)\nuniform vec2 vInverseScreenSize;\n#endif\n#ifdef VIGNETTE … [truncated]
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
-     const Sb = {
-       name: Vb,
-       shader: Hb
-     }
-   },
-   57755: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       d: () => Sb
-     });
-     var Yb = Qb(44028);
-     const Vb = "imageProcessingFunctions",
-       Hb = "#if defined(COLORGRADING) && !defined(COLORGRADING3D)\n/** \n* Polyfill for SAMPLE_TEXTURE_3D,which is unsupported in WebGL.\n* sampler3dSetting.x=textureOffset (0.5/textureSize).\n* sampler3dSetting.y=textureSize.\n*/\n#define inline\nvec3 sampleTexture3D(sampler2D c … [truncated]
- ... (7 more removed lines; see GitHub link above)
+     var AP = RP(44399);
+     const fP = "instancesVertex",
+       sP = "#ifdef INSTANCES\nmat4 finalWorld=mat4(world0,world1,world2,world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nmat4 finalPreviousWorld=mat4(previousWorld0,previousWorld1,\npreviousWorld2,previo … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     const SP = {
+       name: fP,
+       shader: sP
+     }
+   },
+   58046: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "morphTargetsVertex",
+       sP = "#ifdef MORPHTARGETS\n#ifdef MORPHTARGETS_TEXTURE\n#if {X}==0\nfor (int i=0; i<NUM_MORPH_INFLUENCERS; i++) {if (float(i)>=morphTargetCount) break;vertexID=float(gl_VertexID)*morphTargetTextureInfo.x;\n#ifdef MORPHTARGETS_POSITION\npositionUpdated+=(readVector3FromRawSa … [truncated]
+ ... (7 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/682.js` (Changed code · before: `L99-L142` → after: `L151-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340eR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340e) · [After (L151-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/682.js#L151-L237) · [Before (L99-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/682.js#L99-L142)

```diff
-     var Yb = Qb(44028);
-     const Vb = "logDepthDeclaration",
-       Hb = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
-     const Sb = {
-       name: Vb,
-       shader: Hb
-     }
-   },
-   57817: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       e: () => Sb
-     });
-     var Yb = Qb(44028);
-     const Vb = "logDepthFragment",
-       Hb = "#ifdef LOGARITHMICDEPTH\ngl_FragDepthEXT=log2(vFragmentDepth)*logarithmicDepthConstant*0.5;\n#endif\n";
- ... (28 more removed lines; see GitHub link above)
+     var AP = RP(44399);
+     const fP = "morphTargetsVertexDeclaration",
+       sP = "#ifdef MORPHTARGETS\n#ifndef MORPHTARGETS_TEXTURE\n#ifdef MORPHTARGETS_POSITION\nattribute vec3 position{X};\n#endif\n#ifdef MORPHTARGETS_NORMAL\nattribute vec3 normal{X};\n#endif\n#ifdef MORPHTARGETS_TANGENT\nattribute vec3 tangent{X};\n#endif\n#ifdef MORPHTARGETS_UV … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     const SP = {
+       name: fP,
+       shader: sP
+     }
+   },
+   58042: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "morphTargetsVertexGlobal",
+       sP = "#ifdef MORPHTARGETS\n#ifdef MORPHTARGETS_TEXTURE\nfloat vertexID;\n#endif\n#endif\n";
+ ... (71 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/683.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/683.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330)

#### 1. `bundles/preprod.bloxd.io/chunks/js/683.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/683.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/683.js#L4)

```diff
-   57779: (bb, Lb, Qb) => {
+   57947: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/683.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/683.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/683.js#L6)

```diff
-       b: () => Sb
+       c: () => SP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/683.js` (Changed code · before: `L8-L11` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/683.js#L8-L12) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/683.js#L8-L11)

```diff
-     var Yb = Qb(44028);
-     const Vb = "clipPlaneFragment",
-       Hb = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     var AP = RP(44399);
+     RP(57942), RP(57945);
+     const fP = "defaultUboDeclaration",
+       sP = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/683.js` (Changed code · before: `L17-L19` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330) · [After (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/683.js#L18-L20) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/683.js#L17-L19)

```diff
-   57767: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       d: () => Sb
+   58136: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       defaultPixelShader: () => uP
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/683.js` (Changed code · before: `L21-L24` → after: `L22-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330) · [After (L22-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/683.js#L22-L26) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/683.js#L21-L24)

```diff
-     var Yb = Qb(44028);
-     const Vb = "clipPlaneFragmentDeclaration",
-       Hb = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     var AP = RP(44399),
+       fP = RP(58143);
+     const sP = "defaultFragmentDeclaration",
+       SP = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
+     AP.c.IncludesShadersStore[sP] || (AP.c.IncludesShadersStore[sP] = SP);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/683.js` (Changed code · before: `L28-L37` → after: `L30-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330) · [After (L30-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/683.js#L30-L45) · [Before (L28-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/683.js#L28-L37)

```diff
-     }
-   },
-   57819: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       d: () => Sb
-     });
-     var Yb = Qb(44028);
-     const Vb = "fogFragment",
-       Hb = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     };
+     var lP = RP(57942),
+       wP = RP(57945),
+       IP = RP(57947),
+       gP = RP(58148),
+       jP = RP(58156),
+       vP = RP(58159),
+       yP = RP(57983),
+       zP = RP(57957),
+       pP = RP(58166),
+       xP = RP(58171),
+       LP = RP(58177),
+       HP = RP(58182);
+     const ZP = "lightsFragmentFunctions",
+       nP = "struct lightingInfo\n{vec3 diffuse;\n#ifdef SPECULARTERM\nvec3 specular;\n#endif\n#ifdef NDOTL\nfloat ndl;\n#endif\n};lightingInfo computeLighting(vec3 viewDirectionW,vec3 vNormal,vec4 lightData,vec3 diffuseColor,vec3 specularColor,float range,float glossiness) {light … [truncated]
+     AP.c.IncludesShadersStore[ZP] || (AP.c.IncludesShadersStore[ZP] = nP);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/683.js` (Changed code · before: `L41-L50` → after: `L49-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330) · [After (L49-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/683.js#L49-L54) · [Before (L41-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/683.js#L41-L50)

```diff
-     }
-   },
-   57772: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       b: () => Sb
-     });
-     var Yb = Qb(44028);
-     const Vb = "fogFragmentDeclaration",
-       Hb = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     };
+     var TP = RP(58185),
+       hP = RP(58189);
+     const aP = "fresnelFunction",
+       YP = "#ifdef FRESNEL\nfloat computeFresnelTerm(vec3 viewDirection,vec3 worldNormal,float bias,float power)\n{float fresnelTerm=pow(bias+abs(dot(viewDirection,worldNormal)),power);return clamp(fresnelTerm,0.,1.);}\n#endif\n";
+     AP.c.IncludesShadersStore[aP] || (AP.c.IncludesShadersStore[aP] = YP);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/683.js` (Changed code · before: `L54-L63` → after: `L58-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330) · [After (L58-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/683.js#L58-L73) · [Before (L54-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/683.js#L54-L63)

```diff
-     }
-   },
-   57519: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       d: () => Sb
-     });
-     var Yb = Qb(44028);
-     const Vb = "helperFunctions",
-       Hb = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     };
+     var WP = RP(58196),
+       mP = RP(58201),
+       OP = RP(58205),
+       rP = RP(58213),
+       XP = RP(58219),
+       oP = RP(58221),
+       NP = RP(58226),
+       cP = RP(58038),
+       FP = RP(58231),
+       kP = RP(58235),
+       qP = RP(58239),
+       eP = RP(58248);
+     const dP = "defaultFragmentAlpha",
+       KP = "#ifdef OPACITY\nvec4 opacityMap=TEXRD(opacitySampler,vOpacityUV+uvOffset);\n#ifdef OPACITYRGB\nopacityMap.rgb=opacityMap.rgb*vec3(0.3,0.59,0.11);alpha*=(opacityMap.x+opacityMap.y+opacityMap.z)* vOpacityInfos.y;\n#else\nalpha*=opacityMap.a*vOpacityInfos.y;\n#endif\n#en … [truncated]
+     AP.c.IncludesShadersStore[dP] || (AP.c.IncludesShadersStore[dP] = KP);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/683.js` (Changed code · before: `L67-L118` → after: `L77-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330) · [After (L77-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/683.js#L77-L87) · [Before (L67-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/683.js#L67-L118)

```diff
-     }
-   },
-   57596: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => Sb
-     });
-     var Yb = Qb(44028);
-     const Vb = "logDepthDeclaration",
-       Hb = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
-     const Sb = {
-       name: Vb,
-       shader: Hb
-     }
-   },
-   57817: (bb, Lb, Qb) => {
- ... (36 more removed lines; see GitHub link above)
+     };
+     var QP = RP(58254),
+       CP = RP(58259),
+       MP = RP(58268),
+       UP = RP(58274),
+       tP = RP(58281);
+     const bP = "defaultPixelShader",
+       VP = "#define CUSTOM_FRAGMENT_EXTENSION\n#include<__decl__defaultFragment>\n#if defined(BUMP) || !defined(NORMAL)\n#extension GL_OES_standard_derivatives : enable\n#endif\n#include<prePassDeclaration>[SCENE_MRT_COUNT]\n#include<oitDeclaration>\n#define CUSTOM_FRAGMENT_BEGIN … [truncated]
+     AP.c.ShadersStore[bP] || (AP.c.ShadersStore[bP] = VP);
+     const EP = [fP.b, GP, lP.e, wP.c, IP.c, gP.c, jP.b, vP.b, yP.b, zP.c, pP.b, xP.d, LP.b, HP.b, DP, TP.c, hP.b, iP, WP.e, mP.c, OP.d, rP.d, XP.b, oP.d, NP.b, cP.b, FP.d, kP.b, qP.e, eP.d, BP, QP.e, CP.c, MP.d, UP.c, tP.b];
+     for (const PJ of EP) AP.c.IncludesShadersStore[PJ.name] || (AP.c.IncludesShadersStore[PJ.name] = PJ.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/684.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/684.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36)

#### 1. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/684.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/684.js#L4)

```diff
-   57519: (bb, Lb, Qb) => {
+   58235: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/684.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/684.js#L6)

```diff
-       d: () => Sb
+       b: () => SP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/684.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/684.js#L8-L11)

```diff
-     var Yb = Qb(44028);
-     const Vb = "helperFunctions",
-       Hb = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     var AP = RP(44399);
+     const fP = "clipPlaneFragment",
+       sP = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L17-L19` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/684.js#L17-L19) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/684.js#L17-L19)

```diff
-   68183: (bb, Lb, Qb) => {
-     Qb.r(Lb), Qb.d(Lb, {
-       rgbdDecodePixelShader: () => fb
+   58226: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => SP
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L21-L27` → after: `L21-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L21-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/684.js#L21-L142) · [Before (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/684.js#L21-L27)

```diff
-     var Yb = Qb(44028),
-       Vb = Qb(57519);
-     const Hb = "rgbdDecodePixelShader",
-       Sb = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}";
-     Yb.e.ShadersStore[Hb] || (Yb.e.ShadersStore[Hb] = Sb);
-     const rb = [Vb.d];
-     for (const mb of rb) Yb.e.IncludesShadersStore[mb.name] || (Yb.e.IncludesShadersStore[mb.name] = mb.shader);
+     var AP = RP(44399);
+     const fP = "clipPlaneFragmentDeclaration",
+       sP = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     const SP = {
+       name: fP,
+       shader: sP
+     }
+   },
+   58274: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "fogFragment",
+       sP = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
+ ... (106 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/685.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/685.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83)

#### 1. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/685.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/685.js#L4)

```diff
-   57519: (bb, Lb, Qb) => {
+   58235: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/685.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/685.js#L6)

```diff
-       d: () => Sb
+       b: () => SP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/685.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/685.js#L8-L11)

```diff
-     var Yb = Qb(44028);
-     const Vb = "helperFunctions",
-       Hb = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
+     var AP = RP(44399);
+     const fP = "clipPlaneFragment",
+       sP = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L17` → after: `L17-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L17-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/685.js#L17-L95) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/685.js#L17)

```diff
-   68197: (bb, Lb, Qb) => {
+   58226: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "clipPlaneFragmentDeclaration",
+       sP = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     const SP = {
+       name: fP,
+       shader: sP
+     }
+   },
+   58274: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => SP
+ ... (63 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L19` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/685.js#L97) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/685.js#L19)

```diff
-       rgbdEncodePixelShader: () => fb
+       skyPixelShader: () => xP
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L21-L27` → after: `L99-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L99-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/685.js#L99-L118) · [Before (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/685.js#L21-L27)

```diff
-     var Yb = Qb(44028),
-       Vb = Qb(57519);
-     const Hb = "rgbdEncodePixelShader",
-       Sb = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=toRGBD(texture2D(textureSampler,vUV).rgb);}";
-     Yb.e.ShadersStore[Hb] || (Yb.e.ShadersStore[Hb] = Sb);
-     const rb = [Vb.d];
-     for (const mb of rb) Yb.e.IncludesShadersStore[mb.name] || (Yb.e.IncludesShadersStore[mb.name] = mb.shader);
+     var AP = RP(44399),
+       fP = RP(58226),
+       sP = RP(58038),
+       SP = RP(58231),
+       GP = RP(57957),
+       lP = RP(58235),
+       wP = RP(58268),
+       IP = RP(58274);
+     const gP = "imageProcessingCompatibility",
+       jP = "#ifdef IMAGEPROCESSINGPOSTPROCESS\ngl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(2.2));\n#endif\n";
+     AP.c.IncludesShadersStore[gP] || (AP.c.IncludesShadersStore[gP] = jP);
+     const vP = {
+         name: gP,
+         shader: jP
+       },
+       yP = "skyPixelShader",
+ ... (4 more added lines; see GitHub link above)
```
