# Changed — Bundle Modifications Report (Part 015 / 093)

- **Updated at**: `2026-12-30T00:03 JST`
- **Part**: `15 / 93` (**304** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 014](part-014.md) · [Part 016 →](part-016.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/164.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/164.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd)

#### 5. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L16-L192` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/164.js#L16) · [Before (L16-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/164.js#L16-L192)

```diff
-   10893: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       forgetOwnShaderPack: () => JZ,
-       forgetShaderPackActiveHint: () => tZ,
-       isOtherApiVersion: () => MZ,
-       isShaderPackActive: () => LZ,
-       loadOwnShaderPack: () => nZ,
-       pageShaderPackValidationVersion: () => XZ,
-       reconcileStoredShaderPackHint: () => EZ,
-       removeShaderPack: () => WZ,
-       removeShaderPackIf: () => SZ,
-       replaceShaderPack: () => cZ,
-       restoreOwnShaderPack: () => oZ,
-       saveShaderPack: () => zZ,
-       shaderPackNeedsCheck: () => dZ,
-       storedPackOutcome: () => eZ,
- ... (161 more removed lines; see GitHub link above)
+   44573: (kk, ek, Ck) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L195` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/164.js#L19) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/164.js#L195)

```diff
-       c: () => GZ
+       installListedShaderPack: () => uk
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L197-L202` → after: `L21-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L21-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/164.js#L21-L96) · [Before (L197-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/164.js#L197-L202)

```diff
-     var aZ = QZ(34);
-     const sZ = "shaderPack";
-     async function GZ() {
-       var ZZ;
-       let fZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-       return null !== (ZZ = await aZ.g.getItem(sZ, fZ)) && void 0 !== ZZ ? ZZ : null
+     var Xk = Ck(11114),
+       Sk = Ck(8863),
+       Tk = Ck(1522),
+       wk = Ck(11167),
+       ik = Ck(8856),
+       Gk = Ck(6455),
+       Vk = Ck(6468),
+       Yk = Ck(11200),
+       dk = Ck(11187);
+     async function uk(kk) {
+       const ek = await (0, wk.loadPageShaderPackCompiler)();
+       if (null === ek) return {
+         kind: "failed",
+         reason: "compiler"
+       };
+       const Ck = await Kk(kk, ek);
+ ... (60 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L205` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/164.js#L99) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/164.js#L205)

```diff
-   10859: (ZZ, fZ, QZ) => {
+   11176: (kk, ek, Ck) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L207` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/164.js#L101) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/164.js#L207)

```diff
-       e: () => pZ,
+       b: () => wk,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L210` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/164.js#L104) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/164.js#L210)

```diff
-     var aZ = QZ(8604);
+     var Xk = Ck(8863);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L215` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/164.js#L109) · [Before (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/164.js#L215)

```diff
-       return GZ ??= Promise.all([QZ.e(101), QZ.e(177)]).then((() => QZ(44392))).then((ZZ => {
+       return Tk ??= Promise.all([Ck.e(102), Ck.e(178)]).then((() => Ck(44566))).then((kk => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L221` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/164.js#L115) · [Before (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/164.js#L221)

```diff
-         return sZ ??= (0, aZ.l)(QZ, GZ, fZ), sZ
+         return Sk ??= (0, Xk.m)(Ck, Tk, ek), Sk
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L230` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/164.js#L124) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/164.js#L230)

```diff
-   8604: (ZZ, fZ, QZ) => {
+   11187: (kk, ek, Ck) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L233` → after: `L127-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L127-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/164.js#L127-L235) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/164.js#L233)

```diff
-       e: () => pZ,
+       f: () => Kk,
+       j: () => dk
+     });
+     var Xk = Ck(6471),
+       Sk = Ck(11193),
+       Tk = Ck(11200),
+       wk = Ck(11176),
+       ik = Ck(775);
+     const Gk = 100,
+       Vk = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+ 
+     function Yk(kk) {
+       var ek;
+       const Ck = null !== (ek = kk.warnings) && void 0 !== ek ? ek : [],
+         Xk = kk.errors.length > 0 && 0 === kk.moreErrors && kk.errors.every((kk => null !== kk.file && Vk.some((ek => kk.message.includes(ek))) && Ck.some((ek => ek.file === kk.file && ek.line === kk.line))));
+       return Xk ? {
+ ... (93 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L235` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/164.js#L237) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/164.js#L235)

```diff
-       l: () => uZ,
+       k: () => Xk,
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L237-L240` → after: `L239-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L239-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/164.js#L239-L242) · [Before (L237-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/164.js#L237-L240)

```diff
-       q: () => sZ,
-       s: () => GZ,
-       v: () => NZ,
-       y: () => gZ,
+       o: () => dk,
+       p: () => Sk,
+       t: () => Tk,
+       w: () => Vk,
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L260` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/164.js#L262) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/164.js#L260)

```diff
-         if ("string" !== typeof aZ) return `${QZ} isn't text.`;
+         if ("string" !== typeof Xk) return `${Ck} isn't text.`;
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L269` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/164.js#L271) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/164.js#L269)

```diff
-           if (ZZ.length > yZ) return `The pack has more than ${yZ} .wgsl files.`;
+           if (kk.length > ik) return `The pack has more than ${ik} .wgsl files.`;
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L277` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/164.js#L279) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/164.js#L277)

```diff
-             if (fZ.has(QZ)) return `The pack has two files at ${QZ}.`;
+             if (ek.has(Ck)) return `The pack has two files at ${Ck}.`;
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L280` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/164.js#L282) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/164.js#L280)

```diff
-           return CZ(ZZ) > pZ ? `The pack's .wgsl files are over ${pZ/1024} KB in total.` : null
+           return uk(kk) > wk ? `The pack's .wgsl files are over ${wk/1024} KB in total.` : null
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L305-L308` → after: `L307-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L307-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/164.js#L307-L310) · [Before (L305-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/164.js#L305-L308)

```diff
-       if (!ZZ.toLowerCase().endsWith(".wgsl")) return `${ZZ} isn't a .wgsl file.`;
-       if (ZZ.length > rZ) return `A file path is over ${rZ} characters.`;
-       if (ZZ.includes("\\") || /[\u0000-\u001f]/.test(ZZ)) return `${ZZ} isn't a valid file path.`;
-       return ZZ.split("/").some((ZZ => "" === ZZ || "." === ZZ || ".." === ZZ)) ? `${ZZ} isn't a valid file path.` : null
+       if (!kk.toLowerCase().endsWith(".wgsl")) return `${kk} isn't a .wgsl file.`;
+       if (kk.length > Gk) return `A file path is over ${Gk} characters.`;
+       if (kk.includes("\\") || /[\u0000-\u001f]/.test(kk)) return `${kk} isn't a valid file path.`;
+       return kk.split("/").some((kk => "" === kk || "." === kk || ".." === kk)) ? `${kk} isn't a valid file path.` : null
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L341` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/164.js#L343) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/164.js#L341)

```diff
-           return (fZ[QZ]?.numAnimStates ?? 0) > 1 && !yZ.has(aZ) ? aZ : ZZ
+           return (ek[Ck]?.numAnimStates ?? 0) > 1 && !ik.has(Xk) ? Xk : kk
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/165.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/165.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/165.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/165.js#L2)

```diff
- export const ids = [165, 166, 205];
+ export const ids = [165, 167, 206, 207, 210];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/165.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/165.js#L4)

```diff
-   8598: (ZZ, fZ, QZ) => {
+   8856: (kk, ek, Ck) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/165.js#L6-L8) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/165.js#L6-L8)

```diff
-       e: () => aZ.h,
-       h: () => sZ,
-       k: () => aZ.q
+       b: () => Xk.k,
+       c: () => Sk,
+       e: () => Xk.p
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/165.js#L10) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/165.js#L10)

```diff
-     var aZ = QZ(8604);
+     var Xk = Ck(8863);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L16` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/165.js#L16) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/165.js#L16)

```diff
-   42725: (ZZ, fZ, QZ) => {
+   11200: (kk, ek, Ck) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L18-L21` → after: `L18-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L18-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/165.js#L18-L34) · [Before (L18-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/165.js#L18-L21)

```diff
-       ShaderPackPage: () => KZ,
-       harnessShaderPackMode: () => zZ,
-       setHarnessUrlShaderPack: () => qZ,
-       shaderPackPage: () => uZ
+       forgetOwnShaderPack: () => Uk,
+       forgetShaderPackActiveHint: () => jk,
+       isOtherApiVersion: () => qk,
+       isShaderPackActive: () => Zk,
+       loadOwnShaderPack: () => yk,
+       pageShaderPackValidationVersion: () => bk,
+       reconcileStoredShaderPackHint: () => Mk,
+       removeShaderPack: () => nk,
+       removeShaderPackIf: () => fk,
+       replaceShaderPack: () => Rk,
+       restoreOwnShaderPack: () => Ak,
+       saveShaderPack: () => xk,
+       shaderPackNeedsCheck: () => rk,
+       storedPackOutcome: () => ak,
+       storedShaderPackFiles: () => Qk,
+       switchShaderPack: () => ck,
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L23-L38` → after: `L36-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L36-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/165.js#L36-L53) · [Before (L23-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/165.js#L23-L38)

```diff
-     var aZ = QZ(116),
-       sZ = (QZ(6246), QZ(6268)),
-       GZ = QZ(6251),
-       pZ = (QZ(8598), QZ(6240)),
-       yZ = QZ(1093),
-       rZ = QZ(10897),
-       NZ = QZ(6233),
-       gZ = QZ(6261);
-     QZ(10859);
-     const IZ = {
-         status: "active",
-         pack: {
-           name: "Low Preset",
-           builtIn: "low",
-           preset: "low",
-           fromTestArm: !0
+     var Xk = Ck(8863),
+       Sk = Ck(8856),
+       Tk = Ck(34),
+       wk = Ck(6471),
+       ik = Ck(1108),
+       Gk = Ck(6439),
+       Vk = Ck(11207),
+       Yk = Ck(11176);
+     const dk = "shaderPackOwn";
+     let uk = null;
+ 
+     function Kk(kk, ek, Ck) {
+       return {
+         manifest: kk.manifest,
+         files: (0, Xk.z)(kk.files),
+         validation: ek,
+ ... (2 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L40-L42` → after: `L55-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L55-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/165.js#L55-L133) · [Before (L40-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/165.js#L40-L42)

```diff
-       },
-       CZ = {
-         status: "none"
+       }
+     }
+ 
+     function Qk(kk) {
+       return Object.keys(kk.files).map((ek => ({
+         path: ek,
+         source: kk.files[ek]
+       })))
+     }
+     let Jk = Promise.resolve();
+ 
+     function Pk(kk) {
+       const ek = Jk.then(kk);
+       return Jk = ek.catch((() => {})), ek
+     }
+ 
+ ... (63 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L44-L142` → after: `L135-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L135-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/165.js#L135-L180) · [Before (L44-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/165.js#L44-L142)

```diff
-     class KZ {
-       constructor() {
-         this.stored = null, this.compiling = null, this.pagePack = null, this.resolved = null, this.taken = !1
-       }
-       preload() {
-         if (null === this.stored) {
-           if ((0, pZ.g)(aZ.featureFlags.settings.canUseShaderPacks) && !(0, gZ.shaderPackPresetV2StartsHere)()) return this.stored = Promise.resolve(null), vZ().then((ZZ => {
-             ZZ && (0, yZ.h)(null)
-           })), this.stored;
-           this.prefetchHint() && !(0, yZ.f)() && this.compiler().catch((() => {})), this.stored = this.readStored()
-         }
-         return this.stored
-       }
-       prefetchHint() {
-         return (0, pZ.f)(aZ.featureFlags.settings.canUseShaderPacks)
-       }
- ... (83 more removed lines; see GitHub link above)
+       if ((0, wk.h)(kk)) return {
+         kind: "active"
+       };
+       if (qk(kk)) return {
+         kind: "none",
+         reason: "otherApiVersion"
+       };
+       if (!1 === (null === (Ck = kk.validation) || void 0 === Ck ? void 0 : Ck.ok) && (kk.validation.failedInGame || !kk.validation.fromRecheck)) return {
+         kind: "none",
+         reason: "failedWhenLoaded"
+       };
+       if (null === ek) return {
+         kind: "none",
+         reason: "noCompiler"
+       };
+       const Xk = rk(kk, ek);
+ ... (30 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L145` → after: `L183-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L183-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/165.js#L183-L189) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/165.js#L145)

```diff
-       return null
+       return Pk((async () => {
+         (0, ik.j)(null)
+       }))
+     }
+ 
+     function Lk(kk, ek) {
+       null !== kk && Zk(kk, ek) && !(0, Gk.shaderPackPresetTestStopsForcing)(kk) ? (0, ik.j)(null !== (0, wk.k)(kk) ? "builtIn" : "active") : (0, ik.j)(null)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L148` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/165.js#L192) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/165.js#L148)

```diff
-   10897: (ZZ, fZ, QZ) => {
+   11207: (kk, ek, Ck) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L150-L151` → after: `L194-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/165.js#L194-L195) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/165.js#L150-L151)

```diff
-       b: () => sZ,
-       c: () => GZ
+       c: () => Sk,
+       e: () => Tk
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L158` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/165.js#L202) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/165.js#L158)

```diff
-       return null !== (ZZ = await aZ.g.getItem(sZ, fZ)) && void 0 !== ZZ ? ZZ : null
+       return null !== (kk = await Xk.d.getItem(Sk, ek)) && void 0 !== kk ? kk : null
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L161` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/165.js#L205) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/165.js#L161)

```diff
-   10859: (ZZ, fZ, QZ) => {
+   11176: (kk, ek, Ck) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L163` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/165.js#L207) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/165.js#L163)

```diff
-       e: () => pZ,
+       b: () => wk,
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L166` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/165.js#L210) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/165.js#L166)

```diff
-     var aZ = QZ(8604);
+     var Xk = Ck(8863);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L171` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/165.js#L215) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/165.js#L171)

```diff
-       return GZ ??= Promise.all([QZ.e(101), QZ.e(177)]).then((() => QZ(44392))).then((ZZ => {
+       return Tk ??= Promise.all([Ck.e(102), Ck.e(178)]).then((() => Ck(44566))).then((kk => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L177` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/165.js#L221) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/165.js#L177)

```diff
-         return sZ ??= (0, aZ.l)(QZ, GZ, fZ), sZ
+         return Sk ??= (0, Xk.m)(Ck, Tk, ek), Sk
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L186` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/165.js#L230) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/165.js#L186)

```diff
-   8604: (ZZ, fZ, QZ) => {
+   8863: (kk, ek, Ck) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L188-L189` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/165.js#L232-L233) · [Before (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/165.js#L188-L189)

```diff
-       c: () => yZ,
-       e: () => pZ,
+       D: () => uk,
+       d: () => ik,
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L191` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/165.js#L235) · [Before (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/165.js#L191)

```diff
-       l: () => uZ,
+       k: () => Xk,
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L193-L196` → after: `L237-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L237-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/165.js#L237-L240) · [Before (L193-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/165.js#L193-L196)

```diff
-       q: () => sZ,
-       s: () => GZ,
-       v: () => NZ,
-       y: () => gZ,
+       o: () => dk,
+       p: () => Sk,
+       t: () => Tk,
+       w: () => Vk,
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L216` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/165.js#L260) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/165.js#L216)

```diff
-         if ("string" !== typeof aZ) return `${QZ} isn't text.`;
+         if ("string" !== typeof Xk) return `${Ck} isn't text.`;
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L225` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/165.js#L269) · [Before (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/165.js#L225)

```diff
-           if (ZZ.length > yZ) return `The pack has more than ${yZ} .wgsl files.`;
+           if (kk.length > ik) return `The pack has more than ${ik} .wgsl files.`;
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L233` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/165.js#L277) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/165.js#L233)

```diff
-             if (fZ.has(QZ)) return `The pack has two files at ${QZ}.`;
+             if (ek.has(Ck)) return `The pack has two files at ${Ck}.`;
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L236` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/165.js#L280) · [Before (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/165.js#L236)

```diff
-           return CZ(ZZ) > pZ ? `The pack's .wgsl files are over ${pZ/1024} KB in total.` : null
+           return uk(kk) > wk ? `The pack's .wgsl files are over ${wk/1024} KB in total.` : null
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L261-L264` → after: `L305-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L305-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/165.js#L305-L308) · [Before (L261-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/165.js#L261-L264)

```diff
-       if (!ZZ.toLowerCase().endsWith(".wgsl")) return `${ZZ} isn't a .wgsl file.`;
-       if (ZZ.length > rZ) return `A file path is over ${rZ} characters.`;
-       if (ZZ.includes("\\") || /[\u0000-\u001f]/.test(ZZ)) return `${ZZ} isn't a valid file path.`;
-       return ZZ.split("/").some((ZZ => "" === ZZ || "." === ZZ || ".." === ZZ)) ? `${ZZ} isn't a valid file path.` : null
+       if (!kk.toLowerCase().endsWith(".wgsl")) return `${kk} isn't a .wgsl file.`;
+       if (kk.length > Gk) return `A file path is over ${Gk} characters.`;
+       if (kk.includes("\\") || /[\u0000-\u001f]/.test(kk)) return `${kk} isn't a valid file path.`;
+       return kk.split("/").some((kk => "" === kk || "." === kk || ".." === kk)) ? `${kk} isn't a valid file path.` : null
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L297` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/165.js#L341) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/165.js#L297)

```diff
-           return (fZ[QZ]?.numAnimStates ?? 0) > 1 && !yZ.has(aZ) ? aZ : ZZ
+           return (ek[Ck]?.numAnimStates ?? 0) > 1 && !ik.has(Xk) ? Xk : kk
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/166.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/166.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172)

#### 1. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/166.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/166.js#L2)

```diff
- export const ids = [166, 205];
+ export const ids = [166, 167, 206];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/166.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/166.js#L4)

```diff
-   10859: (ZZ, fZ, QZ) => {
+   8856: (kk, ek, Ck) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L6` → after: `L6-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L6-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/166.js#L6-L163) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/166.js#L6)

```diff
-       e: () => pZ,
+       b: () => Xk.k,
+       c: () => Sk,
+       e: () => Xk.p
+     });
+     var Xk = Ck(8863);
+     const Sk = [!1, !0].flatMap((kk => ["terrain", "liquid", "model", "sky"].map((ek => ({
+       strict: kk,
+       program: ek
+     })))))
+   },
+   42894: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       ShaderPackPage: () => Kk,
+       harnessShaderPackMode: () => xk,
+       setHarnessUrlShaderPack: () => Pk,
+       shaderPackPage: () => Jk
+ ... (142 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L9` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/166.js#L166) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/166.js#L9)

```diff
-     var aZ = QZ(8604);
+     var Xk = Ck(8863);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L14` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/166.js#L171) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/166.js#L14)

```diff
-       return GZ ??= Promise.all([QZ.e(101), QZ.e(177)]).then((() => QZ(44392))).then((ZZ => {
+       return Tk ??= Promise.all([Ck.e(102), Ck.e(178)]).then((() => Ck(44566))).then((kk => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L20` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/166.js#L177) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/166.js#L20)

```diff
-         return sZ ??= (0, aZ.l)(QZ, GZ, fZ), sZ
+         return Sk ??= (0, Xk.m)(Ck, Tk, ek), Sk
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L29` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/166.js#L186) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/166.js#L29)

```diff
-   8604: (ZZ, fZ, QZ) => {
+   8863: (kk, ek, Ck) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L31-L32` → after: `L188-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/166.js#L188-L189) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/166.js#L31-L32)

```diff
-       c: () => yZ,
-       e: () => pZ,
+       D: () => uk,
+       d: () => ik,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L34` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/166.js#L191) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/166.js#L34)

```diff
-       l: () => uZ,
+       k: () => Xk,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L36-L39` → after: `L193-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L193-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/166.js#L193-L196) · [Before (L36-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/166.js#L36-L39)

```diff
-       q: () => sZ,
-       s: () => GZ,
-       v: () => NZ,
-       y: () => gZ,
+       o: () => dk,
+       p: () => Sk,
+       t: () => Tk,
+       w: () => Vk,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L59` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/166.js#L216) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/166.js#L59)

```diff
-         if ("string" !== typeof aZ) return `${QZ} isn't text.`;
+         if ("string" !== typeof Xk) return `${Ck} isn't text.`;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L68` → after: `L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/166.js#L225) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/166.js#L68)

```diff
-           if (ZZ.length > yZ) return `The pack has more than ${yZ} .wgsl files.`;
+           if (kk.length > ik) return `The pack has more than ${ik} .wgsl files.`;
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L76` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/166.js#L233) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/166.js#L76)

```diff
-             if (fZ.has(QZ)) return `The pack has two files at ${QZ}.`;
+             if (ek.has(Ck)) return `The pack has two files at ${Ck}.`;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L79` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/166.js#L236) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/166.js#L79)

```diff
-           return CZ(ZZ) > pZ ? `The pack's .wgsl files are over ${pZ/1024} KB in total.` : null
+           return uk(kk) > wk ? `The pack's .wgsl files are over ${wk/1024} KB in total.` : null
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L104-L107` → after: `L261-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L261-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/166.js#L261-L264) · [Before (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/166.js#L104-L107)

```diff
-       if (!ZZ.toLowerCase().endsWith(".wgsl")) return `${ZZ} isn't a .wgsl file.`;
-       if (ZZ.length > rZ) return `A file path is over ${rZ} characters.`;
-       if (ZZ.includes("\\") || /[\u0000-\u001f]/.test(ZZ)) return `${ZZ} isn't a valid file path.`;
-       return ZZ.split("/").some((ZZ => "" === ZZ || "." === ZZ || ".." === ZZ)) ? `${ZZ} isn't a valid file path.` : null
+       if (!kk.toLowerCase().endsWith(".wgsl")) return `${kk} isn't a .wgsl file.`;
+       if (kk.length > Gk) return `A file path is over ${Gk} characters.`;
+       if (kk.includes("\\") || /[\u0000-\u001f]/.test(kk)) return `${kk} isn't a valid file path.`;
+       return kk.split("/").some((kk => "" === kk || "." === kk || ".." === kk)) ? `${kk} isn't a valid file path.` : null
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L140` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/166.js#L297) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/166.js#L140)

```diff
-           return (fZ[QZ]?.numAnimStates ?? 0) > 1 && !yZ.has(aZ) ? aZ : ZZ
+           return (ek[Ck]?.numAnimStates ?? 0) > 1 && !ik.has(Xk) ? Xk : kk
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/167.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/167.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73)

#### 1. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/167.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/167.js#L3)

```diff
- export const ids = [167];
+ export const ids = [167, 206];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L5-L13` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/167.js#L4-L7) · [Before (L5-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/167.js#L5-L13)

```diff
-   10017: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       Graph: () => VZ,
-       debug: () => dQ,
-       default: () => tQ,
-       graphlib: () => GZ,
-       layout: () => uQ,
-       util: () => EQ,
-       version: () => Gf
+   11176: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       b: () => wk,
+       shaderPackTextures: () => ik
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L15-L246` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/167.js#L9-L11) · [Before (L15-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/167.js#L15-L246)

```diff
-     var aZ = Object.defineProperty,
-       sZ = (ZZ, fZ, QZ) => ((ZZ, fZ, QZ) => fZ in ZZ ? aZ(ZZ, fZ, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: QZ
-       }) : ZZ[fZ] = QZ)(ZZ, "symbol" != typeof fZ ? fZ + "" : fZ, QZ),
-       GZ = {};
-     ((ZZ, fZ) => {
-       for (var QZ in fZ) aZ(ZZ, QZ, {
-         get: fZ[QZ],
-         enumerable: !0
-       })
-     })(GZ, {
-       Graph: () => VZ,
-       alg: () => zZ
- ... (216 more removed lines; see GitHub link above)
+     var Xk = Ck(8863);
+     let Sk = null,
+       Tk = null;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L248-L625` → after: `L13-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L13-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/167.js#L13-L20) · [Before (L248-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/167.js#L248-L625)

```diff
-     function gZ(ZZ, fZ) {
-       void 0 !== ZZ[fZ] && !--ZZ[fZ] && delete ZZ[fZ]
-     }
- 
-     function IZ(ZZ, fZ, QZ, aZ) {
-       let sZ = "" + fZ,
-         GZ = "" + QZ;
-       if (!ZZ && sZ > GZ) {
-         let ZZ = sZ;
-         sZ = GZ, GZ = ZZ
-       }
-       return sZ + "\x01" + GZ + "\x01" + (void 0 === aZ ? "\0" : aZ)
-     }
- 
-     function CZ(ZZ, fZ) {
-       return IZ(ZZ, fZ.v, fZ.w, fZ.name)
- ... (362 more removed lines; see GitHub link above)
+     function wk() {
+       return Tk ??= Promise.all([Ck.e(102), Ck.e(178)]).then((() => Ck(44566))).then((kk => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: ek,
+           textureNameToIndex: Ck,
+           textureAnimationData: Tk
+         } = kk;
+         return Sk ??= (0, Xk.m)(Ck, Tk, ek), Sk
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L629-L677` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/167.js#L24-L25) · [Before (L629-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/167.js#L629-L677)

```diff
-     function tZ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
-       return fZ in aZ || (aZ[fZ] = !0, QZ || (pZ = GZ(pZ, fZ)), sZ(fZ).forEach((function(fZ) {
-         pZ = tZ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ)
-       })), QZ && (pZ = GZ(pZ, fZ))), pZ
-     }
- 
-     function iZ(ZZ, fZ, QZ) {
-       return EZ(ZZ, fZ, QZ, (function(ZZ, fZ) {
-         return ZZ.push(fZ), ZZ
-       }), [])
-     }
- 
-     function HZ(ZZ, fZ) {
-       return iZ(ZZ, fZ, "post")
-     }
- 
- ... (33 more removed lines; see GitHub link above)
+     function ik() {
+       if (null === Sk) throw new Error("Shader pack textures read before loadShaderPackTextures");
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L680-L713` → after: `L28-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L28-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/167.js#L28-L42) · [Before (L680-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/167.js#L680-L713)

```diff
- 
-     function kZ(ZZ, fZ, QZ, aZ) {
-       return function(ZZ, fZ, QZ, aZ) {
-         if (void 0 === QZ) return bZ(ZZ, fZ, QZ, aZ);
-         let sZ = !1,
-           GZ = ZZ.nodes();
-         for (let pZ = 0; pZ < GZ.length; pZ++) {
-           let yZ = GZ[pZ];
-           if (void 0 === yZ) continue;
-           let rZ = aZ(yZ);
-           for (let ZZ = 0; ZZ < rZ.length; ZZ++) {
-             let fZ = rZ[ZZ];
-             if (!fZ) continue;
-             let aZ = fZ.v === yZ ? fZ.v : fZ.w;
-             QZ({
-               v: aZ,
- ... (18 more removed lines; see GitHub link above)
+   },
+   8863: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       D: () => uk,
+       d: () => ik,
+       h: () => wk,
+       k: () => Xk,
+       m: () => Jk,
+       o: () => dk,
+       p: () => Sk,
+       t: () => Tk,
+       w: () => Vk,
+       z: () => Yk
+     });
+     const Xk = 5;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L716-L737` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/167.js#L45) · [Before (L716-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/167.js#L716-L737)

```diff
-       let fZ = new VZ({
-         multigraph: ZZ.isMultigraph()
-       }).setGraph(ZZ.graph());
-       return ZZ.nodes().forEach((QZ => {
-         ZZ.children(QZ).length || fZ.setNode(QZ, ZZ.node(QZ))
-       })), ZZ.edges().forEach((QZ => {
-         fZ.setEdge(QZ, ZZ.edge(QZ))
-       })), fZ
-     }
- 
-     function OZ(ZZ, fZ) {
-       let QZ, aZ, sZ = ZZ.x,
-         GZ = ZZ.y,
-         pZ = fZ.x - sZ,
-         yZ = fZ.y - GZ,
-         rZ = ZZ.width / 2,
- ... (6 more removed lines; see GitHub link above)
+       return kk === Xk
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L741-L771` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/167.js#L49) · [Before (L741-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/167.js#L741-L771)

```diff
-       let fZ = Zf(lZ(ZZ) + 1).map((() => []));
-       return ZZ.nodes().forEach((QZ => {
-         let aZ = ZZ.node(QZ),
-           sZ = aZ.rank;
-         void 0 !== sZ && (fZ[sZ] || (fZ[sZ] = []), fZ[sZ][aZ.order] = QZ)
-       })), fZ
-     }
- 
-     function TZ(ZZ, fZ, QZ, aZ) {
-       let sZ = {
-         width: 0,
-         height: 0
-       };
-       return arguments.length >= 4 && (sZ.rank = QZ, sZ.order = aZ), DZ(ZZ, "border", sZ, fZ)
-     }
-     var RZ = 65535;
- ... (15 more removed lines; see GitHub link above)
+       return [...kk.features]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L775-L787` → after: `L56-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L56-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/167.js#L56-L63) · [Before (L775-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/167.js#L775-L787)

```diff
-       let fZ = ZZ.nodes().map((fZ => {
-         let QZ = ZZ.node(fZ).rank;
-         return void 0 === QZ ? Number.MIN_VALUE : QZ
-       }));
-       return mZ(Math.max, fZ)
-     }
- 
-     function xZ(ZZ, fZ) {
-       let QZ = Date.now();
-       try {
-         return fZ()
-       } finally {
-         console.log(ZZ + " time: " + (Date.now() - QZ) + "ms")
+       if ("object" !== typeof kk || null === kk || Array.isArray(kk)) return "The pack has no files.";
+       const ek = [];
+       for (const [Ck, Xk] of Object.entries(kk)) {
+         if ("string" !== typeof Xk) return `${Ck} isn't text.`;
+         ek.push({
+           path: Ck,
+           source: Xk
+         })
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L797-L806` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/167.js#L84-L85) · [Before (L797-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/167.js#L797-L806)

```diff
-       return ZZ + "" + ++jZ
-     }
- 
-     function Zf(ZZ, fZ) {
-       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       null == fZ && (fZ = ZZ, ZZ = 0);
-       let aZ = ZZ => ZZ < fZ;
-       QZ < 0 && (aZ = ZZ => fZ < ZZ);
-       let sZ = [];
-       for (let GZ = ZZ; aZ(GZ); GZ += QZ) sZ.push(GZ);
+       const ek = {};
+       for (const Ck of kk) ek[Ck.path] = Ck.source;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L811-L842` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/167.js#L90) · [Before (L811-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/167.js#L811-L842)

```diff
-       let QZ = {};
-       for (let aZ of fZ) void 0 !== ZZ[aZ] && (QZ[aZ] = ZZ[aZ]);
-       return QZ
-     }
- 
-     function Qf(ZZ, fZ) {
-       let QZ;
-       return QZ = "string" == typeof fZ ? ZZ => ZZ[fZ] : fZ, Object.entries(ZZ).reduce(((ZZ, fZ) => {
-         let [aZ, sZ] = fZ;
-         return ZZ[aZ] = QZ(sZ, aZ), ZZ
-       }), {})
-     }
-     var af = "\0";
- 
-     function sf(ZZ, fZ, QZ) {
-       var aZ, sZ, GZ, pZ, yZ, rZ;
- ... (16 more removed lines; see GitHub link above)
+       return kk < ek ? -1 : kk > ek ? 1 : 0
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L847-L985` → after: `L94-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L94-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/167.js#L94-L97) · [Before (L847-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/167.js#L847-L985)

```diff
-       ZZ._prev._next = ZZ._next, ZZ._next._prev = ZZ._prev, delete ZZ._next, delete ZZ._prev
-     }
- 
-     function yf(ZZ, fZ) {
-       if ("_next" !== ZZ && "_prev" !== ZZ) return fZ
-     }
-     var rf = class {
-         constructor() {
-           sZ(this, "_sentinel");
-           let ZZ = {};
-           ZZ._next = ZZ._prev = ZZ, this._sentinel = ZZ
-         }
-         dequeue() {
-           let ZZ = this._sentinel,
-             fZ = ZZ._prev;
-           if (fZ !== ZZ) return pf(fZ), fZ
- ... (123 more removed lines; see GitHub link above)
+       const ek = new TextEncoder;
+       let Ck = 0;
+       for (const {
+           source: Xk
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L987-L1044` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/167.js#L99) · [Before (L987-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/167.js#L987-L1044)

```diff
-         let yZ = GZ;
-         return fZ && "function" == typeof fZ.node && (yZ = pZ), ZZ.sources().forEach(yZ), ZZ.nodes().forEach(yZ), QZ
-       }(ZZ, null != fZ ? fZ : null)).forEach((fZ => {
-         let QZ = ZZ.edge(fZ);
-         ZZ.removeEdge(fZ), QZ.forwardName = fZ.name, QZ.reversed = !0, ZZ.setEdge(fZ.w, fZ.v, QZ, BZ("rev"))
-       }))
-     }
- 
-     function vf(ZZ) {
-       ZZ.graph().dummyChains = [], ZZ.edges().forEach((fZ => function(ZZ, fZ) {
-         let QZ, aZ, sZ, GZ = fZ.v,
-           pZ = ZZ.node(GZ).rank,
-           yZ = fZ.w,
-           rZ = ZZ.node(yZ).rank,
-           NZ = fZ.name,
-           gZ = ZZ.edge(fZ),
- ... (42 more removed lines; see GitHub link above)
+         of kk) Ck += ek.encode(Xk).byteLength;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L1075-L1122` → after: `L104-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/167.js#L104-L107) · [Before (L1075-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/167.js#L1075-L1122)

```diff
-       ZZ = function(ZZ) {
-         let fZ = (new VZ).setGraph(ZZ.graph());
-         return ZZ.nodes().forEach((QZ => fZ.setNode(QZ, ZZ.node(QZ)))), ZZ.edges().forEach((QZ => {
-           let aZ = fZ.edge(QZ.v, QZ.w) || {
-               weight: 0,
-               minlen: 1
-             },
-             sZ = ZZ.edge(QZ);
-           fZ.setEdge(QZ.v, QZ.w, {
-             weight: aZ.weight + sZ.weight,
-             minlen: Math.max(aZ.minlen, sZ.minlen)
-           })
-         })), fZ
-       }(ZZ), uf(ZZ);
-       let fZ, QZ, aZ = zf(ZZ);
-       for (ef(aZ), Sf(aZ, ZZ); fZ = Xf(aZ);) QZ = df(aZ, ZZ, fZ), Ef(aZ, ZZ, fZ, QZ)
- ... (32 more removed lines; see GitHub link above)
+       if (!kk.toLowerCase().endsWith(".wgsl")) return `${kk} isn't a .wgsl file.`;
+       if (kk.length > Gk) return `A file path is over ${Gk} characters.`;
+       if (kk.includes("\\") || /[\u0000-\u001f]/.test(kk)) return `${kk} isn't a valid file path.`;
+       return kk.split("/").some((kk => "" === kk || "." === kk || ".." === kk)) ? `${kk} isn't a valid file path.` : null
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L1126-L1283` → after: `L112-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L112-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/167.js#L112-L119) · [Before (L1126-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/167.js#L1126-L1283)

```diff
-       arguments.length < 2 && (fZ = ZZ.nodes()[0]), Mf(ZZ, {}, 1, fZ)
-     }
- 
-     function Mf(ZZ, fZ, QZ, aZ, sZ) {
-       let GZ = QZ,
-         pZ = ZZ.node(aZ);
-       fZ[aZ] = !0;
-       let yZ = ZZ.neighbors(aZ);
-       return yZ && yZ.forEach((sZ => {
-         Object.hasOwn(fZ, sZ) || (QZ = Mf(ZZ, fZ, QZ, sZ, aZ))
-       })), pZ.low = GZ, pZ.lim = QZ++, sZ ? pZ.parent = sZ : delete pZ.parent, QZ
-     }
- 
-     function Xf(ZZ) {
-       return ZZ.edges().find((fZ => ZZ.edge(fZ).cutvalue < 0))
-     }
- ... (142 more removed lines; see GitHub link above)
+       let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
+       const Xk = new Map;
+       ek.forEach(((kk, ek) => {
+         let {
+           numAnimStates: Ck,
+           animStartIdx: Sk
+         } = kk;
+         for (let Tk = 1; Tk < Ck; Tk++) Xk.set(Sk + Tk - 1, ek)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L1285-L1326` → after: `L121-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L121-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/167.js#L121-L132) · [Before (L1285-L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/167.js#L1285-L1326)

```diff
-       let NZ = TZ(ZZ, "_bt"),
-         gZ = TZ(ZZ, "_bb"),
-         IZ = ZZ.node(pZ);
-       ZZ.setParent(NZ, pZ), IZ.borderTop = NZ, ZZ.setParent(gZ, pZ), IZ.borderBottom = gZ, rZ.forEach((yZ => {
-         var rZ;
-         Df(ZZ, fZ, QZ, aZ, sZ, GZ, yZ);
-         let IZ = ZZ.node(yZ),
-           CZ = IZ.borderTop ? IZ.borderTop : yZ,
-           KZ = IZ.borderBottom ? IZ.borderBottom : yZ,
-           vZ = IZ.borderTop ? aZ : 2 * aZ,
-           uZ = CZ !== KZ ? 1 : sZ - (null != (rZ = GZ[pZ]) ? rZ : 0) + 1;
-         ZZ.setEdge(NZ, CZ, {
-           weight: vZ,
-           minlen: uZ,
-           nestingEdge: !0
-         }), ZZ.setEdge(KZ, gZ, {
- ... (26 more removed lines; see GitHub link above)
+       const Sk = Object.entries(kk),
+         Tk = new Map;
+       for (const [Jk, Pk] of Sk) {
+         const kk = Qk.exec(Jk);
+         "1" === kk?.[2] && Tk.set(kk[1], Pk + 1)
+       }
+       const wk = kk => {
+           const ek = Qk.exec(kk);
+           return ek && Tk.has(ek[1]) ? {
+             root: ek[1],
+             rotation: Number(ek[2]) - 1
+           } : null
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L1328-L1664` → after: `L134-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L134-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/167.js#L134-L137) · [Before (L1328-L1664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/167.js#L1328-L1664)

```diff
-         yZ = sZ[fZ][GZ - 1],
-         rZ = DZ(ZZ, "border", pZ, QZ);
-       sZ[fZ][GZ] = rZ, ZZ.setParent(rZ, aZ), yZ && ZZ.setEdge(yZ, rZ, {
-         weight: 1
-       })
-     }
- 
-     function Ff(ZZ) {
-       var fZ;
-       let QZ = null == (fZ = ZZ.graph().rankdir) ? void 0 : fZ.toLowerCase();
-       ("bt" === QZ || "rl" === QZ) && function(ZZ) {
-         ZZ.nodes().forEach((fZ => mf(ZZ.node(fZ)))), ZZ.edges().forEach((fZ => {
-           var QZ;
-           let aZ = ZZ.edge(fZ);
-           null == (QZ = aZ.points) || QZ.forEach(mf), Object.hasOwn(aZ, "y") && mf(aZ)
-         }))
- ... (321 more removed lines; see GitHub link above)
+         ik = new Set(Sk.map((kk => {
+           let [ek] = kk;
+           return wk(ek)?.root ?? ek
+         }))),
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L1666-L2077` → after: `L139-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L139-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/167.js#L139-L141) · [Before (L1666-L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/167.js#L1666-L2077)

```diff
-           aZ.has(ZZ) || aZ.set(ZZ, []), aZ.get(ZZ).push(fZ)
-         };
-       for (let GZ of ZZ.nodes()) {
-         let fZ = ZZ.node(GZ);
-         if ("number" == typeof fZ.rank && sZ(fZ.rank, GZ), "number" == typeof fZ.minRank && "number" == typeof fZ.maxRank)
-           for (let ZZ = fZ.minRank; ZZ <= fZ.maxRank; ZZ++) ZZ !== fZ.rank && sZ(ZZ, GZ)
-       }
-       return fZ.map((function(fZ) {
-         return aQ(ZZ, fZ, QZ, aZ.get(fZ) || [])
-       }))
-     }
- 
-     function pQ(ZZ, fZ, QZ, aZ) {
-       let sZ = !0,
-         GZ = new VZ;
-       ZZ.forEach((function(ZZ) {
- ... (396 more removed lines; see GitHub link above)
+           const Xk = kk.replace(/_?0$/, "");
+           return (ek[Ck]?.numAnimStates ?? 0) > 1 && !ik.has(Xk) ? Xk : kk
+         },
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L2079-L2083` → after: `L143-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L143-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/167.js#L143-L154) · [Before (L2079-L2083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/167.js#L2079-L2083)

```diff
-       sZ.forEach((fZ => {
-         let QZ = ZZ.node(fZ);
-         QZ && QZ.rankdir && GZ[fZ] && yZ.set(fZ, (ZZ.children(fZ) || []).filter((ZZ => ZZ !== fZ)))
-       }));
-       let rZ = new Set([...yZ.values()].flat()),
+       for (const [Qk, Jk] of Sk) Vk.set(Jk, Gk(wk(Qk)?.root ?? Qk, Jk));
+       const Yk = Sk.reduce(((kk, ek) => {
+           let [, Ck] = ek;
+           return Math.max(kk, Ck + 1)
+         }), 0),
+         dk = Array.from({
+           length: Yk
+         }, ((kk, ek) => ({
+           id: ek + 1,
+           rotation: 0
+         }))),
+         uk = new Map,
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L2085-L2177` → after: `L156-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L156-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/167.js#L156-L180) · [Before (L2085-L2177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/167.js#L2085-L2177)

```diff
-       yZ.forEach(((fZ, QZ) => {
-         rZ.has(QZ) || NZ.set(QZ, (fZ => {
-           let QZ = [],
-             aZ = (ZZ.children(fZ) || []).filter((ZZ => ZZ !== fZ));
-           for (; aZ.length > 0;) {
-             let fZ = aZ.shift();
-             QZ.push(fZ), (ZZ.children(fZ) || []).filter((ZZ => ZZ !== fZ)).forEach((ZZ => aZ.push(ZZ)))
-           }
-           return QZ
-         })(QZ))
-       }));
-       let gZ = new Set([...NZ.values()].flat()),
-         IZ = ZZ => {
-           for (let [fZ, QZ] of NZ)
-             if (QZ.includes(ZZ)) return fZ;
-           return ZZ
- ... (77 more removed lines; see GitHub link above)
+       for (const [Qk, Jk] of Sk) {
+         const kk = wk(Qk),
+           ek = Xk.get(Jk);
+         if (void 0 !== ek) {
+           const Ck = Vk.get(ek);
+           Kk.set(Qk, {
+             name: Qk,
+             texture: Ck,
+             kind: "frame"
+           }), kk && !Kk.has(kk.root) && Kk.set(kk.root, {
+             name: kk.root,
+             texture: Ck,
+             kind: "frame"
+           });
+           continue
+         }
+ ... (9 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L2179-L2488` → after: `L182-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L182-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/167.js#L182-L203) · [Before (L2179-L2488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/167.js#L2179-L2488)

```diff
-             node: aZ,
-             parent: sZ
-           } = fZ;
-           ZZ.setNode(QZ, aZ), void 0 !== sZ && ZZ.setParent(QZ, sZ)
-         })), pZ.forEach((fZ => {
-           let {
-             edge: QZ,
-             label: aZ
-           } = fZ;
-           ZZ.setEdge(QZ, aZ)
-         })), aZ.nodes().forEach((fZ => {
-           if (fZ === QZ) return;
-           let sZ = aZ.node(fZ),
-             GZ = ZZ.node(fZ);
-           GZ && sZ && "number" == typeof sZ.x && "number" == typeof sZ.y && (GZ.x = gZ + (sZ.x - CZ), GZ.y = IZ + (sZ.y - KZ))
-         })), delete NZ._dagreClusterSubgraph
- ... (294 more removed lines; see GitHub link above)
+             rotation: kk.rotation
+           }, uk.set(Ck, ek), Kk.set(Qk, {
+             name: Qk,
+             texture: Ck,
+             kind: "rotation"
+           })
+         } else uk.set(Ck, Jk + 1)
+       }
+       for (const Qk of uk.keys()) Kk.delete(Qk);
+       for (const [Qk, Jk] of Ck) {
+         const kk = uk.get(Jk);
+         void 0 === kk || uk.has(Qk) || (uk.set(Qk, kk), Kk.delete(Qk))
+       }
+       return {
+         named: [...uk].sort(((kk, ek) => {
+           let [Ck] = kk, [Xk] = ek;
+ ... (6 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L2490-L2493` → after: `L205-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L205-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/167.js#L205-L207) · [Before (L2490-L2493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/167.js#L2490-L2493)

```diff
-         }))
-       }(ZZ))), {
-         graph: ZZ,
-         rawNodes: NZ
+         })),
+         aliases: [...Kk.values()],
+         layers: dk
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/168.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/168.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L4-L112` → after: `L5-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L5-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L5-L102) · [Before (L4-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L4-L112)

```diff
-     10083: (ZZ, fZ, QZ) => {
-       QZ.d(fZ, {
-         c: () => iZ,
-         e: () => NZ,
-         f: () => CZ,
-         i: () => SZ,
-         l: () => VZ,
-         m: () => zZ,
-         q: () => IZ,
-         t: () => rZ,
-         w: () => uZ,
-         x: () => XZ
-       });
-       var aZ = QZ(10036),
-         sZ = QZ(10085);
-       const GZ = {
- ... (93 more removed lines; see GitHub link above)
+   10289: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       Graph: () => sk,
+       debug: () => qC,
+       default: () => rC,
+       graphlib: () => Tk,
+       layout: () => KC,
+       util: () => bC,
+       version: () => Te
+     });
+     var Xk = Object.defineProperty,
+       Sk = (kk, ek, Ck) => ((kk, ek, Ck) => ek in kk ? Xk(kk, ek, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: Ck
+ ... (82 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L114-L119` → after: `L104-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L104-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L104-L141) · [Before (L114-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L114-L119)

```diff
-           if (!pZ.has(fZ)) continue;
-           const JZ = CZ.flatMap((ZZ => {
-               const fZ = NZ(ZZ, uZ);
-               return null === fZ ? [] : [fZ]
-             })),
-             cZ = 0 === JZ.length ? void 0 : (null !== (qZ = QZ.calls) && void 0 !== qZ ? qZ : []).find((ZZ => ZZ.name === fZ && (0, sZ.d)(ZZ.where) === vZ && ZZ.strings.join("\n") === JZ.join("\n") && (void 0 === ZZ.line || IZ(CZ[0], ZZ.line, vZ, QZ)) && (gZ || void 0 === ZZ.line … [truncated]
+           return this.setNode(kk), this._removeFromParentsChildList(kk), this._parent[kk] = ek, this._children[ek][kk] = !0, this
+         }
+         parent(kk) {
+           if (this._isCompound) {
+             let ek = this._parent[kk];
+             if ("\0" !== ek) return ek
+           }
+         }
+         children() {
+           let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
+           if (this._isCompound) {
+             let ek = this._children[kk];
+             if (ek) return Object.keys(ek)
+           } else {
+             if ("\0" === kk) return this.nodes();
+             if (this.hasNode(kk)) return []
+ ... (22 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L121-L124` → after: `L143-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L143-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L143-L218) · [Before (L121-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L121-L124)

```diff
-           if (void 0 !== cZ) return {
-             where: cZ.where,
-             line: null !== (oZ = cZ.line) && void 0 !== oZ ? oZ : null,
-             text: cZ.strings.join(", ")
+           let Ck;
+           return Ck = this.isDirected() ? this.successors(kk) : this.neighbors(kk), 0 === (null != (ek = null == Ck ? void 0 : Ck.length) ? ek : 0)
+         }
+         filterNodes(kk) {
+           let ek = new this.constructor({
+             directed: this._isDirected,
+             multigraph: this._isMultigraph,
+             compound: this._isCompound
+           });
+           ek.setGraph(this.graph()), Object.entries(this._nodes).forEach((Ck => {
+             let [Xk, Sk] = Ck;
+             kk(Xk) && ek.setNode(Xk, Sk)
+           })), Object.values(this._edgeObjs).forEach((kk => {
+             ek.hasNode(kk.v) && ek.hasNode(kk.w) && ek.setEdge(kk, this.edge(kk))
+           }));
+           let Ck = {},
+ ... (60 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L127` → after: `L242-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L242-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L242-L257) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L127)

```diff
-         return null
+       };
+ 
+     function Vk(kk, ek) {
+       kk[ek] ? kk[ek]++ : kk[ek] = 1
+     }
+ 
+     function Yk(kk, ek) {
+       void 0 !== kk[ek] && !--kk[ek] && delete kk[ek]
+     }
+ 
+     function dk(kk, ek, Ck, Xk) {
+       let Sk = "" + ek,
+         Tk = "" + Ck;
+       if (!kk && Sk > Tk) {
+         let kk = Sk;
+         Sk = Tk, Tk = kk
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L129-L130` → after: `L259-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L259-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L259-L379) · [Before (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L129-L130)

```diff
-       const KZ = /^\s*api\.\w+\s*\(/,
-         vZ = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;
+       return Sk + "\x01" + Tk + "\x01" + (void 0 === Xk ? "\0" : Xk)
+     }
+ 
+     function uk(kk, ek) {
+       return dk(kk, ek.v, ek.w, ek.name)
+     }
+ 
+     function Kk(kk) {
+       let ek = {
+           options: {
+             directed: kk.isDirected(),
+             multigraph: kk.isMultigraph(),
+             compound: kk.isCompound()
+           },
+           nodes: Qk(kk),
+           edges: Jk(kk)
+ ... (105 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L132-L152` → after: `L381-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L381-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L381-L383) · [Before (L132-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L132-L152)

```diff
-       function uZ(ZZ, fZ, QZ) {
-         if (null === ZZ || ZZ.length > aZ.t) return null;
-         const sZ = ZZ.split("\n"),
-           GZ = [],
-           pZ = [];
-         let yZ = "";
-         for (const aZ of sZ) {
-           const ZZ = qZ(aZ) && !hZ(yZ) ? CZ(aZ, fZ, QZ) : null;
-           null !== ZZ && oZ(aZ, ZZ, QZ) ? GZ.push({
-             line: aZ.trim(),
-             done: ZZ
-           }) : pZ.push(aZ), "" === aZ.trim() || /^\s*\/\//.test(aZ) || (yZ = aZ)
-         }
-         const rZ = pZ.join("\n").trim(),
-           NZ = rZ.replace(/\/\/.*$/gm, "").replace(/(^|[\n;{}])\s*(?:(?:async\s+)?function\s*[\w$]*\s*\([^()]*\)|[\w$.]+\s*=\s*(?:async\s+)?(?:function\s*[\w$]*\s*\([^()]*\)|\([^()]*\)\s*=>|[\w$]+\s*=>))/g, "$1").replace(/\b(?:if|while|for)\s*\((?:[^()]|\([^()]*\))*\)/g, "").repl … [truncated]
-           gZ = /[\w$\]]\s*\(|[^=!<>]=(?!=)|\+\+|--/.test(NZ);
- ... (5 more removed lines; see GitHub link above)
+     function yk(kk) {
+       let ek, Ck = {},
+         Xk = [];
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L155-L158` → after: `L386-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L386-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L386-L387) · [Before (L155-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L155-L158)

```diff
-         const fZ = KZ.exec(ZZ);
-         if (null === fZ) return !1;
-         const QZ = zZ(ZZ, fZ[0].length);
-         return null !== QZ && /^\s*;?\s*(?:\/\/.*)?$/.test(ZZ.slice(QZ + 1))
+         var Tk, wk;
+         Xk in Ck || (Ck[Xk] = !0, ek.push(Xk), null == (Tk = kk.successors(Xk)) || Tk.forEach(Sk), null == (wk = kk.predecessors(Xk)) || wk.forEach(Sk))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L160-L171` → after: `L389-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L389-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L389-L423) · [Before (L160-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L160-L171)

```diff
- 
-       function zZ(ZZ, fZ) {
-         let QZ = 0,
-           aZ = null;
-         for (let sZ = fZ; sZ < ZZ.length; sZ++) {
-           const fZ = ZZ[sZ];
-           if (null !== aZ) "\\" === fZ ? sZ++ : fZ === aZ && (aZ = null);
-           else if ('"' === fZ || "'" === fZ || "`" === fZ) aZ = fZ;
-           else if ("([{".includes(fZ)) QZ++;
-           else if (")]}".includes(fZ)) {
-             if (0 === QZ) return sZ;
-             QZ--
+       return kk.nodes().forEach((function(kk) {
+         ek = [], Sk(kk), ek.length && Xk.push(ek)
+       })), Xk
+     }
+     var Uk = class {
+         constructor() {
+           this._arr = [], this._keyIndices = {}
+         }
+         size() {
+           return this._arr.length
+         }
+         keys() {
+           return this._arr.map((kk => kk.key))
+         }
+         has(kk) {
+           return kk in this._keyIndices
+ ... (19 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L174-L198` → after: `L427-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L427-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L427-L473) · [Before (L174-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L174-L198)

```diff
-         return null
-       }
- 
-       function hZ(ZZ) {
-         const fZ = ZZ.replace(/\/\/.*$/, "").trim();
-         return vZ.test(fZ) && !/[{;]$/.test(fZ)
-       }
- 
-       function oZ(ZZ, fZ, QZ) {
-         var aZ, sZ;
-         if (!pZ.has(null !== (aZ = HZ(ZZ)) && void 0 !== aZ ? aZ : "") || null === fZ.line) return !0;
-         const GZ = gZ(ZZ),
-           yZ = DZ(null !== (sZ = null === QZ || void 0 === QZ ? void 0 : QZ.constants) && void 0 !== sZ ? sZ : []);
-         return null !== GZ && nZ(GZ, fZ.line, yZ)
-       }
- 
- ... (9 more removed lines; see GitHub link above)
+         removeMin() {
+           if (0 === this.size()) throw new Error("Queue underflow");
+           this._swap(0, this._arr.length - 1);
+           let kk = this._arr.pop();
+           return delete this._keyIndices[kk.key], this._heapify(0), kk.key
+         }
+         decrease(kk, ek) {
+           let Ck = this._keyIndices[kk];
+           if (void 0 === Ck) throw new Error(`Key not found: ${kk}`);
+           let Xk = this._arr[Ck].priority;
+           if (ek > Xk) throw new Error(`New priority is greater than current priority. Key: ${kk} Old: ${Xk} New: ${ek}`);
+           this._arr[Ck].priority = ek, this._decrease(Ck)
+         }
+         _heapify(kk) {
+           let ek = this._arr,
+             Ck = 2 * kk,
+ ... (31 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L200-L205` → after: `L475-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L475-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L475-L485) · [Before (L200-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L200-L205)

```diff
-         for (let gZ = 1; gZ < Math.max(ZZ.length, pZ.length); gZ++) {
-           var IZ, CZ;
-           const fZ = null !== (IZ = ZZ[gZ]) && void 0 !== IZ ? IZ : yZ[gZ],
-             aZ = null !== (CZ = pZ[gZ]) && void 0 !== CZ ? CZ : yZ[gZ];
-           if (void 0 === fZ || void 0 === aZ) return !1;
-           if ((!GZ || null === NZ(fZ, QZ)) && rZ(fZ) !== rZ(aZ)) return !1
+         for (kk.nodes().forEach((function(kk) {
+             let Ck = kk === ek ? 0 : Number.POSITIVE_INFINITY;
+             wk[kk] = {
+               distance: Ck,
+               predecessor: ""
+             }, ik.add(kk, Ck)
+           })); ik.size() > 0;) {
+           Sk = ik.removeMin();
+           let kk = wk[Sk];
+           if (!kk || kk.distance === Number.POSITIVE_INFINITY) break;
+           Tk = kk, Xk(Sk).forEach(Gk)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L207-L252` → after: `L487-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L487-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L487-L504) · [Before (L207-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L207-L252)

```diff
-         return !0
-       }
-       const JZ = {
-           giveItem: [void 0, void 0, "1"]
-         },
-         cZ = {
-           giveItem: 1,
-           applyEffect: 1
-         },
-         bZ = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
-         AZ = /`([^`\n]+)`/g,
-         WZ = 1e3;
- 
-       function SZ(ZZ, fZ) {
-         if (null === fZ || void 0 === fZ || ZZ.length > WZ || !ZZ.includes("api.")) return null;
-         const QZ = new Set([...ZZ.matchAll(sZ.c)].map((ZZ => {
- ... (30 more removed lines; see GitHub link above)
+         return wk
+       }(kk, String(ek), Ck || Rk, Xk || function(ek) {
+         var Ck;
+         return null != (Ck = kk.outEdges(ek)) ? Ck : []
+       })
+     }
+ 
+     function pk(kk, ek, Ck) {
+       return kk.nodes().reduce((function(Xk, Sk) {
+         return Xk[Sk] = lk(kk, Sk, ek, Ck), Xk
+       }), {})
+     }
+ 
+     function nk(kk) {
+       let ek = 0,
+         Ck = [],
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L255-L278` → after: `L507-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L507-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L507-L530) · [Before (L255-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L255-L278)

```diff
-         var fZ, QZ;
-         if (null === ZZ || void 0 === ZZ) return null;
-         const aZ = (null !== (fZ = ZZ.calls) && void 0 !== fZ ? fZ : []).flatMap((ZZ => {
-             let {
-               name: fZ,
-               strings: QZ,
-               where: aZ
-             } = ZZ;
-             return "onPlayerJoin" !== (0, sZ.d)(aZ) || void 0 === QZ[0] ? [] : "giveItem" === fZ ? [QZ[0]] : "applyEffect" === fZ ? [`the ${QZ[0]} effect`] : []
-           })),
-           GZ = (null !== (QZ = ZZ.messages) && void 0 !== QZ ? QZ : []).filter((ZZ => {
-             let {
-               where: fZ
-             } = ZZ;
-             return "onPlayerJoin" === (0, sZ.d)(fZ)
-           })).slice(0, eZ).map((ZZ => {
- ... (8 more removed lines; see GitHub link above)
+         var ik;
+         let Gk = Xk[wk] = {
+           onStack: !0,
+           lowlink: ek,
+           index: ek++
+         };
+         if (Ck.push(wk), null == (ik = kk.successors(wk)) || ik.forEach((function(kk) {
+             if (kk in Xk) {
+               let ek = Xk[kk];
+               null != ek && ek.onStack && (Gk.lowlink = Math.min(Gk.lowlink, ek.index))
+             } else {
+               Tk(kk);
+               let ek = Xk[kk];
+               ek && (Gk.lowlink = Math.min(Gk.lowlink, ek.lowlink))
+             }
+           })), Gk.lowlink === Gk.index) {
+ ... (8 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L281` → after: `L537-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L537-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L537-L583) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L281)

```diff
-       function dZ(ZZ) {
+     function fk(kk) {
+       return nk(kk).filter((function(ek) {
+         var Ck;
+         let Xk = ek[0];
+         return !!Xk && (ek.length > 1 || 1 === ek.length && (null != (Ck = kk.outEdges(Xk, Xk)) ? Ck : []).length > 0)
+       }))
+     }
+     var Zk = () => 1;
+ 
+     function ak(kk, ek, Ck) {
+       return function(kk, ek, Ck) {
+         let Xk = {},
+           Sk = kk.nodes();
+         return Sk.forEach((function(kk) {
+           let Tk = {};
+           Xk[kk] = Tk, Tk[kk] = {
+ ... (31 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L283` → after: `L585-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L585-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L585-L590) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L283)

```diff
-         return ZZ.length <= 1 ? null !== (fZ = ZZ[0]) && void 0 !== fZ ? fZ : "" : `${ZZ.slice(0,-1).join(", ")} and ${ZZ[ZZ.length-1]}`
+         return null != (Ck = kk.outEdges(ek)) ? Ck : []
+       })
+     }
+     var qk = class extends Error {
+       constructor(kk) {
+         super(kk), this.name = "CycleException"
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L285` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L592) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L285)

```diff
-       const EZ = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));
+     };
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L287-L288` → after: `L594-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L594-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L594-L611) · [Before (L287-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L287-L288)

```diff
-       function tZ(ZZ) {
-         return new Set(ZZ.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((ZZ => "" === ZZ || EZ.has(ZZ) ? [] : /^(?:minutes?|mins?)$/.test(ZZ) ? ["min"] : /^(?:seconds?|secs?)$/.test(ZZ) ? ["sec"] : [ZZ.length > 3 && ZZ … [truncated]
+     function bk(kk) {
+       let ek = {},
+         Ck = {},
+         Xk = [];
+       if (kk.sinks().forEach((function Sk(Tk) {
+           var wk;
+           if (Tk in Ck) throw new qk;
+           Tk in ek || (Ck[Tk] = !0, ek[Tk] = !0, null == (wk = kk.predecessors(Tk)) || wk.forEach(Sk), delete Ck[Tk], Xk.push(Tk))
+         })), Object.keys(ek).length !== kk.nodeCount()) throw new qk;
+       return Xk
+     }
+ 
+     function rk(kk) {
+       try {
+         bk(kk)
+       } catch (ek) {
+ ... (2 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L291-L296` → after: `L616-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L616-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L616-L653) · [Before (L291-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L291-L296)

```diff
-       function iZ(ZZ, fZ) {
-         let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         const aZ = tZ(ZZ),
-           sZ = tZ(fZ);
-         return aZ.size >= 2 && aZ.size >= QZ * sZ.size && [...aZ].every((ZZ => sZ.has(ZZ)))
-       }
+     function Mk(kk, ek, Ck, Xk, Sk) {
+       Array.isArray(ek) || (ek = [ek]);
+       let Tk = ek => {
+           var Ck;
+           return null != (Ck = kk.isDirected() ? kk.successors(ek) : kk.neighbors(ek)) ? Ck : []
+         },
+         wk = {};
+       return ek.forEach((function(ek) {
+         if (!kk.hasNode(ek)) throw new Error("Graph does not have node: " + ek);
+         Sk = jk(kk, ek, "post" === Ck, wk, Tk, Xk, Sk)
+       })), Sk
+     }
+ 
+     function jk(kk, ek, Ck, Xk, Sk, Tk, wk) {
+       return ek in Xk || (Xk[ek] = !0, Ck || (wk = Tk(wk, ek)), Sk(ek).forEach((function(ek) {
+         wk = jk(kk, ek, Ck, Xk, Sk, Tk, wk)
+ ... (22 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L299-L300` → after: `L656-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L656-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L656-L661) · [Before (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L299-L300)

```diff
-         var fZ, QZ;
-         return void 0 === ZZ ? null : null !== (fZ = null === (QZ = /\bapi\.(\w+)/.exec(ZZ)) || void 0 === QZ ? void 0 : QZ[1]) && void 0 !== fZ ? fZ : null
+         let Ck = kk.v === Xk ? kk.w : kk.v,
+           Sk = wk.priority(Ck);
+         if (void 0 !== Sk) {
+           let ik = ek(kk);
+           ik < Sk && (Tk[Ck] = Xk, wk.decrease(Ck, ik))
+         }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L302-L320` → after: `L663-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L663-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L663-L674) · [Before (L302-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L302-L320)

```diff
-       const PZ = .7,
-         UZ = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
-         kZ = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;
- 
-       function VZ(ZZ, fZ, QZ, pZ, gZ) {
-         var IZ, KZ;
-         if (null === ZZ || null === fZ || null === gZ || void 0 === gZ || ZZ.length > aZ.t) return null;
-         const vZ = (null !== (IZ = gZ.messages) && void 0 !== IZ ? IZ : []).filter((ZZ => !ZZ.text.includes("\u2026"))),
-           uZ = DZ(gZ.constants),
-           qZ = [];
-         for (const aZ of ZZ.matchAll(/\bapi\.(\w+)\s*\(/g)) {
-           const fZ = aZ[1],
-             QZ = Object.hasOwn(GZ, fZ) ? GZ[fZ] : void 0,
-             sZ = void 0 === QZ ? null : rZ(ZZ, aZ.index + aZ[0].length),
-             pZ = null === sZ || void 0 === QZ ? null : NZ(sZ[QZ], uZ);
-           null !== pZ && qZ.push({
- ... (3 more removed lines; see GitHub link above)
+       if (0 === kk.nodeCount()) return Sk;
+       kk.nodes().forEach((function(kk) {
+         wk.add(kk, Number.POSITIVE_INFINITY), Sk.setNode(kk)
+       }));
+       let Vk = kk.nodes()[0];
+       void 0 !== Vk && wk.decrease(Vk, 0);
+       let Yk = !1;
+       for (; wk.size() > 0;) {
+         if (Xk = wk.removeMin(), Xk in Tk) Sk.setEdge(Xk, Tk[Xk]);
+         else {
+           if (Yk) throw new Error("Input graph is not connected: " + kk);
+           Yk = !0
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L322-L357` → after: `L676-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L676-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L676-L697) · [Before (L322-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L322-L357)

```diff
-         if (/\breplace\b/i.test(fZ)) {
-           var zZ, hZ, oZ;
-           const ZZ = null === (zZ = /`([^`\n]+)`/.exec(fZ)) || void 0 === zZ || null === (hZ = zZ[1]) || void 0 === hZ ? void 0 : hZ.replace(/\s+/g, " ").trim(),
-             QZ = void 0 === ZZ ? void 0 : vZ.find((fZ => void 0 !== fZ.line && fZ.line.replace(/\s+/g, " ").trim() === ZZ));
-           return void 0 !== QZ && 1 === qZ.length && HZ(QZ.line) === qZ[0].name && iZ(qZ[0].text, QZ.text, PZ) && yZ(qZ[0].text) !== yZ(QZ.text) ? {
-             kind: "sameWords",
-             where: QZ.where,
-             line: null !== (oZ = QZ.line) && void 0 !== oZ ? oZ : null,
-             text: QZ.text
-           } : null
-         }
-         const nZ = new Set(gZ.callbacks.map((ZZ => {
-             let {
-               name: fZ
-             } = ZZ;
-             return fZ
- ... (20 more removed lines; see GitHub link above)
+         null == (Ck = kk.nodeEdges(Xk)) || Ck.forEach(ik)
+       }
+       return Sk
+     }
+ 
+     function Ek(kk, ek, Ck, Xk) {
+       return function(kk, ek, Ck, Xk) {
+         if (void 0 === Ck) return lk(kk, ek, Ck, Xk);
+         let Sk = !1,
+           Tk = kk.nodes();
+         for (let wk = 0; wk < Tk.length; wk++) {
+           let ik = Tk[wk];
+           if (void 0 === ik) continue;
+           let Gk = Xk(ik);
+           for (let kk = 0; kk < Gk.length; kk++) {
+             let ek = Gk[kk];
+ ... (6 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L360-L361` → after: `L701-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L701-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L701-L702) · [Before (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L360-L361)

```diff
-         const WZ = bZ.find((ZZ => void 0 !== ZZ.line && /\bapi\.sendMessage\b/.test(ZZ.line))),
-           SZ = UZ.test(`${null!==QZ&&void 0!==QZ?QZ:""}\n${pZ}`);
+         return lk(kk, ek, Ck, Xk)
+       }(kk, ek, Ck, null != Xk ? Xk : ek => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L363-L393` → after: `L704-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L704-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L704-L736) · [Before (L363-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L363-L393)

```diff
-         if ("onPlayerJoin" === cZ && void 0 !== WZ && SZ && qZ.some((ZZ => {
-             let {
-               name: fZ
-             } = ZZ;
-             return "sendMessage" === fZ
-           }))) return {
-           kind: "secondMessage",
-           where: WZ.where,
-           line: null !== (LZ = WZ.line) && void 0 !== LZ ? LZ : null,
-           text: WZ.text
-         };
-         const eZ = (null !== (KZ = gZ.calls) && void 0 !== KZ ? KZ : []).filter((ZZ => "giveItem" === ZZ.name && (0, sZ.d)(ZZ.where) === cZ && void 0 !== ZZ.strings[0]));
-         return kZ.test(null !== QZ && void 0 !== QZ ? QZ : "") && ZZ.split("\n").some((ZZ => /\bapi\.giveItem\s*\(/.test(ZZ) && null !== CZ(ZZ, fZ, gZ, !0))) && eZ.length > 0 ? {
-           kind: "gives",
-           where: cZ,
-           items: [...new Set(eZ.map((ZZ => ZZ.strings[0])))]
- ... (15 more removed lines; see GitHub link above)
+         return null != (Ck = kk.outEdges(ek)) ? Ck : []
+       })
+     }
+     var sk = Gk;
+ 
+     function Ik(kk, ek, Ck, Xk) {
+       let Sk = Xk;
+       for (; kk.hasNode(Sk);) Sk = ke(Xk);
+       return Ck.dummy = ek, kk.setNode(Sk, Ck), Sk
+     }
+ 
+     function tk(kk) {
+       let ek = new sk({
+         multigraph: kk.isMultigraph()
+       }).setGraph(kk.graph());
+       return kk.nodes().forEach((Ck => {
+ ... (17 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L395-L408` → after: `L738-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L738-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L738-L769) · [Before (L395-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L395-L408)

```diff
-     },
-     10085: (ZZ, fZ, QZ) => {
-       QZ.d(fZ, {
-         b: () => sZ,
-         c: () => aZ,
-         d: () => GZ,
-         g: () => pZ,
-         j: () => yZ
-       });
-       const aZ = /\b(?:on[A-Z]\w*|tick)\b/g,
-         sZ = /tick|loop|update/i;
- 
-       function GZ(ZZ) {
-         return ZZ.split(" > ")[0].trim()
+     }
+ 
+     function Hk(kk) {
+       let ek = ee(gk(kk) + 1).map((() => []));
+       return kk.nodes().forEach((Ck => {
+         let Xk = kk.node(Ck),
+           Sk = Xk.rank;
+         void 0 !== Sk && (ek[Sk] || (ek[Sk] = []), ek[Sk][Xk.order] = Ck)
+       })), ek
+     }
+ 
+     function vk(kk, ek, Ck, Xk) {
+       let Sk = {
+         width: 0,
+         height: 0
+       };
+ ... (16 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L410-L412` → after: `L771-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L771-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L771-L787) · [Before (L410-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L410-L412)

```diff
- 
-       function pZ(ZZ) {
-         return ZZ.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((ZZ => ZZ.split(">").map((ZZ => ZZ.trim()))))
+       return kk(...ek)
+     }
+ 
+     function gk(kk) {
+       let ek = kk.nodes().map((ek => {
+         let Ck = kk.node(ek).rank;
+         return void 0 === Ck ? Number.MIN_VALUE : Ck
+       }));
+       return Ok(Math.max, ek)
+     }
+ 
+     function Nk(kk, ek) {
+       let Ck = Date.now();
+       try {
+         return ek()
+       } finally {
+ ... (1 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L414-L415` → after: `L789-L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L789-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L789-L913) · [Before (L414-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L414-L415)

```diff
- 
-       function yZ(ZZ) {
+     }
+ 
+     function Bk(kk, ek) {
+       return ek()
+     }
+     var Fk = 0;
+ 
+     function ke(kk) {
+       return kk + "" + ++Fk
+     }
+ 
+     function ee(kk, ek) {
+       let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+       null == ek && (ek = kk, kk = 0);
+       let Xk = kk => kk < ek;
+       Ck < 0 && (Xk = kk => ek < kk);
+ ... (109 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L417-L443` → after: `L915-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L915-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L915-L960) · [Before (L417-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L417-L443)

```diff
-         const QZ = ZZ.trim(),
-           aZ = null === (fZ = /^\((.*)\)$/.exec(QZ)) || void 0 === fZ ? void 0 : fZ[1];
-         if (void 0 === aZ) return QZ;
-         let sZ = 0;
-         for (const GZ of aZ)
-           if (sZ += "(" === GZ ? 1 : ")" === GZ ? -1 : 0, sZ < 0) return QZ;
-         return aZ.trim()
-       }
-     },
-     10075: (ZZ, fZ, QZ) => {
-       QZ.d(fZ, {
-         b: () => WZ,
-         c: () => SZ
-       });
-       var aZ = QZ(10036),
-         sZ = QZ(8460);
- ... (11 more removed lines; see GitHub link above)
+         let Sk, Tk = [],
+           wk = ek[ek.length - 1],
+           ik = ek[0];
+         for (; kk.nodeCount();) {
+           for (; Sk = ik.dequeue();) de(kk, ek, Ck, Sk);
+           for (; Sk = wk.dequeue();) de(kk, ek, Ck, Sk);
+           if (kk.nodeCount())
+             for (let wk = ek.length - 2; wk > 0; --wk)
+               if (Sk = null == (Xk = ek[wk]) ? void 0 : Xk.dequeue(), Sk) {
+                 Tk = Tk.concat(de(kk, ek, Ck, Sk, !0) || []);
+                 break
+               }
+         }
+         return Tk
+       }(Ck.graph, Ck.buckets, Ck.zeroIdx).flatMap((ek => kk.outEdges(ek.v, ek.w) || []))
+     }
+ ... (30 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L445-L460` → after: `L962-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L962-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L962-L965) · [Before (L445-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L445-L460)

```diff
-       function KZ(ZZ, fZ, QZ) {
-         let aZ = 0,
-           sZ = fZ;
-         for (; sZ >= 0 && sZ < ZZ.length; sZ += QZ) {
-           const fZ = ZZ[sZ],
-             GZ = 1 === QZ ? ")]}" : "([{";
-           if ((1 === QZ ? "([{" : ")]}").includes(fZ)) aZ++;
-           else if (GZ.includes(fZ)) {
-             if (0 === aZ) break;
-             aZ--
-           } else if (0 === aZ) {
-             const aZ = 1 === QZ ? ZZ.slice(sZ, sZ + 2) : ZZ.slice(sZ - 1, sZ + 1),
-               GZ = ">" === fZ && "=" === ZZ[sZ - 1];
-             if ("&&" === aZ || "||" === aZ || "?:,;".includes(fZ) || "=" === fZ && "<=" !== aZ && ">=" !== aZ || GZ) break;
-             if ("!" === fZ && -1 === QZ && "=" !== ZZ[sZ + 1]) return null
-           }
+         function Tk(ek) {
+           Object.hasOwn(Sk, ek) || (Sk[ek] = !0, Xk[ek] = !0, kk.outEdges(ek).forEach((kk => {
+             Object.hasOwn(Xk, kk.w) ? Ck.push(kk) : Tk(kk.w)
+           })), delete Xk[ek])
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L479-L481` → after: `L968-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L968-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L968-L973) · [Before (L479-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L479-L481)

```diff
-       function hZ(ZZ) {
-         return ZZ.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
-       }
+         function wk(Tk) {
+           var ik;
+           Object.hasOwn(Sk, Tk) || (Sk[Tk] = !0, Xk[Tk] = !0, null == (ik = kk.outEdges(Tk)) || ik.forEach((Sk => {
+             var ik, Gk;
+             Object.hasOwn(Xk, Sk.w) || (null == (ik = ek.node(Tk)) ? void 0 : ik.rank) > (null == (Gk = ek.node(Sk.w)) ? void 0 : Gk.rank) && function(kk, ek, Ck) {
+               let Xk = new Set;
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L483-L491` → after: `L975-L1190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L975-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L975-L1190) · [Before (L483-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L483-L491)

```diff
-       function oZ(ZZ) {
-         const fZ = hZ(ZZ);
-         return /^(?:cost|price)$/.test(fZ.at(-1)) ? {
-           bigger: "bigger = costs more",
-           smaller: "smaller = costs less"
-         } : /^(?:need|needed|required)$/.test(fZ[0]) || /^(?:needed|required)$/.test(fZ.at(-1)) ? {
-           bigger: "bigger = players need more",
-           smaller: "smaller = players need less"
-         } : null
+               function Sk(ek) {
+                 var Tk;
+                 if (kk.sources().includes(ek)) return !0;
+                 Xk.add(ek);
+                 for (let wk of null != (Tk = kk.inEdges(ek)) ? Tk : [])
+                   if ((wk.v !== Ck.v || wk.w !== Ck.w) && !Xk.has(wk.v) && Sk(wk.v)) return !0;
+                 return !1
+               }
+               return Sk(ek)
+             }(kk, Sk.w, Sk) ? Ck.push(Sk) : wk(Sk.w)
+           })), delete Xk[Tk])
+         }
+         let ik = Tk;
+         return ek && "function" == typeof ek.node && (ik = wk), kk.sources().forEach(ik), kk.nodes().forEach(ik), Ck
+       }(kk, null != ek ? ek : null)).forEach((ek => {
+         let Ck = kk.edge(ek);
+ ... (200 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L493-L507` → after: `L1192-L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1192-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L1192-L1216) · [Before (L493-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L493-L507)

```diff
-       const nZ = /^[^;{}()]*\)\s*\{?\s*(?:continue\b|return(?=[ \t]*(?:[;}\n]|$)))/;
-       const JZ = /^(?:[\w$.]*\[1\]|(?:[\w$]+\.)*y)$/,
-         cZ = /^(void|height|kill|death|dead|fall|floor|min|max|limit|lava|reset|respawn)$/;
- 
-       function bZ(ZZ, fZ, QZ) {
-         let aZ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-           sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-           GZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-           pZ = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-         if (fZ.length > gZ) return null;
-         if (aZ) return {
-           hint: `a bigger ${ZZ} makes \`${fZ}\` true later, so it lasts longer`,
-           ...vZ
-         };
-         const yZ = `a bigger ${ZZ} makes \`${fZ}\` true ${QZ?"more":"less"} often`,
+     };
+     var Le = Je;
+ 
+     function ze(kk) {
+       le(kk)
+     }
+     var he = function(kk) {
+       let ek = function(kk) {
+           let ek = {},
+             Ck = 0;
+ 
+           function Xk(Sk) {
+             let Tk = Ck;
+             kk.children(Sk).forEach(Xk), ek[Sk] = {
+               low: Tk,
+               lim: Ck++
+ ... (9 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L509-L514` → after: `L1218-L1229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1218-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L1218-L1229) · [Before (L509-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L509-L514)

```diff
-             var sZ, GZ;
-             if (null === fZ || ! function(ZZ) {
-                 const fZ = hZ(ZZ);
-                 return fZ.includes("void") || fZ.includes("height") || "y" === fZ.at(-1) && fZ.some((ZZ => cZ.test(ZZ)))
-               }(ZZ) || !JZ.test(fZ)) return null;
-             const [pZ, yZ] = aZ ? ["sooner", "later"] : ["later", "sooner"], rZ = null !== QZ && /^-?\d+(?:\.\d+)?$/.test(QZ.trim()) ? Number(QZ) : null, NZ = null !== (sZ = null === QZ || void 0 === QZ || null === (GZ = QZ.trim().split(".")[1]) || void 0 === GZ ? void 0 : GZ.len … [truncated]
+             let Sk, Tk = [],
+               wk = [],
+               ik = Math.min(ek[Ck].low, ek[Xk].low),
+               Gk = Math.max(ek[Ck].lim, ek[Xk].lim);
+             Sk = Ck;
+             do {
+               Sk = kk.parent(Sk), Tk.push(Sk)
+             } while (Sk && (ek[Sk].low > ik || Gk > ek[Sk].lim));
+             let Vk = Sk,
+               Yk = Xk;
+             for (;
+               (Yk = kk.parent(Yk)) !== Vk;) wk.push(Yk);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L516-L518` → after: `L1231-L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1231-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L1231-L1232) · [Before (L516-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L516-L518)

```diff
-               bigger: `higher = players are caught ${pZ}`,
-               smaller: `lower = players are caught ${yZ}`,
-               example: IZ
+               path: Tk.concat(wk.reverse()),
+               lca: Vk
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L520-L529` → after: `L1234-L1244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1234-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L1234-L1244) · [Before (L520-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L520-L529)

```diff
-           }(ZZ, sZ, GZ, QZ !== pZ);
-         var NZ;
-         return null === rZ ? QZ && null !== sZ && zZ.test(sZ) ? {
-           hint: yZ,
-           ...qZ
-         } : {
-           hint: yZ,
-           ...null !== (NZ = oZ(ZZ)) && void 0 !== NZ ? NZ : {
-             bigger: null,
-             smaller: null
+           }(kk, ek, Sk.v, Sk.w),
+           wk = Tk.path,
+           ik = Tk.lca,
+           Gk = 0,
+           Vk = wk[Gk],
+           Yk = !0;
+         for (; Ck !== Sk.w;) {
+           if (Xk = kk.node(Ck), Yk) {
+             for (;
+               (Vk = wk[Gk]) !== ik && kk.node(Vk).maxRank < Xk.rank;) Gk++;
+             Vk === ik && (Yk = !1)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L531-L534` → after: `L1246-L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1246-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L1246-L1250) · [Before (L531-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L531-L534)

```diff
-         } : {
-           hint: `${yZ}: ${rZ.bigger}${rZ.example}`,
-           bigger: rZ.bigger,
-           smaller: rZ.smaller
+           if (!Yk) {
+             for (; Gk < wk.length - 1 && kk.node(wk[Gk + 1]).minRank <= Xk.rank;) Gk++;
+             Vk = wk[Gk]
+           }
+           void 0 !== Vk && kk.setParent(Ck, Vk), Ck = kk.successors(Ck)[0]
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L536` → after: `L1252-L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1252-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L1252-L1253) · [Before (L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L536)

```diff
-       }
+       }))
+     };
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L538-L570` → after: `L1255-L1258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1255-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L1255-L1258) · [Before (L538-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L538-L570)

```diff
-       function AZ(ZZ, fZ) {
-         const QZ = (0, aZ.e)(ZZ);
-         if (function(ZZ, fZ) {
-             const QZ = new RegExp(`^\\s*${(0,aZ.e)(ZZ)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
-             return [...fZ.matchAll(/\bsetTimeout\s*\(/g)].some((ZZ => {
-               const aZ = function(ZZ, fZ) {
-                 let QZ = 0,
-                   aZ = null,
-                   sZ = -1;
-                 for (let GZ = fZ; GZ < ZZ.length; GZ++) {
-                   const fZ = ZZ[GZ];
-                   if (null !== aZ) "\\" === fZ ? GZ++ : fZ === aZ && (aZ = null);
-                   else if ('"' === fZ || "'" === fZ || "`" === fZ) aZ = fZ;
-                   else if ("([{".includes(fZ)) QZ++;
-                   else if (")]}".includes(fZ)) {
-                     if (0 === QZ) return -1 === sZ ? null : ZZ.slice(sZ + 1, GZ);
- ... (17 more removed lines; see GitHub link above)
+     function De(kk) {
+       let ek = Ik(kk, "root", {}, "_root"),
+         Ck = function(kk) {
+           let ek = {};
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L572` → after: `L1260-L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1260-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L1260-L1288) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L572)

```diff
-       function WZ(ZZ, fZ) {
+           function Ck(Xk, Sk) {
+             let Tk = kk.children(Xk);
+             Tk && Tk.length && Tk.forEach((kk => Ck(kk, Sk + 1))), ek[Xk] = Sk
+           }
+           return kk.children(Se).forEach((kk => Ck(kk, 1))), ek
+         }(kk),
+         Xk = Object.values(Ck),
+         Sk = Ok(Math.max, Xk) - 1,
+         Tk = 2 * Sk + 1;
+       kk.graph().nestingRoot = ek, kk.edges().forEach((ek => kk.edge(ek).minlen *= Tk));
+       let wk = function(kk) {
+         return kk.edges().reduce(((ek, Ck) => ek + kk.edge(Ck).weight), 0)
+       }(kk) + 1;
+       kk.children(Se).forEach((Xk => {
+         Ee(kk, ek, Tk, wk, Sk, Ck, Xk)
+       })), kk.graph().nodeRankFactor = Tk
+ ... (13 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L574-L593` → after: `L1290-L1448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1290-L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L1290-L1448) · [Before (L574-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L574-L593)

```diff
-         return null !== (QZ = function(ZZ, fZ, QZ) {
-           const GZ = `${(0,aZ.e)(ZZ)}(?![\\w$])`,
-             gZ = ZZ => (0, sZ.h)(ZZ, new RegExp(GZ), sZ.o).length > 0;
-           for (const aZ of (0, sZ.h)(fZ, new RegExp(GZ, "g"), sZ.o)) {
-             const GZ = fZ.slice(0, aZ.index),
-               vZ = fZ.slice(aZ.index + ZZ.length),
-               uZ = (0, sZ.h)(GZ, pZ, (0, sZ.k)("<>=!"))[0];
-             if (void 0 !== uZ && rZ.test(vZ)) {
-               const aZ = uZ[1],
-                 sZ = KZ(fZ, GZ.length - uZ[0].length - 1, -1);
-               if (null !== sZ && !gZ(sZ)) {
-                 const fZ = aZ.startsWith(">") && CZ(ZZ) && IZ.test(sZ);
-                 return bZ(ZZ, `${sZ} ${aZ} ${ZZ}`, aZ.startsWith("<"), fZ, sZ, QZ, nZ.test(vZ))
-               }
-             }
-             const qZ = yZ.exec(vZ);
- ... (4 more removed lines; see GitHub link above)
+         Ee(kk, ek, Ck, Xk, Sk, Tk, ik);
+         let dk = kk.node(ik),
+           uk = dk.borderTop ? dk.borderTop : ik,
+           Kk = dk.borderBottom ? dk.borderBottom : ik,
+           Qk = dk.borderTop ? Xk : 2 * Xk,
+           Jk = uk !== Kk ? 1 : Sk - (null != (Gk = Tk[wk]) ? Gk : 0) + 1;
+         kk.setEdge(Vk, uk, {
+           weight: Qk,
+           minlen: Jk,
+           nestingEdge: !0
+         }), kk.setEdge(Kk, Yk, {
+           weight: Qk,
+           minlen: Jk,
+           nestingEdge: !0
+         })
+       })), kk.parent(wk) || kk.setEdge(ek, Vk, {
+ ... (143 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L645-L651` → after: `L1452-L1496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1452-L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L1452-L1496) · [Before (L645-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L645-L651)

```diff
-         function vZ(ZZ) {
-           var fZ, QZ, aZ, sZ;
-           const GZ = rZ(ZZ, 1 / 0);
-           if ("" === GZ) return "empty";
-           const pZ = null !== (fZ = null === (QZ = GZ.match(IZ)) || void 0 === QZ ? void 0 : QZ.length) && void 0 !== fZ ? fZ : 0,
-             yZ = null !== (aZ = null === (sZ = GZ.match(KZ)) || void 0 === sZ ? void 0 : sZ.length) && void 0 !== aZ ? aZ : 0;
-           return pZ > 0 && (CZ.test(GZ) ? pZ >= yZ : pZ >= 2 && pZ > yZ) ? "updateNotes" : "description"
+           function Xk(ek) {
+             return Ck => {
+               Ck.in.push(ek), 0 === --Ck.indegree && kk.push(Ck)
+             }
+           }
+           for (; kk.length;) {
+             let Sk = kk.pop();
+             ek.push(Sk), Sk.in.reverse().forEach(Ck(Sk)), Sk.out.forEach(Xk(Sk))
+           }
+           return ek.filter((kk => !kk.merged)).map((kk => Ce(kk, ["vs", "i", "barycenter", "weight"])))
+         }(Object.values(Ck).filter((kk => !kk.indegree)))
+     }
+ 
+     function Fe(kk, ek, Ck, Xk, Sk) {
+       let Tk = {},
+         wk = null,
+ ... (29 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L653-L655` → after: `L1498-L1562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1498-L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L1498-L1562) · [Before (L653-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L653-L655)

```diff
- 
-         function uZ(ZZ) {
-           return `game-text-${ZZ}`
+       }(ik, wk, !!Gk));
+       for (let [xk, ck] of Object.entries(Tk)) {
+         let kk = Yk.findIndex((kk => kk.vs[0] === xk));
+         Yk.splice(kk + 1, 0, ck)
+       }
+       Jk = kC(uk, dk, Jk), Yk.forEach((kk => {
+         Jk += kk.vs.length, uk.push(kk.vs), Kk += kk.barycenter * kk.weight, Qk += kk.weight, Jk = kC(uk, dk, Jk)
+       }));
+       let Pk = {
+         vs: uk.flat(1)
+       };
+       return Qk && (Pk.barycenter = Kk / Qk, Pk.weight = Qk), Pk
+     }
+ 
+     function kC(kk, ek, Ck) {
+       let Xk;
+ ... (49 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L657-L661` → after: `L1564-L1595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1564-L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L1564-L1595) · [Before (L657-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L657-L661)

```diff
- 
-         function qZ() {
-           return Array.from({
-             length: 6
-           }, (() => String.fromCharCode(97 + Math.floor(26 * Math.random())))).join("")
+       }));
+       let pk = Be(lk, Ck);
+       ! function(kk, ek) {
+         kk.forEach((kk => {
+           kk.vs = kk.vs.flatMap((kk => ek[kk] ? ek[kk].vs : kk))
+         }))
+       }(pk, Rk);
+       let nk = {},
+         fk = !1;
+       for (let ak = 0; ak < pk.length; ak++)
+         for (let ek = ak + 1; ek < pk.length; ek++)
+           if (pk[ak] && pk[ek] && null != (Tk = pk[ak]) && Tk.barycenter && null != (wk = pk[ek]) && wk.barycenter && (null == (ik = pk[ak]) ? void 0 : ik.barycenter) === pk[ek].barycenter) {
+             let Ck = null != (Vk = null == (Gk = pk[ak]) ? void 0 : Gk.vs[0]) ? Vk : "",
+               Xk = null != (dk = null == (Yk = pk[ek]) ? void 0 : Yk.vs[0]) ? dk : "",
+               Sk = kk.node(Ck),
+               Tk = kk.node(Xk);
+ ... (16 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L663-L668` → after: `L1597-L1639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1597-L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L1597-L1639) · [Before (L663-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L663-L668)

```diff
-         const zZ = /<\s*\/?\s*game-text[^>]*>|game-text-[a-z0-9]*/gi;
- 
-         function hZ(ZZ, fZ) {
-           let QZ = fZ;
-           for (let aZ = ""; QZ !== aZ;) aZ = QZ, QZ = QZ.replace(zZ, "");
-           return `<${ZZ}>\n${QZ}\n</${ZZ}>`
+       }
+       return Object.defineProperty(Zk, "result", {
+         value: Zk,
+         enumerable: !1,
+         configurable: !0,
+         writable: !0
+       }), Object.defineProperty(Zk, "usedBias", {
+         value: fk,
+         enumerable: !1,
+         configurable: !0,
+         writable: !0
+       }), Zk
+     }
+ 
+     function CC(kk, ek, Ck, Xk) {
+       Xk || (Xk = kk.nodes());
+ ... (27 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L670-L681` → after: `L1641-L1661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1641-L1661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L1641-L1661) · [Before (L670-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L670-L681)

```diff
-         const oZ = {
-             sources: .08,
-             events: .38,
-             codeOnlyEvents: .08,
-             callbacks: .15,
-             playerText: .17,
-             constants: .1,
-             notes: .04
-           },
-           nZ = .15,
-           JZ = 100,
-           cZ = "Messages my game sends";
+       })), Tk
+     }
+ 
+     function XC(kk) {
+       let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       if ("function" == typeof ek.customOrder) return void ek.customOrder(kk, XC);
+       let Xk = gk(kk),
+         Sk = SC(kk, ee(1, Xk + 1), "inEdges"),
+         Tk = SC(kk, ee(Xk - 1, -1, -1), "outEdges"),
+         wk = Oe(kk, Ck);
+       if (TC(kk, wk), ek.disableOptimalOrderHeuristic) return;
+       let ik, Gk = Number.POSITIVE_INFINITY,
+         Vk = ek.constraints || [];
+       for (let Yk = 0, dk = 0; dk < 4; ++Yk, ++dk) {
+         oC(Yk % 2 ? Sk : Tk, Yk % 4 >= 2, Vk, Ck), wk = Hk(kk);
+ ... (5 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L683-L706` → after: `L1663-L1695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1663-L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L1663-L1695) · [Before (L683-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L683-L706)

```diff
-         function bZ(ZZ) {
-           return ZZ.map((ZZ => {
-                 let {
-                   text: fZ,
-                   where: QZ,
-                   line: aZ
-                 } = ZZ;
-                 return void 0 === aZ ? `- ${QZ}: ${JSON.stringify(gZ(fZ,JZ))}` : `- ${QZ}, current line ${sZ=aZ,sZ.includes("`")?`\`\` ${sZ} \`\``: `\`${sZ}\``
-               }
-               `;var sZ}))}const AZ=/[<>*/%+]|-\s*[\w(]|[!=]==?/,WZ=.2;function SZ(ZZ){return ZZ>=1e3?Math.round(ZZ/100)/10+"k":String(ZZ)}function LZ(ZZ,fZ){return ZZ.length>fZ?`
-               $ {
-                 NZ(ZZ, fZ - 2)
-               }
-               \u2026.
-               `:ZZ}function eZ(ZZ,fZ,QZ){const aZ=[];let sZ=0;for(const[GZ,pZ]of ZZ.entries()){const yZ=ZZ.length-GZ-1,rZ=yZ>0?QZ(yZ).length+1:0;if(sZ+pZ.length+1+rZ>fZ){const sZ=ZZ.length-GZ;return 0===aZ.length&&QZ(sZ).length>fZ?[]:[...aZ,QZ(sZ)]}aZ.push(pZ),sZ+=pZ.length+1}ret … [truncated]
-               $ {
- ... (8 more removed lines; see GitHub link above)
+     function SC(kk, ek, Ck) {
+       let Xk = new Map,
+         Sk = (kk, ek) => {
+           Xk.has(kk) || Xk.set(kk, []), Xk.get(kk).push(ek)
+         };
+       for (let Tk of kk.nodes()) {
+         let ek = kk.node(Tk);
+         if ("number" == typeof ek.rank && Sk(ek.rank, Tk), "number" == typeof ek.minRank && "number" == typeof ek.maxRank)
+           for (let kk = ek.minRank; kk <= ek.maxRank; kk++) kk !== ek.rank && Sk(kk, Tk)
+       }
+       return ek.map((function(ek) {
+         return CC(kk, ek, Ck, Xk.get(ek) || [])
+       }))
+     }
+ 
+     function oC(kk, ek, Ck, Xk) {
+ ... (17 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L708-L712` → after: `L1697-L1740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1697-L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L1697-L1740) · [Before (L708-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L708-L712)

```diff
-               `:"";return`
-               $ {
-                 rZ
-               }($ {
-                   QZ
+             }))
+           }(kk, Tk, ik.vs)
+       }))
+     }
+ 
+     function TC(kk, ek) {
+       Object.values(ek).forEach((ek => ek.forEach(((ek, Ck) => kk.node(ek).order = Ck))))
+     }
+ 
+     function wC(kk, ek, Ck) {
+       if (ek > Ck) {
+         let kk = ek;
+         ek = Ck, Ck = kk
+       }
+       let Xk = kk[ek];
+       Xk || (kk[ek] = Xk = {}), Xk[Ck] = !0
+ ... (28 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L714-L715` → after: `L1742-L1747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1742-L1747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L1742-L1747) · [Before (L714-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L714-L715)

```diff
-                 $ {
-                   GZ || pZ ? "" : ", not in my code yet"
+                 if (wk && (Vk += Ck ? wk : -wk), wk = void 0, Vk += (ik.dummy ? ek : kk) / 2, Vk += (Gk.dummy ? ek : kk) / 2, Vk += Gk.width / 2, Object.hasOwn(Gk, "labelpos")) switch (Gk.labelpos.toLowerCase()) {
+                   case "l":
+                     wk = Gk.width / 2;
+                     break;
+                   case "r":
+                     wk = -Gk.width / 2
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L717-L748` → after: `L1749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L1749) · [Before (L717-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L717-L748)

```diff
-                 $ {
-                   NZ
-                 })`})),rZ=QZ?"Never put code in tick: it runs many times a second.":"Code in tick runs many times a second, with no player: prefer an event's callback, or loop over api.getPlayerIds() with a check.";return`
-               Code goes in the callback
-               for what it does, naming its parameters as here: $ {
-                 yZ.join(", ")
-               }.$ {
-                 rZ
-               }
-               Prefer changing what my game already has: a callback, a message, a constant.World Code has no setTimeout: for an idea after some minutes, write no timer code; use a sign, a message on an event my game has, or a constant.Keep each player 's state keyed by player id,  … [truncated]
-               t parse / ;
- 
-               function PZ(ZZ) {
-                 return ZZ.omitted.some((ZZ => HZ.test(ZZ)))
-               }
-               const UZ = new Set(["onPlayerJoin", "onPlayerLeave", "doPeriodicSave", "onClose"]), kZ = /%|interval|Date\.now|elapsed|timer|every|lastLog|lastSave/i, VZ = /snapshot|balance|heartbeat|periodic|autosave/i;
- ... (16 more removed lines; see GitHub link above)
+                 return wk && (Vk += Ck ? wk : -wk), Vk
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L750-L789` → after: `L1751-L1761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1751-L1761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L1751-L1761) · [Before (L750-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L750-L789)

```diff
- 
-               function OZ(ZZ, fZ, QZ) {
-                 var sZ;
-                 let pZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : fZ.length;
-                 const yZ = ZZ => Math.floor(QZ * oZ[ZZ]),
-                   rZ = [],
-                   NZ = ZZ.sources.map((ZZ => `${ZZ.name} (${SZ(ZZ.chars)} characters)`)),
-                   IZ = `Code: ${SZ(ZZ.totalChars)} characters, ${ZZ.codeBlockCount} code block${1===ZZ.codeBlockCount?"":"s"}, ${ZZ.style}. Largest: ${NZ.join(", ")}.`;
-                 rZ.push(LZ(IZ, yZ("sources")));
-                 const CZ = new Map;
-                 for (const aZ of ZZ.events) {
-                   var KZ;
-                   const ZZ = aZ.isLiteralType ? aZ.eventType : `(${aZ.eventType})`;
-                   CZ.set(ZZ, [...null !== (KZ = CZ.get(ZZ)) && void 0 !== KZ ? KZ : [], aZ])
-                 }
-                 const vZ = new Map([...CZ].map((ZZ => {
- ... (24 more removed lines; see GitHub link above)
+             }(Tk.nodesep, Tk.edgesep, Xk);
+           return ek.forEach((ek => {
+             let Xk;
+             ek.forEach((ek => {
+               let Tk = Ck[ek];
+               if (void 0 !== Tk) {
+                 if (Sk.setNode(Tk), void 0 !== Xk) {
+                   let ik = Ck[Xk];
+                   if (void 0 !== ik) {
+                     let Ck = Sk.edge(ik, Tk);
+                     Sk.setEdge(ik, Tk, Math.max(wk(kk, ek, Xk), Ck || 0))
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L975-L978` → after: `L1771-L1826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1771-L1826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L1771-L1826) · [Before (L975-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L975-L978)

```diff
-               function rZ(ZZ) {
-                 const fZ = new Map;
-                 for (const {
-                     name: GZ
+       function Gk(kk, ek) {
+         let Ck = wk.nodes().slice(),
+           Xk = {},
+           Sk = Ck.pop();
+         for (; Sk;) {
+           if (Xk[Sk]) kk(Sk);
+           else {
+             Xk[Sk] = !0, Ck.push(Sk);
+             for (let kk of ek(Sk)) Ck.push(kk)
+           }
+           Sk = Ck.pop()
+         }
+       }
+       return Gk((function(kk) {
+         let ek = wk.inEdges(kk);
+         Tk[kk] = ek ? ek.reduce(((kk, ek) => {
+ ... (40 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L980-L1008` → after: `L1828-L1852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1828-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L1828-L1852) · [Before (L980-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L980-L1008)

```diff
-                   of ZZ) {
-                   var QZ, aZ, sZ;
-                   const ZZ = null !== (QZ = null === (aZ = yZ(GZ)) || void 0 === aZ ? void 0 : aZ.key) && void 0 !== QZ ? QZ : GZ;
-                   fZ.set(ZZ, (null !== (sZ = fZ.get(ZZ)) && void 0 !== sZ ? sZ : 0) + 1)
-                 }
-                 return fZ
-               }
- 
-               function NZ(ZZ, fZ) {
-                 var QZ;
-                 const aZ = null === (QZ = yZ(ZZ)) || void 0 === QZ ? void 0 : QZ.key;
-                 return void 0 !== aZ && 1 === fZ.get(aZ) ? aZ : null
-               }
- 
-               function gZ(ZZ) {
-                 const fZ = ZZ.trim();
- ... (13 more removed lines; see GitHub link above)
+                 }(kk, ek),
+                 Yk = Vk ? kk.node(Vk).order : wk;
+               (Vk || ek === ik) && (Xk.slice(Tk, Gk + 1).forEach((ek => {
+                 let Xk = kk.predecessors(ek);
+                 Xk && Xk.forEach((Xk => {
+                   let Tk = kk.node(Xk),
+                     wk = Tk.order;
+                   (wk < Sk || Yk < wk) && (!Tk.dummy || !kk.node(ek).dummy) && wC(Ck, Xk, ek)
+                 }))
+               })), Tk = Gk + 1, Sk = Yk)
+             })), Xk
+           })), Ck
+         }(kk, Xk), function(kk, ek) {
+           let Ck = {};
+ 
+           function Xk(ek, Xk, Sk, Tk, wk) {
+ ... (9 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L1010-L1085` → after: `L1854-L1866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1854-L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L1854-L1866) · [Before (L1010-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L1010-L1085)

```diff
- 
-               function CZ(ZZ) {
-                 return null === ZZ || void 0 === ZZ ? null : new Map(ZZ.constants.flatMap((ZZ => {
-                   const fZ = IZ(ZZ);
-                   return null === fZ ? [] : [
-                     [ZZ.name, fZ]
-                   ]
-                 })))
-               }
- 
-               function KZ(ZZ) {
-                 const fZ = IZ(ZZ);
-                 if (null === fZ) return null;
-                 const QZ = yZ(ZZ.name);
-                 return `current line \`${fZ}\`${null===QZ?"":` inside \`${QZ.object}\``}`
-               }
- ... (60 more removed lines; see GitHub link above)
+             }))
+           }
+           return ek.length && ek.reduce((function(ek, Ck) {
+             let Sk = -1,
+               Tk = -1,
+               wk = 0;
+             return Ck.forEach(((ik, Gk) => {
+               if ("border" === kk.node(ik).dummy) {
+                 let ek = kk.predecessors(ik);
+                 if (ek && ek.length) {
+                   let ik = ek[0];
+                   if (void 0 === ik) return;
+                   Tk = kk.node(ik).order, Xk(Ck, wk, Gk, Sk, Tk), wk = Gk, Sk = Tk
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L1088-L1188` → after: `L1869-L1915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1869-L1915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L1869-L1915) · [Before (L1088-L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L1088-L1188)

```diff
- 
-               function bZ(ZZ, fZ) {
-                 return ZZ === fZ || fZ.startsWith(`${ZZ}.`)
-               }
-             }, 10036: (ZZ, fZ, QZ) => {
-               QZ.d(fZ, {
-                 A: () => cZ,
-                 B: () => qZ,
-                 E: () => oZ,
-                 G: () => JZ,
-                 H: () => hZ,
-                 K: () => IZ,
-                 N: () => NZ,
-                 Q: () => KZ,
-                 b: () => vZ,
-                 d: () => yZ,
- ... (85 more removed lines; see GitHub link above)
+               Xk(Ck, wk, Ck.length, Tk, ek.length)
+             })), Ck
+           })), Ck
+         }(kk, Xk)),
+         Tk = {};
+       ["u", "d"].forEach((wk => {
+         Ck = "u" === wk ? Xk : Object.values(Xk).reverse(), ["l", "r"].forEach((Xk => {
+           "r" === Xk && (Ck = Ck.map((kk => Object.values(kk).reverse())));
+           let ik = function(kk, ek, Ck, Xk, Sk) {
+               let Tk = {},
+                 wk = {},
+                 ik = {};
+               return ek.forEach((kk => {
+                 kk.forEach(((kk, ek) => {
+                   Tk[kk] = kk, wk[kk] = kk, ik[kk] = ek
+                 }))
+ ... (31 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L1191-L1193` → after: `L1961-L2600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1961-L2600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/168.js#L1961-L2600) · [Before (L1191-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/168.js#L1191-L1193)

```diff
-           };
-           Object.freeze(modules);
-           for (const ZZ in modules) Object.freeze(modules[ZZ]);
+             let wk = Object.values(kk).map((kk => {
+               let ek = kk[Xk];
+               return void 0 !== ek ? ek : 0
+             })).sort(((kk, ek) => kk - ek));
+             return ((null != (Sk = wk[1]) ? Sk : 0) + (null != (Tk = wk[2]) ? Tk : 0)) / 2
+           })) : {}
+         }(Tk, kk.graph().align)
+     }
+ 
+     function YC(kk, ek, Ck) {
+       var Xk;
+       if (!Ck) return !1;
+       let Sk = null == (Xk = ek.node(kk)) ? void 0 : Xk.edgeObj;
+       if (!Sk || ek.node(kk).edgeLabel.reversed) return !1;
+       let Tk = Ck.indexOf(null == Sk ? void 0 : Sk.v),
+         wk = Ck.indexOf(null == Sk ? void 0 : Sk.w);
+ ... (624 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/169.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/169.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L4-L189` → after: `L4-L1193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L4-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/169.js#L4-L1193) · [Before (L4-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/169.js#L4-L189)

```diff
-   10057: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => aZ
-     });
-     const aZ = {
-       canChange: !0,
-       blockReach: 6,
-       ezBridging: !0,
-       ezBridgingGrowMs: null,
-       ezTowering: !0,
-       ezToweringGrowMs: null,
-       speedMultiplier: 1,
-       crouchingSpeed: 2,
-       walkingSpeed: 4,
-       runningSpeed: 7,
-       jumpAmount: 8,
- ... (170 more removed lines; see GitHub link above)
+     10334: (kk, ek, Ck) => {
+       Ck.d(ek, {
+         C: () => Jk,
+         D: () => bk,
+         c: () => Lk,
+         d: () => Vk,
+         f: () => uk,
+         j: () => fk,
+         n: () => sk,
+         r: () => xk,
+         v: () => dk,
+         z: () => Gk
+       });
+       var Xk = Ck(10304),
+         Sk = Ck(10341);
+       const Tk = {
+ ... (1174 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/170.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/170.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/170.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/170.js#L4)

```diff
-   11001: (ZZ, fZ, QZ) => {
+   10323: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/170.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/170.js#L6-L7)

```diff
-       e: () => pZ,
-       f: () => yZ
+       e: () => Xk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L159-L177` → after: `L9-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L9-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/170.js#L9-L47) · [Before (L159-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/170.js#L159-L177)

```diff
-         timeout: {
-           ok: "retry_ok:timeout",
-           failed: "retry_failed:timeout",
-           unreadable: "retry_skipped_flag_unreadable:timeout"
-         },
-         network: {
-           ok: "retry_ok:network",
-           failed: "retry_failed:network",
-           unreadable: "retry_skipped_flag_unreadable:network"
-         },
-         matchmake: {
-           ok: "retry_ok:matchmake",
-           failed: "retry_failed:matchmake",
-           unreadable: "retry_skipped_flag_unreadable:matchmake"
-         },
-         place_gone: {
- ... (3 more removed lines; see GitHub link above)
+       canChange: !0,
+       blockReach: 6,
+       ezBridging: !0,
+       ezBridgingGrowMs: null,
+       ezTowering: !0,
+       ezToweringGrowMs: null,
+       speedMultiplier: 1,
+       crouchingSpeed: 2,
+       walkingSpeed: 4,
+       runningSpeed: 7,
+       jumpAmount: 8,
+       airJumpCount: 0,
+       jumpHoldThrust: null,
+       bunnyhopMaxMultiplier: 1.3,
+       music: null,
+       musicVolumeLevel: .6,
+ ... (23 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L180-L864` → after: `L50-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L50-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/170.js#L50-L155) · [Before (L180-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/170.js#L180-L864)

```diff
-       wZ = new Set([...PZ.c, "seat_timeout"]);
- 
-     function jZ(ZZ, fZ) {
-       if (!ZZ.isError() || fZ.direct || fZ.review) return null;
-       const {
-         code: QZ,
-         debugResult: aZ
-       } = ZZ.asError(), {
-         GZ: GZ,
-         gameRefused: pZ,
-         rematch: yZ,
-         gameServerUnreachable: rZ,
-         joinFailure: NZ,
-         error: gZ
-       } = aZ;
-       return !0 === GZ || !0 === pZ || !0 === yZ ? null : QZ === sZ.n.REQUEST_TO_MATCHMAKING ? (0, lZ.b)(gZ) && !fZ.updateRejoin && !0 !== aZ.serverWaitEnded ? "matchmake" : null : QZ !== sZ.n.CONNECT_TO_GAME_SERVER || void 0 === NZ ? null : "refused" === NZ.at ? NZ.code === FZ.d … [truncated]
- ... (669 more removed lines; see GitHub link above)
+       lobbyTeamColumns: null,
+       canCustomiseChar: !0,
+       defaultBlock: "Block of Gold",
+       cantChangeError: "You cannot modify this block",
+       cantBreakError: null,
+       cantBuildError: null,
+       touchscreenActionButton: null,
+       strictFluidBuckets: !0,
+       strictLavaBuckets: !1,
+       preserveProtectedFluidSources: !1,
+       fillBrokenBlocksWithWater: !1,
+       fluidFlow: !1,
+       canUseZoomKey: !0,
+       canAltAction: !0,
+       canSeeNametagsThroughWalls: !0,
+       showBasicMovementControls: !0,
+ ... (90 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L866-L1082` → after: `L157-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L157-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/170.js#L157-L184) · [Before (L866-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/170.js#L866-L1082)

```diff
-       report: NZ.L,
-       enabled: !(0, GZ.isDiscordClient)(),
-       now: Date.now,
-       random: Math.random,
-       delay: ZZ => new Promise((fZ => {
-         setTimeout(fZ, ZZ)
-       })),
-       sleep: yZ.d,
-       seatLegs: rZ.g
-     })
-   },
-   42741: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => CZ,
-       h: () => gZ,
-       l: () => KZ,
- ... (201 more removed lines; see GitHub link above)
+       spectatingPlayer: null,
+       lightingOverride: null,
+       skyLightColourOverride: null,
+       ambientLightColourOverride: null,
+       visionMinLightColour: null,
+       heldLightColourOverride: null,
+       heldLightRangeOverride: null,
+       heldLightConeAngleOverride: null,
+       dayNightSunOpacity: null,
+       dayNightMoonOpacity: null,
+       dayNightStarOpacity: null,
+       hideCoordinates: !1,
+       canRecordReplays: !0,
+       groundArrowPath: null,
+       _aura: 0,
+       _shield: 0,
+ ... (12 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/171.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/171.js` (47 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L4)

```diff
-   10131: (ZZ, fZ, QZ) => {
+   11306: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L6-L8` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L6-L7) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L6-L8)

```diff
-       d: () => pZ,
-       e: () => sZ,
-       g: () => GZ
+       b: () => ik,
+       f: () => Gk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L10-L14` → after: `L9-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L9-L15) · [Before (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L10-L14)

```diff
-     var aZ = QZ(1149);
-     class sZ extends Error {
-       constructor(ZZ) {
-         super("The game server didn't answer in time"), this.leg = ZZ, this.name = "SeatRequestTimedOut"
-       }
+     var Xk = Ck(1825),
+       Sk = Ck(116);
+     const Tk = "AW-16469618203",
+       wk = !(0, Sk.isMobileApp)() && !Xk.b;
+ 
+     function ik() {
+       wk && window.gtag("config", Tk)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L16-L64` → after: `L17-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L17-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L17-L21) · [Before (L16-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L16-L64)

```diff
-     const GZ = new class {
-       constructor() {
-         this.count = 0, this.answers = 0, this.waiting = new Set
-       }
-       get answered() {
-         return this.answers
-       }
-       answer() {
-         this.answers++
-       }
-       add() {
-         this.count++;
-         for (const ZZ of this.waiting) ZZ()
-       }
-       remove() {
-         this.count--
- ... (33 more removed lines; see GitHub link above)
+ 
+     function Gk() {
+       wk && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${Tk}/ipUBCJKWoJUZEJvcqa09`
+       }) : console.error("window.gtag not defined"))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L67` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L24) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L67)

```diff
-   42048: (ZZ, fZ, QZ) => {
+   42937: (kk, ek, Ck) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L69-L71` → after: `L26-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L26-L28) · [Before (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L69-L71)

```diff
-       e: () => aZ,
-       f: () => sZ,
-       h: () => GZ
+       b: () => Tk,
+       d: () => wk,
+       g: () => ik
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L73-L74` → after: `L30-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L30-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L30-L35) · [Before (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L73-L74)

```diff
-     const aZ = 1024,
-       sZ = 1024 * aZ;
+     let Xk = !1;
+     const Sk = [];
+ 
+     function Tk() {
+       return Xk
+     }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L77` → after: `L38-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L38-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L38-L45) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L77)

```diff
-       return (ZZ / sZ).toFixed(1)
+       if (Xk === kk) return !1;
+       Xk = kk;
+       for (const ek of Sk) ek();
+       return !0
+     }
+ 
+     function ik(kk) {
+       Sk.push(kk)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L80` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L48) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L80)

```diff
-   42326: (ZZ, fZ, QZ) => {
+   42919: (kk, ek, Ck) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L84-L87` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L51) · [Before (L84-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L84-L87)

```diff
-       f: () => yZ,
-       j: () => pZ,
-       k: () => NZ,
-       o: () => gZ
+       f: () => Tk
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L89-L99` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L53-L54) · [Before (L89-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L89-L99)

```diff
-     var aZ = QZ(913);
-     const sZ = 32 * QZ(42048).f,
-       GZ = 6144,
-       pZ = 4608,
-       yZ = 512,
-       rZ = function() {
-         const ZZ = CZ(aZ.h.maxChunkHorizAddDistance + 1, aZ.h.maxChunkVertAddDistance + 1);
-         let fZ = ZZ;
-         for (; IZ(fZ) < ZZ;) fZ++;
-         return fZ
-       }();
+     var Xk = Ck(42922);
+     let Sk = 0;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L102` → after: `L57-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L57-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L57-L62) · [Before (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L102)

```diff
-       return Math.floor(sZ * ZZ / GZ)
+       Sk++;
+       const ek = (0, Xk.h)(),
+         Ck = () => {
+           ek(), Sk--
+         };
+       return kk.then(Ck, Ck), kk
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L106-L114` → after: `L77-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L77-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L77-L82) · [Before (L106-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L106-L114)

```diff
-       const fZ = IZ(ZZ);
-       let QZ = aZ.h.maxChunkHorizAddDistance,
-         sZ = aZ.h.maxChunkVertAddDistance;
-       if (CZ(QZ + 1, sZ + 1) <= fZ) return null;
-       for (; CZ(QZ + 1, sZ + 1) > fZ && (QZ > 0 || sZ > 0);) QZ > sZ ? QZ-- : sZ--;
-       return {
-         horizontal: QZ,
-         vertical: sZ
-       }
+       var ek;
+       return !0 !== (null === kk || void 0 === kk ? void 0 : kk.saveData) && !/2g$/.test(null !== (ek = null === kk || void 0 === kk ? void 0 : kk.effectiveType) && void 0 !== ek ? ek : "")
+     }
+ 
+     function Tk() {
+       return Sk(navigator.connection)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L118` → after: `L86-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L86-L88) · [Before (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L118)

```diff
-       return ZZ - Math.floor(ZZ / 6)
+       return function(kk, ek, Ck) {
+         return void 0 !== kk && Sk(kk) && "cellular" !== kk.type && (Ck || void 0 !== ek && ek > 0 && ek <= Xk)
+       }(navigator.connection, navigator.hardwareConcurrency, kk)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L122-L128` → after: `L170-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L170-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L170-L235) · [Before (L122-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L122-L128)

```diff
-       const QZ = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && fZ >= 2 && ZZ >= 2.5,
-         aZ = Math.max(ZZ, fZ);
-       let sZ = 0;
-       for (let GZ = -aZ; GZ <= aZ; GZ++)
-         for (let pZ = -aZ; pZ <= aZ; pZ++)
-           for (let yZ = -aZ; yZ <= aZ; yZ++) KZ(ZZ, fZ, GZ, QZ && 1 === Math.abs(pZ) ? 0 : pZ, yZ) && sZ++;
-       return sZ
+       if (!kk.isError() || ek.direct || ek.review) return null;
+       const {
+         code: Ck,
+         debugResult: Xk
+       } = kk.asError(), {
+         ik: Tk,
+         gameRefused: wk,
+         rematch: ik,
+         gameServerUnreachable: Gk,
+         joinFailure: Vk,
+         error: Yk
+       } = Xk;
+       return !0 === Tk || !0 === wk || !0 === ik ? null : Ck === Sk.k.REQUEST_TO_MATCHMAKING ? (0, gk.e)(Yk) && !ek.updateRejoin && !0 !== Xk.serverWaitEnded ? "matchmake" : null : Ck !== Sk.k.CONNECT_TO_GAME_SERVER || void 0 === Vk ? null : "refused" === Vk.at ? Vk.code === Hk.e … [truncated]
+     }
+     const ke = {
+       readFlag: () => (0, Ok.r)(vk.k, {
+ ... (50 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L132-L133` → after: `L239-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L239-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L239-L244) · [Before (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L132-L133)

```diff
-       const GZ = QZ * QZ + sZ * sZ;
-       return ZZ === fZ ? GZ + aZ * aZ <= ZZ * ZZ : ZZ > fZ ? Math.abs(aZ) <= fZ && GZ + aZ * aZ <= ZZ * ZZ : GZ <= ZZ * ZZ && GZ + aZ * aZ <= fZ * fZ
+       const Tk = oe(kk);
+       !(0, yk.L)(Tk) && (0, sk.j)() && jk.c.getLobbyKnownPlayers(Ck, ek, Tk).then((kk => {
+         !0 !== (null === Xk || void 0 === Xk ? void 0 : Xk.aborted) && (0, sk.n)(kk.knownPlayers, Sk)
+       })).catch((kk => {
+         console.warn("Couldn't read the lobby's friends and network players", kk), !0 !== (null === Xk || void 0 === Xk ? void 0 : Xk.aborted) && (0, sk.n)([], Sk)
+       }))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L155` → after: `L248-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L248-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L248-L299) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L155)

```diff
-       return "footprint" !== ZZ && "gcPressure" !== ZZ
+       return kk instanceof Uk.f ? kk.getLobbyName() : kk
+     }
+     setTimeout((() => {
+       window.initialD ? Date.now = window.initialD : console.error("window.initialD not defined")
+     }), 3e3);
+     const Te = 1e4;
+ 
+     function we(kk, ek, Ck, Tk) {
+       let wk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+         ik = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : wk,
+         Gk = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
+         Vk = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+       (0, ak.n)();
+       const Yk = performance.now();
+       return (0, tk.f)(async function(kk, ek, Ck, Tk) {
+         let wk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+ ... (36 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L159` → after: `L303-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L303-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L303-L306) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L159)

```diff
-       return CZ(ZZ) ? "wasm memory was refused" : "gcPressure" === ZZ ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
+       const ek = Lk.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(kk);
+       return ek.isError() ? Xk.d.errorWithCode(ek.asError().message, Sk.k.CONNECT_TO_GAME_SERVER, {
+         severity: "medium"
+       }) : Xk.d.value(ek.getValue())
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L161-L165` → after: `L308-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L308-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L308-L313) · [Before (L161-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L161-L165)

```diff
-     const vZ = 2 * aZ.f,
-       uZ = 4 * aZ.f,
-       qZ = 35 * aZ.f + vZ + uZ,
-       zZ = 6.5 * aZ.f,
-       hZ = 132.5 * aZ.e;
+     window.leaveGame = () => {
+       (0, Mk.j)("/")
+     };
+     var Ge = Ck(2792),
+       Ve = Ck(2372),
+       Ye = Ck(5868);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L168-L169` → after: `L316-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L316-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L316-L374) · [Before (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L168-L169)

```diff
-       const fZ = zZ + (0, sZ.k)(ZZ) + ZZ * hZ;
-       return Math.ceil((2 * qZ + fZ) / GZ) * GZ
+       const ek = document.activeElement;
+       "click" === kk.type && 0 === kk.detail || (0, Ve.s)(kk) || "inGame" !== Tk.b.get("gameState") || ek instanceof HTMLElement && ek.matches("button, [role=button], [role=switch], [role=checkbox]") && !ek.matches("[aria-haspopup], [role=dialog] *, .GenericPopup *, .CodeEditorBg … [truncated]
+         var kk;
+         if (document.activeElement !== ek) return;
+         const Ck = ek.closest(".GameBackgroundScreen");
+         if (null === Ck) return void ek.blur();
+         const Xk = null !== (kk = (0, Ye.i)(ek, "y", Ck)) && void 0 !== kk ? kk : Ck,
+           Sk = Xk.hasAttribute("tabindex");
+         Sk || (Xk.tabIndex = -1), Xk.style.outline = "none";
+         const Tk = kk => {
+           " " === kk.key && kk.target === Xk && kk.preventDefault()
+         };
+         Xk.addEventListener("keydown", Tk), Xk.focus({
+           preventScroll: !0
+         });
+         document.addEventListener("mousedown", (() => {
+ ... (43 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L182` → after: `L378-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L378-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L378-L381) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L182)

```diff
-       return ZZ >= sZ.c ? nZ : JZ
+       (0, pe.b)(), fe || (0, Re.c)({
+         step: "skip",
+         reason: kk
+       })
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L186-L187` → after: `L384-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L384-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L384-L394) · [Before (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L186-L187)

```diff
-     function AZ(ZZ, fZ, QZ) {
-       return ZZ + fZ + bZ > QZ
+     function re() {
+       (0, wk.b)() ? be("join_first"): (0, ne.importClientLoad)().then((async kk => {
+         if ((0, wk.b)()) return void be("join_first");
+         fe = !0, (0, le.h)("prefetch");
+         const ek = kk.startLoadAheadOfJoin(Ze());
+         (0, Ue.h)((() => {
+           (0, wk.b)() || kk.probeWebgl2AheadOfJoin()
+         })), await ek, (0, pe.b)(), (0, Ue.h)(qe)
+       }), (kk => {
+         console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", kk), be("chunk_failed")
+       }))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L189-L207` → after: `L396-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L396-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L396-L436) · [Before (L189-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L189-L207)

```diff
-     const WZ = {
-       now: () => performance.now(),
-       requestIdle: "function" === typeof requestIdleCallback ? ZZ => {
-         requestIdleCallback(ZZ)
-       } : null
-     };
-     class SZ {
-       constructor(ZZ, fZ, QZ) {
-         let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : WZ;
-         this.memory = ZZ, this.readPeakStoredChunks = fZ, this.onError = QZ, this.clock = aZ, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt … [truncated]
-           reserves: 0,
-           allocations: 0
-         }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.shedUntilBallast = !1, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
-       }
-       setShed(ZZ, fZ, QZ) {
-         this.shedding = {
- ... (3 more removed lines; see GitHub link above)
+     var Me = Ck(1175),
+       je = Ck(1279),
+       Le = Ck(1420);
+ 
+     function ze() {
+       Le.userContextManager.getCurrentUserContext().then((kk => {
+         kk.markTrafficCodeWanted()
+       }), (() => {}))
+     }
+     let he = null;
+ 
+     function De(kk, ek) {
+       (he ??= (0, Ok.r)(vk.W).then((kk => !0 === kk), (() => !1)), he).then((async Ck => {
+         if (!Ck || !ek()) return;
+         const Xk = await (0, ne.loadWasmPlay)();
+         ek() && Xk.loadGameAheadOfCode(kk, ek)
+ ... (25 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L210-L214` → after: `L650-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L650-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L650-L669) · [Before (L210-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L210-L214)

```diff
-       setShedUntilBallast() {
-         this.shedUntilBallast = !0
-       }
-       get shedCount() {
-         return this.sheds
+     }((async function(kk, ek) {
+       let {
+         place: Ck,
+         userContext: Tk,
+         direct: wk,
+         matchedAt: ik,
+         rematch: Gk
+       } = kk;
+       const Vk = wk ? 1 / 0 : ik;
+       let Yk;
+       try {
+         Yk = await (0, ne.loadWasmPlay)()
+       } catch (dk) {
+         return console.error("The wasm client did not load:", dk), (0, Mk.p)({
+           websocketUrl: null
+         }), Xk.d.errorWithCode(String(dk), Sk.k.CONNECT_TO_GAME_SERVER, {
+ ... (4 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L216-L217` → after: `L671-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L671-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L671-L725) · [Before (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L216-L217)

```diff
-       shedDistanceInUse() {
-         return this.distanceInUse
+       return Yk.playWasmGame({
+         userContext: Tk,
+         place: Ck,
+         matchedAt: Vk,
+         rematch: Gk
+       }, ek)
+     }));
+ 
+     function He() {
+       return (0, ne.loadWasmPlay)().catch((() => {})), We(...arguments)
+     }
+   },
+   10377: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       d: () => Qk,
+       h: () => yk,
+ ... (39 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L219-L220` → after: `L727-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L727-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L727-L731) · [Before (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L219-L220)

```diff
-       setFootprint(ZZ) {
-         this.footprint = ZZ
+     }
+     async function Ak(kk) {
+       if (!kk.ok) {
+         const ek = await kk.text().catch((() => ""));
+         return 403 === kk.status && ek === Xk.e ? "ipv6Refused" : "other"
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L222-L227` → after: `L733-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L733-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L733-L738) · [Before (L222-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L222-L227)

```diff
-       setGcPressure(ZZ) {
-         this.gcPressure = {
-           highEpisode: ZZ,
-           shedEpisode: null,
-           nextAt: null
-         }
+       const ek = await kk.json().catch((() => null));
+       return "object" === typeof ek && null !== ek && Number.isFinite(ek.version) ? "ours" : "other"
+     }
+     const yk = new class {
+       constructor(kk) {
+         this.deps = kk, this.autoRetriesLeft = 1, this.aliasFailedAt = null, this.directRttTimed = !1
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L229-L232` → after: `L740-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L740-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L740-L741) · [Before (L229-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L229-L232)

```diff
-       setCeiling(ZZ) {
-         this.ceilingBytes = ZZ, this.call((() => {
-           this.memory.setCeiling(ZZ)
-         }), void 0)
+       hostFor(kk) {
+         return (0, Xk.q)(kk) && this.holdsAlias() ? (0, Xk.i)(kk) : kk
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L234-L236` → after: `L743-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L743-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L743-L747) · [Before (L234-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L234-L236)

```diff
-       ceilingMayRefuse(ZZ, fZ) {
-         var QZ;
-         return AZ(this.memory.memoryBytes(), ZZ, null !== (QZ = this.ceilingBytes) && void 0 !== QZ ? QZ : fZ)
+       async afterJoinFailed(kk, ek) {
+         let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         if (!this.deps.enabled) return null;
+         const Sk = xk(kk);
+         return (0, Xk.m)(Sk) ? await this.afterAliasJoinFailed(Sk, ek, Ck) : void 0 !== ek.gameServerUnreachable && this.checksJoinsTo(Sk) && this.settle(await this.check(Sk)) ? "reroute" : null
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L238` → after: `L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L749) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L238)

```diff
-       reserveAtJoin(ZZ) {
+       afterAttemptFailed(kk, ek) {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L240-L241` → after: `L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L751) · [Before (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L240-L241)

```diff
-           targetBytes: fZ,
-           leastBytes: QZ
+           joinFailure: Ck
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L243-L299` → after: `L753-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L753-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L753-L770) · [Before (L243-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L243-L299)

```diff
-         const aZ = this.memory.memoryBytes(),
-           sZ = aZ + QZ,
-           GZ = Math.max(fZ + (this.ballastOn() ? gZ : 0), sZ),
-           pZ = this.call((() => this.memory.reserveUpFront(GZ) ? "target" : GZ > sZ && this.memory.reserveUpFront(sZ) ? "least" : "none"), "none");
-         if (this.stopped) return !1;
-         if ("target" !== pZ) {
-           const ZZ = "least" === pZ ? `took ${sZ} bytes instead` : "frames grow it in steps";
-           console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${GZ} bytes was refused at ${aZ} bytes; ${ZZ}`)
-         }
-         return this.joinReserveTaken = pZ, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== pZ && this.shedFor("joinReserve"), "none" !== pZ
-       }
-       afterFrame() {
-         if (this.stopped) return;
-         const ZZ = this.clock.now(),
-           fZ = null !== this.stepsHeldUntil && ZZ >= this.stepsHeldUntil;
-         if (fZ && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
- ... (41 more removed lines; see GitHub link above)
+         this.deps.enabled && void 0 !== Ck && "refused" !== Ck.at && (0, Xk.q)(xk(kk)) && this.deps.report("game_server_route", `direct_join_failed:${Ck.at}`, Ck.code)
+       }
+       async afterEarlySilence(kk, ek) {
+         const Ck = xk(kk),
+           Sk = this.stored();
+         if ((0, Xk.m)(Ck) && "cloudflare" === (null === Sk || void 0 === Sk ? void 0 : Sk.route) && Sk.until - this.deps.now() <= Kk && this.deps.storage.removeItem(Jk), !this.deps.enabled || !(0, Xk.q)(Ck)) return null;
+         const Tk = (0, Xk.i)(Ck),
+           wk = this.probeHost(Tk, 4e3);
+         if (await this.deps.silenceSwitchOff()) return null;
+         const {
+           answer: ik
+         } = await wk;
+         return "ours" !== ik ? "none" === ik ? "unanswered" : null : (this.deps.report("game_server_route", "early_silence", ek), Pk(kk, Tk))
+       }
+       afterCarried(kk) {
+         this.deps.report("game_server_route", "early_silence_carried", kk), "cloudflare" !== this.heldRoute() && this.store({
+ ... (2 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L302-L304` → after: `L773-L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L773-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L773-L774) · [Before (L302-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L302-L304)

```diff
-       workerGone(ZZ) {
-         const fZ = this.workers.get(ZZ);
-         fZ && (fZ.gone = !0)
+       holdsAlias() {
+         return this.deps.enabled && "cloudflare" === this.heldRoute()
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L306-L344` → after: `L776-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L776-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L776-L777) · [Before (L306-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L306-L344)

```diff
-       details() {
-         var ZZ, fZ;
-         const QZ = this.memory.memoryBytes(),
-           sZ = {
-             wasmMemoryNow: `${(0,aZ.h)(QZ)} MiB`,
-             wasmMemoryMiB: String(Math.floor(QZ / aZ.f))
-           };
-         null !== this.joinReserveTaken && (sZ.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (sZ.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
-         const GZ = this.main;
-         if (GZ) {
-           sZ.wasmMemoryMain = LZ(GZ);
-           const ZZ = Math.max(0, GZ.peakLiveBytes - this.ballastPeakBytes),
-             fZ = 0 === this.peakStoredChunks ? "-" : (ZZ / this.peakStoredChunks / aZ.e).toFixed(1);
-           sZ.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${fZ} KiB`
-         }
-         for (const [aZ, {
- ... (23 more removed lines; see GitHub link above)
+       aliasFailurePending() {
+         return null !== this.aliasFailedAt
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L346-L353` → after: `L779-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L779-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L779-L780) · [Before (L346-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L346-L353)

```diff
-       workersMemoryBytes() {
-         let ZZ = 0;
-         for (const {
-             stats: fZ,
-             gone: QZ
-           }
-           of this.workers.values()) ZZ += QZ ? 0 : fZ.memoryBytes;
-         return ZZ
+       hasAutoRetry() {
+         return this.autoRetriesLeft > 0
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L355-L356` → after: `L782-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L782-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L782-L783) · [Before (L355-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L355-L356)

```diff
-       checkFootprint() {
-         null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
+       takeAutoRetry() {
+         return !(this.autoRetriesLeft <= 0) && (this.autoRetriesLeft--, !0)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L358-L364` → after: `L785-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L785-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L785-L787) · [Before (L358-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L358-L364)

```diff
-       checkGcPressure(ZZ) {
-         const fZ = this.gcPressure;
-         if (null === fZ) return;
-         if (null !== fZ.nextAt || "undefined" !== typeof document && document.hidden || (fZ.nextAt = ZZ + 6e4), null === fZ.nextAt || ZZ < fZ.nextAt) return;
-         if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
-         const QZ = fZ.highEpisode();
-         null !== QZ && QZ !== fZ.shedEpisode && (fZ.shedEpisode = QZ, fZ.nextAt = ZZ + 3e4, this.shedFor("gcPressure"))
+       async waitToRetry(kk) {
+         const ek = 1e3 + 2e3 * this.deps.random();
+         return await this.deps.sleep(ek, kk).then((() => !0), (() => !1))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L366-L367` → after: `L789-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L789-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L789-L790) · [Before (L366-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L366-L367)

```diff
-       step() {
-         this.reserveStep(NZ, !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
+       afterAutoRetryJoined(kk) {
+         this.deps.enabled && this.deps.report("game_server_route", "cf_retry_joined", kk)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L369-L370` → after: `L792-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L792-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L792-L798) · [Before (L369-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L369-L370)

```diff
-       reserveStep(ZZ, fZ) {
-         return this.pendingSince = null, this.call((() => this.memory.reserveAhead(ZZ)), fZ)
+       afterAutoRetryFailed(kk) {
+         if (!this.deps.enabled) return;
+         if (null === kk) return void this.deps.report("game_server_route", "cf_retry_failed:matchmake", 0);
+         const {
+           joinFailure: ek
+         } = kk;
+         void 0 === ek ? this.deps.report("game_server_route", "cf_retry_failed:other", 0) : "refused" === ek.at ? this.deps.report("game_server_route", "cf_retry_failed:refused", ek.code) : this.deps.report("game_server_route", `cf_retry_failed:${ek.at}`, ek.code)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L372-L373` → after: `L800-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L800-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L800-L803) · [Before (L372-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L372-L373)

```diff
-       ballastOn() {
-         return null !== this.shedding
+       afterMatchmade(kk) {
+         if (!this.deps.enabled || null === this.aliasFailedAt) return;
+         const ek = (0, Xk.m)(xk(kk));
+         this.deps.report("game_server_route", ek ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L375-L379` → after: `L805-L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L805-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L805-L810) · [Before (L375-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L375-L379)

```diff
-       takeBallast(ZZ) {
-         if (!this.ballastOn() || null === this.joinReserveTaken) return null;
-         this.ballastCheckAt = ZZ + 1e3;
-         const fZ = this.call((() => this.memory.takeBallast()), 0);
-         return this.ballastPeakBytes = Math.max(this.ballastPeakBytes, fZ), fZ
+       async checkStalledJoin(kk, ek, Ck) {
+         const Xk = xk(kk);
+         if (!this.deps.enabled || !this.checksJoinsTo(Xk) || !await this.deps.seatLegs.whenSlow(ek)) return null;
+         const Sk = this.deps.seatLegs.answered,
+           Tk = await this.check(Xk);
+         return Ck() ? this.settle(Tk) ? "blocked" : "reported" : "blocked" !== Tk.outcome || ek.aborted || this.deps.seatLegs.answered !== Sk ? null : (this.settle(Tk), "blocked")
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L381-L383` → after: `L812-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L812-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L812-L813) · [Before (L381-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L381-L383)

```diff
-       stepForBallast(ZZ) {
-         const fZ = this.reserveStep(IZ, !1);
-         this.stopped || (fZ ? 0 !== this.takeBallast(ZZ) || this.stopped || this.shedFor("allocation") : this.shedFor("step"))
+       afterAliasJoinLeft(kk) {
+         this.deps.enabled && this.deps.report("game_server_route", "cf_join_left", kk)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L385-L386` → after: `L815-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L815-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L815-L829) · [Before (L385-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L385-L386)

```diff
-       takePressure() {
-         return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
+       afterJoined(kk) {
+         if (!this.deps.enabled) return;
+         this.aliasFailedAt = null;
+         const ek = xk(kk),
+           Ck = (0, Xk.m)(ek);
+         if (!Ck && !(0, Xk.q)(ek)) return;
+         Ck && this.deps.report("game_server_route", "cf_join", 0);
+         const Sk = Ck || this.deps.random() < .01,
+           Tk = this.deps.sampledPage && !this.directRttTimed;
+         if (!Sk && !Tk) return;
+         this.directRttTimed = !0;
+         const wk = Ck ? (0, Xk.j)(ek) : ek;
+         this.deps.delay(2e4).then((async () => {
+           await this.reportRtt(wk, "direct", "direct_failed"), Sk && await this.reportRtt((0, Xk.i)(wk), "cf", "cf_failed")
+         }))
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L388-L389` → after: `L831-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L831-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L831-L853) · [Before (L388-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L388-L389)

```diff
-       stopSteps(ZZ) {
-         this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${ZZ}: frames grow on demand from here`)
+       async afterAliasJoinFailed(kk, ek, Ck) {
+         var Xk;
+         let {
+           gameServerUnreachable: Sk,
+           joinFailure: Tk
+         } = ek;
+         return void 0 === Tk ? null : "refused" === Tk.at ? (this.deps.report("game_server_route", "cf_join_refused", Tk.code), null) : (this.deps.report("game_server_route", `cf_join_failed:${Tk.at}`, Tk.code), null !== Ck && this.deps.report("game_server_route", "cf_failed_sinc … [truncated]
+           route: "direct",
+           until: this.deps.now() + 36e5
+         }), null))
+       }
+       checksJoinsTo(kk) {
+         return (0, Xk.q)(kk) && "direct" !== this.heldRoute()
+       }
+       settle(kk) {
+         let {
+ ... (7 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L391` → after: `L855-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L855-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L855-L860) · [Before (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L391)

```diff
-       shedFor(ZZ) {
+       async check(kk) {
+         const ek = this.probeHost((0, Xk.i)(kk));
+         if ("none" !== (await this.probeHost(kk)).answer) return {
+           outcome: "direct_reachable",
+           cfMs: 0
+         };
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L393-L409` → after: `L862-L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L862-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L862-L873) · [Before (L393-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L393-L409)

```diff
-           shedding: fZ
-         } = this;
-         if (null === fZ) return;
-         this.pendingSince = null;
-         const QZ = this.call((() => fZ.shed(ZZ)), null);
-         if (this.stopped) return;
-         if (null === QZ) return void(CZ(ZZ) && this.stopSteps("nothing is left to shed"));
-         this.sheds++, this.shedCap = QZ, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
-         const aZ = "gcPressure" === ZZ ? ++this.gcSheds : this.sheds - this.gcSheds;
-         fZ.report(ZZ, aZ, this.details())
-       }
-       call(ZZ, fZ) {
-         if (this.stopped) return fZ;
-         try {
-           return ZZ()
-         } catch (QZ) {
- ... (1 more removed lines; see GitHub link above)
+           answer: Ck,
+           ms: Sk
+         } = await ek;
+         return "ours" !== Ck && "ipv6Refused" !== Ck ? {
+           outcome: "cf_unreachable",
+           cfMs: 0
+         } : "none" !== (await this.probeHost(kk)).answer ? {
+           outcome: "direct_reachable",
+           cfMs: Sk
+         } : {
+           outcome: "ipv6Refused" === Ck ? "blocked_ipv6" : "blocked",
+           cfMs: Sk
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L415-L416` → after: `L1127-L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR1127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L1127-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/171.js#L1127-L1128) · [Before (L415-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/171.js#L415-L416)

```diff
-       const fZ = (ZZ, fZ) => `${ZZ}/${(0,aZ.h)(fZ)}`;
-       return `memory ${(0,aZ.h)(ZZ.memoryBytes)} live ${(0,aZ.h)(ZZ.liveBytes)} peak ${(0,aZ.h)(ZZ.peakLiveBytes)} unused ${(0,aZ.h)(ZZ.unusedBytes)} ceiling ${(0,aZ.h)(ZZ.ceilingBytes)} MiB; grows upFront ${fZ(ZZ.grows.upFront,ZZ.grownBytes.upFront)} ahead ${fZ(ZZ.grows.ahead,ZZ … [truncated]
+       var ek, Ck;
+       return null !== (ek = null === (Ck = (0, Xk.q)(kk)) || void 0 === Ck ? void 0 : Ck.defaultListedVariation) && void 0 !== ek ? ek : kk
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/172.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/172.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049)

#### 1. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/172.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/172.js#L4-L6)

```diff
-   43544: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       getShaderKitDownloads: () => gZ
+   10385: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       b: () => wk,
+       e: () => Sk,
+       h: () => Tk
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L8-L20` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/172.js#L10-L13) · [Before (L8-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/172.js#L8-L20)

```diff
-     var aZ = QZ(10138);
-     const sZ = "low high ultra".split(" ");
- 
-     function GZ(ZZ, fZ) {
-       var QZ, aZ;
-       const sZ = null !== (QZ = null === (aZ = /^\/\/ ?(.*)$/m.exec(fZ)) || void 0 === aZ ? void 0 : aZ[1]) && void 0 !== QZ ? QZ : "";
-       return {
-         name: ZZ,
-         fileName: ZZ,
-         detail: /^[^.]*\.?/.exec(sZ)[0],
-         blob: () => new Blob([fZ], {
-           type: "text/plain"
-         })
+     var Xk = Ck(1152);
+     class Sk extends Error {
+       constructor(kk) {
+         super("The game server didn't answer in time"), this.leg = kk, this.name = "SeatRequestTimedOut"
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L23-L26` → after: `L16-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L16-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/172.js#L16-L64) · [Before (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/172.js#L23-L26)

```diff
- 
-     function pZ(ZZ) {
-       const fZ = sZ.indexOf(ZZ.fileName.replace(/^preset_|\.zip$/g, ""));
-       return -1 === fZ ? sZ.length : fZ
+     const Tk = new class {
+       constructor() {
+         this.count = 0, this.answers = 0, this.waiting = new Set
+       }
+       get answered() {
+         return this.answers
+       }
+       answer() {
+         this.answers++
+       }
+       add() {
+         this.count++;
+         for (const kk of this.waiting) kk()
+       }
+       remove() {
+         this.count--
+ ... (33 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L29-L30` → after: `L88-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/172.js#L88-L89) · [Before (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/172.js#L29-L30)

```diff
-     function yZ(ZZ, fZ) {
-       return ZZ.name.localeCompare(fZ.name)
+     function Vk(kk) {
+       return Math.floor(Sk * kk / Tk)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L34-L72` → after: `L93-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L93-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/172.js#L93-L97) · [Before (L34-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/172.js#L34-L72)

```diff
-       const fZ = new Map,
-         QZ = [];
-       for (const [aZ, pZ] of ZZ) {
-         var sZ;
-         const ZZ = aZ.indexOf("/");
-         if (-1 === ZZ) {
-           aZ.endsWith(".wgsl") && QZ.push(GZ(aZ, pZ));
-           continue
-         }
-         const yZ = aZ.slice(0, ZZ),
-           rZ = null !== (sZ = fZ.get(yZ)) && void 0 !== sZ ? sZ : new Map;
-         rZ.set(aZ.slice(ZZ + 1), pZ), fZ.set(yZ, rZ)
-       }
-       const rZ = [...fZ].map((ZZ => {
-           let [fZ, QZ] = ZZ;
-           return function(ZZ, fZ) {
- ... (23 more removed lines; see GitHub link above)
+       const ek = dk(kk);
+       let Ck = Xk.k.maxChunkHorizAddDistance,
+         Sk = Xk.k.maxChunkVertAddDistance;
+       if (uk(Ck + 1, Sk + 1) <= ek) return null;
+       for (; uk(Ck + 1, Sk + 1) > ek && (Ck > 0 || Sk > 0);) Ck > Sk ? Ck-- : Sk--;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L74-L76` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/172.js#L99-L100) · [Before (L74-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/172.js#L74-L76)

```diff
-         packs: rZ.filter((ZZ => !NZ(ZZ))).sort(((ZZ, fZ) => gZ(fZ) - gZ(ZZ) || yZ(ZZ, fZ))),
-         presets: rZ.filter(NZ).sort(((ZZ, fZ) => pZ(ZZ) - pZ(fZ) || yZ(ZZ, fZ))),
-         apiFiles: QZ
+         horizontal: Ck,
+         vertical: Sk
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L81-L82` → after: `L104-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L104-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/172.js#L104-L120) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/172.js#L81-L82)

```diff
-     function gZ() {
-       return rZ(new Map(NZ.keys().filter((ZZ => ZZ.startsWith("./"))).sort().map((ZZ => [ZZ.slice(2), NZ(ZZ)]))))
+     function dk(kk) {
+       return kk - Math.floor(kk / 6)
+     }
+ 
+     function uk(kk, ek) {
+       const Ck = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && ek >= 2 && kk >= 2.5,
+         Xk = Math.max(kk, ek);
+       let Sk = 0;
+       for (let Tk = -Xk; Tk <= Xk; Tk++)
+         for (let wk = -Xk; wk <= Xk; wk++)
+           for (let ik = -Xk; ik <= Xk; ik++) Kk(kk, ek, Tk, Ck && 1 === Math.abs(wk) ? 0 : wk, ik) && Sk++;
+       return Sk
+     }
+ 
+     function Kk(kk, ek, Ck, Xk, Sk) {
+       const Tk = Ck * Ck + Sk * Sk;
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L85` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/172.js#L123) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/172.js#L85)

```diff
-   10138: (ZZ, fZ, QZ) => {
+   42508: (kk, ek, Ck) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L87` → after: `L125-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L125-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/172.js#L125-L129) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/172.js#L87)

```diff
-       c: () => GZ
+       c: () => fk,
+       h: () => Rk,
+       j: () => Ak,
+       n: () => pk,
+       s: () => Kk
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L89-L95` → after: `L131-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L131-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/172.js#L131-L139) · [Before (L89-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/172.js#L89-L95)

```diff
-     const aZ = Array.from({
-       length: 256
-     }, ((ZZ, fZ) => {
-       let QZ = fZ;
-       for (let aZ = 0; aZ < 8; aZ++) QZ = 1 & QZ ? 3988292384 ^ QZ >>> 1 : QZ >>> 1;
-       return QZ >>> 0
-     }));
+     var Xk = Ck(42255),
+       Sk = Ck(42493);
+     const Tk = 64 * Xk.d,
+       wk = 40 * Xk.g,
+       ik = 36 * Xk.g,
+       Gk = 20 * Xk.g,
+       Vk = 2 * Xk.g,
+       Yk = 5 * Xk.g,
+       dk = 3 * Xk.g;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L98-L100` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/172.js#L142) · [Before (L98-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/172.js#L98-L100)

```diff
-       let fZ = 4294967295;
-       for (const QZ of ZZ) fZ = aZ[255 & (fZ ^ QZ)] ^ fZ >>> 8;
-       return (4294967295 ^ fZ) >>> 0
+       return "footprint" !== kk && "gcPressure" !== kk
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L104-L129` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/172.js#L146) · [Before (L104-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/172.js#L104-L129)

```diff
-       let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date;
-       const QZ = new TextEncoder,
-         aZ = {
-           time: (GZ = fZ).getHours() << 11 | GZ.getMinutes() << 5 | Math.floor(GZ.getSeconds() / 2),
-           date: Math.max(1980, GZ.getFullYear()) - 1980 << 9 | GZ.getMonth() + 1 << 5 | GZ.getDate()
-         };
-       var GZ;
-       const pZ = [],
-         yZ = [];
-       let rZ = 0;
-       for (const KZ of ZZ) {
-         const ZZ = QZ.encode(KZ.name),
-           fZ = QZ.encode(KZ.text),
-           GZ = sZ(fZ),
-           NZ = new DataView(new ArrayBuffer(30));
-         NZ.setUint32(0, 67324752, !0), NZ.setUint16(4, 20, !0), NZ.setUint16(6, 2048, !0), NZ.setUint16(8, 0, !0), NZ.setUint16(10, aZ.time, !0), NZ.setUint16(12, aZ.date, !0), NZ.setUint32(14, GZ, !0), NZ.setUint32(18, fZ.length, !0), NZ.setUint32(22, fZ.length, !0), NZ.setUint1 … [truncated]
- ... (10 more removed lines; see GitHub link above)
+       return uk(kk) ? "wasm memory was refused" : "gcPressure" === kk ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L131-L181` → after: `L148-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L148-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/172.js#L148-L152) · [Before (L131-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/172.js#L131-L181)

```diff
-   },
-   43553: (ZZ, fZ, QZ) => {
-     var aZ = {
-       "./bloxd-api.wgsl": 8329,
-       "./clouds/clouds.wgsl": 43558,
-       "./clouds/pack.json": 43564,
-       "./clouds/pack.wgsl": 43572,
-       "./crack/pack.json": 43574,
-       "./crack/pack.wgsl": 43583,
-       "./default/pack.json": 43592,
-       "./default/pack.wgsl": 8333,
-       "./dissolve/pack.json": 43598,
-       "./dissolve/pack.wgsl": 43602,
-       "./invert/pack.json": 43605,
-       "./invert/pack.wgsl": 43608,
-       "./preset_high/clouds.wgsl": 43617,
- ... (35 more removed lines; see GitHub link above)
+     const Qk = 2 * Xk.g,
+       Jk = 4 * Xk.g,
+       Pk = 35 * Xk.g + Qk + Jk,
+       xk = 6.5 * Xk.g,
+       ck = 132.5 * Xk.d;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L184-L185` → after: `L155-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/172.js#L155-L156) · [Before (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/172.js#L184-L185)

```diff
-       var fZ = GZ(ZZ);
-       return QZ(fZ)
+       const ek = xk + (0, Sk.q)(kk) + kk * ck;
+       return Math.ceil((2 * Pk + ek) / Tk) * Tk
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L189-L191` → after: `L169-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L169-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/172.js#L169-L397) · [Before (L189-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/172.js#L189-L191)

```diff
-       if (!QZ.o(aZ, ZZ)) {
-         var fZ = new Error("Cannot find module '" + ZZ + "'");
-         throw fZ.code = "MODULE_NOT_FOUND", fZ
+       return kk >= Sk.d ? yk : Uk
+     }
+     const lk = 2 * Tk;
+ 
+     function pk(kk, ek, Ck) {
+       return kk + ek + lk > Ck
+     }
+     const nk = {
+       now: () => performance.now(),
+       requestIdle: "function" === typeof requestIdleCallback ? kk => {
+         requestIdleCallback(kk)
+       } : null
+     };
+     class fk {
+       constructor(kk, ek, Ck) {
+         let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : nk;
+ ... (213 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L195-L329` → after: `L400-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L400-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/172.js#L400-L404) · [Before (L195-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/172.js#L195-L329)

```diff
-     sZ.keys = function() {
-       return Object.keys(aZ)
-     }, sZ.resolve = GZ, ZZ.exports = sZ, sZ.id = 43553
-   },
-   43558: ZZ => {
-     ZZ.exports = "// The clouds pack.wgsl's switches choose between: a flat layer, two layers,\n// or two joined by their sides into blocks, with smooth edges or not.\n\n// Where the sky's walks skip clear sky (skipShare), the cloud texture holds\n// each texel's density less CLO … [truncated]
-   },
-   43564: ZZ => {
-     ZZ.exports = '{ "apiVersion": 5, "name": "Clouds", "author": "Bloxd" }\n'
-   },
-   43572: ZZ => {
-     ZZ.exports = "// Clouds drift across the sky, and water can reflect them. The switches\n// choose how they look; clouds.wgsl draws them.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n#define SKY_CLOUDS                        // Clouds in the s … [truncated]
-   },
-   43574: ZZ => {
-     ZZ.exports = '{ "apiVersion": 5, "name": "Crack", "author": "Bloxd" }\n'
-   },
- ... (119 more removed lines; see GitHub link above)
+ 
+     function Zk(kk) {
+       const ek = (kk, ek) => `${kk}/${(0,Xk.j)(ek)}`;
+       return `memory ${(0,Xk.j)(kk.memoryBytes)} live ${(0,Xk.j)(kk.liveBytes)} peak ${(0,Xk.j)(kk.peakLiveBytes)} unused ${(0,Xk.j)(kk.unusedBytes)} ceiling ${(0,Xk.j)(kk.ceilingBytes)} MiB; grows upFront ${ek(kk.grows.upFront,kk.grownBytes.upFront)} ahead ${ek(kk.grows.ahead,kk … [truncated]
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/173.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/173.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L4-L75` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/173.js#L4-L6) · [Before (L4-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/173.js#L4-L75)

```diff
-   42852: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => rZ,
-       d: () => uZ,
-       h: () => gZ,
-       i: () => yZ,
-       l: () => IZ,
-       o: () => vZ,
-       p: () => pZ,
-       s: () => KZ
-     });
-     var aZ = QZ(7364);
-     let sZ = !1;
-     const GZ = new Set;
- 
-     function pZ(ZZ) {
- ... (56 more removed lines; see GitHub link above)
+   43719: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       getShaderKitDownloads: () => Yk
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L77-L82` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/173.js#L8-L9) · [Before (L77-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/173.js#L77-L82)

```diff
-     let aZ = !1;
-     const sZ = [];
- 
-     function GZ() {
-       return aZ
-     }
+     var Xk = Ck(10398);
+     const Sk = "low high ultra".split(" ");
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L84-L130` → after: `L11-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L11-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/173.js#L11-L19) · [Before (L84-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/173.js#L84-L130)

```diff
-     function pZ(ZZ) {
-       if (aZ === ZZ) return !1;
-       aZ = ZZ;
-       for (const fZ of sZ) fZ();
-       return !0
-     }
- 
-     function yZ(ZZ) {
-       sZ.push(ZZ)
-     }
-   },
-   43390: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => aZ
-     });
-     class aZ {
- ... (31 more removed lines; see GitHub link above)
+     function Tk(kk, ek) {
+       var Ck, Xk;
+       const Sk = null !== (Ck = null === (Xk = /^\/\/ ?(.*)$/m.exec(ek)) || void 0 === Xk ? void 0 : Xk[1]) && void 0 !== Ck ? Ck : "";
+       return {
+         name: kk,
+         fileName: kk,
+         detail: /^[^.]*\.?/.exec(Sk)[0],
+         blob: () => new Blob([ek], {
+           type: "text/plain"
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L142` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/173.js#L25-L26) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/173.js#L142)

```diff
-       return ZZ < 15 ? "<15" : ZZ < 30 ? "15-30" : ZZ < 50 ? "30-50" : "50+"
+       const ek = Sk.indexOf(kk.fileName.replace(/^preset_|\.zip$/g, ""));
+       return -1 === ek ? Sk.length : ek
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L145-L146` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/173.js#L29-L30) · [Before (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/173.js#L145-L146)

```diff
-     function GZ(ZZ) {
-       return Math.round(10 * ZZ) / 10
+     function ik(kk, ek) {
+       return kk.name.localeCompare(ek.name)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L156-L164` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/173.js#L34-L36) · [Before (L156-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/173.js#L156-L164)

```diff
-       if ("error" === ZZ.type) {
-         const {
-           error: fZ,
-           filename: QZ
-         } = ZZ;
-         return fZ instanceof Error && (QZ.startsWith(window.location.origin) || QZ.startsWith("wasm://"))
-       }
-       const fZ = ZZ.reason;
-       if (fZ instanceof Error) {
+       const ek = new Map,
+         Ck = [];
+       for (const [Xk, wk] of kk) {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L166-L290` → after: `L38-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L38-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/173.js#L38-L41) · [Before (L166-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/173.js#L166-L290)

```diff
-         const ZZ = `${fZ.name}: ${fZ.message}`;
-         return !(0, aZ.s)(null !== (QZ = fZ.stack) && void 0 !== QZ ? QZ : "") && !(0, aZ.l)(ZZ) && !(0, aZ.p)(ZZ)
-       }
-       return "string" === typeof fZ && !(0, aZ.l)(fZ)
-     }
-   },
-   43375: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => XZ
-     });
-     var aZ = QZ(20),
-       sZ = QZ(2671),
-       GZ = QZ(42760),
-       pZ = QZ(23),
-       yZ = QZ(2126),
-       rZ = QZ(43380),
- ... (109 more removed lines; see GitHub link above)
+         const kk = Xk.indexOf("/");
+         if (-1 === kk) {
+           Xk.endsWith(".wgsl") && Ck.push(Tk(Xk, wk));
+           continue
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L292-L370` → after: `L43-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L43-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/173.js#L43-L67) · [Before (L292-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/173.js#L292-L370)

```diff
-       }
-       keyUp(ZZ) {
-         const fZ = this.source.now();
-         this.release(ZZ, fZ) && this.updateActionBits(fZ)
-       }
-       setMouseButtons(ZZ, fZ, QZ) {
-         const aZ = ZZ ^ this.mouseButtons;
-         if (0 === aZ) return;
-         const sZ = aZ & ZZ;
-         this.gameButtons = this.gameButtons & ~sZ & ZZ | (QZ ? sZ : 0), this.mouseButtons = ZZ, this.mouseShortcut = fZ;
-         for (const [GZ, pZ] of cZ) 0 !== (aZ & GZ) && (0 === (ZZ & GZ) ? this.keyUp((0, zZ.d)(pZ)) : !this.typing && this.source.isInPlay() && this.keyDown(pZ, fZ))
-       }
-       reconcile() {
-         const ZZ = this.playStateChangedAtMs,
-           fZ = this.typingTarget;
-         if (this.updateTyping(function(ZZ) {
- ... (63 more removed lines; see GitHub link above)
+         const ik = Xk.slice(0, kk),
+           Gk = null !== (Sk = ek.get(ik)) && void 0 !== Sk ? Sk : new Map;
+         Gk.set(Xk.slice(kk + 1), wk), ek.set(ik, Gk)
+       }
+       const Gk = [...ek].map((kk => {
+           let [ek, Ck] = kk;
+           return function(kk, ek) {
+             var Ck;
+             const Sk = ek.get("pack.json");
+             return {
+               name: Sk && null !== (Ck = JSON.parse(Sk).name) && void 0 !== Ck ? Ck : kk,
+               fileName: `${kk}.zip`,
+               detail: [...ek.keys()].join(", "),
+               blob: () => {
+                 const Ck = (0, Xk.d)([...ek].map((ek => {
+                   let [Ck, Xk] = ek;
+ ... (9 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L372-L388` → after: `L69-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L69-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/173.js#L69-L76) · [Before (L372-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/173.js#L372-L388)

```diff
-           }
-           return {
-             bound: QZ,
-             actionBits: aZ
-           }
-         }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
-       }
-       updateTyping(ZZ) {
-         this.typingTarget = ZZ, this.setTyping(this.source.isTyping(ZZ))
-       }
-       setTyping(ZZ) {
-         ZZ && !this.typing ? (this.typing = !0, this.releaseAll()) : !ZZ && this.typing && this.playStateChanged(), this.typing = ZZ
-       }
-       emit(ZZ, fZ, QZ, aZ, sZ, GZ) {
-         const pZ = zZ.c[ZZ];
-         this.lastRecordMs = Math.max(this.lastRecordMs, GZ);
- ... (1 more removed lines; see GitHub link above)
+           }(ek, Ck)
+         })),
+         Vk = kk => /^preset_/.test(kk.fileName),
+         Yk = kk => Number(/^default\.zip$/.test(kk.fileName));
+       return {
+         packs: Gk.filter((kk => !Vk(kk))).sort(((kk, ek) => Yk(ek) - Yk(kk) || ik(kk, ek))),
+         presets: Gk.filter(Vk).sort(((kk, ek) => wk(kk) - wk(ek) || ik(kk, ek))),
+         apiFiles: Ck
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L391-L404` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/173.js#L79) · [Before (L391-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/173.js#L391-L404)

```diff
- 
-     function AZ(ZZ) {
-       var fZ;
-       return null !== (fZ = ZZ.composedPath()[0]) && void 0 !== fZ ? fZ : ZZ.target
-     }
- 
-     function WZ(ZZ, fZ) {
-       return ZZ.push(fZ), () => {
-         const QZ = ZZ.indexOf(fZ); - 1 !== QZ && ZZ.splice(QZ, 1)
-       }
-     }
-     const SZ = "replayInput",
-       LZ = new Set([...vZ.C, ...vZ.j].filter((ZZ => "replayViewerOpen" !== ZZ && "toggleFreeCam" !== ZZ)));
-     let eZ = null;
+     const Vk = Ck(43724);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L407-L429` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/173.js#L82) · [Before (L407-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/173.js#L407-L429)

```diff
-       var ZZ;
-       return (null !== (ZZ = sZ.c.get("customButtons")) && void 0 !== ZZ ? ZZ : []).filter(gZ.h).map((ZZ => ZZ.keycode))
-     }
- 
-     function XZ() {
-       return null === eZ && "0" !== String(uZ.j.getItem(SZ)) && (eZ = new bZ({
-         isInPlay: () => "inGame" === aZ.e.get("gameState") && !(0, yZ.o)() && !(0, GZ.d)() && !(0, KZ.c)(),
-         isTyping: NZ.d,
-         getBindings: () => ({
-           ...vZ.s,
-           customButtons: MZ(),
-           pageKeys: (0, rZ.f)()
-         }),
-         ignoredActions: LZ,
-         onBindingsChanged: ZZ => {
-           pZ.l.subscribe("customBindingsChanged", ZZ), sZ.c.subscribe("customButtons", ZZ), sZ.c.subscribeReset(ZZ), (0, rZ.h)(ZZ)
- ... (7 more removed lines; see GitHub link above)
+       return Gk(new Map(Vk.keys().filter((kk => kk.startsWith("./"))).sort().map((kk => [kk.slice(2), Vk(kk)]))))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L432` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/173.js#L85) · [Before (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/173.js#L432)

```diff
-   42858: (ZZ, fZ, QZ) => {
+   10398: (kk, ek, Ck) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L434-L439` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/173.js#L87) · [Before (L434-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/173.js#L434-L439)

```diff
-       b: () => pZ,
-       f: () => uZ,
-       j: () => sZ,
-       k: () => yZ,
-       o: () => NZ,
-       q: () => CZ
+       d: () => Tk
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L441-L444` → after: `L89-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L89-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/173.js#L89-L95) · [Before (L441-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/173.js#L441-L444)

```diff
-     var aZ = QZ(42863);
-     const sZ = "data-camera-fade",
-       GZ = "data-catches-game-presses",
-       pZ = "data-camera-fade-layer";
+     const Xk = Array.from({
+       length: 256
+     }, ((kk, ek) => {
+       let Ck = ek;
+       for (let Xk = 0; Xk < 8; Xk++) Ck = 1 & Ck ? 3988292384 ^ Ck >>> 1 : Ck >>> 1;
+       return Ck >>> 0
+     }));
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L447-L567` → after: `L98-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L98-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/173.js#L98-L100) · [Before (L447-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/173.js#L447-L567)

```diff
-       return ZZ instanceof Element && ZZ.hasAttribute(GZ)
-     }
-     let rZ = null;
- 
-     function NZ(ZZ) {
-       rZ = ZZ
-     }
- 
-     function gZ() {
-       const ZZ = document.createElement("div"),
-         {
-           style: fZ
-         } = ZZ;
-       return fZ.position = "absolute", fZ.left = "0", fZ.right = "0", fZ.pointerEvents = "none", ZZ
-     }
- 
- ... (105 more removed lines; see GitHub link above)
+       let ek = 4294967295;
+       for (const Ck of kk) ek = Xk[255 & (ek ^ Ck)] ^ ek >>> 8;
+       return (4294967295 ^ ek) >>> 0
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L572-L583` → after: `L111-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L111-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/173.js#L111-L129) · [Before (L572-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/173.js#L572-L583)

```diff
-       return aZ.set(ZZ, (null !== (fZ = aZ.get(ZZ)) && void 0 !== fZ ? fZ : 0) + 1), GZ(), () => {
-         const fZ = aZ.get(ZZ) - 1;
-         0 === fZ ? aZ.delete(ZZ) : aZ.set(ZZ, fZ), GZ()
-       }
-     }
- 
-     function yZ() {
-       return [...aZ.keys()]
-     }
- 
-     function rZ(ZZ) {
-       sZ.push(ZZ)
+       const wk = [],
+         ik = [];
+       let Gk = 0;
+       for (const Kk of kk) {
+         const kk = Ck.encode(Kk.name),
+           ek = Ck.encode(Kk.text),
+           Tk = Sk(ek),
+           Vk = new DataView(new ArrayBuffer(30));
+         Vk.setUint32(0, 67324752, !0), Vk.setUint16(4, 20, !0), Vk.setUint16(6, 2048, !0), Vk.setUint16(8, 0, !0), Vk.setUint16(10, Xk.time, !0), Vk.setUint16(12, Xk.date, !0), Vk.setUint32(14, Tk, !0), Vk.setUint32(18, ek.length, !0), Vk.setUint32(22, ek.length, !0), Vk.setUint1 … [truncated]
+         const Yk = new DataView(new ArrayBuffer(46));
+         Yk.setUint32(0, 33639248, !0), Yk.setUint16(4, 20, !0), Yk.setUint16(6, 20, !0), Yk.setUint16(8, 2048, !0), Yk.setUint16(10, 0, !0), Yk.setUint16(12, Xk.time, !0), Yk.setUint16(14, Xk.date, !0), Yk.setUint32(16, Tk, !0), Yk.setUint32(20, ek.length, !0), Yk.setUint32(24, e … [truncated]
+       }
+       const Vk = ik.reduce(((kk, ek) => kk + ek.length), 0),
+         Yk = new DataView(new ArrayBuffer(22));
+       Yk.setUint32(0, 101010256, !0), Yk.setUint16(8, kk.length, !0), Yk.setUint16(10, kk.length, !0), Yk.setUint32(12, Vk, !0), Yk.setUint32(16, Gk, !0);
+       const dk = new Uint8Array(Gk + Vk + 22);
+ ... (3 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L586-L601` → after: `L132-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L132-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/173.js#L132-L180) · [Before (L586-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/173.js#L586-L601)

```diff
-   43382: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => uZ,
-       f: () => qZ,
-       i: () => zZ,
-       j: () => gZ,
-       n: () => vZ,
-       r: () => CZ,
-       u: () => NZ,
-       w: () => KZ,
-       z: () => IZ
-     });
-     var aZ = QZ(42048);
-     const sZ = {
-       memoryBytes: () => 0,
-       busy: () => !1
+   43724: (kk, ek, Ck) => {
+     var Xk = {
+       "./bloxd-api.wgsl": 8544,
+       "./clouds/clouds.wgsl": 43726,
+       "./clouds/pack.json": 43731,
+       "./clouds/pack.wgsl": 43738,
+       "./crack/pack.json": 43747,
+       "./crack/pack.wgsl": 43756,
+       "./default/pack.json": 43764,
+       "./default/pack.wgsl": 8562,
+       "./dissolve/pack.json": 43771,
+       "./dissolve/pack.wgsl": 43777,
+       "./invert/pack.json": 43783,
+       "./invert/pack.wgsl": 43786,
+       "./preset_high/clouds.wgsl": 43788,
+       "./preset_high/common.wgsl": 43796,
+ ... (33 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L617-L621` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/173.js#L184-L185) · [Before (L617-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/173.js#L617-L621)

```diff
-       pZ = ZZ, rZ = null === ZZ ? sZ : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sZ
-     }
- 
-     function CZ() {
-       return pZ
+       var ek = Tk(kk);
+       return Ck(ek)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L625-L641` → after: `L189-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L189-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/173.js#L189-L191) · [Before (L625-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/173.js#L625-L641)

```diff
-       yZ = ZZ
-     }
- 
-     function vZ() {
-       return yZ
-     }
- 
-     function uZ() {
-       var ZZ, fZ;
-       return !0 === (null === (ZZ = pZ) || void 0 === ZZ || null === (fZ = ZZ.currentViewer) || void 0 === fZ ? void 0 : fZ.inPlayback)
-     }
- 
-     function qZ(ZZ, fZ, QZ) {
-       let sZ = "off";
-       return !0 === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.recording) ? sZ = "rec" : fZ ? sZ = "busy" : !0 === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.clipping) && (sZ = "clip"), "off" === sZ && 0 === QZ ? null : {
-         recState: sZ,
- ... (1 more removed lines; see GitHub link above)
+       if (!Ck.o(Xk, kk)) {
+         var ek = new Error("Cannot find module '" + kk + "'");
+         throw ek.code = "MODULE_NOT_FOUND", ek
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L644-L648` → after: `L195-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L195-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/173.js#L195-L197) · [Before (L644-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/173.js#L644-L648)

```diff
- 
-     function zZ() {
-       var ZZ, fZ;
-       return qZ(null !== (ZZ = null === (fZ = pZ) || void 0 === fZ ? void 0 : fZ.recorder.current) && void 0 !== ZZ ? ZZ : null, rZ.busy(), rZ.memoryBytes())
-     }
+     Sk.keys = function() {
+       return Object.keys(Xk)
+     }, Sk.resolve = Tk, kk.exports = Sk, Sk.id = 43724
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L650-L661` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/173.js#L199-L200) · [Before (L650-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/173.js#L650-L661)

```diff
-   42048: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => aZ,
-       f: () => sZ,
-       h: () => GZ
-     });
-     const aZ = 1024,
-       sZ = 1024 * aZ;
- 
-     function GZ(ZZ) {
-       return (ZZ / sZ).toFixed(1)
-     }
+   43726: kk => {
+     kk.exports = "// The clouds pack.wgsl's switches choose between: a flat layer, two layers,\n// or two joined by their sides into blocks, with smooth edges or not.\n\n// Where the sky's walks skip clear sky (skipShare), the cloud texture holds\n// each texel's density less CLO … [truncated]
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L663-L683` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/173.js#L202-L203) · [Before (L663-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/173.js#L663-L683)

```diff
-   10155: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => aZ,
-       i: () => GZ,
-       l: () => sZ,
-       p: () => pZ,
-       t: () => rZ,
-       u: () => yZ
-     });
-     const aZ = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
-       sZ = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
-       GZ = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
-       pZ = 3;
- 
-     function yZ(ZZ) {
-       return void 0 === ZZ ? -1 : sZ.indexOf(ZZ)
- ... (5 more removed lines; see GitHub link above)
+   43731: kk => {
+     kk.exports = '{ "apiVersion": 5, "name": "Clouds", "author": "Bloxd" }\n'
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L685-L714` → after: `L205-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L205-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/173.js#L205-L329) · [Before (L685-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/173.js#L685-L714)

```diff
-   10163: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => aZ,
-       d: () => GZ,
-       h: () => yZ,
-       k: () => NZ
-     });
-     const aZ = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((ZZ => `Key${ZZ}`)), ...Array.from({
-         length: 10
-       }, ((ZZ, fZ) => `Digit${fZ}`)), ...Array.from({
-         length: 12
-       }, ((ZZ, fZ) => `F${fZ+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
-         length: 10
-       }, ((ZZ, fZ) => `Numpad${fZ}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
-       sZ = new Map(aZ.map(((ZZ, fZ) => [ZZ, fZ])));
- 
- ... (14 more removed lines; see GitHub link above)
+   43738: kk => {
+     kk.exports = "// Clouds drift across the sky, and water can reflect them. The switches\n// choose how they look; clouds.wgsl draws them.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n#define SKY_CLOUDS                        // Clouds in the s … [truncated]
+   },
+   43747: kk => {
+     kk.exports = '{ "apiVersion": 5, "name": "Crack", "author": "Bloxd" }\n'
+   },
+   43756: kk => {
+     kk.exports = "// Blocks randomly crack along edges in textures, mostly near the camera.\n\nconst MIN_DARKEN = 0.2;     // The least a block's cracks darken; 0 is none.\nconst MAX_DARKEN = 0.8;     // The most a block's cracks darken; 1 is black.\nconst MIN_THRESHOLD = 0.01; / … [truncated]
+   },
+   43764: kk => {
+     kk.exports = '{ "apiVersion": 5, "name": "Default", "author": "Bloxd" }\n'
+   },
+   43771: kk => {
+     kk.exports = '{ "apiVersion": 5, "name": "Dissolve", "author": "Bloxd" }\n'
+   },
+   43777: kk => {
+ ... (109 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/174.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/174.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390)

#### 1. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L4-L6` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/174.js#L4-L13) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/174.js#L4-L6)

```diff
-   44382: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       default: () => hf
+   43027: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       d: () => Gk,
+       h: () => Jk,
+       i: () => Yk,
+       k: () => ik,
+       m: () => dk,
+       p: () => Qk,
+       r: () => wk,
+       v: () => Kk
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L8-L59` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/174.js#L15-L17) · [Before (L8-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/174.js#L8-L59)

```diff
-     QZ(8472), QZ(10169), QZ(10175);
-     var aZ = QZ(74),
-       sZ = QZ(1509),
-       GZ = QZ(8399),
-       pZ = QZ(1829),
-       yZ = QZ(1923),
-       rZ = QZ(1970),
-       NZ = QZ(1909),
-       gZ = QZ(1994),
-       IZ = QZ(10207),
-       CZ = QZ(10212),
-       KZ = QZ(7784),
-       vZ = QZ(10230),
-       uZ = QZ(1581),
-       qZ = QZ(1791),
-       zZ = QZ(1422),
- ... (36 more removed lines; see GitHub link above)
+     var Xk = Ck(7623);
+     let Sk = !1;
+     const Tk = new Set;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L62-L77` → after: `L20-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L20-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/174.js#L20-L23) · [Before (L62-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/174.js#L62-L77)

```diff
-       let {
-         names: fZ,
-         assets: QZ,
-         picked: aZ,
-         onPick: sZ
-       } = ZZ;
-       const GZ = (0, AZ.c)();
-       return (0, LZ.jsx)("div", {
-         className: "CreatorProductIconGrid",
-         children: (GZ ? fZ : fZ.slice(0, eZ)).map((ZZ => (0, LZ.jsx)(MZ, {
-           name: ZZ,
-           assets: QZ,
-           picked: ZZ === aZ,
-           onPick: sZ
-         }, ZZ)))
-       })
+       if (kk !== Sk) {
+         Sk = kk;
+         for (const kk of Tk) kk()
+       }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L81-L128` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/174.js#L27-L29) · [Before (L81-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/174.js#L81-L128)

```diff
-       let {
-         picked: fZ,
-         assets: QZ,
-         onPick: GZ
-       } = ZZ;
-       const {
-         t: pZ
-       } = (0, sZ.J)(), [yZ, rZ] = (0, aZ.useState)((() => (0, JZ.m)(fZ) ? "symbols" : "items")), [NZ, gZ] = (0, aZ.useState)(""), IZ = (0, SZ.m)(NZ), CZ = "" !== IZ, {
-         shown: KZ,
-         total: vZ
-       } = (0, aZ.useMemo)((() => (0, SZ.d)(yZ, IZ)), [yZ, IZ]), uZ = (0, aZ.useMemo)((() => [{
-         value: "items",
-         label: pZ("creatorMonetise:iconKind_items")
-       }, {
-         value: "symbols",
-         label: pZ("creatorMonetise:iconKind_symbols")
- ... (32 more removed lines; see GitHub link above)
+       return Tk.add(kk), () => {
+         Tk.delete(kk)
+       }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L137-L166` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/174.js#L32-L33) · [Before (L137-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/174.js#L137-L166)

```diff
-     function kZ(ZZ) {
-       let {
-         code: fZ
-       } = ZZ;
-       const {
-         t: QZ
-       } = (0, sZ.J)(), [GZ, yZ] = (0, UZ.l)(), rZ = (0, aZ.useRef)(null), NZ = QZ(GZ ? "general:copied" : "general:copy");
-       return (0, LZ.jsxs)("div", {
-         className: "CodeSnippet",
-         children: [(0, LZ.jsx)("pre", {
-           ref: rZ,
-           className: "CodeSnippetText",
-           children: fZ
-         }), (0, LZ.jsx)("button", {
-           type: "button",
-           className: nZ()("CodeSnippetCopy", {
- ... (14 more removed lines; see GitHub link above)
+     function Gk() {
+       return Sk
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L168-L180` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/174.js#L35) · [Before (L168-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/174.js#L168-L180)

```diff
-     var VZ = QZ(10172);
-     const DZ = {
-       product: {
-         promptMethod: "api.promptProductPurchase",
-         callback: "onPlayerProductPurchased = (playerId, productId, promptId, isTest) => {",
-         idParam: "productId"
-       },
-       membership: {
-         promptMethod: "api.promptMembershipPurchase",
-         callback: "onPlayerMembershipChanged = (playerId, membershipId, isActive, isTest) => {",
-         idParam: "membershipId"
-       }
-     };
+     const Vk = new Set;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L182-L189` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/174.js#L37-L38) · [Before (L182-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/174.js#L182-L189)

```diff
-     function YZ(ZZ, fZ, QZ) {
-       const aZ = JSON.stringify(fZ),
-         {
-           promptMethod: sZ,
-           callback: GZ,
-           idParam: pZ
-         } = DZ[ZZ];
-       return [`// ${QZ.prompt}`, `// ${sZ}(playerId, ${aZ})`, "", GZ, `\tif (${pZ} === ${aZ}) {`, `\t\t// ${QZ.grant}`, "\t}", "}"].join("\n")
+     function Yk() {
+       for (const kk of Vk) kk()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L193-L218` → after: `L42-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L42-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/174.js#L42-L44) · [Before (L193-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/174.js#L193-L218)

```diff
-       let {
-         kind: fZ,
-         sku: QZ
-       } = ZZ;
-       const {
-         t: aZ
-       } = (0, sZ.J)();
-       return (0, LZ.jsxs)(LZ.Fragment, {
-         children: [(0, LZ.jsx)(kZ, {
-           code: YZ(fZ, QZ, {
-             prompt: aZ(`creatorMonetise:codePrompt_${fZ}`),
-             grant: aZ(`creatorMonetise:codeGrant_${fZ}`)
-           })
-         }), (0, LZ.jsxs)("a", {
-           className: "StudioMonetiseLink StudioMonetiseArrowLink",
-           href: VZ.j,
- ... (10 more removed lines; see GitHub link above)
+       return Vk.add(kk), () => {
+         Vk.delete(kk)
+       }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L220-L221` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/174.js#L46) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/174.js#L220-L221)

```diff
-     var FZ = QZ(10440),
-       TZ = QZ(10415);
+     let uk = null;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L224-L356` → after: `L49-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L49-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/174.js#L49-L81) · [Before (L224-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/174.js#L224-L356)

```diff
-       let {
-         kind: fZ,
-         product: QZ,
-         statusAction: GZ,
-         form: yZ,
-         assets: rZ,
-         skuFollowsName: gZ,
-         iconFollowsName: IZ,
-         showCode: CZ,
-         problemOf: KZ,
-         update: uZ,
-         showProblem: qZ,
-         onSkuTyped: zZ,
-         onPickIcon: hZ
-       } = ZZ;
-       const {
- ... (117 more removed lines; see GitHub link above)
+       uk = kk
+     }
+ 
+     function Qk() {
+       null !== uk ? uk() : console.warn("Chat button tapped with no chat box mounted")
+     }
+ 
+     function Jk() {
+       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
+       return Sk || (0, Xk.j)(kk)
+     }
+   },
+   13649: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       d: () => wk,
+       h: () => Tk
+ ... (17 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L360-L390` → after: `L85-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L85-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/174.js#L85-L130) · [Before (L360-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/174.js#L360-L390)

```diff
-       let {
-         kind: fZ,
-         price: QZ,
-         locked: aZ,
-         problem: GZ,
-         onChange: pZ,
-         onBlur: yZ
-       } = ZZ;
-       const {
-         t: rZ
-       } = (0, sZ.J)();
-       return (0, LZ.jsx)(tZ.c, {
-         label: rZ(`creatorMonetise:priceLabel_${fZ}`),
-         caption: rZ(aZ ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${fZ}`, EZ.i),
-         problem: GZ,
-         children: (0, LZ.jsxs)("div", {
- ... (15 more removed lines; see GitHub link above)
+       if (Xk === kk) return !1;
+       Xk = kk;
+       for (const ek of Sk) ek();
+       return !0
+     }
+ 
+     function ik(kk) {
+       Sk.push(kk)
+     }
+   },
+   43567: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       c: () => Xk
+     });
+     class Xk {
+       constructor(kk) {
+ ... (30 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L392` → after: `L132-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L132-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/174.js#L132-L138) · [Before (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/174.js#L392)

```diff
-       })
+       }
+       getTags() {
+         return null === this.minWindowAvg ? null : {
+           fps_min_bucket: Sk(this.minWindowAvg),
+           fps_avg_bucket: Sk(this.sampleSum / this.sampleCount)
+         }
+       }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L399-L414` → after: `L142-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L142-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/174.js#L142-L218) · [Before (L399-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/174.js#L399-L414)

```diff
-       let {
-         kind: fZ,
-         game: QZ,
-         product: GZ,
-         assets: pZ,
-         onSaved: yZ,
-         close: rZ
-       } = ZZ;
-       const {
-         t: gZ
-       } = (0, sZ.J)(), {
-         userContext: IZ
-       } = (0, zZ.d)(), CZ = null === GZ, [KZ, vZ] = (0, aZ.useState)((() => null === GZ ? (0, EZ.F)(fZ) : (0, EZ.e)(GZ))), [uZ, oZ] = (0, aZ.useState)(new Set), [nZ, JZ] = (0, aZ.useState)(!1), [cZ, bZ] = (0, aZ.useState)(!1), [AZ, WZ] = (0, aZ.useState)(!1), [eZ, MZ] = (0, aZ.us … [truncated]
-       (0, aZ.useEffect)((() => {
-         if (CZ) return (0, hZ.i)((() => {
-           (0, SZ.g)()
+       return kk < 15 ? "<15" : kk < 30 ? "15-30" : kk < 50 ? "30-50" : "50+"
+     }
+ 
+     function Tk(kk) {
+       return Math.round(10 * kk) / 10
+     }
+   },
+   43539: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       d: () => Sk
+     });
+     var Xk = Ck(1681);
+ 
+     function Sk(kk) {
+       if ("error" === kk.type) {
+         const {
+ ... (61 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L416-L499` → after: `L220-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L220-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/174.js#L220-L246) · [Before (L416-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/174.js#L416-L499)

```diff
-       }), [CZ]);
-       const PZ = (0, EZ.l)(fZ, KZ, CZ ? QZ.products : null),
-         UZ = Object.keys(PZ).length > 0,
-         kZ = (0, EZ.A)(GZ, KZ),
-         VZ = ZZ => {
-           HZ(null), vZ((fZ => ({
-             ...fZ,
-             ...ZZ
-           })))
-         },
-         DZ = ZZ => {
-           yZ(ZZ), rZ()
-         },
-         YZ = ZZ => {
-           tZ(!0), HZ(null), (0, wZ.p)(IZ, {
-             schematicId: QZ.schematicId,
- ... (68 more removed lines; see GitHub link above)
+       }
+       onKey(kk) {
+         return nk(this.keyListeners, kk)
+       }
+       onUnboundKey(kk) {
+         return this.onKey(((ek, Ck, Xk, Sk, Tk, wk) => {
+           Ck && Sk && !Xk && kk(ek, wk)
+         }))
+       }
+       onActions(kk) {
+         return nk(this.actionsListeners, kk)
+       }
+       onPointerLock(kk) {
+         return nk(this.pointerLockListeners, kk)
+       }
+       getActionBits() {
+ ... (11 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L501-L511` → after: `L248-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L248-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/174.js#L248-L264) · [Before (L501-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/174.js#L501-L511)

```diff
-       }) : (0, LZ.jsxs)(qZ.f, {
-         close: rZ,
-         className: "CreatorProductEditor",
-         title: cZ ? "creatorMonetise:iconTitle" : BZ,
-         padStartsOn: "content",
-         confirm: cZ ? void 0 : {
-           text: "creatorMonetise:sendForReview",
-           disabled: kZ || XZ,
-           loading: XZ,
-           onClick: () => {
-             UZ ? oZ(new Set(Object.keys(PZ))) : YZ((0, EZ.n)(KZ))
+         return !1
+       }
+       listen(kk, ek) {
+         this.doc = ek, this.typingTarget = ek.activeElement, this.typing = this.source.isTyping(ek.activeElement), this.pointerLocked = null !== ek.pointerLockElement;
+         const Ck = {
+           capture: !0,
+           passive: !0
+         };
+         kk.addEventListener("keydown", (kk => {
+           this.updateTyping(pk(kk)), kk.isComposing || this.typing || this.keyDown(kk.code, kk.altKey || kk.ctrlKey || kk.metaKey)
+         }), Ck), kk.addEventListener("keyup", (kk => {
+           this.typing || ("MetaLeft" === kk.code || "MetaRight" === kk.code ? this.releaseAll() : this.keyUp((0, xk.g)(kk.code)))
+         }), Ck);
+         const Xk = kk => {
+           if ("pointerdown" === kk.type ? this.pointersDown.set(kk.pointerId, this.source.now()) : "pointerup" === kk.type && this.pointersDown.delete(kk.pointerId), "mouse" === kk.pointerType && kk.isTrusted) {
+             const ek = ("pointerdown" === kk.type || 0 !== this.gameButtons) && this.source.isOnGame(pk(kk));
+ ... (1 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L513-L517` → after: `L266-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L266-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/174.js#L266-L282) · [Before (L513-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/174.js#L513-L517)

```diff
-         },
-         cancel: cZ ? {
-           text: "general:back",
-           onClick: () => {
-             bZ(!1)
+         };
+         kk.addEventListener("pointerdown", Xk, Ck), kk.addEventListener("pointermove", Xk, Ck), kk.addEventListener("pointerup", Xk, Ck), kk.addEventListener("pointercancel", (kk => {
+           this.pointersDown.delete(kk.pointerId)
+         }), Ck), kk.addEventListener("focusin", (kk => {
+           this.updateTyping(pk(kk))
+         }), Ck), kk.addEventListener("focusout", (kk => {
+           this.updateTyping(kk.relatedTarget)
+         }), Ck), kk.addEventListener("blur", (ek => {
+           ek.target === kk && this.releaseAll()
+         }), Ck), ek.addEventListener("visibilitychange", (() => {
+           ek.hidden && this.releaseAll()
+         })), ek.addEventListener("pointerlockchange", (() => {
+           const kk = null !== ek.pointerLockElement;
+           if (kk !== this.pointerLocked) {
+             this.pointerLocked = kk;
+             const ek = this.source.now();
+ ... (1 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L519-L530` → after: `L284-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L284-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/174.js#L284-L350) · [Before (L519-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/174.js#L519-L530)

```diff
-         } : {
-           text: "general:cancel",
-           onClick: rZ
-         },
-         footer: mZ,
-         children: [cZ && (0, LZ.jsx)(dZ, {
-           picked: KZ.icon,
-           assets: pZ,
-           onPick: ZZ => {
-             VZ({
-               icon: ZZ
-             }), WZ(!0), bZ(!1)
+         }))
+       }
+       keyDown(kk, ek) {
+         const Ck = (0, xk.g)(kk);
+         if (0 === this.held[Ck]) {
+           const kk = this.source.now();
+           this.press(Ck, ek, kk) && this.updateActionBits(kk)
+         }
+       }
+       keyUp(kk) {
+         const ek = this.source.now();
+         this.release(kk, ek) && this.updateActionBits(ek)
+       }
+       setMouseButtons(kk, ek, Ck) {
+         const Xk = kk ^ this.mouseButtons;
+         if (0 === Xk) return;
+ ... (51 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L532-L554` → after: `L352-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L352-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/174.js#L352-L375) · [Before (L532-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/174.js#L532-L554)

```diff
-         }), !cZ && (0, LZ.jsx)(RZ, {
-           kind: fZ,
-           product: GZ,
-           statusAction: jZ,
-           form: KZ,
-           assets: pZ,
-           skuFollowsName: CZ && !nZ,
-           iconFollowsName: CZ && !AZ,
-           showCode: void 0 === PZ.sku,
-           problemOf: ZZ => {
-             if ((null === iZ || void 0 === iZ ? void 0 : iZ.field) === ZZ) return gZ(iZ.key, EZ.i);
-             const fZ = uZ.has(ZZ) ? PZ[ZZ] : void 0;
-             return void 0 === fZ ? null : gZ(fZ, EZ.i)
-           },
-           update: VZ,
-           showProblem: ZZ => {
- ... (7 more removed lines; see GitHub link above)
+         }
+         if (ek !== this.actionBits) {
+           this.actionBits = ek, this.lastRecordMs = Math.max(this.lastRecordMs, kk);
+           for (const Ck of this.actionsListeners) Ck(ek, kk)
+         }
+       }
+       getKeyTable() {
+         return this.keyTable ??= function(kk, ek) {
+           const Ck = new Uint8Array(xk.c.length),
+             Xk = new Uint16Array(xk.c.length);
+           Ck[0] = 1;
+           for (const Sk of yk) Ck[(0, xk.g)(Sk)] = 1;
+           for (const [Sk, Tk] of Object.entries(kk)) {
+             if (ek.has(Sk)) continue;
+             const kk = Uk[Sk],
+               wk = void 0 === kk ? 0 : (0, xk.m)(kk);
+ ... (8 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L556-L557` → after: `L377-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L377-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/174.js#L377-L389) · [Before (L556-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/174.js#L556-L557)

```diff
-         })]
-       })
+         }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
+       }
+       updateTyping(kk) {
+         this.typingTarget = kk, this.setTyping(this.source.isTyping(kk))
+       }
+       setTyping(kk) {
+         kk && !this.typing ? (this.typing = !0, this.releaseAll()) : !kk && this.typing && this.playStateChanged(), this.typing = kk
+       }
+       emit(kk, ek, Ck, Xk, Sk, Tk) {
+         const wk = xk.c[kk];
+         this.lastRecordMs = Math.max(this.lastRecordMs, Tk);
+         for (const ik of this.keyListeners) ik(wk, ek, Ck, Xk, Sk, Tk)
+       }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L564-L590` → after: `L393-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L393-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/174.js#L393-L394) · [Before (L564-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/174.js#L564-L590)

```diff
-       let {
-         qP: fZ
-       } = ZZ;
-       const {
-         t: QZ
-       } = (0, sZ.J)(), aZ = (0, BZ.k)();
-       return (0, LZ.jsxs)(uZ.d, {
-         level: 2,
-         surface: "card",
-         className: "CreatorProductEmpty",
-         children: [(0, LZ.jsx)("ol", {
-           className: "CreatorProductEmptySteps",
-           children: ff.map(((ZZ, fZ) => (0, LZ.jsxs)("li", {
-             children: [(0, LZ.jsx)("span", {
-               className: "CreatorProductEmptyStepNumber",
-               children: fZ + 1
- ... (11 more removed lines; see GitHub link above)
+       var ek;
+       return null !== (ek = kk.composedPath()[0]) && void 0 !== ek ? ek : kk.target
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L593` → after: `L397-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L397-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/174.js#L397-L406) · [Before (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/174.js#L593)

```diff
-     function af(ZZ) {
+     function nk(kk, ek) {
+       return kk.push(ek), () => {
+         const Ck = kk.indexOf(ek); - 1 !== Ck && kk.splice(Ck, 1)
+       }
+     }
+     const fk = "replayInput",
+       Zk = new Set([...Qk.z, ...Qk.j].filter((kk => "replayViewerOpen" !== kk && "toggleFreeCam" !== kk)));
+     let ak = null;
+ 
+     function qk() {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L595-L669` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/174.js#L408) · [Before (L595-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/174.js#L595-L669)

```diff
-       let {
-         kind: QZ,
-         game: GZ,
-         countBySku: yZ,
-         assets: rZ,
-         canEdit: gZ,
-         isDeveloper: IZ,
-         onProduct: CZ,
-         onDeleted: KZ
-       } = ZZ;
-       const {
-         t: uZ
-       } = (0, sZ.J)(), qZ = (0, BZ.k)(), [zZ, hZ] = (0, aZ.useState)(void 0), oZ = (0, aZ.useMemo)((() => (0, xZ.A)(GZ.products.filter((ZZ => ZZ.kind === QZ)))), [GZ.products, QZ]), nZ = oZ.filter((ZZ => "approved" === ZZ.status || "pendingReview" === ZZ.status)).length >= vZ.k[Q … [truncated]
-         hZ(ZZ)
-       }), []), bZ = (0, aZ.useCallback)((() => {
-         hZ(null)
- ... (59 more removed lines; see GitHub link above)
+       return (null !== (kk = Sk.c.get("customButtons")) && void 0 !== kk ? kk : []).filter(Yk.h).map((kk => kk.keycode))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L695-L707` → after: `L411-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L411-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/174.js#L411-L418) · [Before (L695-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/174.js#L695-L707)

```diff
-     function Nf(ZZ) {
-       let {
-         label: fZ,
-         icon: QZ,
-         value: aZ,
-         lead: sZ
-       } = ZZ;
-       return (0, LZ.jsxs)(uZ.d, {
-         level: 2,
-         surface: "card",
-         as: "li",
-         className: nZ()("StudioMonetiseSalesStat", {
-           StudioMonetiseSalesStatLead: sZ
+     function bk() {
+       return null === ak && "0" !== String(Jk.f.getItem(fk)) && (ak = new lk({
+         isInPlay: () => "inGame" === Xk.b.get("gameState") && !(0, ik.t)() && !(0, Tk.b)() && !(0, Kk.b)(),
+         isTyping: Vk.h,
+         getBindings: () => ({
+           ...Qk.t,
+           customButtons: qk(),
+           pageKeys: (0, Gk.g)()
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L709-L716` → after: `L420-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L420-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/174.js#L420-L429) · [Before (L709-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/174.js#L709-L716)

```diff
-         children: [(0, LZ.jsxs)("span", {
-           className: "StudioMonetiseSalesStatLabel",
-           children: [QZ, fZ]
-         }), (0, LZ.jsx)("span", {
-           className: "StudioMonetiseSalesStatValue",
-           children: aZ
-         })]
-       })
+         ignoredActions: Zk,
+         onBindingsChanged: kk => {
+           wk.k.subscribe("customBindingsChanged", kk), Sk.c.subscribe("customButtons", kk), Sk.c.subscribeReset(kk), (0, Gk.h)(kk)
+         },
+         onPlayStateChanged: kk => {
+           (0, Vk.k)(kk), (0, Tk.g)(kk), (0, ik.E)(kk), wk.k.subscribe("appManagerUpdated|gameState", kk)
+         },
+         isOnGame: kk => kk instanceof Element && (0, dk.p)(kk) && !(0, uk.m)(kk),
+         now: Pk.c
+       }), ak.listen(window, document)), ak
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L719-L781` → after: `L441-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L441-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/174.js#L441-L442) · [Before (L719-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/174.js#L719-L781)

```diff
-     function gf(ZZ) {
-       let {
-         state: fZ,
-         hasApproved: QZ,
-         earnings: aZ
-       } = ZZ;
-       const {
-         t: GZ
-       } = (0, sZ.J)(), yZ = "loaded" === fZ.status && (fZ.data.superGems > 0 || fZ.data.bySku.length > 0);
-       return QZ || yZ || "error" === fZ.status ? (0, LZ.jsxs)("section", {
-         className: "StudioMonetiseSection StudioMonetiseSales",
-         children: [(0, LZ.jsxs)("h2", {
-           className: "StudioMonetiseSectionTitle",
-           children: [(0, LZ.jsx)(pZ.d, {
-             name: "coins"
-           }), GZ("creatorMonetise:salesTitle")]
- ... (47 more removed lines; see GitHub link above)
+     function Tk() {
+       for (const kk of Sk) kk()
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L786-L819` → after: `L446-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L446-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/174.js#L446-L450) · [Before (L786-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/174.js#L786-L819)

```diff
-       let {
-         status: fZ
-       } = ZZ;
-       const {
-         t: QZ
-       } = (0, sZ.J)(), [GZ, yZ] = (0, aZ.useState)(!1), rZ = (0, BZ.k)(), CZ = (0, KZ.x)(fZ, !rZ).canAccept, vZ = (0, LZ.jsxs)(LZ.Fragment, {
-         children: [(0, LZ.jsx)(pZ.d, {
-           name: KZ.u.icon
-         }), QZ(KZ.u.labelKey)]
-       });
-       return (0, LZ.jsxs)("div", {
-         className: "StudioGameMonetiseEnable",
-         children: [(0, LZ.jsx)("p", {
-           children: QZ(null !== fZ.agreement ? "creatorMonetise:reacceptLine" : KZ.u.lineKey)
-         }), CZ && (0, LZ.jsx)(NZ.k, {
-           onClick: () => {
- ... (18 more removed lines; see GitHub link above)
+       var ek;
+       return Xk.set(kk, (null !== (ek = Xk.get(kk)) && void 0 !== ek ? ek : 0) + 1), Tk(), () => {
+         const ek = Xk.get(kk) - 1;
+         0 === ek ? Xk.delete(kk) : Xk.set(kk, ek), Tk()
+       }
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L822-L899` → after: `L453-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L453-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/174.js#L453-L454) · [Before (L822-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/174.js#L822-L899)

```diff
-     function Kf(ZZ) {
-       let {
-         schematicId: fZ,
-         gameName: QZ,
-         published: rZ,
-         earnings: NZ,
-         isOwner: gZ,
-         isDeveloper: IZ,
-         load: CZ
-       } = ZZ;
-       const {
-         t: KZ
-       } = (0, sZ.J)(), {
-         state: vZ,
-         onProduct: uZ,
-         onDeleted: qZ
- ... (62 more removed lines; see GitHub link above)
+     function ik() {
+       return [...Xk.keys()]
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L903-L915` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/174.js#L458) · [Before (L903-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/174.js#L903-L915)

```diff
-       let {
-         ownerDbId: fZ
-       } = ZZ;
-       const {
-         t: QZ
-       } = (0, sZ.J)();
-       return (0, LZ.jsxs)(rZ.LinkPreserveSearch, {
-         className: "StudioMonetiseLink StudioMonetiseArrowLink",
-         to: (0, VZ.e)(fZ),
-         children: [QZ("creatorMonetise:creatorDashboard"), (0, LZ.jsx)(pZ.d, {
-           name: "arrow-right"
-         })]
-       })
+       Sk.push(kk)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L919-L922` → after: `L484-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L484-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/174.js#L484-L488) · [Before (L919-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/174.js#L919-L922)

```diff
-       return (0, LZ.jsx)(Kf, {
-         ...ZZ,
-         load: (0, wZ.r)(ZZ.schematicId)
-       })
+       Tk = kk
+     }
+ 
+     function Yk() {
+       return Tk
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L926-L962` → after: `L492-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L492-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/174.js#L492-L496) · [Before (L926-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/174.js#L926-L962)

```diff
-       let {
-         isDeveloper: fZ,
-         viewed: QZ,
-         ...aZ
-       } = ZZ;
-       const {
-         t: GZ
-       } = (0, sZ.J)(), pZ = (0, KZ.A)(null === QZ || void 0 === QZ ? void 0 : QZ.owner, {
-         refresh: !0
-       });
-       if ("loading" === pZ.kind) return (0, LZ.jsx)("div", {
-         className: "StudioPageLoader",
-         children: (0, LZ.jsx)(yZ.d, {})
-       });
-       if ("error" === pZ.kind) return (0, LZ.jsx)("div", {
-         className: "StudioPageMessage",
- ... (21 more removed lines; see GitHub link above)
+       wk = kk, Gk = null === kk ? Sk : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sk
+     }
+ 
+     function uk() {
+       return wk
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L966-L988` → after: `L500-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L500-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/174.js#L500-L522) · [Before (L966-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/174.js#L966-L988)

```diff
-       let {
-         onOwnerKnown: fZ,
-         ...QZ
-       } = ZZ;
-       const {
-         t: GZ
-       } = (0, sZ.J)(), pZ = (0, wZ.r)(QZ.schematicId), rZ = "loaded" === pZ.state.status ? pZ.state.data.ownerDbId : null;
-       return (0, aZ.useEffect)((() => {
-         null !== rZ && (null === fZ || void 0 === fZ || fZ(rZ))
-       }), [rZ, fZ]), "loading" === pZ.state.status ? (0, LZ.jsx)("div", {
-         className: "StudioPageLoader",
-         children: (0, LZ.jsx)(yZ.d, {})
-       }) : "error" === pZ.state.status ? (0, LZ.jsx)("div", {
-         className: "StudioPageMessage",
-         children: GZ("creatorMonetise:productsFailed")
-       }) : (0, LZ.jsx)(qf, {
- ... (7 more removed lines; see GitHub link above)
+       ik = kk
+     }
+ 
+     function Qk() {
+       return ik
+     }
+ 
+     function Jk() {
+       var kk, ek;
+       return !0 === (null === (kk = wk) || void 0 === kk || null === (ek = kk.currentViewer) || void 0 === ek ? void 0 : ek.inPlayback)
+     }
+ 
+     function Pk(kk, ek, Ck) {
+       let Sk = "off";
+       return !0 === (null === kk || void 0 === kk ? void 0 : kk.recording) ? Sk = "rec" : ek ? Sk = "busy" : !0 === (null === kk || void 0 === kk ? void 0 : kk.clipping) && (Sk = "clip"), "off" === Sk && 0 === Ck ? null : {
+         recState: Sk,
+ ... (7 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L992-L1012` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/174.js#L535) · [Before (L992-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/174.js#L992-L1012)

```diff
-       let {
-         isOwner: fZ,
-         isDeveloper: QZ,
-         onOwnerKnown: aZ,
-         ...sZ
-       } = ZZ;
-       const GZ = (0, BZ.k)();
-       return (0, LZ.jsxs)("div", {
-         className: "StudioMonetise StudioGameMonetise",
-         children: [GZ && (0, LZ.jsx)(zf, {
-           ...sZ,
-           onOwnerKnown: aZ
-         }), !GZ && fZ && (0, LZ.jsx)(qf, {
-           ...sZ,
-           isDeveloper: QZ
-         }), !GZ && !fZ && (0, LZ.jsx)(uf, {
- ... (5 more removed lines; see GitHub link above)
+       return (kk / Sk).toFixed(1)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1015` → after: `L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/174.js#L538) · [Before (L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/174.js#L1015)

```diff
-   10191: (ZZ, fZ, QZ) => {
+   10433: (kk, ek, Ck) => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1019` → after: `L542-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L542-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/174.js#L542-L565) · [Before (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/174.js#L1019)

```diff
-       h: () => NZ
+       e: () => Sk,
+       i: () => wk,
+       l: () => Gk,
+       m: () => ik
+     });
+     const Xk = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
+       Sk = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
+       Tk = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
+       wk = 3;
+ 
+     function ik(kk) {
+       return void 0 === kk ? -1 : Sk.indexOf(kk)
+     }
+ 
+     function Gk(kk, ek) {
+       return ik(ek) > ik(kk) ? ek : kk
+ ... (8 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1021-L1026` → after: `L567-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L567-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/174.js#L567-L580) · [Before (L1021-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/174.js#L1021-L1026)

```diff
-     var aZ = QZ(10180),
-       sZ = QZ(746),
-       GZ = QZ(1509),
-       pZ = QZ(4513),
-       yZ = QZ(1794),
-       rZ = QZ(1395);
+     const Xk = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((kk => `Key${kk}`)), ...Array.from({
+         length: 10
+       }, ((kk, ek) => `Digit${ek}`)), ...Array.from({
+         length: 12
+       }, ((kk, ek) => `F${ek+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
+         length: 10
+       }, ((kk, ek) => `Numpad${ek}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
+       Sk = new Map(Xk.map(((kk, ek) => [kk, ek])));
+ 
+     function Tk(kk) {
+       var ek;
+       return null !== (ek = Sk.get(kk)) && void 0 !== ek ? ek : 0
+     }
+     const wk = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1029-L1033` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/174.js#L583) · [Before (L1029-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/174.js#L1029-L1033)

```diff
-       const fZ = (0, aZ.d)(ZZ);
-       return 0 === fZ ? (0, sZ.M)(Math.round(ZZ)) : ZZ.toLocaleString(void 0, {
-         minimumFractionDigits: fZ,
-         maximumFractionDigits: fZ
-       })
+       return /^Key[A-Z]$/.test(kk) ? "letter" : /^(Digit|Numpad)\d$/.test(kk) ? "digit" : wk.has(kk) ? "symbol" : null
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1035-L1041` → after: `L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/174.js#L585) · [Before (L1035-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/174.js#L1035-L1041)

```diff
-     const gZ = [{
-       id: "superGems",
-       icon: (0, rZ.jsx)(pZ.g, {})
-     }, {
-       id: "memberCores",
-       icon: (0, rZ.jsx)(pZ.e, {})
-     }];
+     const Gk = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1044-L1078` → after: `L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/174.js#L588) · [Before (L1044-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/174.js#L1044-L1078)

```diff
-       let {
-         earnings: fZ
-       } = ZZ;
-       const {
-         t: QZ
-       } = (0, GZ.J)();
-       return null === fZ ? (0, rZ.jsx)("td", {
-         children: "-"
-       }) : (0, rZ.jsxs)("td", {
-         className: "StudioLeaderboardEarnings",
-         children: [(0, rZ.jsx)("div", {
-           className: "StudioLeaderboardEarningsTotal",
-           children: NZ(fZ.total)
-         }), (0, rZ.jsx)("div", {
-           className: "StudioLeaderboardEarningsParts",
-           children: gZ.map((ZZ => {
- ... (19 more removed lines; see GitHub link above)
+       return 1 << Gk.indexOf(kk)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/175.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/175.js` (63 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L4)

```diff
-   55485: (ZZ, fZ, QZ) => {
+   44549: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L6)

```diff
-       onCreatorPurchaseGameMessage: () => Tf
+       default: () => ce
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L8-L21` → after: `L8-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L8-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L8-L25) · [Before (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L8-L21)

```diff
-     var aZ = QZ(2637),
-       sZ = QZ(42790),
-       GZ = QZ(1782),
-       pZ = QZ(1937),
-       yZ = QZ(5320),
-       rZ = QZ(3283),
-       NZ = QZ(6082);
-     QZ(5034);
-     var gZ = QZ(2737),
-       IZ = QZ(1509),
-       CZ = QZ(4988),
-       KZ = QZ(4513),
-       vZ = QZ(74),
-       uZ = QZ(1360),
+     Ck(8701), Ck(10460), Ck(10464);
+     var Xk = Ck(62),
+       Sk = Ck(1510),
+       Tk = Ck(8626),
+       wk = Ck(1917),
+       ik = Ck(2019),
+       Gk = Ck(2079),
+       Vk = Ck(2007),
+       Yk = Ck(2102),
+       dk = Ck(10500),
+       uk = Ck(10505),
+       Kk = Ck(8040),
+       Qk = Ck(10532),
+       Jk = Ck(1579),
+       Pk = Ck(1876),
+       xk = Ck(1414),
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L23-L58` → after: `L27-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L27-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L27-L52) · [Before (L23-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L23-L58)

```diff
-       zZ = QZ(1909);
-     class hZ {
-       constructor(ZZ, fZ) {
-         this.delayMs = ZZ, this.now = fZ, this.readyAt = null, this.pressStartedAt = null
-       }
-       open() {
-         this.readyAt = this.now() + this.delayMs
-       }
-       isReady() {
-         return null !== this.readyAt && this.now() >= this.readyAt
-       }
-       pressStarted() {
-         this.pressStartedAt = this.now()
-       }
-       takeClick() {
-         const ZZ = this.pressStartedAt;
- ... (20 more removed lines; see GitHub link above)
+       Uk = Ck(10545),
+       Rk = Ck(5670),
+       lk = Ck(2391),
+       pk = Ck(7897),
+       nk = Ck(10760),
+       fk = Ck(10541),
+       Zk = Ck(1402);
+     const ak = 40,
+       qk = (0, Xk.memo)((function(kk) {
+         let {
+           name: ek,
+           assets: Ck,
+           picked: Xk,
+           onPick: Sk
+         } = kk;
+         const Tk = (0, Uk.l)(ek) ? (0, fk.e)(ek) : ek;
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L60-L67` → after: `L54-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L54-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L54-L59) · [Before (L60-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L60-L67)

```diff
-           onKeyDownCapture: fZ => {
-             if ("Enter" === fZ.key || " " === fZ.key) return fZ.repeat || !ZZ.isReady() ? (fZ.preventDefault(), void fZ.stopPropagation()) : void ZZ.pressStarted()
-           }
-         }
-       }
-     }
-     var nZ = QZ(1395);
-     const JZ = 2100;
+           children: (0, Zk.jsx)(nk.e, {
+             name: ek,
+             assets: Ck
+           })
+         })
+       }));
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L71-L75` → after: `L63-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L63-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L63-L66) · [Before (L71-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L71-L75)

```diff
-         disabled: fZ = !1,
-         loading: QZ = !1,
-         onBuy: aZ,
-         analyticsClick: sZ,
-         children: GZ
+         names: ek,
+         assets: Ck,
+         picked: Xk,
+         onPick: Sk
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L77-L99` → after: `L68-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L68-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L68-L76) · [Before (L77-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L77-L99)

```diff
-       const [yZ] = (0, vZ.useState)((() => new hZ(JZ, (() => performance.now())))), {
-         ready: rZ,
-         wrapperProps: NZ
-       } = oZ(yZ);
-       return (0, nZ.jsxs)("div", {
-         className: qZ()("CreatorPurchaseBuy", {
-           CreatorPurchaseBuyFilling: !rZ
-         }),
-         ...NZ,
-         children: [(0, nZ.jsx)(zZ.k, {
-           disabled: fZ,
-           loading: QZ,
-           padDefaultFocus: !0,
-           onClick: () => {
-             yZ.takeClick() && null === document.pointerLockElement && (sZ && (0, pZ.reportAnalyticsClick)(sZ), aZ())
-           },
- ... (7 more removed lines; see GitHub link above)
+       const Tk = (0, pk.e)();
+       return (0, Zk.jsx)("div", {
+         className: "CreatorProductIconGrid",
+         children: (Tk ? ek : ek.slice(0, ak)).map((kk => (0, Zk.jsx)(qk, {
+           name: kk,
+           assets: Ck,
+           picked: kk === Xk,
+           onPick: Sk
+         }, kk)))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L115-L116` → after: `L82-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L82-L84) · [Before (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L115-L116)

```diff
-         title: fZ,
-         aside: QZ
+         picked: ek,
+         assets: Ck,
+         onPick: Tk
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L118-L123` → after: `L86-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L86-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L86-L127) · [Before (L118-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L118-L123)

```diff
-       return (0, nZ.jsxs)(MZ.d, {
-         className: "CreatorPurchaseHeader",
-         children: [(0, nZ.jsx)("span", {
-           className: "CreatorPurchaseTitle",
-           children: fZ
-         }), QZ]
+       const {
+         t: wk
+       } = (0, Sk.D)(), [ik, Gk] = (0, Xk.useState)((() => (0, Uk.l)(ek) ? "symbols" : "items")), [Vk, Yk] = (0, Xk.useState)(""), dk = (0, fk.g)(Vk), uk = "" !== dk, {
+         shown: Kk,
+         total: Qk
+       } = (0, Xk.useMemo)((() => (0, fk.b)(ik, dk)), [ik, dk]), Jk = (0, Xk.useMemo)((() => [{
+         value: "items",
+         label: wk("creatorMonetise:iconKind_items")
+       }, {
+         value: "symbols",
+         label: wk("creatorMonetise:iconKind_symbols")
+       }]), [wk]);
+       return (0, Zk.jsxs)("div", {
+         className: "CreatorProductIconPicker",
+         children: [(0, Zk.jsx)(lk.c, {
+           className: "CreatorProductIconSearch",
+ ... (26 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L129` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L139) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L129)

```diff
-         kind: fZ
+         code: ek
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L133` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L143) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L133)

```diff
-       } = (0, IZ.J)();
+       } = (0, Sk.D)(), [Tk, ik] = (0, Dk.k)(), Gk = (0, Xk.useRef)(null), Vk = Ck(Tk ? "general:copied" : "general:copy");
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L135-L139` → after: `L145-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L145-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L145-L164) · [Before (L135-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L135-L139)

```diff
-         className: "CreatorPurchaseTestNotice",
-         children: [(0, nZ.jsx)("div", {
-           children: QZ("creatorPurchase:testFree")
-         }), "membership" === fZ && (0, nZ.jsx)("div", {
-           children: QZ("creatorPurchase:testMembershipEnds")
+         className: "CodeSnippet",
+         children: [(0, Zk.jsx)("pre", {
+           ref: Gk,
+           className: "CodeSnippetText",
+           children: ek
+         }), (0, Zk.jsx)("button", {
+           type: "button",
+           className: yk()("CodeSnippetCopy", {
+             CodeSnippetCopied: Tk
+           }),
+           title: Vk,
+           "aria-label": Vk,
+           onClick: () => {
+             (0, hk.k)(ek).then(ik, (kk => {
+               console.error("Failed to copy a code snippet", kk), document.getSelection().selectAllChildren(Gk.current)
+             }))
+ ... (4 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L146-L147` → after: `L194-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L194-L195) · [Before (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L146-L147)

```diff
-         icon: fZ,
-         className: QZ
+         kind: ek,
+         sku: Ck
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L149-L155` → after: `L197-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L197-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L197-L216) · [Before (L149-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L149-L155)

```diff
-       return (0, nZ.jsxs)("div", {
-         className: QZ,
-         children: [(0, eZ.m)(fZ) && (0, nZ.jsx)(XZ.d, {
-           name: fZ
-         }), !(0, eZ.m)(fZ) && (0, nZ.jsx)(dZ.d, {
-           itemName: fZ,
-           amount: 0
+       const {
+         t: Xk
+       } = (0, Sk.D)();
+       return (0, Zk.jsxs)(Zk.Fragment, {
+         children: [(0, Zk.jsx)(Ek, {
+           code: tk(ek, Ck, {
+             prompt: Xk(`creatorMonetise:codePrompt_${ek}`),
+             grant: Xk(`creatorMonetise:codeGrant_${ek}`)
+           })
+         }), (0, Zk.jsxs)("a", {
+           className: "StudioMonetiseLink StudioMonetiseArrowLink",
+           href: sk.k,
+           target: "_blank",
+           rel: "noopener noreferrer",
+           onClick: kk => {
+             (0, zk.f)(kk, `${Lk.e}${sk.k}`)
+ ... (4 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L162-L163` → after: `L225-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L225-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L225-L237) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L162-L163)

```diff
-         prompt: fZ,
-         price: QZ
+         kind: ek,
+         product: Ck,
+         statusAction: Tk,
+         form: ik,
+         assets: Gk,
+         skuFollowsName: Yk,
+         iconFollowsName: dk,
+         showCode: uk,
+         problemOf: Kk,
+         update: Jk,
+         showProblem: Pk,
+         onSkuTyped: xk,
+         onPickIcon: ck
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L166-L171` → after: `L243-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L243-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L243-L246) · [Before (L166-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L166-L171)

```diff
-         className: qZ()("PremiumCurrencyPurchaseCard", {
-           CreatorPurchaseCardPriced: Boolean(QZ)
-         }),
-         children: [(0, nZ.jsx)(HZ, {
-           icon: fZ.icon,
-           className: "PremiumCurrencyPurchaseIcon CreatorPurchaseIcon"
+         className: "CreatorProductEditorForm",
+         children: [null !== Ck && (0, Zk.jsx)(Hk.h, {
+           product: Ck,
+           action: Tk
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L173-L178` → after: `L248-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L248-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L248-L347) · [Before (L173-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L173-L178)

```diff
-           className: "PremiumCurrencyPurchaseCardText",
-           children: [(0, nZ.jsx)("b", {
-             children: fZ.name
-           }), "" !== fZ.description && (0, nZ.jsx)("span", {
-             className: "CreatorPurchaseDescription",
-             children: fZ.description
+           className: "CreatorProductEditorTop",
+           "data-pad-initial-area": !0,
+           children: [(0, Zk.jsxs)(Vk._, {
+             className: "CreatorProductEditorIcon",
+             ariaLabel: Ak("creatorMonetise:iconChange"),
+             onClick: ck,
+             children: [(0, Zk.jsx)(nk.e, {
+               name: ik.icon,
+               assets: Gk
+             }), (0, Zk.jsx)("span", {
+               className: "CreatorProductEditorIconLabel",
+               children: (0, Zk.jsx)(wk.c, {
+                 name: "pen"
+               })
+             })]
+           }), (0, Zk.jsx)(jk.f, {
+ ... (84 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L180` → after: `L349-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L349-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L349-L355) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L180)

```diff
-         }), QZ]
+         }), uk && (0, Zk.jsx)(jk.f, {
+           label: Ak("creatorMonetise:codeLabel"),
+           children: (0, Zk.jsx)(Wk, {
+             kind: ek,
+             sku: ik.sku
+           })
+         })]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L186-L187` → after: `L361-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L361-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L361-L366) · [Before (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L186-L187)

```diff
-         hint: fZ,
-         label: QZ
+         kind: ek,
+         price: Ck,
+         locked: Xk,
+         problem: Tk,
+         onChange: wk,
+         onBlur: ik
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L189-L197` → after: `L368-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L368-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L368-L391) · [Before (L189-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L189-L197)

```diff
-       return (0, nZ.jsxs)(nZ.Fragment, {
-         children: [(0, nZ.jsx)("div", {
-           className: "CreatorPurchaseHint",
-           children: fZ
-         }), (0, nZ.jsx)(zZ.k, {
-           loading: !0,
-           className: "CreatorPurchaseWait",
-           children: QZ
-         })]
+       const {
+         t: Gk
+       } = (0, Sk.D)();
+       return (0, Zk.jsx)(jk.f, {
+         label: Gk(`creatorMonetise:priceLabel_${ek}`),
+         caption: Gk(Xk ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${ek}`, Mk.d),
+         problem: Tk,
+         children: (0, Zk.jsxs)("div", {
+           className: "CreatorProductEditorPrice",
+           children: [(0, Zk.jsx)(vk.d, {
+             kind: ek
+           }), Xk && (0, Zk.jsx)("div", {
+             className: "CreatorProductEditorPriceLocked",
+             children: Ck
+           }), !Xk && (0, Zk.jsx)(lk.c, {
+             className: "CreatorProductEditorInput",
+ ... (8 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L203-L204` → after: `L400-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L400-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L400-L405) · [Before (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L203-L204)

```diff
-         messageKey: fZ,
-         onRetry: QZ
+         kind: ek,
+         game: Ck,
+         product: Tk,
+         assets: wk,
+         onSaved: ik,
+         close: Gk
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L206-L219` → after: `L407-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L407-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L407-L556) · [Before (L206-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L206-L219)

```diff
-       return (0, nZ.jsx)(SZ.c, {
-         messageKey: fZ,
-         retry: QZ,
-         unwrapped: !0,
-         noticeClassName: "CreatorPurchaseNotice",
-         buttonClassName: "CreatorPurchaseRetry",
-         padDefaultFocus: !0
-       })
-     }
- 
-     function VZ() {
-       return (0, nZ.jsx)("div", {
-         className: "CreatorPurchaseBundlesLoading",
-         children: (0, nZ.jsx)(EZ.d, {})
+       const {
+         t: Yk
+       } = (0, Sk.D)(), {
+         userContext: dk
+       } = (0, xk.b)(), uk = null === Tk, [Kk, Qk] = (0, Xk.useState)((() => null === Tk ? (0, Mk.q)(ek) : (0, Mk.c)(Tk))), [Jk, Ak] = (0, Xk.useState)(new Set), [yk, Uk] = (0, Xk.useState)(!1), [Rk, lk] = (0, Xk.useState)(!1), [pk, nk] = (0, Xk.useState)(!1), [ak, qk] = (0, Xk.us … [truncated]
+       (0, Xk.useEffect)((() => {
+         if (uk) return (0, ck.h)((() => {
+           (0, fk.c)()
+         }))
+       }), [uk]);
+       const hk = (0, Mk.e)(ek, Kk, uk ? Ck.products : null),
+         Dk = Object.keys(hk).length > 0,
+         Ek = (0, Mk.n)(Tk, Kk),
+         sk = kk => {
+           zk(null), Qk((ek => ({
+             ...ek,
+ ... (134 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L225-L229` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L565) · [Before (L225-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L225-L229)

```diff
-         ending: {
-           messageKey: fZ,
-           tone: QZ
-         },
-         item: aZ
+         YL: ek
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L233-L240` → after: `L569-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L569-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L569-L589) · [Before (L233-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L233-L240)

```diff
-       } = (0, IZ.J)();
-       return (0, nZ.jsx)("div", {
-         className: qZ()("CreatorPurchaseNotice", {
-           CreatorPurchaseFailed: "failed" === QZ
-         }),
-         children: sZ(fZ, {
-           item: aZ
-         })
+       } = (0, Sk.D)(), Xk = (0, ke.l)();
+       return (0, Zk.jsxs)(Jk.e, {
+         level: 2,
+         surface: "card",
+         className: "CreatorProductEmpty",
+         children: [(0, Zk.jsx)("ol", {
+           className: "CreatorProductEmptySteps",
+           children: Ce.map(((kk, ek) => (0, Zk.jsxs)("li", {
+             children: [(0, Zk.jsx)("span", {
+               className: "CreatorProductEmptyStepNumber",
+               children: ek + 1
+             }), Ck(`creatorMonetise:${kk}`)]
+           }, kk)))
+         }), (0, Zk.jsxs)(Vk.i, {
+           className: "CreatorProductEmptyAdd",
+           disabled: Xk,
+ ... (5 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L247-L251` → after: `L596-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L596-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L596-L603) · [Before (L247-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L247-L251)

```diff
-         shortBy: QZ,
-         source: aZ,
-         onPaid: sZ,
-         onLogIn: GZ,
-         onOpenStore: pZ
+         kind: Ck,
+         game: Tk,
+         countBySku: ik,
+         assets: Gk,
+         canEdit: Yk,
+         isDeveloper: dk,
+         onProduct: uk,
+         onDeleted: Kk
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L255-L274` → after: `L607-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L607-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L607-L648) · [Before (L255-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L255-L274)

```diff
-       } = (0, IZ.J)(), {
-         bundles: rZ,
-         loadFailed: NZ,
-         retry: gZ,
-         purchaseUnderWay: CZ,
-         notice: uZ,
-         buyBundle: zZ
-       } = (0, bZ.e)(GZ), [hZ, oZ] = (0, vZ.useState)(null);
-       if (NZ) return (0, nZ.jsx)(kZ, {
-         messageKey: "homePage:premiumCurrencyBundlesUnavailable",
-         onRetry: gZ
-       });
-       if (!rZ) return (0, nZ.jsx)(VZ, {});
-       const {
-         suggested: JZ,
-         covers: eZ
- ... (4 more removed lines; see GitHub link above)
+       } = (0, Sk.D)(), Pk = (0, ke.l)(), [xk, ck] = (0, Xk.useState)(void 0), Ak = (0, Xk.useMemo)((() => (0, Nk.C)(Tk.products.filter((kk => kk.kind === Ck)))), [Tk.products, Ck]), yk = Ak.filter((kk => "approved" === kk.status || "pendingReview" === kk.status)).length >= Qk.r[C … [truncated]
+         ck(kk)
+       }), []), lk = (0, Xk.useCallback)((() => {
+         ck(null)
+       }), []), pk = (0, Xk.useCallback)((() => {
+         ck(void 0)
+       }), []), nk = void 0 === xk || null === xk ? null : null !== (ek = Ak.find((kk => kk.sku === xk))) && void 0 !== ek ? ek : null;
+       return (0, Zk.jsxs)("section", {
+         className: "StudioMonetiseSection",
+         children: [(0, Zk.jsxs)("div", {
+           className: "CreatorProductListHead",
+           children: [(0, Zk.jsxs)("div", {
+             className: "CreatorProductListTitle",
+             children: [(0, Zk.jsxs)("h2", {
+               className: "StudioMonetiseSectionTitle",
+               children: [(0, Zk.jsx)(vk.d, {
+ ... (26 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L276-L299` → after: `L650-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L650-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L650-L658) · [Before (L276-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L276-L299)

```diff
-             const fZ = ZZ === MZ;
-             return (0, nZ.jsxs)("button", {
-               type: "button",
-               className: qZ()("CreatorPurchaseBundle", {
-                 Selected: fZ
-               }),
-               "aria-pressed": fZ,
-               disabled: CZ,
-               onClick: () => {
-                 oZ(ZZ.sku)
-               },
-               children: [(0, nZ.jsxs)("span", {
-                 className: "CreatorPurchaseBundleGems",
-                 children: [(0, nZ.jsx)(KZ.f, {
-                   amount: ZZ.amount,
-                   className: "CreatorPurchaseBundleAmount"
- ... (8 more removed lines; see GitHub link above)
+             var ek;
+             return (0, Zk.jsx)(ee.b, {
+               product: kk,
+               count: null === ik ? null : null !== (ek = ik.get(kk.sku)) && void 0 !== ek ? ek : 0,
+               assets: Gk,
+               isDeveloper: dk,
+               onEdit: Yk ? Rk : void 0,
+               onProduct: uk,
+               onDeleted: Kk
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L302-L326` → after: `L661-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L661-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L661-L667) · [Before (L302-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L302-L326)

```diff
-         }), eZ && XZ > 0 && (0, nZ.jsx)("div", {
-           className: "CreatorPurchaseHint",
-           children: yZ("creatorPurchase:leftOver", {
-             amount: XZ.toLocaleString()
-           })
-         }), !eZ && (0, nZ.jsx)(LZ.b, {
-           className: "CreatorPurchaseMoreGems",
-           onClick: pZ,
-           children: yZ("creatorPurchase:getMoreGems")
-         }), (0, nZ.jsx)(SZ.b, {
-           notice: uZ,
-           className: "CreatorPurchaseNotice"
-         }), (0, nZ.jsx)(cZ, {
-           loading: CZ,
-           analyticsClick: {
-             id: "creator_purchase.bundle_suggestion",
- ... (9 more removed lines; see GitHub link above)
+         }), void 0 !== xk && (null === xk || null !== nk) && (0, Zk.jsx)(Fk, {
+           kind: Ck,
+           game: Tk,
+           product: nk,
+           assets: Gk,
+           onSaved: uk,
+           close: pk
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L330-L331` → after: `L671-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L671-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L671-L693) · [Before (L330-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L330-L331)

```diff
-     var OZ = QZ(3040),
-       FZ = QZ(39908);
+     var oe = Ck(447),
+       Te = Ck(4702),
+       we = Ck(10487);
+     const ie = [{
+         id: "superGems",
+         icon: (0, Zk.jsx)(Te.f, {}),
+         lead: !0
+       }, {
+         id: "members",
+         icon: (0, Zk.jsx)(wk.c, {
+           name: "user-group"
+         })
+       }, {
+         id: "coresDelegated",
+         icon: (0, Zk.jsx)(Te.d, {})
+       }],
+ ... (7 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L335-L343` → after: `L697-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L697-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L697-L700) · [Before (L335-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L335-L343)

```diff
-         prompt: fZ,
-         buy: QZ,
-         store: aZ,
-         data: sZ,
-         spendable: GZ,
-         shortOutcome: pZ,
-         endings: yZ,
-         gaveUp: rZ,
-         onShort: NZ
+         label: ek,
+         icon: Ck,
+         value: Xk,
+         lead: Sk
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L345-L347` → after: `L702-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L702-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L702-L707) · [Before (L345-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L345-L347)

```diff
-       const gZ = (0, OZ.b)(),
-         [IZ, CZ] = (0, vZ.useState)({
-           kind: "choose"
+       return (0, Zk.jsxs)(Jk.e, {
+         level: 2,
+         surface: "card",
+         as: "li",
+         className: yk()("StudioMonetiseSalesStat", {
+           StudioMonetiseSalesStatLead: Sk
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L349-L432` → after: `L709-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L709-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L709-L716) · [Before (L349-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L349-L432)

```diff
-         KZ = (0, vZ.useCallback)((() => {
-           (async () => {
-             let ZZ;
-             CZ({
-               kind: "buying"
-             });
-             try {
-               ZZ = await QZ(fZ.price)
-             } catch (sZ) {
-               console.error("Creator purchase: sending failed", fZ.sku, sZ), ZZ = "failed"
-             }
-             if ("purchased" !== ZZ) {
-               if (gZ.current) ZZ === pZ ? (await NZ(), gZ.current && CZ({
-                 kind: "choose"
-               })) : CZ({
-                 kind: "ended",
- ... (68 more removed lines; see GitHub link above)
+         children: [(0, Zk.jsxs)("span", {
+           className: "StudioMonetiseSalesStatLabel",
+           children: [Ck, ek]
+         }), (0, Zk.jsx)("span", {
+           className: "StudioMonetiseSalesStatValue",
+           children: Xk
+         })]
+       })
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L438-L441` → after: `L721-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L721-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L721-L723) · [Before (L438-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L438-L441)

```diff
-         prompt: aZ,
-         buy: sZ,
-         onLogIn: GZ,
-         onOpenStore: pZ
+         state: ek,
+         hasApproved: Ck,
+         earnings: Xk
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L445-L492` → after: `L727-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L727-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L727-L772) · [Before (L445-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L445-L492)

```diff
-       } = (0, IZ.J)(), rZ = (0, gZ.usePurchasesAllowed)(), NZ = (0, CZ.usePremiumCurrencyWalletState)(), vZ = null !== (fZ = null === (QZ = NZ.data) || void 0 === QZ ? void 0 : QZ.balance) && void 0 !== fZ ? fZ : null, uZ = RZ(CZ.premiumCurrencyWalletStore, {
-         skip: aZ.isTest
-       }), {
-         step: qZ,
-         purchase: zZ,
-         onPaid: hZ
-       } = TZ({
-         prompt: aZ,
-         buy: sZ,
-         store: CZ.premiumCurrencyWalletStore,
-         data: NZ.data,
-         spendable: ZZ => ZZ.balance,
-         shortOutcome: "notEnough",
-         endings: mZ,
-         gaveUp: lZ,
-         onShort: xZ
- ... (32 more removed lines; see GitHub link above)
+       } = (0, Sk.D)(), ik = "loaded" === ek.status && (ek.data.superGems > 0 || ek.data.bySku.length > 0);
+       return Ck || ik || "error" === ek.status ? (0, Zk.jsxs)("section", {
+         className: "StudioMonetiseSection StudioMonetiseSales",
+         children: [(0, Zk.jsxs)("h2", {
+           className: "StudioMonetiseSectionTitle",
+           children: [(0, Zk.jsx)(wk.c, {
+             name: "coins"
+           }), Tk("creatorMonetise:salesTitle")]
+         }), (0, Zk.jsx)("ul", {
+           className: "StudioMonetiseSalesStats",
+           children: ie.map((kk => {
+             let {
+               id: Ck,
+               icon: Xk,
+               lead: Sk
+             } = kk;
+ ... (30 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L501-L515` → after: `L775-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L775-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L775-L778) · [Before (L501-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L501-L515)

```diff
-         }), WZ && (0, nZ.jsx)(cZ, {
-           disabled: JZ,
-           loading: JZ,
-           analyticsClick: {
-             id: "creator_purchase.confirm",
-             value: aZ.sku
-           },
-           onBuy: zZ,
-           children: (0, nZ.jsxs)("span", {
-             className: "PremiumCurrencyPurchaseBuy",
-             children: [yZ("general:buy"), (0, nZ.jsx)("span", {
-               children: "\xb7"
-             }), (0, nZ.jsx)(KZ.f, {
-               amount: aZ.price
-             })]
+         }), null === Xk && (0, Zk.jsx)("p", {
+           className: "StudioMonetiseSalesNote",
+           children: Tk("creatorMonetise:earningsPerPlayerNone", {
+             days: oe.ob
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L526-L527` → after: `L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L781) · [Before (L526-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L526-L527)

```diff
-       });
-       var LZ
+       }) : null
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L529-L545` → after: `L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L783) · [Before (L529-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L529-L545)

```diff
-     var jZ = QZ(2771),
-       BZ = QZ(10487),
-       Zf = QZ(4997),
-       ff = QZ(6129),
-       Qf = QZ(10554),
-       af = QZ(2780),
-       sf = QZ(3237),
-       Gf = QZ(10566),
-       pf = QZ(167),
-       yf = QZ(5511),
-       rf = QZ(5551),
-       Nf = QZ(10492),
-       gf = QZ(10503),
-       If = QZ(10508),
-       Cf = QZ(4459),
-       Kf = QZ(5749),
- ... (1 more removed lines; see GitHub link above)
+     const de = [];
```
