# Changed — Bundle Modifications Report (Part 009 / 077)

- **Updated at**: `2026-12-02T00:22 JST`
- **Part**: `9 / 77` (**273** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 008](part-008.md) · [Part 010 →](part-010.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/157.js` (u1vbvt.471173eb → pvr3rl.a3e107be · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/157.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94)

#### 28. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L620-L629` → after: `L283-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L283-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/157.js#L283-L285) · [Before (L620-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/157.js#L620-L629)

```diff
- 
-     function bD(CC, DC, lC, oC) {
-       const aC = new URLSearchParams(DC).get(lC),
-         PC = null !== aC && void 0 !== aC ? aC : null === CC ? null : (0, LC.g)(lC);
-       return null !== PC && oC(PC) ? (DD ||= null === aC && "webgpu" === (null === CC || void 0 === CC ? void 0 : CC.backend), PC) : null
-     }
- 
-     function cD(CC, DC, lC, oC, aC) {
-       const PC = bD(CC, DC, lC, (CC => CC === oC || CC === aC));
-       return null === PC ? null : PC === oC
+     async function YF(FF, jF) {
+       const pF = await vF.f.setItem(tF.c, FF);
+       return pF && EF(FF, jF), pF
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L631-L633` → after: `L287-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L287-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/157.js#L287-L288) · [Before (L631-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/157.js#L631-L633)

```diff
- 
-     function hD(CC) {
-       return null !== CC && "missing" in CC
+     async function XF() {
+       await vF.f.removeItem(tF.c), vF.j.removeItem(WF.d)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L636-L653` → after: `L291-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L291-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/157.js#L291-L292) · [Before (L636-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/157.js#L636-L653)

```diff
-     function kD(CC) {
-       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !yD(),
-         lC = arguments.length > 2 ? arguments[2] : void 0;
-       return DC ? function(CC) {
-         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AC.e,
-           lC = arguments.length > 2 ? arguments[2] : void 0;
-         try {
-           const oC = "start_failed" === CC || "pipeline_failed" === CC,
-             aC = (0, ZC.h)(CC, lC),
-             PC = DC.turnOffWebGpuAfterDeviceLoss(oC ? "visible" : (0, yC.s)((0, QC.h)()), oC, aC);
-           return DD && (0, LC.w)("webgpuLoss"), DC.isWebGpuOffAfterLoss() && "webgpu" === gC(rC.i.getItem(bC.f)) && rC.i.removeItem(bC.f), (0, KC.s)("webgpuloss") && (0, vC.b)((DC => {
-             var lC;
-             DC.noteWebGpuLoss("wasm", PC ? CC : `${CC}, which storage didn't keep`, null !== (lC = aC.message) && void 0 !== lC ? lC : null)
-           })), PC
-         } catch {
-           return !1
- ... (2 more removed lines; see GitHub link above)
+     function QF() {
+       return ZF(XF)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L658-L659` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/157.js#L296) · [Before (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/157.js#L658-L659)

```diff
-       const lC = bD("webgpu" === (null === DC || void 0 === DC ? void 0 : DC.backend) ? DC : null, CC, QD, (CC => /^\d{1,9}$/.test(CC)));
-       return null === lC ? void 0 : Number(lC)
+       return "active" === IF(FF, jF).kind
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L662-L667` → after: `L299-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L299-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/157.js#L299-L325) · [Before (L662-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/157.js#L662-L667)

```diff
-     function yD() {
-       let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
-       try {
-         return "webgpu" === gC(new URLSearchParams(CC).get(bC.b))
-       } catch {
-         return !1
+     function IF(FF, jF) {
+       var pF;
+       if (null === FF) return {
+         kind: "none",
+         reason: "nothingStored"
+       };
+       if (LF(FF)) return {
+         kind: "none",
+         reason: "otherApiVersion"
+       };
+       if (!1 === (null === (pF = FF.validation) || void 0 === pF ? void 0 : pF.ok) && !FF.validation.fromRecheck) return {
+         kind: "none",
+         reason: "failedWhenLoaded"
+       };
+       if (null === jF) return {
+         kind: "none",
+ ... (11 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L671-L672` → after: `L329-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/157.js#L329-L330) · [Before (L671-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/157.js#L671-L672)

```diff
-     function iD(CC) {
-       return !!XD(CC) || CC instanceof Error && !(CC instanceof WebAssembly.RuntimeError) && CC.message.startsWith(`${nC.l.RenderSurfaceUnusable}:`)
+     function MF() {
+       vF.l.setItem(CF, performance.timeOrigin)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L675-L680` → after: `L333-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/157.js#L333-L334) · [Before (L675-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/157.js#L675-L680)

```diff
-     function XD(CC) {
-       const {
-         name: DC,
-         message: lC
-       } = null !== CC && void 0 !== CC ? CC : {};
-       return "InvalidStateError" === DC && "string" === typeof lC && lC.startsWith("GPUDevice.")
+     function TF() {
+       return vF.l.getItem(CF) === performance.timeOrigin
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L684-L685` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/157.js#L338) · [Before (L684-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/157.js#L684-L685)

```diff
-       const DC = CC;
-       return "function" === typeof DC.maC && "function" === typeof DC.zaC ? DC : null
+       return !(0, oF.g)(FF.manifest.apiVersion)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L689` → after: `L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/157.js#L342) · [Before (L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/157.js#L689)

```diff
-       return "function" === typeof CC.yi ? CC : null
+       return gF ??= FF.XV((0, KF.shaderPackTextures)()), gF
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L695-L711` → after: `L345-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L345-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/157.js#L345-L347) · [Before (L695-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/157.js#L695-L711)

```diff
-     function uD(CC, DC, lC, oC, aC, PC) {
-       return (0, uC.j)(function(CC, DC, lC, oC, aC, PC) {
-         const AC = (0, jC.i)(CC, DC, (() => CC.yi(lC, oC, aC, PC.indirectHangs, PC.storagePullBreaks, PC.splitPassBreaks, PC.earlySky, PC.instancedTerrain, PC.cellLight, PC.framesAhead, PC.webGpuRestores, PC.bufferCopiesCrash, PC.khrWarmLinks, PC.heldFrames))),
-           {
-             firstVertex: KC
-           } = PC;
-         return void 0 === KC ? AC : AC.then((CC => ((0, SC.d)(lC, KC), CC)))
-       }(CC, DC, lC, oC, aC, PC), wD, `${nC.l.RenderSurfaceUnusable}: the renderer didn't open in ${wD/1e3} s`, SD)
-     }
-     async function jD(CC, DC, lC, oC, aC, PC) {
-       if ("function" !== typeof CC.EAC) throw new Error("this core has no set_renderer");
-       const AC = await uD(DC, xD, lC, aC, oC, PC);
-       try {
-         CC.EAC(AC)
-       } catch (KC) {
-         throw SD(AC), KC
- ... (1 more removed lines; see GitHub link above)
+     function fF(FF, jF) {
+       var pF;
+       return (null === (pF = FF.validation) || void 0 === pF ? void 0 : pF.headerVersion) !== xF(jF)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L715-L776` → after: `L351-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L351-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/157.js#L351-L353) · [Before (L715-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/157.js#L715-L776)

```diff
-       try {
-         CC.free()
-       } catch {}
-     }
-   },
-   38363: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => oC
-     });
-     const oC = {
-       destroy_stage_0: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAK0lEQVQYlWP8//8/IwMewIRPknQFjIyM/wmaYGdn9w9FE7IjYSagiFHsCwCM7A/Ccc+NjAAAAABJRU5ErkJggg==",
-       destroy_stage_1: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAQklEQVQYlYWPMQ4AIAgDOeO7+v9XWScMOGinpjmgYJt4aKQB/ASqKtwASeuGZxrbAEhyRJxe1JJ1debtRIZt6PfmBqYNG36KBWHbAAAAAElFTkSuQmCC",
-       destroy_stage_2: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAARUlEQVQYlYWPwQnAMAwDdaVr2ftPVfWVIBJC9DI6LMvYRpIAjzn1rMaq9wQAbwnd/SWUJNkmb1eVkx07zPK5PaLTu37xA3+wH3UI6vmHAAAAAElFTkSuQmCC",
-       destroy_stage_3: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAASUlEQVQYlW2PwQ3AMAjEfFXXYv+x3A+pSNqT+IBPMlEDkEQ6awdwMaJGzYTfVJUL4GydUFW5AbM5j2o+DrMEcE+g5dKzf/FrDjw47TfQdOS/BAAAAABJRU5ErkJggg==",
-       destroy_stage_4: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAATklEQVQYlYWPsRHDQAzDQF/W4u8/lZEmn5PtwuwkETwqagCSyE97B3AwpEbNNH8A1lpn2wvwN824tqpp6yN2G+dRzaPDhLgPm56peXvzC7EqSTSAXQcxAAAAAElFTkSuQmCC",
-       destroy_stage_5: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAATElEQVQYlW2PwREAMQgCIX1p/1Xd3idmNBN/iotowJJkG+2q2WkARwRD2LUkKTO/m44I7mWVyxDrxIsEvCqg7ZOhAyNx0d3Vrzc7+AM+lEvjLYgPSwAAAABJRU5ErkJggg==",
- ... (46 more removed lines; see GitHub link above)
+       return ZF((async () => {
+         EF(await (0, tF.f)(!0), FF)
+       }))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L780-L4240` → after: `L357-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/157.js#L357-L358) · [Before (L780-L4240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/157.js#L780-L4240)

```diff
-       LC.resolve()
-     }
- 
-     function kC(CC, DC, lC, oC) {
-       if (null === CC) return {
-         errorKind: DC,
-         fingerprint: aC,
-         dedupe: `${DC}|${oC}`
-       };
-       const {
-         fingerprint: PC
-       } = CC.clientErrorKey(DC, lC, oC);
-       return {
-         errorKind: DC,
-         fingerprint: PC,
-         dedupe: PC
- ... (3445 more removed lines; see GitHub link above)
+       return ZF((async () => {
+         vF.j.removeItem(WF.d)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L4365` → after: `L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/157.js#L363) · [Before (L4365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/157.js#L4365)

```diff
-       return "off" !== DC && (null === CC || CC.some((CC => CC.key.strict === ("strict" === DC) && !AC(CC))))
+       mF(FF, jF) ? vF.j.setItem(WF.d, !0) : vF.j.removeItem(WF.d)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/158.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/158.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961)

#### 1. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L4` → after: `L4-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L4-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/158.js#L4-L632) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/158.js#L4)

```diff
-   7872: (CC, DC, lC) => {
+   7960: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       loadPageShaderPackCompiler: () => lj
+     });
+     var HF = {};
+     pF.r(HF), pF.d(HF, {
+       tvF: () => oF,
+       YV: () => vF,
+       default: () => SF,
+       KvF: () => WF,
+       zvF: () => tF,
+       initSync: () => GF,
+       Vq: () => KF,
+       mV: () => zF,
+       CvF: () => CF,
+       qvF: () => qF,
+ ... (613 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L7-L9` → after: `L635-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L635-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/158.js#L635-L637) · [Before (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/158.js#L7-L9)

```diff
-       c: () => xC,
-       d: () => XC,
-       f: () => iC
+       f: () => IF,
+       g: () => YF,
+       k: () => OF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L11-L12` → after: `L639-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L639-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/158.js#L639-L640) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/158.js#L11-L12)

```diff
-     var oC = lC(7874);
-     const aC = 6,
+     var HF = pF(7985);
+     const oF = 8,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L22` → after: `L650-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L650-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/158.js#L650-L656) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/158.js#L22)

```diff
-       QC = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight"];
+       lF = 256,
+       sF = 512,
+       ZF = 1024,
+       yF = 2048,
+       JF = 16384,
+       RF = 32768,
+       DF = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", HF.j, HF.g];
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L27` → after: `L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/158.js#L661) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/158.js#L27)

```diff
-       if (DC <= 0) throw new Error(`"${CC}" is not a shader pack hook function`);
+       if (jF <= 0) throw new Error(`"${FF}" is not a shader pack hook function`);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L34` → after: `L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/158.js#L668) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/158.js#L34)

```diff
-       if (void 0 === DC) throw new Error(`${CC} is not a shader pack hook function id`);
+       if (void 0 === jF) throw new Error(`${FF} is not a shader pack hook function id`);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L56` → after: `L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/158.js#L697) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/158.js#L56)

```diff
-         variantFlags: new Uint8Array(aC),
+         variantFlags: new Uint16Array(oF),
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L64` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/158.js#L705) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/158.js#L64)

```diff
-         DC.variantFlags[CC] = (lC.sceneDepth ? AC : 0) | (lC.movesVertices ? KC : 0) | (lC.sunShadow ? LC : 0) | (lC.airShadow ? vC : 0) | (lC.discards ? bC : 0) | oC("localPosition", cC) | oC("enchantSpeed", hC) | oC("enchantTier", kC), DC.hooks[CC * PC] = rC(lC.hooks.vertex), D … [truncated]
+         jF.variantFlags[FF] = (pF.sceneDepth ? WF : 0) | (pF.movesVertices ? tF : 0) | (pF.sunShadow ? KF : 0) | (pF.airShadow ? zF : 0) | (pF.discards ? CF : 0) | HF("localPosition", qF) | HF("enchantSpeed", gF) | HF("enchantTier", iF) | QF(pF.sky) | (pF.noise ? ZF : 0) | (pF.st … [truncated]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L98` → after: `L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/158.js#L745) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/158.js#L98)

```diff
-   38342: (CC, DC, lC) => {
+   7985: (FF, jF, pF) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L107-L111` → after: `L752-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L752-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/158.js#L752-L754) · [Before (L107-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/158.js#L107-L111)

```diff
-       p: () => LC,
-       r: () => AC,
-       t: () => rC,
-       v: () => kC,
-       x: () => QC
+       m: () => CF,
+       n: () => tF,
+       q: () => KF
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L113-L198` → after: `L756-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L756-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/158.js#L756-L759) · [Before (L113-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/158.js#L113-L198)

```diff
-     const oC = 3,
-       aC = 0,
-       PC = 1,
-       AC = 2,
-       KC = {
-         uniform: 3,
-         Yh: 4,
-         special: 5,
-         volume: 6,
-         sampler: 7,
-         entities: 8,
-         entityGrids: 9
-       },
-       LC = 10,
-       vC = "BloxdPackInputs",
-       bC = "bloxdPackInputs",
- ... (70 more removed lines; see GitHub link above)
+     const HF = ["terrain", "liquid", "model", "sky"],
+       oF = "bloxdSkyLight",
+       vF = "bloxdSky",
+       WF = "bloxdDefaultSkyLight";
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L211` → after: `L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/158.js#L772) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/158.js#L211)

```diff
-       return `${CC.strict?"strict":"allow"}.${CC.program}`
+       return `${FF.strict?"strict":"allow"}.${FF.program}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/159.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/159.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131)

#### 1. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L4-L190` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/159.js#L4) · [Before (L4-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/159.js#L4-L190)

```diff
-   54607: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       compilePagePack: () => vC,
-       prefetchCompiler: () => KC,
-       reconcileHint: () => LC
-     });
-     var oC = lC(7851),
-       aC = lC(7886),
-       PC = lC(7869),
-       AC = lC(7882);
- 
-     function KC() {
-       (0, oC.loadPageShaderPackCompiler)()
-     }
-     async function LC() {
-       const CC = await (0, oC.loadPageShaderPackCompiler)();
- ... (171 more removed lines; see GitHub link above)
+   38291: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L193` → after: `L7-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L7-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/159.js#L7-L11) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/159.js#L193)

```diff
-       i: () => KC
+       g: () => Hj,
+       j: () => rF,
+       n: () => jj,
+       r: () => kF,
+       v: () => PF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L195-L198` → after: `L13-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L13-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/159.js#L13-L313) · [Before (L195-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/159.js#L195-L198)

```diff
-     var oC = lC(7886),
-       aC = lC(7869),
-       PC = lC(143);
-     const AC = 100;
+     var HF = pF(2530),
+       oF = pF(2539),
+       vF = pF(7963),
+       WF = pF(5933),
+       tF = pF(2537),
+       KF = pF(2533);
+     const zF = "bloxd-wasmDownloaded",
+       CF = 12;
+ 
+     function qF(FF) {
+       return FF.pathname.slice(FF.pathname.lastIndexOf("/") + 1)
+     }
+ 
+     function gF() {
+       try {
+         if ("undefined" === typeof localStorage) return null;
+ ... (285 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L201-L216` → after: `L363-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L363-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/159.js#L363-L457) · [Before (L201-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/159.js#L201-L216)

```diff
-       let oC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (lC = navigator.gpu) && void 0 !== lC ? lC : null;
-       const AC = CC.FDC(DC, (0, aC.shaderPackTextures)());
-       if (AC.errors.length > 0) return vC(CC, AC.errors, AC.offInStrict);
-       const KC = await async function(CC) {
-         if (!CC) return null;
-         try {
-           const DC = await (0, PC.z)(CC);
-           return DC ? await DC.requestDevice() : null
-         } catch (DC) {
-           return console.error("Couldn't get a WebGPU device to validate the shader pack.", DC), null
-         }
-       }(oC);
-       if (!KC) return null;
-       let LC = !1;
-       KC.lost.then((() => {
-         LC = !0
+       return null !== WF ? BF(WF, "cold-worker") : BF(await AF(FF, jF, pF), "cold-wasm")
+     }
+ 
+     function BF(FF, jF) {
+       return {
+         __proto__: null,
+         module: FF,
+         path: jF
+       }
+     }
+ 
+     function AF(FF, jF, pF) {
+       return void 0 === dF(FF.name) ? (0, KF.H)(FF.url(), jF, pF) : (0, KF.H)(FF.url(), jF, {
+         ...pF,
+         hideThen: !0,
+         onDownloaded: () => {
+ ... (79 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L218-L243` → after: `L459-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L459-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/159.js#L459-L516) · [Before (L218-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/159.js#L218-L243)

```diff
-       try {
-         const DC = await Promise.all(AC.validationModules.map((DC => async function(CC, DC, lC) {
-           DC.pushErrorScope("validation");
-           const oC = DC.createShaderModule({
-               code: lC.code
-             }),
-             aC = DC.popErrorScope(),
-             {
-               messages: PC
-             } = await oC.getCompilationInfo(),
-             AC = PC.filter((CC => "error" === CC.type)).map((DC => CC.mapValidationMessage(lC, DC))),
-             KC = await aC;
-           KC && 0 === AC.length && AC.push({
-             file: null,
-             line: 0,
-             message: KC.message,
- ... (10 more removed lines; see GitHub link above)
+       return (0, oF.d)(pF)
+     }
+ 
+     function Fj(FF, jF, pF) {
+       cF ??= uF(jF.name === FF.name ? [FF.name] : [FF.name, jF.name]);
+       const vF = (0, HF.I)((async () => {
+         (0, WF.C)(), wF.clear();
+         const pF = pj(FF),
+           HF = jF.name === FF.name ? pF : pj(jF);
+         for (const {
+             cancel: FF
+           }
+           of SF.values()) FF.abort();
+         SF.clear(), await (0, oF.d)([pF, HF]);
+         const vF = await pF,
+           tF = await HF;
+ ... (42 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L246-L268` → after: `L519-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L519-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/159.js#L519-L558) · [Before (L246-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/159.js#L246-L268)

```diff
-       var lC;
-       if (!(0, oC.shaderPackNeedsCheck)(CC, DC) || (0, oC.isOtherApiVersion)(CC)) return CC;
-       const aC = await KC(DC, (0, oC.storedShaderPackFiles)(CC));
-       if (!aC) return CC;
-       const PC = !1 === (null === (lC = CC.validation) || void 0 === lC ? void 0 : lC.ok) && !CC.validation.fromRecheck,
-         AC = {
-           ...CC,
-           validation: PC ? aC : {
-             ...aC,
-             fromRecheck: !0
-           }
-         };
-       return await (0, oC.replaceShaderPack)(CC, AC, DC) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), AC
-     }
- 
-     function vC(CC, DC, lC) {
- ... (7 more removed lines; see GitHub link above)
+       const {
+         module: pF
+       } = await oj(FF, {
+         retries: jF
+       });
+       return pF
+     }
+     async function oj(FF) {
+       let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       return await nF(FF, (0, vF.e)(FF.name), jF)
+     }
+   },
+   7963: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => WF
+     });
+ ... (24 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/160.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/160.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/160.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/160.js#L4)

```diff
-   7918: (CC, DC, lC) => {
+   35854: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/160.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/160.js#L6)

```diff
-       encodeBinaryMessageWithMetricsCookies: () => aC
+       c: () => tF,
+       d: () => WF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L8` → after: `L9-L4087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L9-L4087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/160.js#L9-L4087) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/160.js#L8)

```diff
-     var oC = lC(2656);
+     var HF = pF(264),
+       oF = pF(117),
+       vF = pF(35862);
+ 
+     function WF() {
+       var FF, jF, pF;
+       return null !== (FF = (0, HF.l)(null !== (jF = null === (pF = (0, oF.n)()) || void 0 === pF ? void 0 : pF.renderer) && void 0 !== jF ? jF : null, (0, oF.l)())) && void 0 !== FF ? FF : "unknown"
+     }
+ 
+     function tF(FF, jF, pF, HF, oF) {
+       const WF = null === jF ? "untimed" : `${Math.round(jF)} ms`;
+       return `frames stalled, ${pF}, gpu ${(0,vF.d)(oF)}, blocking ${WF}, drawn ${Math.round(FF)} ms apart, timers ${HF.timers}, timer gap ${Math.round(HF.longestGapMs)} ms`
+     }
+   },
+   38610: (FF, jF, pF) => {
+     pF.d(jF, {
+ ... (4063 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L11` → after: `L4090-L4450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R4090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L4090-L4450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/160.js#L4090-L4450) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/160.js#L11)

```diff
-       return oC.l.toBuffer(CC)
+       return FF.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
+     }
+     let tF = null;
+ 
+     function KF() {
+       if (null === tF) try {
+         FF = (0, HF.getBrowserName)(), jF = (0, HF.getBrowserVersion)(), pF = (0, HF.getOperatingSystem)(), oF = (0, HF.getOperatingSystemVersion)(), tF = `${FF.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===jF?"unknown":WF(jF)}-${pF}${void 0===oF?"":`_${WF(oF)}`}`
+       } catch (vF) {
+         console.warn("The user agent couldn't be read for its browser code", vF), tF = "unknown"
+       }
+       var FF, jF, pF, oF;
+       return tF
+     }
+ 
+     function zF() {
+       let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
+ ... (345 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/161.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/161.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L4` → after: `L4-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L4-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/161.js#L4-L274) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/161.js#L4)

```diff
-   7940: (CC, DC, lC) => {
+   7979: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => mF,
+       f: () => IF,
+       g: () => YF,
+       k: () => OF
+     });
+     var HF = pF(7985);
+     const oF = 8,
+       vF = 3,
+       WF = 1,
+       tF = 2,
+       KF = 4,
+       zF = 8,
+       CF = 16,
+       qF = 32,
+ ... (255 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L6-L8` → after: `L276-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L276-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/161.js#L276-L300) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/161.js#L6-L8)

```diff
-       BloxdDiscordSDK: () => yC,
-       DiscordLoginCancelledError: () => rC,
-       discordPopupTimeoutMs: () => QC
+       SHADER_PACK_INPUTS_BINDING: () => vF.c,
+       SHADER_PACK_INPUTS_GROUP: () => vF.e,
+       SHADER_PACK_INPUTS_SIZE: () => vF.f,
+       SHADER_PACK_INPUTS_VAR: () => vF.i,
+       SHADER_PACK_MODES: () => vF.l,
+       SHADER_PACK_NOISE_BINDINGS: () => vF.m,
+       SHADER_PACK_NOISE_SIZE: () => vF.p,
+       SHADER_PACK_PROGRAMS: () => HF.d,
+       SHADER_PACK_SCENE_DEPTH_BINDING: () => vF.q,
+       SHADER_PACK_SKY_BINDINGS: () => vF.t,
+       SHADER_PACK_SUN_SHADOW_BINDINGS: () => vF.v,
+       SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => vF.x,
+       SHADER_PACK_TEXTURES_BINDING: () => vF.A,
+       SKY_ACCESSOR: () => HF.e,
+       SKY_DEFAULT_ACCESSOR: () => HF.g,
+       SKY_HOOK: () => HF.j,
+ ... (9 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L10-L145` → after: `L302-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L302-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/161.js#L302-L304) · [Before (L10-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/161.js#L10-L145)

```diff
-     var oC = lC(191),
-       aC = lC(1361),
-       PC = lC(1237),
-       AC = lC(1251),
-       KC = lC.n(AC),
-       LC = lC(1321),
-       vC = lC(46),
-       bC = lC(702),
-       cC = lC(2105),
-       hC = lC(1607),
-       kC = lC(1323);
-     const QC = 6e5;
-     class rC extends Error {
-       constructor() {
-         super(...arguments), this.name = PC.discordLoginCancelledErrorName
-       }
- ... (120 more removed lines; see GitHub link above)
+     var HF = pF(7985),
+       oF = pF(7979),
+       vF = pF(38628)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/162.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/162.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567)

#### 1. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/162.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/162.js#L2)

```diff
- export const ids = [162];
+ export const ids = [162, 163];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L4` → after: `L4-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L4-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/162.js#L4-L84) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/162.js#L4)

```diff
-   7945: (CC, DC, lC) => {
+   43271: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => qF,
+       installListedShaderPack: () => CF
+     });
+     var HF = pF(7917),
+       oF = pF(4112),
+       vF = pF(1324),
+       WF = pF(7960),
+       tF = pF(4103),
+       KF = pF(7993),
+       zF = pF(7989);
+     async function CF(FF) {
+       const jF = await (0, WF.loadPageShaderPackCompiler)();
+       if (null === jF) return {
+         kind: "failed",
+ ... (65 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L6` → after: `L86-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L86-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/162.js#L86-L104) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/162.js#L6)

```diff
-       BloxdFirebaseSdk: () => hC
+       forgetOwnShaderPack: () => hF,
+       forgetShaderPackActiveHint: () => VF,
+       isOtherApiVersion: () => LF,
+       isShaderPackActive: () => mF,
+       isShaderPackChangePending: () => TF,
+       loadOwnShaderPack: () => DF,
+       markShaderPackChangePending: () => MF,
+       pageShaderPackValidationVersion: () => xF,
+       reconcileStoredShaderPackHint: () => aF,
+       removeShaderPack: () => QF,
+       replaceShaderPack: () => OF,
+       restoreOwnShaderPack: () => RF,
+       saveShaderPack: () => yF,
+       saveShaderPackIfNone: () => bF,
+       shaderPackNeedsCheck: () => fF,
+       storedPackOutcome: () => IF,
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L8-L26` → after: `L106-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L106-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/162.js#L106-L281) · [Before (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/162.js#L8-L26)

```diff
-     var oC = lC(1301),
-       aC = lC(4178),
-       PC = lC(137),
-       AC = lC(125),
-       KC = lC(1941),
-       LC = lC(2350);
-     const vC = {
-       apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
-       authDomain: "bloxd-ee1aa.firebaseapp.com",
-       projectId: "bloxd-ee1aa",
-       storageBucket: "bloxd-ee1aa.appspot.com",
-       messagingSenderId: "758847442742",
-       appId: "1:758847442742:web:7bb74eb261641e30f02d97"
-     };
-     var bC = lC(2033),
-       cC = lC(1974);
- ... (3 more removed lines; see GitHub link above)
+     var HF = pF(4112),
+       oF = pF(4103),
+       vF = pF(29),
+       WF = pF(813),
+       tF = pF(4123),
+       KF = pF(4129),
+       zF = pF(807);
+     const CF = "shaderPackChangePending",
+       qF = "shaderPackOwn";
+     let gF = null;
+ 
+     function iF(FF, jF, pF) {
+       return {
+         manifest: FF.manifest,
+         files: (0, HF.u)(FF.files),
+         validation: jF,
+ ... (160 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L28` → after: `L283-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/162.js#L283-L284) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/162.js#L28)

```diff
-           return await hC.setupInternal()
+           const jF = await (0, vF.D)(FF);
+           return jF ? await jF.requestDevice() : null
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L30` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/162.js#L286) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/162.js#L30)

```diff
-           return console.error("Failed to setup Firebase SDK:", CC), null
+           return console.error("Couldn't get a WebGPU device to validate the shader pack.", jF), null
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L32-L37` → after: `L288-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L288-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/162.js#L288-L329) · [Before (L32-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/162.js#L32-L37)

```diff
-       }
-       static async setupInternal() {
-         const CC = await Promise.all([lC.e(310), lC.e(309)]).then((() => lC(43029))),
-           DC = await Promise.all([lC.e(310), lC.e(311)]).then((() => lC(43054))),
-           kC = await Promise.all([lC.e(310), lC.e(312)]).then((() => lC(43056))),
-           QC = CC.initializeApp({
+       }(HF);
+       if (!tF) return null;
+       let KF = !1;
+       tF.lost.then((() => {
+         KF = !0
+       }));
+       try {
+         const jF = await Promise.all(WF.validationModules.map((jF => async function(FF, jF, pF) {
+           jF.pushErrorScope("validation");
+           const HF = jF.createShaderModule({
+               code: pF.code
+             }),
+             oF = jF.popErrorScope(),
+             {
+               messages: vF
+             } = await HF.getCompilationInfo(),
+ ... (26 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L39-L66` → after: `L331-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L331-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/162.js#L331-L332) · [Before (L39-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/162.js#L39-L66)

```diff
-             measurementId: aC.bloxdGa4MeasurementId
-           });
-         (0, aC.setUpGtag)(), window.gtag("config", aC.bloxdGa4MeasurementId), (0, aC.markBloxdGa4Configured)(), window.gtag("config", "AW-16469618203");
-         const rC = DC.getAnalytics(QC),
-           yC = {
-             portal: PC.currentUrl.getSearchParam("portal") || "root",
-             loggedIn: !1
-           };
-         DC.setUserProperties(rC, yC);
-         const iC = kC.initializeAuth(QC, {
-           persistence: [kC.indexedDBLocalPersistence, kC.browserLocalPersistence, kC.browserSessionPersistence],
-           popupRedirectResolver: (0, AC.isMobileApp)() ? void 0 : kC.browserPopupRedirectResolver
-         });
-         kC.useDeviceLanguage(iC);
-         const XC = new kC.GoogleAuthProvider;
-         XC.setCustomParameters({
- ... (12 more removed lines; see GitHub link above)
+             fromRecheck: !0
+           }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L68-L160` → after: `L334-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L334-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/162.js#L334-L343) · [Before (L68-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/162.js#L68-L160)

```diff
-         window.gtag("set", {
-           cookie_flags: "SameSite=None;Secure"
-         }), await new Promise((CC => {
-           const DC = kC.onIdTokenChanged(iC, (lC => {
-             DC(), CC()
-           }))
-         }));
-         class nC extends hC {
-           setUserProperties(CC) {
-             DC.setUserProperties(rC, CC)
-           }
-           onIdTokenChanged(CC) {
-             kC.onIdTokenChanged(iC, CC)
-           }
-           canSignIn() {
-             return !0
- ... (77 more removed lines; see GitHub link above)
+       return await (0, HF.replaceShaderPack)(FF, WF, jF) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), WF
+     }
+ 
+     function zF(FF, jF, pF) {
+       return {
+         headerVersion: (0, HF.pageShaderPackValidationVersion)(FF),
+         ok: 0 === jF.length,
+         errors: jF.slice(0, WF),
+         moreErrors: Math.max(0, jF.length - WF),
+         offInStrict: pF
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/163.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/163.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/163.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/163.js#L4)

```diff
-   7954: (CC, DC, lC) => {
+   7993: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L6` → after: `L6-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L6-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/163.js#L6-L24) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/163.js#L6)

```diff
-       BloxdDiscordActivitySdk: () => RC
+       forgetOwnShaderPack: () => hF,
+       forgetShaderPackActiveHint: () => VF,
+       isOtherApiVersion: () => LF,
+       isShaderPackActive: () => mF,
+       isShaderPackChangePending: () => TF,
+       loadOwnShaderPack: () => DF,
+       markShaderPackChangePending: () => MF,
+       pageShaderPackValidationVersion: () => xF,
+       reconcileStoredShaderPackHint: () => aF,
+       removeShaderPack: () => QF,
+       replaceShaderPack: () => OF,
+       restoreOwnShaderPack: () => RF,
+       saveShaderPack: () => yF,
+       saveShaderPackIfNone: () => bF,
+       shaderPackNeedsCheck: () => fF,
+       storedPackOutcome: () => IF,
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L8-L134` → after: `L26-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L26-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/163.js#L26-L43) · [Before (L8-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/163.js#L8-L134)

```diff
-     var oC = lC(7960),
-       aC = lC(1361),
-       PC = lC(1312),
-       AC = lC(702),
-       KC = lC(1386),
-       LC = lC(2004),
-       vC = lC(1541),
-       bC = lC(907),
-       cC = lC(22),
-       hC = lC(1323),
-       kC = lC(3466),
-       QC = function(CC) {
-         return CC.APPLICATION_COMMANDS = "applications.commands", CC.IDENTIFY = "identify", CC.EMAIL = "email", CC.GUILDS = "guilds", CC.READ_DM_CHANNELS = "dm_channels.read", CC.WRITE_ACTIVITIES = "rpc.activities.write", CC
-       }(QC || {}),
-       rC = function(CC) {
-         return CC[CC.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", CC[CC.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", CC[CC.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", CC[CC.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", CC[CC.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", CC[CC.RATELIMITE … [truncated]
- ... (111 more removed lines; see GitHub link above)
+     var HF = pF(4112),
+       oF = pF(4103),
+       vF = pF(29),
+       WF = pF(813),
+       tF = pF(4123),
+       KF = pF(4129),
+       zF = pF(807);
+     const CF = "shaderPackChangePending",
+       qF = "shaderPackOwn";
+     let gF = null;
+ 
+     function iF(FF, jF, pF) {
+       return {
+         manifest: FF.manifest,
+         files: (0, HF.u)(FF.files),
+         validation: jF,
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L137` → after: `L46-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L46-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/163.js#L46-L79) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/163.js#L137)

```diff
-       async getGameVerbAndTitle(CC) {
+     }
+ 
+     function lF(FF) {
+       return Object.keys(FF.files).map((jF => ({
+         path: jF,
+         source: FF.files[jF]
+       })))
+     }
+     let sF = Promise.resolve();
+ 
+     function ZF(FF) {
+       const jF = sF.then(FF);
+       return sF = jF.catch((() => {})), jF
+     }
+ 
+     function yF(FF, jF) {
+ ... (18 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L139-L154` → after: `L81-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L81-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/163.js#L81-L145) · [Before (L139-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/163.js#L139-L154)

```diff
-         const lC = "Playing";
-         if ((0, AC.O)(CC)) return {
-           verb: lC,
-           title: "Bloxd"
-         };
-         const oC = (0, bC.h)(CC);
-         var aC;
-         if (null !== oC) return {
-           verb: null !== (aC = XC[CC]) && void 0 !== aC ? aC : iC[oC.type],
-           title: await (0, PC.B)(KC.d.ENGLISH, oC.title)
-         };
-         const LC = await (0, kC.c)(CC);
-         return {
-           verb: null !== (DC = LC && iC[LC.gameCategory]) && void 0 !== DC ? DC : lC,
-           title: (null === LC || void 0 === LC ? void 0 : LC.name) || "a Custom World"
-         }
+         const pF = null !== (jF = await vF.f.getItem(qF)) && void 0 !== jF ? jF : null;
+         return null !== pF && await YF(pF, FF) ? (await vF.f.removeItem(qF), (0, zF.p)(), pF) : null
+       }))
+     }
+     async function DF() {
+       var FF;
+       return null !== (FF = await vF.f.getItem(qF)) && void 0 !== FF ? FF : null
+     }
+ 
+     function hF() {
+       return ZF((async () => {
+         await vF.f.removeItem(qF)
+       }))
+     }
+ 
+     function bF(FF, jF) {
+ ... (49 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L156-L272` → after: `L147-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L147-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/163.js#L147-L183) · [Before (L156-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/163.js#L156-L272)

```diff
-       getCurrentChannelType() {
-         const {
-           channelId: CC,
-           guildId: DC
-         } = this.getCurrentChannelAndGuild();
-         return null !== DC ? aC.e.GUILD : null !== CC ? aC.e.DM : null
-       }
-       getRequiredScopeForCurrentChannel() {
-         const CC = this.getCurrentChannelType(),
-           DC = [QC.APPLICATION_COMMANDS, QC.IDENTIFY, QC.EMAIL, QC.GUILDS, QC.WRITE_ACTIVITIES];
-         switch (CC) {
-           case aC.e.DM:
-           case aC.e.GUILD:
-             return [...DC];
-           default:
-             throw new Error(`Unknown Discord channel type: ${CC}`)
- ... (101 more removed lines; see GitHub link above)
+     }
+ 
+     function MF() {
+       vF.l.setItem(CF, performance.timeOrigin)
+     }
+ 
+     function TF() {
+       return vF.l.getItem(CF) === performance.timeOrigin
+     }
+ 
+     function LF(FF) {
+       return !(0, oF.g)(FF.manifest.apiVersion)
+     }
+ 
+     function xF(FF) {
+       return gF ??= FF.XV((0, KF.shaderPackTextures)()), gF
+ ... (21 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/164.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/164.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/164.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/164.js#L4)

```diff
-   7960: (CC, DC, lC) => {
+   8010: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/164.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/164.js#L6-L7)

```diff
-       c: () => AP,
-       e: () => Il
+       encodeBinaryMessageWithMetricsCookies: () => oF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L9-L1605` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/164.js#L8) · [Before (L9-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/164.js#L9-L1605)

```diff
-     var oC = {};
-     lC.r(oC), lC.d(oC, {
-       d: () => ao,
-       f: () => Ko,
-       e: () => Ao,
-       g: () => gl,
-       k: () => Gl,
-       n: () => Zo,
-       p: () => Nl,
-       q: () => Mo,
-       r: () => wo,
-       v: () => To,
-       y: () => zl,
-       z: () => jo,
-       B: () => so,
-       E: () => Uo,
- ... (1581 more removed lines; see GitHub link above)
+     var HF = pF(2614);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L1608-L3832` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/164.js#L11) · [Before (L1608-L3832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/164.js#L1608-L3832)

```diff
-       if (CC instanceof oD) {
-         const DC = {};
-         for (const lC in CC.shape) {
-           const oC = CC.shape[lC];
-           DC[lC] = xD.create(lD(oC))
-         }
-         return new oD({
-           ...CC._def,
-           shape: () => DC
-         })
-       }
-       return CC instanceof DD ? new DD({
-         ...CC._def,
-         type: lD(CC.element)
-       }) : CC instanceof xD ? xD.create(lD(CC.unwrap())) : CC instanceof nD ? nD.create(lD(CC.unwrap())) : CC instanceof vD ? vD.create(CC.items.map((CC => lD(CC)))) : CC
-     }
- ... (2209 more removed lines; see GitHub link above)
+       return HF.m.toBuffer(FF)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/165.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/165.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/165.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/165.js#L4)

```diff
-   7968: (CC, DC, lC) => {
+   8030: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/165.js#L6-L8) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/165.js#L6-L7)

```diff
-       BloxdMsnAccountSdk: () => cC,
-       MsnSdkAdaptor: () => rC
+       BloxdDiscordSDK: () => ZF,
+       DiscordLoginCancelledError: () => sF,
+       discordPopupTimeoutMs: () => lF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L9-L21` → after: `L10-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L10-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/165.js#L10-L25) · [Before (L9-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/165.js#L9-L21)

```diff
-     var oC = lC(1532),
-       aC = lC(1290),
-       PC = lC(5014),
-       AC = lC(702),
-       KC = lC(1988);
-     const LC = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
-     let vC = null;
- 
-     function bC() {
-       return vC ??= async function() {
-         await (0, aC.b)(LC, {}, !1);
-         for (let CC = 0; CC < 50 && !window.$msstart; CC++) await (0, AC.Y)(100)
-       }(), vC
+     var HF = pF(147),
+       oF = pF(1354),
+       vF = pF(1252),
+       WF = pF(1267),
+       tF = pF.n(WF),
+       KF = pF(1324),
+       zF = pF(29),
+       CF = pF(654),
+       qF = pF(2113),
+       gF = pF(1571),
+       iF = pF(1329);
+     const lF = 6e5;
+     class sF extends Error {
+       constructor() {
+         super(...arguments), this.name = vF.discordLoginCancelledErrorName
+       }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L24-L26` → after: `L28-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L28-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/165.js#L28-L112) · [Before (L24-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/165.js#L24-L26)

```diff
-       constructor() {}
-       static async setup() {
-         if (null !== (0, KC.c)()) return new cC;
+       constructor() {
+         this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirect … [truncated]
+         const FF = new URL(this.discordRedirectUrl).origin;
+         window.addEventListener("message", (jF => {
+           var pF;
+           if (jF.origin !== FF || "oauth_authentication_discord" !== (null === (pF = jF.data) || void 0 === pF ? void 0 : pF.type)) return;
+           if ("string" !== typeof jF.data.code || !jF.data.code) return void this.failPopup(new sF("Discord authentication was cancelled on Discord"));
+           const HF = this.popupWindowPromiseResolve;
+           this.resetPopupState(), null === HF || void 0 === HF || HF(jF.data.code)
+         }))
+       }
+       resetPopupState() {
+         null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseRe … [truncated]
+       }
+       failPopup(FF) {
+         var jF;
+ ... (69 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L28-L30` → after: `L114-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L114-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/165.js#L114-L128) · [Before (L28-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/165.js#L28-L30)

```diff
-           await Promise.race([bC(), (0, AC.Y)(1e4).then((() => {
-             throw new Error("Not loaded after 10000ms")
-           }))])
+           const HF = await tF()((async () => {
+             try {
+               return await (0, vF.postJsonWithMetricsCookiesAndJsonResponse)(`${KF.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
+                 refreshToken: jF
+               }, {
+                 retries: 0
+               }, FF.getMetricsCookies())
+             } catch (pF) {
+               if (yF(pF)) throw new(tF().AbortError)(pF);
+               (0, qF.j)(pF)
+             }
+           }), {
+             retries: 3
+           });
+           pF = HF.accessToken, zF.b.setItem(this.bloxdDiscordRefreshTokenKey, HF.refreshToken)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L32` → after: `L130-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L130-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/165.js#L130-L132) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/165.js#L32)

```diff
-           return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", CC), null
+           if (yF(HF)) return zF.b.removeItem(this.bloxdDiscordRefreshTokenKey), null;
+           if ((0, qF.g)(HF)) throw HF;
+           return console.error("Failed to refresh Discord access token:", HF), null
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L34-L44` → after: `L134-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/165.js#L134-L135) · [Before (L34-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/165.js#L34-L44)

```diff
-         return window.$msstart ? new cC : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
-       }
-       async getSignedInUser() {
-         const CC = (0, KC.c)();
-         if (null !== CC) return CC;
-         try {
-           return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, AC.Y)(1e4).then((() => {
-             throw new Error("No answer after 10000ms")
-           }))])
-         } catch (DC) {
-           return "USER_NOT_CONSENTED" !== (null === DC || void 0 === DC ? void 0 : DC.code) && console.error("Failed to get the signed-in MSN Play player:", DC), null
+         return {
+           accessToken: pF
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L47-L182` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/165.js#L138-L139) · [Before (L47-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/165.js#L47-L182)

```diff
-       async signIn() {
-         var CC;
-         return null !== (CC = (0, KC.c)()) && void 0 !== CC ? CC : await window.$msstart.signInAsync()
-       }
-     }
-     const hC = 20,
-       kC = {
-         top: [{
-           width: 970,
-           height: 250
-         }, {
-           width: 728,
-           height: 90
-         }, {
-           width: 320,
-           height: 50
- ... (120 more removed lines; see GitHub link above)
+       signOut() {
+         this.failPopup(new sF("Signed out of Discord during login")), zF.b.removeItem(this.bloxdDiscordRefreshTokenKey)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L187-L209` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/165.js#L144) · [Before (L187-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/165.js#L187-L209)

```diff
-       let DC, lC;
-       switch (CC.placement) {
-         case "top":
-           DC = (window.innerWidth - CC.width) / 2, lC = hC;
-           break;
-         case "right":
-           DC = window.innerWidth - CC.width - hC, lC = window.innerHeight / 2 - CC.height / 2 - 10;
-           break;
-         case "left":
-           DC = hC, lC = window.innerHeight / 2 - CC.height / 2 - 10
-       }
-       return {
-         x1: DC,
-         y1: lC,
-         x2: DC + CC.width,
-         y2: lC + CC.height
- ... (7 more removed lines; see GitHub link above)
+       return FF instanceof HF.e && 435 === FF.httpCode
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/166.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/166.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172)

#### 1. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L4` → after: `L4-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/166.js#L4-L23) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/166.js#L4)

```diff
-   7971: (CC, DC, lC) => {
+   8041: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => WF,
+       i: () => tF
+     });
+     var HF = pF(84);
+     const oF = "AW-16469618203",
+       vF = !(0, HF.isMobileApp)();
+ 
+     function WF() {
+       vF && window.gtag("config", oF)
+     }
+ 
+     function tF() {
+       vF && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${oF}/ipUBCJKWoJUZEJvcqa09`
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L6` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/166.js#L25) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/166.js#L6)

```diff
-       GameDistributionSdkAdaptor: () => PC
+       BloxdFirebaseSdk: () => iF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L8-L12` → after: `L27-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L27-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/166.js#L27-L51) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/166.js#L8-L12)

```diff
-     var oC = lC(1532),
-       aC = lC(1290);
-     class PC extends oC.c {
-       constructor(CC) {
-         super(), this.setOnEndCb = CC, this.name = "gamedistribution"
+     var HF = pF(1307),
+       oF = pF(4240),
+       vF = pF(8041),
+       WF = pF(95),
+       tF = pF(84),
+       KF = pF(1937),
+       zF = pF(2317);
+     const CF = {
+       apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+       authDomain: "bloxd-ee1aa.firebaseapp.com",
+       projectId: "bloxd-ee1aa",
+       storageBucket: "bloxd-ee1aa.appspot.com",
+       messagingSenderId: "758847442742",
+       appId: "1:758847442742:web:7bb74eb261641e30f02d97"
+     };
+     var qF = pF(2038),
+ ... (9 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L14-L46` → after: `L53-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L53-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/166.js#L53-L147) · [Before (L14-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/166.js#L14-L46)

```diff
-       static async setup() {
-         let CC;
-         let DC;
-         return window.GD_OPTIONS = {
-           gameId: "b35b336d21654aa5a378480d13ed7225",
-           onEvent: lC => {
-             const oC = () => {
-               DC && (window.adCompleteSoResume(), DC = !1), CC && (CC(), CC = null)
-             };
-             switch (lC.name) {
-               case "SDK_GAME_START":
-                 console.log("Gamedis SDK_GAME_START"), DC = !1, CC ? (CC(), CC = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
-                 break;
-               case "SDK_GAME_PAUSE":
-                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
-                   preventMovement: !0
- ... (17 more removed lines; see GitHub link above)
+       static async setupInternal() {
+         const FF = await Promise.all([pF.e(316), pF.e(315)]).then((() => pF(43279))),
+           jF = await Promise.all([pF.e(316), pF.e(317)]).then((() => pF(43308))),
+           lF = await Promise.all([pF.e(316), pF.e(318)]).then((() => pF(43310))),
+           sF = FF.initializeApp({
+             ...CF,
+             measurementId: oF.bloxdGa4MeasurementId
+           });
+         (0, oF.setUpGtag)(), window.gtag("config", oF.bloxdGa4MeasurementId), (0, oF.markBloxdGa4Configured)(), (0, vF.e)();
+         const ZF = jF.getAnalytics(sF),
+           yF = {
+             portal: WF.currentUrl.getSearchParam("portal") || "root",
+             loggedIn: !1
+           };
+         jF.setUserProperties(ZF, yF);
+         const JF = lF.initializeAuth(sF, {
+ ... (79 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L49-L64` → after: `L150-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L150-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/166.js#L150-L180) · [Before (L49-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/166.js#L49-L64)

```diff
-         }, await (0, aC.b)("https://html5.api.gamedistribution.com/main.min.js", {
-           id: "gamedistribution-jssdk"
-         }), new PC((DC => {
-           CC = DC
-         }))
-       }
-       playVideoAd(CC, DC) {
-         this.setOnEndCb(CC), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
-       }
-       willRequestBanner() {
-         return void 0 !== window.gdsdk.AdType.Display
-       }
-       renderBanner(CC) {
-         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(CC.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, CC.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
-           containerId: CC.divId
-         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((CC => console.info(CC)))) : console.error("window.gdsdk.AdType.Display is undefined")
+           async getCurrentUser(FF) {
+             const jF = JF.currentUser;
+             if (jF) {
+               const {
+                 signInProvider: pF
+               } = await jF.getIdTokenResult(!1);
+               if (pF === HF.h[FF]) return jF
+             }
+             const pF = (0, zF.d)(FF);
+             if (null === pF) return null;
+             try {
+               return await YF(pF, "getCurrentUser")
+             } catch (oF) {
+               return console.error(`Failed to get the current ${FF} user from the app:`, oF), null
+             }
+           }
+ ... (15 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/167.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/167.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73)

#### 1. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/167.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/167.js#L4)

```diff
-   7979: (CC, DC, lC) => {
+   8044: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/167.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/167.js#L6)

```diff
-       CoolMathGamesSdkAdaptor: () => PC
+       BloxdDiscordActivitySdk: () => RF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L8-L24` → after: `L8-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L8-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/167.js#L8-L68) · [Before (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/167.js#L8-L24)

```diff
-     var oC = lC(1532),
-       aC = lC(1290);
-     class PC extends oC.c {
-       constructor() {
-         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
-           console.error("adBreakStartCallback not set")
-         }, this.adBreakCompleteCallback = () => {
-           console.error("adBreakCompleteCallback not set")
-         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
-       }
-       doAdBreakStart() {
-         this.adBreakStartCallback();
-         const CC = document.getElementsByClassName("ads-popup");
-         for (const DC of CC) DC instanceof HTMLElement && (DC.style.position = "fixed")
-       }
-       doAdBreakComplete() {
- ... (1 more removed lines; see GitHub link above)
+     var HF = pF(8049),
+       oF = pF(1354),
+       vF = pF(1314),
+       WF = pF(654),
+       tF = pF(1389),
+       KF = pF(2007),
+       zF = pF(1518),
+       CF = pF(930),
+       qF = pF(20),
+       gF = pF(1329),
+       iF = pF(3442),
+       lF = function(FF) {
+         return FF.APPLICATION_COMMANDS = "applications.commands", FF.IDENTIFY = "identify", FF.EMAIL = "email", FF.GUILDS = "guilds", FF.READ_DM_CHANNELS = "dm_channels.read", FF.WRITE_ACTIVITIES = "rpc.activities.write", FF
+       }(lF || {}),
+       sF = function(FF) {
+         return FF[FF.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", FF[FF.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", FF[FF.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", FF[FF.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", FF[FF.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", FF[FF.RATELIMITE … [truncated]
+ ... (45 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L27-L38` → after: `L71-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L71-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/167.js#L71-L76) · [Before (L27-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/167.js#L27-L38)

```diff
-         return await (0, aC.b)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, aC.b)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new PC
-       }
-       playVideoAd(CC, DC) {
-         this.adBreakStartCallback = () => {
-           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
-             preventMovement: !0
-           })
-         }, this.adBreakCompleteCallback = () => {
-           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), CC()
-         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
-       }
-       onGameplayStart() {
+         console.log("Setting up Discord SDK with client id", gF.b.discordClientID);
+         const FF = new HF.d(gF.b.discordClientID);
+         let jF = !1;
+         setTimeout((() => {
+           jF || (console.warn("Discord SDK took too long to initialize"), (0, KF.reloadBloxd)())
+         }), 15e3), await FF.ready(), jF = !0;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L40-L46` → after: `L78-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L78-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/167.js#L78-L214) · [Before (L40-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/167.js#L40-L46)

```diff
-           window.parent.cmgGameEvent("start")
-         } catch {
-           console.log("Couldn't access cmgGameEvent on parent")
-         }
-       }
-       onGameplayStop() {}
-       onGameEntered() {
+           const {
+             enabled: jF
+           } = await FF.commands.encourageHardwareAcceleration();
+           jF || console.warn("Hardware acceleration not enabled in the Discord client")
+         } catch (oF) {
+           console.error("Failed to encourage hardware acceleration in the Discord client", oF)
+         }
+         const pF = new RF(FF);
+         return pF.isMobilePlatform() && (pF.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
+           pF.applyDiscordSafeAreaNotch()
+         }))), pF
+       }
+       async updateActivityDescription(FF) {
+         const jF = ++this.activityUpdateId;
+         let pF, HF;
+         switch (FF) {
+ ... (121 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L48-L53` → after: `L216-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L216-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/167.js#L216-L272) · [Before (L48-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/167.js#L48-L53)

```diff
-           window.parent.cmgGameEvent("start")
-         } catch {
-           console.log("Couldn't access cmgGameEvent on parent")
-         }
-       }
-       onGameExited() {}
+           const {
+             locale: FF
+           } = await this.discordSdk.commands.userSettingsGetLocale();
+           return FF
+         } catch (FF) {
+           return console.error("Failed to get user locale from Discord:", FF.stack), null
+         }
+       }
+       async getChannelName(FF) {
+         return this.discordSdk.commands.getChannel({
+           channel_id: FF
+         }).then((FF => FF.name)).catch((FF => "Your Current Discord Chat"))
+       }
+       async getDiscordContextFromChannelId(FF) {
+         const jF = await this.getChannelName(FF);
+         return oF.l.from({
+ ... (41 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/168.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/168.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L4` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/168.js#L4-L9) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/168.js#L4)

```diff
-   7986: (CC, DC, lC) => {
+   8049: (FF, jF, pF) => {
+     pF.d(jF, {
+       d: () => tv,
+       g: () => ap
+     });
+     var HF = {};
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L6` → after: `L11-L4793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L11-L4793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/168.js#L11-L4793) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/168.js#L6)

```diff
-       AdMobSdkAdaptor: () => wC
+       d: () => oH,
+       j: () => tH,
+       g: () => WH,
+       l: () => rp,
+       p: () => cp,
+       t: () => MH,
+       u: () => Np,
+       x: () => xH,
+       y: () => OH,
+       A: () => LH,
+       B: () => kp,
+       D: () => XH,
+       F: () => IH,
+       H: () => TH,
+       K: () => Pp,
+       I: () => pH,
+ ... (4767 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L8-L15` → after: `L4795-L4804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R4795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L4795-L4804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/168.js#L4795-L4804) · [Before (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/168.js#L8-L15)

```diff
-     var oC = lC(1532),
-       aC = lC(22),
-       PC = lC(1941),
-       AC = lC(1974),
-       KC = lC(216),
-       LC = lC(1731),
-       vC = lC(1744),
-       bC = lC(1735);
+     const zo = uj({
+         code: aj(),
+         message: fj().optional()
+       }),
+       Co = uj({
+         evt: fj().nullable(),
+         nonce: fj().nullable(),
+         data: Gj().nullable(),
+         cmd: fj()
+       }).passthrough();
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L17-L26` → after: `L4806-L4814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R4806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L4806-L4814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/168.js#L4806-L4814) · [Before (L17-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/168.js#L17-L26)

```diff
-     function cC(CC, DC, lC) {
-       try {
-         (0, vC.n)({
-           type: "milestone",
-           milestone: CC,
-           durationMs: (0, bC.d)(DC, KC.$),
-           ...void 0 !== lC && {
-             elementValue: lC
-           },
-           ...(0, LC.b)()
+     function qo(FF) {
+       const jF = Co.parse(FF);
+       return null != jF.evt ? jF.evt === fH ? EH.parse(jF) : function(FF) {
+         const jF = FF.evt;
+         if (!(jF in aH)) throw new Error(`Unrecognized event type ${FF.evt}`);
+         return BH[jF].payload.parse(FF)
+       }(nH.parse(jF)) : function(FF) {
+         return Object.assign(Object.assign({}, FF), {
+           data: Ko(FF)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L28-L29` → after: `L4816-L4831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R4816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L4816-L4831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/168.js#L4816-L4831) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/168.js#L28-L29)

```diff
-       } catch (oC) {
-         console.error("App ad milestones failed:", oC)
+       }(to.passthrough().parse(jF))
+     }
+ 
+     function go(FF, jF, pF) {
+       let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
+       const oF = kp.extend({
+         cmd: Wp(jF),
+         data: pF
+       });
+       return async pF => {
+         const vF = await FF({
+           cmd: jF,
+           args: pF,
+           transfer: HF(pF)
+         });
+         return oF.parse(vF).data
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L37-L38` → after: `L4836-L4849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R4836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L4836-L4849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/168.js#L4836-L4849) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/168.js#L37-L38)

```diff
-       const DC = kC.find((DC => DC.requestName === CC));
-       void 0 === DC || DC.opened || (DC.opened = !0, cC("app_ad_opened", performance.now() - DC.requestedAtMs))
+       let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
+       const pF = wp[FF].response,
+         HF = kp.extend({
+           cmd: Wp(FF),
+           data: pF
+         });
+       return pF => async oF => {
+         const vF = await pF({
+           cmd: FF,
+           args: oF,
+           transfer: jF(oF)
+         });
+         return HF.parse(vF).data
+       }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L41-L68` → after: `L4929-L4968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R4929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L4929-L4968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/168.js#L4929-L4968) · [Before (L41-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/168.js#L41-L68)

```diff
-     function yC(CC, DC, lC, oC, aC) {
-       const KC = performance.now();
-       queueMicrotask((() => {
-         ! function(CC, DC, lC, oC, aC, KC) {
-           cC("app_ad_requested", lC, CC), QC || (QC = !0, (0, PC.j)(rC));
-           const LC = {
-             requestName: DC,
-             requestedAtMs: lC,
-             opened: !1
-           };
-           kC.push(LC);
-           let vC = !1;
-           const bC = () => {
-             !vC && document.hidden && (vC = !0, cC("app_ad_hidden_proxy", performance.now() - lC))
-           };
-           document.addEventListener("visibilitychange", bC);
- ... (12 more removed lines; see GitHub link above)
+     function Eo(FF) {
+       return "string" === typeof FF && Vo.test(FF)
+     }
+     for (var no = [], Bo = 0; Bo < 256; ++Bo) no.push((Bo + 256).toString(16).substr(1));
+ 
+     function Ao(FF) {
+       var jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         pF = (no[FF[jF + 0]] + no[FF[jF + 1]] + no[FF[jF + 2]] + no[FF[jF + 3]] + "-" + no[FF[jF + 4]] + no[FF[jF + 5]] + "-" + no[FF[jF + 6]] + no[FF[jF + 7]] + "-" + no[FF[jF + 8]] + no[FF[jF + 9]] + "-" + no[FF[jF + 10]] + no[FF[jF + 11]] + no[FF[jF + 12]] + no[FF[jF + 13]] +  … [truncated]
+       if (!Eo(pF)) throw TypeError("Stringified UUID is invalid");
+       return pF
+     }
+     var Uo;
+ 
+     function eo(FF, jF, pF) {
+       function HF(FF, HF, oF, vF) {
+         if ("string" === typeof FF && (FF = function(FF) {
+ ... (24 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L72` → after: `L4972-L4973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R4972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L4972-L4973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/168.js#L4972-L4973) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/168.js#L72)

```diff
-       document.removeEventListener("visibilitychange", DC), kC.splice(kC.indexOf(CC), 1)
+       var pF = (65535 & FF) + (65535 & jF);
+       return (FF >> 16) + (jF >> 16) + (pF >> 16) << 16 | 65535 & pF
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L74-L101` → after: `L4975-L5000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R4975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L4975-L5000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/168.js#L4975-L5000) · [Before (L74-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/168.js#L74-L101)

```diff
-     var XC = lC(157),
-       RC = lC(5014),
-       EC = lC(382),
-       xC = lC(1997);
-     const nC = {
-       mobileAndroid: {
-         banners: {
-           leaderboard_1: "ca-app-pub-5991928098122027/7081016880",
-           leaderboard_4: "ca-app-pub-5991928098122027/6301601920",
-           leaderboard_5: "ca-app-pub-5991928098122027/7592152779",
-           skyscraper_1: "ca-app-pub-5991928098122027/1026744422",
-           skyscraper_2: "ca-app-pub-5991928098122027/3483866894",
-           square_1: "ca-app-pub-5991928098122027/6381115670"
-         },
-         rewarded: "ca-app-pub-5991928098122027/5726886857",
-         interstitial: "ca-app-pub-5991928098122027/1979213537"
- ... (12 more removed lines; see GitHub link above)
+ 
+     function wo(FF, jF, pF, HF, oF, vF) {
+       return So((WF = So(So(jF, FF), So(HF, vF))) << (tF = oF) | WF >>> 32 - tF, pF);
+       var WF, tF
+     }
+ 
+     function co(FF, jF, pF, HF, oF, vF, WF) {
+       return wo(jF & pF | ~jF & HF, FF, jF, oF, vF, WF)
+     }
+ 
+     function uo(FF, jF, pF, HF, oF, vF, WF) {
+       return wo(jF & HF | pF & ~HF, FF, jF, oF, vF, WF)
+     }
+ 
+     function ro(FF, jF, pF, HF, oF, vF, WF) {
+       return wo(jF ^ pF ^ HF, FF, jF, oF, vF, WF)
+ ... (10 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L103-L104` → after: `L5002-L5083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R5002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L5002-L5083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/168.js#L5002-L5083) · [Before (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/168.js#L103-L104)

```diff
-     };
-     class wC extends oC.c {
+       return function(FF) {
+         for (var jF = [], pF = 32 * FF.length, HF = "0123456789abcdef", oF = 0; oF < pF; oF += 8) {
+           var vF = FF[oF >> 5] >>> oF % 32 & 255,
+             WF = parseInt(HF.charAt(vF >>> 4 & 15) + HF.charAt(15 & vF), 16);
+           jF.push(WF)
+         }
+         return jF
+       }(function(FF, jF) {
+         FF[jF >> 5] |= 128 << jF % 32, FF[Go(jF) - 1] = jF;
+         for (var pF = 1732584193, HF = -271733879, oF = -1732584194, vF = 271733878, WF = 0; WF < FF.length; WF += 16) {
+           var tF = pF,
+             KF = HF,
+             zF = oF,
+             CF = vF;
+           pF = co(pF, HF, oF, vF, FF[WF], 7, -680876936), vF = co(vF, pF, HF, oF, FF[WF + 1], 12, -389564586), oF = co(oF, vF, pF, HF, FF[WF + 2], 17, 606105819), HF = co(HF, oF, vF, pF, FF[WF + 3], 22, -1044525330), pF = co(pF, HF, oF, vF, FF[WF + 4], 7, -176418897), vF = co(vF, … [truncated]
+         }
+ ... (66 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L106-L114` → after: `L5085-L5086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R5085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L5085-L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/168.js#L5085-L5086) · [Before (L106-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/168.js#L106-L114)

```diff
-         super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.bannerFirstResponseSeen = new Set, this.fullScreenAdsInFlight = 0, this.adUnitIds = nC[CC], PC.d.on("ads.bannerStatus", (CC => {
-           let {
-             placementId: DC,
-             shown: lC,
-             error: oC
-           } = CC;
-           const aC = !this.bannerFirstResponseSeen.has(DC);
-           this.bannerFirstResponseSeen.add(DC), aC ? ((0, xC.h)(lC), lC ? console.log(`AD ${DC}: AdMob banner loaded`) : console.warn(`AD ${DC}: AdMob banner failed to load: ${oC}`)) : lC || console.warn(`AD ${DC}: AdMob banner refresh failed: ${oC}`)
-         }))
+         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
+         super(jF), this.code = FF, this.message = jF, this.name = "Discord SDK Error"
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L116-L118` → after: `L5088-L5104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R5088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L5088-L5104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/168.js#L5088-L5104) · [Before (L116-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/168.js#L116-L118)

```diff
-       static async setup() {
-         const CC = "mobileIos" === XC.siteUsed ? "mobileIos" : "mobileAndroid";
-         return console.log(`AD: AdMobSDK initialised for ${CC}`), new wC(CC)
+     }
+     const ov = ["log", "warn", "debug", "info", "error"];
+     var vv;
+     ! function(FF) {
+       FF[FF.HANDSHAKE = 0] = "HANDSHAKE", FF[FF.FRAME = 1] = "FRAME", FF[FF.CLOSE = 2] = "CLOSE", FF[FF.HELLO = 3] = "HELLO"
+     }(vv || (vv = {}));
+     const Wv = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.c … [truncated]
+     class tv {
+       getTransfer(FF) {
+         var jF;
+         switch (FF.cmd) {
+           case rp.SUBSCRIBE:
+           case rp.UNSUBSCRIBE:
+             return;
+           default:
+             return null !== (jF = FF.transfer) && void 0 !== jF ? jF : void 0
+ ... (1 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L120-L127` → after: `L5106-L5174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R5106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L5106-L5174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/168.js#L5106-L5174) · [Before (L120-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/168.js#L120-L127)

```diff
-       muteGameDuring(CC) {
-         return this.fullScreenAdsInFlight++, aC.e.set({
-           soundOnFromAd: !1
-         }), CC.finally((() => {
-           this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && aC.e.set({
-             soundOnFromAd: !0
-           })
-         }))
+       constructor(FF, jF) {
+         var pF;
+         if (this.eventBus = new zF, this.source = null, this.sourceOrigin = "", this.pendingCommands = new Map, this.sendCommand = FF => {
+             var jF;
+             if (null == this.source) throw new Error("Attempting to send message before initialization");
+             const pF = Fv();
+             null === (jF = this.source) || void 0 === jF || jF.postMessage([vv.FRAME, Object.assign(Object.assign({}, FF), {
+               nonce: pF
+             })], this.sourceOrigin, this.getTransfer(FF));
+             return new Promise(((FF, jF) => {
+               this.pendingCommands.set(pF, {
+                 resolve: FF,
+                 reject: jF
+               })
+             }))
+           }, this.commands = (pF = this.sendCommand, {
+ ... (53 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L129-L145` → after: `L5176-L5206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R5176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L5176-L5206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/168.js#L5176-L5206) · [Before (L129-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/168.js#L129-L145)

```diff
-       playRewarded(CC, DC) {
-         const lC = this.adUnitIds.rewarded,
-           oC = PC.d.request("ads.showRewarded", {
-             placementId: lC
-           });
-         yC("rewarded", "ads.showRewarded", oC, this.muteGameDuring(oC).then((lC => {
-           let {
-             rewarded: oC
-           } = lC;
-           oC ? CC() : DC()
-         }), (CC => {
-           console.warn(`AD ${lC}: AdMob rewarded failed:`, CC), DC()
-         })), (CC => {
-           let {
-             rewarded: DC
-           } = CC;
- ... (1 more removed lines; see GitHub link above)
+       close(FF, jF) {
+         var pF;
+         window.removeEventListener("message", this.handleMessage);
+         const HF = Fv();
+         null === (pF = this.source) || void 0 === pF || pF.postMessage([vv.CLOSE, {
+           code: FF,
+           message: jF,
+           nonce: HF
+         }], this.sourceOrigin)
+       }
+       async subscribe(FF, jF) {
+         for (var pF = arguments.length, HF = new Array(pF > 2 ? pF - 2 : 0), oF = 2; oF < pF; oF++) HF[oF - 2] = arguments[oF];
+         const [vF] = HF, WF = this.eventBus.listenerCount(FF), tF = this.eventBus.on(FF, jF);
+         return Object.values(aH).includes(FF) && FF !== aH.READY && 0 === WF && await this.sendCommand({
+           cmd: rp.SUBSCRIBE,
+           args: vF,
+ ... (15 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L148-L161` → after: `L5209-L5220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R5209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L5209-L5220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/168.js#L5209-L5220) · [Before (L148-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/168.js#L148-L161)

```diff
-       playVideoAd(CC, DC) {
-         const lC = this.adUnitIds.interstitial,
-           oC = PC.d.request("ads.showInterstitial", {
-             placementId: lC
-           });
-         yC(DC, "ads.showInterstitial", oC, this.muteGameDuring(oC).then((() => {
-           CC()
-         }), (DC => {
-           console.warn(`AD ${lC}: AdMob interstitial failed:`, DC), CC()
-         })), (CC => {
-           let {
-             shown: DC
-           } = CC;
-           return DC ? "shown" : "not_shown"
+       handshake() {
+         var FF;
+         null === (FF = this.source) || void 0 === FF || FF.postMessage([vv.HANDSHAKE, {
+           v: 1,
+           encoding: "json",
+           client_id: this.clientId,
+           frame_id: this.frameId
+         }], this.sourceOrigin)
+       }
+       addOnReadyListener() {
+         this.eventBus.once(aH.READY, (() => {
+           this.overrideConsoleLogging(), this.isReady = !0
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L164-L178` → after: `L5223-L5229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R5223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L5223-L5229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/168.js#L5223-L5229) · [Before (L164-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/168.js#L164-L178)

```diff
-       renderBanner(CC) {
-         const DC = (0, RC.b)(CC),
-           lC = this.adUnitIds.banners[DC];
-         if (void 0 === lC) return;
-         const oC = document.getElementById(CC.divId);
-         if (!oC) return void console.warn(`AD ${DC}: AdMob renderBanner called but div ${CC.divId} is not in DOM`);
-         const aC = oC.getBoundingClientRect(),
-           AC = window.innerWidth,
-           KC = window.innerHeight;
-         if (0 === AC || 0 === KC) return void console.warn(`AD ${DC}: AdMob renderBanner skipped \u2014 viewport has zero dimension`);
-         const LC = {
-           x1: EC.d.clamp(aC.left / AC * 100, 0, 100),
-           y1: EC.d.clamp(aC.top / KC * 100, 0, 100),
-           x2: EC.d.clamp(aC.right / AC * 100, 0, 100),
-           y2: EC.d.clamp(aC.bottom / KC * 100, 0, 100)
+       overrideConsoleLogging() {
+         if (this.configuration.disableConsoleLogOverride) return;
+         const FF = (FF, jF) => {
+           this.commands.captureLog({
+             level: FF,
+             message: jF
+           })
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L180-L189` → after: `L5231-L5240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R5231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L5231-L5240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/168.js#L5231-L5240) · [Before (L180-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/168.js#L180-L189)

```diff
-         this.bannerPlacementByBloxdId.set(DC, lC), console.log(`AD ${DC}: AdMob renderBanner placementId=${lC} box=`, LC), (0, xC.g)("site_sdk"), PC.d.emit("ads.showBanner", {
-           placementId: lC,
-           ...LC
-         })
-       }
-       clearBanner(CC) {
-         const DC = (0, RC.b)(CC),
-           lC = this.bannerPlacementByBloxdId.get(DC);
-         void 0 !== lC && (this.bannerPlacementByBloxdId.delete(DC), this.bannerFirstResponseSeen.delete(lC), console.log(`AD ${DC}: AdMob clearBanner placementId=${lC}`), PC.d.emit("ads.hideBanner", {
-           placementId: lC
+         ov.forEach((jF => {
+           ! function(FF, jF, pF) {
+             const HF = FF[jF],
+               oF = FF;
+             HF && (FF[jF] = function() {
+               const FF = [].slice.call(arguments),
+                 vF = "" + FF.join(" ");
+               pF(jF, vF), HF.apply(oF, FF)
+             })
+           }(console, jF, FF)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L192-L193` → after: `L5243-L5648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R5243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L5243-L5648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/168.js#L5243-L5648) · [Before (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/168.js#L192-L193)

```diff
-       canShowBloxdAd(CC) {
-         return !1
+       handleClose(FF) {
+         zo.parse(FF)
+       }
+       handleHandshake() {}
+       handleFrame(FF) {
+         var jF, pF;
+         let HF;
+         try {
+           HF = qo(FF)
+         } catch (oF) {
+           return console.error("Failed to parse", FF), void console.error(oF)
+         }
+         if ("DISPATCH" === HF.cmd) this.eventBus.emit(HF.evt, HF.data);
+         else {
+           if (HF.evt === fH) {
+             if (null != HF.nonce) return null === (jF = this.pendingCommands.get(HF.nonce)) || void 0 === jF || jF.reject(HF.data), void this.pendingCommands.delete(HF.nonce);
+ ... (390 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/169.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/169.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/169.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/169.js#L4)

```diff
-   7991: (CC, DC, lC) => {
+   8057: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/169.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/169.js#L6)

```diff
-       AdinPlaySdkAdaptor: () => bC
+       BloxdMsnAccountSdk: () => qF,
+       MsnSdkAdaptor: () => sF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L8-L12` → after: `L9-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L9-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/169.js#L9-L184) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/169.js#L8-L12)

```diff
-     var oC = lC(1532),
-       aC = lC(1290),
-       PC = lC(264),
-       AC = lC(4178),
-       KC = lC(4183);
+     var HF = pF(1516),
+       oF = pF(1291),
+       vF = pF(5106),
+       WF = pF(654),
+       tF = pF(1996);
+     const KF = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
+     let zF = null;
+ 
+     function CF() {
+       return zF ??= async function() {
+         await (0, oF.e)(KF, {}, !1);
+         for (let FF = 0; FF < 50 && !window.$msstart; FF++) await (0, WF.Z)(100)
+       }(), zF
+     }
+     class qF {
+       constructor() {}
+ ... (160 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L15-L104` → after: `L187-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L187-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/169.js#L187-L209) · [Before (L15-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/169.js#L15-L104)

```diff
-       let DC = 0;
-       CC("addEventListener", 2, ((CC, lC) => {
-         if (!lC) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
-         !1 === CC.gdprApplies && (0, AC.noteNoGdprChoiceComing)();
-         const oC = function(CC) {
-           const DC = "useractioncomplete" === CC.eventStatus || "tcloaded" === CC.eventStatus && !!CC.tcString;
-           return CC.gdprApplies && DC ? KC.b.every((DC => !0 === CC.purpose.consents[DC])) : null
-         }(CC);
-         if (null === oC) return;
-         const aC = ++DC;
-         if (!oC) return void(0, AC.updateAnalyticsConsent)(!1);
-         const PC = window.__tcfapi;
-         PC ? PC("getNonIABVendorConsents", 2, ((CC, lC) => {
-           var oC;
-           aC === DC && (0, AC.updateAnalyticsConsent)(lC && !0 === (null === (oC = CC.nonIabVendorConsents) || void 0 === oC ? void 0 : oC[5]))
-         })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
- ... (74 more removed lines; see GitHub link above)
+       let jF, pF;
+       switch (FF.placement) {
+         case "top":
+           jF = (window.innerWidth - FF.width) / 2, pF = gF;
+           break;
+         case "right":
+           jF = window.innerWidth - FF.width - gF, pF = window.innerHeight / 2 - FF.height / 2 - 10;
+           break;
+         case "left":
+           jF = gF, pF = window.innerHeight / 2 - FF.height / 2 - 10
+       }
+       return {
+         x1: jF,
+         y1: pF,
+         x2: jF + FF.width,
+         y2: pF + FF.height
+ ... (7 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/170.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/170.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/170.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/170.js#L4)

```diff
-   8e3: (CC, DC, lC) => {
+   8066: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/170.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/170.js#L6)

```diff
-       AdsenseForGamesSdkAdaptor: () => PC
+       GameDistributionSdkAdaptor: () => vF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/170.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/170.js#L8-L9)

```diff
-     var oC = lC(1532),
-       aC = lC(1290);
+     var HF = pF(1516),
+       oF = pF(1291);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L11-L12` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/170.js#L11-L12) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/170.js#L11-L12)

```diff
-       constructor() {
-         super(), this.name = "adsense"
+       constructor(FF) {
+         super(), this.setOnEndCb = FF, this.name = "gamedistribution"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L15-L21` → after: `L15-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L15-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/170.js#L15-L47) · [Before (L15-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/170.js#L15-L21)

```diff
-         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(CC) {
-           window.adsbygoogle.push(CC)
-         }, window.adConfig({
-           preloadAdBreaks: "on",
-           sound: "on",
-           onReady: () => {
-             console.log("adsense for games ready")
+         let FF;
+         let jF;
+         return window.GD_OPTIONS = {
+           gameId: "b35b336d21654aa5a378480d13ed7225",
+           onEvent: pF => {
+             const HF = () => {
+               jF && (window.adCompleteSoResume(), jF = !1), FF && (FF(), FF = null)
+             };
+             switch (pF.name) {
+               case "SDK_GAME_START":
+                 console.log("Gamedis SDK_GAME_START"), jF = !1, FF ? (FF(), FF = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
+                 break;
+               case "SDK_GAME_PAUSE":
+                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
+                   preventMovement: !0
+                 }), jF = !0;
+ ... (17 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L23-L27` → after: `L49-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L49-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/170.js#L49-L53) · [Before (L23-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/170.js#L23-L27)

```diff
-         }), await (0, aC.b)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
-           "data-ad-client": "ca-pub-5991928098122027",
-           "data-ad-frequency-hint": "120s",
-           type: "text/javascript"
-         }), console.log("Loaded adsense for games"), new PC
+         }, await (0, oF.e)("https://html5.api.gamedistribution.com/main.min.js", {
+           id: "gamedistribution-jssdk"
+         }), new vF((jF => {
+           FF = jF
+         }))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L30-L49` → after: `L56-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L56-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/170.js#L56-L64) · [Before (L30-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/170.js#L30-L49)

```diff
-         console.log("playPreroll requested");
-         let lC = !1;
-         const oC = setTimeout((() => {
-           console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), lC = !0, CC()
-         }), 3e3);
-         window.adBreak({
-           type: "video_start" === DC ? "start" : "next",
-           name: DC,
-           beforeAd: () => {
-             console.log("beforeAd called"), clearTimeout(oC), window.adStartSoPause(null, {
-               preventMovement: !0
-             })
-           },
-           afterAd: () => {
-             console.log("afterAd called"), window.adCompleteSoResume()
-           },
- ... (4 more removed lines; see GitHub link above)
+         this.setOnEndCb(FF), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
+       }
+       willRequestBanner() {
+         return void 0 !== window.gdsdk.AdType.Display
+       }
+       renderBanner(FF) {
+         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(FF.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, FF.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
+           containerId: FF.divId
+         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((FF => console.info(FF)))) : console.error("window.gdsdk.AdType.Display is undefined")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/171.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/171.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/171.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/171.js#L4)

```diff
-   8007: (CC, DC, lC) => {
+   8070: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/171.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/171.js#L6)

```diff
-       AditudeSdkAdaptor: () => AC
+       CoolMathGamesSdkAdaptor: () => vF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L8-L13` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/171.js#L8-L9) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/171.js#L8-L13)

```diff
-     var oC = lC(1532),
-       aC = lC(1290);
-     const PC = {
-       video: "pb-slot-interstitial-video",
-       rewarded: "pb-slot-rewarded-video"
-     };
+     var HF = pF(1516),
+       oF = pF(1291);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L16` → after: `L12-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L12-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/171.js#L12-L24) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/171.js#L16)

```diff
-         super(), this.name = "aditude"
+         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
+           console.error("adBreakStartCallback not set")
+         }, this.adBreakCompleteCallback = () => {
+           console.error("adBreakCompleteCallback not set")
+         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
+       }
+       doAdBreakStart() {
+         this.adBreakStartCallback();
+         const FF = document.getElementsByClassName("ads-popup");
+         for (const jF of FF) jF instanceof HTMLElement && (jF.style.position = "fixed")
+       }
+       doAdBreakComplete() {
+         this.adBreakCompleteCallback()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L19-L21` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/171.js#L27) · [Before (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/171.js#L19-L21)

```diff
-         return window.tude = window.tude || {
-           cmd: []
-         }, await (0, aC.b)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new AC
+         return await (0, oF.e)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, oF.e)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new vF
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L24` → after: `L30-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L30-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/171.js#L30-L36) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/171.js#L24)

```diff
-         this.playVideoOrRewarded("video", CC, CC)
+         this.adBreakStartCallback = () => {
+           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
+             preventMovement: !0
+           })
+         }, this.adBreakCompleteCallback = () => {
+           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), FF()
+         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L26-L27` → after: `L38-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L38-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/171.js#L38-L43) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/171.js#L26-L27)

```diff
-       playRewarded(CC, DC) {
-         this.playVideoOrRewarded("rewarded", CC, DC)
+       onGameplayStart() {
+         try {
+           window.parent.cmgGameEvent("start")
+         } catch {
+           console.log("Couldn't access cmgGameEvent on parent")
+         }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L29-L36` → after: `L45-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L45-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/171.js#L45-L51) · [Before (L29-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/171.js#L29-L36)

```diff
-       renderBanner(CC) {
-         const DC = this.getBaseDivId(CC.adId, CC.width, CC.height);
-         window.tude.cmd.push((function() {
-           window.tude.refreshAdsViaDivMappings([{
-             divId: CC.divId,
-             baseDivId: DC
-           }])
-         }))
+       onGameplayStop() {}
+       onGameEntered() {
+         try {
+           window.parent.cmgGameEvent("start")
+         } catch {
+           console.log("Couldn't access cmgGameEvent on parent")
+         }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L38-L79` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/171.js#L53) · [Before (L38-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/171.js#L38-L79)

```diff
-       getBaseDivId(CC, DC, lC) {
-         return `pb-slot-bloxdio-${DC}-${lC}${CC>1?`-${CC}`:""}`
-       }
-       playVideoOrRewarded(CC, DC, lC) {
-         var oC;
-         let aC = !1;
-         const AC = () => {
-             document.getElementById("GenericVideoWrapper").style.display = "none", aC = !0
-           },
-           KC = (CC, DC) => {
-             console.error(`AD: Error while playing Aditude video ad: ${CC}:`, DC), AC(), lC()
-           };
-         if (console.log(`AD: Requesting Aditude ${CC} ad`), void 0 === (null === (oC = window.tude) || void 0 === oC ? void 0 : oC.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${CC} ad playing`), void KC("Aditude ad lib not loaded", null);
-         document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
-           console.log("AD: Inside Aditude window.tude.cmd.push");
-           try {
- ... (26 more removed lines; see GitHub link above)
+       onGameExited() {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/172.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/172.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049)

#### 1. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L5-L2863` → after: `L4-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L4-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/172.js#L4-L89) · [Before (L5-L2863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/172.js#L5-L2863)

```diff
-   8030: (CC, DC, lC) => {
-     var oC = lC(8034);
-     DC.e = {
-       prefix: oC.prefix,
-       iconName: oC.iconName,
-       icon: [oC.width, oC.height, oC.aliases, oC.unicode, oC.svgPathData]
-     }, DC.i = DC.e, oC.prefix, oC.iconName, oC.width, oC.height, oC.aliases, oC.unicode, oC.svgPathData, oC.aliases
-   },
-   8038: (CC, DC) => {
-     var lC = "alarm-clock",
-       oC = [9200],
-       aC = "f34e",
-       PC = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
-     DC.d = {
-       prefix: "fas",
-       iconName: lC,
- ... (2843 more removed lines; see GitHub link above)
+   8072: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       AdMobSdkAdaptor: () => OF
+     });
+     var HF = pF(1516),
+       oF = pF(20),
+       vF = pF(1937),
+       WF = pF(1985),
+       tF = pF(175),
+       KF = pF(1695),
+       zF = pF(1710),
+       CF = pF(1702);
+ 
+     function qF(FF, jF, pF) {
+       try {
+         (0, zF.reportClientAnalyticsEvent)({
+ ... (70 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L2865-L2866` → after: `L91-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L91-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/172.js#L91-L195) · [Before (L2865-L2866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/172.js#L2865-L2866)

```diff
-       aC = oC,
-       PC = oC
+       mobileIos: {
+         banners: {
+           leaderboard_1: "ca-app-pub-5991928098122027/4652945503",
+           leaderboard_4: "ca-app-pub-5991928098122027/2921518285",
+           leaderboard_5: "ca-app-pub-5991928098122027/7518781992",
+           skyscraper_1: "ca-app-pub-5991928098122027/8344778507",
+           skyscraper_2: "ca-app-pub-5991928098122027/3781201590",
+           square_1: "ca-app-pub-5991928098122027/2468119924"
+         },
+         rewarded: "ca-app-pub-5991928098122027/5014392212",
+         interstitial: "ca-app-pub-5991928098122027/4405533493"
+       }
+     };
+     class OF extends HF.c {
+       constructor(FF) {
+         super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.bannerFirstResponseSeen = new Set, this.fullScreenAdsInFlight = 0, this.adUnitIds = bF[FF], vF.c.on("ads.bannerStatus", (FF => {
+ ... (89 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/173.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/173.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L4-L28` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/173.js#L4-L6) · [Before (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/173.js#L4-L28)

```diff
-   9562: (CC, DC) => {
-     var lC = "youtube",
-       oC = [61802],
-       aC = "f167",
-       PC = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
-     DC.d = {
-       prefix: "fab",
-       iconName: lC,
-       icon: [576, 512, oC, aC, PC]
-     }, DC.g = DC.d
-   },
-   38082: (CC, DC) => {
-     var lC = "anchor",
-       oC = [9875],
-       aC = "f13d",
-       PC = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
- ... (9 more removed lines; see GitHub link above)
+   8079: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       AdinPlaySdkAdaptor: () => CF
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L30-L256` → after: `L8-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L8-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/173.js#L8-L105) · [Before (L30-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/173.js#L30-L256)

```diff
-     var lC = "bolt",
-       oC = [9889, "zap"],
-       aC = "f0e7",
-       PC = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
-     DC.definition = {
-       prefix: "fas",
-       iconName: lC,
-       icon: [448, 512, oC, aC, PC]
-     }, DC.faBolt = DC.definition, DC.prefix = "fas", DC.iconName = lC, DC.width = 448, DC.height = 512, DC.ligatures = oC, DC.unicode = aC, DC.svgPathData = PC, DC.aliases = oC
-   },
-   8267: (CC, DC) => {
-     var lC = "circle",
-       oC = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       aC = "f111",
-       PC = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     DC.b = {
- ... (211 more removed lines; see GitHub link above)
+     var HF = pF(1516),
+       oF = pF(1291),
+       vF = pF(215),
+       WF = pF(4240),
+       tF = pF(4243);
+ 
+     function KF(FF) {
+       let jF = 0;
+       FF("addEventListener", 2, ((FF, pF) => {
+         if (!pF) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
+         !1 === FF.gdprApplies && (0, WF.noteNoGdprChoiceComing)();
+         const HF = function(FF) {
+           const jF = "useractioncomplete" === FF.eventStatus || "tcloaded" === FF.eventStatus && !!FF.tcString;
+           return FF.gdprApplies && jF ? tF.b.every((jF => !0 === FF.purpose.consents[jF])) : null
+         }(FF);
+         if (null === HF) return;
+ ... (82 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/174.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/174.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390)

#### 1. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L5-L18` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/174.js#L4-L6) · [Before (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/174.js#L5-L18)

```diff
-   38082: (CC, DC) => {
-     var lC = "anchor",
-       oC = [9875],
-       aC = "f13d",
-       PC = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
-     DC.c = {
-       prefix: "fas",
-       iconName: lC,
-       icon: [576, 512, oC, aC, PC]
-     }, DC.g = DC.c
-   },
-   8179: (CC, DC) => {
-     Object.defineProperty(DC, "__esModule", {
-       value: !0
+   8087: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       AdsenseForGamesSdkAdaptor: () => vF
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L20-L200` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/174.js#L8-L12) · [Before (L20-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/174.js#L20-L200)

```diff
-     var lC = "bolt",
-       oC = [9889, "zap"],
-       aC = "f0e7",
-       PC = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
-     DC.definition = {
-       prefix: "fas",
-       iconName: lC,
-       icon: [448, 512, oC, aC, PC]
-     }, DC.faBolt = DC.definition, DC.prefix = "fas", DC.iconName = lC, DC.width = 448, DC.height = 512, DC.ligatures = oC, DC.unicode = aC, DC.svgPathData = PC, DC.aliases = oC
-   },
-   8267: (CC, DC) => {
-     var lC = "circle",
-       oC = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       aC = "f111",
-       PC = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     DC.b = {
- ... (165 more removed lines; see GitHub link above)
+     var HF = pF(1516),
+       oF = pF(1291);
+     class vF extends HF.c {
+       constructor() {
+         super(), this.name = "adsense"
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L202-L204` → after: `L14-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L14-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/174.js#L14-L50) · [Before (L202-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/174.js#L202-L204)

```diff
-       if ("number" === typeof CC) return AC[CC];
-       var lC, PC = String(CC);
-       return (lC = oC[PC.toLowerCase()]) ? lC : (lC = aC[PC.toLowerCase()]) || (1 === PC.length ? PC.charCodeAt(0) : void 0)
+       static async setup() {
+         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(FF) {
+           window.adsbygoogle.push(FF)
+         }, window.adConfig({
+           preloadAdBreaks: "on",
+           sound: "on",
+           onReady: () => {
+             console.log("adsense for games ready")
+           }
+         }), await (0, oF.e)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
+           "data-ad-client": "ca-pub-5991928098122027",
+           "data-ad-frequency-hint": "120s",
+           type: "text/javascript"
+         }), console.log("Loaded adsense for games"), new vF
+       }
+       playVideoAd(FF, jF) {
+ ... (21 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/175.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/175.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/175.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/175.js#L4-L6)

```diff
-   10256: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => KC
+   8094: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       AditudeSdkAdaptor: () => WF
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L8-L58` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/175.js#L8-L9) · [Before (L8-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/175.js#L8-L58)

```diff
-     var oC = lC(22),
-       aC = lC(1312),
-       PC = lC(6157),
-       AC = lC(1431);
- 
-     function KC(CC) {
-       let {
-         note: DC
-       } = CC;
-       const {
-         t: lC
-       } = (0, aC.E)(), {
-         clientEscMenuOptions: KC
-       } = (0, oC.n)(["clientEscMenuOptions"]);
-       return (0, AC.jsx)(PC.c, {
-         label: lC("touchSettings:actionButtons"),
- ... (35 more removed lines; see GitHub link above)
+     var HF = pF(1516),
+       oF = pF(1291);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L60-L62` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/175.js#L11-L12) · [Before (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/175.js#L60-L62)

```diff
-       floating: "settingsMenu:joystickFloating",
-       fixed_shown: "settingsMenu:joystickFixed",
-       fixed_hidden: "settingsMenu:joystickHidden"
+       video: "pb-slot-interstitial-video",
+       rewarded: "pb-slot-rewarded-video"
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L64-L1171` → after: `L14-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L14-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/175.js#L14-L16) · [Before (L64-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/175.js#L64-L1171)

```diff
-     var wC = lC(1727),
-       uC = lC(10262),
-       jC = lC(3613),
-       SC = lC(3686);
-     var BC = lC(10265);
-     var sC = lC(1607),
-       ZC = lC(10270),
-       UC = lC(1654),
-       TC = lC(1581),
-       dC = lC(10274);
- 
-     function MC(CC) {
-       let {
-         className: DC,
-         keepPlace: lC
-       } = CC;
- ... (1092 more removed lines; see GitHub link above)
+     class WF extends HF.c {
+       constructor() {
+         super(), this.name = "aditude"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1173-L1251` → after: `L18-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L18-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/175.js#L18-L21) · [Before (L1173-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/175.js#L1173-L1251)

```diff
-     }
- 
-     function tD(CC, DC) {
-       const [lC, oC] = qD(CC, "hotbar", (DC => {
-         const lC = lC => {
-           var oC, aC;
-           return DC(lC), null !== (oC = null === (aC = CC.querySelector(".HotBarGameItemsContainer")) || void 0 === aC ? void 0 : aC.getBoundingClientRect().width) && void 0 !== oC ? oC : 0
-         };
-         return [lC(1), lC(jC.k)]
-       }));
-       return lC <= 0 ? jC.k : Math.min(jC.k, Math.max(1, Math.floor(oC / lC / DC + 1e-6) * DC))
-     }
-     const FD = 3,
-       JD = .5,
-       OD = CC => CC.right - CC.left;
-     const VD = (CC, DC) => Math.abs((0, gC.c)(CC).x - (0, gC.c)(DC).x) + Math.abs((0, gC.c)(CC).y - (0, gC.c)(DC).y) + Math.abs(OD(CC) - OD(DC));
- ... (63 more removed lines; see GitHub link above)
+       static async setup() {
+         return window.tude = window.tude || {
+           cmd: []
+         }, await (0, oF.e)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new WF
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1253-L1478` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/175.js#L23-L24) · [Before (L1253-L1478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/175.js#L1253-L1478)

```diff
-       return cC !== EC && aC(EC), EC
-     }
- 
-     function WD(CC, DC, lC, oC, aC) {
-       let [PC, AC, KC] = DC;
-       const LC = jC.z[CC],
-         vC = {};
-       LC.scale && OD(oC) > 0 && Math.abs(OD(lC) - OD(oC)) > JD && (vC.scale = Math.max(jC.o, Math.min(jC.k, KC * OD(lC) / OD(oC))));
-       const bC = (0, gC.c)(lC).x - (0, gC.c)(oC).x,
-         cC = (0, gC.c)(lC).y - (0, gC.c)(oC).y;
-       return LC.move && (Math.abs(bC) > JD || Math.abs(cC) > JD) && (vC.dx = PC + bC / aC.width, vC.dy = AC + cC / aC.height), void 0 === vC.scale && void 0 === vC.dx ? null : vC
-     }
-     let mD = 0;
- 
-     function fD() {
-       return mD > 0
- ... (210 more removed lines; see GitHub link above)
+       playVideoAd(FF, jF) {
+         this.playVideoOrRewarded("video", FF, FF)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1480-L1506` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/175.js#L26-L27) · [Before (L1480-L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/175.js#L1480-L1506)

```diff
-     }
-     var ND = lC(10296);
- 
-     function pD(CC, DC) {
-       return Object.keys(CC).filter((CC => CC !== DC)).map((DC => CC[DC]))
-     }
- 
-     function Cl(CC) {
-       return CC.map((CC => {
-         let {
-           id: DC,
-           box: lC
-         } = CC;
-         return `${DC}:${lC.left},${lC.top},${lC.right},${lC.bottom}`
-       })).join(";")
-     }
- ... (11 more removed lines; see GitHub link above)
+       playRewarded(FF, jF) {
+         this.playVideoOrRewarded("rewarded", FF, jF)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1508-L1523` → after: `L29-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L29-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/175.js#L29-L36) · [Before (L1508-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/175.js#L1508-L1523)

```diff
-       const oC = CC => (0, gC.O)(DC.filter((DC => {
-           let {
-             id: lC
-           } = DC;
-           return CC(lC)
-         })).map((CC => {
-           let {
-             box: DC
-           } = CC;
-           return DC
-         }))),
-         aC = {};
-       for (const KC of new Set(DC.map((CC => CC.id)))) aC[KC] = oC((CC => CC === KC));
-       for (const [KC, LC] of dC.r) {
-         const CC = oC((CC => LC.has(CC)));
-         CC && (aC[KC] = CC)
+       renderBanner(FF) {
+         const jF = this.getBaseDivId(FF.adId, FF.width, FF.height);
+         window.tude.cmd.push((function() {
+           window.tude.refreshAdsViaDivMappings([{
+             divId: FF.divId,
+             baseDivId: jF
+           }])
+         }))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1525-L1530` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/175.js#L38-L39) · [Before (L1525-L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/175.js#L1525-L1530)

```diff
-       const PC = CC.querySelector(".TouchInventoryKeys"),
-         AC = PC ? (0, gC.i)(PC.getBoundingClientRect()) : null;
-       return {
-         boxes: aC,
-         pieces: DC,
-         pairHome: AC
+       getBaseDivId(FF, jF, pF) {
+         return `pb-slot-bloxdio-${jF}-${pF}${FF>1?`-${FF}`:""}`
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1532-L1870` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/175.js#L41) · [Before (L1532-L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/175.js#L1532-L1870)

```diff
-     }
- 
-     function ll(CC, DC, lC) {
-       const oC = DC.right - DC.left,
-         aC = DC.bottom - DC.top;
-       return qD(CC, "cluster", (DC => {
-         const PC = lC => {
-             DC(lC);
-             const oC = [...CC.querySelectorAll(`[${dC.f}]:not(.HudPreviewGhost)`)].filter((CC => dC.e.has(CC.getAttribute(dC.f)))).map((CC => (0, gC.i)(CC.getBoundingClientRect()))),
-               aC = (0, gC.O)(oC);
-             return aC ? {
-               w: aC.right - aC.left,
-               h: aC.bottom - aC.top
-             } : null
-           },
-           AC = CC => !CC || CC.w <= oC && CC.h <= aC,
- ... (323 more removed lines; see GitHub link above)
+       playVideoOrRewarded(FF, jF, pF) {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1872-L1890` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/175.js#L43) · [Before (L1872-L1890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/175.js#L1872-L1890)

```diff
-         null === (CC = xD.current) || void 0 === CC || CC.call(xD, fC)
-       }), [fC]);
-       const wD = (0, aC.useRef)(CC.onMeasured);
-       (0, aC.useLayoutEffect)((() => {
-         wD.current = CC.onMeasured
-       }));
-       const uD = (0, aC.useRef)({
-           layout: null,
-           input: "",
-           caps: {}
-         }),
-         jD = [Cl(OC), EC.width, EC.height, VC.top, VC.right, VC.bottom, VC.left, mC, tC].join("|");
-       (0, aC.useEffect)((() => {
-         const CC = RD ? RD.split(",") : [],
-           DC = () => {
-             var DC;
- ... (3 more removed lines; see GitHub link above)
+         let oF = !1;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1892-L1929` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/175.js#L45) · [Before (L1892-L1929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/175.js#L1892-L1929)

```diff
-           const CC = oD.current;
-           if (!FC || CC === uD.current.layout && jD === uD.current.input) return !1;
-           const aC = PD.current + 250 - performance.now();
-           return CC === uD.current.layout && (aC > 0 || qC()) ? (lC = setTimeout((() => {
-             oC() && DC()
-           }), Math.max(aC, 62.5)), !1) : (uD.current = {
-             layout: CC,
-             input: jD,
-             caps: {
-               hotbar: tD(FC, ED),
-               cluster: ll(FC, (0, gC.G)(EC.width, EC.height, VC), ED)
-             }
-           }, !0)
-         };
-         return oC(), DC(), () => {
-           clearTimeout(lC)
- ... (22 more removed lines; see GitHub link above)
+             document.getElementById("GenericVideoWrapper").style.display = "none", oF = !0
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1931-L2040` → after: `L47-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/175.js#L47-L48) · [Before (L1931-L2040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/175.js#L1931-L2040)

```diff
-           children: [(0, xC.jsx)("iframe", {
-             ref: BC,
-             className: "HudPreviewFrame",
-             title: RC("hudLayout:preview"),
-             "aria-hidden": !0,
-             tabIndex: -1,
-             style: {
-               width: EC.width,
-               height: EC.height,
-               transform: `scale(${IC})`
-             }
-           }), FC && (0, WC.createPortal)((0, xC.jsx)(XD, {
-             presence: kC,
-             portraitPhone: QD,
-             hidden: cD,
-             actionButtons: cC,
- ... (94 more removed lines; see GitHub link above)
+           tF = (FF, jF) => {
+             console.error(`AD: Error while playing Aditude video ad: ${FF}:`, jF), WF(), pF()
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L2042-L3083` → after: `L50-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L50-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/175.js#L50-L76) · [Before (L2042-L3083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/175.js#L2042-L3083)

```diff
-           return window.addEventListener("popstate", lC), () => {
-             var DC;
-             window.removeEventListener("popstate", lC), !CC && null !== (DC = window.history.state) && void 0 !== DC && DC[cl] && window.history.back()
-           }
-         }), [])
-       }(bC), (0, aC.useEffect)((() => {
-         function CC(CC) {
-           "Escape" === CC.key && (CC.stopPropagation(), bC())
-         }
-         return window.addEventListener("keydown", CC, !0), () => {
-           window.removeEventListener("keydown", CC, !0)
-         }
-       }), [bC]);
-       const {
-         selected: QC
-       } = cC, rC = (0, aC.useRef)(null), yC = (0, aC.useRef)(null), [iC, XC] = (0, aC.useState)(!1);
- ... (1026 more removed lines; see GitHub link above)
+         if (console.log(`AD: Requesting Aditude ${FF} ad`), void 0 === (null === (HF = window.tude) || void 0 === HF ? void 0 : HF.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${FF} ad playing`), void tF("Aditude ad lib not loaded", null);
+         document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
+           console.log("AD: Inside Aditude window.tude.cmd.push");
+           try {
+             window.tude.requestInstreamPlayer({
+               code: vF[FF],
+               divId: "GenericVideoInner",
+               mode: "adOnly"
+             }).then((pF => {
+               console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), pF.on("playerClose", ((pF, HF) => {
+                 console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${FF} ad`), WF(), jF()
+               })).on("adPrefetchError", ((FF, jF) => {
+                 console.log("AD: Inside Aditude player.on adPrefetchError"), tF("Prefetch error", jF)
+               })).on("adError", ((FF, jF) => {
+                 console.log("AD: Inside Aditude player.on adError"), tF("Generic error", jF)
+               }));
+ ... (11 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/176.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/176.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L4-L7` → after: `L5-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L5-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/176.js#L5-L56) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/176.js#L4-L7)

```diff
-   10296: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => MC,
-       g: () => qC
+   8119: (FF, jF, pF) => {
+     var HF = pF(8123);
+     jF.d = {
+       prefix: HF.prefix,
+       iconName: HF.iconName,
+       icon: [HF.width, HF.height, HF.aliases, HF.unicode, HF.svgPathData]
+     }, jF.h = jF.d, HF.prefix, HF.iconName, HF.width, HF.height, HF.aliases, HF.unicode, HF.svgPathData, HF.aliases
+   },
+   8132: (FF, jF) => {
+     var pF = "alarm-clock",
+       HF = [9200],
+       oF = "f34e",
+       vF = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
+     jF.e = {
+       prefix: "fas",
+       iconName: pF,
+ ... (36 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L9-L318` → after: `L58-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L58-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/176.js#L58-L136) · [Before (L9-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/176.js#L9-L318)

```diff
-     var oC = lC(81),
-       aC = lC(29),
-       PC = lC(3691),
-       AC = lC(4888),
-       KC = lC(10301);
-     const LC = 6,
-       vC = 4,
-       bC = ["HudMove-inventory", "HudLocked-inventory"];
- 
-     function cC(CC) {
-       let {
-         left: DC,
-         right: lC,
-         height: oC,
-         rowTop: aC,
-         besideBottom: PC,
- ... (294 more removed lines; see GitHub link above)
+     var pF = "angles-up",
+       HF = ["angle-double-up"],
+       oF = "f102",
+       vF = "M214.6 41.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 109.3 329.4 246.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160zm160 352l-160-160c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0 … [truncated]
+     jF.definition = {
+       prefix: "fas",
+       iconName: pF,
+       icon: [384, 512, HF, oF, vF]
+     }, jF.faAnglesUp = jF.definition, jF.prefix = "fas", jF.iconName = pF, jF.width = 384, jF.height = 512, jF.ligatures = HF, jF.unicode = oF, jF.svgPathData = vF, jF.aliases = HF
+   },
+   8163: (FF, jF) => {
+     var pF = "archway",
+       HF = [],
+       oF = "f557",
+       vF = "M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l448 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 32zm0 384c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0 0-128c0-53 43-96 96-96s96 43 96 96l0 128 128 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-272-448 0 0 272z";
+     jF.b = {
+ ... (63 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L320-L434` → after: `L138-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L138-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/176.js#L138-L166) · [Before (L320-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/176.js#L320-L434)

```diff
-     var oC = lC(81),
-       aC = lC(29),
-       PC = lC(10281),
-       AC = lC(3691),
-       KC = lC(10294),
-       LC = lC(10290),
-       vC = lC(4888);
- 
-     function bC(CC) {
-       const DC = CC.getBoundingClientRect();
-       return DC.width > 0 && DC.height > 0 ? (0, PC.i)(DC) : null
-     }
- 
-     function cC(CC) {
-       const DC = CC.ownerDocument.documentElement.classList,
-         lC = CC.classList.contains("ShopKey") ? "HudHide-shop" : CC.classList.contains("BagKey") ? "HudHide-bag" : null;
- ... (99 more removed lines; see GitHub link above)
+     var pF = "arrow-up-right-from-square",
+       HF = ["external-link"],
+       oF = "f08e",
+       vF = "M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35. … [truncated]
+     jF.definition = {
+       prefix: "fas",
+       iconName: pF,
+       icon: [512, 512, HF, oF, vF]
+     }, jF.faArrowUpRightFromSquare = jF.definition, jF.prefix = "fas", jF.iconName = pF, jF.width = 512, jF.height = 512, jF.ligatures = HF, jF.unicode = oF, jF.svgPathData = vF, jF.aliases = HF
+   },
+   8200: (FF, jF, pF) => {
+     var HF = pF(8207);
+     jF.b = {
+       prefix: HF.prefix,
+       iconName: HF.iconName,
+       icon: [HF.width, HF.height, HF.aliases, HF.unicode, HF.svgPathData]
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L436-L440` → after: `L168-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L168-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/176.js#L168-L180) · [Before (L436-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/176.js#L436-L440)

```diff
-     const oC = CC => ({
-       left: CC.left,
-       top: CC.top,
-       right: CC.right,
-       bottom: CC.bottom
+     var pF = "arrows-left-right",
+       HF = ["arrows-h"],
+       oF = "f07e",
+       vF = "M470.6 374.6l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l41.4 41.4-357.5 0 41.4-41.4c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-96 96c-6 6-9.4 14.1-9.4 22.6s3.4 16.6 9.4 22.6l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45. … [truncated]
+     jF.definition = {
+       prefix: "fas",
+       iconName: pF,
+       icon: [576, 512, HF, oF, vF]
+     }, jF.faArrowsLeftRight = jF.definition, jF.prefix = "fas", jF.iconName = pF, jF.width = 576, jF.height = 512, jF.ligatures = HF, jF.unicode = oF, jF.svgPathData = vF, jF.aliases = HF
+   },
+   8224: (FF, jF) => {
+     Object.defineProperty(jF, "__esModule", {
+       value: !0
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L442-L579` → after: `L182-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L182-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/176.js#L182-L194) · [Before (L442-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/176.js#L442-L579)

```diff
- 
-     function aC(CC) {
-       return {
-         x: (CC.left + CC.right) / 2,
-         y: (CC.top + CC.bottom) / 2
-       }
-     }
- 
-     function PC(CC) {
-       return 0 === CC.length ? null : CC.reduce(((CC, DC) => ({
-         left: Math.min(CC.left, DC.left),
-         top: Math.min(CC.top, DC.top),
-         right: Math.max(CC.right, DC.right),
-         bottom: Math.max(CC.bottom, DC.bottom)
-       })))
-     }
- ... (122 more removed lines; see GitHub link above)
+     var pF = "arrows-rotate",
+       HF = [128472, "refresh", "sync"],
+       oF = "f021",
+       vF = "M65.9 228.5c13.3-93 93.4-164.5 190.1-164.5 53 0 101 21.5 135.8 56.2 .2 .2 .4 .4 .6 .6l7.6 7.2-47.9 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32l0-128c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 53.4-11.3-10.7C390.5 28.6 326.5 0 256 0 127 0 20.3 95.4 2.6  … [truncated]
+     jF.definition = {
+       prefix: "fas",
+       iconName: pF,
+       icon: [512, 512, HF, oF, vF]
+     }, jF.faArrowsRotate = jF.definition, jF.prefix = "fas", jF.iconName = pF, jF.width = 512, jF.height = 512, jF.ligatures = HF, jF.unicode = oF, jF.svgPathData = vF, jF.aliases = HF
+   },
+   8207: (FF, jF) => {
+     Object.defineProperty(jF, "__esModule", {
+       value: !0
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L581-L675` → after: `L196-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L196-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/176.js#L196-L240) · [Before (L581-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/176.js#L581-L675)

```diff
-     var oC = lC(10281),
-       aC = lC(3613);
-     const PC = {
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
- ... (79 more removed lines; see GitHub link above)
+     var pF = "arrows-up-down-left-right",
+       HF = ["arrows"],
+       oF = "f047",
+       vF = "M278.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-64 64c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l9.4-9.4 0 114.7-114.7 0 9.4-9.4c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-64 64c-12.5 12.5-12.5 32.8 0 45.3l64 64c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 114.7  … [truncated]
+     jF.definition = {
+       prefix: "fas",
+       iconName: pF,
+       icon: [512, 512, HF, oF, vF]
+     }, jF.faArrowsUpDownLeftRight = jF.definition, jF.prefix = "fas", jF.iconName = pF, jF.width = 512, jF.height = 512, jF.ligatures = HF, jF.unicode = oF, jF.svgPathData = vF, jF.aliases = HF
+   },
+   8228: (FF, jF) => {
+     var pF = "award",
+       HF = [],
+       oF = "f559",
+       vF = "M245.9-25.9c-13.4-8.2-30.3-8.2-43.7 0-24.4 14.9-39.5 18.9-68.1 18.3-15.7-.4-30.3 8.1-37.9 21.9-13.7 25.1-24.8 36.2-49.9 49.9-13.8 7.5-22.2 22.2-21.9 37.9 .7 28.6-3.4 43.7-18.3 68.1-8.2 13.4-8.2 30.3 0 43.7 14.9 24.4 18.9 39.5 18.3 68.1-.4 15.7 8.1 30.3 21.9 37.9 22.1  … [truncated]
+     jF.d = {
+ ... (29 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L677-L705` → after: `L242-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L242-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/176.js#L242-L318) · [Before (L677-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/176.js#L677-L705)

```diff
-     var oC = lC(3613);
-     const aC = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
-       PC = {
-         J: "jump",
-         C: "crouch",
-         A: "attack",
-         P: "attack",
-         U: "use",
-         X: "extra",
-         G: "game",
-         Z: "zoom",
-         D: "drop"
-       };
- 
-     function AC(CC) {
-       return CC ? ["X"] : ["P", "X"]
- ... (13 more removed lines; see GitHub link above)
+     var pF = "bars",
+       HF = ["navicon"],
+       oF = "f0c9",
+       vF = "M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-3 … [truncated]
+     jF.definition = {
+       prefix: "fas",
+       iconName: pF,
+       icon: [448, 512, HF, oF, vF]
+     }, jF.faBars = jF.definition, jF.prefix = "fas", jF.iconName = pF, jF.width = 448, jF.height = 512, jF.ligatures = HF, jF.unicode = oF, jF.svgPathData = vF, jF.aliases = HF
+   },
+   8247: (FF, jF) => {
+     var pF = [128716],
+       HF = "f236",
+       oF = "M32 32c17.7 0 32 14.3 32 32l0 224 224 0 0-128c0-17.7 14.3-32 32-32l160 0c53 0 96 43 96 96l0 224c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-64-448 0 0 64c0 17.7-14.3 32-32 32S0 465.7 0 448L0 64C0 46.3 14.3 32 32 32zm80 160a64 64 0 1 1 128 0 64 64 0 1 1 -128 0z";
+     jF.d = {
+       prefix: "fas",
+ ... (61 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L707-L771` → after: `L320-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L320-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/176.js#L320-L364) · [Before (L707-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/176.js#L707-L771)

```diff
- 
-     function LC(CC, DC, lC) {
-       const oC = CC.querySelector(".InGameUi .TouchComponentsButtons");
-       if (!oC) return KC;
-       const PC = {},
-         AC = {};
-       for (const KC of aC) {
-         const CC = oC.querySelector(`.TouchSlot${KC} > .TouchKey`);
-         if (CC) {
-           var LC, vC;
-           PC[KC] = CC.cloneNode(!0);
-           const DC = (null !== (LC = null === (vC = CC.querySelector(".TouchKeyLabel")) || void 0 === vC ? void 0 : vC.textContent) && void 0 !== LC ? LC : "").split(/\s+/).filter((CC => !/[\d\xd7]/.test(CC))).join(" ");
-           DC && (AC[KC] = DC)
-         }
-       }
-       const bC = DC => {
- ... (49 more removed lines; see GitHub link above)
+     var pF = "bolt",
+       HF = [9889, "zap"],
+       oF = "f0e7",
+       vF = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     jF.definition = {
+       prefix: "fas",
+       iconName: pF,
+       icon: [448, 512, HF, oF, vF]
+     }, jF.faBolt = jF.definition, jF.prefix = "fas", jF.iconName = pF, jF.width = 448, jF.height = 512, jF.ligatures = HF, jF.unicode = oF, jF.svgPathData = vF, jF.aliases = HF
+   },
+   8286: (FF, jF) => {
+     var pF = "boot",
+       HF = [129406],
+       oF = "f782",
+       vF = "M0 32C0 14.3 14.3 0 32 0L288 0c17.7 0 32 14.3 32 32l0 48c0 17.7-14.3 32-32 32l-72 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l72 0 0 48-72 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l104 0c70.7 0 128 57.3 128 128L0 384 0 32zM0 432l448 0 0 28.7c0 12.4-4.5 24.4-12.7 33.8-9.7 11.1-2 … [truncated]
+     jF.e = {
+ ... (29 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L773-L817` → after: `L366-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L366-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/176.js#L366-L441) · [Before (L773-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/176.js#L773-L817)

```diff
-     var oC = lC(10281),
-       aC = lC(10274),
-       PC = lC(3613),
-       AC = lC(3671);
-     const KC = 2,
-       LC = new Set(["effects"]),
-       vC = (CC, DC, lC) => {
-         const oC = (0, aC.t)(DC).includes(CC) ? CC : (0, aC.t)(CC).includes(DC) ? DC : null;
-         if (null === oC || "joystick" === oC || "chat" === oC) return !1;
-         const KC = oC === CC ? DC : CC;
-         if ("menu" === oC) return (0, AC.y)(KC, lC.hudElements[KC]);
-         if ("hotbar" !== oC || !(0, aC.A)(KC)) return !0;
-         if ((0, PC.Q)(lC.hudElements[KC]) || (0, PC.Q)(lC.hudElements.inventory)) return !1;
-         return !(lC.hudLocked.includes(KC) || lC.hudLocked.includes("inventory")) || (0, PC.P)(lC.hudElements.hotbar)
-       };
- 
- ... (29 more removed lines; see GitHub link above)
+     var pF = "camera",
+       HF = [62258, "camera-alt"],
+       oF = "f030",
+       vF = "M149.1 64.8L138.7 96 64 96C28.7 96 0 124.7 0 160L0 416c0 35.3 28.7 64 64 64l384 0c35.3 0 64-28.7 64-64l0-256c0-35.3-28.7-64-64-64l-74.7 0-10.4-31.2C356.4 45.2 338.1 32 317.4 32L194.6 32c-20.7 0-39 13.2-45.5 32.8zM256 192a96 96 0 1 1 0 192 96 96 0 1 1 0-192z";
+     jF.definition = {
+       prefix: "fas",
+       iconName: pF,
+       icon: [512, 512, HF, oF, vF]
+     }, jF.faCamera = jF.definition, jF.prefix = "fas", jF.iconName = pF, jF.width = 512, jF.height = 512, jF.ligatures = HF, jF.unicode = oF, jF.svgPathData = vF, jF.aliases = HF
+   },
+   8305: (FF, jF, pF) => {
+     var HF = pF(8309);
+     jF.e = {
+       prefix: HF.prefix,
+       iconName: HF.iconName,
+       icon: [HF.width, HF.height, HF.aliases, HF.unicode, HF.svgPathData]
+ ... (60 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L819-L820` → after: `L443-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L443-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/176.js#L443-L451) · [Before (L819-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/176.js#L819-L820)

```diff
-     const oC = "controllerOpenKeyboard",
-       aC = "controllerKeyboardVisible"
+     var pF = "cart-shopping",
+       HF = [128722, "shopping-cart"],
+       oF = "f07a",
+       vF = "M24-16C10.7-16 0-5.3 0 8S10.7 32 24 32l45.3 0c3.9 0 7.2 2.8 7.9 6.6l52.1 286.3c6.2 34.2 36 59.1 70.8 59.1L456 384c13.3 0 24-10.7 24-24s-10.7-24-24-24l-255.9 0c-11.6 0-21.5-8.3-23.6-19.7l-5.1-28.3 303.6 0c30.8 0 57.2-21.9 62.9-52.2L568.9 69.9C572.6 50.2 557.5 32 537.4  … [truncated]
+     jF.definition = {
+       prefix: "fas",
+       iconName: pF,
+       icon: [640, 512, HF, oF, vF]
+     }, jF.faCartShopping = jF.definition, jF.prefix = "fas", jF.iconName = pF, jF.width = 640, jF.height = 512, jF.ligatures = HF, jF.unicode = oF, jF.svgPathData = vF, jF.aliases = HF
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L822-L829` → after: `L453-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L453-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/176.js#L453-L521) · [Before (L822-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/176.js#L822-L829)

```diff
-   10176: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => iC,
-       e: () => xC,
-       f: () => EC,
-       j: () => RC,
-       k: () => nC,
-       n: () => wC
+   8355: (FF, jF) => {
+     var pF = "check",
+       HF = [10003, 10004],
+       oF = "f00c",
+       vF = "M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z";
+     jF.c = {
+       prefix: "fas",
+       iconName: pF,
+       icon: [448, 512, HF, oF, vF]
+     }, jF.f = jF.c
+   },
+   8358: (FF, jF) => {
+     var pF = "chess-knight",
+       HF = [9822],
+       oF = "f441",
+       vF = "M192-32c106 0 192 86 192 192l0 133.5c0 17-6.8 33.2-18.7 45.2L320 384 370.8 434.7c8.5 8.5 13.2 20 13.2 32 0 25-20.3 45.2-45.2 45.3L45.3 512c-25 0-45.2-20.3-45.2-45.3 0-12 4.8-23.5 13.2-32L64 384 64 349.4c0-18.7 8.2-36.4 22.3-48.6l89.7-76.8-48 0-12.1 12.1c-12.7 12.7-30  … [truncated]
+ ... (53 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L831-L917` → after: `L523-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L523-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/176.js#L523-L535) · [Before (L831-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/176.js#L831-L917)

```diff
-     var oC = lC(382),
-       aC = lC(81),
-       PC = lC(1692),
-       AC = lC(1312),
-       KC = lC(29),
-       LC = lC(46),
-       vC = lC(10168);
-     const bC = "quickChatPhrases",
-       cC = "quickChatCustomPhrasesChanged",
-       hC = {
-         "quickChat:gg": "gg",
-         "quickChat:hi": "hi",
-         "quickChat:thanks": "thanks",
-         "quickChat:gl": "gl",
-         "quickChat:brb": "brb",
-         "quickChat:yes": "yes",
- ... (71 more removed lines; see GitHub link above)
+     var pF = "circle-info",
+       HF = ["info-circle"],
+       oF = "f05a",
+       vF = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM224 160a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zm-8 64l48 0c13.3 0 24 10.7 24 24l0 88 8 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-80 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-64-24 0c-13.3 0-24-10.7-24-24s10.7-24 24-24z";
+     jF.definition = {
+       prefix: "fas",
+       iconName: pF,
+       icon: [512, 512, HF, oF, vF]
+     }, jF.faCircleInfo = jF.definition, jF.prefix = "fas", jF.iconName = pF, jF.width = 512, jF.height = 512, jF.ligatures = HF, jF.unicode = oF, jF.svgPathData = vF, jF.aliases = HF
+   },
+   8393: (FF, jF) => {
+     Object.defineProperty(jF, "__esModule", {
+       value: !0
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L919-L944` → after: `L537-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L537-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/176.js#L537-L560) · [Before (L919-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/176.js#L919-L944)

```diff
-     const oC = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
-     const aC = new class {
-         constructor() {
-           this.lastSendMs = -1 / 0
-         }
-         claim(CC) {
-           return !(CC - this.lastSendMs < 2e3) && (this.lastSendMs = CC, !0)
-         }
-         nextClaimMs() {
-           return this.lastSendMs + 2e3
-         }
-       },
-       PC = (CC, DC, lC) => {
-         if (!CC.startsWith("/")) return [];
-         const oC = [];
-         for (let aC = DC.length - 1; aC >= 0 && oC.length < lC; aC--) {
- ... (10 more removed lines; see GitHub link above)
+     var pF = "circle-plus",
+       HF = ["plus-circle"],
+       oF = "f055",
+       vF = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM232 344l0-64-64 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l64 0 0-64c0-13.3 10.7-24 24-24s24 10.7 24 24l0 64 64 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-64 0 0 64c0 13.3-10.7 24-24 24s-24-10.7-24-24z";
+     jF.definition = {
+       prefix: "fas",
+       iconName: pF,
+       icon: [512, 512, HF, oF, vF]
+     }, jF.faCirclePlus = jF.definition, jF.prefix = "fas", jF.iconName = pF, jF.width = 512, jF.height = 512, jF.ligatures = HF, jF.unicode = oF, jF.svgPathData = vF, jF.aliases = HF
+   },
+   8397: (FF, jF) => {
+     var pF = "circle-xmark",
+       HF = [61532, "times-circle", "xmark-circle"],
+       oF = "f057",
+       vF = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c9.4-9.4 24.6-9.4 33.9 0l55 55 55-55c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9l-55 55 55 55c9.4 9.4 9.4 24.6 0 33.9s-24.6 9.4-33.9 0l-55-55-55 55c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l55-55-55-55c-9.4-9.4-9.4- … [truncated]
+     jF.e = {
+ ... (8 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L946-L1014` → after: `L562-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L562-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/176.js#L562-L570) · [Before (L946-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/176.js#L946-L1014)

```diff
-     var oC = lC(22),
-       aC = lC(1541),
-       PC = lC(125);
-     const AC = {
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
- ... (53 more removed lines; see GitHub link above)
+     var pF = "clock-rotate-left",
+       HF = ["history"],
+       oF = "f1da",
+       vF = "M288 64c106 0 192 86 192 192S394 448 288 448c-65.2 0-122.9-32.5-157.6-82.3-10.1-14.5-30.1-18-44.6-7.9s-18 30.1-7.9 44.6C124.1 468.6 201 512 288 512 429.4 512 544 397.4 544 256S429.4 0 288 0C202.3 0 126.5 42.1 80 106.7L80 80c0-17.7-14.3-32-32-32S16 62.3 16 80l0 112c0 1 … [truncated]
+     jF.definition = {
+       prefix: "fas",
+       iconName: pF,
+       icon: [576, 512, HF, oF, vF]
+     }, jF.faClockRotateLeft = jF.definition, jF.prefix = "fas", jF.iconName = pF, jF.width = 576, jF.height = 512, jF.ligatures = HF, jF.unicode = oF, jF.svgPathData = vF, jF.aliases = HF
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1016-L1021` → after: `L572-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L572-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/176.js#L572-L1019) · [Before (L1016-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/176.js#L1016-L1021)

```diff
-   10262: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => aC,
-       i: () => AC,
-       m: () => KC,
-       n: () => LC
+   8412: (FF, jF) => {
+     var pF = "cloud-snow",
+       HF = [127784],
+       oF = "f742",
+       vF = "M96 320c-53 0-96-43-96-96 0-42.5 27.6-78.6 65.9-91.2-1.3-6.7-1.9-13.7-1.9-20.8 0-61.9 50.1-112 112-112 43.1 0 80.5 24.3 99.2 60 14.7-17.1 36.5-28 60.8-28 44.2 0 80 35.8 80 80 0 5.5-.6 10.8-1.6 16 .5 0 1.1 0 1.6 0 53 0 96 43 96 96s-43 96-96 96L96 320zm0 72l0 16 16 0c13 … [truncated]
+     jF.c = {
+       prefix: "fas",
+       iconName: pF,
+       icon: [512, 512, HF, oF, vF]
+     }, jF.f = jF.c
+   },
+   8407: (FF, jF) => {
+     var pF = "clover",
+       HF = [],
+       oF = "e139",
+       vF = "M310.4 16C346.6 16 376 45.4 376 81.7l0 5.2c0 11.2-2.7 22.3-7.8 32.2l-2.3 4.2-20.1 33.5c-1.1 1.9-1.2 3.4-1.1 4.5 .2 1.3 .9 2.7 2.1 3.9s2.6 1.9 3.9 2.1c1.1 .2 2.6 .1 4.5-1.1l33.5-20.1 4.2-2.3c10-5.1 21-7.8 32.2-7.8l5.2 0c36.2 0 65.6 29.4 65.6 65.7 0 17.4-6.9 34.1-19.2 4 … [truncated]
+ ... (432 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1023-L1062` → after: `L1021-L2942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1021-L2942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/176.js#L1021-L2942) · [Before (L1023-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/176.js#L1023-L1062)

```diff
-     var oC = lC(29);
-     const aC = "touchSprintChanged";
-     let PC = !0;
- 
-     function AC() {
-       return PC
-     }
- 
-     function KC(CC) {
-       CC !== PC && (PC = CC, oC.h.zb(aC, CC))
-     }
- 
-     function LC(CC, DC) {
-       return null !== CC && null !== DC && CC > DC
-     }
-   },
- ... (24 more removed lines; see GitHub link above)
+     var pF = "file-lines",
+       HF = [128441, 128462, 61686, "file-alt", "file-text"],
+       oF = "f15c",
+       vF = "M0 64C0 28.7 28.7 0 64 0L213.5 0c17 0 33.3 6.7 45.3 18.7L365.3 125.3c12 12 18.7 28.3 18.7 45.3L384 448c0 35.3-28.7 64-64 64L64 512c-35.3 0-64-28.7-64-64L0 64zm208-5.5l0 93.5c0 13.3 10.7 24 24 24L325.5 176 208 58.5zM120 256c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13. … [truncated]
+     jF.definition = {
+       prefix: "fas",
+       iconName: pF,
+       icon: [384, 512, HF, oF, vF]
+     }, jF.faFileLines = jF.definition, jF.prefix = "fas", jF.iconName = pF, jF.width = 384, jF.height = 512, jF.ligatures = HF, jF.unicode = oF, jF.svgPathData = vF, jF.aliases = HF
+   },
+   8625: (FF, jF, pF) => {
+     var HF = pF(8614);
+     jF.b = {
+       prefix: HF.prefix,
+       iconName: HF.iconName,
+       icon: [HF.width, HF.height, HF.aliases, HF.unicode, HF.svgPathData]
+ ... (1906 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1064-L1068` → after: `L2944-L2953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR2944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L2944-L2953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/176.js#L2944-L2953) · [Before (L1064-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/176.js#L1064-L1068)

```diff
-       d: () => PC,
-       h: () => aC,
-       l: () => AC,
-       n: () => oC
-     })
+       b: () => oF,
+       d: () => vF
+     });
+     var HF = {
+         prefix: "fas",
+         iconName: "shirt",
+         icon: [640, 512, [128085, "t-shirt", "tshirt"], "f553", "M320.2 112c44.2 0 80-35.8 80-80l53.5 0c17 0 33.3 6.7 45.3 18.7L617.6 169.4c12.5 12.5 12.5 32.8 0 45.3l-50.7 50.7c-12.5 12.5-32.8 12.5-45.3 0l-41.4-41.4 0 224c0 35.3-28.7 64-64 64l-192 0c-35.3 0-64-28.7-64-64l0-224-4 … [truncated]
+       },
+       oF = HF,
+       vF = HF
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/177.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/177.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703)

#### 1. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L4-L88` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/177.js#L4-L13) · [Before (L4-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/177.js#L4-L88)

```diff
-   38756: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => yC,
-       f: () => iC,
-       j: () => hC,
-       m: () => cC
-     });
-     var oC = lC(35823),
-       aC = lC(3597),
-       PC = lC(3603),
-       AC = lC(10116),
-       KC = lC(1692),
-       LC = lC(81),
-       vC = lC(100),
-       bC = lC(1431);
- 
- ... (69 more removed lines; see GitHub link above)
+   9706: (FF, jF) => {
+     var pF = "youtube",
+       HF = [61802],
+       oF = "f167",
+       vF = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
+     jF.e = {
+       prefix: "fab",
+       iconName: pF,
+       icon: [576, 512, HF, oF, vF]
+     }, jF.h = jF.e
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L90-L108` → after: `L15-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L15-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/177.js#L15-L24) · [Before (L90-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/177.js#L90-L108)

```diff
-   10116: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => PC,
-       g: () => aC
-     });
-     let oC = null;
-     const aC = function(CC) {
-         const DC = {
-           cycle: CC,
-           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
-         };
-         return oC = DC, () => {
-           oC === DC && (oC = null)
-         }
-       },
-       PC = () => {
- ... (3 more removed lines; see GitHub link above)
+   38336: (FF, jF) => {
+     var pF = "anchor",
+       HF = [9875],
+       oF = "f13d",
+       vF = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+     jF.e = {
+       prefix: "fas",
+       iconName: pF,
+       icon: [576, 512, HF, oF, vF]
+     }, jF.f = jF.e
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L110-L112` → after: `L26-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/177.js#L26-L28) · [Before (L110-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/177.js#L110-L112)

```diff
-   40754: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => AC
+   8284: (FF, jF) => {
+     Object.defineProperty(jF, "__esModule", {
+       value: !0
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L114-L144` → after: `L30-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L30-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/177.js#L30-L38) · [Before (L114-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/177.js#L114-L144)

```diff
-     var oC = lC(40746),
-       aC = lC(1431);
-     const PC = 1.5;
- 
-     function AC(CC) {
-       let {
-         zoom: DC,
-         zoomInLabel: lC,
-         zoomOutLabel: AC
-       } = CC;
-       return (0, aC.jsxs)("div", {
-         className: "ClientGameMapZoomControls",
-         children: [(0, aC.jsx)("button", {
-           type: "button",
-           "aria-label": lC,
-           disabled: DC.view.zoom >= oC.b,
- ... (15 more removed lines; see GitHub link above)
+     var pF = "bolt",
+       HF = [9889, "zap"],
+       oF = "f0e7",
+       vF = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     jF.definition = {
+       prefix: "fas",
+       iconName: pF,
+       icon: [448, 512, HF, oF, vF]
+     }, jF.faBolt = jF.definition, jF.prefix = "fas", jF.iconName = pF, jF.width = 448, jF.height = 512, jF.ligatures = HF, jF.unicode = oF, jF.svgPathData = vF, jF.aliases = HF
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L146-L168` → after: `L40-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L40-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/177.js#L40-L49) · [Before (L146-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/177.js#L146-L168)

```diff
-   40619: (CC, DC, lC) => {
-     function oC(CC, DC, lC) {
-       var oC;
-       const {
-         width: aC,
-         height: PC
-       } = lC, AC = null !== (oC = CC.text) && void 0 !== oC ? oC : CC, KC = (AC.x / 100 - .5) * aC, LC = (AC.y / 100 - .5) * PC, vC = aC / 2 - DC.x;
-       if (null !== CC.text && Math.abs(KC) <= vC && LC >= DC.top - PC / 2 && LC <= PC / 2 - DC.bottom) return {
-         x: AC.x,
-         y: AC.y
-       };
-       const bC = Math.min(0 === KC ? 1 / 0 : vC / Math.abs(KC), LC > 0 ? (PC / 2 - DC.bottom) / LC : LC < 0 ? (DC.top - PC / 2) / LC : 1 / 0);
-       return !Number.isFinite(bC) || bC < 0 ? {
-         x: 50,
-         y: 50
-       } : {
- ... (7 more removed lines; see GitHub link above)
+   8373: (FF, jF) => {
+     var pF = "circle",
+       HF = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
+       oF = "f111",
+       vF = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
+     jF.c = {
+       prefix: "fas",
+       iconName: pF,
+       icon: [512, 512, HF, oF, vF]
+     }, jF.e = jF.c
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L170-L239` → after: `L51-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L51-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/177.js#L51-L60) · [Before (L170-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/177.js#L170-L239)

```diff
-   40654: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => AC
-     });
-     const oC = 4,
-       aC = 12e3,
-       PC = 1e3;
-     class AC {
-       constructor() {
-         let {
-           limit: CC = oC,
-           windowMs: DC = aC,
-           spacingMs: lC = PC,
-           now: AC = Date.now
-         } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         this.sent = [], this.lastSentAt = -1 / 0, this.timer = null, this.listeners = new Set, this.priority = new Set, this.limit = void 0, this.windowMs = void 0, this.spacingMs = void 0, this.now = void 0, this.limit = CC, this.windowMs = DC, this.spacingMs = lC, this.now = AC
- ... (54 more removed lines; see GitHub link above)
+   38345: (FF, jF) => {
+     var pF = "cloud",
+       HF = [9729],
+       oF = "f0c2",
+       vF = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
+     jF.b = {
+       prefix: "fas",
+       iconName: pF,
+       icon: [576, 512, HF, oF, vF]
+     }, jF.c = jF.b
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L241-L313` → after: `L62-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L62-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/177.js#L62-L71) · [Before (L241-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/177.js#L241-L313)

```diff
-   40746: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => aC,
-       d: () => oC,
-       g: () => LC,
-       j: () => bC,
-       l: () => hC,
-       n: () => cC
-     });
-     const oC = {
-         zoom: 1,
-         x: 0,
-         y: 0
-       },
-       aC = 12,
-       PC = {
- ... (57 more removed lines; see GitHub link above)
+   38354: (FF, jF) => {
+     var pF = "club",
+       HF = [9827],
+       oF = "f327",
+       vF = "M380 160.1c2.6-10.2 4-21 4-32.1 0-70.7-57.3-128-128-128S128 57.3 128 128c0 11.1 1.4 21.8 4 32.1-1.3 0-2.7-.1-4-.1-70.7 0-128 57.3-128 128S57.3 416 128 416c38.2 0 72.5-16.8 96-43.3l0 75.3-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32s-14.3-32-32-3 … [truncated]
+     jF.b = {
+       prefix: "fas",
+       iconName: pF,
+       icon: [512, 512, HF, oF, vF]
+     }, jF.f = jF.b
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L315-L334` → after: `L73-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L73-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/177.js#L73-L82) · [Before (L315-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/177.js#L315-L334)

```diff
-   40662: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => AC
-     });
-     var oC = lC(81),
-       aC = lC(40621),
-       PC = lC(1431);
- 
-     function AC(CC) {
-       let {
-         icon: DC
-       } = CC;
-       const lC = (0, oC.useCallback)((CC => {
-         null === CC || void 0 === CC || CC.replaceChildren((0, aC.e)(DC))
-       }), [DC]);
-       return (0, PC.jsx)("span", {
- ... (4 more removed lines; see GitHub link above)
+   38361: (FF, jF) => {
+     var pF = "diamond",
+       HF = [9830],
+       oF = "f219",
+       vF = "M17 215L215 17C225.9 6.1 240.6 0 256 0s30.1 6.1 41 17L495 215c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41L297 495c-10.9 10.9-25.6 17-41 17s-30.1-6.1-41-17L17 297C6.1 286.1 0 271.4 0 256s6.1-30.1 17-41z";
+     jF.d = {
+       prefix: "fas",
+       iconName: pF,
+       icon: [512, 512, HF, oF, vF]
+     }, jF.h = jF.d
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L336-L464` → after: `L84-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L84-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/177.js#L84-L93) · [Before (L336-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/177.js#L336-L464)

```diff
-   40621: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => wC,
-       g: () => nC
-     });
-     const oC = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoAD8h2L8Cqz6T4IxLsVwyZwTb+CYAZ9imCI5Gx+cisEK73/7jYLRFcKtxqcIwzPE+BymgXwAABikVOyJwpyoAAAAAElFTkSuQmCC",
-       aC = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAUUlEQVR4nGNgIAP8x4FRwH8w+OqOim+LYyiGSLzQR8G/DipgKgy2Vvqfc+INmEZm4zQRphCniTA3wRXeFseuECQIwlfbmMEYxsfqc2KChyAAANDbei83hMJpAAAAAElFTkSuQmCC",
-       PC = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAVElEQVR4nGNgIAP8x4FRwH8QePfuFQq+dO44hmKwxOMHN1Hw4b3bMRW6unv/zznxBkwjs3GaCFOI00SYm2AKQWysCkGCILxm6TwwhvGx+pyY4CEIAG45h2BiJfmeAAAAAElFTkSuQmCC";
-     var AC = lC(40630);
-     const KC = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIAP8J0bs//M750GCKPg5Qgyh8OT2Vf870vxR8MntqzAVysnL/wcBmCIQAIlhVQjCMIUwPobCjAC7/+XZSSgYJIZVoZGWKlwRiI1NISwosGHSAAAPvV+9cOwRMQAAAABJRU5ErkJggg==";
-     var LC = lC(40638);
-     var vC = lC(40645);
-     var bC = lC(40652);
-     const cC = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADwAAAA8CAYAAAA6/NlyAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAf0lEQVR4nO3VsQkEIRCG0ek/MbwWbMXk4u1kOBi4bWANhA0U3oM/9zOZCAAAAAAm8lf/Nza+1+NiNym4BKfgEjxOCR6Th7ZPX9rsI2I3Q/AluAnugvOU4Fw8M6vnKnaTgkvwEFyC8/TgtniWZovdpOAS3AR3we2UYAAAAI … [truncated]
-     lC(81);
-     const hC = lC.p + "static/media/quest_search.b4f00072d5f134fdf189ecb8a48edc99.svg";
- ... (113 more removed lines; see GitHub link above)
+   8653: (FF, jF) => {
+     var pF = "flag",
+       HF = [127988, 61725],
+       oF = "f024",
+       vF = "M64 32C64 14.3 49.7 0 32 0S0 14.3 0 32L0 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-121.6 62.7-18.8c41.9-12.6 87.1-8.7 126.2 10.9 42.7 21.4 92.5 24 137.2 7.2l37.1-13.9c12.5-4.7 20.8-16.6 20.8-30l0-247.7c0-23-24.2-38-44.8-27.7l-11.8 5.9c-44.9 22.5-97.8 22.5-142.8 0-36.4- … [truncated]
+     jF.e = {
+       prefix: "fas",
+       iconName: pF,
+       icon: [448, 512, HF, oF, vF]
+     }, jF.h = jF.e
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L466-L664` → after: `L95-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L95-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/177.js#L95-L104) · [Before (L466-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/177.js#L466-L664)

```diff
-   40771: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => yC
-     });
-     var oC = lC(1214),
-       aC = lC.n(oC),
-       PC = lC(35868),
-       AC = lC(5584),
-       KC = lC(1700),
-       LC = lC(2203),
-       vC = lC(4029),
-       bC = lC(1312),
-       cC = lC(1431);
- 
-     function hC(CC) {
-       let {
- ... (183 more removed lines; see GitHub link above)
+   8791: (FF, jF) => {
+     var pF = "heart",
+       HF = [128153, 128154, 128155, 128156, 128420, 129293, 129294, 129505, 9829, 10084, 61578],
+       oF = "f004",
+       vF = "M241 87.1l15 20.7 15-20.7C296 52.5 336.2 32 378.9 32 452.4 32 512 91.6 512 165.1l0 2.6c0 112.2-139.9 242.5-212.9 298.2-12.4 9.4-27.6 14.1-43.1 14.1s-30.8-4.6-43.1-14.1C139.9 410.2 0 279.9 0 167.7l0-2.6C0 91.6 59.6 32 133.1 32 175.8 32 216 52.5 241 87.1z";
+     jF.b = {
+       prefix: "fas",
+       iconName: pF,
+       icon: [512, 512, HF, oF, vF]
+     }, jF.f = jF.b
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L666-L674` → after: `L106-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L106-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/177.js#L106-L115) · [Before (L666-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/177.js#L666-L674)

```diff
-   40774: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => aC
-     });
-     var oC = lC(38480);
- 
-     function aC(CC, DC) {
-       CC.playSound(DC, (0, oC.f)("rpgHandleSmallLeather"), 1, 1), CC.playSound(DC, "chestOpen", .6, 1)
-     }
+   38368: (FF, jF) => {
+     var pF = "hexagon",
+       HF = [11043],
+       oF = "f312",
+       vF = "M33.5 220.3c-12.7 22.2-12.7 49.4 0 71.5l96.2 168.1c12.8 22.4 36.7 36.2 62.5 36.2l191.6 0c25.8 0 49.7-13.8 62.5-36.2l96.2-168.1c12.7-22.2 12.7-49.4 0-71.5L446.3 52.2C433.5 29.8 409.6 16 383.8 16L192.2 16c-25.8 0-49.7 13.8-62.5 36.2L33.5 220.3z";
+     jF.b = {
+       prefix: "fas",
+       iconName: pF,
+       icon: [576, 512, HF, oF, vF]
+     }, jF.c = jF.b
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L676-L754` → after: `L117-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L117-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/177.js#L117-L137) · [Before (L676-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/177.js#L676-L754)

```diff
-   40737: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => KC
-     });
-     var oC = lC(81),
-       aC = lC(40746);
-     const PC = 4,
-       AC = .0015;
- 
-     function KC(CC, DC, lC, KC) {
-       const [LC, vC] = (0, oC.useState)(aC.d);
-       (0, oC.useEffect)((() => {
-         vC(aC.d)
-       }), [lC]), (0, oC.useEffect)((() => {
-         const lC = CC.current;
-         if (!DC || !lC) return;
- ... (63 more removed lines; see GitHub link above)
+   9009: (FF, jF) => {
+     var pF = "moon",
+       HF = [127769, 9214],
+       oF = "f186",
+       vF = "M256 0C114.6 0 0 114.6 0 256S114.6 512 256 512c68.8 0 131.3-27.2 177.3-71.4 7.3-7 9.4-17.9 5.3-27.1s-13.7-14.9-23.8-14.1c-4.9 .4-9.8 .6-14.8 .6-101.6 0-184-82.4-184-184 0-72.1 41.5-134.6 102.1-164.8 9.1-4.5 14.3-14.3 13.1-24.4S322.6 8.5 312.7 6.3C294.4 2.2 275.4 0 256 … [truncated]
+     jF.c = {
+       prefix: "fas",
+       iconName: pF,
+       icon: [512, 512, HF, oF, vF]
+     }, jF.f = jF.c
+   },
+   9110: (FF, jF) => {
+     var pF = "person-military-pointing",
+       HF = [],
+       oF = "e54a",
+       vF = "M214.9 14.1C202 15.2 192 26 192 39 192 52.8 203.2 64 217 64l151 0c8.8 0 16-7.2 16-16l0-30.6C384 8 376 .7 366.7 1.4L214.9 14.1zM208 112c0 44.2 35.8 80 80 80s80-35.8 80-80c0-5.5-.6-10.8-1.6-16L209.6 96c-1 5.2-1.6 10.5-1.6 16zM40 224c-22.1 0-40 17.9-40 40s17.9 40 40 40l1 … [truncated]
+ ... (5 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L756-L759` → after: `L139-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L139-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/177.js#L139-L141) · [Before (L756-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/177.js#L756-L759)

```diff
-   35868: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => aC,
-       f: () => AC
+   8123: (FF, jF) => {
+     Object.defineProperty(jF, "__esModule", {
+       value: !0
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L761-L1002` → after: `L143-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L143-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/177.js#L143-L150) · [Before (L761-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/177.js#L761-L1002)

```diff
-     const oC = [{
-       threshold: 10n ** 180n,
-       suffix: "NoQig"
-     }, {
-       threshold: 10n ** 177n,
-       suffix: "OcQig"
-     }, {
-       threshold: 10n ** 174n,
-       suffix: "SpQig"
-     }, {
-       threshold: 10n ** 171n,
-       suffix: "SQig"
-     }, {
-       threshold: 10n ** 168n,
-       suffix: "QiQig"
-     }, {
- ... (226 more removed lines; see GitHub link above)
+     var pF = "plus",
+       HF = [10133, 61543, "add"],
+       oF = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
+     jF.definition = {
+       prefix: "fas",
+       iconName: pF,
+       icon: [448, 512, HF, "2b", oF]
+     }, jF.faPlus = jF.definition, jF.prefix = "fas", jF.iconName = pF, jF.width = 448, jF.height = 512, jF.ligatures = HF, jF.unicode = "2b", jF.svgPathData = oF, jF.aliases = HF
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L1004-L1005` → after: `L152-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L152-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/177.js#L152-L161) · [Before (L1004-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/177.js#L1004-L1005)

```diff
-   20008: CC => {
-     CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAFT2lUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNS41LjAiPgog … [truncated]
+   9284: (FF, jF) => {
+     var pF = "snowflake",
+       HF = [10052, 10054],
+       oF = "f2dc",
+       vF = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
+     jF.c = {
+       prefix: "fas",
+       iconName: pF,
+       icon: [512, 512, HF, oF, vF]
+     }, jF.f = jF.c
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L1007-L1008` → after: `L163-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L163-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/177.js#L163-L172) · [Before (L1007-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/177.js#L1007-L1008)

```diff
-   22049: CC => {
-     CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAABgWlDQ1BzUkdCIElFQzYxOTY2LTIuMQAAKJF1kc8rRFEUxz9miMYIsbCweGlYDflREymLmRgKizHKYPPmmTejZsbrvZFkq2wVJTZ+LfgL2CprpYiUbFkTG/ScZ6Zmkjm3c8/nfu89p3vPBVc0rWWsym7IZHNmJBxUZmKzSvUzNbTSyCAeVbOMiamRKGXt444K … [truncated]
+   38371: (FF, jF) => {
+     var pF = "spade",
+       HF = [9824],
+       oF = "f2f4",
+       vF = "M220.6 14.9C230.1 5.3 243 0 256.5 0s26.4 5.3 35.9 14.9L475 197.5c50 50 50 131 0 181s-131 50-181 0l-5.5-5.5 0 75 32 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-128 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l32 0 0-75-5.5 5.5c-50 50-131 50-181 0s-50-131 0-181L220.6 14.9z";
+     jF.d = {
+       prefix: "fas",
+       iconName: pF,
+       icon: [512, 512, HF, oF, vF]
+     }, jF.e = jF.d
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L1010-L1011` → after: `L174-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L174-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/177.js#L174-L183) · [Before (L1010-L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/177.js#L1010-L1011)

```diff
-   24421: CC => {
-     CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGtJREFUGJVjYKAC+A/FDAwMDAxMuBR9fr6D4esduAasCv9/fr6D4cX7yyiC6Ar/f36+g4GBgYFBQlAXp0K4InTTGBgYGBjRrYOZxPTVg4FbBUUNROHXO6iYgYHhv3eYEHafImMXfz6siggCADC+M1RlDaxOAAAAAElFTkSuQmCC"
+   9297: (FF, jF) => {
+     var pF = "sparkle",
+       HF = [],
+       oF = "e5d6",
+       vF = "M278.5 15.6C275 6.2 266 0 256 0s-19 6.2-22.5 15.6L174.2 174.2 15.6 233.5C6.2 237 0 246 0 256s6.2 19 15.6 22.5l158.6 59.4 59.4 158.6C237 505.8 246 512 256 512s19-6.2 22.5-15.6l59.4-158.6 158.6-59.4C505.8 275 512 266 512 256s-6.2-19-15.6-22.5L337.8 174.2 278.5 15.6z";
+     jF.b = {
+       prefix: "fas",
+       iconName: pF,
+       icon: [512, 512, HF, oF, vF]
+     }, jF.d = jF.b
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L1013-L1014` → after: `L185-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L185-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/177.js#L185-L194) · [Before (L1013-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/177.js#L1013-L1014)

```diff
-   26042: CC => {
-     CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAE9JREFUGJVjYCASMKLx/+OSR1b4/z9PMqqqL3OxGcbwHxl3MXj9/8+T/B+LLQgNNVHm/6E24FT4f2qRG9xUXAqRFTHgUoiuCNnNWD1COQAAFWcvZJ927BwAAAAASUVORK5CYII="
+   38380: (FF, jF) => {
+     var pF = "square",
+       HF = [9632, 9723, 9724, 61590],
+       oF = "f0c8",
+       vF = "M64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32z";
+     jF.c = {
+       prefix: "fas",
+       iconName: pF,
+       icon: [448, 512, HF, oF, vF]
+     }, jF.e = jF.c
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L1016-L1017` → after: `L196-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L196-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/177.js#L196-L205) · [Before (L1016-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/177.js#L1016-L1017)

```diff
-   27708: CC => {
-     CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAH1JREFUGJVjYKAC+A/FDAwMDAxMuBSdyDdkWLzBGKYBq8L/J+wNGR4se4IiiK7w/wl7QwYGBgYGBS0ZnArhih5cQzUNWeH/E/mGcAUKWjIMtwuZGGIDzjIwMDAwwgkGBob/UIfDQWzAWQbvMCHGraveYXoCGbv482HxJxEAAJssJtLE … [truncated]
+   9315: (FF, jF) => {
+     var pF = "star",
+       HF = [11088, 61446],
+       oF = "f005",
+       vF = "M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 1 … [truncated]
+     jF.b = {
+       prefix: "fas",
+       iconName: pF,
+       icon: [576, 512, HF, oF, vF]
+     }, jF.c = jF.b
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L1019-L1020` → after: `L207-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L207-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/177.js#L207-L215) · [Before (L1019-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/177.js#L1019-L1020)

```diff
-   27729: CC => {
-     CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAItJREFUGJVjYKAA/Ifh3nJb/Arv7E79X+Mp+p+BgeH/1EYX7Ir299n8v7M79f/+PhuYyQwMDAwMTOgqZXU1GR5fvs4gq6vJcGd3KswpDCzoCmGKHl++zrB3901UybBACwYGBob/NZ6icLfBMFSOgRHJbQwMDAwMjkVHGMICLRiRDVq1 … [truncated]
+   38382: (FF, jF) => {
+     var pF = [9728],
+       HF = "f185",
+       oF = "M288-32c8.4 0 16.3 4.4 20.6 11.7L364.1 72.3 468.9 46c8.2-2 16.9 .4 22.8 6.3S500 67 498 75.1l-26.3 104.7 92.7 55.5c7.2 4.3 11.7 12.2 11.7 20.6s-4.4 16.3-11.7 20.6L471.7 332.1 498 436.8c2 8.2-.4 16.9-6.3 22.8S477 468 468.9 466l-104.7-26.3-55.5 92.7c-4.3 7.2-12.2 11.7-20 … [truncated]
+     jF.b = {
+       prefix: "fas",
+       iconName: "sun",
+       icon: [576, 512, pF, HF, oF]
+     }, jF.e = jF.b
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L1022-L1023` → after: `L217-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L217-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/177.js#L217-L226) · [Before (L1022-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/177.js#L1022-L1023)

```diff
-   40630: CC => {
-     CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAASElEQVR4nGNgIAP8x4FRwP9sF+X/XVEGKDjbRRlDMVjww44uFHyyKw5TIUjC2n4BXBGIjVMh0SaSpHBBkC0Y41IIVkxM8BAEAGLKe3rsiWx2AAAAAElFTkSuQmCC"
+   38384: (FF, jF) => {
+     var pF = "triangle",
+       HF = [9650],
+       oF = "f2ec",
+       vF = "M291.2 21C284.2 8.1 270.7 0 256 0s-28.2 8.1-35.2 21L4.8 421c-6.7 12.4-6.4 27.4 .8 39.5S25.9 480 40 480l432 0c14.1 0 27.1-7.4 34.4-19.5s7.5-27.1 .8-39.5L291.2 21z";
+     jF.e = {
+       prefix: "fas",
+       iconName: pF,
+       icon: [512, 512, HF, oF, vF]
+     }, jF.f = jF.e
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L1025-L1026` → after: `L228-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L228-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/177.js#L228-L262) · [Before (L1025-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/177.js#L1025-L1026)

```diff
-   40638: CC => {
-     CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
+   9405: (FF, jF) => {
+     var pF = "trophy",
+       HF = [127942],
+       oF = "f091",
+       vF = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14 … [truncated]
+     jF.c = {
+       prefix: "fas",
+       iconName: pF,
+       icon: [512, 512, HF, oF, vF]
+     }, jF.e = jF.c
+   },
+   9415: (FF, jF) => {
+     var pF = "user",
+       HF = [128100, 62144, 62470, "user-alt", "user-large"],
+       oF = "f007",
+       vF = "M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z";
+ ... (19 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L1028-L1029` → after: `L264-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L264-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/177.js#L264-L273) · [Before (L1028-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/177.js#L1028-L1029)

```diff
-   40645: CC => {
-     CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
+   9576: (FF, jF) => {
+     var pF = "wrench",
+       HF = [128295],
+       oF = "f0ad",
+       vF = "M509.4 98.6c7.6-7.6 20.3-5.7 24.1 4.3 6.8 17.7 10.5 37 10.5 57.1 0 88.4-71.6 160-160 160-17.5 0-34.4-2.8-50.2-8L146.9 498.9c-28.1 28.1-73.7 28.1-101.8 0s-28.1-73.7 0-101.8L232 210.2c-5.2-15.8-8-32.6-8-50.2 0-88.4 71.6-160 160-160 20.1 0 39.4 3.7 57.1 10.5 10 3.8 11.8  … [truncated]
+     jF.b = {
+       prefix: "fas",
+       iconName: pF,
+       icon: [576, 512, HF, oF, vF]
+     }, jF.c = jF.b
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L1031-L1032` → after: `L275-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L275-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/177.js#L275-L281) · [Before (L1031-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/177.js#L1031-L1032)

```diff
-   40652: CC => {
-     CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAT0lEQVR4nGNgIAP8h2JcfDD4X2lg/D9RRhQmCWbnq6piKAYrRMf52BSCTHAU54QrArGRbEA18ev3X3CFIDZOq2GmwkzDqxAdY/U5DkwaAACgalVtqFSm5wAAAABJRU5ErkJggg=="
+   9588: (FF, jF, pF) => {
+     var HF = pF(8284);
+     jF.e = {
+       prefix: HF.prefix,
+       iconName: HF.iconName,
+       icon: [HF.width, HF.height, HF.aliases, HF.unicode, HF.svgPathData]
+     }, jF.f = jF.e, HF.prefix, HF.iconName, HF.width, HF.height, HF.aliases, HF.unicode, HF.svgPathData, HF.aliases
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/178.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/178.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L4` → after: `L5-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L5-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/178.js#L5-L293) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/178.js#L4)

```diff
-   38756: (CC, DC, lC) => {
+   38336: (FF, jF) => {
+     var pF = "anchor",
+       HF = [9875],
+       oF = "f13d",
+       vF = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+     jF.e = {
+       prefix: "fas",
+       iconName: pF,
+       icon: [576, 512, HF, oF, vF]
+     }, jF.f = jF.e
+   },
+   8284: (FF, jF) => {
+     Object.defineProperty(jF, "__esModule", {
+       value: !0
+     });
+     var pF = "bolt",
+ ... (273 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L6-L9` → after: `L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/178.js#L295) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/178.js#L6-L9)

```diff
-       b: () => yC,
-       f: () => iC,
-       j: () => hC,
-       m: () => cC
+       b: () => WF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L11-L24` → after: `L297-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L297-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/178.js#L297-L316) · [Before (L11-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/178.js#L11-L24)

```diff
-     var oC = lC(35823),
-       aC = lC(3597),
-       PC = lC(3603),
-       AC = lC(10116),
-       KC = lC(1692),
-       LC = lC(81),
-       vC = lC(100),
-       bC = lC(1431);
- 
-     function cC() {
-       var CC;
-       return (0, KC.k)(aC.g, (0, aC.w)()), (0, bC.jsx)(bC.Fragment, {
-         children: null === (CC = (0, aC.w)()) || void 0 === CC ? void 0 : CC.content
-       })
+     var HF = pF(51);
+     const oF = HF.useLayoutEffect;
+     const vF = function(FF) {
+       var jF = (0, HF.useRef)(FF);
+       return oF((function() {
+         jF.current = FF
+       })), jF
+     };
+     var WF = function(FF) {
+       var jF = vF(FF);
+       (0, HF.useEffect)((function() {
+         var FF = function(FF) {
+           var pF;
+           if (null != jF.current && (pF = jF.current(FF)), FF.defaultPrevented && (FF.returnValue = ""), "string" === typeof pF) return FF.returnValue = pF, pF
+         };
+         return window.addEventListener("beforeunload", FF),
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L26-L243` → after: `L318-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L318-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/178.js#L318-L432) · [Before (L26-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/178.js#L26-L243)

```diff
- 
-     function hC(CC) {
-       var DC;
-       let {
-         show: lC
-       } = CC;
-       (0, KC.k)(aC.g, (0, aC.w)());
-       const vC = null === (DC = (0, aC.w)()) || void 0 === DC ? void 0 : DC.menu;
-       return (0, LC.useEffect)((() => {
-         var CC;
-         lC || (null === vC || void 0 === vC || null === (CC = vC.onClose) || void 0 === CC || CC.call(vC), (0, PC.q)())
-       }), [lC, vC]), (0, LC.useEffect)((() => lC ? (0, AC.g)(PC.B, PC.i) : void 0), [lC]), (0, bC.jsx)(oC.e, {
-         showing: lC,
-         globallyUniqueKey: "clientGameMenu",
-         children: null === vC || void 0 === vC ? void 0 : vC.content
-       })
- ... (202 more removed lines; see GitHub link above)
+   },
+   38971: FF => {
+     var jF, pF = "undefined" !== typeof window ? window.navigator.userAgent : "",
+       HF = /OS X/.test(pF),
+       oF = /Opera/.test(pF),
+       vF = !/like Gecko/.test(pF) && !oF,
+       WF = FF.exports = {
+         0: HF ? "<menu>" : "<UNK>",
+         1: "<mouse 1>",
+         2: "<mouse 2>",
+         3: "<break>",
+         4: "<mouse 3>",
+         5: "<mouse 4>",
+         6: "<mouse 5>",
+         8: "<backspace>",
+         9: "<tab>",
+ ... (99 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/179.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/179.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L4` → after: `L4-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L4-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/179.js#L4-L84) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/179.js#L4)

```diff
-   10156: (CC, DC, lC) => {
+   9405: (FF, jF) => {
+     var pF = "trophy",
+       HF = [127942],
+       oF = "f091",
+       vF = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14 … [truncated]
+     jF.c = {
+       prefix: "fas",
+       iconName: pF,
+       icon: [512, 512, HF, oF, vF]
+     }, jF.e = jF.c
+   },
+   42157: (FF, jF, pF) => {
+     FF.exports = oF;
+     var HF = pF(375);
+ 
+     function oF(FF, jF) {
+ ... (65 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L6` → after: `L86-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L86-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/179.js#L86-L87) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/179.js#L6)

```diff
-       c: () => AC
+       c: () => tF,
+       e: () => vF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L8-L10` → after: `L89-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/179.js#L89-L90) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/179.js#L8-L10)

```diff
-     var oC = lC(10159),
-       aC = lC(702),
-       PC = lC(157);
+     var HF = pF(2939);
+     let oF = null;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L13-L20` → after: `L93-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L93-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/179.js#L93-L143) · [Before (L13-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/179.js#L13-L20)

```diff
-       var DC, lC;
-       if ((0, aC.O)(CC)) return !0;
-       const AC = null !== (DC = null === (lC = PC.siteUsedData[PC.siteUsed]) || void 0 === lC ? void 0 : lC.adConfig.showRewardedAds) && void 0 !== DC && DC;
-       for (const aC in CC) {
-         const DC = CC[aC];
-         if (null !== DC && void 0 !== DC && DC.items)
-           for (const CC in DC.items)
-             if ((0, oC.n)(DC.items[CC], AC)) return !1
+       return null !== oF && FF === oF
+     }
+ 
+     function WF() {
+       this.O4 = !1, this.stopPropagation = !1, this.A4 = !1, this.disabled = !1
+     }
+     class tF {
+       constructor(FF, jF) {
+         this.version = "0.7.0";
+         var pF = Object.assign({}, new WF, jF || {});
+         this.element = FF || document, this.O4 = !!pF.O4, this.stopPropagation = !!pF.stopPropagation, this.A4 = !!pF.A4, this.disabled = !!pF.disabled, this.filterEvents = (FF, jF) => !0, this.ignoreEvent = FF => !1, this.down = new HF.EventEmitter, this.up = new HF.EventEmitter … [truncated]
+           dx: 0,
+           dy: 0,
+           KHF: 0,
+           zHF: 0,
+           qHF: 0
+ ... (35 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L24-L34` → after: `L146-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L146-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/179.js#L146-L163) · [Before (L24-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/179.js#L24-L34)

```diff
-   },
-   64999: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       getClientGameLeaderboardKey: () => oC.m,
-       getClientGameMapKey: () => oC.p,
-       shopIsEmpty: () => aC.c
-     });
-     var oC = lC(3597),
-       aC = lC(10156)
-   },
-   10159: (CC, DC, lC) => {
+ 
+     function KF(FF) {
+       for (var jF in FF) FF[jF] = 0
+     }
+ 
+     function zF(FF) {
+       window.addEventListener("keydown", ZF.bind(null, FF, !0), !1), window.addEventListener("keyup", ZF.bind(null, FF, !1), !1);
+       var jF = {
+         passive: !0
+       };
+       FF.element.addEventListener("touchstart", iF.bind(void 0, FF), {
+         passive: !1
+       }), FF.element.addEventListener("touchend", sF.bind(void 0, FF), jF), FF.element.addEventListener("mousedown", yF.bind(null, FF, !0), jF), window.document.addEventListener("mouseup", yF.bind(null, FF, !1), jF), FF.element.addEventListener("touchmove", JF.bind(null, FF), jF) … [truncated]
+     }
+     var CF = 0,
+       qF = 0,
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L36` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/179.js#L165) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/179.js#L36)

```diff
-       return !CC.hidden && (DC || !CC.isRewardedAd)
+       jF.preventDefault(), lF(jF)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L40` → after: `L169-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L169-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/179.js#L169-L177) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/179.js#L40)

```diff
-       return "object" === typeof CC ? CC.option : CC
+       let jF = !1;
+       for (let pF = 0; pF < FF.touches.length; ++pF)
+         if (FF.touches[pF].identifier === gF) {
+           jF = !0;
+           break
+         } if (!jF) {
+         const jF = FF.changedTouches[0];
+         CF = jF.clientX, qF = jF.clientY, gF = jF.identifier
+       }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L44-L48` → after: `L181-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L181-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/179.js#L181-L188) · [Before (L44-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/179.js#L44-L48)

```diff
-       var lC;
-       if ("dropdown" === (null === (lC = CC.userInput) || void 0 === lC ? void 0 : lC.type) && "object" === typeof CC.userInput.dropdownOptions[0]) {
-         for (const lC of CC.userInput.dropdownOptions)
-           if (aC(lC) === DC) return "object" === typeof lC ? lC.cost : CC.cost;
-         console.error("Didn't find matching option for dropdown item. Item:", CC, "input:", DC)
+       for (var pF = jF.changedTouches, HF = 0; HF < pF.length; ++HF) pF[HF].identifier === gF && (gF = null)
+     }
+ 
+     function ZF(FF, jF, pF) {
+       if (!FF.ignoreEvent(pF)) try {
+         YF(FF, pF), jF && pF.isTrusted && !pF.repeat && FF._keyStates[pF.code] && XF(FF, pF.code)
+       } finally {
+         QF(pF.code, jF, FF, pF)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L54-L56` → after: `L193-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L193-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/179.js#L193-L207) · [Before (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/179.js#L54-L56)

```diff
-       var oC;
-       const aC = null !== (oC = lC.excludedPlayers) && void 0 !== oC ? oC : [DC];
-       return CC.filter((CC => !aC.includes(CC)))
+       if (!FF.ignoreEvent(pF)) try {
+         YF(FF, pF)
+       } finally {
+         ! function(FF, jF, pF) {
+           if ("pointerId" in pF)
+             if (jF) {
+               if (null !== FF._touches.currID) return;
+               FF._touches.currID = pF.pointerId
+             } else {
+               if (FF._touches.currID !== pF.pointerId) return;
+               FF._touches.currID = null
+             } var HF = "button" in pF ? pF.button + 1 : 1;
+           QF("Mouse" + HF, jF, FF, pF)
+         }(FF, jF, pF)
+       }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L60-L61` → after: `L484-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L484-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/179.js#L484-L485) · [Before (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/179.js#L60-L61)

```diff
-       h: () => aC,
-       l: () => AC,
+       f: () => vF,
+       j: () => WF,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L63` → after: `L487-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L487-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/179.js#L487-L964) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/179.js#L63)

```diff
-     })
+     });
+     var HF = pF(39509);
+     class oF {
+       constructor(FF, jF, pF) {
+         this.gradient = FF, this.color1 = jF, this.color2 = pF
+       }
+       getColorToRef(FF) {
+         this.color2 ? HF.h.LerpToRef(this.color1, this.color2, Math.random(), FF) : FF.wT(this.color1)
+       }
+     }
+     class vF {
+       constructor(FF, jF) {
+         this.gradient = FF, this.color = jF
+       }
+     }
+     class WF {
+ ... (462 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/180.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/180.js` (110 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L4)

```diff
-   10211: (CC, DC, lC) => {
+   10415: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L6-L11` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L6) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L6-L11)

```diff
-       e: () => KC,
-       g: () => vC,
-       h: () => cC,
-       j: () => bC,
-       n: () => LC,
-       o: () => kC
+       b: () => tF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L13-L37` → after: `L8-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L8-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L8-L33) · [Before (L13-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L13-L37)

```diff
-     var oC = lC(29),
-       aC = lC(2314),
-       PC = lC(1654),
-       AC = lC(1642);
-     const KC = CC => {
-         var DC, lC;
-         return (0, AC.i)() && null !== (DC = null === (lC = (0, PC.d)()) || void 0 === lC ? void 0 : lC.getGlyphForNoaAction(CC)) && void 0 !== DC ? DC : null
-       },
-       LC = "controllerGlyph:",
-       vC = CC => {
-         var DC, lC;
-         return null !== (DC = null === (lC = (0, PC.d)()) || void 0 === lC ? void 0 : lC.getPadGlyphIconName(CC)) && void 0 !== DC ? DC : `${LC}xbox/${CC}`
-       },
-       bC = CC => CC.startsWith(LC),
-       cC = CC => {
-         var DC, lC;
- ... (9 more removed lines; see GitHub link above)
+     var HF = pF(20),
+       oF = pF(1314),
+       vF = pF(6274),
+       WF = pF(1429);
+ 
+     function tF(FF) {
+       let {
+         note: jF
+       } = FF;
+       const {
+         t: pF
+       } = (0, oF.C)(), {
+         clientEscMenuOptions: tF
+       } = (0, HF.p)(["clientEscMenuOptions"]);
+       return (0, WF.jsx)(vF.e, {
+         label: pF("touchSettings:actionButtons"),
+ ... (10 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L39` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L35) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L39)

```diff
-   43443: (CC, DC, lC) => {
+   10402: (FF, jF, pF) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L41-L45` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L37-L38) · [Before (L41-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L41-L45)

```diff
-       d: () => kC,
-       g: () => vC,
-       k: () => cC,
-       l: () => bC,
-       p: () => hC
+       b: () => Ap,
+       c: () => Bp
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L47-L58` → after: `L40-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L40-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L40-L73) · [Before (L47-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L47-L58)

```diff
-     var oC = lC(1355),
-       aC = lC(3271),
-       PC = lC(39228),
-       AC = lC(39614);
-     class KC {
-       constructor(CC, DC) {
-         this.pose = CC, this.nodes = void 0, this.nodes = CC.boneNames.map((CC => DC.get(CC)))
-       }
-       write(CC) {
-         this.pose.pose(CC), (0, AC.r)(this.pose, this.nodes)
-       }
-     }
+     var HF = pF(1314),
+       oF = pF(51),
+       vF = pF(2273),
+       WF = pF(2281),
+       tF = pF(1233),
+       KF = pF.n(tF),
+       zF = pF(1665),
+       CF = pF(20),
+       qF = pF(84),
+       gF = pF(101),
+       iF = pF(6274),
+       lF = pF(3549),
+       sF = pF(271),
+       ZF = pF(2283),
+       yF = pF(2285),
+       JF = pF(10408),
+ ... (18 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L61-L62` → after: `L76-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L76-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L76-L82) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L61-L62)

```diff
-       CC.unfreezeWorldMatrix();
-       for (const DC of CC.getChildren()) LC(DC)
+       let {
+         className: jF,
+         keepPlace: pF
+       } = FF;
+       return pF ? (0, hF.jsx)("div", {
+         className: KF()(jF, "Placeholder")
+       }) : null
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L64` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L84-L85) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L64)

```diff
-     async function vC(CC, DC, lC, oC) {
+ 
+     function aF(FF) {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L66-L67` → after: `L87-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L87-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L87-L93) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L66-L67)

```diff
-         keepTransforms: aC,
-         backFaceCulling: AC
+         id: jF,
+         elements: pF,
+         actionButtons: oF,
+         keyNames: vF,
+         className: WF,
+         keepPlace: tF,
+         onHidden: KF
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L69-L76` → after: `L95-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L95-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L95-L100) · [Before (L69-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L69-L76)

```diff
-       const KC = await (0, PC.i)(DC, CC),
-         vC = (0, PC.c)(null !== lC && void 0 !== lC ? lC : DC, CC, void 0, AC);
-       (0, PC.m)(KC, vC, {
-         keepTransforms: aC,
-         backFaceCulling: AC,
-         onProcessedMesh: DC => {
-           CC.taC(DC, !1), DC.isVisible = !1
-         }
+       const {
+         t: CF
+       } = (0, HF.C)();
+       if (!xF.i[jF].hide) return (0, hF.jsx)(fF, {
+         className: WF,
+         keepPlace: tF
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L78-L79` → after: `L102-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L102-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L102-L115) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L78-L79)

```diff
-       for (const PC of KC.rootNodes) LC(PC);
-       return KC
+       const qF = (0, XF.u)(pF, jF);
+       return (0, hF.jsx)(zF.O, {
+         className: WF,
+         ariaLabel: CF(qF ? "hudLayout:showElement" : "hudLayout:hideElement", {
+           name: (0, xF.A)(jF, oF, CF, vF)
+         }),
+         pressed: !qF,
+         onClick: () => {
+           KF(jF, !qF)
+         },
+         children: (0, hF.jsx)(LF.e, {
+           name: qF ? "eye-slash" : "eye"
+         })
+       })
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L82-L83` → after: `L118-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L118-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L118-L152) · [Before (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L82-L83)

```diff
-     function bC(CC, DC) {
-       for (const lC of [CC, ...CC.getChildMeshes()]) "isVisible" in lC && (lC.isVisible = DC)
+     function VF(FF) {
+       let {
+         id: jF,
+         elements: pF,
+         actionButtons: oF,
+         keyNames: vF,
+         className: WF,
+         keepPlace: tF,
+         onlyWhenMoved: KF,
+         locked: CF,
+         onReset: qF
+       } = FF;
+       const {
+         t: gF
+       } = (0, HF.C)(), iF = xF.i[jF], lF = (0, XF.I)(pF[jF]);
+       return !iF.move && !iF.scale || KF && lF ? (0, hF.jsx)(fF, {
+ ... (19 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L87-L89` → after: `L156-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L156-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L156-L189) · [Before (L87-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L87-L89)

```diff
-       const DC = new Map;
-       for (const lC of CC.getNodes()) DC.set(lC.name, lC);
-       return DC
+       let {
+         id: jF,
+         actionButtons: pF,
+         keyNames: oF,
+         className: vF,
+         keepPlace: WF,
+         locked: tF,
+         lockable: KF,
+         onLocked: CF
+       } = FF;
+       const {
+         t: qF
+       } = (0, HF.C)();
+       return KF || tF ? (0, hF.jsx)(zF.O, {
+         className: vF,
+         ariaLabel: qF(tF ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
+ ... (18 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L92-L160` → after: `L192-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L192-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L192-L218) · [Before (L92-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L92-L160)

```diff
-     function hC(CC, DC, lC, oC) {
-       bC(CC, !0), (0, PC.q)(CC, DC.overlayColour), lC.attachTransformNode(CC, oC, lC.getNamedNode(oC, DC.destNode))
-     }
-     class kC {
-       constructor(CC, DC, lC) {
-         this.mr = CC, this.thinInstMgr = DC, this.iH = lC, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
-       }
-       loadModel(CC, DC, lC) {
-         const oC = (0, PC.g)(CC, DC);
-         return oC in this.modelCache || (this.modelCache[oC] = (async () => {
-           try {
-             const oC = cC(await vC(this.mr, CC, DC, {
-                 keepTransforms: void 0 !== lC,
-                 backFaceCulling: !1
-               })),
-               aC = void 0 === lC ? null : (0, AC.n)(lC, (CC => {
- ... (53 more removed lines; see GitHub link above)
+     function dF(FF) {
+       let {
+         className: jF,
+         open: pF,
+         name: oF,
+         onToggle: vF
+       } = FF;
+       const {
+         t: WF
+       } = (0, HF.C)();
+       return (0, hF.jsx)(zF.O, {
+         className: jF,
+         ariaLabel: WF(pF ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
+           name: oF
+         }),
+         pressed: pF,
+ ... (11 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L162-L215` → after: `L220-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L220-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L220-L225) · [Before (L162-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L162-L215)

```diff
-   },
-   43520: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       openCharacterPreview: () => jD
-     });
-     var oC = lC(40187),
-       aC = lC(2551),
-       PC = lC(682),
-       AC = lC(39204),
-       KC = lC(3273),
-       LC = lC(39194),
-       vC = lC(42352),
-       bC = lC(42639),
-       cC = lC(43429),
-       hC = lC(39136),
-       kC = lC(42788),
- ... (38 more removed lines; see GitHub link above)
+ 
+     function nF(FF, jF) {
+       var pF;
+       FF.contains(document.activeElement) && jF.focus({
+         preventScroll: !0
+       }), null === (pF = (0, TF.f)()) || void 0 === pF || pF.handOverPadFocus(FF, jF)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L219-L220` → after: `L229-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L229-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L229-L231) · [Before (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L219-L220)

```diff
-       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-       return new hC.tQ(CC[0] * DC, CC[1] * DC, CC[2] * DC)
+       const jF = FF.closest("[data-hud-row]"),
+         pF = null === jF || void 0 === jF ? void 0 : jF.querySelector(".HudElementRowName");
+       return !(!jF || !pF) && (nF(jF, pF), !0)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L222-L324` → after: `L233-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L233-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L233-L236) · [Before (L222-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L222-L324)

```diff
-     class TC {
-       constructor(CC, DC) {
-         this.mr = CC, this.scale = DC, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promi … [truncated]
-       }
-       async setPet(CC) {
-         var DC;
-         this.petName = CC, null === (DC = this.shownPet) || void 0 === DC || DC.node.fn(!1), this.shownPet = null;
-         const lC = (0, nC.i)(CC);
-         if (!lC) return;
-         let oC;
-         try {
-           oC = await this.petNode(lC.model)
-         } catch {
-           return
-         }
-         this.petName === CC && (oC.node.fn(!0), this.shownPet = oC)
- ... (87 more removed lines; see GitHub link above)
+     const AF = "button:not(:disabled), [role=button]:not([aria-disabled='true'])";
+ 
+     function UF(FF, jF) {
+       return "joystick" === FF && !jF
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L330-L342` → after: `L239-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L239-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L239-L263) · [Before (L330-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L330-L342)

```diff
-     function eC(CC) {
-       const DC = [],
-         lC = [],
-         oC = [],
-         aC = [],
-         PC = void 0 !== CC.width ? CC.width : void 0 !== CC.size ? CC.size : 1,
-         AC = void 0 !== CC.height ? CC.height : void 0 !== CC.size ? CC.size : 1,
-         KC = 0 === CC.sideOrientation ? 0 : CC.sideOrientation || MC.e.DEFAULTSIDE,
-         LC = PC / 2,
-         vC = AC / 2;
-       lC.push(-LC, -vC, 0), oC.push(0, 0, -1), aC.push(0, IC.d ? 1 : 0), lC.push(LC, -vC, 0), oC.push(0, 0, -1), aC.push(1, IC.d ? 1 : 0), lC.push(LC, vC, 0), oC.push(0, 0, -1), aC.push(1, IC.d ? 0 : 1), lC.push(-LC, vC, 0), oC.push(0, 0, -1), aC.push(0, IC.d ? 0 : 1), DC.push(0) … [truncated]
-       const bC = new MC.e;
-       return bC.indices = DC, bC.positions = lC, bC.normals = oC, bC.uvs = aC, bC
+     function eF() {
+       const {
+         t: FF
+       } = (0, HF.C)();
+       return (0, hF.jsx)(zF.O, {
+         className: "HudFixJoystickButton",
+         analyticsClick: {
+           id: "hud_layout.fix_joystick"
+         },
+         onClick: FF => {
+           const jF = FF.currentTarget;
+           if (!BF(jF)) {
+             const FF = function(FF) {
+               var jF, pF;
+               const HF = [FF.previousElementSibling, FF.nextElementSibling].find((FF => FF instanceof HTMLElement && FF.matches(AF)));
+               return null !== (jF = null !== HF && void 0 !== HF ? HF : null === (pF = FF.closest(".HudLayoutSidePanel, .HudFullScreenToolbar")) || void 0 === pF ? void 0 : pF.querySelector(`:is(${AF}):not(.HudFixJoystickButton)`)) && void 0 !== jF ? jF : null
+ ... (9 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L346-L350` → after: `L281-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L281-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L281-L314) · [Before (L346-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L346-L350)

```diff
-       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const oC = new dC.b(CC, lC);
-       DC.sideOrientation = dC.b._GetDefaultSideOrientation(DC.sideOrientation), oC._originalBuilderSideOrientation = DC.sideOrientation;
-       return eC(DC).applyToMesh(oC, DC.updatable), DC.sourcePlane && (oC.translate(DC.sourcePlane.normal, -DC.sourcePlane.d), oC.setDirection(DC.sourcePlane.normal.scale(-1))), oC
+       let {
+         id: jF,
+         slot: pF,
+         icon: HF,
+         label: vF,
+         hidden: WF,
+         className: tF,
+         face: zF
+       } = FF;
+       const CF = (0, oF.useRef)(null);
+       return (0, oF.useLayoutEffect)((() => {
+         zF && CF.current && (0, jj.o)(CF.current, zF)
+       }), [zF]), (0, hF.jsxs)("div", {
+         className: KF()("TouchKeyHit", `TouchSlot${pF}`, tF, {
+           HudPreviewGhost: WF.has(jF)
+         }),
+ ... (18 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L352-L411` → after: `L316-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L316-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L316-L330) · [Before (L352-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L352-L411)

```diff
-     let tC = !1;
-     tC || (tC = !0, MC.e.CreatePlane = eC, dC.b.CreatePlane = (CC, DC, lC, oC, aC) => qC(CC, {
-       size: DC,
-       width: DC,
-       height: DC,
-       sideOrientation: aC,
-       updatable: oC
-     }, lC));
-     var FC = lC(43512),
-       JC = lC(43504),
-       OC = lC(38051),
-       VC = lC(38072),
-       HC = lC(38131),
-       WC = lC(40977),
-       mC = lC(40988),
-       fC = lC(40980);
- ... (44 more removed lines; see GitHub link above)
+ 
+     function oj(FF) {
+       let {
+         item: jF,
+         selected: pF
+       } = FF;
+       const HF = (0, oF.useRef)(null);
+       return (0, oF.useLayoutEffect)((() => {
+         HF.current && (0, jj.o)(HF.current, jF)
+       }), [jF]), (0, hF.jsx)("div", {
+         ref: HF,
+         className: KF()("InvenItem", {
+           Selected: pF
+         })
+       })
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L415-L560` → after: `L333-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L333-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L333-L339) · [Before (L415-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L415-L560)

```diff
-         hat: {
-           hat_0_0: 141,
-           hat_0_1: 141,
-           hat_0_2: 141,
-           hat_0_3: 141,
-           hat_0_4: 141,
-           hat_0_5: 141,
-           hat_0_6: 141,
-           hat_13_0: 148,
-           hat_13_1: 148,
-           hat_13_2: 148,
-           hat_13_3: 148,
-           hat_13_4: 148,
-           hat_13_5: 148,
-           hat_13_6: 148,
-           hat_14_0: 170,
- ... (130 more removed lines; see GitHub link above)
+         emotes: "face-smile",
+         perspective: "video",
+         scoreboard: "list",
+         tasks: "bars",
+         cosmetics: "shirt",
+         invite: "user-plus",
+         settings: "gear"
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L562-L583` → after: `L341-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L341-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L341-L343) · [Before (L562-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L562-L583)

```diff
-       YC = mC.d - .05;
-     class NC {
-       constructor(CC, DC, lC) {
-         this.camera = CC, this.scale = DC, this.pitch = lC, this.worn = new Map, this.fits = !1, this.nametagRise = 0, this.applied = 0
-       }
-       get rise() {
-         return this.nametagRise
-       }
-       wear(CC, DC) {
-         this.worn.set(CC, DC), this.raise()
-       }
-       setFits(CC) {
-         this.fits = CC, this.raise()
-       }
-       orbit(CC) {
-         this.raiseTo(0), CC(), this.raise()
- ... (6 more removed lines; see GitHub link above)
+       Wj = FF => void 0 === FF ? {} : {
+         style: {
+           "--parked": FF
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L585-L609` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L345) · [Before (L585-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L585-L609)

```diff
-         this.nametagRise = this.fits ? Math.max(0, CC / 64 + .1 - YC) : 0, this.raiseTo(this.nametagRise * this.scale)
-       }
-       raiseTo(CC) {
-         const {
-           fov: DC
-         } = this.camera, lC = this.pitch, oC = CC => Math.cos(lC) + Math.sin(lC) * Math.tan(lC - Math.PI / 2 + CC), aC = (CC - this.applied) / (oC(DC / 2) - oC(-DC / 2));
-         this.camera.radius += aC, this.camera.target.y -= aC * oC(-DC / 2), this.applied = CC
-       }
-     }
-     var pC = lC(39222),
-       CD = (lC(43451), lC(43008), lC(43457), lC(35903)),
-       DD = lC(38044),
-       lD = lC(43526);
-     let oD, aD, PD, AD, KD, LD, vD, bD, cD, hD, kD, QD, rD;
-     const yD = 8.33,
-       iD = document.createElement("canvas");
- ... (9 more removed lines; see GitHub link above)
+       };
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L611-L620` → after: `L347-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L347-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L347-L368) · [Before (L611-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L611-L620)

```diff
-     function ED(CC, DC) {
-       if (!AD) return;
-       const AC = (0, aC.e)();
-       if (AC.vJ(!1), oC.c.Player.meshApi.updatePlayerCosmetic(AC.GV, vD, CC, DC, !0), QD.wear(CC, DC), "cape" === CC)
-         if (DC === PC.c) KD.fn(!1);
-         else {
-           KD.fn(!0);
-           KD.material.diffuseTexture = new yC.d(lC(40933)(`./cape_${DC}.png`), KD.YV(), {
-             invertY: !1,
-             samplingMode: yC.d.NEAREST_NEAREST_MIPLINEAR
+     function tj(FF) {
+       let {
+         id: jF,
+         hidden: pF,
+         parked: HF,
+         unslotted: oF = !1
+       } = FF;
+       return (0, hF.jsx)("div", {
+         className: KF()("TopRightIcon", PF.j[jF], {
+           HudPreviewGhost: pF.has(jF),
+           [kF.b]: void 0 !== HF,
+           [kF.f]: oF
+         }),
+         ...Wj(HF),
+         children: (0, hF.jsx)("div", {
+           className: "UiItemIcon SmallTextBold",
+ ... (6 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L622-L623` → after: `L370-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L370-L371) · [Before (L622-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L622-L623)

```diff
-         }
-       "pet" === CC ? RD.pet = hD.setPet(DC) : "aura" === CC ? RD.aura = hD.setAura(DC) : RD[CC] = cD.update(CC, DC)
+         })
+       })
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L626-L715` → after: `L374-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L374-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L374-L428) · [Before (L626-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L626-L715)

```diff
-     function xD(CC, DC) {
-       const [lC, oC] = (0, DD.i)(CC, DC, window.devicePixelRatio);
-       oD.setSize(Math.max(lC, Math.floor(CC)), Math.max(oC, Math.floor(DC)))
-     }
-     let nD = 0;
-     class wD {
-       constructor(CC, DC) {
-         var lC;
-         this.framing = DC, this.ready = rD, this.dev = {
-           canvas: () => iD,
-           captureFrame: CC => (0, lD.b)((() => this.closed ? null : iD), (CC => {
-             const DC = PD.onAfterRenderObservable.addOnce(CC);
-             return () => {
-               PD.onAfterRenderObservable.remove(DC)
-             }
-           }), CC),
- ... (74 more removed lines; see GitHub link above)
+     function Kj(FF) {
+       let {
+         portraitPhone: jF,
+         icons: pF,
+         pinnedIcons: HF,
+         hidden: vF,
+         moved: WF,
+         trayState: tF
+       } = FF;
+       const zF = jF ? (0, kF.J)(pF) : [],
+         CF = pF.filter((FF => "settings" === FF)),
+         qF = pF.filter((FF => "settings" !== FF && !zF.includes(FF))).reverse(),
+         gF = zF.length > 0 && "gone" === tF,
+         iF = [...CF, ...gF ? ["tray"] : [], ...qF].filter((FF => "tray" === FF || vF.has(FF) && !WF.has(FF))),
+         lF = FF => {
+           const jF = iF.indexOf(FF);
+ ... (39 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L720-L723` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L433) · [Before (L720-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L720-L723)

```diff
-         yaw: DC,
-         pitch: lC,
-         radius: oC,
-         target: aC
+         icon: jF
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L725-L727` → after: `L435-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L435-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L435-L446) · [Before (L725-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L725-L727)

```diff
-       QD.orbit((() => {
-         aD.alpha = DC, aD.beta = lC, oC && (aD.radius = oC), aC && aD.target.set(aC[0], aC[1], aC[2])
-       }))
+       return (0, hF.jsx)("div", {
+         className: "TopRightIcon",
+         children: (0, hF.jsx)("div", {
+           className: "UiItemIcon SmallTextBold",
+           children: (0, hF.jsx)("div", {
+             className: "ScaleOnHover",
+             children: (0, hF.jsx)(LF.e, {
+               name: jF
+             })
+           })
+         })
+       })
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L730-L755` → after: `L449-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L449-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L449-L468) · [Before (L730-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L730-L755)

```diff
-     function jD(CC, DC) {
-       return CC.appendChild(iD), oD || function() {
-         oD = new vC.b(iD, !0, {
-           preserveDrawingBuffer: !0
-         });
-         const CC = (0, aC.e)();
-         oD.FaC = CC.wc.engine.FaC, PD = new bC.e(oD), PD.clearColor = new QC.e(0, 0, 0, 0), PD.ambientColor = new QC.Color3(1, 1, 1), aD = new cC.d("ci", 0, 0, 1, hC.tQ.Zero(), PD), aD.attachControl(iD, !0), aD.panningSensibility = 0, QD = new NC(aD, yD, CD.c.player.pitch), rD =  … [truncated]
-           AD = DC.meshApi, KD = DC.capeMesh, LD = CC.wc.kH, vD = (0, oC.i)("Player", yD, !0, !0), LD.setPosition(vD, 0, -yD, 0);
-           const lC = LD.getNamedNode(vD, "BodyMesh");
-           LD.attachTransformNode(KD, vD, lC), LD.set(vD, "aOpacity", 1), LD.rW(vD, "aOpacity", 1), cD = new XC.d(PD, LD, vD), hD = new TC(PD, yD), kD = new GC(PD, yD), bD = new iC.AnimatorState, bD.sh = CC, bD.thinInstMgr = LD, bD.iH = vD, bD.vaC = LD.naC(vD, 0), bD.modelLifeform … [truncated]
-           const aC = KD.cW().boundingBox;
-           KD.position.y = ((24 - aC.maximum.y + aC.minimum.y) / 2 - 1 / 32) / yD, KD.position.z = -1 / yD, KD.rotationQuaternion = null;
-           const PC = Math.PI / 18,
-             AC = aC.maximum.y / yD;
-           KD.rotation.x = PC;
-           const KC = Math.cos(PC),
- ... (10 more removed lines; see GitHub link above)
+     function Cj(FF) {
+       let {
+         next: jF,
+         hidden: pF
+       } = FF;
+       return (0, hF.jsx)("div", {
+         className: KF()("HotBarArrow", jF ? "Next" : "Previous", {
+           HudPreviewGhost: pF
+         }),
+         ...pj("arrows"),
+         children: (0, hF.jsx)("div", {
+           className: "UiItemIcon SmallTextBold",
+           children: (0, hF.jsx)("div", {
+             className: "ScaleOnHover",
+             children: (0, hF.jsx)(LF.e, {
+               name: jF ? "caret-right" : "caret-left"
+ ... (4 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L807-L824` → after: `L472-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L472-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L472-L517) · [Before (L807-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L807-L824)

```diff
-       return PC ??= lC.e(248).then((() => lC(38025))).then((CC => {
-         let {
-           ITEM_SPRITES: DC,
-           ITEM_SPRITES_WITHOUT_FILE: lC,
-           ITEM_FILES_WITHOUT_SPRITE: PC
-         } = CC;
-         aC = function(CC, DC, lC) {
-           const aC = new Set,
-             PC = (0, oC.x)(DC);
-           let AC = 0;
-           for (const [oC, KC] of CC.entries()) oC === PC[AC] ? AC++ : aC.add(KC);
-           if ("" !== lC)
-             for (const KC of lC.split(oC.r)) aC.add(KC);
-           return aC
-         }(DC.split(oC.r), lC, PC)
-       }), (CC => {
- ... (2 more removed lines; see GitHub link above)
+       return (0, hF.jsx)("div", {
+         className: "SocialBarContainer",
+         children: (0, hF.jsx)("div", {
+           className: "SocialBarOuter",
+           children: (0, hF.jsx)("div", {
+             className: "SocialBar",
+             children: (0, hF.jsx)("div", {
+               className: "CondensedSocialBarInner",
+               children: (0, hF.jsx)("div", {
+                 className: "CondensedSectionsContainer",
+                 children: (0, hF.jsxs)("div", {
+                   className: "CondensedSections",
+                   children: [(0, hF.jsxs)("div", {
+                     className: "CondensedSection CondensedSectionFriendRequests",
+                     children: [(0, hF.jsx)("div", {
+                       className: "CondensedSectionValue",
+ ... (30 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L828-L840` → after: `L537-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L537-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L537-L582) · [Before (L828-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L828-L840)

```diff
-       var DC, lC;
-       return null !== (DC = null === (lC = aC) || void 0 === lC ? void 0 : lC.has(CC)) && void 0 !== DC && DC
-     }
-   },
-   35755: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => PC
-     });
-     var oC = lC(1458);
- 
-     function aC() {
-       var CC, DC;
-       return null !== (CC = null === (DC = screen.orientation) || void 0 === DC ? void 0 : DC.type) && void 0 !== CC ? CC : innerWidth > innerHeight ? "landscape" : "portrait"
+       let {
+         ghost: jF
+       } = FF;
+       const {
+         t: pF
+       } = (0, HF.C)();
+       return (0, hF.jsx)("div", {
+         className: KF()("EffectInfosWrapper", {
+           HudPreviewGhost: jF
+         }),
+         ...pj("effects"),
+         children: gj.map((FF => {
+           let {
+             icon: jF,
+             labelKey: HF,
+             level: oF,
+ ... (30 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L958-L974` → after: `L585-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L585-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L585-L596) · [Before (L958-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L958-L974)

```diff
-         redTeam: PC.f,
-         blueTeam: yC.e,
-         greenTeam: RC.c,
-         yellowTeam: iC.g,
-         cyanTeam: LC.g,
-         whiteTeam: kC.faPlus,
-         pinkTeam: bC.h,
-         grayTeam: cC.h,
-         blackTeam: rC.f,
-         orangeTeam: XC.f,
-         lilacTeam: AC.f,
-         purpleTeam: hC.d,
-         magentaTeam: KC.e,
-         brownTeam: oC.g,
-         limeTeam: aC.faBolt,
-         lightGrayTeam: vC.i,
- ... (1 more removed lines; see GitHub link above)
+         J: "JumpKey",
+         C: "CrouchKey"
+       },
+       sj = {
+         P: {
+           icon: "crosshairs",
+           labelKey: "touchKeys:scope"
+         },
+         X: {
+           icon: "feather-pointed",
+           labelKey: "touchKeys:fly"
+         }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L976` → after: `L598-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L598-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L598-L605) · [Before (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L976)

```diff
-       nC = Object.fromEntries(Object.values(xC).map((CC => [wC(CC), CC])));
+       Zj = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
+       yj = {
+         0: "swords",
+         1: "hammer",
+         2: "cube",
+         3: "cubes",
+         5: "cookie"
+       };
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L979-L993` → after: `L608-L953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L608-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L608-L953) · [Before (L979-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L979-L993)

```diff
-       return `team-${CC.iconName}`
-     }
-     const uC = new Map;
-     for (const [UC, TC] of Object.entries(xC)) {
-       const CC = wC(TC),
-         DC = EC.I[UC];
-       DC && uC.set(DC.toLowerCase(), {
-         icon: CC,
-         mainRGB: "transparent",
-         chatTag: [],
-         nameTag: {
-           iconRGB: "white",
-           iconShadowRGB: "black"
-         },
-         visible: !0
+       let {
+         presence: jF,
+         portraitPhone: pF,
+         hidden: oF,
+         actionButtons: vF,
+         joystickFixed: WF,
+         keysAbove: tF,
+         auraBar: zF,
+         trayState: CF,
+         moved: gF
+       } = FF;
+       const {
+         t: iF
+       } = (0, HF.C)(), {
+         faces: lF,
+         items: sF
+ ... (330 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L999-L1003` → after: `L957-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L957-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L957-L961) · [Before (L999-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L999-L1003)

```diff
-     function BC(CC) {
-       if (CC !== jC) {
-         jC = CC;
-         for (const CC of SC) CC()
-       }
+     function Rj() {
+       const [FF, jF] = (0, oF.useState)({}), pF = (0, oF.useCallback)((FF => {
+         jF((jF => [...new Set([...Object.keys(jF), ...Object.keys(FF)])].every((pF => jF[pF] === FF[pF])) ? jF : FF))
+       }), []);
+       return [FF, pF]
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1008` → after: `L967-L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L967-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L967-L1051) · [Before (L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1008)

```diff
-       return "string" === typeof CC && jC && null !== (DC = uC.get(CC.toLowerCase())) && void 0 !== DC ? DC : null
+       let {
+         selected: pF,
+         layout: oF,
+         actionButtons: vF,
+         keyNames: WF,
+         overlaps: tF,
+         scaleCaps: CF,
+         joystickFixed: qF,
+         onScale: gF,
+         onHidden: iF,
+         onReset: lF,
+         locked: sF,
+         lockable: ZF,
+         onLocked: yF,
+         extra: JF
+       } = FF;
+ ... (69 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1011-L1013` → after: `L1067-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1067-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L1067-L1121) · [Before (L1011-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1011-L1013)

```diff
-     function ZC(CC) {
-       return SC.add(CC), () => {
-         SC.delete(CC)
+     function Tj(FF, jF, pF, HF) {
+       const oF = new Map,
+         vF = new Set,
+         WF = new URL(FF.baseURI).origin,
+         tF = jF => {
+           var pF;
+           if ("LINK" !== jF.nodeName) return !0;
+           const HF = null === (pF = jF.getAttribute("href")) || void 0 === pF ? void 0 : pF.trim();
+           if (!HF) return !1;
+           try {
+             return new URL(HF, FF.baseURI).origin === WF
+           } catch {
+             return !1
+           }
+         };
+       let KF = null;
+ ... (39 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1052-L1053` → after: `L1125-L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1125-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L1125-L1151) · [Before (L1052-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1052-L1053)

```diff
-     function KC() {
-       return aC
+     function Lj(FF, jF, pF) {
+       let {
+         keysAbove: HF
+       } = pF;
+       const oF = [...FF.documentElement.classList].filter((FF => !Qj.has(FF) && !Ij.has(FF))),
+         vF = [...jF.documentElement.classList].filter((FF => Ij.has(FF))),
+         WF = [Yj, Xj.hotbar, Xj.hasShop, Xj.hasBag];
+       HF && WF.push(Xj.keysAbove), jF.documentElement.className = [...oF, ...WF, ...vF].join(" ")
+     }
+     const xj = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];
+ 
+     function fj(FF, jF, pF, HF, oF) {
+       const vF = (0, XF.B)(pF, HF, "joystick"),
+         WF = (0, PF.A)((0, PF.L)(pF, HF, oF), HF),
+         tF = WF.classes.filter((FF => !mj.has(FF))),
+         KF = jF.documentElement,
+ ... (11 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1057` → after: `L1155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L1155) · [Before (L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1057)

```diff
-       return PC
+       return (0, PF.K)(CF.e.get("notchSize"), window.innerWidth, window.innerHeight)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1061-L1062` → after: `L1159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L1159) · [Before (L1061-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1061-L1062)

```diff
-       aC = CC, PC++, (0, oC.d)();
-       for (const DC of AC) DC()
+       return (0, PF.s)(aj(), (0, PF.M)(FF))
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1065-L1066` → after: `L1162-L1172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1162-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L1162-L1172) · [Before (L1065-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1065-L1066)

```diff
-     function bC(CC) {
-       AC.add(CC)
+     function Ej(FF, jF, pF) {
+       const HF = FF.documentElement.style,
+         oF = (0, PF.I)(jF),
+         vF = HF.getPropertyValue(oF);
+       try {
+         return pF((FF => {
+           HF.setProperty(oF, String(FF))
+         }))
+       } finally {
+         "" === vF ? HF.removeProperty(oF) : HF.setProperty(oF, vF)
+       }
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1078-L1081` → after: `L1175-L1183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1175-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L1175-L1183) · [Before (L1078-L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1078-L1081)

```diff
-     function AC() {
-       return aC ??= lC.e(75).then((() => lC(43540))).catch((CC => {
-         throw aC = null, CC
-       })), aC
+     function dj(FF, jF) {
+       const [pF, HF] = Ej(FF, "hotbar", (jF => {
+         const pF = pF => {
+           var HF, oF;
+           return jF(pF), null !== (HF = null === (oF = FF.querySelector(".HotBarGameItemsContainer")) || void 0 === oF ? void 0 : oF.getBoundingClientRect().width) && void 0 !== HF ? HF : 0
+         };
+         return [pF(1), pF(XF.i)]
+       }));
+       return pF <= 0 ? XF.i : Math.min(XF.i, Math.max(1, Math.floor(HF / pF / jF + 1e-6) * jF))
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1084-L1124` → after: `L1190-L1213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1190-L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L1190-L1213) · [Before (L1084-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1084-L1124)

```diff
-     function KC() {
-       return PC ??= Promise.all([AC(), (0, oC.e)()]).then((CC => {
-         let [DC] = CC;
-         return DC
-       }), (CC => {
-         throw PC = null, CC
-       })), PC
-     }
-   },
-   38072: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => nC
-     });
-     var oC = lC(5516),
-       aC = lC(1404),
-       PC = lC(682),
- ... (25 more removed lines; see GitHub link above)
+     function ej(FF, jF, pF, HF, oF) {
+       let {
+         canKeep: vF = () => !0,
+         passes: WF = nj,
+         before: tF
+       } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
+       const KF = jF.hudLayouts[pF].hudLocked.filter(vF);
+       if (0 === KF.length) return jF;
+       const zF = [...xF.e].filter((HF => !KF.includes(HF) && (0, XF.B)(FF, pF, HF).join() === (0, XF.B)(jF, pF, HF).join())),
+         CF = FF => {
+           const jF = (0, uF.I)(zF.flatMap((jF => FF[jF] ? [FF[jF]] : [])));
+           return {
+             ...FF,
+             cluster: null !== jF && void 0 !== jF ? jF : void 0
+           }
+         };
+ ... (8 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1126-L1135` → after: `L1215-L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1215-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L1215-L1253) · [Before (L1126-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1126-L1135)

```diff
-         visible: !0
-       };
- 
-     function yC(CC) {
-       return "object" !== typeof CC || null === CC || Array.isArray(CC) ? void 0 : CC
-     }
-     const iC = new Set(oC.e);
- 
-     function XC(CC, DC) {
-       return "string" === typeof CC ? (0, LC.l)(CC, DC) : DC
+         iF = tF ? {
+           ...tF,
+           boxes: CF(tF.boxes)
+         } : gF(FF),
+         lF = iF && gF(jF);
+       if (!iF || !lF) return jF;
+       const sF = iF.boxes;
+       let ZF = lF.boxes;
+       const yF = iF.keysAbove !== lF.keysAbove,
+         JF = yF || Boolean(iF.shopAlone) !== Boolean(lF.shopAlone),
+         RF = new Set(KF.filter((FF => !(0, xF.D)(FF) || !("bag" === FF ? yF : JF))));
+       let DF = jF;
+       for (let OF = 0; OF < WF && RF.size > 0; OF++) {
+         var hF, bF;
+         const FF = new Map;
+         for (const jF of RF) {
+ ... (23 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1138-L1139` → after: `L1256-L1263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1256-L1263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L1256-L1263) · [Before (L1138-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1138-L1139)

```diff
-     function RC(CC) {
-       return XC(CC.width, bC)
+     function Gj(FF, jF, pF, HF, oF) {
+       let [vF, WF, tF] = jF;
+       const KF = XF.w[FF],
+         zF = {};
+       KF.scale && Aj(HF) > 0 && Math.abs(Aj(pF) - Aj(HF)) > Bj && (zF.scale = Math.max(XF.l, Math.min(XF.i, tF * Aj(pF) / Aj(HF))));
+       const CF = (0, uF.c)(pF).x - (0, uF.c)(HF).x,
+         qF = (0, uF.c)(pF).y - (0, uF.c)(HF).y;
+       return KF.move && (Math.abs(CF) > Bj || Math.abs(qF) > Bj) && (zF.dx = vF + CF / oF.width, zF.dy = WF + qF / oF.height), void 0 === zF.scale && void 0 === zF.dx ? null : zF
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1142-L1145` → after: `L1267-L1268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1267-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L1267-L1268) · [Before (L1142-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1142-L1145)

```diff
-     function EC(CC, DC) {
-       var lC;
-       const oC = null !== (lC = CC.applyTo) && void 0 !== lC ? lC : "both";
-       return "both" === oC || oC === DC
+     function wj() {
+       return Sj > 0
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1149-L1204` → after: `L1278-L1318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1278-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L1278-L1318) · [Before (L1149-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1149-L1204)

```diff
-       const DC = RC(CC);
-       return "glow" === CC.style ? DC * cC : Math.ceil(DC / 2) + 1
-     }
- 
-     function nC(CC, DC, lC) {
-       var oC, AC;
-       const bC = null !== (oC = yC(CC.info)) && void 0 !== oC ? oC : {},
-         nC = "string" === typeof CC.name ? CC.name : "",
-         wC = bC.subtitle;
-       if (Array.isArray(bC.content) && 0 === bC.content.length && !(Array.isArray(wC) && wC.length > 0)) return null;
-       const uC = "number" === typeof CC.hideNameSeed ? CC.hideNameSeed : null,
-         jC = "" === nC || !0 === CC.mesh ? nC : (0, aC.d)(nC, !lC.canSeeRealPlayerNames, uC);
-       if (!jC && !bC.content) return null;
-       const SC = "string" === typeof CC.colour ? CC.colour : "default",
-         BC = Object.hasOwn(PC.l, SC) ? PC.l[SC] : void 0,
-         sC = bC.content ? (0, LC.g)(bC.content, LC.c.DEFAULT_FONT_SIZE, lC, BC) : [{
- ... (40 more removed lines; see GitHub link above)
+       let {
+         preview: jF,
+         stageRef: pF,
+         ringRef: HF,
+         centreLineRef: vF,
+         snapCentre: WF,
+         ready: tF,
+         measure: KF,
+         k: zF,
+         viewport: CF,
+         boxes: qF,
+         pieces: gF,
+         selected: iF,
+         insets: lF,
+         layout: sF,
+         canMove: ZF,
+ ... (25 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1206-L1222` → after: `L1320-L1339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1320-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L1320-L1339) · [Before (L1206-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1206-L1222)

```diff
-         HC = qC && EC(qC, "nametag") ? xC(qC) : 0,
-         WC = XC(null === eC || void 0 === eC ? void 0 : eC.height, vC),
-         mC = qC && EC(qC, "healthbar") ? xC(qC) : 0,
-         fC = "never" === (null !== (AC = null === eC || void 0 === eC ? void 0 : eC.display) && void 0 !== AC ? AC : "onDamage") ? 0 : WC + mC,
-         GC = Math.max(VC.height, HC),
-         gC = Math.max(LC.c.VERTICAL_PADDING, fC, HC);
-       let zC = Math.max(JC.width, OC.width, VC.width);
-       if (qC) {
-         const CC = xC(qC) + LC.c.HORIZONTAL_PADDING / 2;
-         zC = Math.max(zC, Math.max(JC.width, OC.width) + LC.c.HORIZONTAL_PADDING + 2 * CC)
-       }
-       const YC = JC.height + OC.height + GC + gC,
-         NC = JC.width + LC.c.HORIZONTAL_PADDING,
-         pC = OC.width + LC.c.HORIZONTAL_PADDING,
-         CD = Math.max(NC, pC),
-         DD = (zC - CD) / 2,
- ... (1 more removed lines; see GitHub link above)
+         bF = (FF, pF) => {
+           var oF;
+           const WF = RF.current;
+           if (!WF || WF.pointerId !== FF.pointerId) return;
+           RF.current = null, null === (oF = vF.current) || void 0 === oF || oF.classList.remove("Shown", "Snapped");
+           const tF = HF.current;
+           if (tF && null !== WF.ringStyle && tF.setAttribute("style", WF.ringStyle), pF && WF.moved) {
+             const FF = cj(WF.to) ? null : KF(WF.id),
+               jF = FF ? (0, uF.H)(FF, (0, uF.D)(CF.width, CF.height, lF)) : {
+                 x: 0,
+                 y: 0
+               },
+               pF = {
+                 dx: WF.to.dx + jF.x / CF.width,
+                 dy: WF.to.dy + jF.y / CF.height
+               },
+ ... (4 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1224-L1245` → after: `L1341-L1432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1341-L1432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L1341-L1432) · [Before (L1224-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1224-L1245)

```diff
-         width: zC,
-         height: YC,
-         draw: CC => {
-           const DC = [];
-           if (CC.fillStyle = MC, CC.fillRect(DD, lD, CD, JC.height), (0, LC.k)(ZC, (zC - NC) / 2 + LC.c.HORIZONTAL_PADDING / 2, lD, JC.height, CC, lC, DC), dC) {
-             const oC = lD + JC.height;
-             CC.fillStyle = IC, CC.fillRect(DD, oC, CD, OC.height), (0, LC.k)(dC, (zC - pC) / 2 + LC.c.HORIZONTAL_PADDING / 2, oC, OC.height, CC, lC, DC)
-           }
-           let oC = null;
-           if (null !== FC) {
-             const DC = YC - WC - mC;
-             null !== eC && void 0 !== eC && eC.backgroundColour && (CC.fillStyle = eC.backgroundColour, CC.fillRect(DD, DC, CD, WC)), CC.fillStyle = function(CC, DC) {
-               const lC = null === CC || void 0 === CC ? void 0 : CC.foregroundColour;
-               if ("string" === typeof lC) return lC;
-               const oC = [...Array.isArray(lC) && lC.length > 0 ? lC : hC].sort(((CC, DC) => CC.healthFraction - DC.healthFraction)),
-                 aC = oC.find((CC => DC <= CC.healthFraction));
- ... (6 more removed lines; see GitHub link above)
+         busy: DF,
+         handlers: {
+           onPointerDown: FF => {
+             var jF;
+             if (!tF || RF.current || !FF.target.closest(".HudPreviewHandle")) return;
+             const HF = pF.current.getBoundingClientRect(),
+               oF = {
+                 x: (FF.clientX - HF.left) / zF,
+                 y: (FF.clientY - HF.top) / zF
+               },
+               vF = (0, uF.A)(oF, gF, 40 / zF),
+               WF = null !== iF ? xF.r.get(iF) : void 0,
+               KF = void 0 !== WF && null !== (0, uF.A)(oF, gF.filter((FF => {
+                 let {
+                   id: jF
+                 } = FF;
+ ... (76 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1247-L1271` → after: `L1434-L1443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1434-L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L1434-L1443) · [Before (L1247-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1247-L1271)

```diff
-           }
-           if (qC) {
-             const DC = [];
-             EC(qC, "nametag") && DC.push({
-               x: DD,
-               y: lD,
-               width: CD,
-               height: JC.height + (dC ? OC.height : 0)
-             }), oC && EC(qC, "healthbar") && DC.push(oC), DC.length > 0 && function(CC, DC, lC) {
-               const oC = RC(DC),
-                 aC = oC / 2,
-                 PC = CC => CC.width > 0 && CC.height > 0,
-                 AC = lC.map((CC => ({
-                   x: CC.x + aC,
-                   y: CC.y + aC,
-                   width: CC.width - oC,
- ... (9 more removed lines; see GitHub link above)
+             const yF = pF.home;
+             let JF = !1;
+             const DF = FF => {
+                 JF = !1;
+                 let HF = (0, uF.q)(FF.box, oF / zF, tF / zF, sF);
+                 const vF = CF.width / 2;
+                 if (WF && Math.abs((0, uF.c)(pF.origin).x + HF.x - vF) <= 8 / zF) {
+                   const jF = vF - (0, uF.c)(pF.origin).x,
+                     oF = (0, uF.q)(FF.box, jF, HF.y, sF);
+                   JF = Math.abs(oF.x - jF) < .01, JF && (HF = oF)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1273-L1290` → after: `L1445-L1476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1445-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L1445-L1476) · [Before (L1273-L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1273-L1290)

```diff
-               };
-               if (CC.save(), CC.strokeStyle = DC.colour, CC.lineWidth = oC, CC.lineJoin = "round", "glow" === DC.style) CC.shadowColor = DC.colour, CC.shadowBlur = oC * cC, KC(AC), KC(AC);
-               else if ("double" === DC.style) {
-                 KC(AC);
-                 const CC = oC + 2;
-                 KC(AC.map((DC => ({
-                   x: DC.x + CC,
-                   y: DC.y + CC,
-                   width: DC.width - 2 * CC,
-                   height: DC.height - 2 * CC
-                 }))))
-               } else KC(AC);
-               CC.restore()
-             }(CC, qC, DC)
-           }(0, LC.i)(DC, CC);
-           for (let aC = 0; aC < tC.length; aC++) {
- ... (2 more removed lines; see GitHub link above)
+                 const KF = (0, uF.x)(pF.from, HF.x - FF.skew.x, HF.y - FF.skew.y, CF.width, CF.height);
+                 pF.to = rj(KF), pF.anchor = FF, jF(pF.id, pF.to)
+               },
+               bF = (0, uF.q)(yF.anchor.box, oF / zF, tF / zF, sF),
+               OF = vF.current,
+               YF = (0, uF.c)(pF.origin),
+               QF = ((0, XF.M)(pF.id) ? 20 : 6) / zF;
+             if (Math.abs(YF.x + bF.x - yF.centre.x) <= QF && Math.abs(YF.y + bF.y - yF.centre.y) <= QF) pF.to = {
+               dx: 0,
+               dy: 0
+             }, pF.anchor = yF.anchor, JF = WF && Math.abs(yF.centre.x - CF.width / 2) < 1, jF(pF.id, pF.to);
+             else if (pF.away) DF(pF.away);
+             else {
+               var mF;
+               DF(yF.anchor), pF.away = null !== (mF = hF(pF, KF(pF.id))) && void 0 !== mF ? mF : yF.anchor, DF(pF.away)
+             }
+ ... (16 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1295-L1318` → after: `L1481-L1485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1481-L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L1481-L1485) · [Before (L1295-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1295-L1318)

```diff
-   },
-   38064: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => PC,
-       e: () => XC,
-       g: () => kC,
-       i: () => xC,
-       j: () => EC,
-       k: () => RC,
-       l: () => vC,
-       p: () => cC
-     });
-     var oC = lC(682),
-       aC = lC(368);
-     const PC = {
-         DEFAULT_FONT_SIZE: 47,
- ... (8 more removed lines; see GitHub link above)
+     var Pj = pF(10461);
+ 
+     function Nj(FF, jF) {
+       return Object.keys(FF).filter((FF => FF !== jF)).map((jF => FF[jF]))
+     }
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1321` → after: `L1488-L1494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1488-L1494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L1488-L1494) · [Before (L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1321)

```diff
-       return `bolder ${CC}px 'Jetbrains Mono'`
+       return FF.map((FF => {
+         let {
+           id: jF,
+           box: pF
+         } = FF;
+         return `${jF}:${pF.left},${pF.top},${pF.right},${pF.bottom}`
+       })).join(";")
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1325` → after: `L1498-L1531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1498-L1531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L1498-L1531) · [Before (L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1325)

```diff
-       return "object" === typeof CC && null !== CC
+       const jF = [],
+         pF = jF => (0, XF.M)(jF) && !FF.documentElement.classList.contains((0, PF.C)(jF));
+       for (const tF of FF.querySelectorAll(`[${xF.h}]`)) {
+         const FF = pF(tF.getAttribute(xF.h)) ? tF.querySelector(".ScaleOnHover") : null,
+           HF = (null !== FF && void 0 !== FF ? FF : tF).getBoundingClientRect();
+         (HF.width > 0 || HF.height > 0) && jF.push({
+           id: tF.getAttribute(xF.h),
+           box: (0, uF.j)(HF)
+         })
+       }
+       const HF = FF => (0, uF.I)(jF.filter((jF => {
+           let {
+             id: pF
+           } = jF;
+           return FF(pF)
+         })).map((FF => {
+ ... (18 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1328-L1330` → after: `L1534-L1555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1534-L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L1534-L1555) · [Before (L1328-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1328-L1330)

```diff
-     function vC(CC, DC) {
-       const lC = "number" === typeof CC ? CC : "string" === typeof CC ? Number(CC.replace("px", "")) : NaN;
-       return Number.isFinite(lC) && lC > 0 ? lC : DC
+     function pp(FF, jF, pF) {
+       const HF = jF.right - jF.left,
+         oF = jF.bottom - jF.top;
+       return Ej(FF, "cluster", (jF => {
+         const vF = pF => {
+             jF(pF);
+             const HF = [...FF.querySelectorAll(`[${xF.h}]:not(.HudPreviewGhost)`)].filter((FF => xF.e.has(FF.getAttribute(xF.h)))).map((FF => (0, uF.j)(FF.getBoundingClientRect()))),
+               oF = (0, uF.I)(HF);
+             return oF ? {
+               w: oF.right - oF.left,
+               h: oF.bottom - oF.top
+             } : null
+           },
+           WF = FF => !FF || FF.w <= HF && FF.h <= oF,
+           tF = vF(1),
+           KF = vF(XF.i);
+ ... (6 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1334` → after: `L1559-L1566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1559-L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L1559-L1566) · [Before (L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1334)

```diff
-       return LC(CC) ? CC : void 0
+       Lj(document, FF, {
+         keysAbove: !1
+       });
+       const jF = parseFloat(getComputedStyle(FF.documentElement).getPropertyValue("--touch-hotbar-ends-spare")),
+         pF = Number.isFinite(jF) && jF < 0;
+       return Lj(document, FF, {
+         keysAbove: pF
+       }), (0, Pj.d)(FF), pF
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1338-L1339` → after: `L1570-L1571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1570-L1571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L1570-L1571) · [Before (L1338-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1338-L1339)

```diff
-       const DC = "number" === typeof CC ? oC.p[CC] : CC;
-       return "string" === typeof DC && Object.hasOwn(oC.e, DC) ? oC.e[DC] : void 0
+       const jF = FF.querySelector(".TouchInventoryKey.ShopKey");
+       return null !== jF && "1" === getComputedStyle(jF).getPropertyValue("--touch-shop-above").trim()
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1343-L1374` → after: `L1575-L1632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1575-L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L1575-L1632) · [Before (L1343-L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1343-L1374)

```diff
-       return "string" === typeof CC ? CC : LC(CC) ? "string" === typeof CC.translationKey ? DC.translate(CC.translationKey, CC.params).map((CC => "string" === typeof CC ? CC : CC.icon)).join("") : "string" === typeof CC.entityName ? DC.shownPlayerName(CC.entityName) : "" : void 0 … [truncated]
-     }
- 
-     function kC(CC, DC, lC, oC) {
-       if (!Array.isArray(CC)) return [];
-       const AC = [];
-       for (const QC of CC) {
-         var KC, cC;
-         if (LC(QC) && "chatTag" in QC) {
-           AC.push({
-             kind: "rank",
-             rank: QC
-           });
-           continue
-         }
-         if (LC(QC) && "icon" in QC && !("mainRGB" in QC)) {
- ... (16 more removed lines; see GitHub link above)
+       let {
+         layout: pF,
+         orientation: HF,
+         viewport: vF,
+         replicaKey: WF,
+         joystickFixed: tF,
+         busy: KF
+       } = jF;
+       const [zF, CF] = (0, oF.useState)(null), [qF, gF] = (0, oF.useState)({
+         boxes: {},
+         pieces: []
+       }), [iF, lF] = (0, oF.useState)({
+         top: 0,
+         right: 0,
+         bottom: 0,
+         left: 0
+ ... (42 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1376-L1393` → after: `L1634-L1675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1634-L1675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L1634-L1675) · [Before (L1376-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1376-L1393)

```diff
-         let CC, rC;
-         LC(QC) && (0, aC.ub)(QC) ? (CC = lC.keyBindingText(String(QC.action)), rC = bC(QC.style)) : LC(QC) && "str" in QC ? (CC = QC.str, rC = bC(QC.style)) : CC = QC;
-         const yC = vC(null === (KC = rC) || void 0 === KC ? void 0 : KC.fontSize, DC),
-           iC = null !== (cC = (0, aC.Zb)(rC)) && void 0 !== cC ? cC : oC;
-         if (LC(CC) && "string" === typeof CC.translationKey) {
-           const DC = lC.translate(CC.translationKey, CC.params);
-           if (DC.some((CC => "string" !== typeof CC))) {
-             for (const CC of DC) AC.push("string" === typeof CC ? {
-               kind: "text",
-               text: CC,
-               size: yC,
-               colour: iC
-             } : {
-               kind: "icon",
-               icon: CC.icon,
-               size: yC
- ... (2 more removed lines; see GitHub link above)
+       }), [zF, OF, KF, WF]), {
+         doc: zF,
+         boxes: qF.boxes,
+         pieces: qF.pieces,
+         insets: iF,
+         keysAbove: sF,
+         ready: yF,
+         settled: RF
+       }
+     }
+     const Wp = ["Above", "Below", "Left", "Right"];
+ 
+     function tp(FF, jF, pF, HF, oF) {
+       const vF = pF[FF],
+         WF = (vF.left + vF.right) / 2,
+         tF = (vF.top + vF.bottom) / 2,
+ ... (26 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1395-L1407` → after: `L1677-L1687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1677-L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L1677-L1687) · [Before (L1395-L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1395-L1407)

```diff
-         }
-         AC.push({
-           kind: "text",
-           text: hC(CC, lC),
-           size: yC,
-           colour: iC
-         })
-       }
-       return AC
-     }
- 
-     function QC(CC) {
-       return void 0 !== CC && "rank" !== CC.kind
+         },
+         qF = Nj(pF, FF),
+         gF = {
+           left: 0,
+           top: 0,
+           right: oF.width,
+           bottom: oF.height
+         };
+       return Wp[(0, uF.u)(Wp.map((FF => CF[FF])), qF, {
+         bounds: gF
+       })]
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1410-L1413` → after: `L1690-L1695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1690-L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L1690-L1695) · [Before (L1410-L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1410-L1413)

```diff
-     function rC(CC, DC) {
-       const lC = QC(CC),
-         oC = QC(DC);
-       return void 0 === CC && !oC || !lC && void 0 === DC ? 0 : lC !== oC ? .5 * PC.HORIZONTAL_PADDING : 0
+     function Kp() {
+       const [FF, jF] = (0, wF.c)();
+       return (0, oF.useMemo)((() => ({
+         width: FF,
+         height: jF
+       })), [FF, jF])
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1417-L1441` → after: `L1699-L2003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1699-L2003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L1699-L2003) · [Before (L1417-L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1417-L1441)

```diff
-       return "rank" === CC.kind ? PC.DEFAULT_FONT_SIZE : CC.size
-     }
- 
-     function iC(CC, DC, lC) {
-       return "icon" === CC.kind ? CC.size : "rank" === CC.kind ? function(CC, DC) {
-         const lC = DC.rankIcon(CC.rank.icon);
-         return lC ? AC * (lC.width / lC.height) : AC
-       }(CC, lC) + PC.HORIZONTAL_PADDING : (lC.glyphsShown(CC.text), DC.font = KC(CC.size), DC.measureText(CC.text).width)
-     }
- 
-     function XC(CC, DC, lC) {
-       if (0 === CC.length) return {
-         width: 0,
-         height: 0,
-         sizes: []
-       };
- ... (9 more removed lines; see GitHub link above)
+       var jF;
+       const {
+         layout: pF,
+         orientation: vF,
+         selected: WF,
+         onSelect: tF,
+         onMove: zF,
+         canMove: CF,
+         actionButtons: qF,
+         joystickFixed: gF,
+         presence: iF,
+         keyNames: sF,
+         maxHeight: ZF,
+         fill: yF = !1,
+         apiRef: JF
+       } = FF, {
+ ... (289 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1443-L1456` → after: `L2005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L2005) · [Before (L1443-L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1443-L1456)

```diff
-       }
-       return {
-         width: AC,
-         height: oC + PC.VERTICAL_PADDING,
-         sizes: aC
-       }
-     }
- 
-     function RC(CC, DC, lC, oC, aC, PC, AC) {
-       DC += rC(void 0, CC[0]);
-       for (let KC = 0; KC < CC.length; KC++) {
-         const LC = EC(CC[KC], DC, lC, oC, aC, PC, AC);
-         DC += 0 === LC ? 0 : LC + rC(CC[KC], CC[KC + 1])
-       }
+       })
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1459-L1501` → after: `L2008-L2012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2008-L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L2008-L2012) · [Before (L1459-L1501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1459-L1501)

```diff
-     function EC(CC, DC, lC, oC, aC, LC, vC, bC) {
-       var cC;
-       if ("icon" === CC.kind) {
-         const oC = LC.iconImage(CC.icon);
-         return oC && vC.push({
-           image: oC,
-           x: DC,
-           y: lC + PC.VERTICAL_PADDING / 2,
-           size: CC.size
-         }), CC.size
-       }
-       if ("rank" === CC.kind) {
-         const KC = null !== bC && void 0 !== bC ? bC : iC(CC, aC, LC);
-         return function(CC, DC, lC, oC, aC, KC, LC) {
-           var vC, bC;
-           const {
- ... (27 more removed lines; see GitHub link above)
+     function Cp(FF, jF) {
+       (0, oF.useEffect)((() => {
+         var pF;
+         null === (pF = FF.current) || void 0 === pF || pF.toggleAttribute("inert", jF)
+       }), [FF, jF])
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1504-L1509` → after: `L2016-L2049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2016-L2049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L2016-L2049) · [Before (L1504-L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1504-L1509)

```diff
-     function xC(CC, DC) {
-       for (const {
-           image: lC,
-           x: oC,
-           y: aC,
-           size: PC
+     function gp(FF) {
+       let {
+         onScale: jF,
+         onHidden: pF,
+         onReset: vF,
+         locked: WF,
+         lockable: tF,
+         onLocked: KF,
+         onClose: CF,
+         ...qF
+       } = FF;
+       const {
+         t: gF
+       } = (0, HF.C)(), iF = (0, oF.useRef)(null);
+       (0, SF.r)("popup", iF, CF),
+       function(FF) {
+ ... (18 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1511-L1512` → after: `L2051-L2160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2051-L2160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L2051-L2160) · [Before (L1511-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1511-L1512)

```diff
-         of CC) DC.imageSmoothingEnabled = !1, DC.drawImage(lC, oC, aC, PC, PC)
-     }
+         return window.addEventListener("keydown", FF, !0), () => {
+           window.removeEventListener("keydown", FF, !0)
+         }
+       }), [CF]);
+       const {
+         selected: lF
+       } = qF, sF = (0, oF.useRef)(null), ZF = (0, oF.useRef)(null), [yF, JF] = (0, oF.useState)(!1);
+       Cp(ZF, !yF);
+       const [RF, DF] = (0, oF.useState)(null), [bF, OF] = (0, oF.useState)([]), [YF, XF] = Rj(), QF = (0, oF.useRef)(qF.selected);
+       QF.current = qF.selected;
+       const mF = (0, oF.useRef)({}),
+         IF = (0, oF.useCallback)((() => {
+           const FF = sF.current;
+           FF && DF(function(FF, jF, pF) {
+             var HF;
+             const {
+ ... (94 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1514-L1515` → after: `L2162-L2191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2162-L2191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L2162-L2191) · [Before (L1514-L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1514-L1515)

```diff
-     function nC(CC, DC, lC, oC, aC, PC) {
-       CC.save(), CC.translate(lC, oC), CC.scale(aC, aC), CC.fillStyle = PC, CC.fill(DC), CC.restore()
+     function sp(FF) {
+       let {
+         colour: jF,
+         previewApi: pF
+       } = FF;
+       const {
+         t: vF
+       } = (0, HF.C)(), [WF, tF] = (0, oF.useState)(null), KF = (0, oF.useRef)(null), zF = (0, oF.useRef)(), CF = (0, oF.useRef)(!1), qF = (0, oF.useCallback)((() => {
+         clearTimeout(zF.current), null !== KF.current && ((0, XF.V)(KF.current), KF.current = null)
+       }), []);
+       return (0, oF.useEffect)((() => qF), [qF]), (0, hF.jsx)(ip.c, {
+         label: vF("hudLayout:keyColour"),
+         value: null !== WF && void 0 !== WF ? WF : jF,
+         swatches: lp.map((FF => ({
+           colour: FF.colour,
+           label: vF(`hudLayout:keyColour_${FF.name}`)
+ ... (14 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1517-L1556` → after: `L2193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L2193) · [Before (L1517-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1517-L1556)

```diff
-   },
-   38131: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => gC,
-       f: () => DD,
-       i: () => HC,
-       k: () => mC,
-       o: () => fC,
-       p: () => GC,
-       s: () => aD,
-       u: () => WC,
-       y: () => OC
-     });
-     var oC = lC(5516),
-       aC = lC(5546),
-       PC = lC(35846),
- ... (24 more removed lines; see GitHub link above)
+     const Zp = FF => `${Math.round(100*FF)}%`;
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1559-L1564` → after: `L2196-L2220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2196-L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L2196-L2220) · [Before (L1559-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1559-L1564)

```diff
-       const [DC, lC, , , oC] = CC.icon;
-       return {
-         width: DC,
-         height: lC,
-         path: "string" === typeof oC ? oC : oC.join(" ")
-       }
+       let {
+         info: jF,
+         tuple: pF,
+         props: oF
+       } = FF;
+       const {
+         t: vF
+       } = (0, HF.C)();
+       return (0, hF.jsx)(iF.g, {
+         name: vF("hudLayout:size"),
+         min: XF.l,
+         max: XF.i,
+         step: Dj,
+         initValue: pF[2],
+         disabled: oF.locked.has(jF.id),
+         selectableMax: oF.scaleCaps[jF.id],
+ ... (9 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1578-L1581` → after: `L2224-L2362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2224-L2362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L2224-L2362) · [Before (L1578-L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1578-L1581)

```diff
-       return CC.split(",").map((CC => {
-         const [DC, lC = DC] = CC.slice(2).split("-");
-         return [parseInt(DC, 16), parseInt(lC, 16)]
-       }))
+       const {
+         t: jF
+       } = (0, HF.C)(), {
+         present: pF,
+         elements: vF,
+         selected: WF,
+         onSelect: tF,
+         onHidden: zF,
+         onReset: CF,
+         note: qF,
+         actionButtons: gF,
+         keyNames: iF,
+         sizeBesidePreview: lF,
+         locked: sF,
+         lockable: ZF,
+         onLocked: yF
+ ... (123 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1590-L1592` → after: `L2366-L2428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2366-L2428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L2366-L2428) · [Before (L1590-L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1590-L1592)

```diff
-       return DC => {
-         console.warn(`[bloxd-wasm-client] the text font's ${CC} file did not load`, DC)
-       }
+       let {
+         preview: jF,
+         quick: pF,
+         onFullScreen: vF,
+         resting: WF,
+         onSidePanel: tF
+       } = FF;
+       const {
+         t: KF
+       } = (0, HF.C)(), CF = Kp(), qF = (0, oF.useRef)(null), {
+         width: gF
+       } = (0, cF.d)(qF), iF = Math.floor(CF.width * Math.min(1, jF.maxHeight / CF.height)), lF = gF - iF - 12, sF = lF >= 130, ZF = gF > 0;
+       (0, oF.useEffect)((() => {
+         ZF && tF(sF)
+       }), [ZF, sF, tF]);
+       const yF = (0, uF.C)(sF ? iF : gF, CF.width, CF.height, jF.maxHeight),
+ ... (47 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1594-L1605` → after: `L2430-L2436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2430-L2436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L2430-L2436) · [Before (L1594-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1594-L1605)

```diff
-     const IC = 397,
-       eC = 1,
-       qC = {
-         translate: CC => [CC],
-         keyBindingText: CC => CC,
-         isFriend: () => !1,
-         hiddenNames: {},
-         loadsFontRest: !1
-       };
-     let tC = null,
-       FC = 0,
-       JC = "none";
+     var Dp = pF(5537),
+       hp = pF(3599),
+       bp = pF(3535);
+     const Op = FF => {
+       const jF = PF.k * ("sides" === FF ? window.innerWidth : window.innerHeight);
+       return Math.min(64, 2 * Math.floor(jF / 2))
+     };
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1607-L1608` → after: `L2438-L2440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2438-L2440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L2438-L2440) · [Before (L1607-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1607-L1608)

```diff
-     function OC() {
-       return FC
+     function Yp(FF, jF, pF) {
+       const [HF, oF, vF, WF] = FF;
+       return "sides" === jF ? [HF, pF, vF, pF] : [pF, oF, pF, WF]
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1610` → after: `L2442-L2443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2442-L2443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L2442-L2443) · [Before (L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1610)

```diff
-     const VC = new Set;
+     const Xp = [null, null, null, null],
+       Qp = FF => `${FF}px`;
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1613-L1615` → after: `L2446-L2492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2446-L2492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L2446-L2492) · [Before (L1613-L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1613-L1615)

```diff
-       return VC.add(CC), () => {
-         VC.delete(CC)
-       }
+       let {
+         safe: jF,
+         onPreview: pF,
+         onCommit: vF
+       } = FF;
+       const {
+         t: WF
+       } = (0, HF.C)(), tF = (0, PF.w)(null !== jF && void 0 !== jF ? jF : Xp, window.innerWidth, window.innerHeight, Vj(document).map(Math.round)), KF = (0, oF.useRef)(null !== jF && void 0 !== jF ? jF : Xp);
+       KF.current = null !== jF && void 0 !== jF ? jF : Xp;
+       const CF = FF => {
+         const jF = Math.min(Op(FF), "sides" === FF ? Math.max(tF[1], tF[3]) : Math.max(tF[0], tF[2]));
+         return (0, hF.jsx)(iF.g, {
+           name: WF("sides" === FF ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
+           min: 0,
+           max: Op(FF),
+           step: 2,
+ ... (31 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1619-L1642` → after: `L2506-L2630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2506-L2630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L2506-L2630) · [Before (L1619-L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1619-L1642)

```diff
-       FC++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? JC = "all" : "none" === JC && (JC = "notBoards");
-       for (const CC of VC) CC()
-     }(0, hC.j)((() => {
-       WC(!1)
-     })), (0, LC.t)((() => {
-       (function() {
-         const CC = uC;
-         return uC = !1, CC
-       })() && WC(!1)
-     }));
-     const mC = new class {
-       constructor(CC) {
-         this.loaded = CC, this.latin = null, this.rest = null, this.restWanted = !1
-       }
-       load() {
-         if (null === this.latin) {
- ... (8 more removed lines; see GitHub link above)
+       const {
+         t: FF
+       } = (0, HF.C)(), jF = (0, XF.cb)(), {
+         clientEscMenuOptions: pF
+       } = (0, CF.p)(["clientEscMenuOptions"]), vF = (0, QF.e)(), WF = jF.hudLayouts[vF], [tF, KF] = (0, oF.useState)(null), {
+         rowIconsOpen: qF,
+         onRowIconsOpen: gF,
+         select: lF
+       } = function(FF, jF) {
+         const [pF, HF] = (0, oF.useState)((() => XF.E.some((jF => void 0 !== FF.hudElements[jF] || FF.hudLocked.includes(jF))))), vF = (0, oF.useCallback)((FF => {
+           jF(FF), (0, XF.M)(FF) && HF(!0)
+         }), [jF]);
+         return {
+           rowIconsOpen: pF,
+           onRowIconsOpen: HF,
+           select: vF
+ ... (109 more added lines; see GitHub link above)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1644-L1646` → after: `L2632-L2646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2632-L2646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L2632-L2646) · [Before (L1644-L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1644-L1646)

```diff
-           document.fonts.add(CC), CC.loaded.then((() => {
-             this.loaded()
-           }), MC("rest")), this.rest = CC, this.restWanted && CC.load()
+           if (HF) return HF;
+           const oF = pF && PF.has(jF) ? FF("hudLayout:lockedNote") : null,
+             vF = pF && nF.has(jF) ? FF("hudLayout:contextSlotNote") : null;
+           if (oF || vF) return (0, hF.jsxs)(hF.Fragment, {
+             children: [oF && (0, hF.jsx)("span", {
+               children: oF
+             }), vF && (0, hF.jsx)("span", {
+               children: vF
+             })]
+           });
+           if (pF && (0, kF.A)(jF, WF.hudElements[jF]) && vj(jF)) return FF("hudLayout:rowIconNote");
+           const tF = Ip[jF];
+           return pF && tF ? FF(tF) : (0, xF.D)(jF) && (0, XF.u)(WF.hudElements, jF) ? FF("hudLayout:inventoryHiddenNote", {
+             name: (0, xF.A)(jF, EF, FF, dF)
+           }) : null
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1648-L1650` → after: `L2648-L2797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2648-L2797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L2648-L2797) · [Before (L1648-L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1648-L1650)

```diff
-         return this.latin
-       }
-       loadRest() {
+       };
+       return (0, hF.jsxs)("div", {
+         ref: fF,
+         className: "HudLayoutSettings",
+         children: [(0, hF.jsxs)("div", {
+           ref: wF,
+           className: "HudLayoutBody",
+           children: [(0, hF.jsx)("div", {
+             className: "HudLayoutOrientation",
+             children: FF("landscape" === vF ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
+           }), (0, hF.jsx)(Rp, {
+             preview: {
+               layout: jF,
+               orientation: vF,
+               selected: tF,
+               onSelect: lF,
+ ... (134 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1652-L1656` → after: `L2799-L2801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2799-L2801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L2799-L2801) · [Before (L1652-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1652-L1656)

```diff
-         this.restWanted || (this.restWanted = !0, null === (CC = this.rest) || void 0 === CC || CC.load())
-       }
-       async untilLoadedFor(CC) {
-         await this.load(), this.loadFor(CC), await document.fonts.load(`16px '${BC}'`, CC).catch((DC => {
-           console.warn("[bloxd-wasm-client] the text font did not load for", CC, DC)
+         jF && (null === (FF = vF.current) || void 0 === FF || FF.scrollIntoView({
+           block: "start",
+           behavior: "smooth"
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1658-L1662` → after: `L2803-L2913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2803-L2913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L2803-L2913) · [Before (L1658-L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1658-L1662)

```diff
-       }
-       loadFor(CC) {
-         !this.restWanted && dC.test(CC) && this.loadRest()
-       }
-     }(WC);
+       }), [jF]), (0, hF.jsxs)("div", {
+         className: "HudLayoutSection",
+         children: [(0, hF.jsx)(MF.e, {
+           ref: vF,
+           icon: "arrows-up-down-left-right",
+           title: FF("hudLayout:title"),
+           sub: FF("hudLayout:entrySub"),
+           expanded: jF,
+           onClick: () => {
+             pF(!jF)
+           }
+         }), jF && (0, hF.jsx)(Mp, {})]
+       })
+     }, function() {
+       const {
+         t: FF
+ ... (95 more added lines; see GitHub link above)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1664-L1665` → after: `L2915-L2918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2915-L2918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/180.js#L2915-L2918) · [Before (L1664-L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/180.js#L1664-L1665)

```diff
-     function fC(CC) {
-       Object.assign(qC, CC), qC.loadsFontRest && mC.loadRest(), WC(!1)
+     function xp() {
+       return (0, hF.jsx)(hF.Fragment, {
+         children: Lp.map(((FF, jF) => (0, hF.jsx)(FF, {}, jF)))
+       })
```
