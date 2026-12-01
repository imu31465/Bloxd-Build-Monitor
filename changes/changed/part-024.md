# Changed — Bundle Modifications Report (Part 024 / 077)

- **Updated at**: `2026-12-02T00:22 JST`
- **Part**: `24 / 77` (**299** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 023](part-023.md) · [Part 025 →](part-025.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/639.js` (u1vbvt.471173eb → pvr3rl.a3e107be · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/639.js` (54 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9)

#### 31. `bundles/preprod.bloxd.io/chunks/js/639.js` (Changed code · before: `L402` → after: `L544-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9) · [After (L544-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/639.js#L544-L601) · [Before (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/639.js#L402)

```diff
-       const lC = gC(CC),
+       let pF = jF._lightGpuState;
+       const HF = 16 + 16 * yF.c * 4;
+       if (pF && pF._byteSize === HF) return pF;
+       const oF = !pF;
+       pF?._buffer.destroy();
+       const vF = new WF.b(HF / 4);
+       return hF(vF, jF.lights), FF._applyLightFoOffset?.(vF, jF), pF = {
+         _buffer: ZF(FF, vF),
+         _scratch: vF,
+         Yk: DF(jF.lights) + (FF._lightFoVersion?.(jF) ?? 0),
+         _listVersion: jF._lightListVersion ?? 0,
+         _lightCount: jF.lights.length,
+         _byteSize: HF
+       }, jF._lightGpuState = pF, oF && jF._disposables.push((() => {
+         jF._lightGpuState?._buffer.destroy(), jF._lightGpuState = void 0
+       })), pF
+ ... (42 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/639.js` (Changed code · before: `L404` → after: `L603-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9) · [After (L603-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/639.js#L603-L609) · [Before (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/639.js#L404)

```diff
-         aC = lC - (oC >> 1) & FC;
+         KF = HF.worldMatrix;
+       OF(FF, vF, 0), OF(FF, WF, 16), jF.useFloatingOrigin ? (FF[32] = 0, FF[33] = 0, FF[34] = 0) : (FF[32] = KF[12], FF[33] = KF[13], FF[34] = KF[14]), FF[87] = jF.canvas.width;
+       const qF = pF.imageProcessing;
+       FF[76] = qF.exposure, FF[77] = qF.contrast, FF[78] = pF._envTextures?.lodGenerationScale ?? .8, FF[79] = +qF.toneMappingEnabled, FF[37] = jF.canvas.height
+     }
+ 
+     function XF(FF, jF) {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/639.js` (Changed code · before: `L406-L407` → after: `L611-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9) · [After (L611-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/639.js#L611-L616) · [Before (L406-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/639.js#L406-L407)

```diff
-         a: oC + aC - tC & FC,
-         b: aC
+         _renderables: FF,
+         _opaqueBindings: [],
+         _directBindings: [],
+         _transparentBindings: [],
+         _ob: [],
+         _lastVersion: jF
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/639.js` (Changed code · before: `L411-L451` → after: `L620-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9) · [After (L620-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/639.js#L620-L719) · [Before (L411-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/639.js#L411-L451)

```diff
-     function pC(CC, DC, lC, oC, aC, PC, AC) {
-       const KC = AC < 16384,
-         LC = lC > aC ? aC : lC;
-       let vC, bC, cC = 1;
-       for (; cC <= LC;) cC <<= 1;
-       for (cC >>= 1, vC = cC, cC >>= 1; cC >= 1;) {
-         bC = 0;
-         const AC = bC + PC * (aC - vC),
-           LC = PC * cC,
-           hC = PC * vC,
-           kC = oC * cC,
-           QC = oC * vC;
-         let rC, yC, iC, XC;
-         for (; bC <= AC; bC += hC) {
-           let aC = bC;
-           const PC = bC + oC * (lC - vC);
- ... (25 more removed lines; see GitHub link above)
+     function QF(FF, jF, pF) {
+       FF.clr ??= !0;
+       const oF = FF.rt._descriptor,
+         vF = FF.depth?._descriptor,
+         KF = {
+           _colorFormat: oF.format,
+           _depthStencilFormat: vF?.dFormat ?? oF.dFormat,
+           _depthCompare: oF.depthCompare ?? vF?.depthCompare,
+           _sampleCount: oF.samples
+         },
+         CF = {
+           loadOp: "clear",
+           storeOp: "store"
+         },
+         qF = {
+           ...XF([], -1),
+ ... (84 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/639.js` (Changed code · before: `L453-L455` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9) · [After (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/639.js#L721) · [Before (L453-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/639.js#L453-L455)

```diff
-         }
-         vC = cC, cC >>= 1
-       }
+         };
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/639.js` (Changed code · before: `L459-L460` → after: `L725-L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9) · [After (L725-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/639.js#L725-L730) · [Before (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/639.js#L459-L460)

```diff
-     function CD(CC) {
-       return new DataView(CC.array.buffer, CC.offset.value, CC.size)
+     function mF(FF, jF) {
+       return jF._sortDistance - FF._sortDistance || FF.renderable.order - jF.renderable.order
+     }
+ 
+     function IF(FF, jF) {
+       return FF.renderable.order - jF.renderable.order
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/639.js` (Changed code · before: `L464-L481` → after: `L734-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9R734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9) · [After (L734-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/639.js#L734-L821) · [Before (L464-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/639.js#L464-L481)

```diff
-       const DC = CC.viewer.buffer.slice(CC.offset.value, CC.offset.value + CC.size),
-         lC = new Uint8Array(function(CC) {
-           let DC = CC.byteLength;
-           const lC = [];
-           let oC = 0;
-           const aC = new DataView(CC);
-           for (; DC > 0;) {
-             const CC = aC.getInt8(oC++);
-             if (CC < 0) {
-               const PC = -CC;
-               DC -= PC + 1;
-               for (let CC = 0; CC < PC; CC++) lC.push(aC.getUint8(oC++))
-             } else {
-               const PC = CC;
-               DC -= 2;
-               const AC = aC.getUint8(oC++);
- ... (2 more removed lines; see GitHub link above)
+       let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF._renderables,
+         pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         oF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
+         vF = arguments.length > 4 ? arguments[4] : void 0;
+       const WF = FF._config,
+         tF = WF.rt,
+         KF = FF._batchState,
+         zF = XF(jF, FF.CZ._renderableVersion);
+       if (pF) {
+         const jF = (jF, pF) => {
+           jF && (pF || FF._ownsTargets || jF._eager) && (0, HF.c)(jF, FF.engine)
+         };
+         jF(tF), tF._descriptor.samples > 1 && jF(WF.rst), jF(WF.depth, !0)
+       }
+       const {
+         _opaqueBindings: CF,
+ ... (72 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/639.js` (Changed code · before: `L483-L486` → after: `L823-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9) · [After (L823-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/639.js#L823-L830) · [Before (L483-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/639.js#L483-L486)

```diff
-           return lC
-         }(DC)),
-         oC = new Uint8Array(lC.length);
-       return MC(lC), IC(lC, oC), new DataView(oC.buffer)
+         }, {
+           binding: 1,
+           resource: {
+             buffer: HF
+           }
+         }]
+       });
+       FF._lightsUBO = HF, FF._sceneBG = oF, pF && (FF._ob = [])
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/639.js` (Changed code · before: `L489-L493` → after: `L833-L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9R833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9) · [After (L833-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/639.js#L833-L834) · [Before (L489-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/639.js#L489-L493)

```diff
-     function lD(CC) {
-       const DC = CC.array.slice(CC.offset.value, CC.offset.value + CC.size),
-         lC = fflate.unzlibSync(DC),
-         oC = new Uint8Array(lC.length);
-       return MC(lC), IC(lC, oC), new DataView(oC.buffer)
+     function xF(FF, jF) {
+       for (const pF of FF) pF.update?.(jF)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/639.js` (Changed code · before: `L496-L501` → after: `L837-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9R837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9) · [After (L837-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/639.js#L837-L838) · [Before (L496-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/639.js#L496-L501)

```diff
-     function oD(CC) {
-       const DC = CC.array.slice(CC.offset.value, CC.offset.value + CC.size),
-         lC = fflate.unzlibSync(DC),
-         oC = CC.lines * CC.channels * CC.width,
-         aC = 1 == CC.type ? new Uint16Array(oC) : new Uint32Array(oC);
-       let PC = 0,
+     function fF(FF, jF, pF) {
+       let HF = null,
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/639.js` (Changed code · before: `L503-L521` → after: `L840-L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9R840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9) · [After (L840-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/639.js#L840-L844) · [Before (L503-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/639.js#L503-L521)

```diff
-       const KC = new Array(4);
-       for (let LC = 0; LC < CC.lines; LC++)
-         for (let DC = 0; DC < CC.channels; DC++) {
-           let DC = 0;
-           switch (CC.type) {
-             case 1:
-               KC[0] = PC, KC[1] = KC[0] + CC.width, PC = KC[1] + CC.width;
-               for (let oC = 0; oC < CC.width; ++oC) {
-                 DC += lC[KC[0]++] << 8 | lC[KC[1]++], aC[AC] = DC, AC++
-               }
-               break;
-             case 2:
-               KC[0] = PC, KC[1] = KC[0] + CC.width, KC[2] = KC[1] + CC.width, PC = KC[2] + CC.width;
-               for (let oC = 0; oC < CC.width; ++oC) {
-                 DC += lC[KC[0]++] << 24 | lC[KC[1]++] << 16 | lC[KC[2]++] << 8, aC[AC] = DC, AC++
-               }
- ... (3 more removed lines; see GitHub link above)
+       for (const vF of jF) {
+         const jF = vF.renderable.mesh;
+         jF && !1 === jF.visible || (vF.pipeline !== HF && (FF.setPipeline(vF.pipeline), HF = vF.pipeline), oF += vF.draw(FF, pF))
+       }
+       return oF
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/639.js` (Changed code · before: `L525-L562` → after: `L848-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9R848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9) · [After (L848-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/639.js#L848-L858) · [Before (L525-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/639.js#L525-L562)

```diff
-       const DC = CC.viewer,
-         lC = {
-           value: CC.offset.value
-         },
-         oC = new Uint16Array(CC.width * CC.scanlineBlockSize * (CC.channels * CC.type)),
-         aC = new Uint8Array(hC);
-       let PC = 0;
-       const AC = new Array(CC.channels);
-       for (let vC = 0; vC < CC.channels; vC++) AC[vC] = {}, AC[vC].start = PC, AC[vC].end = AC[vC].start, AC[vC].nx = CC.width, AC[vC].ny = CC.lines, AC[vC].size = CC.type, PC += AC[vC].nx * AC[vC].ny * AC[vC].size;
-       const KC = SC(DC, lC),
-         LC = SC(DC, lC);
-       if (LC >= hC) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
-       if (KC <= LC)
-         for (let vC = 0; vC < LC - KC + 1; vC++) aC[vC + KC] = jC(DC, lC);
-       const bC = new Uint16Array(cC),
-         kC = function(CC, DC) {
- ... (22 more removed lines; see GitHub link above)
+       const jF = FF._materialSwapQueue;
+       if (!jF[0] || FF._runtimeBuilds?.w) return;
+       let HF, oF, vF;
+       const WF = FF._renderables;
+       for (const pF of jF) {
+         const jF = pF.material;
+         if (!jF) continue;
+         const tF = pF._runtimeThinBuild;
+         if (tF) {
+           oF = tF(FF, pF, oF);
+           continue
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/639.js` (Changed code · before: `L564-L653` → after: `L860-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9) · [After (L860-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/639.js#L860-L864) · [Before (L564-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/639.js#L564-L653)

```diff
-       return new DataView(yC.buffer)
-     }
-     var PD, AD = lC(42651);
-     ! function(CC) {
-       CC[CC.Float = 0] = "Float", CC[CC.HalfFloat = 1] = "HalfFloat"
-     }(PD || (PD = {}));
-     class KD {}
-     async function LD(CC, DC, lC, oC) {
-       const aC = {
-         size: 0,
-         viewer: DC,
-         array: new Uint8Array(DC.buffer),
-         offset: lC,
-         width: CC.dataWindow.xMax - CC.dataWindow.xMin + 1,
-         height: CC.dataWindow.yMax - CC.dataWindow.yMin + 1,
-         channels: CC.channels.length,
- ... (74 more removed lines; see GitHub link above)
+         const KF = FF._groups.get(jF._buildGroup),
+           zF = KF?.r;
+         if (!zF) {
+           (vF ??= []).push(pF);
+           continue
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/639.js` (Changed code · before: `L655-L669` → after: `L866-L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9R866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9) · [After (L866-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/639.js#L866-L868) · [Before (L655-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/639.js#L655-L669)

```diff
-       }
-       if (1 === aC.type) switch (oC) {
-         case PD.Float:
-           aC.getter = UC, aC.inputSize = vC;
-           break;
-         case PD.HalfFloat:
-           aC.getter = SC, aC.inputSize = vC
-       } else {
-         if (2 !== aC.type) throw new Error("Unsupported pixelType " + aC.type + " for " + CC.compression);
-         switch (oC) {
-           case PD.Float:
-             aC.getter = ZC, aC.inputSize = KC;
-             break;
-           case PD.HalfFloat:
-             aC.getter = TC, aC.inputSize = KC
+         if (KF._w?.(pF)) {
+           (vF ??= []).push([pF, jF]);
+           continue
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/639.js` (Changed code · before: `L672-L687` → after: `L883-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9R883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9) · [After (L883-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/639.js#L883-L893) · [Before (L672-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/639.js#L672-L687)

```diff
-       aC.blockCount = aC.height / aC.scanlineBlockSize;
-       for (let KC = 0; KC < aC.blockCount; KC++) sC(DC, lC);
-       const LC = aC.width * aC.height * aC.outputChannels;
-       switch (oC) {
-         case PD.Float:
-           aC.byteArray = new Float32Array(LC), aC.textureType = 1, AC && aC.byteArray.fill(1, 0, LC);
-           break;
-         case PD.HalfFloat:
-           aC.byteArray = new Uint16Array(LC), aC.textureType = 2, AC && aC.byteArray.fill(15360, 0, LC);
-           break;
-         default:
-           throw new Error("Unsupported type: " + oC)
-       }
-       let bC = 0;
-       for (const KC of CC.channels) void 0 !== aC.decodeChannels[KC.name] && (aC.channelLineOffsets[KC.name] = bC * aC.width), bC += 2 * KC.pixelType;
-       return aC.bytesPerLine = aC.width * bC, aC.outLineWidth = aC.width * aC.outputChannels, "INCREASING_Y" === CC.lineOrder ? aC.scanOrder = CC => CC : aC.scanOrder = CC => aC.height - 1 - CC, 4 == aC.outputChannels ? (aC.format = 5, aC.linearSpace = !0) : (aC.format = 6, aC.li … [truncated]
+       if (HF && (WF.sort(((FF, jF) => FF.order - jF.order)), FF._renderableVersion++, FF._materialEpoch++), jF.length = 0, !vF) return oF;
+       const tF = vF;
+       return pF.e(696).then((() => pF(65836))).then((jF => {
+         let {
+           C: pF
+         } = jF;
+         return pF(FF, tF, oF)
+       }), (jF => {
+         const pF = FF._runtimeBuilds;
+         pF ? pF._x(jF) : console.error(jF)
+       }))
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/639.js` (Changed code · before: `L690-L715` → after: `L897-L948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9R897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9) · [After (L897-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/639.js#L897-L948) · [Before (L690-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/639.js#L690-L715)

```diff
-     function vD(CC, DC, lC, oC) {
-       const aC = {
-         value: 0
-       };
-       for (let PC = 0; PC < CC.height / CC.scanlineBlockSize; PC++) {
-         const AC = wC(lC, oC) - DC.dataWindow.yMin;
-         CC.size = uC(lC, oC), CC.lines = AC + CC.scanlineBlockSize > CC.height ? CC.height - AC : CC.scanlineBlockSize;
-         const KC = CC.size < CC.lines * CC.bytesPerLine && CC.uncompress ? CC.uncompress(CC) : CD(CC);
-         oC.value += CC.size;
-         for (let lC = 0; lC < CC.scanlineBlockSize; lC++) {
-           const oC = PC * CC.scanlineBlockSize,
-             AC = lC + CC.scanOrder(oC);
-           if (AC >= CC.height) continue;
-           const LC = lC * CC.bytesPerLine,
-             vC = (CC.height - 1 - AC) * CC.outLineWidth;
-           for (let lC = 0; lC < CC.channels; lC++) {
- ... (10 more removed lines; see GitHub link above)
+     function EF(FF, jF) {
+       const pF = FF.engine,
+         oF = {
+           _kind: "CZ",
+           surface: FF,
+           clearColor: {
+             r: .2,
+             g: .2,
+             b: .3,
+             a: 1
+           },
+           camera: null,
+           lights: [],
+           meshes: [],
+           animationGroups: [],
+           fog: null,
+ ... (36 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/639.js` (Changed code · before: `L717` → after: `L950-L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9R950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9) · [After (L950-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/639.js#L950-L998) · [Before (L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/639.js#L717)

```diff
-         }
+         },
+         WF = function() {
+           const FF = {
+             _tasks: [],
+             _currentProcessedTask: null,
+             build() {
+               for (let jF = 0; jF < FF._tasks.length; jF++) vF(FF, FF._tasks[jF]);
+               for (const jF of FF._tasks)
+                 for (const FF of jF._passes) FF._initialize()
+             },
+             execute() {
+               let jF = 0;
+               for (const pF of FF._tasks)
+                 if (!1 !== pF.executionEnabled)
+                   if (pF.execute) jF += pF.execute();
+                   else
+ ... (33 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/639.js` (Changed code · before: `L720-L744` → after: `L1002-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9R1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9) · [After (L1002-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/639.js#L1002-L1006) · [Before (L720-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/639.js#L720-L744)

```diff
-     KD.DefaultOutputType = PD.HalfFloat, KD.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
-     class bD {
-       constructor() {
-         this.supportCascades = !1
-       }
-       loadCubeData(CC, DC, lC, oC, aC) {
-         throw ".exr not supported in Cube."
-       }
-       loadData(CC, DC, lC) {
-         const aC = new DataView(CC.buffer),
-           PC = {
-             value: 0
-           },
-           AC = qC(aC, PC);
-         LD(AC, aC, PC, KD.DefaultOutputType).then((CC => {
-           vD(CC, AC, aC, PC);
- ... (9 more removed lines; see GitHub link above)
+     async function dF(FF) {
+       const jF = FF;
+       for (jF._built || (jF._materialSwapQueue.length = 0); jF._deferredBuilders.length;) {
+         const FF = jF._deferredBuilders.splice(0);
+         await Promise.all(FF.map((FF => FF())))
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/639.js` (Changed code · before: `L748` → after: `L1012-L1045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9R1012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9) · [After (L1012-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/639.js#L1012-L1045) · [Before (L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/639.js#L748)

```diff
-       const DC = new DataView(CC),
+       const jF = FF,
+         HF = jF.surface;
+       (0, oF.e)(HF, jF) || (await dF(FF), jF._renderables.sort(AF), await Promise.all(jF._frameGraph._tasks.map((FF => FF._preload?.()))), nF && await nF(jF), jF._frameGraph.build(), HF._renderingContexts[0] && (await pF.e(694).then((() => pF(65828)))).configureSwapchainOverlaySc … [truncated]
+     }
+     var AF = (FF, jF) => FF.order - jF.order
+   },
+   55109: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => zF,
+       g: () => CF
+     });
+     var HF = pF(55057),
+       oF = pF(55066),
+       vF = pF(55074),
+       WF = pF(55080),
+       tF = pF(55088),
+ ... (18 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/639.js` (Changed code · before: `L750` → after: `L1047-L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9R1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9) · [After (L1047-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/639.js#L1047-L1051) · [Before (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/639.js#L750)

```diff
-           value: 0
+           addressModeU: tF.addressModeU ?? "clamp-to-edge",
+           addressModeV: tF.addressModeV ?? "clamp-to-edge",
+           minFilter: tF.minFilter ?? "linear",
+           magFilter: tF.magFilter ?? "linear",
+           mipmapFilter: CF ? "linear" : "nearest"
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/639.js` (Changed code · before: `L752` → after: `L1053-L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9R1053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9) · [After (L1053-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/639.js#L1053-L1122) · [Before (L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/639.js#L752)

```diff
-         aC = qC(DC, lC);
+         sF = (0, WF.b)(FF, lF),
+         ZF = {
+           texture: iF,
+           view: iF.createView(),
+           sampler: sF,
+           width: jF,
+           height: pF
+         };
+       return (0, vF.c)(ZF), FF._dlr && FF._dlr.t(ZF, {
+         kind: "dynamic",
+         width: jF,
+         height: pF,
+         format: qF,
+         levels: gF,
+         samplerDesc: lF,
+         source: null,
+ ... (54 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/639.js` (Changed code · before: `L754-L763` → after: `L1124-L1186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9R1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9) · [After (L1124-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/639.js#L1124-L1186) · [Before (L754-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/639.js#L754-L763)

```diff
-         const CC = await LD(aC, DC, lC, PD.Float);
-         return vD(CC, aC, DC, lC), CC.byteArray ? {
-           width: aC.dataWindow.xMax - aC.dataWindow.xMin + 1,
-           height: aC.dataWindow.yMax - aC.dataWindow.yMin + 1,
-           data: new Float32Array(CC.byteArray)
-         } : (oC.c.Error("Failed to decode EXR data: No byte array available."), {
-           width: 0,
-           height: 0,
-           data: null
-         })
+         qF === zF && gF === CF || (ZF = await createImageBitmap(jF, {
+           resizeWidth: qF,
+           resizeHeight: gF,
+           resizeQuality: "high",
+           premultiplyAlpha: lF ? "premultiply" : "none",
+           colorSpaceConversion: "none"
+         }), sF = ZF);
+         const JF = FF._device,
+           RF = KF.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
+           DF = iF ? (0, tF.e)(qF, gF) : 1,
+           hF = DF > 1 ? (await Promise.resolve().then((() => pF(55088)))).generateMipmaps : null,
+           bF = {
+             addressModeU: KF.addressModeU ?? "repeat",
+             addressModeV: KF.addressModeV ?? "repeat",
+             minFilter: KF.minFilter ?? "linear",
+             magFilter: KF.magFilter ?? "linear",
+ ... (47 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/639.js` (Changed code · before: `L765` → after: `L1188-L1190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9R1188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9) · [After (L1188-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/639.js#L1188-L1190) · [Before (L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/639.js#L765)

```diff
-         oC.c.Error("Failed to load EXR data: ", PC)
+         throw yF.texture?.destroy(), JF
+       } finally {
+         ZF?.close()
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/639.js` (Changed code · before: `L767-L770` → after: `L1192-L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9R1192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9) · [After (L1192-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/639.js#L1192-L1305) · [Before (L767-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/639.js#L767-L770)

```diff
-       return {
-         width: 0,
-         height: 0,
-         data: null
+     }
+   },
+   55088: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       generateMipmaps: () => iF,
+       recordMipmaps: () => lF
+     });
+     var HF = pF(55066),
+       oF = pF(55080),
+       vF = {
+         magFilter: "linear",
+         minFilter: "linear"
+       };
+     var WF = "@group(0)@binding(0)var t:texture_2d<f32>;@group(0)@binding(1)var s:sampler;struct V{@builtin(position)p:vec4f,@location(0)u:vec2f};@vertex fn vs(@builtin(vertex_index)i:u32)->V{let p=array<vec2f,3>(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3))[i];return V(vec4f(p,0,1),p*ve … [truncated]
+       tF = null,
+       KF = null,
+ ... (98 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/640.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/640.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-80917ba3a8f7b7cf8909d37d2b9710304c0683713138b21373087e3315b59e2e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/640.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-80917ba3a8f7b7cf8909d37d2b9710304c0683713138b21373087e3315b59e2eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-80917ba3a8f7b7cf8909d37d2b9710304c0683713138b21373087e3315b59e2e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/640.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/640.js#L4)

```diff
-   54872: (CC, DC, lC) => {
+   55172: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/640.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-80917ba3a8f7b7cf8909d37d2b9710304c0683713138b21373087e3315b59e2eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-80917ba3a8f7b7cf8909d37d2b9710304c0683713138b21373087e3315b59e2e) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/640.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/640.js#L6)

```diff
-       d: () => AC
+       c: () => zF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/640.js` (Changed code · before: `L8-L14` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-80917ba3a8f7b7cf8909d37d2b9710304c0683713138b21373087e3315b59e2eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-80917ba3a8f7b7cf8909d37d2b9710304c0683713138b21373087e3315b59e2e) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/640.js#L8-L16) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/640.js#L8-L14)

```diff
-     var oC = lC(42376);
-     const aC = "bumpVertex",
-       PC = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
+     var HF = pF(39410),
+       oF = pF(39433),
+       vF = pF(42805),
+       WF = pF(39416),
+       tF = pF(39509);
+     class KF {
+       constructor(FF, jF, pF, HF) {
+         this.name = FF, this.worldAxisForNormal = jF, this.worldAxisForFileX = pF, this.worldAxisForFileY = HF
+       }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/640.js` (Changed code · before: `L17` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-80917ba3a8f7b7cf8909d37d2b9710304c0683713138b21373087e3315b59e2eR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-80917ba3a8f7b7cf8909d37d2b9710304c0683713138b21373087e3315b59e2e) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/640.js#L147) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/640.js#L17)

```diff
-   54798: (CC, DC, lC) => {
+   55166: (FF, jF, pF) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/640.js` (Changed code · before: `L19` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-80917ba3a8f7b7cf8909d37d2b9710304c0683713138b21373087e3315b59e2eR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-80917ba3a8f7b7cf8909d37d2b9710304c0683713138b21373087e3315b59e2e) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/640.js#L149) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/640.js#L19)

```diff
-       d: () => AC
+       DDSTools: () => lF
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/640.js` (Changed code · before: `L21-L27` → after: `L151-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-80917ba3a8f7b7cf8909d37d2b9710304c0683713138b21373087e3315b59e2eR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-80917ba3a8f7b7cf8909d37d2b9710304c0683713138b21373087e3315b59e2e) · [After (L151-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/640.js#L151-L159) · [Before (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/640.js#L21-L27)

```diff
-     var oC = lC(42376);
-     const aC = "bumpVertexDeclaration",
-       PC = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#endif\n";
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
+     var HF = pF(39433),
+       oF = pF(41093),
+       vF = pF(55172),
+       WF = pF(42882);
+     const tF = 131072,
+       KF = 131072;
+ 
+     function zF(FF) {
+       return FF.charCodeAt(0) + (FF.charCodeAt(1) << 8) + (FF.charCodeAt(2) << 16) + (FF.charCodeAt(3) << 24)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/640.js` (Changed code · before: `L29-L41` → after: `L161-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-80917ba3a8f7b7cf8909d37d2b9710304c0683713138b21373087e3315b59e2eR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-80917ba3a8f7b7cf8909d37d2b9710304c0683713138b21373087e3315b59e2e) · [After (L161-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/640.js#L161-L427) · [Before (L29-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/640.js#L29-L41)

```diff
-   },
-   54757: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => AC
-     });
-     var oC = lC(42376);
-     lC(54750), lC(54753);
-     const aC = "defaultUboDeclaration",
-       PC = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
+     const CF = zF("DXT1"),
+       qF = zF("DXT3"),
+       gF = zF("DXT5"),
+       iF = zF("DX10");
+     class lF {
+       static GetDDSInfo(FF) {
+         const jF = new Int32Array(FF.buffer, FF.byteOffset, 31),
+           pF = new Int32Array(FF.buffer, FF.byteOffset, 35);
+         let HF = 1;
+         jF[2] & tF && (HF = Math.max(1, jF[7]));
+         const oF = jF[21],
+           vF = oF === iF ? pF[32] : 0;
+         let WF = 0;
+         switch (oF) {
+           case 113:
+             WF = 2;
+ ... (251 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/640.js` (Changed code · before: `L43-L105` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-80917ba3a8f7b7cf8909d37d2b9710304c0683713138b21373087e3315b59e2eR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-80917ba3a8f7b7cf8909d37d2b9710304c0683713138b21373087e3315b59e2e) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/640.js#L429) · [Before (L43-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/640.js#L43-L105)

```diff
-   },
-   54744: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       defaultVertexShader: () => gC
-     });
-     var oC = lC(42376),
-       aC = lC(54748);
-     const PC = "defaultVertexDeclaration",
-       AC = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nuniform mat4 view;\n#ifdef DIFFUSE\nuniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform mat4 ambientMatrix;uniform vec2 vAmbientInfos;\n#endif\n#ifdef O … [truncated]
-     oC.d.IncludesShadersStore[PC] || (oC.d.IncludesShadersStore[PC] = AC);
-     const KC = {
-       name: PC,
-       shader: AC
-     };
-     var LC = lC(54750),
-       vC = lC(54753),
- ... (47 more removed lines; see GitHub link above)
+     lF.StoreLODInAlphaChannel = !1
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/641.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/641.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce)

#### 1. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/641.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/641.js#L2)

```diff
- export const ids = [641];
+ export const ids = [640, 641];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L4-L45` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/641.js#L4-L6) · [Before (L4-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/641.js#L4-L45)

```diff
-   54857: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "bakedVertexAnimation",
-       PC = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
-   },
-   54778: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => AC
- ... (26 more removed lines; see GitHub link above)
+   55189: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       _DDSTextureLoader: () => vF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L47-L53` → after: `L8-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L8-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/641.js#L8-L40) · [Before (L47-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/641.js#L47-L53)

```diff
-     var oC = lC(42376);
-     const aC = "bonesVertex",
-       PC = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
+     var HF = pF(42805),
+       oF = pF(55166);
+     class vF {
+       constructor() {
+         this.supportCascades = !0
+       }
+       loadCubeData(FF, jF, pF, vF) {
+         const WF = jF.Gl();
+         let tF, KF = !1,
+           zF = 1e3;
+         if (Array.isArray(FF))
+           for (let HF = 0; HF < FF.length; HF++) {
+             const pF = FF[HF];
+             tF = oF.DDSTools.GetDDSInfo(pF), jF.width = tF.width, jF.height = tF.height, KF = (tF.isRGB || tF.isLuminance || tF.mipmapCount > 1) && jF.generateMipMaps, WF._unpackFlipY(tF.isCompressed), oF.DDSTools.UploadDDSLevels(WF, jF, pF, tF, KF, 6, -1, HF), tF.isFourCC || 1 ! … [truncated]
+           } else {
+             const vF = FF;
+ ... (17 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L56` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/641.js#L43) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/641.js#L56)

```diff
-   54879: (CC, DC, lC) => {
+   55172: (FF, jF, pF) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L60-L66` → after: `L47-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L47-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/641.js#L47-L55) · [Before (L60-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/641.js#L60-L66)

```diff
-     var oC = lC(42376);
-     const aC = "clipPlaneVertex",
-       PC = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
+     var HF = pF(39410),
+       oF = pF(39433),
+       vF = pF(42805),
+       WF = pF(39416),
+       tF = pF(39509);
+     class KF {
+       constructor(FF, jF, pF, HF) {
+         this.name = FF, this.worldAxisForNormal = jF, this.worldAxisForFileX = pF, this.worldAxisForFileY = HF
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L68-L118` → after: `L57-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L57-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/641.js#L57-L182) · [Before (L68-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/641.js#L68-L118)

```diff
-   },
-   54801: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "clipPlaneVertexDeclaration",
-       PC = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
-   },
-   54748: (CC, DC, lC) => {
-     lC.d(DC, {
- ... (35 more removed lines; see GitHub link above)
+     class zF {
+       static _NearestPow2Floor(FF) {
+         return FF <= 1 ? 1 : 1 << Math.floor(Math.log2(FF))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(FF) {
+         if (!FF.isCube) return null;
+         FF.TE()?.Gl().flushFramebuffer();
+         const jF = FF.getSize().width,
+           pF = FF._sphericalPolynomialTargetSize,
+           HF = pF > 0 ? this._NearestPow2Floor(pF) : 0,
+           oF = !FF.noMipmap && !0 === FF._texture?.generateMipMaps,
+           vF = HF > 0 && HF < jF && oF,
+           WF = vF ? Math.max(0, Math.round(Math.log2(jF / HF))) : 0,
+           tF = vF ? Math.max(1, Math.floor(jF / Math.pow(2, WF))) : jF,
+           KF = FF.readPixels(0, WF, void 0, !1),
+           zF = FF.readPixels(1, WF, void 0, !1);
+ ... (110 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L121` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/641.js#L186) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/641.js#L121)

```diff
-   54769: (CC, DC, lC) => {
+   55166: (FF, jF, pF) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L123` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/641.js#L188) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/641.js#L123)

```diff
-       e: () => AC
+       DDSTools: () => lF
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L125-L131` → after: `L190-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L190-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/641.js#L190-L198) · [Before (L125-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/641.js#L125-L131)

```diff
-     var oC = lC(42376);
-     const aC = "helperFunctions",
-       PC = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
+     var HF = pF(39433),
+       oF = pF(41093),
+       vF = pF(55172),
+       WF = pF(42882);
+     const tF = 131072,
+       KF = 131072;
+ 
+     function zF(FF) {
+       return FF.charCodeAt(0) + (FF.charCodeAt(1) << 8) + (FF.charCodeAt(2) << 16) + (FF.charCodeAt(3) << 24)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/641.js` (Changed code · before: `L133-L404` → after: `L200-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ceR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0e8903f802926a9728bbf789a2704242eb40b7db57af98ff09cc1d5afc2316ce) · [After (L200-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/641.js#L200-L466) · [Before (L133-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/641.js#L133-L404)

```diff
-   },
-   54781: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "instancesDeclaration",
-       PC = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
-   },
-   54841: (CC, DC, lC) => {
-     lC.d(DC, {
- ... (256 more removed lines; see GitHub link above)
+     const CF = zF("DXT1"),
+       qF = zF("DXT3"),
+       gF = zF("DXT5"),
+       iF = zF("DX10");
+     class lF {
+       static GetDDSInfo(FF) {
+         const jF = new Int32Array(FF.buffer, FF.byteOffset, 31),
+           pF = new Int32Array(FF.buffer, FF.byteOffset, 35);
+         let HF = 1;
+         jF[2] & tF && (HF = Math.max(1, jF[7]));
+         const oF = jF[21],
+           vF = oF === iF ? pF[32] : 0;
+         let WF = 0;
+         switch (oF) {
+           case 113:
+             WF = 2;
+ ... (251 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/642.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/642.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/642.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604d) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/642.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/642.js#L4-L6)

```diff
-   54910: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => AC
+   55200: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       _ENVTextureLoader: () => XF
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/642.js` (Changed code · before: `L8-L14` → after: `L8-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604d) · [After (L8-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/642.js#L8-L28) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/642.js#L8-L14)

```diff
-     var oC = lC(42376);
-     const aC = "decalFragmentDeclaration",
-       PC = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
+     var HF = pF(42745),
+       oF = pF(39410),
+       vF = pF(39433),
+       WF = pF(42805),
+       tF = pF(42641),
+       KF = pF(42807),
+       zF = (pF(42907), pF(55202)),
+       CF = pF(41093),
+       qF = (pF(55212), pF(55228), pF(42878));
+     const gF = "image/png",
+       iF = [134, 22, 135, 150, 246, 214, 150, 54];
+ 
+     function lF(FF) {
+       const jF = new DataView(FF.buffer, FF.byteOffset, FF.byteLength);
+       let pF = 0;
+       for (let WF = 0; WF < iF.length; WF++)
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/642.js` (Changed code · before: `L16-L27` → after: `L30-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604dR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604d) · [After (L30-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/642.js#L30-L37) · [Before (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/642.js#L16-L27)

```diff
-   },
-   55024: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "depthPrePass",
-       PC = "#ifdef DEPTHPREPASS\ngl_FragColor=vec4(0.,0.,0.,1.0);return;\n#endif\n";
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
+ 
+     function sF(FF) {
+       if (FF.version > 2) throw new Error(`Unsupported babylon environment map version "${FF.version}". Latest supported version is "2".`);
+       return 2 === FF.version ? FF : FF = {
+         ...FF,
+         version: 2,
+         imageType: gF
+       }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/642.js` (Changed code · before: `L29-L40` → after: `L39-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604dR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604d) · [After (L39-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/642.js#L39-L52) · [Before (L29-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/642.js#L29-L40)

```diff
-   },
-   54938: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "lightFragmentDeclaration",
-       PC = "#ifdef LIGHT{X}\nuniform vec4 vLightData{X};uniform vec4 vLightDiffuse{X};\n#ifdef SPECULARTERM\nuniform vec4 vLightSpecular{X};\n#else\nvec4 vLightSpecular{X}=vec4(0.);\n#endif\n#ifdef SHADOW{X}\n#ifdef SHADOWCSM{X}\nuniform mat4 lightMatrix{X}[SHADOWCSMNUM_CASCADES{ … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
+ 
+     function ZF(FF, jF) {
+       const pF = (jF = sF(jF)).specular;
+       let HF = Math.log2(jF.width);
+       if (HF = Math.round(HF) + 1, pF.mipmaps.length !== 6 * HF) throw new Error(`Unsupported specular mipmaps number "${pF.mipmaps.length}"`);
+       const oF = new Array(HF);
+       for (let vF = 0; vF < HF; vF++) {
+         oF[vF] = new Array(6);
+         for (let HF = 0; HF < 6; HF++) {
+           const WF = pF.mipmaps[6 * vF + HF];
+           oF[vF][HF] = new Uint8Array(FF.buffer, FF.byteOffset + jF.binaryDataPosition + WF.position, WF.length)
+         }
+       }
+       return oF
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/642.js` (Changed code · before: `L42-L53` → after: `L54-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604dR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604d) · [After (L54-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/642.js#L54-L66) · [Before (L42-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/642.js#L42-L53)

```diff
-   },
-   54945: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "lightUboDeclaration",
-       PC = "#ifdef LIGHT{X}\nuniform Light{X}\n{vec4 vLightData;vec4 vLightDiffuse;vec4 vLightSpecular;\n#ifdef SPOTLIGHT{X}\nvec4 vLightDirection;vec4 vLightFalloff;\n#elif defined(POINTLIGHT{X})\nvec4 vLightFalloff;\n#elif defined(HEMILIGHT{X})\nvec3 vLightGround;\n#elif define … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
+ 
+     function yF(FF, jF) {
+       jF = sF(jF);
+       const pF = new Array(6),
+         HF = jF.irradiance?.irradianceTexture;
+       if (HF) {
+         if (6 !== HF.faces.length) throw new Error(`Incorrect irradiance texture faces number "${HF.faces.length}"`);
+         for (let oF = 0; oF < 6; oF++) {
+           const vF = HF.faces[oF];
+           pF[oF] = new Uint8Array(FF.buffer, FF.byteOffset + jF.binaryDataPosition + vF.position, vF.length)
+         }
+       }
+       return pF
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/642.js` (Changed code · before: `L55-L66` → after: `L68-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604dR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604d) · [After (L68-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/642.js#L68-L82) · [Before (L55-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/642.js#L55-L66)

```diff
-   },
-   54952: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "ltcHelperFunctions",
-       PC = "vec2 LTCUv( const in vec3 N,const in vec3 V,const in float roughness ) {const float LUTSIZE=64.0;const float LUTSCALE=( LUTSIZE-1.0 )/LUTSIZE;const float LUTBIAS=0.5/LUTSIZE;float dotNV=saturate( dot( N,V ) );vec2 uv=vec2( roughness,sqrt( 1.0-dotNV ) );uv=uv*LUTSCALE+ … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
+ 
+     function JF(FF, jF, pF) {
+       const HF = (pF = sF(pF)).specular;
+       if (!HF) return Promise.resolve([]);
+       FF._lodGenerationScale = HF.lodGenerationScale;
+       const vF = [],
+         WF = ZF(jF, pF);
+       vF.push(DF(FF, WF, pF.imageType));
+       const tF = pF.irradiance?.irradianceTexture;
+       if (tF) {
+         const HF = yF(jF, pF);
+         let WF = null;
+         pF.irradiance?.irradianceTexture?.dominantDirection && (WF = oF.q.FromArray(pF.irradiance.irradianceTexture.dominantDirection)), vF.push(hF(FF, HF, tF.size, pF.imageType, WF))
+       }
+       return Promise.all(vF)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/642.js` (Changed code · before: `L68-L79` → after: `L84-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604dR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604d) · [After (L84-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/642.js#L84-L104) · [Before (L68-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/642.js#L68-L79)

```diff
-   },
-   54792: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "mainUVVaryingDeclaration",
-       PC = "#ifdef MAINUV{X}\nvarying vec2 vMainUV{X};\n#endif\n";
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
+     async function RF(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF, CF) {
+       return await new Promise(((qF, gF) => {
+         if (pF) {
+           const pF = jF.createTexture(null, !0, !0, null, 1, null, (FF => {
+             gF(FF)
+           }), FF);
+           HF?.onEffectCreatedObservable.addOnce((tF => {
+             tF.executeWhenCompiled((() => {
+               HF.externalTextureSamplerBinding = !0, HF.onApply = HF => {
+                 HF._bindTexture("textureSampler", pF), HF.setFloat2("scale", 1, jF._features.needsInvertingBitmap && FF instanceof ImageBitmap ? -1 : 1)
+               }, jF.scenes.length && (jF.scenes[0].postProcessManager.directRender([HF], zF, !0, vF, WF), jF.restoreDefaultFramebuffer(), pF.dispose(), URL.revokeObjectURL(oF), qF())
+             }))
+           }))
+         } else {
+           if (jF._uploadImageToTexture(CF, FF, vF, WF), tF) {
+             const pF = KF[WF];
+ ... (5 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/642.js` (Changed code · before: `L81-L92` → after: `L106-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604dR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604d) · [After (L106-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/642.js#L106-L109) · [Before (L81-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/642.js#L81-L92)

```diff
-   },
-   54753: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "meshUboDeclaration",
-       PC = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
+     async function DF(FF, jF) {
+       let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : gF;
+       const HF = FF.Gl();
+       FF.format = 5, FF.type = 0, FF.generateMipMaps = !0, FF._cachedAnisotropicFilteringLevel = null, HF.updateTextureSamplingMode(3, FF), await bF(FF, jF, !0, pF), FF.isReady = !0
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/642.js` (Changed code · before: `L94-L105` → after: `L111-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604dR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604d) · [After (L111-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/642.js#L111-L117) · [Before (L94-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/642.js#L94-L105)

```diff
-   },
-   54932: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "oitDeclaration",
-       PC = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\n#extension GL_EXT_draw_buffers : require\nlayout(location=0) out vec2 depth; \nlayout(location=1) out vec4 frontColor;layout(location=2) out vec4 backColor;\n#define MAX_DEPTH 99999.0\nhighp vec4 gl_FragColor;uniform sampler2D oi … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
+     async function hF(FF, jF, pF) {
+       let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : gF,
+         oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+       const vF = FF.Gl(),
+         WF = new tF.d(vF, 5),
+         zF = new KF.b(vF, WF);
+       FF._irradianceTexture = zF, zF._dominantDirection = oF, WF.isCube = !0, WF.format = 5, WF.type = 0, WF.generateMipMaps = !0, WF._cachedAnisotropicFilteringLevel = null, WF.generateMipMaps = !0, WF.width = pF, WF.height = pF, vF.updateTextureSamplingMode(3, WF), await bF(WF, … [truncated]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/642.js` (Changed code · before: `L107-L118` → after: `L119-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604dR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604d) · [After (L119-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/642.js#L119-L213) · [Before (L107-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/642.js#L107-L118)

```diff
-   },
-   55038: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "oitFragment",
-       PC = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\nfloat fragDepth=gl_FragCoord.z; \n#ifdef ORDER_INDEPENDENT_TRANSPARENCY_16BITS\nuint halfFloat=packHalf2x16(vec2(fragDepth));vec2 full=unpackHalf2x16(halfFloat);fragDepth=full.x;\n#endif\nivec2 fragCoord=ivec2(gl_FragCoord.xy);ve … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
+     async function bF(FF, jF, oF) {
+       let WF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : gF;
+       if (!(0, HF.h)(FF.width)) throw new Error("Texture size must be a power of two");
+       const CF = (0, vF.ILog2)(FF.width) + 1,
+         iF = FF.Gl();
+       let lF = !1,
+         sF = !1,
+         ZF = null,
+         yF = null,
+         JF = null;
+       const DF = iF.getCaps();
+       DF.textureLOD ? iF._features.supportRenderAndCopyToLodForFloatTextures ? DF.textureHalfFloatRender && DF.textureHalfFloatLinearFiltering ? (lF = !0, FF.type = 2) : DF.textureFloatRender && DF.textureFloatLinearFiltering && (lF = !0, FF.type = 1) : lF = !1 : (lF = !1, sF = o … [truncated]
+       let hF = 0;
+       if (lF) iF.isWebGPU ? (hF = 1, await pF.e(676).then((() => pF(65847)))) : await pF.e(658).then((() => pF(65850))), ZF = new zF.c("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, iF, !1, void 0, FF.type, void 0, null, !1, void 0, hF), FF._isRGBD = !1, FF.invertY = !1, yF  … [truncated]
+         generateDepthBuffer: !1,
+         generateMipMaps: !0,
+ ... (79 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/642.js` (Changed code · before: `L120-L131` → after: `L215-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604dR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604d) · [After (L215-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/642.js#L215-L220) · [Before (L120-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/642.js#L120-L131)

```diff
-   },
-   54972: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "reflectionFunction",
-       PC = "vec3 computeFixedEquirectangularCoords(vec4 worldPos,vec3 worldNormal,vec3 direction)\n{float lon=atan(direction.z,direction.x);float lat=acos(direction.y);vec2 sphereCoords=vec2(lon,lat)*RECIPROCAL_PI2*2.0;float s=sphereCoords.x*0.5+0.5;float t=sphereCoords.y;return  … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
+ 
+     function OF(FF, jF) {
+       const pF = (jF = sF(jF)).irradiance;
+       if (!pF) return;
+       const HF = new WF.f;
+       oF.q.FromArrayToRef(pF.x, 0, HF.x), oF.q.FromArrayToRef(pF.y, 0, HF.y), oF.q.FromArrayToRef(pF.z, 0, HF.z), oF.q.FromArrayToRef(pF.xx, 0, HF.xx), oF.q.FromArrayToRef(pF.yy, 0, HF.yy), oF.q.FromArrayToRef(pF.zz, 0, HF.zz), oF.q.FromArrayToRef(pF.yz, 0, HF.yz), oF.q.FromArray … [truncated]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/642.js` (Changed code · before: `L133-L144` → after: `L222-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604dR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604d) · [After (L222-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/642.js#L222-L245) · [Before (L133-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/642.js#L133-L144)

```diff
-   },
-   54969: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "samplerFragmentDeclaration",
-       PC = "#ifdef _DEFINENAME_\n#if _DEFINENAME_DIRECTUV==1\n#define v_VARYINGNAME_UV vMainUV1\n#elif _DEFINENAME_DIRECTUV==2\n#define v_VARYINGNAME_UV vMainUV2\n#elif _DEFINENAME_DIRECTUV==3\n#define v_VARYINGNAME_UV vMainUV3\n#elif _DEFINENAME_DIRECTUV==4\n#define v_VARYINGNAM … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
+     var YF = pF(55234);
+     class XF {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData(FF, jF, pF, HF, oF) {
+         if (Array.isArray(FF)) return;
+         const vF = lF(FF);
+         if (vF) {
+           jF.width = vF.width, jF.height = vF.width;
+           try {
+             (0, YF.b)(), OF(jF, vF), JF(jF, FF, vF).then((() => {
+               jF.isReady = !0, jF.onLoadedObservable.notifyObservers(jF), jF.onLoadedObservable.clear(), HF && HF()
+             }), (FF => {
+               oF?.("Can not upload environment levels", FF)
+             }))
+ ... (8 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/642.js` (Changed code · before: `L147` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604dR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604d) · [After (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/642.js#L248) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/642.js#L147)

```diff
-   54750: (CC, DC, lC) => {
+   55234: (FF, jF, pF) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/642.js` (Changed code · before: `L149` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604dR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604d) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/642.js#L250) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/642.js#L149)

```diff
-       d: () => AC
+       b: () => WF
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/642.js` (Changed code · before: `L151-L157` → after: `L252-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604dR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604d) · [After (L252-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/642.js#L252-L274) · [Before (L151-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/642.js#L151-L157)

```diff
-     var oC = lC(42376);
-     const aC = "sceneUboDeclaration",
-       PC = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
+     var HF = pF(55172),
+       oF = pF(42807);
+     let vF = !1;
+ 
+     function WF() {
+       vF || (vF = !0, oF.b.prototype._sphericalPolynomialTargetSize = 0, oF.b.prototype.forceSphericalPolynomialsRecompute = function() {
+         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
+       }, Object.defineProperty(oF.b.prototype, "sphericalPolynomial", {
+         get: function() {
+           if (this._texture) {
+             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
+             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = HF.c.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
+               this._texture._sphericalPolynomial = FF, this._texture._sphericalPolynomialComputed = !0
+             }))), null
+           }
+           return null
+ ... (7 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/642.js` (Changed code · before: `L160` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604dR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604d) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/642.js#L277) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/642.js#L160)

```diff
-   54966: (CC, DC, lC) => {
+   55172: (FF, jF, pF) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/642.js` (Changed code · before: `L164-L170` → after: `L281-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604dR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604d) · [After (L281-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/642.js#L281-L289) · [Before (L164-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/642.js#L164-L170)

```diff
-     var oC = lC(42376);
-     const aC = "shadowsFragmentFunctions",
-       PC = "#ifdef SHADOWS\n#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#define TEXTUREFUNC(s,c,l) texture2DLodEXT(s,c,l)\n#else\n#define TEXTUREFUNC(s,c,b) texture2D(s,c,b)\n#endif\n#ifndef SHADOWFLOAT\nfloat unpack(vec4 color)\n{const vec4 bit_shift=vec4(1.0/(255 … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
+     var HF = pF(39410),
+       oF = pF(39433),
+       vF = pF(42805),
+       WF = pF(39416),
+       tF = pF(39509);
+     class KF {
+       constructor(FF, jF, pF, HF) {
+         this.name = FF, this.worldAxisForNormal = jF, this.worldAxisForFileX = pF, this.worldAxisForFileY = HF
+       }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/642.js` (Changed code · before: `L173` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604dR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604d) · [After (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/642.js#L420) · [Before (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/642.js#L173)

```diff
-   54985: (CC, DC, lC) => {
+   55212: (FF, jF, pF) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/642.js` (Changed code · before: `L175` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604dR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604d) · [After (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/642.js#L422) · [Before (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/642.js#L175)

```diff
-       e: () => AC
+       c: () => vF
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/642.js` (Changed code · before: `L177-L183` → after: `L424-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604dR424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b8d517a9cca2bd0c50cd6b6cf50c94cb5d431a65571aba6a34cc8f90d109604d) · [After (L424-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/642.js#L424-L462) · [Before (L177-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/642.js#L177-L183)

```diff
-     var oC = lC(42376);
-     const aC = "textureRepetitionFunctions",
-       PC = "#if TEXTURE_REPETITION_MODE>0\nvec4 _texRepHash4(vec2 p) {return fract(sin(vec4(\n1.0+dot(p,vec2(37.0,17.0)),\n2.0+dot(p,vec2(11.0,47.0)),\n3.0+dot(p,vec2(41.0,29.0)),\n4.0+dot(p,vec2(23.0,31.0))\n))*103.0);}\n#endif\n#if TEXTURE_REPETITION_MODE==1\nvec4 _texRepSample … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
+     var HF = pF(55202),
+       oF = pF(55217);
+     class vF {
+       static ExpandRGBDTexture(FF) {
+         const jF = FF._texture;
+         if (!jF || !FF.isRGBD) return;
+         const oF = jF.Gl(),
+           vF = oF.getCaps(),
+           WF = jF.isReady;
+         let tF = !1;
+         vF.textureHalfFloatRender && vF.textureHalfFloatLinearFiltering ? (tF = !0, jF.type = 2) : vF.textureFloatRender && vF.textureFloatLinearFiltering && (tF = !0, jF.type = 1), tF && (jF.isReady = !1, jF._isRGBD = !1, jF.invertY = !1);
+         const KF = async () => {
+           const vF = oF.isWebGPU,
+             WF = vF ? 1 : 0;
+           jF.isReady = !1, vF ? await pF.e(676).then((() => pF(65847))) : await pF.e(658).then((() => pF(65850)));
+           const tF = new HF.c("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, oF, !1, void 0, jF.type, void 0, null, !1, void 0, WF);
+ ... (23 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/643.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/643.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/643.js` (Changed code · before: `L4-L252` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/643.js#L4) · [Before (L4-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/643.js#L4-L252)

```diff
-   55012: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "bumpFragment",
-       PC = "vec2 uvOffset=vec2(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nfloat normalScale=1.0;\n#elif defined(BUMP)\nfloat normalScale=vBumpInfos.y;\n#else\nfloat normalScale=1.0;\n#endif\n#if defined(TANGENT) && defined(NORMAL)\ … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
-   },
-   54997: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => AC
- ... (233 more removed lines; see GitHub link above)
+   55180: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/643.js` (Changed code · before: `L254-L290` → after: `L6-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2) · [After (L6-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/643.js#L6-L100) · [Before (L254-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/643.js#L254-L290)

```diff
-       geometryPixelShader: () => ZC
-     });
-     var oC = lC(42376),
-       aC = lC(54917),
-       PC = lC(55e3);
-     const AC = "mrtFragmentDeclaration",
-       KC = "#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#ifdef MESH_BLEND_TAG\n#if {X}>0\n#if MESH_BLEND_TAG_INDEX==0\nlayout(location=0) out highp uvec4 meshBlendTagOutput;\n#else\nlayout(location=0) out highp vec4 glFragData0;\n#endif\n#endif\n#if {X}>1\n#if MESH … [truncated]
-     oC.d.IncludesShadersStore[AC] || (oC.d.IncludesShadersStore[AC] = KC);
-     const LC = {
-       name: AC,
-       shader: KC
-     };
-     var vC = lC(54991),
-       bC = lC(54969),
-       cC = lC(54997),
-       hC = lC(54769),
- ... (21 more removed lines; see GitHub link above)
+       _IESTextureLoader: () => tF
+     });
+     var HF = pF(39433);
+ 
+     function oF(FF) {
+       return FF.split(" ").filter((FF => "" !== FF)).map((FF => parseFloat(FF)))
+     }
+ 
+     function vF(FF, jF, pF) {
+       for (; pF.length !== jF;) {
+         const jF = oF(FF.lines[FF.index++]);
+         pF.push(...jF)
+       }
+     }
+ 
+     function WF(FF, jF, pF) {
+ ... (79 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/644.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/644.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69)

#### 1. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/644.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/644.js#L4-L6)

```diff
-   54857: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => AC
+   55195: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       _BasisTextureLoader: () => JF
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L8-L11` → after: `L8-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L8-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/644.js#L8-L135) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/644.js#L8-L11)

```diff
-     var oC = lC(42376);
-     const aC = "bakedVertexAnimation",
-       PC = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
+     var HF, oF = pF(42910),
+       vF = pF(41093),
+       WF = pF(43248),
+       tF = pF(42641);
+ 
+     function KF() {
+       const FF = 0,
+         jF = 1,
+         pF = 2,
+         HF = 3,
+         oF = 6,
+         vF = 8,
+         WF = 9,
+         tF = 10,
+         KF = 14;
+       let zF = null;
+ ... (112 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L13-L214` → after: `L137-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/644.js#L137-L138) · [Before (L13-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/644.js#L13-L214)

```diff
-       name: aC,
-       shader: PC
-     }
-   },
-   54778: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "bakedVertexAnimationDeclaration",
-       PC = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
- ... (186 more removed lines; see GitHub link above)
+       JSModuleURL: `${oF.l._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
+       WasmModuleURL: `${oF.l._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L216-L222` → after: `L140-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L140-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/644.js#L140-L237) · [Before (L216-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/644.js#L216-L222)

```diff
-     var hC = lC(54750);
-     const kC = "geometryUboDeclaration",
-       QC = "#include<sceneUboDeclaration>\n";
-     oC.d.IncludesShadersStore[kC] || (oC.d.IncludesShadersStore[kC] = QC);
-     const rC = {
-       name: kC,
-       shader: QC
+     let CF = null,
+       qF = null,
+       gF = 0;
+     const iF = async () => (CF || (CF = new Promise(((FF, jF) => {
+       qF ? FF(qF) : oF.l.LoadFileAsync(oF.l.GetBabylonScriptURL(zF.WasmModuleURL)).then((pF => {
+         if ("function" !== typeof URL) return jF("Basis transcoder requires an environment with a URL constructor");
+         const HF = URL.createObjectURL(new Blob([`(${KF})()`], {
+           type: "application/javascript"
+         }));
+         qF = new Worker(HF), async function(FF, jF, pF) {
+           return await new Promise(((HF, vF) => {
+             const WF = jF => {
+               "init" === jF.data.action ? (FF.removeEventListener("message", WF), HF(FF)) : "error" === jF.data.action && vF(jF.data.error || "error initializing worker")
+             };
+             FF.addEventListener("message", WF), FF.postMessage({
+               action: "init",
+ ... (82 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L224-L240` → after: `L239-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L239-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/644.js#L239-L284) · [Before (L224-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/644.js#L224-L240)

```diff
-     var yC = lC(54801),
-       iC = lC(65315),
-       XC = lC(54836),
-       RC = lC(54838),
-       EC = lC(54841),
-       xC = lC(54850),
-       nC = lC(54857),
-       wC = lC(54879),
-       uC = lC(54872);
-     const jC = "geometryVertexShader",
-       SC = "precision highp float;\n#include<bonesDeclaration>\n#include<bakedVertexAnimationDeclaration>\n#include<morphTargetsVertexGlobalDeclaration>\n#include<morphTargetsVertexDeclaration>[0..maxSimultaneousMorphTargets]\n#include<instancesDeclaration>\n#include<__decl__geom … [truncated]
-     oC.d.ShadersStore[jC] || (oC.d.ShadersStore[jC] = SC);
-     const BC = [aC.d, PC.b, AC.c, KC.b, LC.b, cC, hC.d, rC, yC.d, iC.e, XC.c, RC.e, EC.b, xC.c, nC.c, wC.c, uC.d];
-     for (const ZC of BC) oC.d.IncludesShadersStore[ZC.name] || (oC.d.IncludesShadersStore[ZC.name] = ZC.shader);
-     const sC = {
-       name: jC,
- ... (1 more removed lines; see GitHub link above)
+     class JF {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData(FF, jF, pF, HF, vF) {
+         if (Array.isArray(FF)) return;
+         const WF = jF.Gl().getCaps(),
+           tF = {
+             supportedCompressionFormats: {
+               etc1: !!WF.etc1,
+               s3tc: !!WF.s3tc,
+               pvrtc: !!WF.pvrtc,
+               etc2: !!WF.etc2,
+               astc: !!WF.astc,
+               bc7: !!WF.bptc
+             }
+ ... (30 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/645.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/645.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85)

#### 1. `bundles/preprod.bloxd.io/chunks/js/645.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/645.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/645.js#L4)

```diff
-   54757: (CC, DC, lC) => {
+   55221: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/645.js` (Changed code · before: `L8-L15` → after: `L8-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85) · [After (L8-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/645.js#L8-L742) · [Before (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/645.js#L8-L15)

```diff
-     var oC = lC(42376);
-     lC(54750), lC(54753);
-     const aC = "defaultUboDeclaration",
-       PC = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
+     var HF = pF(39429),
+       oF = pF(39410),
+       vF = pF(43248),
+       WF = pF(42950),
+       tF = pF(42745),
+       KF = pF(41093),
+       zF = pF(42934),
+       CF = pF(42961),
+       qF = pF(39420),
+       gF = pF(42701),
+       iF = pF(42920),
+       lF = pF(42995);
+     class sF {
+       get renderList() {
+         return this._renderList
+       }
+ ... (719 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/645.js` (Changed code · before: `L18-L20` → after: `L747-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85) · [After (L747-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/645.js#L747-L750) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/645.js#L18-L20)

```diff
-   54902: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       defaultPixelShader: () => pC
+   55210: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => zF,
+       c: () => CF
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/645.js` (Changed code · before: `L22-L26` → after: `L752-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85) · [After (L752-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/645.js#L752-L756) · [Before (L22-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/645.js#L22-L26)

```diff
-     var oC = lC(42376),
-       aC = lC(54910);
-     const PC = "defaultFragmentDeclaration",
-       AC = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
-     oC.d.IncludesShadersStore[PC] || (oC.d.IncludesShadersStore[PC] = AC);
+     var HF = pF(42944),
+       oF = pF(40411),
+       vF = pF(39429),
+       WF = pF(42661),
+       tF = pF(43106);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/645.js` (Changed code · before: `L28-L29` → after: `L758-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85) · [After (L758-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/645.js#L758-L759) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/645.js#L28-L29)

```diff
-       name: PC,
-       shader: AC
+       positions: [1, 1, -1, 1, -1, -1, 1, -1],
+       indices: [0, 1, 2, 0, 2, 3]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/645.js` (Changed code · before: `L31-L73` → after: `L761-L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85) · [After (L761-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/645.js#L761-L1070) · [Before (L31-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/645.js#L31-L73)

```diff
-     var LC = lC(54750),
-       vC = lC(54753),
-       bC = lC(54757),
-       cC = lC(54917),
-       hC = lC(54925),
-       kC = lC(54932),
-       QC = lC(54792),
-       rC = lC(54769),
-       yC = lC(54938),
-       iC = lC(54945),
-       XC = lC(54952),
-       RC = lC(54957);
-     const EC = "lightsFragmentFunctions",
-       xC = "struct lightingInfo\n{vec3 diffuse;\n#ifdef SPECULARTERM\nvec3 specular;\n#endif\n#ifdef NDOTL\nfloat ndl;\n#endif\n};lightingInfo computeLighting(vec3 viewDirectionW,vec3 vNormal,vec4 lightData,vec3 diffuseColor,vec3 specularColor,float range,float glossiness) {light … [truncated]
-     oC.d.IncludesShadersStore[EC] || (oC.d.IncludesShadersStore[EC] = xC);
-     const nC = {
- ... (27 more removed lines; see GitHub link above)
+     class zF {
+       constructor(FF) {
+         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KF;
+         this._fullscreenViewport = new oF.b(0, 0, 1, 1);
+         const pF = jF.positions ?? KF.positions,
+           vF = jF.indices ?? KF.indices;
+         this.engine = FF, this._vertexBuffers = {
+           [HF.j.PositionKind]: new HF.j(FF, pF, HF.j.PositionKind, !1, !1, 2)
+         }, this._indexBuffer = FF.createIndexBuffer(vF), this._indexBufferLength = vF.length, this._onContextRestoredObserver = FF.el.add((() => {
+           this._indexBuffer = FF.createIndexBuffer(vF);
+           for (const FF in this._vertexBuffers) {
+             this._vertexBuffers[FF]._rebuild()
+           }
+         }))
+       }
+       setViewport() {
+ ... (294 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/645.js` (Changed code · before: `L75-L76` → after: `L1072-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85R1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85) · [After (L1072-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/645.js#L1072-L1075) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/645.js#L75-L76)

```diff
-       name: OC,
-       shader: VC
+       DumpData: yF,
+       DumpDataAsync: ZF,
+       DumpFramebuffer: sF,
+       Dispose: JF
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/645.js` (Changed code · before: `L78-L87` → after: `L1077-L1367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85R1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85) · [After (L1077-L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/645.js#L1077-L1367) · [Before (L78-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/645.js#L78-L87)

```diff
-     var WC = lC(55024),
-       mC = lC(55027),
-       fC = lC(55033),
-       GC = lC(55036),
-       gC = lC(55038);
-     const zC = "defaultPixelShader",
-       YC = "#define CUSTOM_FRAGMENT_EXTENSION\n#include<__decl__defaultFragment>\n#if defined(BUMP) || !defined(NORMAL)\n#extension GL_OES_standard_derivatives : enable\n#endif\n#include<prePassDeclaration>[SCENE_MRT_COUNT]\n#include<oitDeclaration>\n#define CUSTOM_FRAGMENT_BEGIN … [truncated]
-     oC.d.ShadersStore[zC] || (oC.d.ShadersStore[zC] = YC);
-     const NC = [aC.c, KC, LC.d, vC.d, bC.d, cC.d, hC.d, kC.b, QC.d, rC.e, yC.d, iC.d, XC.b, RC.d, nC, wC.c, uC.c, BC, sC.e, ZC.d, UC.c, TC.e, dC.c, MC.e, IC.e, eC.d, qC.d, tC.e, FC.b, JC.e, HC, WC.e, mC.d, fC.c, GC.b, gC.b];
-     for (const CD of NC) oC.d.IncludesShadersStore[CD.name] || (oC.d.IncludesShadersStore[CD.name] = CD.shader);
+     let DF = !1;
+ 
+     function hF() {
+       if (DF) return;
+       DF = !0;
+       vF.l.DumpData = yF, vF.l.DumpDataAsync = ZF, vF.l.DumpFramebuffer = sF
+     }
+   },
+   55217: (FF, jF, pF) => {
+     pF.d(jF, {
+       d: () => iF,
+       e: () => lF,
+       h: () => sF
+     });
+     var HF = pF(43248),
+       oF = pF(55221),
+ ... (275 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/645.js` (Changed code · before: `L89-L90` → after: `L1369-L2018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85R1369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85) · [After (L1369-L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/645.js#L1369-L2018) · [Before (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/645.js#L89-L90)

```diff
-       name: zC,
-       shader: YC
+       CreateResizedCopy: function(FF, jF, pF) {
+         let vF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         const WF = FF.TE(),
+           tF = WF.Gl(),
+           KF = new oF.d("resized" + FF.name, {
+             width: jF,
+             height: pF
+           }, WF, !FF.noMipmap, !0, FF._texture.type, !1, FF.samplingMode, !1);
+         KF.wrapU = FF.wrapU, KF.wrapV = FF.wrapV, KF.uOffset = FF.uOffset, KF.vOffset = FF.vOffset, KF.uScale = FF.uScale, KF.vScale = FF.vScale, KF.uAng = FF.uAng, KF.vAng = FF.vAng, KF.wAng = FF.wAng, KF.coordinatesIndex = FF.coordinatesIndex, KF.level = FF.level, KF.anisotropi … [truncated]
+         const zF = new CF("pass", 1, null, vF ? HF.g.BILINEAR_SAMPLINGMODE : HF.g.NEAREST_SAMPLINGMODE, tF, !1, 0);
+         return zF.externalTextureSamplerBinding = !0, zF.onEffectCreatedObservable.addOnce((jF => {
+           jF.executeWhenCompiled((() => {
+             zF.onApply = function(jF) {
+               jF.setTexture("textureSampler", FF)
+             };
+             const jF = KF.renderTarget;
+ ... (634 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/646.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/646.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6829bc66aabab5d6fcf84477a29a36a789bd10a1109f3111542472f1897148cb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/646.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6829bc66aabab5d6fcf84477a29a36a789bd10a1109f3111542472f1897148cbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6829bc66aabab5d6fcf84477a29a36a789bd10a1109f3111542472f1897148cb) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/646.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/646.js#L4-L6)

```diff
-   55004: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => AC
+   55237: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       _HDRTextureLoader: () => CF
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/646.js` (Changed code · before: `L8-L14` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6829bc66aabab5d6fcf84477a29a36a789bd10a1109f3111542472f1897148cbR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6829bc66aabab5d6fcf84477a29a36a789bd10a1109f3111542472f1897148cb) · [After (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/646.js#L8-L74) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/646.js#L8-L14)

```diff
-     var oC = lC(42376);
-     const aC = "clipPlaneFragment",
-       PC = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
+     var HF = pF(39410);
+     class oF {
+       static ConvertPanoramaToCubemap(FF, jF, pF, HF) {
+         let oF, vF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           WF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+         if (!FF) throw "ConvertPanoramaToCubemap: input cannot be null";
+         if (FF.length != jF * pF * 3) {
+           if (FF.length != jF * pF * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
+           oF = 4
+         } else oF = 3;
+         return {
+           front: this.CreateCubemapTexture(HF, this.FACE_FRONT, FF, jF, pF, vF, WF, oF),
+           back: this.CreateCubemapTexture(HF, this.FACE_BACK, FF, jF, pF, vF, WF, oF),
+           left: this.CreateCubemapTexture(HF, this.FACE_LEFT, FF, jF, pF, vF, WF, oF),
+           right: this.CreateCubemapTexture(HF, this.FACE_RIGHT, FF, jF, pF, vF, WF, oF),
+           up: this.CreateCubemapTexture(HF, this.FACE_UP, FF, jF, pF, vF, WF, oF),
+ ... (51 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/646.js` (Changed code · before: `L16-L27` → after: `L76-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6829bc66aabab5d6fcf84477a29a36a789bd10a1109f3111542472f1897148cbR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6829bc66aabab5d6fcf84477a29a36a789bd10a1109f3111542472f1897148cb) · [After (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/646.js#L76-L80) · [Before (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/646.js#L16-L27)

```diff
-   },
-   55e3: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "clipPlaneFragmentDeclaration",
-       PC = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
+ 
+     function vF(FF, jF, pF, HF, oF, vF) {
+       oF > 0 ? (oF = function(FF, jF) {
+         return jF > 1023 ? FF * Math.pow(2, 1023) * Math.pow(2, jF - 1023) : jF < -1074 ? FF * Math.pow(2, -1074) * Math.pow(2, jF + 1074) : FF * Math.pow(2, jF)
+       }(1, oF - 136), FF[vF + 0] = jF * oF, FF[vF + 1] = pF * oF, FF[vF + 2] = HF * oF) : (FF[vF + 0] = 0, FF[vF + 1] = 0, FF[vF + 2] = 0)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/646.js` (Changed code · before: `L29-L40` → after: `L82-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6829bc66aabab5d6fcf84477a29a36a789bd10a1109f3111542472f1897148cbR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6829bc66aabab5d6fcf84477a29a36a789bd10a1109f3111542472f1897148cb) · [After (L82-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/646.js#L82-L86) · [Before (L29-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/646.js#L29-L40)

```diff
-   },
-   55036: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "fogFragment",
-       PC = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
+ 
+     function WF(FF, jF) {
+       let pF, HF = "";
+       for (let oF = jF; oF < FF.length - jF && (pF = String.fromCharCode(FF[oF]), "\n" != pF); oF++) HF += pF;
+       return HF
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/646.js` (Changed code · before: `L42-L53` → after: `L88-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6829bc66aabab5d6fcf84477a29a36a789bd10a1109f3111542472f1897148cbR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6829bc66aabab5d6fcf84477a29a36a789bd10a1109f3111542472f1897148cb) · [After (L88-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/646.js#L88-L109) · [Before (L42-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/646.js#L42-L53)

```diff
-   },
-   55002: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "fogFragmentDeclaration",
-       PC = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
+ 
+     function tF(FF) {
+       let jF = WF(FF, 0);
+       if ("#" != jF[0] || "?" != jF[1]) throw "Bad HDR Format.";
+       let pF = !1,
+         HF = !1,
+         oF = 0;
+       do {
+         oF += jF.length + 1, jF = WF(FF, oF), "FORMAT=32-bit_rle_rgbe" == jF ? HF = !0 : 0 == jF.length && (pF = !0)
+       } while (!pF);
+       if (!HF) throw "HDR Bad header format, unsupported FORMAT";
+       oF += jF.length + 1, jF = WF(FF, oF);
+       const vF = /^-Y (.*) \+X (.*)$/g.exec(jF);
+       if (!vF || vF.length < 3) throw "HDR Bad header format, no size";
+       const tF = parseInt(vF[2]),
+         KF = parseInt(vF[1]);
+ ... (6 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/646.js` (Changed code · before: `L55-L66` → after: `L111-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6829bc66aabab5d6fcf84477a29a36a789bd10a1109f3111542472f1897148cbR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6829bc66aabab5d6fcf84477a29a36a789bd10a1109f3111542472f1897148cb) · [After (L111-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/646.js#L111-L137) · [Before (L55-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/646.js#L55-L66)

```diff
-   },
-   54769: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "helperFunctions",
-       PC = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
+ 
+     function KF(FF, jF) {
+       return function(FF, jF) {
+         let pF = jF.height;
+         const HF = jF.width;
+         let oF, WF, tF, KF, CF, qF, gF, iF, lF = jF.dataPosition;
+         const sF = new ArrayBuffer(4 * HF),
+           ZF = new Uint8Array(sF),
+           yF = new ArrayBuffer(jF.width * jF.height * 4 * 3),
+           JF = new Float32Array(yF);
+         for (; pF > 0;) {
+           if (oF = FF[lF++], WF = FF[lF++], tF = FF[lF++], KF = FF[lF++], 2 != oF || 2 != WF || 128 & tF || jF.width < 8 || jF.width > 32767) return zF(FF, jF);
+           if ((tF << 8 | KF) != HF) throw "HDR Bad header format, wrong scan line width";
+           for (qF = 0, iF = 0; iF < 4; iF++)
+             for (gF = (iF + 1) * HF; qF < gF;)
+               if (oF = FF[lF++], WF = FF[lF++], oF > 128) {
+ ... (11 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/646.js` (Changed code · before: `L68-L79` → after: `L139-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6829bc66aabab5d6fcf84477a29a36a789bd10a1109f3111542472f1897148cbR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6829bc66aabab5d6fcf84477a29a36a789bd10a1109f3111542472f1897148cb) · [After (L139-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/646.js#L139-L150) · [Before (L68-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/646.js#L68-L79)

```diff
-   },
-   54976: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "imageProcessingDeclaration",
-       PC = "#ifdef EXPOSURE\nuniform float exposureLinear;\n#endif\n#ifdef CONTRAST\nuniform float contrast;\n#endif\n#ifdef WHITEBALANCE\nuniform mat3 whiteBalanceMatrix;\n#endif\n#if defined(VIGNETTE) || defined(DITHER)\nuniform vec2 vInverseScreenSize;\n#endif\n#ifdef VIGNETTE … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
+ 
+     function zF(FF, jF) {
+       let pF = jF.height;
+       const HF = jF.width;
+       let oF, WF, tF, KF, zF, CF = jF.dataPosition;
+       const qF = new ArrayBuffer(jF.width * jF.height * 4 * 3),
+         gF = new Float32Array(qF);
+       for (; pF > 0;) {
+         for (zF = 0; zF < jF.width; zF++) oF = FF[CF++], WF = FF[CF++], tF = FF[CF++], KF = FF[CF++], vF(gF, oF, WF, tF, KF, (jF.height - pF) * HF * 3 + 3 * zF);
+         pF--
+       }
+       return gF
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/646.js` (Changed code · before: `L81-L145` → after: `L152-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6829bc66aabab5d6fcf84477a29a36a789bd10a1109f3111542472f1897148cbR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6829bc66aabab5d6fcf84477a29a36a789bd10a1109f3111542472f1897148cb) · [After (L152-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/646.js#L152-L171) · [Before (L81-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/646.js#L81-L145)

```diff
-   },
-   54980: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "imageProcessingFunctions",
-       PC = "#if defined(COLORGRADING) && !defined(COLORGRADING3D)\n/** \n* Polyfill for SAMPLE_TEXTURE_3D,which is unsupported in WebGL.\n* sampler3dSetting.x=textureOffset (0.5/textureSize).\n* sampler3dSetting.y=textureSize.\n*/\n#define inline\nvec3 sampleTexture3D(sampler2D c … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
-   },
-   54832: (CC, DC, lC) => {
-     lC.d(DC, {
- ... (49 more removed lines; see GitHub link above)
+     oF.FACE_LEFT = [new HF.q(-1, -1, -1), new HF.q(1, -1, -1), new HF.q(-1, 1, -1), new HF.q(1, 1, -1)], oF.FACE_RIGHT = [new HF.q(1, -1, 1), new HF.q(-1, -1, 1), new HF.q(1, 1, 1), new HF.q(-1, 1, 1)], oF.FACE_FRONT = [new HF.q(1, -1, -1), new HF.q(1, -1, 1), new HF.q(1, 1, -1), … [truncated]
+     class CF {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData() {
+         throw ".hdr not supported in Cube."
+       }
+       loadData(FF, jF, pF) {
+         const HF = new Uint8Array(FF.buffer, FF.byteOffset, FF.byteLength),
+           oF = tF(HF),
+           vF = KF(HF, oF),
+           WF = oF.width * oF.height,
+           zF = new Float32Array(4 * WF);
+         for (let tF = 0; tF < WF; tF += 1) zF[4 * tF] = vF[3 * tF], zF[4 * tF + 1] = vF[3 * tF + 1], zF[4 * tF + 2] = vF[3 * tF + 2], zF[4 * tF + 3] = 1;
+         pF(oF.width, oF.height, jF.generateMipMaps, !1, (() => {
+ ... (4 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/647.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/647.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608)

#### 1. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L4` → after: `L4-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L4-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/647.js#L4-L394) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/647.js#L4)

```diff
-   55004: (CC, DC, lC) => {
+   55240: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       _KTXTextureLoader: () => lF
+     });
+     var HF = pF(41093);
+     class oF {
+       constructor(FF, jF) {
+         if (this.data = FF, this.isInvalid = !1, !oF.IsValid(FF)) return this.isInvalid = !0, void HF.e.Error("texture missing KTX identifier");
+         const pF = Uint32Array.BYTES_PER_ELEMENT,
+           vF = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * pF),
+           WF = 67305985 === vF.getUint32(0, !0);
+         return this.glType = vF.getUint32(1 * pF, WF), this.glTypeSize = vF.getUint32(2 * pF, WF), this.glFormat = vF.getUint32(3 * pF, WF), this.glInternalFormat = vF.getUint32(4 * pF, WF), this.glBaseInternalFormat = vF.getUint32(5 * pF, WF), this.pixelWidth = vF.getUint32(6 *  … [truncated]
+       }
+       uploadLevels(FF, jF) {
+         switch (this.loadType) {
+           case oF.COMPRESSED_2D:
+ ... (375 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L8-L121` → after: `L398-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L398-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/647.js#L398-L457) · [Before (L8-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/647.js#L8-L121)

```diff
-     var oC = lC(42376);
-     const aC = "clipPlaneFragment",
-       PC = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
-   },
-   55e3: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "clipPlaneFragmentDeclaration",
-       PC = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
- ... (98 more removed lines; see GitHub link above)
+     class HF {
+       constructor(FF) {
+         this._pendingActions = new Array, this._workerInfos = FF.map((FF => ({
+           workerPromise: Promise.resolve(FF),
+           idle: !0
+         })))
+       }
+       dispose() {
+         for (const FF of this._workerInfos) FF.workerPromise.then((FF => {
+           FF.terminate()
+         }));
+         this._workerInfos.length = 0, this._pendingActions.length = 0
+       }
+       push(FF) {
+         this._executeOnIdleWorker(FF) || this._pendingActions.push(FF)
+       }
+ ... (44 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/648.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/648.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873)

#### 1. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/648.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/648.js#L4-L6)

```diff
-   54769: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => AC
+   55250: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       _TGATextureLoader: () => tF
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L8-L11` → after: `L8-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L8-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/648.js#L8-L86) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/648.js#L8-L11)

```diff
-     var oC = lC(42376);
-     const aC = "helperFunctions",
-       PC = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
+     var HF = pF(41093);
+ 
+     function oF(FF) {
+       let jF = 0;
+       return {
+         id_length: FF[jF++],
+         colormap_type: FF[jF++],
+         image_type: FF[jF++],
+         colormap_index: FF[jF++] | FF[jF++] << 8,
+         colormap_length: FF[jF++] | FF[jF++] << 8,
+         colormap_size: FF[jF++],
+         origin: [FF[jF++] | FF[jF++] << 8, FF[jF++] | FF[jF++] << 8],
+         width: FF[jF++] | FF[jF++] << 8,
+         height: FF[jF++] | FF[jF++] << 8,
+         pixel_size: FF[jF++],
+         flags: FF[17]
+ ... (63 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L13-L30` → after: `L88-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L88-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/648.js#L88-L171) · [Before (L13-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/648.js#L13-L30)

```diff
-       name: aC,
-       shader: PC
-     }
-   },
-   65195: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       rgbdDecodePixelShader: () => LC
-     });
-     var oC = lC(42376),
-       aC = lC(54769);
-     const PC = "rgbdDecodePixelShader",
-       AC = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}";
-     oC.d.ShadersStore[PC] || (oC.d.ShadersStore[PC] = AC);
-     const KC = [aC.e];
-     for (const vC of KC) oC.d.IncludesShadersStore[vC.name] || (oC.d.IncludesShadersStore[vC.name] = vC.shader);
-     const LC = {
- ... (2 more removed lines; see GitHub link above)
+       GetTGAHeader: oF,
+       UploadContent: vF,
+       _getImageData8bits: function(FF, jF, pF, HF, oF, vF, WF, tF, KF) {
+         const zF = pF,
+           CF = jF,
+           qF = FF.width,
+           gF = FF.height;
+         let iF, lF, sF, ZF = 0;
+         const yF = new Uint8Array(qF * gF * 4);
+         for (sF = HF; sF !== vF; sF += oF)
+           for (lF = WF; lF !== KF; lF += tF, ZF++) iF = zF[ZF], yF[4 * (lF + qF * sF) + 3] = 255, yF[4 * (lF + qF * sF) + 2] = CF[3 * iF + 0], yF[4 * (lF + qF * sF) + 1] = CF[3 * iF + 1], yF[4 * (lF + qF * sF) + 0] = CF[3 * iF + 2];
+         return yF
+       },
+       _getImageData16bits: function(FF, jF, pF, HF, oF, vF, WF, tF, KF) {
+         const zF = pF,
+           CF = FF.width,
+ ... (68 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/649.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/649.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/649.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/649.js#L4-L6)

```diff
-   54769: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => AC
+   55252: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       ReadExrDataAsync: () => qj,
+       _ExrTextureLoader: () => Cj
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L8-L30` → after: `L9-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L9-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/649.js#L9-L771) · [Before (L8-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/649.js#L8-L30)

```diff
-     var oC = lC(42376);
-     const aC = "helperFunctions",
-       PC = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
-   },
-   65207: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       rgbdEncodePixelShader: () => LC
-     });
-     var oC = lC(42376),
-       aC = lC(54769);
-     const PC = "rgbdEncodePixelShader",
- ... (7 more removed lines; see GitHub link above)
+     var HF = pF(41093),
+       oF = pF(39433),
+       vF = pF(42882);
+     const WF = 4,
+       tF = 4,
+       KF = 1,
+       zF = 2,
+       CF = 8,
+       qF = 65536,
+       gF = qF >> 3,
+       iF = 14,
+       lF = 65537,
+       sF = 1 << iF,
+       ZF = sF - 1,
+       yF = 59,
+       JF = 63,
+ ... (747 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/650.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/650.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/650.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/650.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/650.js#L4)

```diff
-   54857: (CC, DC, lC) => {
+   55428: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/650.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/650.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/650.js#L6)

```diff
-       c: () => AC
+       e: () => WF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/650.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/650.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/650.js#L8-L11)

```diff
-     var oC = lC(42376);
-     const aC = "bakedVertexAnimation",
-       PC = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
+     var HF = pF(42669);
+     const oF = "bumpVertex",
+       vF = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/650.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/650.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/650.js#L17)

```diff
-   54778: (CC, DC, lC) => {
+   55329: (FF, jF, pF) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/650.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/650.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/650.js#L19)

```diff
-       b: () => AC
+       c: () => WF
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/650.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/650.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/650.js#L21-L24)

```diff
-     var oC = lC(42376);
-     const aC = "bakedVertexAnimationDeclaration",
-       PC = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
+     var HF = pF(42669);
+     const oF = "bumpVertexDeclaration",
+       vF = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#endif\n";
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/650.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/650.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/650.js#L30)

```diff
-   54772: (CC, DC, lC) => {
+   55283: (FF, jF, pF) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/650.js` (Changed code · before: `L34-L37` → after: `L34-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9) · [After (L34-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/650.js#L34-L38) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/650.js#L34-L37)

```diff
-     var oC = lC(42376);
-     const aC = "bonesDeclaration",
-       PC = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
+     var HF = pF(42669);
+     pF(55276), pF(55279);
+     const oF = "defaultUboDeclaration",
+       vF = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/650.js` (Changed code · before: `L43-L45` → after: `L44-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9) · [After (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/650.js#L44-L46) · [Before (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/650.js#L43-L45)

```diff
-   54850: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => AC
+   55260: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       defaultVertexShader: () => uF
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/650.js` (Changed code · before: `L47-L50` → after: `L48-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9) · [After (L48-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/650.js#L48-L52) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/650.js#L47-L50)

```diff
-     var oC = lC(42376);
-     const aC = "bonesVertex",
-       PC = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
+     var HF = pF(42669),
+       oF = pF(55267);
+     const vF = "defaultVertexDeclaration",
+       WF = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nuniform mat4 view;\n#ifdef DIFFUSE\nuniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform mat4 ambientMatrix;uniform vec2 vAmbientInfos;\n#endif\n#ifdef O … [truncated]
+     HF.c.IncludesShadersStore[vF] || (HF.c.IncludesShadersStore[vF] = WF);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/650.js` (Changed code · before: `L54-L63` → after: `L56-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9) · [After (L56-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/650.js#L56-L91) · [Before (L54-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/650.js#L54-L63)

```diff
-     }
-   },
-   54879: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "clipPlaneVertex",
-       PC = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
+     };
+     var KF = pF(55276),
+       zF = pF(55279),
+       CF = pF(55283),
+       qF = pF(55287),
+       gF = pF(55293),
+       iF = pF(55301),
+       lF = pF(55309),
+       sF = pF(55312),
+       ZF = pF(55318),
+       yF = pF(55323),
+       JF = pF(55325),
+       RF = pF(55329),
+       DF = pF(55337),
+       hF = pF(55340),
+       bF = pF(55349),
+ ... (20 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/650.js` (Changed code · before: `L67-L167` → after: `L95-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9) · [After (L95-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/650.js#L95-L101) · [Before (L67-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/650.js#L67-L167)

```diff
-     }
-   },
-   54801: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "clipPlaneVertexDeclaration",
-       PC = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
-   },
-   54884: (CC, DC, lC) => {
- ... (85 more removed lines; see GitHub link above)
+     };
+     var GF = pF(55457);
+     const SF = "defaultVertexShader",
+       wF = "#define CUSTOM_VERTEX_EXTENSION\n#include<__decl__defaultVertex>\n#define CUSTOM_VERTEX_BEGIN\nattribute vec3 position;\n#ifdef NORMAL\nattribute vec3 normal;\n#endif\n#ifdef TANGENT\nattribute vec4 tangent;\n#endif\n#ifdef UV1\nattribute vec2 uv;\n#endif\n#include<uv … [truncated]
+     HF.c.ShadersStore[SF] || (HF.c.ShadersStore[SF] = wF);
+     const cF = [oF.c, tF, KF.b, zF.e, CF.d, qF.b, gF.b, iF.b, lF.e, sF.e, ZF.b, yF.e, JF.b, RF.c, DF.d, hF.c, bF.d, OF.b, YF.d, XF.b, QF.c, mF.c, IF.c, MF.d, TF.e, LF.e, xF.c, fF.b, aF.b, VF.e, EF.c, dF.d, nF.d, BF.b, eF, GF.e];
+     for (const rF of cF) HF.c.IncludesShadersStore[rF.name] || (HF.c.IncludesShadersStore[rF.name] = rF.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/651.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/651.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/651.js` (Changed code · before: `L4-L8` → after: `L4-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a) · [After (L4-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/651.js#L4-L138) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/651.js#L4-L8)

```diff
-   54781: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => AC
-     });
-     var oC = lC(42376);
+   55405: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "bakedVertexAnimation",
+       vF = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   55309: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => WF
+ ... (119 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/651.js` (Changed code · before: `L11-L21` → after: `L141-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7aR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a) · [After (L141-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/651.js#L141-L151) · [Before (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/651.js#L11-L21)

```diff
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
-   },
-   54841: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => AC
-     });
-     var oC = lC(42376);
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   55389: (FF, jF, pF) => {
+     pF.d(jF, {
+       d: () => WF
+     });
+     var HF = pF(42669);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/651.js` (Changed code · before: `L24-L41` → after: `L154-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7aR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a) · [After (L154-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/651.js#L154-L401) · [Before (L24-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/651.js#L24-L41)

```diff
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
-   },
-   65660: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       greasedLineVertexShader: () => vC
-     });
-     var oC = lC(42376),
-       aC = lC(54781),
-       PC = lC(54841);
-     const AC = "greasedLineVertexShader",
-       KC = "precision highp float;\n#include<instancesDeclaration>\nattribute float grl_widths;\n#ifdef GREASED_LINE_USE_OFFSETS\nattribute vec3 grl_offsets;\n#endif\nattribute float grl_colorPointers;attribute vec3 position;uniform mat4 viewProjection;uniform mat4 projection;var … [truncated]
-     oC.d.ShadersStore[AC] || (oC.d.ShadersStore[AC] = KC);
- ... (2 more removed lines; see GitHub link above)
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   55349: (FF, jF, pF) => {
+     pF.d(jF, {
+       d: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "lightVxFragmentDeclaration",
+       vF = "#ifdef LIGHT{X}\nuniform vec4 vLightData{X};uniform vec4 vLightDiffuse{X};\n#ifdef SPECULARTERM\nuniform vec4 vLightSpecular{X};\n#else\nvec4 vLightSpecular{X}=vec4(0.);\n#endif\n#ifdef SHADOW{X}\n#ifdef SHADOWCSM{X}\nuniform mat4 lightMatrix{X}[SHADOWCSMNUM_CASCADES{ … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     const WF = {
+       name: oF,
+ ... (232 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/652.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/652.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/652.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/652.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/652.js#L4)

```diff
-   54872: (CC, DC, lC) => {
+   55465: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/652.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3b) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/652.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/652.js#L8-L11)

```diff
-     var oC = lC(42376);
-     const aC = "bumpVertex",
-       PC = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
+     var HF = pF(42669);
+     const oF = "decalFragmentDeclaration",
+       vF = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/652.js` (Changed code · before: `L17` → after: `L17-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3bR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3b) · [After (L17-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/652.js#L17-L30) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/652.js#L17)

```diff
-   54798: (CC, DC, lC) => {
+   55591: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "depthPrePass",
+       vF = "#ifdef DEPTHPREPASS\ngl_FragColor=vec4(0.,0.,0.,1.0);return;\n#endif\n";
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   55486: (FF, jF, pF) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/652.js` (Changed code · before: `L21-L24` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3bR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3b) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/652.js#L34-L37) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/652.js#L21-L24)

```diff
-     var oC = lC(42376);
-     const aC = "bumpVertexDeclaration",
-       PC = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#endif\n";
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
+     var HF = pF(42669);
+     const oF = "lightFragmentDeclaration",
+       vF = "#ifdef LIGHT{X}\nuniform vec4 vLightData{X};uniform vec4 vLightDiffuse{X};\n#ifdef SPECULARTERM\nuniform vec4 vLightSpecular{X};\n#else\nvec4 vLightSpecular{X}=vec4(0.);\n#endif\n#ifdef SHADOW{X}\n#ifdef SHADOWCSM{X}\nuniform mat4 lightMatrix{X}[SHADOWCSMNUM_CASCADES{ … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/652.js` (Changed code · before: `L30` → after: `L43-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3bR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3b) · [After (L43-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/652.js#L43-L69) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/652.js#L30)

```diff
-   65315: (CC, DC, lC) => {
+   55490: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "lightUboDeclaration",
+       vF = "#ifdef LIGHT{X}\nuniform Light{X}\n{vec4 vLightData;vec4 vLightDiffuse;vec4 vLightSpecular;\n#ifdef SPOTLIGHT{X}\nvec4 vLightDirection;vec4 vLightFalloff;\n#elif defined(POINTLIGHT{X})\nvec4 vLightFalloff;\n#elif defined(HEMILIGHT{X})\nvec3 vLightGround;\n#elif define … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   55499: (FF, jF, pF) => {
+     pF.d(jF, {
+       d: () => WF
+ ... (11 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/652.js` (Changed code · before: `L34-L37` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3bR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3b) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/652.js#L73-L76) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/652.js#L34-L37)

```diff
-     var oC = lC(42376);
-     const aC = "harmonicsFunctions",
-       PC = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
+     var HF = pF(42669);
+     const oF = "mainUVVaryingDeclaration",
+       vF = "#ifdef MAINUV{X}\nvarying vec2 vMainUV{X};\n#endif\n";
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/652.js` (Changed code · before: `L43` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3bR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3b) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/652.js#L82) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/652.js#L43)

```diff
-   65307: (CC, DC, lC) => {
+   55279: (FF, jF, pF) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/652.js` (Changed code · before: `L45` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3bR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3b) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/652.js#L84) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/652.js#L45)

```diff
-       c: () => AC
+       e: () => WF
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/652.js` (Changed code · before: `L47-L50` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3bR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3b) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/652.js#L86-L89) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/652.js#L47-L50)

```diff
-     var oC = lC(42376);
-     const aC = "pbrBRDFFunctions",
-       PC = "#define FRESNEL_MAXIMUM_ON_ROUGH 0.25\n#define BRDF_DIFFUSE_MODEL_EON 0\n#define BRDF_DIFFUSE_MODEL_BURLEY 1\n#define BRDF_DIFFUSE_MODEL_LAMBERT 2\n#define BRDF_DIFFUSE_MODEL_LEGACY 3\n#define DIELECTRIC_SPECULAR_MODEL_GLTF 0\n#define DIELECTRIC_SPECULAR_MODEL_OPENPBR … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
+     var HF = pF(42669);
+     const oF = "meshUboDeclaration",
+       vF = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/652.js` (Changed code · before: `L56` → after: `L95-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3bR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3b) · [After (L95-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/652.js#L95-L134) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/652.js#L56)

```diff
-   65301: (CC, DC, lC) => {
+   55480: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "oitDeclaration",
+       vF = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\n#extension GL_EXT_draw_buffers : require\nlayout(location=0) out vec2 depth; \nlayout(location=1) out vec4 frontColor;layout(location=2) out vec4 backColor;\n#define MAX_DEPTH 99999.0\nhighp vec4 gl_FragColor;uniform sampler2D oi … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   55612: (FF, jF, pF) => {
+     pF.d(jF, {
+       d: () => WF
+ ... (24 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/652.js` (Changed code · before: `L60-L64` → after: `L138-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3bR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3b) · [After (L138-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/652.js#L138-L154) · [Before (L60-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/652.js#L60-L64)

```diff
-     var oC = lC(42376);
-     lC(54750), lC(54753);
-     const aC = "pbrUboDeclaration",
-       PC = "layout(std140,column_major) uniform;uniform Material {vec2 vAlbedoInfos;vec2 vBaseWeightInfos;vec2 vBaseDiffuseRoughnessInfos;vec4 vAmbientInfos;vec2 vOpacityInfos;vec2 vEmissiveInfos;vec2 vLightmapInfos;vec3 vReflectivityInfos;vec2 vMicroSurfaceSamplerInfos;vec3 vBum … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
+     var HF = pF(42669);
+     const oF = "samplerFragmentDeclaration",
+       vF = "#ifdef _DEFINENAME_\n#if _DEFINENAME_DIRECTUV==1\n#define v_VARYINGNAME_UV vMainUV1\n#elif _DEFINENAME_DIRECTUV==2\n#define v_VARYINGNAME_UV vMainUV2\n#elif _DEFINENAME_DIRECTUV==3\n#define v_VARYINGNAME_UV vMainUV3\n#elif _DEFINENAME_DIRECTUV==4\n#define v_VARYINGNAM … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   55276: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "sceneUboDeclaration",
+       vF = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
+ ... (1 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/652.js` (Changed code · before: `L70-L72` → after: `L160-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3bR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3b) · [After (L160-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/652.js#L160-L162) · [Before (L70-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/652.js#L70-L72)

```diff
-   65297: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       pbrVertexShader: () => GC
+   55515: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => WF
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/652.js` (Changed code · before: `L74-L78` → after: `L164-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3bR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3b) · [After (L164-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/652.js#L164-L167) · [Before (L74-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/652.js#L74-L78)

```diff
-     var oC = lC(42376),
-       aC = lC(54748);
-     const PC = "pbrVertexDeclaration",
-       AC = "uniform mat4 view;uniform mat4 viewProjection;uniform vec4 vEyePosition;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif\n#ifdef ALBEDO\nuniform mat4 albedoMatrix;uniform vec2 vAlbedoInfos;\n#endif\n#ifdef BASE_WEIGHT\nuniform mat4 baseWeightMatrix;uniform vec2 vBase … [truncated]
-     oC.d.IncludesShadersStore[PC] || (oC.d.IncludesShadersStore[PC] = AC);
+     var HF = pF(42669);
+     const oF = "shadowsFragmentFunctions",
+       vF = "#ifdef SHADOWS\n#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#define TEXTUREFUNC(s,c,l) texture2DLodEXT(s,c,l)\n#else\n#define TEXTUREFUNC(s,c,b) texture2D(s,c,b)\n#endif\n#ifndef SHADOWFLOAT\nfloat unpack(vec4 color)\n{const vec4 bit_shift=vec4(1.0/(255 … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/652.js` (Changed code · before: `L82-L122` → after: `L171-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3bR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3b) · [After (L171-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/652.js#L171-L180) · [Before (L82-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/652.js#L82-L122)

```diff
-     };
-     var LC = lC(54750),
-       vC = lC(54753),
-       bC = lC(65301),
-       cC = lC(54760),
-       hC = lC(54792),
-       kC = lC(54769),
-       QC = lC(65307),
-       rC = lC(54772),
-       yC = lC(54778),
-       iC = lC(54781),
-       XC = lC(54787),
-       RC = lC(54796),
-       EC = lC(65315),
-       xC = lC(54798),
-       nC = lC(54801),
- ... (25 more removed lines; see GitHub link above)
+     }
+   },
+   55543: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "textureRepetitionFunctions",
+       vF = "#if TEXTURE_REPETITION_MODE>0\nvec4 _texRepHash4(vec2 p) {return fract(sin(vec4(\n1.0+dot(p,vec2(37.0,17.0)),\n2.0+dot(p,vec2(11.0,47.0)),\n3.0+dot(p,vec2(41.0,29.0)),\n4.0+dot(p,vec2(23.0,31.0))\n))*103.0);}\n#endif\n#if TEXTURE_REPETITION_MODE==1\nvec4 _texRepSample … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/653.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/653.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74)

#### 1. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L4` → after: `L4-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L4-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/653.js#L4-L57) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/653.js#L4)

```diff
-   54879: (CC, DC, lC) => {
+   55580: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "bumpFragment",
+       vF = "vec2 uvOffset=vec2(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nfloat normalScale=1.0;\n#elif defined(BUMP)\nfloat normalScale=vBumpInfos.y;\n#else\nfloat normalScale=1.0;\n#endif\n#if defined(TANGENT) && defined(NORMAL)\ … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   55551: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => WF
+ ... (38 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L8-L11` → after: `L61-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/653.js#L61-L64) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/653.js#L8-L11)

```diff
-     var oC = lC(42376);
-     const aC = "clipPlaneVertex",
-       PC = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
+     var HF = pF(42669);
+     const oF = "clipPlaneFragmentDeclaration",
+       vF = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L17` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/653.js#L70) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/653.js#L17)

```diff
-   54801: (CC, DC, lC) => {
+   55293: (FF, jF, pF) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L19` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/653.js#L72) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/653.js#L19)

```diff
-       d: () => AC
+       b: () => WF
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L21-L24` → after: `L74-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L74-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/653.js#L74-L77) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/653.js#L21-L24)

```diff
-     var oC = lC(42376);
-     const aC = "clipPlaneVertexDeclaration",
-       PC = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
+     var HF = pF(42669);
+     const oF = "helperFunctions",
+       vF = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L30` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/653.js#L83) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/653.js#L30)

```diff
-   54884: (CC, DC, lC) => {
+   55471: (FF, jF, pF) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L32` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/653.js#L85) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/653.js#L32)

```diff
-       d: () => AC
+       b: () => WF
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L34-L37` → after: `L87-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/653.js#L87-L90) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/653.js#L34-L37)

```diff
-     var oC = lC(42376);
-     const aC = "fogVertex",
-       PC = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
+     var HF = pF(42669);
+     const oF = "objectIdFunctions",
+       vF = "highp vec4 encodeObjectId(highp float objectId) {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4(objectId/255.0,0.0,0.0,1.0);\n#else\nhighp float id=floor(objectId);highp vec3 encodedId=vec3(\nfloor(mod(id,16777216.0)/65536.0),\nfloor(mod(id,65536.0)/256.0),\nmod(id,256.0) … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L43` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/653.js#L96) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/653.js#L43)

```diff
-   54805: (CC, DC, lC) => {
+   66206: (FF, jF, pF) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L47-L50` → after: `L100-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L100-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/653.js#L100-L103) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/653.js#L47-L50)

```diff
-     var oC = lC(42376);
-     const aC = "fogVertexDeclaration",
-       PC = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
+     var HF = pF(42669);
+     const oF = "openpbrDielectricReflectance",
+       vF = "struct ReflectanceParams\n{float F0;float F90;vec3 coloredF0;vec3 coloredF90;};\n#define pbr_inline\nReflectanceParams dielectricReflectance(\nin float insideIOR,in float outsideIOR,in vec3 specularColor,in float specularWeight\n)\n{ReflectanceParams outParams;float d … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L56` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/653.js#L109) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/653.js#L56)

```diff
-   54832: (CC, DC, lC) => {
+   66208: (FF, jF, pF) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L60-L63` → after: `L113-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L113-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/653.js#L113-L129) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/653.js#L60-L63)

```diff
-     var oC = lC(42376);
-     const aC = "logDepthDeclaration",
-       PC = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
+     var HF = pF(42669);
+     const oF = "openpbrGeometryInfo",
+       vF = "struct geometryInfoOutParams\n{float NdotV;float NdotVUnclamped;vec3 environmentBrdf;float horizonOcclusion;};struct geometryInfoAnisoOutParams\n{float NdotV;float NdotVUnclamped;vec3 environmentBrdf;float horizonOcclusion;float anisotropy;vec3 anisotropicTangent;vec3 … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   66212: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "openpbrIblFunctions",
+       vF = "#ifdef REFLECTION\nvec3 sampleIrradiance(\nin vec3 surfaceNormal\n#if defined(NORMAL) && defined(USESPHERICALINVERTEX)\n,in vec3 vEnvironmentIrradianceSH\n#endif\n#if (defined(USESPHERICALFROMREFLECTIONMAP) && (!defined(NORMAL) || !defined(USESPHERICALINVERTEX))) || ( … [truncated]
+ ... (1 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L69` → after: `L135-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L135-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/653.js#L135-L148) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/653.js#L69)

```diff
-   54899: (CC, DC, lC) => {
+   66229: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "openpbrSubsurfaceLayerData",
+       vF = "float subsurface_weight=vSubsurfaceWeight;vec3 subsurface_color=vSubsurfaceColor.rgb;float subsurface_radius=vSubsurfaceRadius;vec3 subsurface_radius_scale=vSubsurfaceRadiusScale;float subsurface_scatter_anisotropy=clamp(vSubsurfaceScatterAnisotropy,-0.9999,0.9999);\n … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   66221: (FF, jF, pF) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L73-L76` → after: `L152-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L152-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/653.js#L152-L168) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/653.js#L73-L76)

```diff
-     var oC = lC(42376);
-     const aC = "logDepthVertex",
-       PC = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
+     var HF = pF(42669);
+     const oF = "openpbrTransmissionLayerData",
+       vF = "float transmission_weight=vTransmissionWeight;vec3 transmission_color=vTransmissionColor.rgb;float transmission_depth=vTransmissionDepth;vec3 transmission_scatter=vTransmissionScatter.rgb;float transmission_scatter_anisotropy=clamp(vTransmissionScatterAnisotropy,-0.99 … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   65978: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "pbrBRDFFunctions",
+       vF = "#define FRESNEL_MAXIMUM_ON_ROUGH 0.25\n#define BRDF_DIFFUSE_MODEL_EON 0\n#define BRDF_DIFFUSE_MODEL_BURLEY 1\n#define BRDF_DIFFUSE_MODEL_LAMBERT 2\n#define BRDF_DIFFUSE_MODEL_LEGACY 3\n#define DIELECTRIC_SPECULAR_MODEL_GLTF 0\n#define DIELECTRIC_SPECULAR_MODEL_OPENPBR … [truncated]
+ ... (1 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L82` → after: `L174-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L174-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/653.js#L174-L252) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/653.js#L82)

```diff
-   65108: (CC, DC, lC) => {
+   65995: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "pbrFragmentReflectionDeclaration",
+       vF = "#ifdef REFLECTION\n#ifdef REFLECTIONMAP_3D\n#define sampleReflection(s,c) textureCube(s,c)\nuniform samplerCube reflectionSampler;\n#ifdef LODBASEDMICROSFURACE\n#define sampleReflectionLod(s,c,l) textureCubeLodEXT(s,c,l)\n#else\nuniform samplerCube reflectionSamplerLo … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   66045: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => WF
+ ... (63 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L84-L97` → after: `L254-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L254-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/653.js#L254-L287) · [Before (L84-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/653.js#L84-L97)

```diff
-       particlesVertexShader: () => kC
-     });
-     var oC = lC(42376),
-       aC = lC(54801),
-       PC = lC(54805),
-       AC = lC(54832),
-       KC = lC(54879),
-       LC = lC(54884),
-       vC = lC(54899);
-     const bC = "particlesVertexShader",
-       cC = "attribute vec3 position;attribute vec4 color;attribute float angle;attribute vec2 size;\n#ifdef ANIMATESHEET\nattribute float cellIndex;\n#endif\n#ifndef BILLBOARD\nattribute vec3 direction;\n#endif\n#ifdef BILLBOARDSTRETCHED\nattribute vec3 direction;\n#endif\n#ifdef … [truncated]
-     oC.d.ShadersStore[bC] || (oC.d.ShadersStore[bC] = cC);
-     const hC = [aC.d, PC.d, AC.d, KC.c, LC.d, vC.d];
-     for (const QC of hC) oC.d.IncludesShadersStore[QC.name] || (oC.d.IncludesShadersStore[QC.name] = QC.shader);
+       geometryPixelShader: () => MF
+     });
+     var HF = pF(42669),
+       oF = pF(55471),
+       vF = pF(55560);
+     const WF = "mrtFragmentDeclaration",
+       tF = "#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#ifdef MESH_BLEND_TAG\n#if {X}>0\n#if MESH_BLEND_TAG_INDEX==0\nlayout(location=0) out highp uvec4 meshBlendTagOutput;\n#else\nlayout(location=0) out highp vec4 glFragData0;\n#endif\n#endif\n#if {X}>1\n#if MESH … [truncated]
+     HF.c.IncludesShadersStore[WF] || (HF.c.IncludesShadersStore[WF] = tF);
+     const KF = {
+       name: WF,
+       shader: tF
+     };
+     var zF = pF(55546),
+       CF = pF(55518),
+       qF = pF(55551),
+       gF = pF(55293),
+ ... (18 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/654.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/654.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/654.js` (Changed code · before: `L4-L8` → after: `L4-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff) · [After (L4-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/654.js#L4-L73) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/654.js#L4-L8)

```diff
-   54879: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => AC
-     });
-     var oC = lC(42376);
+   55405: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "bakedVertexAnimation",
+       vF = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   55309: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => WF
+ ... (54 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/654.js` (Changed code · before: `L11-L17` → after: `L76-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaffR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff) · [After (L76-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/654.js#L76-L82) · [Before (L11-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/654.js#L11-L17)

```diff
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
-   },
-   54801: (CC, DC, lC) => {
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   55337: (FF, jF, pF) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/654.js` (Changed code · before: `L21` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaffR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/654.js#L86) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/654.js#L21)

```diff
-     var oC = lC(42376);
+     var HF = pF(42669);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/654.js` (Changed code · before: `L24-L30` → after: `L89-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaffR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff) · [After (L89-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/654.js#L89-L121) · [Before (L24-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/654.js#L24-L30)

```diff
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
-   },
-   54884: (CC, DC, lC) => {
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   65983: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "harmonicsFunctions",
+       vF = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     const WF = {
+       name: oF,
+ ... (17 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/654.js` (Changed code · before: `L34-L43` → after: `L125-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaffR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff) · [After (L125-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/654.js#L125-L173) · [Before (L34-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/654.js#L34-L43)

```diff
-     var oC = lC(42376);
-     const aC = "fogVertex",
-       PC = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
-   },
-   54805: (CC, DC, lC) => {
+     var HF = pF(42669);
+     const oF = "instancesVertex",
+       vF = "#ifdef INSTANCES\nmat4 finalWorld=mat4(world0,world1,world2,world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nmat4 finalPreviousWorld=mat4(previousWorld0,previousWorld1,\npreviousWorld2,previo … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   55385: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "morphTargetsVertex",
+       vF = "#ifdef MORPHTARGETS\n#ifdef MORPHTARGETS_TEXTURE\n#if {X}==0\nfor (int i=0; i<NUM_MORPH_INFLUENCERS; i++) {if (float(i)>=morphTargetCount) break;vertexID=float(gl_VertexID)*morphTargetTextureInfo.x;\n#ifdef MORPHTARGETS_POSITION\npositionUpdated+=(readVector3FromRawSa … [truncated]
+ ... (33 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/654.js` (Changed code · before: `L47-L82` → after: `L177-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaffR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff) · [After (L177-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/654.js#L177-L199) · [Before (L47-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/654.js#L47-L82)

```diff
-     var oC = lC(42376);
-     const aC = "fogVertexDeclaration",
-       PC = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
-   },
-   54832: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "logDepthDeclaration",
-       PC = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
- ... (20 more removed lines; see GitHub link above)
+     var HF = pF(42669);
+     const oF = "morphTargetsVertexGlobalDeclaration",
+       vF = "#ifdef MORPHTARGETS\nuniform float morphTargetInfluences[NUM_MORPH_INFLUENCERS];\n#ifdef MORPHTARGETS_TEXTURE \nuniform float morphTargetTextureIndices[NUM_MORPH_INFLUENCERS];uniform vec3 morphTargetTextureInfo;uniform highp sampler2DArray morphTargets;vec3 readVector … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   55276: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "sceneUboDeclaration",
+       vF = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
+ ... (7 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/654.js` (Changed code · before: `L84-L97` → after: `L201-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaffR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff) · [After (L201-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/654.js#L201-L237) · [Before (L84-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/654.js#L84-L97)

```diff
-       skyVertexShader: () => kC
-     });
-     var oC = lC(42376),
-       aC = lC(54832),
-       PC = lC(54801),
-       AC = lC(54805),
-       KC = lC(54879),
-       LC = lC(54899),
-       vC = lC(54884);
-     const bC = "skyVertexShader",
-       cC = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvary … [truncated]
-     oC.d.ShadersStore[bC] || (oC.d.ShadersStore[bC] = cC);
-     const hC = [aC.d, PC.d, AC.d, KC.c, LC.d, vC.d];
-     for (const QC of hC) oC.d.IncludesShadersStore[QC.name] || (oC.d.IncludesShadersStore[QC.name] = QC.shader);
+       geometryVertexShader: () => IF
+     });
+     var HF = pF(42669),
+       oF = pF(55301),
+       vF = pF(55309),
+       WF = pF(55363),
+       tF = pF(55365),
+       KF = pF(55312);
+     const zF = "geometryVertexDeclaration",
+       CF = "uniform mat4 viewProjection;uniform mat4 view;";
+     HF.c.IncludesShadersStore[zF] || (HF.c.IncludesShadersStore[zF] = CF);
+     const qF = {
+       name: zF,
+       shader: CF
+     };
+     var gF = pF(55276);
+ ... (21 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/655.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/655.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/655.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/655.js#L4)

```diff
-   55012: (CC, DC, lC) => {
+   55283: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/655.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/655.js#L6)

```diff
-       b: () => AC
+       d: () => WF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L8-L11` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/655.js#L8-L12) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/655.js#L8-L11)

```diff
-     var oC = lC(42376);
-     const aC = "bumpFragment",
-       PC = "vec2 uvOffset=vec2(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nfloat normalScale=1.0;\n#elif defined(BUMP)\nfloat normalScale=vBumpInfos.y;\n#else\nfloat normalScale=1.0;\n#endif\n#if defined(TANGENT) && defined(NORMAL)\ … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
+     var HF = pF(42669);
+     pF(55276), pF(55279);
+     const oF = "defaultUboDeclaration",
+       vF = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L17-L19` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/655.js#L18-L20) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/655.js#L17-L19)

```diff
-   54997: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => AC
+   55459: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       defaultPixelShader: () => NF
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L21-L25` → after: `L22-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L22-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/655.js#L22-L26) · [Before (L21-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/655.js#L21-L25)

```diff
-     var oC = lC(42376);
-     lC(54969);
-     const aC = "bumpFragmentFunctions",
-       PC = "#if defined(BUMP)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BUMP,_VARYINGNAME_,Bump,_SAMPLERNAME_,bump)\n#endif\n#if defined(DETAIL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,DETAIL,_VARYINGNAME_,Detail,_SAMPLERNAME_,detail)\n#endif\n#if defined(BUMP … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
+     var HF = pF(42669),
+       oF = pF(55465);
+     const vF = "defaultFragmentDeclaration",
+       WF = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
+     HF.c.IncludesShadersStore[vF] || (HF.c.IncludesShadersStore[vF] = WF);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L29-L38` → after: `L30-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L30-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/655.js#L30-L45) · [Before (L29-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/655.js#L29-L38)

```diff
-     }
-   },
-   54991: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "bumpFragmentMainFunctions",
-       PC = "#ifndef TEXRD_DEFINED\n#define TEXRD(s,uv) texture2D(s,uv)\n#define TEXRD_DEFINED\n#endif\n#if defined(BUMP) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC) || defined(DETAIL)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#ifdef OBJECTSPACE … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
+     };
+     var KF = pF(55276),
+       zF = pF(55279),
+       CF = pF(55283),
+       qF = pF(55471),
+       gF = pF(55473),
+       iF = pF(55480),
+       lF = pF(55323),
+       sF = pF(55293),
+       ZF = pF(55486),
+       yF = pF(55490),
+       JF = pF(55499),
+       RF = pF(55507);
+     const DF = "lightsFragmentFunctions",
+       hF = "struct lightingInfo\n{vec3 diffuse;\n#ifdef SPECULARTERM\nvec3 specular;\n#endif\n#ifdef NDOTL\nfloat ndl;\n#endif\n};lightingInfo computeLighting(vec3 viewDirectionW,vec3 vNormal,vec4 lightData,vec3 diffuseColor,vec3 specularColor,float range,float glossiness) {light … [truncated]
+     HF.c.IncludesShadersStore[DF] || (HF.c.IncludesShadersStore[DF] = hF);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L42-L51` → after: `L49-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L49-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/655.js#L49-L54) · [Before (L42-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/655.js#L42-L51)

```diff
-     }
-   },
-   54957: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "clusteredLightingFunctions",
-       PC = "struct ClusteredLight {vec4 vLightData;vec4 vLightDiffuse;vec4 vLightSpecular;vec4 vLightDirection;vec4 vLightFalloff;};\n#define inline\nClusteredLight getClusteredLight(sampler2D lightDataTexture,int index) {return ClusteredLight(\ntexelFetch(lightDataTexture,ivec2( … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
+     };
+     var OF = pF(55515),
+       YF = pF(55518);
+     const XF = "fresnelFunction",
+       QF = "#ifdef FRESNEL\nfloat computeFresnelTerm(vec3 viewDirection,vec3 worldNormal,float bias,float power)\n{float fresnelTerm=pow(bias+abs(dot(viewDirection,worldNormal)),power);return clamp(fresnelTerm,0.,1.);}\n#endif\n";
+     HF.c.IncludesShadersStore[XF] || (HF.c.IncludesShadersStore[XF] = QF);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L55-L64` → after: `L58-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L58-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/655.js#L58-L73) · [Before (L55-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/655.js#L55-L64)

```diff
-     }
-   },
-   55016: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "decalFragment",
-       PC = "#ifdef DECAL\n#ifdef GAMMADECAL\ndecalColor.rgb=toLinearSpace(decalColor.rgb);\n#endif\n#ifdef DECAL_SMOOTHALPHA\ndecalColor.a*=decalColor.a;\n#endif\nsurfaceAlbedo.rgb=mix(surfaceAlbedo.rgb,decalColor.rgb,decalColor.a);\n#endif\n";
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
+     };
+     var IF = pF(55525),
+       MF = pF(55528),
+       TF = pF(55534),
+       LF = pF(55543),
+       xF = pF(55546),
+       fF = pF(55551),
+       aF = pF(55560),
+       VF = pF(55371),
+       EF = pF(55564),
+       dF = pF(55573),
+       nF = pF(55580),
+       BF = pF(55585);
+     const AF = "defaultFragmentAlpha",
+       UF = "#ifdef OPACITY\nvec4 opacityMap=TEXRD(opacitySampler,vOpacityUV+uvOffset);\n#ifdef OPACITYRGB\nopacityMap.rgb=opacityMap.rgb*vec3(0.3,0.59,0.11);alpha*=(opacityMap.x+opacityMap.y+opacityMap.z)* vOpacityInfos.y;\n#else\nalpha*=opacityMap.a*vOpacityInfos.y;\n#endif\n#en … [truncated]
+     HF.c.IncludesShadersStore[AF] || (HF.c.IncludesShadersStore[AF] = UF);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L68-L77` → after: `L77-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L77-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/655.js#L77-L87) · [Before (L68-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/655.js#L68-L77)

```diff
-     }
-   },
-   55027: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "lightFragment",
-       PC = "#ifdef LIGHT{X}\n#if defined(SHADOWONLY) || defined(LIGHTMAP) && defined(LIGHTMAPEXCLUDED{X}) && defined(LIGHTMAPNOSPECULAR{X})\n#else\nvec4 diffuse{X}=light{X}.vLightDiffuse;\n#define CUSTOM_LIGHT{X}_COLOR \n#if defined(PBR) && defined(CLUSTLIGHT{X}) && defined(CLUST … [truncated]
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
+     };
+     var GF = pF(55591),
+       SF = pF(55600),
+       wF = pF(55603),
+       cF = pF(55606),
+       uF = pF(55612);
+     const rF = "defaultPixelShader",
+       kF = "#define CUSTOM_FRAGMENT_EXTENSION\n#include<__decl__defaultFragment>\n#if defined(BUMP) || !defined(NORMAL)\n#extension GL_OES_standard_derivatives : enable\n#endif\n#include<prePassDeclaration>[SCENE_MRT_COUNT]\n#include<oitDeclaration>\n#define CUSTOM_FRAGMENT_BEGIN … [truncated]
+     HF.c.ShadersStore[rF] || (HF.c.ShadersStore[rF] = kF);
+     const PF = [oF.d, tF, KF.b, zF.e, CF.d, qF.b, gF.c, iF.b, lF.e, sF.b, ZF.d, yF.b, JF.d, RF.e, bF, OF.b, YF.e, mF, IF.b, MF.c, TF.e, LF.b, xF.e, fF.b, aF.c, VF.c, EF.e, dF.b, nF.e, BF.c, eF, GF.b, SF.e, wF.c, cF.e, uF.d];
+     for (const Fj of PF) HF.c.IncludesShadersStore[Fj.name] || (HF.c.IncludesShadersStore[Fj.name] = Fj.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/656.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/656.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/656.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/656.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/656.js#L4)

```diff
-   55004: (CC, DC, lC) => {
+   55573: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/656.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/656.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/656.js#L6)

```diff
-       e: () => AC
+       b: () => WF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/656.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1a) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/656.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/656.js#L8)

```diff
-     var oC = lC(42376);
+     var HF = pF(42669);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/656.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1aR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1a) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/656.js#L11) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/656.js#L11)

```diff
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/656.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1aR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1a) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/656.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/656.js#L17)

```diff
-   55e3: (CC, DC, lC) => {
+   55560: (FF, jF, pF) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/656.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1aR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1a) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/656.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/656.js#L19)

```diff
-       e: () => AC
+       c: () => WF
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/656.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1aR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1a) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/656.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/656.js#L21)

```diff
-     var oC = lC(42376);
+     var HF = pF(42669);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/656.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1aR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1a) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/656.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/656.js#L24)

```diff
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/656.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1aR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1a) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/656.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/656.js#L30)

```diff
-   55036: (CC, DC, lC) => {
+   55606: (FF, jF, pF) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/656.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1aR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1a) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/656.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/656.js#L32)

```diff
-       b: () => AC
+       e: () => WF
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/656.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1aR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1a) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/656.js#L34) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/656.js#L34)

```diff
-     var oC = lC(42376);
+     var HF = pF(42669);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/656.js` (Changed code · before: `L37` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1aR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1a) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/656.js#L37) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/656.js#L37)

```diff
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/656.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1aR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1a) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/656.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/656.js#L43)

```diff
-   55002: (CC, DC, lC) => {
+   55564: (FF, jF, pF) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/656.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1aR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1a) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/656.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/656.js#L45)

```diff
-       d: () => AC
+       e: () => WF
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/656.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1aR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1a) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/656.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/656.js#L47)

```diff
-     var oC = lC(42376);
+     var HF = pF(42669);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/656.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1aR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1a) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/656.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/656.js#L50)

```diff
-     oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/656.js` (Changed code · before: `L56-L58` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1aR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1a) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/656.js#L56-L58) · [Before (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/656.js#L56-L58)

```diff
-   55432: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       colorPixelShader: () => cC
+   55293: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => WF
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/656.js` (Changed code · before: `L60-L69` → after: `L60-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1aR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1a) · [After (L60-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/656.js#L60-L142) · [Before (L60-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/656.js#L60-L69)

```diff
-     var oC = lC(42376),
-       aC = lC(55e3),
-       PC = lC(55002),
-       AC = lC(55004),
-       KC = lC(55036);
-     const LC = "colorPixelShader",
-       vC = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoi … [truncated]
-     oC.d.ShadersStore[LC] || (oC.d.ShadersStore[LC] = vC);
-     const bC = [aC.e, PC.d, AC.e, KC.b];
-     for (const hC of bC) oC.d.IncludesShadersStore[hC.name] || (oC.d.IncludesShadersStore[hC.name] = hC.shader);
+     var HF = pF(42669);
+     const oF = "helperFunctions",
+       vF = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   55528: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "imageProcessingDeclaration",
+       vF = "#ifdef EXPOSURE\nuniform float exposureLinear;\n#endif\n#ifdef CONTRAST\nuniform float contrast;\n#endif\n#ifdef WHITEBALANCE\nuniform mat3 whiteBalanceMatrix;\n#endif\n#if defined(VIGNETTE) || defined(DITHER)\nuniform vec2 vInverseScreenSize;\n#endif\n#ifdef VIGNETTE … [truncated]
+ ... (67 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/657.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/657.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ce)

#### 1. `bundles/preprod.bloxd.io/chunks/js/657.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ceR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ce) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/657.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/657.js#L4)

```diff
-   55216: (CC, DC, lC) => {
+   55573: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/657.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ceR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ce) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/657.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/657.js#L8-L11)

```diff
-     var oC = lC(42376);
-     const aC = "bumpVertex",
-       PC = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvar tbnNormal: vec3f=normalize(normalUpdated);var tbnTangent: vec3f=normalize(tangentUpdated.xyz);var tbnBitangent: vec3f=cross(tbnNorma … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "clipPlaneFragment",
+       vF = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/657.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ceR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ce) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/657.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/657.js#L17)

```diff
-   55118: (CC, DC, lC) => {
+   55560: (FF, jF, pF) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/657.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ceR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ce) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/657.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/657.js#L19)

```diff
-       d: () => AC
+       c: () => WF
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/657.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ceR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ce) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/657.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/657.js#L21-L24)

```diff
-     var oC = lC(42376);
-     const aC = "bumpVertexDeclaration",
-       PC = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying vTBN0: vec3f;varying vTBN1: vec3f;varying vTBN2: vec3f;\n#endif\n#endif\n";
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "clipPlaneFragmentDeclaration",
+       vF = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/657.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ceR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ce) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/657.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/657.js#L30)

```diff
-   55063: (CC, DC, lC) => {
+   55606: (FF, jF, pF) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/657.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ceR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ce) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/657.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/657.js#L32)

```diff
-       d: () => AC
+       e: () => WF
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/657.js` (Changed code · before: `L34-L38` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ceR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ce) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/657.js#L34-L37) · [Before (L34-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/657.js#L34-L38)

```diff
-     var oC = lC(42376);
-     lC(55048), lC(55054);
-     const aC = "defaultUboDeclaration",
-       PC = "uniform diffuseLeftColor: vec4f;uniform diffuseRightColor: vec4f;uniform opacityParts: vec4f;uniform reflectionLeftColor: vec4f;uniform reflectionRightColor: vec4f;uniform refractionLeftColor: vec4f;uniform refractionRightColor: vec4f;uniform emissiveLeftColor: vec4f; … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "fogFragment",
+       vF = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/657.js` (Changed code · before: `L44` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ceR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ce) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/657.js#L43) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/657.js#L44)

```diff
-   55081: (CC, DC, lC) => {
+   55564: (FF, jF, pF) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/657.js` (Changed code · before: `L46` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ceR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ce) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/657.js#L45) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/657.js#L46)

```diff
-       c: () => AC
+       e: () => WF
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/657.js` (Changed code · before: `L48-L51` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ceR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ce) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/657.js#L47-L50) · [Before (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/657.js#L48-L51)

```diff
-     var oC = lC(42376);
-     const aC = "helperFunctions",
-       PC = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "fogFragmentDeclaration",
+       vF = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/657.js` (Changed code · before: `L57` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ceR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ce) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/657.js#L56) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/657.js#L57)

```diff
-   55048: (CC, DC, lC) => {
+   55293: (FF, jF, pF) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/657.js` (Changed code · before: `L59` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ceR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ce) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/657.js#L58) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/657.js#L59)

```diff
-       c: () => AC
+       b: () => WF
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/657.js` (Changed code · before: `L61-L64` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ceR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ce) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/657.js#L60-L63) · [Before (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/657.js#L61-L64)

```diff
-     var oC = lC(42376);
-     const aC = "sceneUboDeclaration",
-       PC = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "helperFunctions",
+       vF = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/657.js` (Changed code · before: `L70-L72` → after: `L69-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ceR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ce) · [After (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/657.js#L69-L71) · [Before (L70-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/657.js#L70-L72)

```diff
-   55043: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       defaultVertexShaderWGSL: () => mC
+   55371: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => WF
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/657.js` (Changed code · before: `L74-L91` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ceR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ce) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/657.js#L73-L76) · [Before (L74-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/657.js#L74-L91)

```diff
-     var oC = lC(42376),
-       aC = lC(55048),
-       PC = lC(55054),
-       AC = lC(55063),
-       KC = lC(55072),
-       LC = lC(55081),
-       vC = lC(55090),
-       bC = lC(55095),
-       cC = lC(55104),
-       hC = lC(55109),
-       kC = lC(55113),
-       QC = lC(55116),
-       rC = lC(55118),
-       yC = lC(55125),
-       iC = lC(55128);
-     const XC = "lightVxFragmentDeclaration",
- ... (2 more removed lines; see GitHub link above)
+     var HF = pF(42669);
+     const oF = "logDepthDeclaration",
+       vF = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/657.js` (Changed code · before: `L95-L120` → after: `L80-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ceR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ce) · [After (L80-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/657.js#L80-L118) · [Before (L95-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/657.js#L95-L120)

```diff
-     };
-     var xC = lC(55135),
-       nC = lC(55142),
-       wC = lC(55148),
-       uC = lC(55151),
-       jC = lC(55158),
-       SC = lC(55160),
-       BC = lC(55168),
-       sC = lC(55177),
-       ZC = lC(55179),
-       UC = lC(55183),
-       TC = lC(55190),
-       dC = lC(55196),
-       MC = lC(55205),
-       IC = lC(55211),
-       eC = lC(55216),
- ... (10 more removed lines; see GitHub link above)
+     }
+   },
+   55603: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "logDepthFragment",
+       vF = "#ifdef LOGARITHMICDEPTH\ngl_FragDepthEXT=log2(vFragmentDepth)*logarithmicDepthConstant*0.5;\n#endif\n";
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   65787: (FF, jF, pF) => {
+ ... (23 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/658.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/658.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25)

#### 1. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/658.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/658.js#L4)

```diff
-   55104: (CC, DC, lC) => {
+   55293: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/658.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/658.js#L8-L11)

```diff
-     var oC = lC(42376);
-     const aC = "instancesDeclaration",
-       PC = "#ifdef INSTANCES\nattribute world0 : vec4<f32>;attribute world1 : vec4<f32>;attribute world2 : vec4<f32>;attribute world3 : vec4<f32>;\n#ifdef INSTANCESCOLOR\nattribute instanceColor : vec4<f32>;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform wor … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "helperFunctions",
+       vF = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L17-L19` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/658.js#L17-L19) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/658.js#L17-L19)

```diff
-   55179: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => AC
+   65850: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       rgbdDecodePixelShader: () => KF
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L21-L69` → after: `L21-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/658.js#L21-L27) · [Before (L21-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/658.js#L21-L69)

```diff
-     var oC = lC(42376);
-     const aC = "instancesVertex",
-       PC = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nvar finalPreviousWorld=m … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
-   },
-   55054: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "meshUboDeclaration",
-       PC = "struct Mesh {world : mat4x4<f32>,\nvisibility : f32,};var<uniform> mesh : Mesh;\n#define WORLD_UBO\n";
- ... (33 more removed lines; see GitHub link above)
+     var HF = pF(42669),
+       oF = pF(55293);
+     const vF = "rgbdDecodePixelShader",
+       WF = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}";
+     HF.c.ShadersStore[vF] || (HF.c.ShadersStore[vF] = WF);
+     const tF = [oF.b];
+     for (const zF of tF) HF.c.IncludesShadersStore[zF.name] || (HF.c.IncludesShadersStore[zF.name] = zF.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/659.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/659.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842)

#### 1. `bundles/preprod.bloxd.io/chunks/js/659.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/659.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/659.js#L4)

```diff
-   55063: (CC, DC, lC) => {
+   55293: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/659.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/659.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/659.js#L6)

```diff
-       d: () => AC
+       b: () => WF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/659.js` (Changed code · before: `L8-L12` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/659.js#L8-L11) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/659.js#L8-L12)

```diff
-     var oC = lC(42376);
-     lC(55048), lC(55054);
-     const aC = "defaultUboDeclaration",
-       PC = "uniform diffuseLeftColor: vec4f;uniform diffuseRightColor: vec4f;uniform opacityParts: vec4f;uniform reflectionLeftColor: vec4f;uniform reflectionRightColor: vec4f;uniform refractionLeftColor: vec4f;uniform refractionRightColor: vec4f;uniform emissiveLeftColor: vec4f; … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "helperFunctions",
+       vF = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/659.js` (Changed code · before: `L18-L20` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/659.js#L17-L19) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/659.js#L18-L20)

```diff
-   55081: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => AC
+   65862: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       rgbdEncodePixelShader: () => KF
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/659.js` (Changed code · before: `L22-L112` → after: `L21-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842) · [After (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/659.js#L21-L27) · [Before (L22-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/659.js#L22-L112)

```diff
-     var oC = lC(42376);
-     const aC = "helperFunctions",
-       PC = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
-   },
-   55048: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "sceneUboDeclaration",
-       PC = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
- ... (75 more removed lines; see GitHub link above)
+     var HF = pF(42669),
+       oF = pF(55293);
+     const vF = "rgbdEncodePixelShader",
+       WF = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=toRGBD(texture2D(textureSampler,vUV).rgb);}";
+     HF.c.ShadersStore[vF] || (HF.c.ShadersStore[vF] = WF);
+     const tF = [oF.b];
+     for (const zF of tF) HF.c.IncludesShadersStore[zF.name] || (HF.c.IncludesShadersStore[zF.name] = zF.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/660.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/660.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80)

#### 1. `bundles/preprod.bloxd.io/chunks/js/660.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/660.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/660.js#L4)

```diff
-   55081: (CC, DC, lC) => {
+   55405: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/660.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/660.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/660.js#L6)

```diff
-       c: () => AC
+       e: () => WF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/660.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/660.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/660.js#L8-L11)

```diff
-     var oC = lC(42376);
-     const aC = "helperFunctions",
-       PC = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "bakedVertexAnimation",
+       vF = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/660.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/660.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/660.js#L17)

```diff
-   65399: (CC, DC, lC) => {
+   55309: (FF, jF, pF) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/660.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/660.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/660.js#L19)

```diff
-       b: () => AC
+       e: () => WF
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/660.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/660.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/660.js#L21-L24)

```diff
-     var oC = lC(42376);
-     const aC = "pbrBRDFFunctions",
-       PC = "#define FRESNEL_MAXIMUM_ON_ROUGH 0.25\n#define BRDF_DIFFUSE_MODEL_EON 0\n#define BRDF_DIFFUSE_MODEL_BURLEY 1\n#define BRDF_DIFFUSE_MODEL_LAMBERT 2\n#define BRDF_DIFFUSE_MODEL_LEGACY 3\n#define DIELECTRIC_SPECULAR_MODEL_GLTF 0\n#define DIELECTRIC_SPECULAR_MODEL_OPENPBR … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "bakedVertexAnimationDeclaration",
+       vF = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/660.js` (Changed code · before: `L30` → after: `L30-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80) · [After (L30-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/660.js#L30-L56) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/660.js#L30)

```diff
-   55048: (CC, DC, lC) => {
+   55301: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "bonesDeclaration",
+       vF = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   55397: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => WF
+ ... (11 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/660.js` (Changed code · before: `L34-L37` → after: `L60-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80) · [After (L60-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/660.js#L60-L167) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/660.js#L34-L37)

```diff
-     var oC = lC(42376);
-     const aC = "sceneUboDeclaration",
-       PC = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "clipPlaneVertex",
+       vF = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   55337: (FF, jF, pF) => {
+     pF.d(jF, {
+       d: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "clipPlaneVertexDeclaration",
+       vF = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+ ... (92 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/661.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/661.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/661.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/661.js#L4)

```diff
-   55190: (CC, DC, lC) => {
+   55312: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/661.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/661.js#L6)

```diff
-       d: () => AC
+       e: () => WF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/661.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/661.js#L8-L11)

```diff
-     var oC = lC(42376);
-     const aC = "bakedVertexAnimation",
-       PC = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "instancesDeclaration",
+       vF = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/661.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/661.js#L17)

```diff
-   55095: (CC, DC, lC) => {
+   55389: (FF, jF, pF) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/661.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/661.js#L19)

```diff
-       c: () => AC
+       d: () => WF
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/661.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/661.js#L21-L24)

```diff
-     var oC = lC(42376);
-     const aC = "bakedVertexAnimationDeclaration",
-       PC = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform bakedVertexAnimationTime: f32;uniform bakedVertexAnimationSettings: vec4<f32>;var bakedVertexAnimationTexture : texture_2d<f32>;\n#ifdef INSTANCES\nattribute bakedVertexAnimationSettingsInstanced : vec4<f32>;\n#endif\nfn  … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "instancesVertex",
+       vF = "#ifdef INSTANCES\nmat4 finalWorld=mat4(world0,world1,world2,world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nmat4 finalPreviousWorld=mat4(previousWorld0,previousWorld1,\npreviousWorld2,previo … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L30-L32` → after: `L30-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L30-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/661.js#L30-L32) · [Before (L30-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/661.js#L30-L32)

```diff
-   55090: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => AC
+   66330: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       greasedLineVertexShader: () => zF
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L34-L223` → after: `L34-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L34-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/661.js#L34-L41) · [Before (L34-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/661.js#L34-L223)

```diff
-     var oC = lC(42376);
-     const aC = "bonesDeclaration",
-       PC = "#if NUM_BONE_INFLUENCERS>0\n#ifndef USE_VERTEX_PULLING\nattribute matricesIndices : vec4f;attribute matricesWeights : vec4f;\n#if NUM_BONE_INFLUENCERS>4\nattribute matricesIndicesExtra : vec4f;attribute matricesWeightsExtra : vec4f;\n#endif\n#endif\n#ifndef BAKED_VERT … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
-   },
-   55183: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "bonesVertex",
-       PC = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nvar influence : mat4x4<f32>;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,vertexInputs.matricesIndices[0])*vertexInputs.matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluenc … [truncated]
- ... (174 more removed lines; see GitHub link above)
+     var HF = pF(42669),
+       oF = pF(55312),
+       vF = pF(55389);
+     const WF = "greasedLineVertexShader",
+       tF = "precision highp float;\n#include<instancesDeclaration>\nattribute float grl_widths;\n#ifdef GREASED_LINE_USE_OFFSETS\nattribute vec3 grl_offsets;\n#endif\nattribute float grl_colorPointers;attribute vec3 position;uniform mat4 viewProjection;uniform mat4 projection;var … [truncated]
+     HF.c.ShadersStore[WF] || (HF.c.ShadersStore[WF] = tF);
+     const KF = [oF.e, vF.d];
+     for (const CF of KF) HF.c.IncludesShadersStore[CF.name] || (HF.c.IncludesShadersStore[CF.name] = CF.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/662.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/662.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/662.js` (Changed code · before: `L4-L121` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/662.js#L4) · [Before (L4-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/662.js#L4-L121)

```diff
-   55190: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "bakedVertexAnimation",
-       PC = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
-   },
-   55095: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => AC
- ... (102 more removed lines; see GitHub link above)
+   55428: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/662.js` (Changed code · before: `L125-L154` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/662.js#L8-L11) · [Before (L125-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/662.js#L125-L154)

```diff
-     var oC = lC(42376);
-     const aC = "instancesVertex",
-       PC = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nvar finalPreviousWorld=m … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
-   },
-   55135: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "lightVxUboDeclaration",
-       PC = "#ifdef LIGHT{X}\nstruct Light{X}\n{vLightData: vec4f,\nvLightDiffuse: vec4f,\nvLightSpecular: vec4f,\n#ifdef SPOTLIGHT{X}\nvLightDirection: vec4f,\nvLightFalloff: vec4f,\n#elif defined(POINTLIGHT{X})\nvLightFalloff: vec4f,\n#elif defined(HEMILIGHT{X})\nvLightGround: v … [truncated]
- ... (14 more removed lines; see GitHub link above)
+     var HF = pF(42669);
+     const oF = "bumpVertex",
+       vF = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/662.js` (Changed code · before: `L160` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/662.js#L17) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/662.js#L160)

```diff
-   55248: (CC, DC, lC) => {
+   55329: (FF, jF, pF) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/662.js` (Changed code · before: `L164-L167` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/662.js#L21-L24) · [Before (L164-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/662.js#L164-L167)

```diff
-     var oC = lC(42376);
-     const aC = "logDepthVertex",
-       PC = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "bumpVertexDeclaration",
+       vF = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#endif\n";
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/662.js` (Changed code · before: `L173` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/662.js#L30) · [Before (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/662.js#L173)

```diff
-   55113: (CC, DC, lC) => {
+   65983: (FF, jF, pF) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/662.js` (Changed code · before: `L177-L193` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/662.js#L34-L37) · [Before (L177-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/662.js#L177-L193)

```diff
-     var oC = lC(42376);
-     const aC = "mainUVVaryingDeclaration",
-       PC = "#ifdef MAINUV{X}\nvarying vMainUV{X}: vec2f;\n#endif\n";
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
-   },
-   55054: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "meshUboDeclaration",
-       PC = "struct Mesh {world : mat4x4<f32>,\nvisibility : f32,};var<uniform> mesh : Mesh;\n#define WORLD_UBO\n";
- ... (1 more removed lines; see GitHub link above)
+     var HF = pF(42669);
+     const oF = "harmonicsFunctions",
+       vF = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/662.js` (Changed code · before: `L199-L212` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/662.js#L43) · [Before (L199-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/662.js#L199-L212)

```diff
-   55177: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "morphTargetsVertex",
-       PC = "#ifdef MORPHTARGETS\n#ifdef MORPHTARGETS_TEXTURE\n#if {X}==0\nfor (var i=0; i<NUM_MORPH_INFLUENCERS; i=i+1) {if (f32(i)>=uniforms.morphTargetCount) {break;}\n#ifdef USE_VERTEX_PULLING\nvertexID=f32(vpVertexIndex)*uniforms.morphTargetTextureInfo.x;\n#else\nvertexID=f32 … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
-   },
-   55148: (CC, DC, lC) => {
+   65978: (FF, jF, pF) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/662.js` (Changed code · before: `L216-L219` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/662.js#L47-L50) · [Before (L216-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/662.js#L216-L219)

```diff
-     var oC = lC(42376);
-     const aC = "morphTargetsVertexDeclaration",
-       PC = "#ifdef MORPHTARGETS\n#ifndef MORPHTARGETS_TEXTURE\n#ifdef MORPHTARGETS_POSITION\nattribute position{X} : vec3<f32>;\n#endif\n#ifdef MORPHTARGETS_NORMAL\nattribute normal{X} : vec3<f32>;\n#endif\n#ifdef MORPHTARGETS_TANGENT\nattribute tangent{X} : vec3<f32>;\n#endif\n# … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "pbrBRDFFunctions",
+       vF = "#define FRESNEL_MAXIMUM_ON_ROUGH 0.25\n#define BRDF_DIFFUSE_MODEL_EON 0\n#define BRDF_DIFFUSE_MODEL_BURLEY 1\n#define BRDF_DIFFUSE_MODEL_LAMBERT 2\n#define BRDF_DIFFUSE_MODEL_LEGACY 3\n#define DIELECTRIC_SPECULAR_MODEL_GLTF 0\n#define DIELECTRIC_SPECULAR_MODEL_OPENPBR … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/662.js` (Changed code · before: `L225` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/662.js#L56) · [Before (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/662.js#L225)

```diff
-   55168: (CC, DC, lC) => {
+   65969: (FF, jF, pF) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/662.js` (Changed code · before: `L229-L375` → after: `L60-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3) · [After (L60-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/662.js#L60-L122) · [Before (L229-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/662.js#L229-L375)

```diff
-     var oC = lC(42376);
-     const aC = "morphTargetsVertexGlobal",
-       PC = "#ifdef MORPHTARGETS\n#ifdef MORPHTARGETS_TEXTURE\nvar vertexID : f32;\n#endif\n#endif\n";
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
-   },
-   55142: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "morphTargetsVertexGlobalDeclaration",
-       PC = "#ifdef MORPHTARGETS\nuniform morphTargetInfluences : array<f32,NUM_MORPH_INFLUENCERS>;\n#ifdef MORPHTARGETS_TEXTURE \nuniform morphTargetTextureIndices : array<f32,NUM_MORPH_INFLUENCERS>;uniform morphTargetTextureInfo : vec3<f32>;var morphTargets : texture_2d_array<f3 … [truncated]
- ... (131 more removed lines; see GitHub link above)
+     var HF = pF(42669);
+     pF(55276), pF(55279);
+     const oF = "pbrUboDeclaration",
+       vF = "layout(std140,column_major) uniform;uniform Material {vec2 vAlbedoInfos;vec2 vBaseWeightInfos;vec2 vBaseDiffuseRoughnessInfos;vec4 vAmbientInfos;vec2 vOpacityInfos;vec2 vEmissiveInfos;vec2 vLightmapInfos;vec3 vReflectivityInfos;vec2 vMicroSurfaceSamplerInfos;vec3 vBum … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   65961: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       pbrVertexShader: () => cF
+     });
+     var HF = pF(42669),
+       oF = pF(55267);
+ ... (47 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/663.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/663.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L4-L121` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/663.js#L4) · [Before (L4-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/663.js#L4-L121)

```diff
-   55341: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "clipPlaneFragment",
-       PC = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
-   },
-   55332: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => AC
- ... (102 more removed lines; see GitHub link above)
+   55434: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L125-L128` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/663.js#L8-L11) · [Before (L125-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/663.js#L125-L128)

```diff
-     var oC = lC(42376);
-     const aC = "logDepthDeclaration",
-       PC = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "clipPlaneVertex",
+       vF = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L134-L186` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/663.js#L17) · [Before (L134-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/663.js#L134-L186)

```diff
-   55375: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "logDepthFragment",
-       PC = "#ifdef LOGARITHMICDEPTH\nfragmentOutputs.fragDepth=log2(fragmentInputs.vFragmentDepth)*uniforms.logarithmicDepthConstant*0.5;\n#endif\n";
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
-   },
-   55280: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => AC
- ... (37 more removed lines; see GitHub link above)
+   55337: (FF, jF, pF) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L190-L193` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/663.js#L21-L24) · [Before (L190-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/663.js#L190-L193)

```diff
-     var oC = lC(42376);
-     const aC = "meshUboDeclaration",
-       PC = "struct Mesh {world : mat4x4<f32>,\nvisibility : f32,};var<uniform> mesh : Mesh;\n#define WORLD_UBO\n";
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "clipPlaneVertexDeclaration",
+       vF = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L199` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/663.js#L30) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/663.js#L199)

```diff
-   55257: (CC, DC, lC) => {
+   55436: (FF, jF, pF) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L203-L219` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/663.js#L34-L37) · [Before (L203-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/663.js#L203-L219)

```diff
-     var oC = lC(42376);
-     const aC = "objectIdFunctions",
-       PC = "fn encodeObjectId(objectId: f32)->vec4f {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4f(objectId/255.0,0.0,0.0,1.0);\n#else\nlet id=i32(objectId);let encodedId=vec3f(\nf32((id>>16) & 0xFF),\nf32((id>>8) & 0xFF),\nf32(id & 0xFF)\n)/255.0;return vec4f(encodedId,select(0.0, … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
-   },
-   55263: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "oitDeclaration",
-       PC = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\n#define MAX_DEPTH 99999.0\nvar oitDepthSamplerSampler: sampler;var oitDepthSampler: texture_2d<f32>;var oitFrontColorSamplerSampler: sampler;var oitFrontColorSampler: texture_2d<f32>;\n#endif\n";
- ... (1 more removed lines; see GitHub link above)
+     var HF = pF(42669);
+     const oF = "fogVertex",
+       vF = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L225` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/663.js#L43) · [Before (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/663.js#L225)

```diff
-   55396: (CC, DC, lC) => {
+   55340: (FF, jF, pF) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L229-L232` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/663.js#L47-L50) · [Before (L229-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/663.js#L229-L232)

```diff
-     var oC = lC(42376);
-     const aC = "oitFragment",
-       PC = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\nvar fragDepth: f32=fragmentInputs.position.z; \n#ifdef ORDER_INDEPENDENT_TRANSPARENCY_16BITS\nvar halfFloat: u32=pack2x16float( vec2f(fragDepth));var full: vec2f=unpack2x16float(halfFloat);fragDepth=full.x;\n#endif\nvar fragCoord … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "fogVertexDeclaration",
+       vF = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L238` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/663.js#L56) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/663.js#L238)

```diff
-   55259: (CC, DC, lC) => {
+   55371: (FF, jF, pF) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L242-L272` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/663.js#L60-L63) · [Before (L242-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/663.js#L242-L272)

```diff
-     var oC = lC(42376);
-     lC(55257);
-     const aC = "prePassDeclaration",
-       PC = "#ifdef PREPASS\n#ifndef PREPASS_CUSTOM_VARYINGS\n#ifdef PREPASS_LOCAL_POSITION\nvarying vPosition : vec3f;\n#endif\n#ifdef PREPASS_DEPTH\nvarying vViewPos: vec3f;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvarying vNormViewDepth: f32;\n#endif\n#if (defined(PREPASS … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
-   },
-   55299: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "reflectionFunction",
- ... (15 more removed lines; see GitHub link above)
+     var HF = pF(42669);
+     const oF = "logDepthDeclaration",
+       vF = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L278` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/663.js#L69) · [Before (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/663.js#L278)

```diff
-   55292: (CC, DC, lC) => {
+   55457: (FF, jF, pF) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L280` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/663.js#L71) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/663.js#L280)

```diff
-       b: () => AC
+       e: () => WF
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L282-L285` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/663.js#L73-L76) · [Before (L282-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/663.js#L282-L285)

```diff
-     var oC = lC(42376);
-     const aC = "shadowsFragmentFunctions",
-       PC = "#ifdef SHADOWS\n#ifndef SHADOWFLOAT\nfn unpack(color: vec4f)->f32\n{const bit_shift: vec4f= vec4f(1.0/(255.0*255.0*255.0),1.0/(255.0*255.0),1.0/255.0,1.0);return dot(color,bit_shift);}\n#endif\nfn computeFallOff(value: f32,clipSpace: vec2f,frustumEdgeFalloff: f32)->f3 … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "logDepthVertex",
+       vF = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L291-L293` → after: `L82-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/663.js#L82-L84) · [Before (L291-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/663.js#L291-L293)

```diff
-   55312: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => AC
+   65767: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       particlesVertexShader: () => iF
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L295-L298` → after: `L86-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L86-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/663.js#L86-L97) · [Before (L295-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/663.js#L295-L298)

```diff
-     var oC = lC(42376);
-     const aC = "textureRepetitionFunctions",
-       PC = "#if TEXTURE_REPETITION_MODE>0\nfn _texRepHash4(p: vec2f)->vec4f {return fract(sin(vec4f(\n1.0+dot(p,vec2f(37.0,17.0)),\n2.0+dot(p,vec2f(11.0,47.0)),\n3.0+dot(p,vec2f(41.0,29.0)),\n4.0+dot(p,vec2f(23.0,31.0))\n))*103.0);}\n#endif\n#if TEXTURE_REPETITION_MODE==1\nfn _te … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669),
+       oF = pF(55337),
+       vF = pF(55340),
+       WF = pF(55371),
+       tF = pF(55434),
+       KF = pF(55436),
+       zF = pF(55457);
+     const CF = "particlesVertexShader",
+       qF = "attribute vec3 position;attribute vec4 color;attribute float angle;attribute vec2 size;\n#ifdef ANIMATESHEET\nattribute float cellIndex;\n#endif\n#ifndef BILLBOARD\nattribute vec3 direction;\n#endif\n#ifdef BILLBOARDSTRETCHED\nattribute vec3 direction;\n#endif\n#ifdef … [truncated]
+     HF.c.ShadersStore[CF] || (HF.c.ShadersStore[CF] = qF);
+     const gF = [oF.d, vF.c, WF.c, tF.c, KF.d, zF.e];
+     for (const lF of gF) HF.c.IncludesShadersStore[lF.name] || (HF.c.IncludesShadersStore[lF.name] = lF.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/664.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/664.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373)

#### 1. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/664.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/664.js#L4)

```diff
-   55341: (CC, DC, lC) => {
+   55434: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/664.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/664.js#L6)

```diff
-       e: () => AC
+       c: () => WF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/664.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/664.js#L8-L11)

```diff
-     var oC = lC(42376);
-     const aC = "clipPlaneFragment",
-       PC = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "clipPlaneVertex",
+       vF = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/664.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/664.js#L17)

```diff
-   55332: (CC, DC, lC) => {
+   55337: (FF, jF, pF) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/664.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/664.js#L19)

```diff
-       e: () => AC
+       d: () => WF
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/664.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/664.js#L21-L24)

```diff
-     var oC = lC(42376);
-     const aC = "clipPlaneFragmentDeclaration",
-       PC = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "clipPlaneVertexDeclaration",
+       vF = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/664.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/664.js#L30)

```diff
-   55384: (CC, DC, lC) => {
+   55436: (FF, jF, pF) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/664.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/664.js#L32)

```diff
-       e: () => AC
+       d: () => WF
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L34-L37` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/664.js#L34-L37) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/664.js#L34-L37)

```diff
-     var oC = lC(42376);
-     const aC = "fogFragment",
-       PC = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "fogVertex",
+       vF = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/664.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/664.js#L43)

```diff
-   55338: (CC, DC, lC) => {
+   55340: (FF, jF, pF) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L47-L50` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/664.js#L47-L50) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/664.js#L47-L50)

```diff
-     var oC = lC(42376);
-     const aC = "fogFragmentDeclaration",
-       PC = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "fogVertexDeclaration",
+       vF = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/664.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/664.js#L56)

```diff
-   55081: (CC, DC, lC) => {
+   55371: (FF, jF, pF) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L60-L63` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/664.js#L60-L63) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/664.js#L60-L63)

```diff
-     var oC = lC(42376);
-     const aC = "helperFunctions",
-       PC = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "logDepthDeclaration",
+       vF = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/664.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/664.js#L69)

```diff
-   55302: (CC, DC, lC) => {
+   55457: (FF, jF, pF) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/664.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/664.js#L71)

```diff
-       b: () => AC
+       e: () => WF
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L73-L76` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/664.js#L73-L76) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/664.js#L73-L76)

```diff
-     var oC = lC(42376);
-     const aC = "imageProcessingDeclaration",
-       PC = "#ifdef EXPOSURE\nuniform exposureLinear: f32;\n#endif\n#ifdef CONTRAST\nuniform contrast: f32;\n#endif\n#ifdef WHITEBALANCE\nuniform whiteBalanceMatrix: mat3x3f;\n#endif\n#if defined(VIGNETTE) || defined(DITHER)\nuniform vInverseScreenSize: vec2f;\n#endif\n#ifdef VIGN … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "logDepthVertex",
+       vF = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L82-L84` → after: `L82-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/664.js#L82-L84) · [Before (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/664.js#L82-L84)

```diff
-   55307: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => AC
+   65781: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       skyVertexShader: () => iF
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L86-L189` → after: `L86-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L86-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/664.js#L86-L97) · [Before (L86-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/664.js#L86-L189)

```diff
-     var oC = lC(42376);
-     const aC = "imageProcessingFunctions",
-       PC = "#if TONEMAPPING==3\nconst PBRNeutralStartCompression: f32=0.8-0.04;const PBRNeutralDesaturation: f32=0.15;fn PBRNeutralToneMapping( color: vec3f )->vec3f {var x: f32=min(color.r,min(color.g,color.b));var offset: f32=select(0.04,x-6.25*x*x,x<0.08);var result=color;resu … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
-   },
-   55151: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "logDepthDeclaration",
-       PC = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
- ... (88 more removed lines; see GitHub link above)
+     var HF = pF(42669),
+       oF = pF(55371),
+       vF = pF(55337),
+       WF = pF(55340),
+       tF = pF(55434),
+       KF = pF(55457),
+       zF = pF(55436);
+     const CF = "skyVertexShader",
+       qF = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvary … [truncated]
+     HF.c.ShadersStore[CF] || (HF.c.ShadersStore[CF] = qF);
+     const gF = [oF.c, vF.d, WF.c, tF.c, KF.e, zF.d];
+     for (const lF of gF) HF.c.IncludesShadersStore[lF.name] || (HF.c.IncludesShadersStore[lF.name] = lF.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/665.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/665.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577)

#### 1. `bundles/preprod.bloxd.io/chunks/js/665.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/665.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/665.js#L4)

```diff
-   55341: (CC, DC, lC) => {
+   55580: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/665.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/665.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/665.js#L8-L11)

```diff
-     var oC = lC(42376);
-     const aC = "clipPlaneFragment",
-       PC = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "bumpFragment",
+       vF = "vec2 uvOffset=vec2(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nfloat normalScale=1.0;\n#elif defined(BUMP)\nfloat normalScale=vBumpInfos.y;\n#else\nfloat normalScale=1.0;\n#endif\n#if defined(TANGENT) && defined(NORMAL)\ … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/665.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/665.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/665.js#L17)

```diff
-   55332: (CC, DC, lC) => {
+   55551: (FF, jF, pF) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/665.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/665.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/665.js#L19)

```diff
-       e: () => AC
+       b: () => WF
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/665.js` (Changed code · before: `L21-L24` → after: `L21-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577) · [After (L21-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/665.js#L21-L25) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/665.js#L21-L24)

```diff
-     var oC = lC(42376);
-     const aC = "clipPlaneFragmentDeclaration",
-       PC = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     pF(55518);
+     const oF = "bumpFragmentFunctions",
+       vF = "#if defined(BUMP)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BUMP,_VARYINGNAME_,Bump,_SAMPLERNAME_,bump)\n#endif\n#if defined(DETAIL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,DETAIL,_VARYINGNAME_,Detail,_SAMPLERNAME_,detail)\n#endif\n#if defined(BUMP … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/665.js` (Changed code · before: `L30` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/665.js#L31) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/665.js#L30)

```diff
-   55384: (CC, DC, lC) => {
+   55546: (FF, jF, pF) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/665.js` (Changed code · before: `L34-L37` → after: `L35-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577) · [After (L35-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/665.js#L35-L38) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/665.js#L34-L37)

```diff
-     var oC = lC(42376);
-     const aC = "fogFragment",
-       PC = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "bumpFragmentMainFunctions",
+       vF = "#ifndef TEXRD_DEFINED\n#define TEXRD(s,uv) texture2D(s,uv)\n#define TEXRD_DEFINED\n#endif\n#if defined(BUMP) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC) || defined(DETAIL)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#ifdef OBJECTSPACE … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/665.js` (Changed code · before: `L43` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/665.js#L44) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/665.js#L43)

```diff
-   55338: (CC, DC, lC) => {
+   55507: (FF, jF, pF) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/665.js` (Changed code · before: `L45` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/665.js#L46) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/665.js#L45)

```diff
-       c: () => AC
+       e: () => WF
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/665.js` (Changed code · before: `L47-L50` → after: `L48-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577) · [After (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/665.js#L48-L51) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/665.js#L47-L50)

```diff
-     var oC = lC(42376);
-     const aC = "fogFragmentDeclaration",
-       PC = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "clusteredLightingFunctions",
+       vF = "struct ClusteredLight {vec4 vLightData;vec4 vLightDiffuse;vec4 vLightSpecular;vec4 vLightDirection;vec4 vLightFalloff;};\n#define inline\nClusteredLight getClusteredLight(sampler2D lightDataTexture,int index) {return ClusteredLight(\ntexelFetch(lightDataTexture,ivec2( … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/665.js` (Changed code · before: `L56` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/665.js#L57) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/665.js#L56)

```diff
-   55081: (CC, DC, lC) => {
+   55585: (FF, jF, pF) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/665.js` (Changed code · before: `L60-L63` → after: `L61-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577) · [After (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/665.js#L61-L64) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/665.js#L60-L63)

```diff
-     var oC = lC(42376);
-     const aC = "helperFunctions",
-       PC = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "decalFragment",
+       vF = "#ifdef DECAL\n#ifdef GAMMADECAL\ndecalColor.rgb=toLinearSpace(decalColor.rgb);\n#endif\n#ifdef DECAL_SMOOTHALPHA\ndecalColor.a*=decalColor.a;\n#endif\nsurfaceAlbedo.rgb=mix(surfaceAlbedo.rgb,decalColor.rgb,decalColor.a);\n#endif\n";
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/665.js` (Changed code · before: `L69` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/665.js#L70) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/665.js#L69)

```diff
-   55151: (CC, DC, lC) => {
+   55600: (FF, jF, pF) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/665.js` (Changed code · before: `L71` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/665.js#L72) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/665.js#L71)

```diff
-       c: () => AC
+       e: () => WF
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/665.js` (Changed code · before: `L73-L118` → after: `L74-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577) · [After (L74-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/665.js#L74-L77) · [Before (L73-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/665.js#L73-L118)

```diff
-     var oC = lC(42376);
-     const aC = "logDepthDeclaration",
-       PC = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
-   },
-   55375: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "logDepthFragment",
-       PC = "#ifdef LOGARITHMICDEPTH\nfragmentOutputs.fragDepth=log2(fragmentInputs.vFragmentDepth)*uniforms.logarithmicDepthConstant*0.5;\n#endif\n";
- ... (30 more removed lines; see GitHub link above)
+     var HF = pF(42669);
+     const oF = "lightFragment",
+       vF = "#ifdef LIGHT{X}\n#if defined(SHADOWONLY) || defined(LIGHTMAP) && defined(LIGHTMAPEXCLUDED{X}) && defined(LIGHTMAPNOSPECULAR{X})\n#else\nvec4 diffuse{X}=light{X}.vLightDiffuse;\n#define CUSTOM_LIGHT{X}_COLOR \n#if defined(PBR) && defined(CLUSTLIGHT{X}) && defined(CLUST … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/666.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/666.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030)

#### 1. `bundles/preprod.bloxd.io/chunks/js/666.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/666.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/666.js#L4)

```diff
-   55081: (CC, DC, lC) => {
+   55573: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/666.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/666.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/666.js#L6)

```diff
-       c: () => AC
+       b: () => WF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/666.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/666.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/666.js#L8-L11)

```diff
-     var oC = lC(42376);
-     const aC = "helperFunctions",
-       PC = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "clipPlaneFragment",
+       vF = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/666.js` (Changed code · before: `L17` → after: `L17-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030) · [After (L17-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/666.js#L17-L56) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/666.js#L17)

```diff
-   65190: (CC, DC, lC) => {
+   55560: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "clipPlaneFragmentDeclaration",
+       vF = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+     HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   55606: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => WF
+ ... (24 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/666.js` (Changed code · before: `L19` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/666.js#L58) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/666.js#L19)

```diff
-       rgbdDecodePixelShaderWGSL: () => LC
+       colorPixelShader: () => qF
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/666.js` (Changed code · before: `L21-L27` → after: `L60-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030) · [After (L60-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/666.js#L60-L69) · [Before (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/666.js#L21-L27)

```diff
-     var oC = lC(42376),
-       aC = lC(55081);
-     const PC = "rgbdDecodePixelShader",
-       AC = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=vec4f(fromRGBD(textureSample(t … [truncated]
-     oC.d.ShadersStoreWGSL[PC] || (oC.d.ShadersStoreWGSL[PC] = AC);
-     const KC = [aC.c];
-     for (const vC of KC) oC.d.IncludesShadersStoreWGSL[vC.name] || (oC.d.IncludesShadersStoreWGSL[vC.name] = vC.shader);
+     var HF = pF(42669),
+       oF = pF(55560),
+       vF = pF(55564),
+       WF = pF(55573),
+       tF = pF(55606);
+     const KF = "colorPixelShader",
+       zF = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoi … [truncated]
+     HF.c.ShadersStore[KF] || (HF.c.ShadersStore[KF] = zF);
+     const CF = [oF.c, vF.e, WF.b, tF.e];
+     for (const gF of CF) HF.c.IncludesShadersStore[gF.name] || (HF.c.IncludesShadersStore[gF.name] = gF.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/667.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/667.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/667.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/667.js#L4)

```diff
-   55081: (CC, DC, lC) => {
+   55796: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/667.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/667.js#L6)

```diff
-       c: () => AC
+       d: () => WF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/667.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/667.js#L8-L11)

```diff
-     var oC = lC(42376);
-     const aC = "helperFunctions",
-       PC = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "bumpVertex",
+       vF = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvar tbnNormal: vec3f=normalize(normalUpdated);var tbnTangent: vec3f=normalize(tangentUpdated.xyz);var tbnBitangent: vec3f=cross(tbnNorma … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L17` → after: `L17-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L17-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/667.js#L17-L70) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/667.js#L17)

```diff
-   65214: (CC, DC, lC) => {
+   55696: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => WF
+     });
+     var HF = pF(42669);
+     const oF = "bumpVertexDeclaration",
+       vF = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying vTBN0: vec3f;varying vTBN1: vec3f;varying vTBN2: vec3f;\n#endif\n#endif\n";
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
+     const WF = {
+       name: oF,
+       shader: vF
+     }
+   },
+   55646: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => WF
+ ... (38 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L19` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/667.js#L72) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/667.js#L19)

```diff
-       rgbdEncodePixelShaderWGSL: () => LC
+       defaultVertexShaderWGSL: () => SF
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L21-L27` → after: `L74-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L74-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/667.js#L74-L120) · [Before (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/667.js#L21-L27)

```diff
-     var oC = lC(42376),
-       aC = lC(55081);
-     const PC = "rgbdEncodePixelShader",
-       AC = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=toRGBD(textureSample(textureSa … [truncated]
-     oC.d.ShadersStoreWGSL[PC] || (oC.d.ShadersStoreWGSL[PC] = AC);
-     const KC = [aC.c];
-     for (const vC of KC) oC.d.IncludesShadersStoreWGSL[vC.name] || (oC.d.IncludesShadersStoreWGSL[vC.name] = vC.shader);
+     var HF = pF(42669),
+       oF = pF(55629),
+       vF = pF(55638),
+       WF = pF(55646),
+       tF = pF(55655),
+       KF = pF(55658),
+       zF = pF(55660),
+       CF = pF(55668),
+       qF = pF(55674),
+       gF = pF(55677),
+       iF = pF(55686),
+       lF = pF(55693),
+       sF = pF(55696),
+       ZF = pF(55705),
+       yF = pF(55711);
+     const JF = "lightVxFragmentDeclaration",
+ ... (31 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/668.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/668.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/668.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/668.js#L4)

```diff
-   55190: (CC, DC, lC) => {
+   55674: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/668.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/668.js#L6)

```diff
-       d: () => AC
+       e: () => WF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/668.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/668.js#L8-L11)

```diff
-     var oC = lC(42376);
-     const aC = "bakedVertexAnimation",
-       PC = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "instancesDeclaration",
+       vF = "#ifdef INSTANCES\nattribute world0 : vec4<f32>;attribute world1 : vec4<f32>;attribute world2 : vec4<f32>;attribute world3 : vec4<f32>;\n#ifdef INSTANCESCOLOR\nattribute instanceColor : vec4<f32>;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform wor … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/668.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/668.js#L17)

```diff
-   55095: (CC, DC, lC) => {
+   55759: (FF, jF, pF) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/668.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/668.js#L19)

```diff
-       c: () => AC
+       b: () => WF
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/668.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/668.js#L21-L24)

```diff
-     var oC = lC(42376);
-     const aC = "bakedVertexAnimationDeclaration",
-       PC = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform bakedVertexAnimationTime: f32;uniform bakedVertexAnimationSettings: vec4<f32>;var bakedVertexAnimationTexture : texture_2d<f32>;\n#ifdef INSTANCES\nattribute bakedVertexAnimationSettingsInstanced : vec4<f32>;\n#endif\nfn  … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "instancesVertex",
+       vF = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nvar finalPreviousWorld=m … [truncated]
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/668.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/668.js#L30)

```diff
-   55090: (CC, DC, lC) => {
+   55638: (FF, jF, pF) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/668.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/668.js#L32)

```diff
-       c: () => AC
+       d: () => WF
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L34-L37` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/668.js#L34-L37) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/668.js#L34-L37)

```diff
-     var oC = lC(42376);
-     const aC = "bonesDeclaration",
-       PC = "#if NUM_BONE_INFLUENCERS>0\n#ifndef USE_VERTEX_PULLING\nattribute matricesIndices : vec4f;attribute matricesWeights : vec4f;\n#if NUM_BONE_INFLUENCERS>4\nattribute matricesIndicesExtra : vec4f;attribute matricesWeightsExtra : vec4f;\n#endif\n#endif\n#ifndef BAKED_VERT … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "meshUboDeclaration",
+       vF = "struct Mesh {world : mat4x4<f32>,\nvisibility : f32,};var<uniform> mesh : Mesh;\n#define WORLD_UBO\n";
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/668.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/668.js#L43)

```diff
-   55183: (CC, DC, lC) => {
+   55629: (FF, jF, pF) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/668.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/668.js#L45)

```diff
-       b: () => AC
+       d: () => WF
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L47-L50` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/668.js#L47-L50) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/668.js#L47-L50)

```diff
-     var oC = lC(42376);
-     const aC = "bonesVertex",
-       PC = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nvar influence : mat4x4<f32>;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,vertexInputs.matricesIndices[0])*vertexInputs.matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluenc … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
+     var HF = pF(42669);
+     const oF = "sceneUboDeclaration",
+       vF = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
+     HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L56-L58` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/668.js#L56-L58) · [Before (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/668.js#L56-L58)

```diff
-   55225: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => AC
+   66315: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       greasedLineVertexShaderWGSL: () => qF
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L60-L167` → after: `L60-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L60-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/668.js#L60-L69) · [Before (L60-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/668.js#L60-L167)

```diff
-     var oC = lC(42376);
-     const aC = "clipPlaneVertex",
-       PC = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
-     oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
-     const AC = {
-       name: aC,
-       shader: PC
-     }
-   },
-   55125: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => AC
-     });
-     var oC = lC(42376);
-     const aC = "clipPlaneVertexDeclaration",
-       PC = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef  … [truncated]
- ... (92 more removed lines; see GitHub link above)
+     var HF = pF(42669),
+       oF = pF(55674),
+       vF = pF(55629),
+       WF = pF(55638),
+       tF = pF(55759);
+     const KF = "greasedLineVertexShader",
+       zF = "#include<instancesDeclaration>\n#include<sceneUboDeclaration>\n#include<meshUboDeclaration>\nattribute grl_widths: f32;\n#ifdef GREASED_LINE_USE_OFFSETS\nattribute grl_offsets: vec3f; \n#endif\nattribute grl_colorPointers: f32;attribute position: vec3f;varying grlCoun … [truncated]
+     HF.c.ShadersStoreWGSL[KF] || (HF.c.ShadersStoreWGSL[KF] = zF);
+     const CF = [oF.e, vF.d, WF.d, tF.b];
+     for (const gF of CF) HF.c.IncludesShadersStoreWGSL[gF.name] || (HF.c.IncludesShadersStoreWGSL[gF.name] = gF.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/669.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/669.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93)

#### 1. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/669.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/669.js#L4)

```diff
-   55216: (CC, DC, lC) => {
+   55646: (FF, jF, pF) => {
```
