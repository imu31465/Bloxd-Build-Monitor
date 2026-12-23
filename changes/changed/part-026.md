# Changed — Bundle Modifications Report (Part 026 / 099)

- **Updated at**: `2026-12-24T01:04 JST`
- **Part**: `26 / 99` (**317** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 025](part-025.md) · [Part 027 →](part-027.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/199.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/199.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df)

#### 28. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L417-L419` → after: `L443-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L443-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/199.js#L443-L453) · [Before (L417-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/199.js#L417-L419)

```diff
-       } catch (dk) {
-         if (!Qk) throw Error("Inline worker is not supported");
-         return new hk[mk](Qk, Gk)
+       }(await VV, GV);
+       return PV(FV, kV)
+     }
+     var xV = FV(3376),
+       sV = FV(10381);
+     class NV extends Error {
+       stage;
+       constructor(VV, GV) {
+         super((0, xV.F)(VV, GV), {
+           cause: GV
+         }), this.name = "BloxdShaderPackWasmLoadError", this.stage = VV
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L422-L434` → after: `L456-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L456-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/199.js#L456-L457) · [Before (L422-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/199.js#L422-L434)

```diff
-   },
-   41429: (kk, mk, Gk) => {
-     kk.exports = Gk.p + "static/media/bloxd_wasm_textures_bg.74607f259bcb940ff946.wasm"
-   },
-   41424: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       e: () => Jk,
-       h: () => dk,
-       k: () => Zk,
-       n: () => ck
-     });
-     var Qk = Gk(3378);
-     let hk = null;
+     let zV = null,
+       bV = null;
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L437-L443` → after: `L460-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L460-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/199.js#L460-L465) · [Before (L437-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/199.js#L437-L443)

```diff
-       if (null === hk) {
-         const kk = (0, Qk.h)((kk => {
-           kk()
-         }));
-         hk = {
-           core: kk,
-           optional: kk
+       return zV ? Promise.resolve(zV) : (bV || (bV = async function() {
+         let VV;
+         try {
+           VV = await (0, xV.I)(new FV.U(FV(10384)), (0, sV.e)("bloxd_wasm_shader_pack", "optional"))
+         } catch (GV) {
+           throw new NV((0, xV.N)(GV), GV)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L445` → after: `L467-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L467-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/199.js#L467-L477) · [Before (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/199.js#L445)

```diff
-       }
+         try {
+           await nV({
+             module_or_path: VV
+           })
+         } catch (GV) {
+           throw new NV("instantiate", GV)
+         }
+         return zV = kV, zV
+       }(), bV.then(void 0, (() => {
+         bV = null
+       }))), bV)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L449-L454` → after: `L482-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L482-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/199.js#L482-L492) · [Before (L449-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/199.js#L449-L454)

```diff
-       return (0, Qk.h)((mk => {
-         const Gk = () => {
-           mk()
-         };
-         (0, Qk.s)(kk, Gk, Gk)
-       }))
+       let [GV, FV, kV, iV] = VV;
+       const lV = {
+         file: GV,
+         line: FV,
+         message: kV
+       };
+       return iV && (lV.variants = iV.map(QV.l)), lV
+     }
+ 
+     function GG(VV) {
+       return JSON.parse(VV).map(VG)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L458-L468` → after: `L496-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L496-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/199.js#L496-L497) · [Before (L458-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/199.js#L458-L468)

```diff
-       return (0, Qk.h)(((Gk, hk) => {
-         const ck = () => {
-           let kk;
-           try {
-             kk = mk()
-           } catch (ck) {
-             return void hk(ck)
-           }(0, Qk.s)(kk, Gk, hk)
-         };
-         (0, Qk.s)(kk, ck, ck)
-       }))
+       if (!Number.isInteger(VV) || VV < 0 || VV > 4294967295) throw new Error(`${GV} ${VV} is not a whole number from 0 to 4294967295`);
+       return VV
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L472-L474` → after: `L501-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L501-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/199.js#L501-L513) · [Before (L472-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/199.js#L472-L474)

```diff
-       if (null === hk) return kk();
-       const mk = Hk(hk.core, kk);
-       return hk.core = xk(mk), mk
+       return [VV.named.map((VV => VV.name)), Uint32Array.from(VV.named, (VV => FG(VV.id, "Texture ID")))]
+     }
+     const iG = new WeakMap;
+     const lG = new WeakMap,
+       fG = new WeakSet;
+ 
+     function KG(VV, GV) {
+       if (fG.has(VV)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
+       try {
+         return GV()
+       } catch (FV) {
+         throw FV instanceof WebAssembly.RuntimeError && fG.add(VV), FV
+       }
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L478-L492` → after: `L517-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L517-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/199.js#L517-L536) · [Before (L478-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/199.js#L478-L492)

```diff
-       if (null === hk) return kk();
-       const mk = hk.optional,
-         Gk = Hk((0, Qk.h)((kk => {
-           const Gk = () => {
-               kk()
-             },
-             ck = () => {
-               (0, Qk.s)((0, Qk.h)((kk => {
-                 const mk = () => {
-                   const Gk = hk?.core;
-                   if (void 0 === Gk) return void kk();
-                   const ck = () => {
-                     hk?.core === Gk ? kk() : mk()
-                   };
-                   (0, Qk.s)(Gk, ck, ck)
+       let GV = lG.get(VV);
+       if (!GV) {
+         let FV, kV;
+         GV = {
+           eW: (GV, FV) => KG(VV, (() => function(VV, GV, FV) {
+             const kV = VV.eW(GV.map((VV => VV.path)), GV.map((VV => VV.source)), ...kG(FV), FV.aliases.map((VV => VV.name)), FV.aliases.map((VV => VV.texture)), FV.aliases.map((VV => VV.kind)));
+             let iV = !1;
+             try {
+               const VV = kV.validationModuleCodes,
+                 GV = Array.from(kV.validationModuleKeys, ((GV, FV) => ({
+                   key: (0, QV.l)(GV),
+                   code: VV[FV]
+                 }))),
+                 FV = {
+                   errors: GG(kV.FFV),
+                   offInStrict: GG(kV.kFV),
+ ... (4 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L494-L499` → after: `L538-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L538-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/199.js#L538-L579) · [Before (L494-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/199.js#L494-L499)

```diff
-                 mk()
-               })), Gk, Gk)
-             };
-           (0, Qk.s)(mk, ck, ck)
-         })), kk);
-       return hk.optional = xk(Gk), Gk
+               return GV.forEach(((VV, GV) => {
+                 iG.set(VV, {
+                   pack: kV,
+                   index: GV
+                 })
+               })), iV = GV.length > 0, FV
+             } finally {
+               iV || kV.free()
+             }
+           }(VV, GV, FV))),
+           mapValidationMessage: (GV, FV) => {
+             const kV = iG.get(GV);
+             if (!kV) throw new Error("mapValidationMessage takes a validation module this compiler made");
+             return VG(JSON.parse(KG(VV, (() => kV.pack.mapValidationMessage(kV.index, FV.lineNum, FV.linePos, FV.message, FV.type)))))
+           },
+           wW: GV => KG(VV, (() => function(VV, GV) {
+ ... (26 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L503` → after: `L588-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L588-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/199.js#L588-L606) · [Before (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/199.js#L503)

```diff
-       return null !== hk
+       return LG ??= async function() {
+         if ("undefined" === typeof WebAssembly) return RG("unsupported", "This browser has no WebAssembly"), null;
+         const VV = (0, XG.e)().then((() => !0), (VV => (console.error("Could not load the shader pack textures, so shader packs can't run", VV), !1)));
+         try {
+           await (0, dG.p)();
+           const GV = await async function() {
+             let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hV;
+             return yG(await VV())
+           }();
+           return await VV ? GV : null
+         } catch (GV) {
+           const VV = GV instanceof Error ? GV.message : String(GV);
+           return RG(IG.c[GV instanceof NV ? GV.stage : "instantiate"], VV), null
+         }
+       }(), LG
+     }
+ ... (3 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L506` → after: `L609-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L609-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/199.js#L609-L612) · [Before (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/199.js#L506)

```diff
-   10358: (kk, mk, Gk) => {
+   10384: (VV, GV, FV) => {
+     VV.exports = FV.p + "static/media/bloxd_wasm_shader_pack_bg.934481e0116f595f5c00.wasm"
+   },
+   10381: (VV, GV, FV) => {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L508` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/199.js#L614) · [Before (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/199.js#L508)

```diff
-       c: () => xk
+       e: () => fV
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L510` → after: `L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/199.js#L616) · [Before (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/199.js#L510)

```diff
-     var Qk = Gk(3363);
+     var kV = FV(3376);
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L512-L523` → after: `L618-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L618-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/199.js#L618-L629) · [Before (L512-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/199.js#L512-L523)

```diff
-       bloxd_wasm: () => "1588cb9bbdee13f0053759b5a58740c0f1fa26c3a2dd67120be4d43ae1b5bbaf",
-       bloxd_wasm_client: () => "76e233cfbf52a556d608282fc9ff8a1d30d2cbcb09e6f2b0ce78f6d33806433b",
-       bloxd_wasm_workers: () => "acb2639dd31e8995720a2bdd32eef36e4e9961076f9378e998a8ff2ea6af3ddd",
-       bloxd_wasm_models: () => "765a12d1f152b7a90d24cbe5ff2fbb41cc99e52b981225f3486e07cd111ca950",
-       bloxd_wasm_webgpu: () => "87b175f232207d5be32030488dde2c6628903d144fdb599f8ef24db4c87267c3",
-       bloxd_wasm_webgl: () => "22913a9318f812e94a363042831d002136b634cc4d8bcf26b0db7047e1290c58",
-       bloxd_wasm_webgl1: () => "3a50a6d447ccace5c7159178f38c261aee252e6f13008c6700de2622a44947d7",
-       bloxd_wasm_replay: () => "f97cd3f32f2d450e49d6c5b2f9667582524c9288e189b5bb24dd404e6b20d517",
-       bloxd_wasm_recorder: () => "e85551c38d36dd885fc71dc82efcfc8501283652f763a4de1f61f61875385c06",
-       bloxd_wasm_anim: () => "769b662ea827ada901daa79597f57f7037362c3ad13b2378edc432042e28b692",
-       bloxd_wasm_textures: () => "bb7e919be9910aaa703af5eecd0c919a54eb1f94bf38e82f3fc3222b84713507",
-       bloxd_wasm_shader_pack: () => "678d91441cee240b68f01589804c9e0dcaaf9369253c7272497c27b03035a76b"
+       bloxd_wasm: () => "faad68e291a93e90f5683bbe10c7297d0a6af583296540c0c555d41a6ad8562c",
+       bloxd_wasm_client: () => "a7f74cd7c62b500344627c644b4b3aa840848b3ceb1ed79c3981104712054204",
+       bloxd_wasm_workers: () => "63f4ab4e95ca4473984320215771d88803277dcd8b72f6b43734e7bec6b517c4",
+       bloxd_wasm_models: () => "6d517c05385089173f3e7e89cebc8c80a5ed990f832cb7d613285ad31ddf04af",
+       bloxd_wasm_webgpu: () => "dd86d9a58b52af6be52186168e5f8d84e4f5d4c9b30738c8cf405044252256aa",
+       bloxd_wasm_webgl: () => "8a4dbf4ae3ed201f118d3d9aa6f57159edc1265c798eb7a90547bfa45eb3786d",
+       bloxd_wasm_webgl1: () => "4ff53b493098b0de453f5212531ab3adf5de525d953e812ec89fa29d6edae1b8",
+       bloxd_wasm_replay: () => "cca838c5ce731a7a562d205a15913a80ccccd5ee122a7d83ba08cfe22477bd8d",
+       bloxd_wasm_recorder: () => "52710b253107c2e3c4152197e18a47747e303d22ec6b8bd73ea7c4867c925438",
+       bloxd_wasm_anim: () => "5e70632cea77dc935b1fdbd0a7bea2e9936a05eab563e85d2f758b02d02a00e8",
+       bloxd_wasm_textures: () => "dd42de4f978ebe1c59793a92bd314bd2d168de3b7693a43a0cf54a117ca8cc95",
+       bloxd_wasm_shader_pack: () => "e8024a29fc9fe6cdf07521d3714cd56f8787d87244a67aedcff14c0cfdfc9464"
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L525` → after: `L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/199.js#L631) · [Before (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/199.js#L525)

```diff
-     var ck = Gk(7574);
+     var lV = FV(7670);
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L532` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/199.js#L638) · [Before (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/199.js#L532)

```diff
-           (0, ck.p)(kk, mk)
+           (0, lV.k)(VV, GV)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L535` → after: `L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/199.js#L641) · [Before (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/199.js#L535)

```diff
-           (0, ck.p)(kk, "reload")
+           (0, lV.k)(VV, "reload")
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L538` → after: `L644-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L644-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/199.js#L644-L766) · [Before (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/199.js#L538)

```diff
-       throw new Qk.l(`${kk} has no release digest, so this build refuses it`)
+       throw new kV.j(`${VV} has no release digest, so this build refuses it`)
+     }
+   },
+   10397: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => pV,
+       g: () => aV,
+       i: () => AV,
+       l: () => qV
+     });
+     var kV = FV(5888);
+     const iV = 8,
+       lV = 3,
+       fV = 1,
+       KV = 2,
+       yV = 4,
+ ... (107 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/200.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/200.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L2)

```diff
- export const ids = [200];
+ export const ids = [200, 300];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L4-L7` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L4-L10) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L4-L7)

```diff
-   44075: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => Hk,
-       e: () => Jk
+   41451: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       CAPPED_COUNTS_VISIT_CAP: () => lV,
+       reportCappedWasmFailure: () => yV,
+       reportUncappedWasmFailure: () => KV,
+       reportWasmCrash: () => iV,
+       reportWasmFailure: () => fV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L9-L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L12) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L9-L12)

```diff
-     var Qk = Gk(41424),
-       hk = Gk(44082),
-       ck = Gk(5963),
-       xk = Gk(3121);
+     var kV = FV(2461);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L14-L15` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L14-L15) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L14-L15)

```diff
-     function Hk() {
-       (0, xk.g)() && (0, Qk.n)()
+     function iV(VV) {
+       (0, kV.reportClientError)("wasm_load", VV.message, VV.code)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L18-L19` → after: `L19-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L19-L22) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L18-L19)

```diff
-     function Jk() {
-       (0, ck.j)() && (0, hk.o)()
+     function fV(VV, GV, FV, iV) {
+       (0, kV.reportClientError)(VV, GV, FV, !1, kV.MAX_ERRORS_PER_VISIT, {
+         context: iV
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L21-L36` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L24-L27) · [Before (L21-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L21-L36)

```diff
-   },
-   44096: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => dk,
-       f: () => Zk
-     });
-     var Qk = Gk(44099),
-       hk = Gk(44061),
-       ck = Gk(6829),
-       xk = Gk(980),
-       Hk = Gk(41680),
-       Jk = Gk(44075);
-     async function dk(kk, mk) {
-       return await Promise.all([(0, ck.e)(void 0, !0), (0, xk.l)()]), (0, Jk.d)(), (0, Jk.e)(), (0, Qk.r)(kk, hk.g, {
-         ...mk,
-         memoryMaximumBytes: (0, Hk.l)()
+ 
+     function KV(VV, GV, FV, iV) {
+       (0, kV.reportClientError)(VV, GV, FV, !1, 1 / 0, {
+         context: iV
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L39-L40` → after: `L30-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L30-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L30-L34) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L39-L40)

```diff
-     async function Zk() {
-       return await (0, ck.e)(void 0, !0), (0, Qk.w)((0, Hk.l)())
+ 
+     function yV(VV, GV, FV, iV) {
+       (0, kV.reportClientError)(VV, GV, FV, !1, lV, {
+         context: iV
+       })
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L43-L58` → after: `L37-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L37-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L37-L39) · [Before (L43-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L43-L58)

```diff
-   44070: (kk, mk, Gk) => {
-     kk.exports = Gk.p + "static/media/bloxd_wasm_models_bg.ed78821669c1afda21e6.wasm"
-   },
-   44065: (kk, mk, Gk) => {
-     kk.exports = Gk.p + "static/media/bloxd_wasm_workers_bg.79d3b6fea9ae78a1e9f4.wasm"
-   },
-   44099: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => gk,
-       f: () => Ck,
-       j: () => ik,
-       m: () => Xk,
-       n: () => Pk,
-       r: () => Uk,
-       s: () => lk,
-       w: () => qk
+   41447: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       WasmTextureWorker: () => AV
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L60-L76` → after: `L41-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L41-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L41-L44) · [Before (L60-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L60-L76)

```diff
-     var Qk = Gk(3358),
-       hk = Gk(3378),
-       ck = Gk(41424),
-       xk = Gk(10358),
-       Hk = Gk(7574),
-       Jk = Gk(44082);
-     let dk = null,
-       Zk = !1;
-     const jk = new Map,
-       Mk = new Map;
-     let nk = null;
- 
-     function ek(kk) {
-       const mk = mk => kk.filter((kk => jk.get(kk)?.state === mk)).length,
-         Gk = mk("compiled");
-       return Gk > 0 && Gk === kk.length ? "compiled" : Gk + mk("compiling") > 0 ? "compiling" : "none"
- ... (1 more removed lines; see GitHub link above)
+     var kV = FV(460),
+       iV = FV(6188),
+       lV = FV(41449),
+       fV = FV.n(lV);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L79-L87` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L47) · [Before (L79-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L79-L87)

```diff
-       return nk ?? ek([...jk.keys()])
-     }
- 
-     function Uk(kk, mk, Gk) {
-       if (null === dk) dk = Rk(kk, mk, Gk?.memoryMaximumBytes);
-       else if (function(kk, mk, Gk) {
-           mk !== kk.build ? console.warn(`Bloxd wasm: ${mk.name} was asked for after ${kk.build.name} started loading, which this thread keeps`) : Gk.name !== kk.workers.name && console.warn(`Bloxd wasm: ${Gk.name} was asked for workers after ${kk.workers.name}, which this thread … [truncated]
-         }(dk, kk, mk), dk.recycled && null !== dk.Sj.compiled) return dk = pk(dk.build, dk.workers, dk.Sj.compiled, Gk?.memoryMaximumBytes ?? dk.memoryMaximumBytes), dk.loaded;
-       return Gk?.reloadFailedDownload && !Zk && (0, Qk.X)() && (Zk = !0, dk = Rk(dk.build, dk.workers, dk.memoryMaximumBytes)), dk.loaded
+       return fV()('(()=>{var VV={d:(GV,FV)=>{for(var kV in FV)VV.o(FV,kV)&&!VV.o(GV,kV)&&Object.defineProperty(GV,kV,{enumerable:!0,get:FV[kV]})},o:(VV,GV)=>Object.prototype.hasOwnProperty.call(VV,GV),r:VV=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(V … [truncated]
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L91` → after: `L55-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L55-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L55-L61) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L91)

```diff
-       return null !== dk && !dk.recycled && null !== dk.Sj.compiled && "ready" === (0, Qk.t)() && (0, Qk.h)() === dk.build && "function" === typeof dk.build.bindings.Dn
+       return XV ??= (async () => (0, IV.e)((() => (0, yV.I)(new URL(new URL(new FV.U(FV(41471)).href, globalThis.location?.href).href), (0, dV.e)("bloxd_wasm_textures", "optional")))))().catch((VV => {
+         throw function(VV, GV) {
+           return new Error(`${VV}: ${GV instanceof Error?`${GV.name}: ${GV.message}`:String(GV)}`, {
+             cause: GV
+           })
+         }((0, yV.N)(VV), VV)
+       })), XV
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L95-L101` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L69) · [Before (L95-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L95-L101)

```diff
-       return !(null === dk || !gk()) && (dk.build.bindings.Dn(), (0, Qk._)(), Mk.clear(), dk = {
-         ...dk,
-         loaded: (0, hk.h)((kk => {
-           kk(!1)
-         })),
-         recycled: !0
-       }, !0)
+       return "undefined" === typeof WebAssembly
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L104-L121` → after: `L75-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L75-L76) · [Before (L104-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L104-L121)

```diff
-     function pk(kk, mk, Gk, hk) {
-       const ck = (0, Qk.z)((() => ((0, Hk.s)(), Mk.clear(), Mk.set(kk.name, {
-         path: "Sj",
-         ms: 0
-       }), Mk.set(mk.name, {
-         path: "Sj",
-         ms: 0
-       }), Promise.resolve(Gk))), kk, hk);
-       return {
-         build: kk,
-         workers: mk,
-         memoryMaximumBytes: hk,
-         loaded: ck,
-         Sj: {
-           compiled: Gk
-         },
- ... (2 more removed lines; see GitHub link above)
+     function wV(VV) {
+       return "" === VV ? [] : VV.split("\0")
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L125-L136` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L80-L81) · [Before (L125-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L125-L136)

```diff
-       if (null === dk) return (0, hk.h)((kk => {
-         kk(!1)
-       }));
-       if (!dk.recycled && (0, Qk.V)()) {
-         const {
-           build: mk,
-           workers: Gk,
-           Sj: Qk
-         } = dk, hk = kk ?? dk.memoryMaximumBytes;
-         dk = null === Qk.compiled ? Rk(mk, Gk, hk) : pk(mk, Gk, Qk.compiled, hk)
-       }
-       return dk.loaded
+       if ("" !== VV)
+         for (const GV of VV.split("\n")) console.error(GV)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L139-L156` → after: `L84-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L84-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L84-L117) · [Before (L139-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L139-L156)

```diff
-     function Ck(kk, mk, Gk) {
-       if (null !== dk) return (0, hk.g)([]);
-       const Qk = kk.filter((kk => !jk.has(kk.name))).map((kk => {
-         const Qk = new AbortController,
-           Hk = () => {
-             Zk.downloaded = !1, null !== dk && Qk.abort()
-           },
-           Zk = {
-             compiled: (0, ck.e)((() => (0, Jk.d)(kk, (0, xk.c)(kk.name, "ahead"), {
-               priority: mk,
-               Nm: Qk.signal,
-               onProgress: Gk,
-               onDownloaded: () => {
-                 Zk.downloaded = !0
-               },
-               onRefetch: Hk,
- ... (2 more removed lines; see GitHub link above)
+     function OV(VV, GV) {
+       return async function(VV, GV) {
+         const FV = Object.keys(VV),
+           kV = [],
+           iV = new Map,
+           lV = new Uint32Array(FV.length);
+         for (const [fV, KV] of FV.entries()) {
+           const {
+             url: GV
+           } = VV[KV];
+           iV.has(GV) || (iV.set(GV, kV.length), kV.push(GV)), lV[fV] = iV.get(GV)
+         }
+         return {
+           sources: await GV(kV),
+           names: FV.join("\0"),
+           sourceOfName: lV
+ ... (18 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L158-L171` → after: `L119-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L119-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L119-L129) · [Before (L158-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L158-L171)

```diff
-             }))),
-             cancel: Qk,
-             downloaded: !1,
-             state: "compiling"
-           };
-         return jk.set(kk.name, Zk), (0, hk.h)((mk => {
-           (0, hk.s)(Zk.compiled, (() => {
-             Zk.downloaded = !0, Zk.state = "compiled", mk()
-           }), (Gk => {
-             Zk.state = "failed", Qk.signal.aborted || console.warn(`Bloxd wasm: ${kk.name}'s compile ahead of the load failed: the load compiles it afresh`, Gk), mk()
-           }))
-         }))
-       }));
-       return (0, hk.g)(Qk)
+             })));
+             return new Map(GV)
+           } finally {
+             GV.removeEventListener("abort", kV)
+           }
+         }(VV.filter((VV => !VV.startsWith("data:"))), GV);
+         return Promise.all(VV.map((VV => {
+           var GV;
+           return (0, YV.e)(null !== (GV = FV.get(VV)) && void 0 !== GV ? GV : VV)
+         })))
+       }))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L174-L202` → after: `L132-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L132-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L132-L134) · [Before (L174-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L174-L202)

```diff
-     function Rk(kk, mk, Gk) {
-       nk ??= ek(mk.name === kk.name ? [kk.name] : [kk.name, mk.name]);
-       const ck = {
-           compiled: null
-         },
-         xk = (0, Qk.z)((async () => {
-           (0, Hk.s)(), Mk.clear();
-           const Gk = Lk(kk),
-             Qk = mk.name === kk.name ? Gk : Lk(mk);
-           for (const {
-               cancel: kk
-             }
-             of jk.values()) kk.abort();
-           jk.clear(), await (0, hk.g)([Gk, Qk]);
-           const xk = await Gk,
-             Jk = await Qk;
- ... (13 more removed lines; see GitHub link above)
+     function tV(VV, GV) {
+       const FV = eV.k.from(VV, GV ? eV.g.Optional : eV.g.Error);
+       return FV.code !== eV.g.Fetch && FV.code !== eV.g.Error && (0, jV.f)(FV.message), FV
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L206` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L138) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L206)

```diff
-       return Mk.get(kk)
+       return VV.message ? new Error(`the texture worker failed: ${VV.message}`) : new eV.k(eV.g.Load, "the texture worker failed to start")
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L208-L224` → after: `L140-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L140-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L140-L312) · [Before (L208-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L208-L224)

```diff
- 
-     function Lk(kk) {
-       let mk = performance.now();
-       const Gk = jk.get(kk.name);
-       jk.delete(kk.name);
-       const Qk = !0 === Gk?.downloaded ? Gk : void 0;
-       return void 0 !== Gk && void 0 === Qk && Gk.cancel.abort(), (0, hk.h)(((Gk, xk) => {
-         const Hk = (Qk, hk) => {
-             Mk.set(kk.name, {
-               path: hk,
-               ms: performance.now() - mk
-             }), Gk(Qk)
-           },
-           Jk = () => {
-             (0, hk.s)(Ik(kk, "load", {}, (() => {
-               (0, ck.k)() && (mk = performance.now())
- ... (1 more removed lines; see GitHub link above)
+     class AV {
+       constructor(VV) {
+         this.worker = VV, this.failure = void 0, this.abandonStep = null, VV.addEventListener("error", (VV => {
+           VV.preventDefault(), this.failure ??= qV(VV)
+         }))
+       }
+       static async generateRequired(VV, GV, FV, lV) {
+         let fV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : eV.b,
+           yV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
+         const IV = function() {
+           if (RV()) return "this browser has no WebAssembly";
+           const VV = (0, LV.s)();
+           return "compile" === VV || "instantiate" === VV ? `the core wasm didn't load here (${(0,LV.h)()})` : null
+         }();
+         if (null !== IV) throw tV(new eV.k(eV.g.Load, IV), !1);
+         let dV;
+ ... (157 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L226-L227` → after: `L314-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L314-L315) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L226-L227)

```diff
-                 module: mk,
-                 path: Gk
+                 reason: FV,
+                 stack: kV
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L229-L230` → after: `L317-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L317-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L317-L324) · [Before (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L229-L230)

```diff
-               Hk(mk, Gk)
-             }), xk)
+               const iV = new Error(TV(FV, GV));
+               void 0 !== kV && (iV.stack = kV);
+               return iV
+             }(IV, fV)) : IV.type !== VV.type ? iV(new Error(`the texture worker answered ${IV.type} to ${VV.type}`)) : kV(IV))
+           }, this.worker.onerror = VV => {
+             yV(), iV(qV(VV))
+           }, this.worker.onmessageerror = () => {
+             yV(), iV(new Error("the texture worker's answer couldn't be read"))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L232-L235` → after: `L326-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L326-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L326-L336) · [Before (L232-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L232-L235)

```diff
-         void 0 === Qk ? Jk() : (0, hk.s)(Qk.compiled, (kk => {
-           Hk(kk, "ahead")
-         }), Jk)
-       }))
+           try {
+             this.worker.postMessage(VV, GV), KV = (0, eV.o)((() => {
+               yV();
+               const GV = new eV.k("required" === VV.type ? `${eV.g.Stalled}${lV}` : eV.g.Optional, TV("the texture worker stopped responding", fV));
+               iV(GV)
+             }))
+           } catch (IV) {
+             yV(), iV(IV)
+           }
+         }))
+       }
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L237-L243` → after: `L338-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L338-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L338-L340) · [Before (L237-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L237-L243)

```diff
-     async function ik(kk, mk) {
-       const {
-         module: Gk
-       } = await Ik(kk, "optional", {
-         retries: mk
-       });
-       return Gk
+ 
+     function TV(VV, GV) {
+       return GV > 0 ? `${VV}, its module's memory ${Math.round(GV/2**20)} MiB` : VV
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L245-L249` → after: `L342-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L342-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L342-L353) · [Before (L245-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L245-L249)

```diff
-     async function Ik(kk, mk) {
-       let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
-         Qk = arguments.length > 3 ? arguments[3] : void 0;
-       const hk = () => (Qk?.(), (0, Jk.h)(kk, (0, xk.c)(kk.name, mk), Gk));
-       return await ("optional" === mk ? (0, ck.h)(hk) : (0, ck.e)(hk))
+   },
+   41457: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => kV,
+       c: () => iV,
+       d: () => lV
+     });
+     const kV = 1024,
+       iV = 1024 * kV;
+ 
+     function lV(VV) {
+       return (VV / iV).toFixed(1)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L252` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L356) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L252)

```diff
-   44061: (kk, mk, Gk) => {
+   41463: (VV, GV, FV) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L255` → after: `L359-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L359-L360) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L255)

```diff
-       g: () => Qk
+       d: () => lV,
+       f: () => IV
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L257-L260` → after: `L362-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L362-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L362-L380) · [Before (L257-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L257-L260)

```diff
-     const Qk = {
-       name: "bloxd_wasm_workers",
-       url: function() {
-         return new Gk.U(Gk(44065))
+     var kV = FV(15);
+     const iV = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
+ 
+     function lV(VV) {
+       if (VV instanceof WebAssembly.RuntimeError) return !0;
+       const GV = VV instanceof Error ? VV.stack : void 0;
+       return "string" === typeof GV && iV.test(GV)
+     }
+     const fV = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;
+ 
+     function KV(VV) {
+       var GV;
+       let FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
+       if (!(VV instanceof Error) || !fV.test(VV.message)) return {};
+       if (!("detached" in FV)) return {
+         arrayBufferDetached: "absent"
+ ... (3 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L262-L266` → after: `L382-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L382-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L382-L419) · [Before (L262-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L262-L266)

```diff
-     };
-     const hk = {
-       name: "bloxd_wasm_models",
-       url: function() {
-         return new Gk.U(Gk(44070))
+     }
+     const yV = 500;
+ 
+     function IV(VV) {
+       let GV = "[object Object]";
+       try {
+         GV = String(VV)
+       } catch {}
+       if ("[object Object]" !== GV) return GV;
+       try {
+         var FV, kV;
+         return null !== (FV = null === (kV = JSON.stringify(VV)) || void 0 === kV ? void 0 : kV.slice(0, yV)) && void 0 !== FV ? FV : GV
+       } catch {
+         return GV
+       }
+     }
+ ... (22 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L270` → after: `L423-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L423-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L423-L426) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L270)

```diff
-   41424: (kk, mk, Gk) => {
+   41471: (VV, GV, FV) => {
+     VV.exports = FV.p + "static/media/bloxd_wasm_textures_bg.6913099c14bae9764a79.wasm"
+   },
+   41465: (VV, GV, FV) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L273-L274` → after: `L429-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L429-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L429-L430) · [Before (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L273-L274)

```diff
-       h: () => dk,
-       k: () => Zk,
+       i: () => IV,
+       m: () => dV,
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L277` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L433) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L277)

```diff
-     var Qk = Gk(3378);
+     var kV = FV(3382);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L282` → after: `L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L438) · [Before (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L282)

```diff
-         const kk = (0, Qk.h)((kk => {
+         const VV = (0, kV.k)((VV => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L293` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L449) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L293)

```diff
-       return (0, Qk.h)((mk => {
+       return (0, kV.k)((GV => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L297` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L453) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L297)

```diff
-         (0, Qk.s)(kk, Gk, Gk)
+         (0, kV.x)(VV, FV, FV)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L302` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L458) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L302)

```diff
-       return (0, Qk.h)(((Gk, hk) => {
+       return (0, kV.k)(((FV, iV) => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L309` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L465) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L309)

```diff
-           }(0, Qk.s)(kk, Gk, hk)
+           }(0, kV.x)(VV, FV, iV)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L311` → after: `L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L467) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L311)

```diff
-         (0, Qk.s)(kk, ck, ck)
+         (0, kV.x)(VV, lV, lV)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L324` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L480) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L324)

```diff
-         Gk = Hk((0, Qk.h)((kk => {
+         FV = KV((0, kV.k)((VV => {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L329` → after: `L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L485) · [Before (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L329)

```diff
-               (0, Qk.s)((0, Qk.h)((kk => {
+               (0, kV.x)((0, kV.k)((VV => {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L336` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L492) · [Before (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L336)

```diff
-                   (0, Qk.s)(Gk, ck, ck)
+                   (0, kV.x)(FV, lV, lV)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L341` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L497) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L341)

```diff
-           (0, Qk.s)(mk, ck, ck)
+           (0, kV.x)(GV, lV, lV)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L350` → after: `L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L506) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L350)

```diff
-   10358: (kk, mk, Gk) => {
+   10381: (VV, GV, FV) => {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L352` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L508) · [Before (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L352)

```diff
-       c: () => xk
+       e: () => fV
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L354` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L510) · [Before (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L354)

```diff
-     var Qk = Gk(3363);
+     var kV = FV(3376);
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L356-L367` → after: `L512-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L512-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L512-L523) · [Before (L356-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L356-L367)

```diff
-       bloxd_wasm: () => "1588cb9bbdee13f0053759b5a58740c0f1fa26c3a2dd67120be4d43ae1b5bbaf",
-       bloxd_wasm_client: () => "76e233cfbf52a556d608282fc9ff8a1d30d2cbcb09e6f2b0ce78f6d33806433b",
-       bloxd_wasm_workers: () => "acb2639dd31e8995720a2bdd32eef36e4e9961076f9378e998a8ff2ea6af3ddd",
-       bloxd_wasm_models: () => "765a12d1f152b7a90d24cbe5ff2fbb41cc99e52b981225f3486e07cd111ca950",
-       bloxd_wasm_webgpu: () => "87b175f232207d5be32030488dde2c6628903d144fdb599f8ef24db4c87267c3",
-       bloxd_wasm_webgl: () => "22913a9318f812e94a363042831d002136b634cc4d8bcf26b0db7047e1290c58",
-       bloxd_wasm_webgl1: () => "3a50a6d447ccace5c7159178f38c261aee252e6f13008c6700de2622a44947d7",
-       bloxd_wasm_replay: () => "f97cd3f32f2d450e49d6c5b2f9667582524c9288e189b5bb24dd404e6b20d517",
-       bloxd_wasm_recorder: () => "e85551c38d36dd885fc71dc82efcfc8501283652f763a4de1f61f61875385c06",
-       bloxd_wasm_anim: () => "769b662ea827ada901daa79597f57f7037362c3ad13b2378edc432042e28b692",
-       bloxd_wasm_textures: () => "bb7e919be9910aaa703af5eecd0c919a54eb1f94bf38e82f3fc3222b84713507",
-       bloxd_wasm_shader_pack: () => "678d91441cee240b68f01589804c9e0dcaaf9369253c7272497c27b03035a76b"
+       bloxd_wasm: () => "faad68e291a93e90f5683bbe10c7297d0a6af583296540c0c555d41a6ad8562c",
+       bloxd_wasm_client: () => "a7f74cd7c62b500344627c644b4b3aa840848b3ceb1ed79c3981104712054204",
+       bloxd_wasm_workers: () => "63f4ab4e95ca4473984320215771d88803277dcd8b72f6b43734e7bec6b517c4",
+       bloxd_wasm_models: () => "6d517c05385089173f3e7e89cebc8c80a5ed990f832cb7d613285ad31ddf04af",
+       bloxd_wasm_webgpu: () => "dd86d9a58b52af6be52186168e5f8d84e4f5d4c9b30738c8cf405044252256aa",
+       bloxd_wasm_webgl: () => "8a4dbf4ae3ed201f118d3d9aa6f57159edc1265c798eb7a90547bfa45eb3786d",
+       bloxd_wasm_webgl1: () => "4ff53b493098b0de453f5212531ab3adf5de525d953e812ec89fa29d6edae1b8",
+       bloxd_wasm_replay: () => "cca838c5ce731a7a562d205a15913a80ccccd5ee122a7d83ba08cfe22477bd8d",
+       bloxd_wasm_recorder: () => "52710b253107c2e3c4152197e18a47747e303d22ec6b8bd73ea7c4867c925438",
+       bloxd_wasm_anim: () => "5e70632cea77dc935b1fdbd0a7bea2e9936a05eab563e85d2f758b02d02a00e8",
+       bloxd_wasm_textures: () => "dd42de4f978ebe1c59793a92bd314bd2d168de3b7693a43a0cf54a117ca8cc95",
+       bloxd_wasm_shader_pack: () => "e8024a29fc9fe6cdf07521d3714cd56f8787d87244a67aedcff14c0cfdfc9464"
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L369` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L525) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L369)

```diff
-     var ck = Gk(7574);
+     var lV = FV(7670);
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L376` → after: `L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L532) · [Before (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L376)

```diff
-           (0, ck.p)(kk, mk)
+           (0, lV.k)(VV, GV)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L379-L568` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L535) · [Before (L379-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L379-L568)

```diff
-           (0, ck.p)(kk, "reload")
-         }
-       };
-       throw new Qk.l(`${kk} has no release digest, so this build refuses it`)
-     }
-   },
-   44088: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       b: () => Zk,
-       e: () => jk,
-       h: () => dk,
-       j: () => Jk
-     });
-     var Qk = Gk(3371),
-       hk = Gk(3363),
-       ck = Gk(44090);
- ... (174 more removed lines; see GitHub link above)
+           (0, lV.k)(VV, "reload")
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L733-L922` → after: `L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/200.js#L538) · [Before (L733-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/200.js#L733-L922)

```diff
-       let vk = !1;
-       Gk.addEventListener("abort", (() => {
-         vk && pk.markWorkerFailed(), Tk(new Error(`${kk} stalled`))
-       }), {
-         once: !0
-       }), (0, ck.s)(Mk, (() => {}), Tk);
-       try {
-         let Jk;
-         try {
-           Jk = await fetch(kk, {
-             signal: Gk
-           })
-         } catch (Dk) {
-           throw new Error(`Fetching ${kk} failed: ${(0,Qk.g)(Dk)}`)
-         }
-         const {
- ... (174 more removed lines; see GitHub link above)
+       throw new kV.j(`${VV} has no release digest, so this build refuses it`)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/201.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/201.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L4` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/201.js#L4-L22) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/201.js#L4)

```diff
-   10371: (kk, mk, Gk) => {
+   44061: (VV, GV, FV) => {
+     FV.d(GV, {
+       c: () => KV,
+       d: () => yV
+     });
+     var kV = FV(41465),
+       iV = FV(44064),
+       lV = FV(5946),
+       fV = FV(3151);
+ 
+     function KV() {
+       (0, fV.h)() && (0, kV.n)()
+     }
+ 
+     function yV() {
+       (0, lV.l)() && (0, iV.g)()
+ ... (3 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L7` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/201.js#L25) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/201.js#L7)

```diff
-       shaderPackTextures: () => Hk
+       d: () => dV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L9` → after: `L27-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L27-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/201.js#L27-L65) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/201.js#L9)

```diff
-     var Qk = Gk(8058);
+     var kV = FV(44090),
+       iV = FV(44042),
+       lV = FV(6887),
+       fV = FV(1021),
+       KV = FV(41710),
+       yV = FV(44061);
+     async function IV(VV, GV) {
+       return await Promise.all([(0, lV.k)(void 0, !0), (0, fV.p)()]), (0, yV.c)(), (0, yV.d)(), (0, kV.p)(VV, iV.f, {
+         ...GV,
+         memoryMaximumBytes: (0, KV.l)()
+       })
+     }
+     async function dV() {
+       return await (0, lV.k)(void 0, !0), (0, kV.s)((0, KV.l)())
+     }
+   },
+ ... (23 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L11-L20` → after: `L67-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L67-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/201.js#L67-L452) · [Before (L11-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/201.js#L11-L20)

```diff
-       ck = null;
- 
-     function xk() {
-       return ck ??= Promise.all([Gk.e(100), Gk.e(175)]).then((() => Gk(43909))).then((kk => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: mk,
-           textureNameToIndex: Gk,
-           textureAnimationData: ck
-         } = kk;
-         return hk ??= (0, Qk.i)(Gk, ck, mk), hk
+       dV = !1;
+     const XV = new Map,
+       MV = new Map;
+     let LV = null;
+ 
+     function jV(VV) {
+       const GV = GV => VV.filter((VV => XV.get(VV)?.state === GV)).length,
+         FV = GV("compiled");
+       return FV > 0 && FV === VV.length ? "compiled" : FV + GV("compiling") > 0 ? "compiling" : "none"
+     }
+ 
+     function RV() {
+       return LV ?? jV([...XV.keys()])
+     }
+ 
+     function eV(VV, GV, FV) {
+ ... (370 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L23-L26` → after: `L455-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L455-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/201.js#L455-L922) · [Before (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/201.js#L23-L26)

```diff
- 
-     function Hk() {
-       if (null === hk) throw new Error("Shader pack textures read before loadShaderPackTextures");
-       return hk
+   },
+   44078: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => XV,
+       g: () => RV,
+       k: () => LV,
+       n: () => MV,
+       r: () => eV
+     });
+     const kV = "bloxd-wasmDownloaded",
+       iV = "bloxd-wasmFilled",
+       lV = 12;
+ 
+     function fV(VV) {
+       return VV.pathname.slice(VV.pathname.lastIndexOf("/") + 1)
+     }
+ ... (452 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/202.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/202.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783)

#### 1. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/202.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/202.js#L2)

```diff
- export const ids = [201, 202, 206];
+ export const ids = [202];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L4-L180` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/202.js#L4) · [Before (L4-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/202.js#L4-L180)

```diff
-   10383: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       forgetOwnShaderPack: () => Ck,
-       forgetShaderPackActiveHint: () => wk,
-       isOtherApiVersion: () => Sk,
-       isShaderPackActive: () => Tk,
-       loadOwnShaderPack: () => qk,
-       pageShaderPackValidationVersion: () => uk,
-       reconcileStoredShaderPackHint: () => ak,
-       removeShaderPack: () => ik,
-       removeShaderPackIf: () => Ik,
-       replaceShaderPack: () => Rk,
-       restoreOwnShaderPack: () => pk,
-       saveShaderPack: () => gk,
-       shaderPackNeedsCheck: () => Dk,
-       storedPackOutcome: () => vk,
- ... (161 more removed lines; see GitHub link above)
+   10393: (VV, GV, FV) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L182` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/202.js#L6) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/202.js#L182)

```diff
-       b: () => xk,
+       e: () => fV,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L185` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/202.js#L9) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/202.js#L185)

```diff
-     var Qk = Gk(8058);
+     var kV = FV(8124);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L190` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/202.js#L14) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/202.js#L190)

```diff
-       return ck ??= Promise.all([Gk.e(100), Gk.e(175)]).then((() => Gk(43909))).then((kk => {
+       return lV ??= Promise.all([FV.e(100), FV.e(176)]).then((() => FV(43867))).then((VV => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L196` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/202.js#L20) · [Before (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/202.js#L196)

```diff
-         return hk ??= (0, Qk.i)(Gk, ck, mk), hk
+         return iV ??= (0, kV.o)(FV, lV, GV), iV
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/203.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/203.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/203.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/203.js#L2)

```diff
- export const ids = [203];
+ export const ids = [202, 203, 207];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L4-L3033` → after: `L4-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L4-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/203.js#L4-L33) · [Before (L4-L3033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/203.js#L4-L3033)

```diff
-   13099: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       b: () => ck,
-       f: () => Jk,
-       h: () => xk,
-       l: () => Zk,
-       p: () => jk,
-       r: () => nk,
-       t: () => Mk
-     });
-     var Qk = Gk(906),
-       hk = Gk(7066);
- 
-     function ck(kk) {
-       return xk(kk) === Qk.c.gameOrPluginOnPlayerAuthRejected.code
-     }
- ... (3014 more removed lines; see GitHub link above)
+   10411: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       forgetOwnShaderPack: () => OV,
+       forgetShaderPackActiveHint: () => UV,
+       isOtherApiVersion: () => BV,
+       isShaderPackActive: () => pV,
+       loadOwnShaderPack: () => oV,
+       pageShaderPackValidationVersion: () => mV,
+       reconcileStoredShaderPackHint: () => CV,
+       removeShaderPack: () => TV,
+       removeShaderPackIf: () => cV,
+       replaceShaderPack: () => tV,
+       restoreOwnShaderPack: () => wV,
+       saveShaderPack: () => gV,
+       shaderPackNeedsCheck: () => DV,
+       storedPackOutcome: () => aV,
+ ... (14 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L3586-L3589` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/203.js#L37-L41) · [Before (L3586-L3589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/203.js#L3586-L3589)

```diff
-         atlasSheets: kk.blockAtlasUrls,
-         texture: mk => {
-           var Gk, Qk, ck;
-           return null !== (Gk = null !== (Qk = null !== (ck = kk.animatedBlockTextures[mk]) && void 0 !== ck ? ck : kk.rotatedBlockTextures[mk]) && void 0 !== Qk ? Qk : hk.d[mk]) && void 0 !== Gk ? Gk : null
+         manifest: VV.manifest,
+         files: (0, kV.v)(VV.files),
+         validation: GV,
+         ...FV && {
+           listing: FV
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L3621-L3700` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/203.js#L47-L50) · [Before (L3621-L3700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/203.js#L3621-L3700)

```diff
-       const {
-         width: mk,
-         height: Gk
-       } = kk, hk = Math.max(1, Math.min(Gk, jk)), ck = (0, Qk.i)(mk, hk, {
-         willReadFrequently: !0
-       });
-       if (!ck) throw new Error("no 2D context to read the texture back");
-       ck.globalCompositeOperation = "copy";
-       const xk = new Uint8Array(mk * Gk * 4);
-       for (let Qk = 0; Qk < Gk; Qk += hk) {
-         const Hk = Math.min(hk, Gk - Qk);
-         ck.drawImage(kk, 0, Qk, mk, Hk, 0, 0, mk, Hk), xk.set(ck.getImageData(0, 0, mk, Hk).data, Qk * mk * 4)
-       }
-       return {
-         width: mk,
-         height: Gk,
- ... (64 more removed lines; see GitHub link above)
+       return Object.keys(VV.files).map((GV => ({
+         path: GV,
+         source: VV.files[GV]
+       })))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L3702` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/203.js#L52) · [Before (L3702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/203.js#L3702)

```diff
-     const ek = [2e3, 1e4, 3e4, 6e4, 12e4];
+     let RV = Promise.resolve();
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L3832` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/203.js#L55-L56) · [Before (L3832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/203.js#L3832)

```diff
-       return "fetch" === kk || "timeout" === kk || "integrity" === kk ? "download" : "browser"
+       const GV = RV.then(VV);
+       return RV = GV.catch((() => {})), GV
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L3847-L3871` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/203.js#L60-L63) · [Before (L3847-L3871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/203.js#L3847-L3871)

```diff
-       return "download" === kk ? {
-         icon: "wifi",
-         title: "wasmScreens:downloadFailedTitle",
-         help: "wasmScreens:downloadFailedHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       } : "memory" === kk || "noContext" === kk || "graphicsLost" === kk ? {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${kk}Title`,
-         help: `wasmUnsupported:${kk}Help${mk?"App":""}`,
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
- ... (9 more removed lines; see GitHub link above)
+       return eV((async () => {
+         const FV = await qV(VV, GV);
+         return FV && void 0 === VV.preset && await lV.g.removeItem(XV), FV
+       }))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L3875-L3878` → after: `L67-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L67-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/203.js#L67-L70) · [Before (L3875-L3878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/203.js#L3875-L3878)

```diff
-       return {
-         ...ck(kk, mk),
-         help: mk ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${kk}StillHelp`
-       }
+       return eV((async () => {
+         const FV = await (0, IV.i)(!0);
+         return !(null !== FV && void 0 === FV.preset && !await lV.g.setItem(XV, FV)) && (null === VV ? (await AV(), !0) : qV(VV, GV))
+       }))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L3882-L3890` → after: `L74-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L74-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/203.js#L74-L78) · [Before (L3882-L3890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/203.js#L3882-L3890)

```diff
-       return {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${kk}Title`,
-         help: "wasmScreens:noContextHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       }
+       return eV((async () => {
+         var GV;
+         const FV = null !== (GV = await lV.g.getItem(XV)) && void 0 !== GV ? GV : null;
+         return null !== FV && await qV(FV, VV) ? (await lV.g.removeItem(XV), FV) : null
+       }))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L3892-L3904` → after: `L80-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L80-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/203.js#L80-L82) · [Before (L3892-L3904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/203.js#L3892-L3904)

```diff
- 
-     function Jk(kk, mk) {
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:crashTitle",
-         help: mk ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
-         helpValues: {
-           code: kk.code
-         },
-         discordLink: mk,
-         confirm: "general:reload",
-         cancel: "general:back"
-       }
+     async function oV() {
+       var VV;
+       return null !== (VV = await lV.g.getItem(XV)) && void 0 !== VV ? VV : null
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L3908-L3916` → after: `L86-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/203.js#L86-L88) · [Before (L3908-L3916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/203.js#L3908-L3916)

```diff
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:turnstilePageTitle",
-         help: "wasmScreens:turnstilePageHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:ok",
-         cancel: null
-       }
+       return eV((async () => {
+         await lV.g.removeItem(XV)
+       }))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L3920-L3930` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/203.js#L92) · [Before (L3920-L3930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/203.js#L3920-L3930)

```diff
-       return {
-         icon: "wifi",
-         title: "wasmScreens:disconnectedTitle",
-         help: Gk ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
-         helpValues: {
-           reason: kk.reason
-         },
-         discordLink: null === kk.name,
-         confirm: mk ? "general:reconnect" : kk.requiresRefresh ? "general:reload" : "general:ok",
-         cancel: null
-       }
+       return eV((async () => JSON.stringify(await (0, IV.i)()) === JSON.stringify(VV) && (null === GV ? (await AV(), !0) : qV(GV, FV))))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L3932-L3943` → after: `L94-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L94-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/203.js#L94-L96) · [Before (L3932-L3943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/203.js#L3932-L3943)

```diff
-   },
-   41729: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => Jk,
-       g: () => dk
-     });
-     var Qk = Gk(110),
-       hk = Gk(6835);
-     const ck = "webgpuPipeline";
- 
-     function xk(kk) {
-       return kk.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
+     async function qV(VV, GV) {
+       const FV = await lV.g.setItem(IV.e, VV);
+       return FV && JV(VV, GV), FV
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L3945-L3954` → after: `L98-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L98-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/203.js#L98-L99) · [Before (L3945-L3954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/203.js#L3945-L3954)

```diff
-     let Hk = null;
- 
-     function Jk() {
-       if (null === Hk) try {
-         kk = (0, Qk.getBrowserName)(), mk = (0, Qk.getBrowserVersion)(), Gk = (0, Qk.getOperatingSystem)(), hk = (0, Qk.getOperatingSystemVersion)(), Hk = `${kk.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===mk?"unknown":xk(mk)}-${Gk}${void 0===hk?"":`_${xk(hk)}`}`
-       } catch (ck) {
-         console.warn("The user agent couldn't be read for its browser code", ck), Hk = "unknown"
-       }
-       var kk, mk, Gk, hk;
-       return Hk
+     async function AV() {
+       await lV.g.removeItem(IV.e), (0, KV.i)(null)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L3958-L3999` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/203.js#L103) · [Before (L3958-L3999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/203.js#L3958-L3999)

```diff
-       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
-       const mk = `WGPU-${Jk()}`,
-         Qk = (kk, Qk) => {
-           const {
-             reason: xk,
-             message: Hk
-           } = Qk, Jk = String(Hk);
-           if ((0, hk.z)(xk, Jk)) return;
-           const dk = {
-             pipeline: null !== kk && void 0 !== kk ? kk : "",
-             reason: String(xk),
-             browserMessage: Jk
-           };
-           Promise.resolve().then((() => Gk(41708))).then((kk => {
-             let {
-               reportCrash: Gk
- ... (26 more removed lines; see GitHub link above)
+       return eV(AV)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L4029-L4032` → after: `L107-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L107-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/203.js#L107-L110) · [Before (L4029-L4032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/203.js#L4029-L4032)

```diff
-       if (!kk) return 0;
-       const mk = qk.indexOf(kk);
-       if (mk <= 0) throw new Error(`"${kk}" is not a shader pack hook function`);
-       return mk
+       return eV((async () => {
+         const GV = await (0, IV.i)(!0);
+         return !(null === GV || !VV(GV)) && (await AV(), !0)
+       }))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L4035-L4039` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/203.js#L113-L114) · [Before (L4035-L4039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/203.js#L4035-L4039)

```diff
-     function Rk(kk) {
-       if (0 === kk) return null;
-       const mk = qk[kk];
-       if (void 0 === mk) throw new Error(`${kk} is not a shader pack hook function id`);
-       return mk
+     function pV(VV, GV) {
+       return "active" === aV(VV, GV).kind
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L4042-L4046` → after: `L117-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L117-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/203.js#L117-L146) · [Before (L4042-L4046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/203.js#L4042-L4046)

```diff
-     function Pk(kk) {
-       const mk = Qk.c.length;
-       return {
-         strict: kk >= mk,
-         program: Qk.c[kk % mk]
+     function aV(VV, GV) {
+       var FV;
+       if (null === VV) return {
+         kind: "none",
+         reason: "nothingStored"
+       };
+       if ((0, fV.p)(VV)) return {
+         kind: "active"
+       };
+       if (BV(VV)) return {
+         kind: "none",
+         reason: "otherApiVersion"
+       };
+       if (!1 === (null === (FV = VV.validation) || void 0 === FV ? void 0 : FV.ok) && (VV.validation.failedInGame || !VV.validation.fromRecheck)) return {
+         kind: "none",
+         reason: "failedWhenLoaded"
+ ... (14 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L4051` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/203.js#L151) · [Before (L4051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/203.js#L4051)

```diff
-       return Number(kk.strict) * Qk.c.length + Qk.c.indexOf(kk.program)
+       return !(0, iV.h)(VV.manifest.apiVersion)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L4055` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/203.js#L155) · [Before (L4055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/203.js#L4055)

```diff
-       return "" === kk ? [] : kk.split(" ")
+       return MV ??= VV.mJ((0, dV.shaderPackTextures)()), MV
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L4058-L4062` → after: `L158-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L158-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/203.js#L158-L160) · [Before (L4058-L4062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/203.js#L4058-L4062)

```diff
-     function Ik(kk) {
-       if (null === kk) return 0;
-       if (kk === Qk.m) return ek;
-       if (kk === Qk.i) return Xk;
-       throw new Error(`"${kk}" is not what bloxdSky calls`)
+     function DV(VV, GV) {
+       var FV;
+       return (null === (FV = VV.validation) || void 0 === FV ? void 0 : FV.headerVersion) !== mV(GV)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L4066-L4082` → after: `L164-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L164-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/203.js#L164-L167) · [Before (L4066-L4082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/203.js#L4066-L4082)

```diff
-       const mk = {
-         variantFlags: new Uint16Array(hk),
-         hooks: new Uint8Array(hk * ck),
-         moduleCodes: Array(hk).fill(""),
-         reads: Array(2 * hk).fill("")
-       };
-       for (const Gk of kk) {
-         const kk = Lk(Gk.key),
-           Qk = (kk, mk) => null === Gk.hooks.surface || Gk.reads.fragment.includes(kk) ? 0 : mk;
-         mk.variantFlags[kk] = (Gk.sceneDepth ? xk : 0) | (Gk.movesVertices ? Hk : 0) | (Gk.sunShadow ? Jk : 0) | (Gk.airShadow ? dk : 0) | (Gk.discards ? Zk : 0) | Qk("localPosition", jk) | Qk("enchantSpeed", Mk) | Qk("enchantTier", nk) | Ik(Gk.sky) | (Gk.noise ? Uk : 0) | (Gk.st … [truncated]
-       }
-       if (kk.some((kk => void 0 !== kk.retryModuleCode))) {
-         const Gk = Array(hk).fill("");
-         for (const mk of kk) Gk[Lk(mk.key)] = mk.retryModuleCode ?? "";
-         mk.moduleCodes.push(...Gk)
-       }
- ... (1 more removed lines; see GitHub link above)
+       return eV((async () => {
+         const GV = await (0, IV.i)(!0);
+         (null !== VV || null !== GV && null !== (0, fV.s)(GV)) && JV(GV, VV)
+       }))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L4085-L4120` → after: `L170-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L170-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/203.js#L170-L172) · [Before (L4085-L4120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/203.js#L4085-L4120)

```diff
-     function vk(kk) {
-       const {
-         hooks: mk,
-         moduleCodes: Gk,
-         reads: jk
-       } = kk;
-       return Array.from(kk.variantFlags, ((kk, Mk) => {
-         const nk = Mk * ck,
-           qk = Gk[hk + Mk];
-         return {
-           key: Pk(Mk),
-           hooks: {
-             vertex: Rk(mk[nk]),
-             surface: Rk(mk[nk + 1]),
-             light: Rk(mk[nk + 2])
-           },
- ... (20 more removed lines; see GitHub link above)
+     function UV() {
+       return eV((async () => {
+         (0, KV.i)(null)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L4124` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/203.js#L180) · [Before (L4124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/203.js#L4124)

```diff
-   41824: (kk, mk, Gk) => {
+   10393: (VV, GV, FV) => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L4135-L4141` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/203.js#L183) · [Before (L4135-L4141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/203.js#L4135-L4141)

```diff
-       h: () => Qk,
-       k: () => Xk,
-       o: () => nk,
-       q: () => qk,
-       s: () => Zk,
-       w: () => jk,
-       z: () => ck
+       shaderPackTextures: () => KV
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L4143-L4209` → after: `L185-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L185-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/203.js#L185-L187) · [Before (L4143-L4209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/203.js#L4143-L4209)

```diff
-     const Qk = 3,
-       hk = 0,
-       ck = 1,
-       xk = 2,
-       Hk = {
-         uniform: 3,
-         Yn: 4,
-         special: 5,
-         volume: 6,
-         sampler: 7,
-         entities: 8,
-         entityGrids: 9
-       },
-       Jk = 10,
-       dk = {
-         uniform: 11,
- ... (51 more removed lines; see GitHub link above)
+     var kV = FV(8124);
+     let iV = null,
+       lV = null;
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L4212-L4229` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/203.js#L190) · [Before (L4212-L4229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/203.js#L4212-L4229)

```diff
-       const kk = new Uint8Array(jk * jk * 4);
-       for (let mk = 0; mk < kk.length; mk++) {
-         let Gk = mk ^ mk >>> 16;
-         Gk = Math.imul(Gk, 2146121005), Gk ^= Gk >>> 15, Gk = Math.imul(Gk, 2221713035), kk[mk] = (Gk ^ Gk >>> 16) >>> 24
-       }
-       return kk
-     }
- 
-     function lk(kk, mk) {
-       const Gk = new DataView(kk, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Xk),
-         [Qk, hk, ck, xk, Hk, Jk] = ek;
-       Gk.setFloat32(Qk.offset, mk.seconds, !0), Gk.setUint32(hk.offset, mk.lit ? 1 : 0, !0);
-       for (let dk = 0; dk < 3; dk++) Gk.setInt32(ck.offset + 4 * dk, mk.renderOffset[dk], !0), Gk.setFloat32(xk.offset + 4 * dk, mk.sunDirection[dk], !0), Gk.setFloat32(Hk.offset + 4 * dk, mk.eyePosition[dk], !0), Gk.setFloat32(Jk.offset + 4 * dk, mk.shadowDirection[dk], !0)
-     }
- 
-     function pk(kk) {
- ... (2 more removed lines; see GitHub link above)
+       return lV ??= Promise.all([FV.e(100), FV.e(176)]).then((() => FV(43867))).then((VV => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L4231-L4232` → after: `L192-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L192-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/203.js#L192-L194) · [Before (L4231-L4232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/203.js#L4231-L4232)

```diff
-           id: Qk,
-           rotation: hk
+           FORMER_BLOCK_IMAGE_NAMES: GV,
+           textureNameToIndex: FV,
+           textureAnimationData: lV
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L4234` → after: `L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/203.js#L196) · [Before (L4234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/203.js#L4234)

```diff
-         mk[Gk] = 65535 & Qk | (3 & hk) << 16
+         return iV ??= (0, kV.o)(FV, lV, GV), iV
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L4280-L4281` → after: `L200-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L200-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/203.js#L200-L202) · [Before (L4280-L4281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/203.js#L4280-L4281)

```diff
-     function Jk(kk) {
-       return kk.replace(/\s*\n\s*/g, " / ").slice(0, Hk)
+     function KV() {
+       if (null === iV) throw new Error("Shader pack textures read before loadShaderPackTextures");
+       return iV
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/204.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/204.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/204.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/204.js#L4)

```diff
-   10376: (kk, mk, Gk) => {
+   13126: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L8-L9` → after: `L3945-L4114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR3945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L3945-L4114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/204.js#L3945-L4114) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/204.js#L8-L9)

```diff
-       h: () => Lk,
-       k: () => Pk
+       g: () => KV,
+       k: () => fV,
+       l: () => IV,
+       o: () => kV,
+       p: () => lV
+     });
+     const iV = "https://discord.gg/playbloxd";
+ 
+     function lV(VV, GV) {
+       return "download" === VV ? {
+         icon: "wifi",
+         title: "wasmScreens:downloadFailedTitle",
+         help: "wasmScreens:downloadFailedHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+ ... (154 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L11` → after: `L4116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR4116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L4116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/204.js#L4116) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/204.js#L11)

```diff
-     var Qk = Gk(5892);
+     var kV = FV(5888);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L28` → after: `L4133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR4133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L4133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/204.js#L4133) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/204.js#L28)

```diff
-       qk = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", Qk.m, Qk.i];
+       oV = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", kV.l, kV.j];
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L33` → after: `L4138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR4138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L4138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/204.js#L4138) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/204.js#L33)

```diff
-       if (mk <= 0) throw new Error(`"${kk}" is not a shader pack hook function`);
+       if (GV <= 0) throw new Error(`"${VV}" is not a shader pack hook function`);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L40` → after: `L4145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR4145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L4145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/204.js#L4145) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/204.js#L40)

```diff
-       if (void 0 === mk) throw new Error(`${kk} is not a shader pack hook function id`);
+       if (void 0 === GV) throw new Error(`${VV} is not a shader pack hook function id`);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L45` → after: `L4150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR4150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L4150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/204.js#L4150) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/204.js#L45)

```diff
-       const mk = Qk.c.length;
+       const GV = kV.d.length;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L48` → after: `L4153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR4153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L4153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/204.js#L4153) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/204.js#L48)

```diff
-         program: Qk.c[kk % mk]
+         program: kV.d[VV % GV]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L53` → after: `L4158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR4158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L4158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/204.js#L4158) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/204.js#L53)

```diff
-       return Number(kk.strict) * Qk.c.length + Qk.c.indexOf(kk.program)
+       return Number(VV.strict) * kV.d.length + kV.d.indexOf(VV.program)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L62-L64` → after: `L4167-L4169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR4167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L4167-L4169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/204.js#L4167-L4169) · [Before (L62-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/204.js#L62-L64)

```diff
-       if (kk === Qk.m) return ek;
-       if (kk === Qk.i) return Xk;
-       throw new Error(`"${kk}" is not what bloxdSky calls`)
+       if (VV === kV.l) return jV;
+       if (VV === kV.j) return RV;
+       throw new Error(`"${VV}" is not what bloxdSky calls`)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L77` → after: `L4182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR4182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L4182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/204.js#L4182) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/204.js#L77)

```diff
-         mk.variantFlags[kk] = (Gk.sceneDepth ? xk : 0) | (Gk.movesVertices ? Hk : 0) | (Gk.sunShadow ? Jk : 0) | (Gk.airShadow ? dk : 0) | (Gk.discards ? Zk : 0) | Qk("localPosition", jk) | Qk("enchantSpeed", Mk) | Qk("enchantTier", nk) | Ik(Gk.sky) | (Gk.noise ? Uk : 0) | (Gk.st … [truncated]
+         GV.variantFlags[VV] = (FV.sceneDepth ? fV : 0) | (FV.movesVertices ? KV : 0) | (FV.sunShadow ? yV : 0) | (FV.airShadow ? IV : 0) | (FV.discards ? dV : 0) | kV("localPosition", XV) | kV("enchantSpeed", MV) | kV("enchantTier", LV) | cV(FV.sky) | (FV.noise ? eV : 0) | (FV.st … [truncated]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L109` → after: `L4214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR4214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L4214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/204.js#L4214) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/204.js#L109)

```diff
-           sky: 0 !== (kk & ek) ? Qk.m : 0 !== (kk & Xk) ? Qk.i : null,
+           sky: 0 !== (VV & jV) ? kV.l : 0 !== (VV & RV) ? kV.j : null,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L126` → after: `L4231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR4231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L4231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/204.js#L4231) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/204.js#L126)

```diff
-   41824: (kk, mk, Gk) => {
+   41860: (VV, GV, FV) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L128-L129` → after: `L4233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR4233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L4233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/204.js#L4233) · [Before (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/204.js#L128-L129)

```diff
-       D: () => dk,
-       E: () => Hk,
+       C: () => IV,
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L138-L139` → after: `L4243-L4244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR4243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L4243-L4244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/204.js#L4243-L4244) · [Before (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/204.js#L138-L139)

```diff
-       k: () => Xk,
-       o: () => nk,
+       i: () => RV,
+       m: () => LV,
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L141-L142` → after: `L4246-L4247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR4246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L4246-L4247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/204.js#L4246-L4247) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/204.js#L141-L142)

```diff
-       s: () => Zk,
-       w: () => jk,
+       u: () => dV,
+       y: () => XV,
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L151` → after: `L4256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR4256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L4256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/204.js#L4256) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/204.js#L151)

```diff
-         Yn: 4,
+         JL: 4,
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L206` → after: `L4311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR4311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L4311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/204.js#L4311) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/204.js#L206)

```diff
-           return `    ${mk}: ${Gk},\n`
+           return `    ${GV}: ${FV},\n`
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L208` → after: `L4313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR4313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L4313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/204.js#L4313) · [Before (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/204.js#L208)

```diff
-         mk = `@group(${Qk})`,
+         GV = `@group(${kV})`,
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L210` → after: `L4315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR4315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L4315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/204.js#L4315) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/204.js#L210)

```diff
-       return `struct ${Mk} {\n${kk}}\n${mk} @binding(${hk}) var<uniform> ${nk}: ${Mk};\n${mk} @binding(${Gk.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${mk} @binding(${Gk.sampler}) var bloxdNoiseSampler: sampler;\n`
+       return `struct ${MV} {\n${VV}}\n${GV} @binding(${iV}) var<uniform> ${LV}: ${MV};\n${GV} @binding(${FV.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${GV} @binding(${FV.sampler}) var bloxdNoiseSampler: sampler;\n`
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L245-L278` → after: `L4350-L4356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR4350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L4350-L4356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/204.js#L4350-L4356) · [Before (L245-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/204.js#L245-L278)

```diff
-   54510: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       SHADER_PACK_BUILT_IN_PRESETS: () => hk.e,
-       SHADER_PACK_INPUTS_BINDING: () => xk.e,
-       SHADER_PACK_INPUTS_GROUP: () => xk.h,
-       SHADER_PACK_INPUTS_SIZE: () => xk.k,
-       SHADER_PACK_INPUTS_VAR: () => xk.o,
-       SHADER_PACK_MODES: () => xk.q,
-       SHADER_PACK_NOISE_BINDINGS: () => xk.s,
-       SHADER_PACK_NOISE_SIZE: () => xk.w,
-       SHADER_PACK_PROGRAMS: () => Qk.c,
-       SHADER_PACK_SCENE_DEPTH_BINDING: () => xk.z,
-       SHADER_PACK_SKY_BINDINGS: () => xk.D,
-       SHADER_PACK_SUN_SHADOW_BINDINGS: () => xk.E,
-       SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => xk.F,
-       SHADER_PACK_TEXTURES_BINDING: () => xk.J,
- ... (18 more removed lines; see GitHub link above)
+   41913: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => kV,
+       f: () => lV,
+       h: () => yV,
+       i: () => fV,
+       l: () => iV
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L280-L283` → after: `L4358-L4389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR4358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L4358-L4389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/204.js#L4358-L4389) · [Before (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/204.js#L280-L283)

```diff
-     var Qk = Gk(5892),
-       hk = Gk(5890),
-       ck = Gk(10376),
-       xk = Gk(41824)
+     const kV = /^alloc_failed (\d+) bytes$/;
+ 
+     function iV(VV, GV) {
+       return lV(VV, GV) ? `trap=alloc_failed ${GV} bytes` : `trap=${VV}`
+     }
+ 
+     function lV(VV, GV) {
+       return "unreachable" === VV && GV > 0
+     }
+ 
+     function fV(VV, GV, FV) {
+       const kV = function(VV) {
+         return VV instanceof WebAssembly.RuntimeError ? /unreachable/i.test(VV.message) ? "unreachable" : /out of bounds/i.test(VV.message) ? "out_of_bounds" : "runtime_error" : (VV instanceof RangeError || VV instanceof Error && "InternalError" === VV.name) && /call stack|recurs … [truncated]
+       }(VV);
+       if ("unreachable" !== kV) return {
+         kind: kV,
+ ... (16 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/205.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/205.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530)

#### 1. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L4` → after: `L4-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L4-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/205.js#L4-L245) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/205.js#L4)

```diff
-   54529: (kk, mk, Gk) => {
+   10397: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => pV,
+       g: () => aV,
+       i: () => AV,
+       l: () => qV
+     });
+     var kV = FV(5888);
+     const iV = 8,
+       lV = 3,
+       fV = 1,
+       KV = 2,
+       yV = 4,
+       IV = 8,
+       dV = 16,
+       XV = 32,
+ ... (226 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L6-L8` → after: `L247-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L247-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/205.js#L247-L278) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/205.js#L6-L8)

```diff
-       compilePagePack: () => Zk,
-       prefetchCompiler: () => Jk,
-       reconcileHint: () => dk
+       SHADER_PACK_BUILT_IN_PRESETS: () => iV.e,
+       SHADER_PACK_INPUTS_BINDING: () => fV.e,
+       SHADER_PACK_INPUTS_GROUP: () => fV.h,
+       SHADER_PACK_INPUTS_SIZE: () => fV.i,
+       SHADER_PACK_INPUTS_VAR: () => fV.m,
+       SHADER_PACK_MODES: () => fV.q,
+       SHADER_PACK_NOISE_BINDINGS: () => fV.u,
+       SHADER_PACK_NOISE_SIZE: () => fV.y,
+       SHADER_PACK_PROGRAMS: () => kV.d,
+       SHADER_PACK_SCENE_DEPTH_BINDING: () => fV.z,
+       SHADER_PACK_SKY_BINDINGS: () => fV.C,
+       SHADER_PACK_SUN_SHADOW_BINDINGS: () => fV.F,
+       SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => fV.G,
+       SHADER_PACK_TEXTURES_BINDING: () => fV.J,
+       SKY_ACCESSOR: () => kV.g,
+       SKY_DEFAULT_ACCESSOR: () => kV.j,
+ ... (16 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L10-L170` → after: `L280-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/205.js#L280-L283) · [Before (L10-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/205.js#L10-L170)

```diff
-     var Qk = Gk(10349),
-       hk = Gk(10383),
-       ck = Gk(10371),
-       xk = Gk(10378),
-       Hk = Gk(10381);
- 
-     function Jk() {
-       (0, Qk.loadPageShaderPackCompiler)()
-     }
-     async function dk() {
-       const kk = await (0, Qk.loadPageShaderPackCompiler)();
-       await (kk ? (0, hk.reconcileStoredShaderPackHint)(kk) : (0, hk.forgetShaderPackActiveHint)())
-     }
-     async function Zk(kk) {
-       var mk;
-       const Gk = await (0, Qk.loadPageShaderPackCompiler)();
- ... (145 more removed lines; see GitHub link above)
+     var kV = FV(5888),
+       iV = FV(5880),
+       lV = FV(10397),
+       fV = FV(41860)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/206.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/206.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/206.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/206.js#L4)

```diff
-   10383: (kk, mk, Gk) => {
+   54396: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L6-L22` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/206.js#L6-L8) · [Before (L6-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/206.js#L6-L22)

```diff
-       forgetOwnShaderPack: () => Ck,
-       forgetShaderPackActiveHint: () => wk,
-       isOtherApiVersion: () => Sk,
-       isShaderPackActive: () => Tk,
-       loadOwnShaderPack: () => qk,
-       pageShaderPackValidationVersion: () => uk,
-       reconcileStoredShaderPackHint: () => ak,
-       removeShaderPack: () => ik,
-       removeShaderPackIf: () => Ik,
-       replaceShaderPack: () => Rk,
-       restoreOwnShaderPack: () => pk,
-       saveShaderPack: () => gk,
-       shaderPackNeedsCheck: () => Dk,
-       storedPackOutcome: () => vk,
-       storedShaderPackFiles: () => ek,
-       switchShaderPack: () => lk,
- ... (1 more removed lines; see GitHub link above)
+       compilePagePack: () => dV,
+       prefetchCompiler: () => yV,
+       reconcileHint: () => IV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L24-L33` → after: `L10-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L10-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/206.js#L10-L159) · [Before (L24-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/206.js#L24-L33)

```diff
-     var Qk = Gk(8058),
-       hk = Gk(8050),
-       ck = Gk(39),
-       xk = Gk(5878),
-       Hk = Gk(1062),
-       Jk = Gk(5844),
-       dk = Gk(10389),
-       Zk = Gk(10371);
-     const jk = "shaderPackOwn";
-     let Mk = null;
+     var kV = FV(10375),
+       iV = FV(10411),
+       lV = FV(10393),
+       fV = FV(10405),
+       KV = FV(10409);
+ 
+     function yV() {
+       (0, kV.loadPageShaderPackCompiler)()
+     }
+     async function IV() {
+       const VV = await (0, kV.loadPageShaderPackCompiler)();
+       await (VV ? (0, iV.reconcileStoredShaderPackHint)(VV) : (0, iV.forgetShaderPackActiveHint)())
+     }
+     async function dV(VV) {
+       var GV;
+       const FV = await (0, kV.loadPageShaderPackCompiler)();
+ ... (134 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L37-L42` → after: `L163-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L163-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/206.js#L163-L168) · [Before (L37-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/206.js#L37-L42)

```diff
-         manifest: kk.manifest,
-         files: (0, Qk.x)(kk.files),
-         validation: mk,
-         ...Gk && {
-           listing: Gk
-         }
+         headerVersion: (0, lV.pageShaderPackValidationVersion)(VV),
+         ok: 0 === GV.length,
+         errors: GV.slice(0, yV),
+         moreErrors: Math.max(0, GV.length - yV),
+         offInStrict: FV.offInStrict,
+         warnings: FV.warnings
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/207.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/207.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L4-L6` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/207.js#L4-L22) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/207.js#L4-L6)

```diff
-   12990: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       e: () => Hk
+   10411: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       forgetOwnShaderPack: () => OV,
+       forgetShaderPackActiveHint: () => UV,
+       isOtherApiVersion: () => BV,
+       isShaderPackActive: () => pV,
+       loadOwnShaderPack: () => oV,
+       pageShaderPackValidationVersion: () => mV,
+       reconcileStoredShaderPackHint: () => CV,
+       removeShaderPack: () => TV,
+       removeShaderPackIf: () => cV,
+       replaceShaderPack: () => tV,
+       restoreOwnShaderPack: () => wV,
+       saveShaderPack: () => gV,
+       shaderPackNeedsCheck: () => DV,
+       storedPackOutcome: () => aV,
+ ... (3 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L8-L1142` → after: `L24-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L24-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/207.js#L24-L33) · [Before (L8-L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/207.js#L8-L1142)

```diff
-     var Qk = Gk(19),
-       hk = Gk(1424),
-       ck = Gk(10414),
-       xk = Gk(1322);
- 
-     function Hk(kk) {
-       let {
-         note: mk
-       } = kk;
-       const {
-         t: Gk
-       } = (0, hk.F)(), {
-         clientEscMenuOptions: Hk
-       } = (0, Qk.o)(["clientEscMenuOptions"]);
-       return (0, xk.jsx)(ck.b, {
-         label: Gk("touchSettings:actionButtons"),
- ... (1119 more removed lines; see GitHub link above)
+     var kV = FV(8124),
+       iV = FV(8120),
+       lV = FV(36),
+       fV = FV(5868),
+       KV = FV(1114),
+       yV = FV(5822),
+       IV = FV(10419),
+       dV = FV(10393);
+     const XV = "shaderPackOwn";
+     let MV = null;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L1328-L1465` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/207.js#L37-L41) · [Before (L1328-L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/207.js#L1328-L1465)

```diff
-         busy: Ck,
-         handlers: {
-           onPointerDown: kk => {
-             var mk;
-             if (!Hk || qk.current || !kk.target.closest(".HudPreviewHandle")) return;
-             const Qk = Gk.current.getBoundingClientRect(),
-               hk = {
-                 x: (kk.clientX - Qk.left) / dk,
-                 y: (kk.clientY - Qk.top) / dk
-               },
-               ck = (0, Fk.A)(hk, Mk, QG / dk),
-               xk = null !== nk ? Ok.p.get(nk) : void 0,
-               Jk = void 0 !== xk && null !== (0, Fk.A)(hk, Mk.filter((kk => {
-                 let {
-                   id: mk
-                 } = kk;
- ... (122 more removed lines; see GitHub link above)
+         manifest: VV.manifest,
+         files: (0, kV.v)(VV.files),
+         validation: GV,
+         ...FV && {
+           listing: FV
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L1477-L1483` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/207.js#L47-L50) · [Before (L1477-L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/207.js#L1477-L1483)

```diff
-       return kk.map((kk => {
-         let {
-           id: mk,
-           box: Gk
-         } = kk;
-         return `${mk}:${Gk.left},${Gk.top},${Gk.right},${Gk.bottom}`
-       })).join(";")
+       return Object.keys(VV.files).map((GV => ({
+         path: GV,
+         source: VV.files[GV]
+       })))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L1487-L1521` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/207.js#L55-L56) · [Before (L1487-L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/207.js#L1487-L1521)

```diff
-       const mk = [],
-         Gk = mk => (0, Ik.Q)(mk) && !kk.documentElement.classList.contains((0, Hm.x)(mk));
-       for (const Hk of kk.querySelectorAll(`[${Ok.h}]`)) {
-         if (Hk.matches(".TouchInventoryKey.Hidden")) continue;
-         const kk = Gk(Hk.getAttribute(Ok.h)) ? Hk.querySelector(".ScaleOnHover") : null,
-           Qk = (null !== kk && void 0 !== kk ? kk : Hk).getBoundingClientRect();
-         (Qk.width > 0 || Qk.height > 0) && mk.push({
-           id: Hk.getAttribute(Ok.h),
-           box: (0, Fk.h)(Qk)
-         })
-       }
-       const Qk = kk => (0, Fk.N)(mk.filter((mk => {
-           let {
-             id: Gk
-           } = mk;
-           return kk(Gk)
- ... (19 more removed lines; see GitHub link above)
+       const GV = RV.then(VV);
+       return RV = GV.catch((() => {})), GV
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L1524-L1544` → after: `L59-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L59-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/207.js#L59-L62) · [Before (L1524-L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/207.js#L1524-L1544)

```diff
-     function oG(kk, mk, Gk) {
-       const Qk = mk.right - mk.left,
-         hk = mk.bottom - mk.top;
-       return ym(kk, "cluster", (mk => {
-         const ck = Gk => {
-             mk(Gk);
-             const Qk = [...kk.querySelectorAll(`[${Ok.h}]:not(.HudPreviewGhost)`)].filter((kk => Ok.d.has(kk.getAttribute(Ok.h)))).map((kk => (0, Fk.h)(kk.getBoundingClientRect()))),
-               hk = (0, Fk.N)(Qk);
-             return hk ? {
-               w: hk.right - hk.left,
-               h: hk.bottom - hk.top
-             } : null
-           },
-           xk = kk => !kk || kk.w <= Qk && kk.h <= hk,
-           Hk = ck(1),
-           Jk = ck(Ik.d);
- ... (5 more removed lines; see GitHub link above)
+     function gV(VV, GV) {
+       return eV((async () => {
+         const FV = await qV(VV, GV);
+         return FV && void 0 === VV.preset && await lV.g.removeItem(XV), FV
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L1566-L1648` → after: `L67-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L67-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/207.js#L67-L70) · [Before (L1566-L1648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/207.js#L1566-L1648)

```diff
-       let {
-         layout: Gk,
-         orientation: Qk,
-         viewport: ck,
-         replicaKey: xk,
-         joystickFixed: Hk,
-         newHud: Jk = !1,
-         busy: dk
-       } = mk;
-       const [Zk, jk] = (0, hk.useState)(null), [Mk, nk] = (0, hk.useState)({
-         boxes: {},
-         pieces: []
-       }), [ek, Xk] = (0, hk.useState)({
-         top: 0,
-         right: 0,
-         bottom: 0,
- ... (67 more removed lines; see GitHub link above)
+       return eV((async () => {
+         const FV = await (0, IV.i)(!0);
+         return !(null !== FV && void 0 === FV.preset && !await lV.g.setItem(XV, FV)) && (null === VV ? (await AV(), !0) : qV(VV, GV))
+       }))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L1653-L1886` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/207.js#L74) · [Before (L1653-L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/207.js#L1653-L1886)

```diff
-       var mk;
-       const {
-         layout: Gk,
-         orientation: ck,
-         selected: xk,
-         onSelect: Hk,
-         onMove: dk,
-         canMove: Zk,
-         actionButtons: jk,
-         joystickFixed: Mk,
-         presence: nk,
-         keyNames: ek,
-         maxHeight: Uk,
-         apiRef: gk,
-         newHud: lk
-       } = kk, {
- ... (218 more removed lines; see GitHub link above)
+       return eV((async () => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L1888-L2175` → after: `L76-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L76-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/207.js#L76-L78) · [Before (L1888-L2175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/207.js#L1888-L2175)

```diff
-         null === (kk = Dm.current) || void 0 === kk || kk.call(Dm, Jm)
-       }), [Jm]);
-       const am = (0, hk.useRef)(kk.onMeasured);
-       (0, hk.useLayoutEffect)((() => {
-         am.current = kk.onMeasured
-       }));
-       const wm = (0, hk.useRef)({
-           layout: null,
-           input: "",
-           caps: {}
-         }),
-         Em = [qG(Nk), qk.width, qk.height, Wk.top, Wk.right, Wk.bottom, Wk.left, zk, bk].join("|");
-       (0, hk.useEffect)((() => {
-         const kk = Tm ? Tm.split(",") : [],
-           mk = () => {
-             var mk;
- ... (272 more removed lines; see GitHub link above)
+         const FV = null !== (GV = await lV.g.getItem(XV)) && void 0 !== GV ? GV : null;
+         return null !== FV && await qV(FV, VV) ? (await lV.g.removeItem(XV), FV) : null
+       }))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L2177-L2207` → after: `L80-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L80-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/207.js#L80-L82) · [Before (L2177-L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/207.js#L2177-L2207)

```diff
-     const YG = ".HudEditorScroll",
-       OG = 150,
-       KG = 1500;
-     const bG = kk => `${Math.round(100*kk)}%`;
- 
-     function tG(kk) {
-       let {
-         info: mk,
-         tuple: Gk,
-         props: hk
-       } = kk;
-       const {
-         t: ck
-       } = (0, Qk.F)();
-       return (0, Ck.jsx)(ek.g, {
-         name: ck("hudLayout:size"),
- ... (15 more removed lines; see GitHub link above)
+     async function oV() {
+       var VV;
+       return null !== (VV = await lV.g.getItem(XV)) && void 0 !== VV ? VV : null
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L2210-L2346` → after: `L85-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L85-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/207.js#L85-L88) · [Before (L2210-L2346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/207.js#L2210-L2346)

```diff
-     function BG(kk) {
-       const {
-         t: mk
-       } = (0, Qk.F)(), {
-         present: Gk,
-         elements: ck,
-         selected: xk,
-         onSelect: Hk,
-         onHidden: dk,
-         onReset: Zk,
-         note: jk,
-         actionButtons: Mk,
-         keyNames: nk,
-         locked: ek,
-         lockable: Xk,
-         onLocked: Uk
- ... (121 more removed lines; see GitHub link above)
+     function OV() {
+       return eV((async () => {
+         await lV.g.removeItem(XV)
+       }))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L2356-L2357` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/207.js#L92) · [Before (L2356-L2357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/207.js#L2356-L2357)

```diff
-       const [Qk, hk, ck, xk] = kk;
-       return "sides" === mk ? [Qk, Gk, ck, Gk] : [Gk, hk, Gk, xk]
+       return eV((async () => JSON.stringify(await (0, IV.i)()) === JSON.stringify(VV) && (null === GV ? (await AV(), !0) : qV(GV, FV))))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L2359-L2409` → after: `L94-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L94-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/207.js#L94-L96) · [Before (L2359-L2409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/207.js#L2359-L2409)

```diff
-     const AG = [null, null, null, null],
-       yG = kk => `${kk}px`;
- 
-     function FG(kk) {
-       let {
-         safe: mk,
-         onPreview: Gk,
-         onCommit: ck
-       } = kk;
-       const {
-         t: xk
-       } = (0, Qk.F)(), Hk = (0, Hm.s)(null !== mk && void 0 !== mk ? mk : AG, window.innerWidth, window.innerHeight, Am(document).map(Math.round)), Jk = (0, hk.useRef)(null !== mk && void 0 !== mk ? mk : AG);
-       Jk.current = null !== mk && void 0 !== mk ? mk : AG;
-       const dk = kk => {
-         const mk = Math.min(VG(kk), "sides" === kk ? Math.max(Hk[1], Hk[3]) : Math.max(Hk[0], Hk[2]));
-         return (0, Ck.jsx)(ek.g, {
- ... (35 more removed lines; see GitHub link above)
+     async function qV(VV, GV) {
+       const FV = await lV.g.setItem(IV.e, VV);
+       return FV && JV(VV, GV), FV
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L2411-L2752` → after: `L98-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L98-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/207.js#L98-L99) · [Before (L2411-L2752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/207.js#L2411-L2752)

```diff
-     const fG = 50;
-     const rG = {
-       cluster: "hudLayout:clusterNote",
-       inventory: "hudLayout:inventoryNote",
-       menu: "hudLayout:menuNote",
-       menuRow: "hudLayout:menuNote",
-       sprint: "hudLayout:sprintNote",
-       effects: "hudLayout:effectsNote",
-       zoom: "hudLayout:zoomNote",
-       drop: "hudLayout:dropNote"
-     };
- 
-     function sG(kk) {
-       let {
-         onClose: mk
-       } = kk;
- ... (326 more removed lines; see GitHub link above)
+     async function AV() {
+       await lV.g.removeItem(IV.e), (0, KV.i)(null)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L2759-L2777` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/207.js#L103) · [Before (L2759-L2777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/207.js#L2759-L2777)

```diff
-       const {
-         t: kk
-       } = (0, Qk.F)(), mk = (0, QQ.n)(), Gk = hQ.f.filter((kk => void 0 !== mk[kk])).length;
-       return (0, Ck.jsx)("div", {
-         className: "ControlsContainer QuickChatPhrasesSection",
-         children: (0, Ck.jsxs)(ZQ, {
-           title: kk("quickChat:settingsTitle"),
-           defaultOpen: !1,
-           children: [hQ.f.map(((kk, Gk) => (0, Ck.jsx)(HQ, {
-             phraseKey: kk,
-             number: Gk + 1,
-             custom: mk[kk]
-           }, kk))), Gk > 1 && (0, Ck.jsx)(Zk.S, {
-             className: "QuickChatPhrasesResetAll",
-             onClick: QQ.g,
-             children: kk("quickChat:resetAll")
- ... (3 more removed lines; see GitHub link above)
+       return eV(AV)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L2781-L2953` → after: `L107-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L107-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/207.js#L107-L110) · [Before (L2781-L2953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/207.js#L2781-L2953)

```diff
-       let {
-         phraseKey: mk,
-         number: Gk,
-         custom: ck
-       } = kk;
-       const {
-         t: xk
-       } = (0, Qk.F)(), Hk = xk(mk), Jk = null !== ck && void 0 !== ck ? ck : Hk, jk = (0, hk.useRef)(null);
-       return (0, hk.useEffect)((() => {
-         const kk = jk.current;
-         return () => {
-           var Gk;
-           kk && (null !== (Gk = (0, QQ.c)()[mk]) && void 0 !== Gk ? Gk : Hk) === Jk && (0, QQ.l)(mk, kk.value, Hk)
-         }
-       }), [mk, Hk, Jk]), (0, Ck.jsxs)(dk.c, {
-         level: 3,
- ... (157 more removed lines; see GitHub link above)
+       return eV((async () => {
+         const GV = await (0, IV.i)(!0);
+         return !(null === GV || !VV(GV)) && (await AV(), !0)
+       }))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L2956-L2984` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/207.js#L113-L114) · [Before (L2956-L2984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/207.js#L2956-L2984)

```diff
-     function ZQ(kk) {
-       let {
-         title: mk,
-         defaultOpen: Gk,
-         children: Qk
-       } = kk;
-       const [ck, xk] = (0, hk.useState)(Gk);
-       return (0, Ck.jsxs)("div", {
-         className: Jk()("ControlsSection", {
-           Collapsed: !ck
-         }),
-         children: [(0, Ck.jsxs)("div", {
-           className: "ControlsSectionHeader",
-           "data-pad-focusable": !0,
-           onClick: () => {
-             xk(!ck)
- ... (13 more removed lines; see GitHub link above)
+     function pV(VV, GV) {
+       return "active" === aV(VV, GV).kind
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L2987-L3010` → after: `L117-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L117-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/207.js#L117-L146) · [Before (L2987-L3010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/207.js#L2987-L3010)

```diff
-     function jQ(kk) {
-       let {
-         noaAction: mk,
-         forceUpdate: Gk,
-         clashesWith: Hk,
-         showPadGlyph: jk
-       } = kk;
-       const {
-         t: Mk
-       } = (0, Qk.F)(), nk = (0, gk.d)(mk), [ek, Xk] = (0, hk.useState)(!1), [lk, pk] = (0, hk.useState)("controls:clickToEnterNewBinding"), [qk, Rk] = (0, hk.useState)(null), [Pk, Lk] = (0, hk.useState)(null), ik = (0, hk.useRef)(null);
-       (0, hk.useEffect)((() => {
-         ek && ik.current && ik.current.focus()
-       }), [ek]);
-       const Ik = ck.A[mk].filter((kk => xk.i[kk]));
-       let Tk = null;
-       const vk = [],
- ... (8 more removed lines; see GitHub link above)
+     function aV(VV, GV) {
+       var FV;
+       if (null === VV) return {
+         kind: "none",
+         reason: "nothingStored"
+       };
+       if ((0, fV.p)(VV)) return {
+         kind: "active"
+       };
+       if (BV(VV)) return {
+         kind: "none",
+         reason: "otherApiVersion"
+       };
+       if (!1 === (null === (FV = VV.validation) || void 0 === FV ? void 0 : FV.ok) && (VV.validation.failedInGame || !VV.validation.fromRecheck)) return {
+         kind: "none",
+         reason: "failedWhenLoaded"
+ ... (14 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L3164-L3215` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/207.js#L151) · [Before (L3164-L3215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/207.js#L3164-L3215)

```diff
-       let {
-         label: mk,
-         value: Gk,
-         swatches: Qk,
-         customLabel: xk,
-         onChange: Hk
-       } = kk;
-       const Jk = !Qk.some((kk => kk.colour === Gk));
-       return (0, ck.jsxs)("div", {
-         className: "SettingBox SettingsColourRow",
-         children: [(0, ck.jsx)("div", {
-           className: "SliderText",
-           children: mk
-         }), (0, ck.jsxs)("div", {
-           className: "SettingsSwatches",
-           role: "radiogroup",
- ... (36 more removed lines; see GitHub link above)
+       return !(0, iV.h)(VV.manifest.apiVersion)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L3241-L3284` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/207.js#L155) · [Before (L3241-L3284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/207.js#L3241-L3284)

```diff
-       let {
-         label: mk,
-         onClick: Gk,
-         checked: Qk,
-         circleInfoText: hk,
-         className: Hk,
-         disabled: Jk,
-         note: Zk
-       } = kk;
-       return (0, Uk.jsxs)("div", {
-         "aria-disabled": Jk || void 0,
-         "data-pad-focusable": !0,
-         className: dk()("SettingBox CheckboxContainer", {
-           [Hk]: Hk,
-           SettingBoxDisabled: Jk
-         }),
- ... (28 more removed lines; see GitHub link above)
+       return MV ??= VV.mJ((0, dV.shaderPackTextures)()), MV
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L3287-L3363` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/207.js#L158) · [Before (L3287-L3363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/207.js#L3287-L3363)

```diff
-     function lk(kk) {
-       let {
-         name: mk,
-         onChange: Gk,
-         min: hk,
-         max: ck,
-         step: Hk,
-         initValue: Jk,
-         circleInfoText: Zk,
-         format: jk,
-         formatLabel: Mk = jk,
-         className: nk,
-         padStep: ek,
-         disabled: Xk = !1,
-         selectableMax: gk,
-         cappedNote: lk,
- ... (61 more removed lines; see GitHub link above)
+     function DV(VV, GV) {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L3365-L3572` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/207.js#L160) · [Before (L3365-L3572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/207.js#L3365-L3572)

```diff
-       return (null !== (mk = String(kk).split(".")[1]) && void 0 !== mk ? mk : "").length
-     }
- 
-     function Ck(kk) {
-       let {
-         value: mk,
-         min: Gk,
-         max: ck,
-         step: xk,
-         onChange: Hk,
-         orientation: Jk,
-         reverse: dk,
-         setIsChanging: Zk,
-         tooltip: jk,
-         labels: Mk,
-         handleLabel: nk,
- ... (192 more removed lines; see GitHub link above)
+       return (null === (FV = VV.validation) || void 0 === FV ? void 0 : FV.headerVersion) !== mV(GV)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L3577-L3617` → after: `L164-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L164-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/207.js#L164-L166) · [Before (L3577-L3617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/207.js#L3577-L3617)

```diff
-       const [mk] = (0, hk.d)(), [Gk, ck] = (0, Qk.useState)(!1);
-       return (0, Qk.useLayoutEffect)((() => {
-         if (!kk) return;
-         const mk = document.querySelector(jk),
-           Gk = document.querySelector(`.${Mk}`),
-           Qk = () => {
-             const Qk = kk.getBoundingClientRect(),
-               hk = mk ? mk.getBoundingClientRect().right : 0,
-               xk = Gk ? Gk.getBoundingClientRect().left : window.innerWidth,
-               Hk = Qk.left < hk + Jk,
-               dk = Qk.right > xk - Jk;
-             ck(Hk || dk)
-           };
-         Qk();
-         const hk = new ResizeObserver(Qk);
-         return hk.observe(kk), mk && hk.observe(mk), Gk && hk.observe(Gk), () => {
- ... (25 more removed lines; see GitHub link above)
+       return eV((async () => {
+         const GV = await (0, IV.i)(!0);
+         (null !== VV || null !== GV && null !== (0, fV.s)(GV)) && JV(GV, VV)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L3621-L3622` → after: `L170-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L170-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/207.js#L170-L173) · [Before (L3621-L3622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/207.js#L3621-L3622)

```diff
-     function Ik(kk) {
-       return Array.from(kk.querySelectorAll(`:scope > .${Hk.i} .NotificationToast`))
+     function UV() {
+       return eV((async () => {
+         (0, KV.i)(null)
+       }))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L3626-L3628` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/207.js#L177) · [Before (L3626-L3628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/207.js#L3626-L3628)

```diff
-       const Gk = kk.getBoundingClientRect(),
-         Qk = new DOMMatrixReadOnly(getComputedStyle(kk).transform).m41;
-       return Gk.width > 0 && mk.left < Gk.right - Qk + Jk && mk.right > Gk.left - Qk - Jk
+       null !== VV && pV(VV, GV) && !(0, yV.shaderPackPresetTestStopsForcing)(VV) ? (0, KV.i)(null !== (0, fV.s)(VV) ? "builtIn" : "active") : (0, KV.i)(null)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/208.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/208.js` (84 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L2)

```diff
- export const ids = [208, 293];
+ export const ids = [208];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L4` → after: `L4-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L4-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L4-L35) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L4)

```diff
-   41903: (kk, mk, Gk) => {
+   13017: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => KV
+     });
+     var kV = FV(21),
+       iV = FV(1565),
+       lV = FV(10440),
+       fV = FV(1444);
+ 
+     function KV(VV) {
+       let {
+         note: GV
+       } = VV;
+       const {
+         t: FV
+       } = (0, iV.D)(), {
+ ... (16 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L8` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L38) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L8)

```diff
-       f: () => Xk
+       h: () => Kk
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L10` → after: `L40-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L40-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L40-L44) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L10)

```diff
-     var Qk = Gk(1291),
+     var kV = FV(1565),
+       iV = FV(76),
+       lV = FV(2619),
+       fV = FV(2626),
+       KV = FV(1414),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L12-L18` → after: `L46-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L46-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L46-L185) · [Before (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L12-L18)

```diff
-       ck = Gk(4454),
-       xk = Gk(41925),
-       Hk = Gk(41946),
-       Jk = Gk(1424),
-       dk = Gk(41908),
-       Zk = Gk(41939),
-       jk = Gk(1322);
+       IV = FV(1649),
+       dV = FV(1979),
+       XV = FV(21),
+       MV = FV(116),
+       LV = FV(813),
+       jV = FV(10440),
+       RV = FV(4304),
+       eV = FV(2633),
+       gV = FV(2636),
+       YV = FV(13009),
+       wV = FV(13017),
+       oV = FV(481),
+       OV = FV(1444);
+     const tV = {
+       floating: "settingsMenu:joystickFloating",
+       fixed_shown: "settingsMenu:joystickFixed",
+ ... (124 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L22-L23` → after: `L189-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L189-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L189-L195) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L22-L23)

```diff
-         achievementKey: mk,
-         unlockedAt: Gk
+         id: GV,
+         elements: FV,
+         actionButtons: iV,
+         keyNames: lV,
+         className: fV,
+         keepPlace: KV,
+         onHidden: yV
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L26-L33` → after: `L198-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L198-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L198-L213) · [Before (L26-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L26-L33)

```diff
-         t: Qk,
-         selectedLanguage: hk
-       } = (0, Jk.F)(), Hk = (0, ck.j)(mk), Mk = xk.d.getDefinition(mk);
-       if (!Hk || !Mk) return null;
-       const nk = null === Gk ? Mk.title : `${Mk.title}\n${Qk("achievements:unlockedOn",{date:(0,Zk.e)(hk.code,Gk)})}`;
-       return (0, jk.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: nk,
+         t: IV
+       } = (0, kV.D)();
+       if (!uV.h[GV].hide) return (0, OV.jsx)(rV, {
+         className: fV,
+         keepPlace: KV
+       });
+       const XV = (0, cV.r)(FV, GV);
+       return (0, OV.jsx)(dV.W, {
+         className: fV,
+         ariaLabel: IV(XV ? "hudLayout:showElement" : "hudLayout:hideElement", {
+           name: (0, uV.v)(GV, iV, IV, lV)
+         }),
+         pressed: !XV,
+         onClick: () => {
+           yV(GV, !XV)
+         },
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L35-L37` → after: `L215-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L215-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L215-L254) · [Before (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L35-L37)

```diff
-           scope: Hk.scope,
-           id: Hk.name,
-           locked: !1
+           name: XV ? "eye-slash" : "eye"
+         })
+       })
+     }
+ 
+     function WV(VV) {
+       var GV, FV;
+       let {
+         id: iV,
+         elements: lV,
+         actionButtons: fV,
+         keyNames: KV,
+         className: yV,
+         keepPlace: IV,
+         onlyWhenMoved: XV,
+         locked: MV,
+ ... (24 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L45-L46` → after: `L261-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L261-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L261-L268) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L45-L46)

```diff
-         unlock: Gk,
-         onPick: Qk
+         id: GV,
+         actionButtons: FV,
+         keyNames: iV,
+         className: lV,
+         keepPlace: fV,
+         locked: KV,
+         lockable: yV,
+         onLocked: IV
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L50-L59` → after: `L272-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L272-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L272-L288) · [Before (L50-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L50-L59)

```diff
-       } = (0, Jk.F)(), ck = null === Gk.achKey ? null : xk.d.getDefinition(Gk.achKey);
-       if (null !== Gk.achKey && !ck) return null;
-       const Hk = null !== Gk.achKey ? (0, jk.jsx)(Mk, {
-         achievementKey: Gk.achKey,
-         unlockedAt: Gk.achUnlockedAt
-       }) : (0, jk.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: hk("achievements:secretTitle"),
-         children: (0, jk.jsx)(ek, {
-           scope: Gk.achScope
+       } = (0, kV.D)();
+       return yV || KV ? (0, OV.jsx)(dV.W, {
+         className: lV,
+         ariaLabel: XV(KV ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
+           name: (0, uV.v)(GV, FV, XV, iV)
+         }),
+         pressed: KV,
+         active: KV,
+         analyticsClick: {
+           id: "hud_layout.edit",
+           value: `${KV?"unlock":"lock"}:${GV}`
+         },
+         onClick: () => {
+           IV(GV, !KV)
+         },
+         children: (0, OV.jsx)(UV.e, {
+ ... (1 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L61-L68` → after: `L290-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L290-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L290-L293) · [Before (L61-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L61-L68)

```diff
-       });
-       return Qk ? (0, jk.jsx)("button", {
-         type: "button",
-         className: "RecentAchievementButton",
-         "aria-label": null !== (mk = null === ck || void 0 === ck ? void 0 : ck.title) && void 0 !== mk ? mk : hk("achievements:secretTitle"),
-         onClick: Qk,
-         children: Hk
-       }) : Hk
+       }) : (0, OV.jsx)(rV, {
+         className: lV,
+         keepPlace: fV
+       })
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L73` → after: `L298-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L298-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L298-L301) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L73)

```diff
-         scope: mk
+         className: GV,
+         open: FV,
+         name: iV,
+         onToggle: lV
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L75-L79` → after: `L303-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L303-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L303-L321) · [Before (L75-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L75-L79)

```diff
-       return (0, jk.jsx)(dk.e, {
-         scope: mk,
-         id: "",
-         locked: !1,
-         hidden: !0
+       const {
+         t: fV
+       } = (0, kV.D)();
+       return (0, OV.jsx)(dV.W, {
+         className: GV,
+         ariaLabel: fV(FV ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
+           name: iV
+         }),
+         pressed: FV,
+         analyticsClick: {
+           id: "hud_layout.children",
+           value: FV ? "close" : "open"
+         },
+         onClick: () => {
+           lV(!FV)
+         },
+ ... (3 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L84` → after: `L326-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L326-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L326-L351) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L84)

```diff
-       return xk.d.getKnownKeys(kk)
+       const GV = VV.closest("[data-hud-row]"),
+         FV = null === GV || void 0 === GV ? void 0 : GV.querySelector(".HudElementRowName");
+       GV && FV && function(VV, GV) {
+         var FV;
+         VV.contains(document.activeElement) && GV.focus({
+           preventScroll: !0
+         }), null === (FV = (0, EV.f)()) || void 0 === FV || FV.handOverPadFocus(VV, GV)
+       }(GV, FV)
+     }
+ 
+     function HV() {
+       const {
+         t: VV
+       } = (0, kV.D)();
+       return (0, OV.jsx)(dV.W, {
+         className: "HudFixJoystickButton",
+ ... (10 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L89-L92` → after: `L379-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L379-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L379-L385) · [Before (L89-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L89-L92)

```diff
-         showcase: mk,
-         compact: Gk = !1,
-         showsEmptySlots: Qk = !1,
-         onPick: ck
+         id: GV,
+         slot: FV,
+         icon: kV,
+         label: lV,
+         hidden: fV,
+         className: KV,
+         face: IV
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L94-L97` → after: `L387-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L387-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L387-L392) · [Before (L94-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L94-L97)

```diff
-       const Jk = Xk(mk);
-       return (0, jk.jsx)("div", {
-         className: hk()("AchievementShowcaseBanner", {
-           Compact: Gk
+       const dV = (0, iV.useRef)(null);
+       return (0, iV.useLayoutEffect)((() => {
+         IV && dV.current && (0, dG.r)(dV.current, IV)
+       }), [IV]), (0, OV.jsxs)("div", {
+         className: yV()("TouchKeyHit", `TouchSlot${FV}`, KV, {
+           HudPreviewGhost: fV.has(GV)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L99-L124` → after: `L394-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L394-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L394-L407) · [Before (L99-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L99-L124)

```diff
-         children: Array.from({
-           length: Qk ? Hk.h : Jk.length
-         }, ((kk, mk) => {
-           const Qk = mk < Jk.length ? Jk[mk] : null,
-             Hk = null === Qk ? null : xk.d.getDefinition(Qk),
-             dk = (0, jk.jsxs)(jk.Fragment, {
-               children: [null !== Qk && (0, jk.jsx)(Mk, {
-                 achievementKey: Qk,
-                 unlockedAt: null
-               }), !Gk && Hk && (0, jk.jsx)("span", {
-                 className: "AchievementShowcaseSlotTitle",
-                 children: Hk.title
-               })]
-             });
-           return ck && null !== Qk && Hk ? (0, jk.jsx)("button", {
-             type: "button",
- ... (10 more removed lines; see GitHub link above)
+         ...MG(GV),
+         children: [IV && (0, OV.jsx)("div", {
+           ref: dV,
+           className: yV()("TouchKey", {
+             Labelled: IV.classList.contains("Labelled")
+           })
+         }), !IV && (0, OV.jsxs)("div", {
+           className: yV()("TouchKey", {
+             Labelled: void 0 !== lV
+           }),
+           children: [kV && (0, OV.jsx)(UV.e, {
+             name: kV
+           }), void 0 !== lV && (0, OV.jsx)("span", {
+             className: "TouchKeyLabel",
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L126-L127` → after: `L409-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L409-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L409-L410) · [Before (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L126-L127)

```diff
-           }, null !== Qk && void 0 !== Qk ? Qk : `empty${mk}`)
-         }))
+           })]
+         })]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L152-L154` → after: `L416-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L416-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L416-L417) · [Before (L152-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L152-L154)

```diff
-         player: mk,
-         own: Gk,
-         openOnKey: Qk
+         item: GV,
+         selected: FV
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L156-L164` → after: `L419-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L419-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L419-L426) · [Before (L156-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L156-L164)

```diff
-       const hk = (0, nk.usePlayerAchievements)({
-         ...(0, nk.getPlayerAchievementsRequest)(mk),
-         achAll: !0
-       });
-       return (0, ek.jsx)(Uk, {
-         name: mk.name,
-         state: hk,
-         own: Gk,
-         openOnKey: Qk
+       const kV = (0, iV.useRef)(null);
+       return (0, iV.useLayoutEffect)((() => {
+         kV.current && (0, dG.r)(kV.current, GV)
+       }), [GV]), (0, OV.jsx)("div", {
+         ref: kV,
+         className: yV()("InvenItem", {
+           Selected: FV
+         })
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L170-L173` → after: `L439-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L439-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L439-L442) · [Before (L170-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L170-L173)

```diff
-         name: mk,
-         state: Gk,
-         own: Qk = null,
-         openOnKey: hk = null
+         id: GV,
+         hidden: FV,
+         parked: kV,
+         unslotted: iV
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L175-L194` → after: `L444-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L444-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L444-L460) · [Before (L175-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L175-L194)

```diff
-       const {
-         t: Hk
-       } = (0, ck.F)(), dk = (0, Zk.c)(), nk = "loaded" === Gk.status ? Gk.response : null, Xk = (0, Jk.j)(nk, Qk), {
-         snapshot: Uk
-       } = Xk, gk = {
-         claims: Xk.claims,
-         saveShowcase: Xk.saveShowcase,
-         rarities: dk,
-         friends: null
-       };
-       return (0, ek.jsxs)("div", {
-         className: "PlayerAchievementsCabinet",
-         children: [(0, ek.jsx)(Mk.d, {
-           children: Hk("achievements:playerAchievements", {
-             name: mk
-           })
- ... (4 more removed lines; see GitHub link above)
+       return (0, OV.jsx)("div", {
+         className: yV()("TopRightIcon", fG.r[GV], {
+           HudPreviewGhost: FV.has(GV),
+           [lG.b]: void 0 !== kV,
+           [lG.c]: iV
+         }),
+         style: void 0 === kV ? void 0 : {
+           "--parked": kV
+         },
+         children: (0, OV.jsx)("div", {
+           className: "UiItemIcon SmallTextBold",
+           ...MG(GV),
+           children: (0, OV.jsx)("div", {
+             className: "ScaleOnHover",
+             children: (0, OV.jsx)(UV.e, {
+               name: RG[GV]
+ ... (1 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L196-L206` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L462) · [Before (L196-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L196-L206)

```diff
-         }), "loading" === Gk.status && (0, ek.jsx)("div", {
-           className: "PlayerAchievementsCabinetLoading"
-         }), ("failed" === Gk.status || nk && !Uk) && (0, ek.jsx)("div", {
-           className: "PlayerAchievementsCabinetNote",
-           children: Hk("achievements:loadFailed")
-         }), Uk && (0, ek.jsx)(jk.e, {
-           snapshot: Uk,
-           context: gk,
-           openOnKey: hk,
-           tabsInMenuBar: !1
-         })]
+         })
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L219-L220` → after: `L468-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L468-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L468-L470) · [Before (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L219-L220)

```diff
-         claim: mk,
-         onClaim: Gk
+         portraitPhone: GV,
+         hidden: FV,
+         moved: kV
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L222-L253` → after: `L472-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L472-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L472-L498) · [Before (L222-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L222-L253)

```diff
-       const {
-         t: Qk,
-         selectedLanguage: hk
-       } = (0, ck.F)(), xk = hk.code, Hk = (0, Pk.f)(mk.keys.join()), Jk = mk.keys.length, dk = Jk > 0, Zk = (0, pk.J)(Qk, xk, mk.xp);
-       let jk = null;
-       if (mk.inGames > 0) {
-         const kk = {
-           count: mk.inGames.toLocaleString(xk)
-         };
-         jk = null === mk.inGameScope ? Qk(dk ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", kk) : Qk(dk ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
-           ...kk,
-           game: (0, pk.s)(Qk, mk.inGameScope)
-         })
-       }
-       return (0, ek.jsxs)("div", {
-         className: "PlayerProfileAchievementsClaim",
- ... (16 more removed lines; see GitHub link above)
+       const iV = [...cV.B].reverse(),
+         lV = iV.filter((VV => FV.has(VV) && !kV.has(VV))),
+         fV = (0, XG.d)();
+       return (0, OV.jsx)("div", {
+         className: yV()("TopRightIcons TouchInGame", {
+           Column: GV
+         }),
+         children: iV.map((VV => {
+           const GV = lV.indexOf(VV);
+           return [(0, OV.jsx)(eG, {
+             id: VV,
+             hidden: FV,
+             parked: GV < 0 ? void 0 : GV,
+             unslotted: FV.has(VV) && kV.has(VV)
+           }, VV), "settings" === VV && fV && (0, OV.jsx)("div", {
+             className: "TopRightIcon TopRightPlayerList",
+ ... (11 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L259-L260` → after: `L504-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L504-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L504-L506) · [Before (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L259-L260)

```diff
-         player: mk,
-         isOwnProfile: Gk
+         social: GV,
+         hidden: FV,
+         moved: kV
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L262-L276` → after: `L508-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L508-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L508-L578) · [Before (L262-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L262-L276)

```diff
-       const Qk = (0, nk.usePlayerAchievements)((0, nk.getPlayerAchievementsRequest)(mk));
-       return (0, ek.jsx)(Ik, {
-         state: Qk,
-         isOwnProfile: Gk,
-         onClaim: Hk.b,
-         onSeeAll: kk => {
-           ! function(kk, mk) {
-             let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-             dk.NotificationProvider.showCustomPopup({
-               body: (0, ek.jsx)(Xk, {
-                 player: kk,
-                 own: mk,
-                 openOnKey: Gk
-               }),
-               middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
+       const iV = cV.R.filter((VV => GV || "social" !== VV)),
+         lV = iV.filter((VV => FV.has(VV) && !kV.has(VV)));
+       return (0, OV.jsx)("div", {
+         className: "LeftMenuButtons",
+         ...MG("menuRow"),
+         children: iV.map((VV => {
+           const GV = lV.indexOf(VV);
+           return (0, OV.jsxs)("div", {
+             className: yV()("SecondaryButton LeftMenuButton", fG.r[VV], {
+               HudPreviewGhost: FV.has(VV),
+               [lG.b]: GV >= 0
+             }),
+             style: GV < 0 ? void 0 : {
+               "--parked": GV
+             },
+             ...MG(VV),
+ ... (55 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L278-L279` → after: `L580-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L580-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L580-L581) · [Before (L278-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L278-L279)

```diff
-           }(mk, Gk ? Jk.d : null, kk)
-         }
+           })
+         })
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L286-L289` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L603) · [Before (L286-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L286-L289)

```diff
-         state: Gk,
-         isOwnProfile: Qk,
-         onClaim: hk,
-         onSeeAll: xk
+         ghost: GV
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L293-L315` → after: `L607-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L607-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L607-L646) · [Before (L293-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L293-L315)

```diff
-       } = (0, ck.F)(), Jk = (0, qk.c)(), dk = "loaded" === Gk.status ? Gk.response.achView : void 0;
-       if (null === dk || dk && !(0, Ck.n)(dk, Qk)) return null;
-       const Zk = "loaded" === Gk.status && Qk ? Gk.response.achOwnClaimable : null;
-       return (0, ek.jsxs)("section", {
-         className: "PlayerProfileAchievements",
-         children: [(0, ek.jsx)("h2", {
-           className: "PlayerProfileAchievementsTitle SmallTextBold",
-           children: Hk("achievements:tab")
-         }), "loading" === Gk.status && (0, ek.jsx)("div", {
-           className: "PlayerProfileAchievementsLoading"
-         }), "failed" === Gk.status && (0, ek.jsx)("div", {
-           className: "PlayerProfileAchievementsNote",
-           children: Hk("achievements:loadFailed")
-         }), dk && ((null !== (mk = dk.achXp) && void 0 !== mk ? mk : 0) > 0 || (0, Ck.k)(dk) ? (0, ek.jsx)(Tk, {
-           view: dk,
-           isOwnProfile: Qk,
- ... (7 more removed lines; see GitHub link above)
+       } = (0, kV.D)();
+       return (0, OV.jsx)("div", {
+         className: yV()("EffectInfosWrapper", {
+           HudPreviewGhost: GV
+         }),
+         ...MG("effects"),
+         children: oG.map((VV => {
+           let {
+             icon: GV,
+             labelKey: kV,
+             level: iV,
+             leftMs: lV
+           } = VV;
+           return (0, OV.jsxs)("div", {
+             className: "EffectInfo",
+             children: [(0, OV.jsx)("span", {
+ ... (24 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L322-L326` → after: `L676-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L676-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L676-L684) · [Before (L322-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L322-L326)

```diff
-         view: Gk,
-         isOwnProfile: Hk,
-         claim: Jk,
-         onClaim: dk,
-         onSeeAll: Zk
+         presence: GV,
+         portraitPhone: FV,
+         hidden: iV,
+         actionButtons: lV,
+         joystickFixed: fV,
+         keysAbove: KV,
+         auraBar: dV,
+         moved: XV,
+         newHud: LV = !1
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L329-L331` → after: `L687-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L687-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L687-L704) · [Before (L329-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L329-L331)

```diff
-         t: jk,
-         selectedLanguage: Mk
-       } = (0, ck.F)(), [nk, Xk] = (0, Qk.useState)(!1), Uk = (0, lk.f)(Gk.achShowcase), qk = (0, Ck.i)(Gk), Rk = (0, Ck.f)(qk.length), Pk = (0, Ck.d)(Gk);
+         t: jV
+       } = (0, kV.D)(), {
+         faces: RV,
+         items: eV
+       } = GV, gV = VV => ({
+         HudPreviewGhost: (0, uV.K)(VV, LV).some((VV => iV.has(VV)))
+       }), YV = (0, OV.jsxs)("div", {
+         className: "InGameHeader",
+         children: [(0, OV.jsx)("div", {
+           className: "InGameHeaderLogo",
+           children: "bloxd.io"
+         }), (0, OV.jsx)("div", {
+           className: "InGameHeaderSpacer"
+         }), (0, OV.jsx)("div", {
+           className: "InGameHeaderGameName",
+           children: jV("hudLayout:previewGameName")
+ ... (2 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L333-L348` → after: `L706-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L706-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L706-L714) · [Before (L333-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L333-L348)

```diff
-         className: "PlayerProfileAchievementsBody",
-         children: [hk.c && (0, ek.jsx)(xk.d, {
-           level: (0, hk.g)(null !== (mk = Gk.achXp) && void 0 !== mk ? mk : 0),
-           totalXp: Hk ? Gk.achXp : void 0
-         }), Jk && (0, ek.jsx)(Lk, {
-           claim: Jk,
-           onClaim: dk
-         }), (Uk.length > 0 || Hk) && (0, ek.jsxs)("div", {
-           className: "PlayerProfileAchievementsPennant",
-           children: [(0, ek.jsx)(lk.b, {
-             showcase: Uk,
-             showsEmptySlots: Hk,
-             onPick: Zk
-           }), Hk && 0 === Uk.length && (0, ek.jsx)("div", {
-             className: "PlayerProfileAchievementsNote",
-             children: jk("achievements:showcaseHint")
+         className: yV()("InGameUi HudPreviewInGameUi", {
+           [tG.d]: LV
+         }),
+         children: [LV && (0, OV.jsxs)("div", {
+           className: qG.m,
+           children: [YV, (0, OV.jsx)(YG, {
+             social: MV.featureFlags.useSocialFeatures,
+             hidden: iV,
+             moved: XV
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L350-L360` → after: `L716-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L716-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L716-L787) · [Before (L350-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L350-L360)

```diff
-         }), qk.length > 0 && (0, ek.jsx)("div", {
-           className: "PlayerProfileAchievementsSets",
-           children: (nk ? qk : qk.slice(0, Rk)).map((kk => (0, ek.jsxs)("div", {
-             className: "PlayerProfileAchievementsSet",
-             children: [(0, ek.jsx)("span", {
-               className: "PlayerProfileAchievementsSetName",
-               children: (0, pk.s)(jk, kk.achScope)
-             }), (0, ek.jsx)(gk.d, {
-               value: kk.achUnlocked,
-               target: kk.achTotal,
-               compact: !0
+         }), !LV && (0, OV.jsx)("div", {
+           className: "InGameHeaderContainer Touchscreen",
+           children: YV
+         }), (0, OV.jsx)("div", {
+           className: "TopLeftElements",
+           children: (0, OV.jsx)("div", {
+             className: "InGameHeaderAndChat",
+             children: (0, OV.jsxs)("div", {
+               className: yV()("Chat", {
+                 MinTouchText: LV
+               }),
+               children: [(0, OV.jsx)("div", {
+                 className: "ChatMessages HideScrollbar",
+                 children: [jV("hudLayout:previewChatLine"), jV("hudLayout:previewChatJoined", {
+                   name: "Arthur"
+                 }), jV("hudLayout:previewChatJoined", {
+ ... (56 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L373-L393` → after: `L790-L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L790-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L790-L1029) · [Before (L373-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L373-L393)

```diff
-         }), Pk.length > 0 && (0, ek.jsxs)("div", {
-           className: "PlayerProfileAchievementsRecent",
-           children: [(0, ek.jsx)("span", {
-             className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
-             children: jk("achievements:latest")
-           }), Pk.map(((kk, mk) => {
-             var Gk;
-             return (0, ek.jsx)(lk.d, {
-               unlock: kk,
-               onPick: () => {
-                 Zk(kk.achKey)
-               }
-             }, null !== (Gk = kk.achKey) && void 0 !== Gk ? Gk : `secret${mk}`)
-           }))]
-         }), (0, ek.jsx)("button", {
-           type: "button",
- ... (5 more removed lines; see GitHub link above)
+         }), (0, OV.jsx)("div", {
+           className: "HudPreviewCrosshair"
+         }), (0, OV.jsx)("div", {
+           className: "TouchInteractHit HudPreviewInteract",
+           children: (0, OV.jsxs)("div", {
+             className: "TouchInteractKey",
+             ...MG("interact"),
+             children: [(0, OV.jsx)("div", {
+               className: "TouchInteractIcon",
+               children: (0, OV.jsx)(UV.e, {
+                 name: "hand-back-point-up"
+               })
+             }), (0, OV.jsx)("div", {
+               children: jV("hudLayout:previewInteract")
+             })]
+           })
+ ... (224 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L397-L409` → after: `L1033-L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L1033-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L1033-L1047) · [Before (L397-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L397-L409)

```diff
-   },
-   41958: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => Mk,
-       e: () => Jk,
-       f: () => jk,
-       i: () => dk,
-       k: () => xk,
-       n: () => Hk
-     });
-     var Qk = Gk(41925),
-       hk = Gk(4458),
-       ck = Gk(4454);
+     var BG = FV(1463),
+       mG = FV(6914),
+       DG = FV(6929);
+     const CG = "HudPreviewDoc",
+       UG = {
+         hotbar: "TouchHotbar",
+         keysAbove: "TouchHotbarKeysAbove",
+         bagOnly: "TouchHotbarBagOnly",
+         hasShop: "TouchHotbarHasShop",
+         hasBag: "TouchHotbarHasBag"
+       },
+       JG = new Set([CG, ...Object.values(UG), ...Object.values(DG.d)]),
+       EG = new Set(cV.x.map(fG.F)),
+       uG = new Set(fG.l),
+       rG = 'style, link[rel="stylesheet"]';
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L411-L412` → after: `L1049-L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L1049-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L1049-L1104) · [Before (L411-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L411-L412)

```diff
-     function xk(kk) {
-       return kk.achRecent.length > 0 || kk.achSets.some((kk => kk.achUnlocked > 0))
+     function ZG(VV, GV, FV, kV) {
+       const iV = new Map,
+         lV = new Set,
+         fV = new URL(VV.baseURI).origin,
+         KV = GV => {
+           var FV;
+           if ("LINK" !== GV.nodeName) return !0;
+           const kV = null === (FV = GV.getAttribute("href")) || void 0 === FV ? void 0 : FV.trim();
+           if (!kV) return !1;
+           try {
+             return new URL(kV, VV.baseURI).origin === fV
+           } catch {
+             return !1
+           }
+         };
+       let yV = null;
+ ... (40 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L415-L417` → after: `L1107-L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L1107-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L1107-L1111) · [Before (L415-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L415-L417)

```diff
-     function Hk(kk, mk) {
-       var Gk;
-       return mk || (null !== (Gk = kk.achXp) && void 0 !== Gk ? Gk : 0) > 0 || xk(kk)
+     function WG(VV, GV, FV) {
+       const kV = [...VV.documentElement.classList].filter((VV => !JG.has(VV) && !uG.has(VV))),
+         iV = [...GV.documentElement.classList].filter((VV => uG.has(VV))),
+         lV = [CG, UG.hotbar, UG.hasShop, UG.hasBag, ...Object.values(DG.d)];
+       "above" === FV ? lV.push(UG.keysAbove) : "bagOnly" === FV && lV.push(UG.bagOnly), GV.documentElement.className = [...kV, ...lV, ...iV].join(" ")
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L420-L436` → after: `L1116-L1133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L1116-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L1116-L1133) · [Before (L420-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L420-L436)

```diff
-     function Jk(kk, mk) {
-       let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Qk.d;
-       const xk = [],
-         Hk = [];
-       let Jk = 0;
-       for (const Qk of kk) {
-         const kk = Gk.getDefinition(Qk);
-         kk && Gk.givesClaimAt(Qk, mk) && (Gk.isClaimableIn(Qk, []) ? (xk.push(Qk), Jk += (0, hk.Y)(kk)) : Hk.push((0, ck.j)(Qk).scope))
-       }
-       if (0 === xk.length && 0 === Hk.length) return null;
-       const dk = new Set(Hk);
-       return {
-         keys: xk,
-         xp: Jk,
-         inGames: Hk.length,
-         inGameScope: 1 === dk.size ? [...dk][0] : null
- ... (1 more removed lines; see GitHub link above)
+     function PG(VV, GV, FV, kV, iV) {
+       let lV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       const fV = (0, cV.y)(FV, kV, "joystick"),
+         KV = (0, fG.J)((0, fG.Q)(FV, kV, iV), kV),
+         yV = KV.classes.filter((VV => !EG.has(VV))),
+         IV = GV.documentElement,
+         dV = FV.hudLayouts[kV].hudSafe,
+         XV = (0, fG.M)(dV, window.innerWidth, window.innerHeight, HG(), dV ? (0, fG.R)(GV) : 0);
+       (0, fG.T)({
+         ...KV,
+         classes: yV
+       }, {
+         vars: IV,
+         safe: IV,
+         classes: IV
+       }), IV.style.setProperty("--preview-joystick-shift-left", `${XV[3]}px`), IV.style.setProperty("--preview-joystick-shift-bottom", `${XV[2]}px`), IV.style.setProperty("--preview-joystick-scale", String(fV[2])), (0, mG.f)(IV, GV, FV, kV, lV);
+ ... (2 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L439-L440` → after: `L1136-L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L1136-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L1136-L1137) · [Before (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L439-L440)

```diff
-     function dk(kk) {
-       return kk.achSets.filter((kk => kk.achScope !== hk.cb && kk.achUnlocked > 0)).sort(((kk, mk) => mk.achUnlocked - kk.achUnlocked || mk.achUnlocked / mk.achTotal - kk.achUnlocked / kk.achTotal))
+     function HG() {
+       return (0, fG.P)(XV.e.get("notchSize"), window.innerWidth, window.innerHeight)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L445` → after: `L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R1141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L1141) · [Before (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L445)

```diff
-       return kk > Zk + 1 ? Zk : kk
+       return (0, fG.A)(HG(), (0, fG.R)(VV))
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L448-L449` → after: `L1144-L1154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R1144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L1144-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L1144-L1154) · [Before (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L448-L449)

```diff
-     function Mk(kk) {
-       return kk.achRecent.filter((mk => null === mk.achKey || !kk.achShowcase.includes(mk.achKey)))
+     function xG(VV, GV, FV) {
+       const kV = VV.documentElement.style,
+         iV = (0, fG.O)(GV),
+         lV = kV.getPropertyValue(iV);
+       try {
+         return FV((VV => {
+           kV.setProperty(iV, String(VV))
+         }))
+       } finally {
+         "" === lV ? kV.removeProperty(iV) : kV.setProperty(iV, lV)
+       }
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L471` → after: `L1157-L2987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L1157-L2987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L1157-L2987) · [Before (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L471)

```diff
-     function gk(kk) {
+     function sG(VV, GV) {
+       const [FV, kV] = xG(VV, "hotbar", (GV => {
+         const FV = FV => {
+           var kV, iV;
+           return GV(FV), null !== (kV = null === (iV = VV.querySelector(".HotBarGameItemsContainer")) || void 0 === iV ? void 0 : iV.getBoundingClientRect().width) && void 0 !== kV ? kV : 0
+         };
+         return [FV(1), FV(cV.d)]
+       }));
+       return FV <= 0 ? cV.d : Math.min(cV.d, Math.max(1, Math.floor(kV / FV / GV + 1e-6) * GV))
+     }
+     const NG = 3,
+       zG = .5,
+       bG = VV => VV.right - VV.left;
+     const hG = (VV, GV) => Math.abs((0, NV.b)(VV).x - (0, NV.b)(GV).x) + Math.abs((0, NV.b)(VV).y - (0, NV.b)(GV).y) + Math.abs(bG(VV) - bG(GV));
+ 
+     function QG(VV, GV, FV, kV, iV) {
+ ... (1815 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L473-L480` → after: `L2989-L2992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R2989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L2989-L2992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L2989-L2992) · [Before (L473-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L473-L480)

```diff
-         tabs: mk,
-         value: Gk,
-         onChange: Qk,
-         ariaLabel: gk,
-         reselectable: lk,
-         rowRef: pk,
-         swipeable: qk = !1,
-         dropdown: Ck = !1
+         noaAction: GV,
+         forceUpdate: FV,
+         clashesWith: KV,
+         showPadGlyph: XV
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L482-L508` → after: `L2994-L3140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R2994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L2994-L3140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L2994-L3140) · [Before (L482-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L482-L508)

```diff
-       const Rk = (0, ck.useRef)(null),
-         Pk = null !== pk && void 0 !== pk ? pk : Rk,
-         {
-           tabs: Lk,
-           body: ik,
-           pageTabs: Ik
-         } = (0, ck.useContext)(Jk.h);
-       (0, dk.d)(ik, qk && null !== Lk, (kk => {
-         const hk = mk.findIndex((kk => kk.value === Gk)),
-           ck = mk[hk + kk];
-         void 0 !== ck && Qk(ck.value)
-       }));
-       const Tk = (0, ek.i)(Mk.s),
-         vk = mk.length > 1 && (Tk || Ck || Ik),
-         Sk = Ik && mk.length < 2;
-       if ((0, nk.d)(Pk, {
- ... (11 more removed lines; see GitHub link above)
+       const {
+         t: MV
+       } = (0, kV.D)(), LV = (0, gV.b)(GV), [jV, RV] = (0, iV.useState)(!1), [YV, wV] = (0, iV.useState)("controls:clickToEnterNewBinding"), [oV, tV] = (0, iV.useState)(null), [qV, AV] = (0, iV.useState)(null), TV = (0, iV.useRef)(null);
+       (0, iV.useEffect)((() => {
+         jV && TV.current && TV.current.focus()
+       }), [jV]);
+       const cV = lV.y[GV].filter((VV => fV.h[VV]));
+       let pV = null;
+       const aV = [],
+         BV = KV.flatMap((VV => {
+           var GV, FV;
+           return null !== (GV = null === (FV = lV.f.find((GV => GV.id === VV))) || void 0 === FV ? void 0 : FV.actions) && void 0 !== GV ? GV : []
+         }));
+       for (const kV of BV) {
+         if (kV === GV) continue;
+         const VV = lV.y[kV];
+ ... (131 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L510-L513` → after: `L3142-L3143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3142-L3143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3142-L3143) · [Before (L510-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L510-L513)

```diff
-             className: "MenuBarTabIcon",
-             children: (0, Uk.jsx)(Hk.d, {
-               icon: kk.icon
-             })
+             className: "FeaturedSettingsEntryTitle",
+             children: kV
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L515-L516` → after: `L3145-L3146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3145-L3146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3145-L3146) · [Before (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L515-L516)

```diff
-             className: "MenuBarTabLabel",
-             children: kk.label
+             className: "FeaturedSettingsEntrySub",
+             children: fV
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L518-L541` → after: `L3148-L3150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3148-L3150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3148-L3150) · [Before (L518-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L518-L541)

```diff
-         }),
-         ariaLabel: kk.label
-       })));
-       return (0, xk.createPortal)((0, Uk.jsxs)("div", {
-         ref: Pk,
-         className: hk()({
-           MenuBarTabsDropdown: vk,
-           MenuBarTabs: !vk
-         }),
-         children: [vk && (0, Uk.jsx)(Zk.b, {
-           options: uk,
-           value: Gk,
-           menuClassName: "MenuBarTabsDropdownMenu",
-           keyboard: !0,
-           onChange: kk => {
-             Qk(kk.value)
- ... (8 more removed lines; see GitHub link above)
+         }), (0, lV.jsx)("span", {
+           className: "FeaturedSettingsEntryChevron",
+           children: "\u25be"
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L543-L544` → after: `L3152-L3153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3152-L3153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3152-L3153) · [Before (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L543-L544)

```diff
-       }), Lk)
-     }
+       })
+     }))
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L546` → after: `L3155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3155) · [Before (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L546)

```diff
-   38955: (kk, mk, Gk) => {
+   13107: (VV, GV, FV) => {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L550` → after: `L3159-L3161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3159-L3161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3159-L3161) · [Before (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L550)

```diff
-     var Qk = Gk(68);
+     var kV = FV(1414),
+       iV = FV.n(kV),
+       lV = FV(1444);
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L554-L571` → after: `L3165-L3215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3165-L3215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3165-L3215) · [Before (L554-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L554-L571)

```diff
-         attached: mk = !0,
-         onWheel: Gk
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const hk = (0, Qk.useRef)(Gk);
-       hk.current = Gk, (0, Qk.useEffect)((() => {
-         if (!mk) return;
-         const Gk = kk.current;
- 
-         function Qk(kk) {
-           var mk;
-           null === (mk = hk.current) || void 0 === mk || mk.call(hk), Math.abs(kk.deltaY) <= Math.abs(kk.deltaX) || Gk.scrollWidth <= Gk.clientWidth || (kk.preventDefault(), Gk.scrollLeft += kk.deltaY)
-         }
-         return Gk.addEventListener("wheel", Qk, {
-           passive: !1
-         }), () => {
-           Gk.removeEventListener("wheel", Qk)
- ... (2 more removed lines; see GitHub link above)
+         label: GV,
+         value: FV,
+         swatches: kV,
+         customLabel: fV,
+         onChange: KV
+       } = VV;
+       const yV = !kV.some((VV => VV.colour === FV));
+       return (0, lV.jsxs)("div", {
+         className: "SettingBox SettingsColourRow",
+         children: [(0, lV.jsx)("div", {
+           className: "SliderText",
+           children: GV
+         }), (0, lV.jsxs)("div", {
+           className: "SettingsSwatches",
+           role: "radiogroup",
+           "aria-label": GV,
+ ... (35 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L574` → after: `L3218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3218) · [Before (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L574)

```diff
-   38935: (kk, mk, Gk) => {
+   10440: (VV, GV, FV) => {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L576` → after: `L3220-L3221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3220-L3221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3220-L3221) · [Before (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L576)

```diff
-       c: () => xk,
+       d: () => gV,
+       e: () => qV,
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L578-L579` → after: `L3223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3223) · [Before (L578-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L578-L579)

```diff
-       h: () => ck,
-       l: () => Jk
+       h: () => tV
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L581-L587` → after: `L3225-L3258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3225-L3258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3225-L3258) · [Before (L581-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L581-L587)

```diff
-     var Qk = Gk(68),
-       hk = Gk(87);
-     const ck = (0, Qk.createContext)({
-         page: null,
-         tabs: null,
-         body: {
-           current: null
+     var kV = FV(76),
+       iV = FV(10446),
+       lV = FV(6816),
+       fV = FV(1878),
+       KV = FV(5086),
+       yV = FV(1414),
+       IV = FV.n(yV),
+       dV = FV(21),
+       XV = FV(2208),
+       MV = FV(1863),
+       LV = FV(2423),
+       jV = FV(10435),
+       RV = FV(10465),
+       eV = FV(1444);
+ 
+     function gV(VV) {
+ ... (18 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L589-L593` → after: `L3260-L3285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3260-L3285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3260-L3285) · [Before (L589-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L589-L593)

```diff
-         pageTabs: !1
-       }),
-       xk = (0, Qk.createContext)((() => {
-         console.warn("useMenuBarHidden outside EverythingMenu")
-       }));
+         children: [(0, eV.jsxs)("div", {
+           className: "CheckboxInputAndText",
+           children: [(0, eV.jsx)("label", {
+             className: "CheckboxClickableLabel",
+             children: (0, eV.jsx)(lV.e, {
+               className: "SettingsCheckbox",
+               checked: kV,
+               disabled: yV,
+               onChange: () => {}
+             })
+           }), (0, eV.jsxs)("div", {
+             className: "CheckboxText",
+             children: [GV, iV && (0, eV.jsx)("span", {
+               onClick: VV => VV.stopPropagation(),
+               children: (0, eV.jsx)(fV.e, {
+                 className: "SettingsTextInputCircleInfo",
+ ... (10 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L597` → after: `L3289-L3306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3289-L3306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3289-L3306) · [Before (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L597)

```diff
-         children: mk
+         name: GV,
+         onChange: FV,
+         min: iV,
+         max: lV,
+         step: KV,
+         initValue: yV,
+         circleInfoText: dV,
+         format: XV,
+         formatLabel: MV = XV,
+         className: LV,
+         padStep: jV,
+         disabled: RV = !1,
+         selectableMax: gV,
+         cappedNote: YV,
+         cappedNoteOnPush: wV = !1,
+         note: oV,
+ ... (2 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L599-L600` → after: `L3308-L3359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3308-L3359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3308-L3359) · [Before (L599-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L599-L600)

```diff
-       const Gk = (0, Qk.useContext)(ck).page;
-       return null === Gk ? null : (0, hk.createPortal)(mk, Gk)
+       const [AV, TV] = (0, kV.useState)(yV), cV = (0, kV.useRef)(yV), [pV, aV] = (0, kV.useState)(!1);
+       (0, kV.useEffect)((() => {
+         yV !== cV.current && aV(!1), cV.current = yV, TV(yV)
+       }), [yV]), (0, kV.useEffect)((() => {
+         aV(!1)
+       }), [gV]);
+       const BV = void 0 !== gV && gV < lV,
+         mV = BV ? {
+           "--slider-selectable": (gV - iV) / (lV - iV)
+         } : void 0,
+         DV = BV && YV && (!wV || pV) ? YV : oV,
+         CV = (0, eV.jsxs)("div", {
+           className: "SliderText",
+           children: [`${GV}: ${MV?MV(AV):AV}`, dV && (0, eV.jsx)(fV.e, {
+             className: "SettingsTextInputCircleInfo",
+             hoverInfo: dV
+ ... (36 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L604-L609` → after: `L3364-L3365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3364-L3365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3364-L3365) · [Before (L604-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L604-L609)

```diff
-       const mk = (0, Qk.useContext)(xk);
-       (0, Qk.useLayoutEffect)((() => {
-         if (kk) return mk((kk => kk + 1)), () => {
-           mk((kk => kk - 1))
-         }
-       }), [kk, mk])
+       var GV;
+       return (null !== (GV = String(VV).split(".")[1]) && void 0 !== GV ? GV : "").length
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L621` → after: `L3370-L3385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3370-L3385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3370-L3385) · [Before (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L621)

```diff
-         icon: mk
+         value: GV,
+         min: FV,
+         max: lV,
+         step: fV,
+         onChange: KV,
+         orientation: yV,
+         reverse: IV,
+         setIsChanging: dV,
+         tooltip: XV,
+         labels: MV,
+         handleLabel: LV,
+         format: gV,
+         onChangeStart: YV,
+         onChangeComplete: OV,
+         padStep: tV,
+         disabled: qV = !1
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L623-L645` → after: `L3387-L3404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3387-L3404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3387-L3404) · [Before (L623-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L623-L645)

```diff
-       return "string" === typeof mk ? (0, hk.jsx)(Qk.c, {
-         name: mk
-       }) : (0, hk.jsx)(mk, {})
-     }
-   },
-   10438: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       c: () => ck,
-       d: () => jk
-     });
-     var Qk = Gk(68);
-     const hk = "data-tab-swipe-ignore",
-       ck = {
-         [hk]: ""
-       },
-       xk = 60,
- ... (7 more removed lines; see GitHub link above)
+       const AV = (0, kV.useRef)(null),
+         TV = (0, kV.useRef)(null);
+       (0, kV.useLayoutEffect)((() => {
+         var VV, GV, FV;
+         const kV = null !== (VV = null === (GV = AV.current) || void 0 === GV ? void 0 : GV.querySelector(".rangeslider")) && void 0 !== VV ? VV : null;
+         null === kV || void 0 === kV || kV.setAttribute("data-pad-slider", ""), null === kV || void 0 === kV || kV.setAttribute("data-pad-focusable", ""), null === kV || void 0 === kV || null === (FV = kV.querySelector(".rangeslider__handle")) || void 0 === FV || FV.setAttribute( … [truncated]
+       }), []), (0, kV.useLayoutEffect)((() => {
+         var VV, GV;
+         qV ? null === (VV = TV.current) || void 0 === VV || VV.setAttribute("aria-disabled", "true") : null === (GV = TV.current) || void 0 === GV || GV.removeAttribute("aria-disabled")
+       }), [qV]);
+       const cV = Math.max(oV(fV), oV(FV)),
+         pV = VV => {
+           if (VV >= lV) return lV;
+           if (VV <= FV) return FV;
+           const GV = Number((Math.round((VV - FV) / fV) * fV + FV).toFixed(cV));
+           return Math.min(lV, Math.max(FV, GV))
+ ... (2 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L648-L649` → after: `L3407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3407) · [Before (L648-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L648-L649)

```diff
-         if (!mk || null === Gk) return;
-         let Qk = null;
+         if (!VV) return;
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L651-L658` → after: `L3409-L3425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3409-L3425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3409-L3425) · [Before (L651-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L651-L658)

```diff
-             Qk = null;
-             const mk = kk.touches[0];
-             1 !== kk.touches.length || !(kk.target instanceof Element) || mk.clientX < dk || mk.clientX > window.innerWidth - dk || null !== kk.target.closest(Zk) || (Qk = {
-               x: mk.clientX,
-               y: mk.clientY,
-               time: kk.timeStamp,
-               target: kk.target
-             })
+           var GV;
+           wV.has(VV.key) && (null === (GV = aV.current) || void 0 === GV || GV.call(aV))
+         };
+         return VV.addEventListener("keyup", GV), () => {
+           VV.removeEventListener("keyup", GV)
+         }
+       }), []);
+       const BV = (0, kV.useRef)(null),
+         mV = (0, kV.useRef)((() => {}));
+       mV.current = () => {
+         null === dV || void 0 === dV || dV(!1), null === OV || void 0 === OV || OV()
+       }, (0, kV.useLayoutEffect)((() => {
+         const VV = BV.current,
+           GV = AV.current;
+         let FV = !1;
+         const kV = () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L661-L672` → after: `L3428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3428) · [Before (L661-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L661-L672)

```diff
-             const mk = Qk;
-             if (Qk = null, null === mk || kk.touches.length > 0 || kk.timeStamp - mk.time > Jk) return;
-             const ck = kk.changedTouches[0],
-               dk = ck.clientX - mk.x,
-               Zk = ck.clientY - mk.y;
-             Math.abs(dk) >= xk && Math.abs(dk) >= Hk * Math.abs(Zk) && ! function(kk, mk) {
-               for (let Gk = kk; null !== Gk && Gk !== mk; Gk = Gk.parentElement)
-                 if (Gk.scrollWidth > Gk.clientWidth + 1) {
-                   const kk = getComputedStyle(Gk).overflowX;
-                   if ("auto" === kk || "scroll" === kk) return !0
-                 } return !1
-             }(mk.target, Gk) && hk.current(dk < 0 ? 1 : -1)
+             FV = Array.from(VV.touches).some((VV => VV.target instanceof Node && GV.contains(VV.target))), "touchcancel" !== VV.type || FV || kV()
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L675` → after: `L3431-L3434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3431-L3434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3431-L3434) · [Before (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L675)

```diff
-             Qk = null
+             FV || document.hasFocus() || kV()
+           },
+           fV = VV => {
+             FV || VV.buttons !== 1 << [0, 2, 1][VV.button] || kV()
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L677-L684` → after: `L3436-L3437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3436-L3437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3436-L3437) · [Before (L677-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L677-L684)

```diff
-         return Gk.addEventListener("touchstart", ck, {
-           passive: !0
-         }), Gk.addEventListener("touchend", jk, {
-           passive: !0
-         }), Gk.addEventListener("touchcancel", Mk, {
-           passive: !0
-         }), () => {
-           Gk.removeEventListener("touchstart", ck), Gk.removeEventListener("touchend", jk), Gk.removeEventListener("touchcancel", Mk)
+         return GV.addEventListener("touchstart", iV, !0), GV.addEventListener("touchend", iV, !0), GV.addEventListener("touchcancel", iV, !0), window.addEventListener("blur", lV), document.addEventListener("mousedown", fV, !0), () => {
+           GV.removeEventListener("touchstart", iV, !0), GV.removeEventListener("touchend", iV, !0), GV.removeEventListener("touchcancel", iV, !0), window.removeEventListener("blur", lV), document.removeEventListener("mousedown", fV, !0), document.removeEventListener("mousemove",  … [truncated]
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L686` → after: `L3439-L3530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3439-L3530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3439-L3530) · [Before (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L686)

```diff
-       }), [kk, mk])
+       }), []);
+       const DV = (0, kV.useRef)(!1);
+       return (0, jV.f)(TV, {
+         adjust: VV => {
+           if (qV) return;
+           const kV = null !== tV && void 0 !== tV ? tV : Math.max(fV, Math.round((lV - FV) / 20 / fV) * fV),
+             iV = pV(GV + VV * kV * (IV ? -1 : 1));
+           iV !== GV && (null === YV || void 0 === YV || YV(), KV(iV), null === OV || void 0 === OV || OV())
+         },
+         setFraction: VV => {
+           if (qV) return;
+           const kV = pV(FV + (IV ? 1 - VV : VV) * (lV - FV));
+           kV !== GV && (DV.current || (DV.current = !0, null === YV || void 0 === YV || YV()), KV(kV))
+         },
+         endDrag: () => {
+           DV.current && (DV.current = !1, null === OV || void 0 === OV || OV())
+ ... (76 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L689` → after: `L3533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3533) · [Before (L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L689)

```diff
-   12999: (kk, mk, Gk) => {
+   12776: (VV, GV, FV) => {
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L691-L692` → after: `L3535-L3540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3535-L3540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3535-L3540) · [Before (L691-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L691-L692)

```diff
-       b: () => Hk,
-       d: () => Jk
+       c: () => gV,
+       e: () => eV,
+       h: () => dV,
+       i: () => YV,
+       j: () => wV,
+       l: () => MV
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L694-L706` → after: `L3542-L3554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3542-L3554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3542-L3554) · [Before (L694-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L694-L706)

```diff
-     var Qk = Gk(19),
-       hk = Gk(1724),
-       ck = Gk(110);
-     const xk = {
-       blockMined: {
-         pattern: [18],
-         priority: 1,
-         minGapMs: 120
-       },
-       hitLanded: {
-         pattern: [20],
-         priority: 2,
-         minGapMs: 80
+     var kV = FV(2325),
+       iV = FV(2429);
+     const lV = VV => VV >= 56320 && VV <= 57343,
+       fV = VV => VV >= 55296 && VV <= 56319,
+       KV = (VV, GV) => GV >= 2 && lV(VV.charCodeAt(GV - 1)) && fV(VV.charCodeAt(GV - 2)) ? GV - 2 : Math.max(0, GV - 1),
+       yV = (VV, GV) => {
+         let FV;
+         var kV, iV;
+         return FV = VV.start !== VV.end ? GV < 0 ? VV.start : VV.end : GV < 0 ? KV(VV.value, VV.start) : (kV = VV.value, (iV = VV.start) + 1 < kV.length && fV(kV.charCodeAt(iV)) && lV(kV.charCodeAt(iV + 1)) ? iV + 2 : Math.min(kV.length, iV + 1)), {
+           value: VV.value,
+           start: FV,
+           end: FV
+         }
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L708-L711` → after: `L3556-L3568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3556-L3568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3556-L3568) · [Before (L708-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L708-L711)

```diff
-       damageTaken: {
-         pattern: [45],
-         priority: 3,
-         minGapMs: 250
+       IV = ["text", "search", "url", "email", "tel", "password", "number"],
+       dV = VV => !(!(0, iV.e)(VV) || VV.isContentEditable || VV.hasAttribute("data-pad-no-osk")) && (VV instanceof HTMLTextAreaElement || VV instanceof HTMLInputElement && IV.includes(VV.type)),
+       XV = VV => null !== VV.selectionStart,
+       MV = VV => {
+         var GV, FV;
+         const {
+           value: kV
+         } = VV;
+         return {
+           value: kV,
+           start: null !== (GV = VV.selectionStart) && void 0 !== GV ? GV : kV.length,
+           end: null !== (FV = VV.selectionEnd) && void 0 !== FV ? FV : kV.length
+         }
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L713-L716` → after: `L3570-L3594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3570-L3594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3570-L3594) · [Before (L713-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L713-L716)

```diff
-       fishBite: {
-         pattern: null,
-         priority: 3,
-         minGapMs: 0
+       LV = (VV, GV, FV) => {
+         if (VV.readOnly) return;
+         const iV = VV instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
+         Object.getOwnPropertyDescriptor(iV, "value").set.call(VV, GV.value), XV(VV) && VV.setSelectionRange(GV.start, GV.end), (0, kV.g)(VV, new InputEvent("input", {
+           bubbles: !0,
+           inputType: FV
+         }))
+       };
+     let jV = !1;
+     const RV = (VV, GV) => !!document.execCommand(VV, !1, GV) || (jV || (jV = !0, console.warn(`execCommand("${VV}") failed; the on-screen keyboard is setting the value directly`)), !1),
+       eV = (VV, GV) => {
+         RV("insertText", GV) || LV(VV, function(VV, GV) {
+           let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
+           const kV = VV.value.slice(0, VV.start),
+             iV = VV.value.slice(VV.end);
+           let lV = FV < 0 ? GV.length : Math.max(0, FV - kV.length - iV.length);
+ ... (9 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L718-L721` → after: `L3596-L3604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3596-L3604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3596-L3604) · [Before (L718-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L718-L721)

```diff
-       death: {
-         pattern: [60, 70, 120],
-         priority: 4,
-         minGapMs: 0
+       gV = VV => {
+         RV("delete") || LV(VV, (VV => {
+           const GV = VV.start === VV.end ? KV(VV.value, VV.start) : VV.start;
+           return {
+             value: VV.value.slice(0, GV) + VV.value.slice(VV.end),
+             start: GV,
+             end: GV
+           }
+         })(MV(VV)), "deleteContentBackward")
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L723-L726` → after: `L3606-L3609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3606-L3609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3606-L3609) · [Before (L723-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L723-L726)

```diff
-       lockReady: {
-         pattern: [8],
-         priority: 2,
-         minGapMs: 0
+       YV = (VV, GV) => {
+         if (!XV(VV)) return;
+         const FV = yV(MV(VV), GV);
+         VV.setSelectionRange(FV.start, FV.end)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L728-L731` → after: `L3611-L3631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3611-L3631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3611-L3631) · [Before (L728-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L728-L731)

```diff
-       lockLocked: {
-         pattern: [15, 50, 15],
-         priority: 2,
-         minGapMs: 0
+       wV = VV => {
+         XV(VV) && 0 === VV.selectionStart && 0 === VV.selectionEnd && VV.setSelectionRange(VV.value.length, VV.value.length)
+       }
+   },
+   12993: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => yV,
+       h: () => lV,
+       i: () => fV,
+       k: () => iV,
+       n: () => KV
+     });
+     var kV = FV(2678);
+     const iV = "controllerPadShopOpen",
+       lV = VV => kV.s.includes(VV),
+       fV = VV => Object.values(VV).some((VV => !1 !== VV.canBuy && !VV.isRewardedAd)),
+ ... (5 more added lines; see GitHub link above)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L733-L736` → after: `L3633-L3656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3633-L3656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3633-L3656) · [Before (L733-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L733-L736)

```diff
-       autorunLedgeStop: {
-         pattern: [40],
-         priority: 3,
-         minGapMs: 0
+       yV = VV => VV.userInput || VV.isRewardedAd || "boolean" === typeof VV.isSelected ? null : JSON.stringify([VV.image, VV.cost, VV.currency, VV.amount, VV.customTitle, VV.buyButtonText, VV.description, VV.canBuy])
+   },
+   13009: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => IV,
+       h: () => dV
+     });
+     var kV = FV(76),
+       iV = FV(1966),
+       lV = FV(2642),
+       fV = FV(1920),
+       KV = FV(1943),
+       yV = FV(1444);
+     const IV = () => {
+         const VV = (0, fV.q)();
+         if ((0, kV.useEffect)((() => {
+ ... (8 more added lines; see GitHub link above)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L738-L752` → after: `L3658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3658) · [Before (L738-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L738-L752)

```diff
-       badgePickedUp: {
-         pattern: [10],
-         priority: 1,
-         minGapMs: 0
-       }
-     };
- 
-     function Hk() {
-       return (0, ck.isMobile)() && "function" === typeof navigator.vibrate
-     }
-     const Jk = new class {
-       constructor(kk) {
-         this.deps = kk, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
-       }
-       play(kk, mk) {
+       dV = () => {
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L754-L759` → after: `L3660-L3662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3660-L3662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3660-L3662) · [Before (L754-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L754-L759)

```diff
-         if (!this.deps.enabled()) return;
-         const Qk = xk[kk],
-           hk = null !== mk && void 0 !== mk ? mk : Qk.pattern;
-         if (null === hk) return void console.warn("No vibration pattern for", kk);
-         const ck = this.deps.now();
-         ck - this.lastAnyAt < 40 && Qk.priority < this.playingPriority || ck - (null !== (Gk = this.lastAt.get(kk)) && void 0 !== Gk ? Gk : -1 / 0) < Qk.minGapMs || ck < this.playingUntil && Qk.priority < this.playingPriority || (this.lastAt.set(kk, ck), this.lastAnyAt = ck, this … [truncated]
+         const GV = (0, fV.q)(),
+           [, FV] = (0, kV.useReducer)((VV => VV + 1), 0);
+         return (0, iV.d)(lV.d, FV), null !== (VV = null === GV || void 0 === GV ? void 0 : GV.hasActivePad()) && void 0 !== VV && VV
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L761-L763` → after: `L3664-L3781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3664-L3781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3664-L3781) · [Before (L761-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L761-L763)

```diff
-     }({
-       vibrate: kk => {
-         navigator.vibrate([...kk])
+   },
+   12767: (VV, GV, FV) => {
+     FV.d(GV, {
+       A: () => cV,
+       B: () => tV,
+       E: () => qV,
+       H: () => eV,
+       K: () => yV,
+       O: () => dV,
+       c: () => gV,
+       f: () => TV,
+       h: () => OV,
+       i: () => oV,
+       m: () => jV,
+       o: () => RV,
+       r: () => MV,
+ ... (102 more added lines; see GitHub link above)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L765-L767` → after: `L3783-L3807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3783-L3807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3783-L3807) · [Before (L765-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L765-L767)

```diff
-       now: () => performance.now(),
-       enabled: () => Hk() && Qk.b.get("isTouchScreen") && Qk.b.get("clientEscMenuOptions").vibration && !(0, hk.g)()
-     })
+       oV = VV => {
+         var GV;
+         const FV = null !== (GV = VV.closest(YV)) && void 0 !== GV ? GV : VV.querySelector(YV);
+         return FV ? wV(FV) : null
+       },
+       OV = VV => {
+         for (const GV of document.querySelectorAll(YV)) GV.contains(VV) || wV(GV)
+       },
+       tV = VV => null !== VV.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
+       qV = VV => {
+         const GV = VV ? document.elementFromPoint(VV.x, VV.y) : null;
+         return !(null === GV || void 0 === GV || !GV.closest("[data-pad-repeat]"))
+       },
+       AV = VV => {
+         var GV;
+         return null !== (GV = [...VV.querySelectorAll("[data-pad-back]")].find(KV.p)) && void 0 !== GV ? GV : null
+ ... (9 more added lines; see GitHub link above)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L769` → after: `L3809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3809) · [Before (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L769)

```diff
-   39283: (kk, mk, Gk) => {
+   10435: (VV, GV, FV) => {
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L771` → after: `L3811-L3812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3811-L3812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3811-L3812) · [Before (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L771)

```diff
-       b: () => Qk
+       e: () => lV,
+       f: () => fV
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L773` → after: `L3814-L3838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3814-L3838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3814-L3838) · [Before (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/208.js#L773)

```diff
-     const Qk = 10
+     var kV = FV(76);
+     const iV = new WeakMap,
+       lV = VV => {
+         var GV;
+         const FV = VV.closest("[data-pad-slider]");
+         return FV && null !== (GV = iV.get(FV)) && void 0 !== GV ? GV : null
+       },
+       fV = (VV, GV) => {
+         const FV = (0, kV.useRef)(GV);
+         FV.current = GV, (0, kV.useEffect)((() => {
+           if (VV.current) return ((VV, GV) => (iV.set(VV, GV), () => {
+             iV.get(VV) === GV && iV.delete(VV)
+           }))(VV.current, {
+             adjust: VV => {
+               FV.current.adjust(VV)
+             },
+ ... (9 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/209.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/209.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db)

#### 1. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/209.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/209.js#L2)

```diff
- export const ids = [209];
+ export const ids = [209, 292];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L4-L12` → after: `L4-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L4-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/209.js#L4-L773) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/209.js#L4-L12)

```diff
-   10441: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       encodeBinaryMessageWithMetricsCookies: () => hk
-     });
-     var Qk = Gk(3433);
- 
-     function hk(kk) {
-       return Qk.i.toBuffer(kk)
-     }
+   41930: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => eV,
+       g: () => LV,
+       i: () => RV
+     });
+     var kV = FV(1414),
+       iV = FV.n(kV),
+       lV = FV(4497),
+       fV = FV(41940),
+       KV = FV(41970),
+       yV = FV(1565),
+       IV = FV(41933),
+       dV = FV(41961),
+       XV = FV(1444);
+ 
+ ... (754 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/210.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/210.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe)

#### 1. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/210.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/210.js#L4-L8)

```diff
-   10477: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       BloxdDiscordSDK: () => Uk,
-       DiscordLoginCancelledError: () => Xk,
-       discordPopupTimeoutMs: () => ek
+   10470: (VV, GV, FV) => {
+     FV.d(GV, {
+       encodeBinaryMessageWithMetricsCookies: () => iV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L10-L141` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/210.js#L8) · [Before (L10-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/210.js#L10-L141)

```diff
-     var Qk = Gk(730),
-       hk = Gk(436),
-       ck = Gk(1362),
-       xk = Gk(1374),
-       Hk = Gk.n(xk),
-       Jk = Gk(1439),
-       dk = Gk(39),
-       Zk = Gk(745),
-       jk = Gk(2464),
-       Mk = Gk(1757),
-       nk = Gk(1442);
-     const ek = 6e5;
-     class Xk extends Error {
-       constructor() {
-         super(...arguments), this.name = ck.discordLoginCancelledErrorName
-       }
- ... (116 more removed lines; see GitHub link above)
+     var kV = FV(3447);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L144` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/210.js#L11) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/210.js#L144)

```diff
-       return kk instanceof Qk.b && 435 === kk.httpCode && !(0, jk.c)(kk)
+       return kV.j.toBuffer(VV)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/211.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/211.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327)

#### 1. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L4-L7` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/211.js#L4-L8) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/211.js#L4-L7)

```diff
-   10487: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       b: () => xk,
-       f: () => Hk
+   10496: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       BloxdDiscordSDK: () => eV,
+       DiscordLoginCancelledError: () => RV,
+       discordPopupTimeoutMs: () => jV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L9-L14` → after: `L10-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L10-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/211.js#L10-L140) · [Before (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/211.js#L9-L14)

```diff
-     var Qk = Gk(110);
-     const hk = "AW-16469618203",
-       ck = !(0, Qk.isMobileApp)();
- 
-     function xk() {
-       ck && window.gtag("config", hk)
+     var kV = FV(453),
+       iV = FV(790),
+       lV = FV(1475),
+       fV = FV(1493),
+       KV = FV.n(fV),
+       yV = FV(1572),
+       IV = FV(36),
+       dV = FV(472),
+       XV = FV(2546),
+       MV = FV(1863),
+       LV = FV(1578);
+     const jV = 6e5;
+     class RV extends Error {
+       constructor() {
+         super(...arguments), this.name = lV.discordLoginCancelledErrorName
+       }
+ ... (115 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L17-L180` → after: `L143-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/211.js#L143-L144) · [Before (L17-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/211.js#L17-L180)

```diff
-     function Hk() {
-       ck && (window.gtag ? window.gtag("event", "conversion", {
-         send_to: `${hk}/ipUBCJKWoJUZEJvcqa09`
-       }) : console.error("window.gtag not defined"))
-     }
-   },
-   10484: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       BloxdFirebaseSdk: () => nk
-     });
-     var Qk = Gk(1143),
-       hk = Gk(5800),
-       ck = Gk(10487),
-       xk = Gk(119),
-       Hk = Gk(110),
-       Jk = Gk(2231),
- ... (148 more removed lines; see GitHub link above)
+     function gV(VV) {
+       return VV instanceof kV.e && 435 === VV.httpCode && !(0, XV.c)(VV)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/212.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/212.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L4` → after: `L4-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/212.js#L4-L23) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/212.js#L4)

```diff
-   10495: (kk, mk, Gk) => {
+   10505: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => fV,
+       e: () => KV
+     });
+     var kV = FV(116);
+     const iV = "AW-16469618203",
+       lV = !(0, kV.isMobileApp)();
+ 
+     function fV() {
+       lV && window.gtag("config", iV)
+     }
+ 
+     function KV() {
+       lV && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${iV}/ipUBCJKWoJUZEJvcqa09`
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L6` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/212.js#L25) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/212.js#L6)

```diff
-       BloxdDiscordActivitySdk: () => Pk
+       BloxdFirebaseSdk: () => LV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L8-L18` → after: `L27-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L27-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/212.js#L27-L33) · [Before (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/212.js#L8-L18)

```diff
-     var Qk = Gk(10498),
-       hk = Gk(436),
-       ck = Gk(745),
-       xk = Gk(2300),
-       Hk = Gk(1724),
-       Jk = Gk(19),
-       dk = Gk(1442),
-       Zk = Gk(131),
-       jk = Gk(1424),
-       Mk = Gk(1480),
-       nk = Gk(3087);
+     var kV = FV(1227),
+       iV = FV(5778),
+       lV = FV(10505),
+       fV = FV(130),
+       KV = FV(116),
+       yV = FV(2366),
+       IV = FV(2877);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L20-L92` → after: `L35-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L35-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/212.js#L35-L43) · [Before (L20-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/212.js#L20-L92)

```diff
-         Minigames: "Playing",
-         Puzzle: "Solving",
-         Escape: "Escaping",
-         Parkour: "Parkouring",
-         "Cool Parkour": "Parkouring",
-         "Two Player Parkour": "Parkouring",
-         "Clutch Parkour": "Parkouring",
-         "Challenging Parkour": "Parkouring",
-         "Progressive Parkour": "Parkouring",
-         "Themed Parkour": "Parkouring",
-         Obby: "Parkouring",
-         Tower: "Climbing",
-         Roleplay: "Roleplaying",
-         Arena: "Battling",
-         Duels: "Duelling",
-         Shooting: "Shooting",
- ... (57 more removed lines; see GitHub link above)
+       apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+       authDomain: "bloxd-ee1aa.firebaseapp.com",
+       projectId: "bloxd-ee1aa",
+       storageBucket: "bloxd-ee1aa.appspot.com",
+       messagingSenderId: "758847442742",
+       appId: "1:758847442742:web:7bb74eb261641e30f02d97"
+     };
+     var XV = FV(2461),
+       MV = FV(2394);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L94-L102` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/212.js#L45-L46) · [Before (L94-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/212.js#L94-L102)

```diff
-       constructor(kk, mk, Gk) {
-         this.fetchCount = kk, this.subscribeToCount = mk, this.onChange = Gk, this.count = null
-       }
-       async start() {
-         this.subscribeToCount((kk => {
-           this.set(kk)
-         })).catch((kk => {
-           console.error("Failed to follow the Discord Activity's participants:", kk)
-         }));
+       constructor() {}
+       static async setup() {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L104-L105` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/212.js#L48) · [Before (L104-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/212.js#L104-L105)

```diff
-           const kk = await this.fetchCount();
-           null === this.count && (this.count = kk)
+           return await LV.setupInternal()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L107` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/212.js#L50) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/212.js#L107)

```diff
-           console.error("Failed to get the Discord Activity's participants:", kk)
+           return console.error("Failed to setup Firebase SDK:", VV), null
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L110-L133` → after: `L53-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L53-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/212.js#L53-L107) · [Before (L110-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/212.js#L110-L133)

```diff
-       getCount() {
-         return this.count
-       }
-       set(kk) {
-         kk !== this.count && (this.count = kk, this.onChange())
-       }
-     }
-     var pk = Gk(2467);
-     class qk {
-       constructor(kk) {
-         this.discordSdk = kk
-       }
-       async getSkus() {
-         const {
-           skus: kk
-         } = await (0, pk.f)("getSkus", this.discordSdk.commands.getSkus()), mk = Mk.e.get().getCurrentLanguageCode();
- ... (8 more removed lines; see GitHub link above)
+       static async setupInternal() {
+         const VV = await Promise.all([FV.e(338), FV.e(337)]).then((() => FV(43882))),
+           GV = await Promise.all([FV.e(338), FV.e(339)]).then((() => FV(43918))),
+           jV = await Promise.all([FV.e(338), FV.e(340)]).then((() => FV(43925))),
+           RV = VV.initializeApp({
+             ...dV,
+             measurementId: iV.bloxdGa4MeasurementId
+           });
+         (0, iV.setUpGtag)(), window.gtag("config", iV.bloxdGa4MeasurementId), (0, iV.markBloxdGa4Configured)(), (0, lV.d)();
+         const eV = GV.getAnalytics(RV),
+           gV = {
+             portal: fV.currentUrl.getSearchParam("portal") || "root",
+             loggedIn: !1
+           };
+         GV.setUserProperties(eV, gV);
+         const YV = jV.initializeAuth(RV, {
+ ... (39 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L135-L155` → after: `L109-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L109-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/212.js#L109-L128) · [Before (L135-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/212.js#L135-L155)

```diff
-         }))
-       }
-       async getEntitlements() {
-         return (await (0, pk.f)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
-       }
-       startPurchase(kk) {
-         return (0, pk.f)("startPurchase", this.discordSdk.commands.startPurchase({
-           sku_id: kk
-         }))
-       }
-       async onEntitlementCreated(kk) {
-         const mk = mk => {
-           let {
-             entitlement: Gk
-           } = mk;
-           kk(Gk)
- ... (5 more removed lines; see GitHub link above)
+           onIdTokenChanged(VV) {
+             jV.onIdTokenChanged(YV, VV)
+           }
+           canSignIn() {
+             return !0
+           }
+           async signInWithPopup(VV) {
+             var GV;
+             const FV = await jV.signInWithPopup(YV, tV[VV]);
+             return null !== (GV = null === FV || void 0 === FV ? void 0 : FV.user) && void 0 !== GV ? GV : null
+           }
+           async getCurrentUser(VV) {
+             return await qV(VV)
+           }
+           async getCurrentUserEmail(VV) {
+             return await AV(VV)
+ ... (4 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L157-L202` → after: `L130-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L130-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/212.js#L130-L136) · [Before (L157-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/212.js#L157-L202)

```diff
-       }
-     }
-     var Ck = function(kk) {
-         return kk.APPLICATION_COMMANDS = "applications.commands", kk.IDENTIFY = "identify", kk.GUILDS = "guilds", kk.READ_DM_CHANNELS = "dm_channels.read", kk.WRITE_ACTIVITIES = "rpc.activities.write", kk
-       }(Ck || {}),
-       Rk = function(kk) {
-         return kk[kk.PLAYING = 0] = "PLAYING", kk
-       }(Rk || {});
-     class Pk {
-       constructor(kk) {
-         this.discordSdk = kk, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new lk((async () => {
-           const {
-             participants: kk
-           } = await (0, pk.f)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
-           return kk.length
-         }), (kk => (0, pk.f)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (mk => {
- ... (30 more removed lines; see GitHub link above)
+         async function cV(VV, GV) {
+           const FV = await yV.appBridge.request(`${VV}.${GV}`, {});
+           if (null === FV) return null;
+           const kV = "google" === VV ? jV.GoogleAuthProvider.credential(FV.idToken) : oV.credential({
+             idToken: FV.idToken
+           });
+           return (await jV.signInWithCredential(YV, kV)).user
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L204-L242` → after: `L138-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L138-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/212.js#L138-L155) · [Before (L204-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/212.js#L204-L242)

```diff
-       }
-       async updateActivityDescription(kk) {
-         const mk = ++this.activityUpdateId,
-           {
-             primary: Gk,
-             secondary: Qk
-           } = "homePage" === kk ? {
-             primary: "Chilling in the Main Menu",
-             secondary: void 0
-           } : await Uk();
-         var hk, ck;
-         mk === this.activityUpdateId && (this.presence = {
-           details: Gk,
-           state: Qk,
-           partyCap: (hk = "homePage" === kk, ck = (0, Hk.i)((0, Hk.c)()), hk || ck ? gk.b : null)
-         }, await this.sendPresence())
- ... (23 more removed lines; see GitHub link above)
+         class pV extends LV {
+           setUserProperties(VV) {
+             GV.setUserProperties(eV, VV)
+           }
+           onIdTokenChanged(VV) {
+             jV.onIdTokenChanged(YV, VV)
+           }
+           canSignIn(VV) {
+             return null !== (0, IV.c)(VV)
+           }
+           async signInWithPopup(VV) {
+             const GV = (0, IV.c)(VV);
+             if (null === GV) return console.warn(`The app can't sign in with ${VV}; check canSignIn first`), null;
+             try {
+               return await cV(GV, "signIn")
+             } catch (FV) {
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L245-L253` → after: `L158-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L158-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/212.js#L158-L177) · [Before (L245-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/212.js#L245-L253)

```diff
-         })).catch((mk => {
-           console.error(`Failed to update Discord activity rich presence with description="${kk}":`, mk)
-         }))
-       }
-       async invite(kk, mk) {
-         try {
-           return await (0, pk.f)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
-         } catch (Qk) {
-           console.log("Discord's invite dialog didn't open, so sharing a link instead:", Qk)
+           async getCurrentUser(VV) {
+             const GV = await qV(VV);
+             if (null !== GV) return GV;
+             const FV = (0, IV.c)(VV);
+             if (null === FV) return null;
+             try {
+               return await cV(FV, "getCurrentUser")
+             } catch (kV) {
+               return console.error(`Failed to get the current ${VV} user from the app:`, kV), null
+             }
+           }
+           async getCurrentUserEmail(VV) {
+             return await AV(VV)
+           }
+           async signOut(VV) {
+             const GV = (0, IV.c)(VV);
+ ... (4 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L255-L388` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/212.js#L179) · [Before (L255-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/212.js#L255-L388)

```diff
-         const {
-           success: Gk
-         } = await (0, pk.f)("shareLink", this.discordSdk.commands.shareLink({
-           message: mk,
-           custom_id: null !== kk && void 0 !== kk ? kk : void 0
-         }));
-         return Gk ? "share_link" : "share_link_closed"
-       }
-       getLaunchCustomId() {
-         return this.discordSdk.customId
-       }
-       getCurrentChannelType() {
-         const {
-           channelId: kk,
-           guildId: mk
-         } = this.getCurrentChannelAndGuild();
- ... (118 more removed lines; see GitHub link above)
+         return (0, KV.isMobileApp)() ? (await yV.appBridge.ready, new pV) : new TV
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/213.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/213.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L4-L11` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L4) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/213.js#L4-L11)

```diff
-   10498: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => Ec,
-       h: () => kQ,
-       i: () => gx,
-       k: () => fG
-     });
-     var Qk = {};
+   10512: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L13-L200` → after: `L6-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L6-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L6-L49) · [Before (L13-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/213.js#L13-L200)

```diff
-       c: () => KQ,
-       i: () => BQ,
-       g: () => tQ,
-       j: () => TQ,
-       k: () => IQ,
-       m: () => jh,
-       p: () => DQ,
-       n: () => aQ,
-       t: () => eh,
-       v: () => ch,
-       z: () => nh,
-       D: () => vQ,
-       H: () => SQ,
-       L: () => Hh,
-       P: () => Zh,
-       T: () => Mh,
- ... (172 more removed lines; see GitHub link above)
+       BloxdDiscordActivitySdk: () => qV
+     });
+     var kV = FV(10517),
+       iV = FV(790),
+       lV = FV(472),
+       fV = FV(2423),
+       KV = FV(1837),
+       yV = FV(21),
+       IV = FV(1578),
+       dV = FV(146),
+       XV = FV(1565),
+       MV = FV(1623),
+       LV = FV(3122);
+     const jV = {
+         Minigames: "Playing",
+         Puzzle: "Solving",
+ ... (28 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L202-L344` → after: `L51-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L51-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L51-L55) · [Before (L202-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/213.js#L202-L344)

```diff
-       ek = Jk.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_inters … [truncated]
-     class Xk extends Error {
-       constructor(kk) {
-         var mk;
-         super(), mk = this, this.issues = [], this.addIssue = kk => {
-           this.issues = [...this.issues, kk]
-         }, this.addIssues = function() {
-           let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
-           mk.issues = [...mk.issues, ...kk]
-         };
-         const Gk = new.target.prototype;
-         Object.setPrototypeOf ? Object.setPrototypeOf(this, Gk) : this.__proto__ = Gk, this.name = "ZodError", this.issues = kk
-       }
-       get errors() {
-         return this.issues
-       }
- ... (127 more removed lines; see GitHub link above)
+       RV = {
+         goalRush: "Playing",
+         heroesvbrainrots: "Battling",
+         hideseek: "Playing",
+         bingo: "Playing"
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L346-L349` → after: `L57-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L57-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L57-L82) · [Before (L346-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/213.js#L346-L349)

```diff
-       if (void 0 !== hk.message) return {
-         ...hk,
-         path: ck,
-         message: hk.message
+     async function eV() {
+       const VV = (0, KV.b)(),
+         {
+           verb: GV,
+           title: FV
+         } = await async function(VV) {
+           var GV;
+           const FV = "Playing";
+           if ((0, lV.E)(VV)) return {
+             verb: FV,
+             title: "Bloxd"
+           };
+           const kV = (0, dV.q)(VV);
+           var iV;
+           if (null !== kV) return {
+             verb: null !== (iV = RV[VV]) && void 0 !== iV ? iV : jV[kV.type],
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L351-L360` → after: `L84-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L84-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L84-L89) · [Before (L351-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/213.js#L351-L360)

```diff
-       let Hk = "";
-       const Jk = Qk.filter((kk => !!kk)).slice().reverse();
-       for (const dk of Jk) Hk = dk(xk, {
-         data: mk,
-         defaultError: Hk
-       }).message;
-       return {
-         ...hk,
-         path: ck,
-         message: Hk
+       const kV = `${GV} in ${FV}`;
+       return (0, lV.E)(VV.lobbyName) ? {
+         primary: kV
+       } : {
+         primary: kV,
+         secondary: `Lobby ${VV.lobbyName}`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L375-L392` → after: `L94-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L94-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L94-L107) · [Before (L375-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/213.js#L375-L392)

```diff
-       constructor() {
-         this.value = "valid"
-       }
-       kE() {
-         "valid" === this.value && (this.value = "kE")
-       }
-       abort() {
-         "aborted" !== this.value && (this.value = "aborted")
-       }
-       static mergeArray(kk, mk) {
-         const Gk = [];
-         for (const Qk of mk) {
-           if ("aborted" === Qk.status) return Rk;
-           "kE" === Qk.status && kk.kE(), Gk.push(Qk.value)
-         }
-         return {
- ... (2 more removed lines; see GitHub link above)
+       constructor(VV, GV, FV) {
+         this.fetchCount = VV, this.subscribeToCount = GV, this.onChange = FV, this.count = null
+       }
+       async start() {
+         this.subscribeToCount((VV => {
+           this.set(VV)
+         })).catch((VV => {
+           console.error("Failed to follow the Discord Activity's participants:", VV)
+         }));
+         try {
+           const VV = await this.fetchCount();
+           null === this.count && (this.count = VV)
+         } catch (VV) {
+           console.error("Failed to get the Discord Activity's participants:", VV)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L395-L405` → after: `L110-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L110-L111) · [Before (L395-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/213.js#L395-L405)

```diff
-       static async mergeObjectAsync(kk, mk) {
-         const Gk = [];
-         for (const Qk of mk) {
-           const kk = await Qk.key,
-             mk = await Qk.value;
-           Gk.push({
-             key: kk,
-             value: mk
-           })
-         }
-         return Ck.mergeObjectSync(kk, Gk)
+       getCount() {
+         return this.count
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L407-L421` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L113-L114) · [Before (L407-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/213.js#L407-L421)

```diff
-       static mergeObjectSync(kk, mk) {
-         const Gk = {};
-         for (const Qk of mk) {
-           const {
-             key: mk,
-             value: hk
-           } = Qk;
-           if ("aborted" === mk.status) return Rk;
-           if ("aborted" === hk.status) return Rk;
-           "kE" === mk.status && kk.kE(), "kE" === hk.status && kk.kE(), "__proto__" === mk.value || "undefined" === typeof hk.value && !Qk.alwaysSet || (Gk[mk.value] = hk.value)
-         }
-         return {
-           status: kk.value,
-           value: Gk
-         }
+       set(VV) {
+         VV !== this.count && (this.count = VV, this.onChange())
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L424-L455` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L117) · [Before (L424-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/213.js#L424-L455)

```diff
-     const Rk = Object.freeze({
-         status: "aborted"
-       }),
-       Pk = kk => ({
-         status: "kE",
-         value: kk
-       }),
-       Lk = kk => ({
-         status: "valid",
-         value: kk
-       }),
-       ik = kk => "aborted" === kk.status,
-       Ik = kk => "kE" === kk.status,
-       Tk = kk => "valid" === kk.status,
-       vk = kk => "undefined" !== typeof Promise && kk instanceof Promise;
- 
- ... (16 more removed lines; see GitHub link above)
+     var wV = FV(2551);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L457-L476` → after: `L119-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L119-L120) · [Before (L457-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/213.js#L457-L476)

```diff
-       constructor(kk, mk, Gk, Qk) {
-         this._cachedPath = [], this.parent = kk, this.data = mk, this._path = Gk, this._key = Qk
-       }
-       get path() {
-         return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
-       }
-     }
-     const Yk = (kk, mk) => {
-       if (Tk(mk)) return {
-         success: !0,
-         data: mk.value
-       };
-       if (!kk.common.issues.length) throw new Error("Validation failed but no issues detected.");
-       return {
-         success: !1,
-         get error() {
- ... (4 more removed lines; see GitHub link above)
+       constructor(VV) {
+         this.discordSdk = VV
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L478-L497` → after: `L122-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L122-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L122-L129) · [Before (L478-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/213.js#L478-L497)

```diff
-     };
- 
-     function Ok(kk) {
-       if (!kk) return {};
-       const {
-         errorMap: mk,
-         invalid_type_error: Gk,
-         required_error: Qk,
-         description: hk
-       } = kk;
-       if (mk && (Gk || Qk)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
-       if (mk) return {
-         errorMap: mk,
-         description: hk
-       };
-       return {
- ... (4 more removed lines; see GitHub link above)
+       async getSkus() {
+         const {
+           skus: VV
+         } = await (0, wV.h)("getSkus", this.discordSdk.commands.getSkus()), GV = MV.f.get().getCurrentLanguageCode();
+         return VV.map((VV => {
+           let {
+             id: FV,
+             price: iV
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L499-L506` → after: `L131-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L131-L133) · [Before (L499-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/213.js#L499-L506)

```diff
-           return "invalid_enum_value" === mk.code ? {
-             message: null !== Hk && void 0 !== Hk ? Hk : hk.defaultError
-           } : "undefined" === typeof hk.data ? {
-             message: null !== (ck = null !== Hk && void 0 !== Hk ? Hk : Qk) && void 0 !== ck ? ck : hk.defaultError
-           } : "invalid_type" !== mk.code ? {
-             message: hk.defaultError
-           } : {
-             message: null !== (xk = null !== Hk && void 0 !== Hk ? Hk : Gk) && void 0 !== xk ? xk : hk.defaultError
+           return {
+             id: FV,
+             displayPrice: kV.g.formatPrice(iV, GV)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L508-L514` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L135) · [Before (L508-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/213.js#L508-L514)

```diff
-         },
-         description: hk
-       }
-     }
-     class Kk {
-       constructor(kk) {
-         this.spa = this.safeParseAsync, this._def = kk, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine  … [truncated]
+         }))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L516-L517` → after: `L137-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L137-L138) · [Before (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/213.js#L516-L517)

```diff
-       get description() {
-         return this._def.description
+       async getEntitlements() {
+         return (await (0, wV.h)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L519-L520` → after: `L140-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L140-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L140-L143) · [Before (L519-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/213.js#L519-L520)

```diff
-       _getType(kk) {
-         return nk(kk.data)
+       startPurchase(VV) {
+         return (0, wV.h)("startPurchase", this.discordSdk.commands.startPurchase({
+           sku_id: VV
+         }))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L522-L529` → after: `L145-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L145-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L145-L155) · [Before (L522-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/213.js#L522-L529)

```diff
-       _getOrReturnCtx(kk, mk) {
-         return mk || {
-           common: kk.parent.common,
-           data: kk.data,
-           parsedType: nk(kk.data),
-           schemaErrorMap: this._def.errorMap,
-           path: kk.path,
-           parent: kk.parent
+       async onEntitlementCreated(VV) {
+         const GV = GV => {
+           let {
+             entitlement: FV
+           } = GV;
+           VV(FV)
+         };
+         return await (0, wV.h)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", GV)), () => {
+           (0, wV.h)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", GV)).catch((VV => {
+             console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", VV)
+           }))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L532-L542` → after: `L158-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L158-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L158-L202) · [Before (L532-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/213.js#L532-L542)

```diff
-       _processInputParams(kk) {
-         return {
-           status: new Ck,
-           ctx: {
-             common: kk.parent.common,
-             data: kk.data,
-             parsedType: nk(kk.data),
-             schemaErrorMap: this._def.errorMap,
-             path: kk.path,
-             parent: kk.parent
-           }
+     }
+     var OV = function(VV) {
+         return VV.APPLICATION_COMMANDS = "applications.commands", VV.IDENTIFY = "identify", VV.GUILDS = "guilds", VV.READ_DM_CHANNELS = "dm_channels.read", VV.WRITE_ACTIVITIES = "rpc.activities.write", VV
+       }(OV || {}),
+       tV = function(VV) {
+         return VV[VV.PLAYING = 0] = "PLAYING", VV
+       }(tV || {});
+     class qV {
+       constructor(VV) {
+         this.discordSdk = VV, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new YV((async () => {
+           const {
+             participants: VV
+           } = await (0, wV.h)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
+           return VV.length
+         }), (VV => (0, wV.h)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (GV => {
+           let {
+ ... (29 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L545-L565` → after: `L205-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L205-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L205-L236) · [Before (L545-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/213.js#L545-L565)

```diff
-       _parseSync(kk) {
-         const mk = this._parse(kk);
-         if (vk(mk)) throw new Error("Synchronous parse encountered promise.");
-         return mk
-       }
-       _parseAsync(kk) {
-         const mk = this._parse(kk);
-         return Promise.resolve(mk)
-       }
-       parse(kk, mk) {
-         const Gk = this.safeParse(kk, mk);
-         if (Gk.success) return Gk.data;
-         throw Gk.error
-       }
-       safeParse(kk, mk) {
-         var Gk;
- ... (5 more removed lines; see GitHub link above)
+       async updateActivityDescription(VV) {
+         const GV = ++this.activityUpdateId,
+           {
+             primary: FV,
+             secondary: kV
+           } = "homePage" === VV ? {
+             primary: "Chilling in the Main Menu",
+             secondary: void 0
+           } : await eV();
+         var iV, lV;
+         GV === this.activityUpdateId && (this.presence = {
+           details: FV,
+           state: kV,
+           partyCap: (iV = "homePage" === VV, lV = (0, KV.e)((0, KV.b)()), iV || lV ? gV.c : null)
+         }, await this.sendPresence())
+       }
+ ... (16 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L567-L590` → after: `L238-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L238-L239) · [Before (L567-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/213.js#L567-L590)

```diff
-             path: (null === mk || void 0 === mk ? void 0 : mk.path) || [],
-             schemaErrorMap: this._def.errorMap,
-             parent: null,
-             data: kk,
-             parsedType: nk(kk)
-           },
-           hk = this._parseSync({
-             data: kk,
-             path: Qk.path,
-             parent: Qk
-           });
-         return Yk(Qk, hk)
-       }
-       async parseAsync(kk, mk) {
-         const Gk = await this.safeParseAsync(kk, mk);
-         if (Gk.success) return Gk.data;
- ... (8 more removed lines; see GitHub link above)
+             timestamps: {
+               start: this.startTime
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L592-L663` → after: `L241-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L241-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L241-L243) · [Before (L592-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/213.js#L592-L663)

```diff
-             path: (null === mk || void 0 === mk ? void 0 : mk.path) || [],
-             schemaErrorMap: this._def.errorMap,
-             parent: null,
-             data: kk,
-             parsedType: nk(kk)
-           },
-           Qk = this._parse({
-             data: kk,
-             path: Gk.path,
-             parent: Gk
-           }),
-           hk = await (vk(Qk) ? Qk : Promise.resolve(Qk));
-         return Yk(Gk, hk)
-       }
-       refine(kk, mk) {
-         const Gk = kk => "string" === typeof mk || "undefined" === typeof mk ? {
- ... (56 more removed lines; see GitHub link above)
+             party: null === kV ? void 0 : {
+               size: kV
+             }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L665-L707` → after: `L245-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L245-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L245-L247) · [Before (L665-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/213.js#L665-L707)

```diff
-         })
-       }
-       default (kk) {
-         const mk = "function" === typeof kk ? kk : () => kk;
-         return new bm({
-           ...Ok(this._def),
-           innerType: this,
-           defaultValue: mk,
-           typeName: Fm.ZodDefault
-         })
-       }
-       brand() {
-         return new Wm({
-           typeName: Fm.ZodBranded,
-           type: this,
-           ...Ok(this._def)
- ... (27 more removed lines; see GitHub link above)
+         })).catch((GV => {
+           console.error(`Failed to update Discord activity rich presence with description="${VV}":`, GV)
+         }))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L709-L822` → after: `L249-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L249-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L249-L251) · [Before (L709-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/213.js#L709-L822)

```diff
-     }
-     const bk = /^c[^\s-]{8,}$/i,
-       tk = /^[0-9a-z]+$/,
-       Bk = /^[0-9A-HJKMNP-TV-Z]{26}$/,
-       Nk = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
-       Wk = /^[a-z0-9_-]{21}$/i,
-       Vk = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(? … [truncated]
-       zk = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
-     let Ak;
-     const yk = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
-       Fk = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1, … [truncated]
-       fk = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
-       rk = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
-       sk = new RegExp(`^${rk}$`);
- 
-     function km(kk) {
- ... (98 more removed lines; see GitHub link above)
+       async invite(VV, GV) {
+         try {
+           return await (0, wV.h)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L824-L894` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L253) · [Before (L824-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/213.js#L824-L894)

```diff
-           Gk = this._getOrReturnCtx(kk, Gk), qk(Gk, {
-             validation: "url",
-             code: ek.invalid_string,
-             message: hk.message
-           }), mk.kE()
-         } else if ("regex" === hk.kind) {
-           hk.regex.lastIndex = 0;
-           hk.regex.test(kk.data) || (Gk = this._getOrReturnCtx(kk, Gk), qk(Gk, {
-             validation: "regex",
-             code: ek.invalid_string,
-             message: hk.message
-           }), mk.kE())
-         } else if ("trim" === hk.kind) kk.data = kk.data.trim();
-         else if ("includes" === hk.kind) kk.data.includes(hk.value, hk.position) || (Gk = this._getOrReturnCtx(kk, Gk), qk(Gk, {
-           code: ek.invalid_string,
-           validation: {
- ... (55 more removed lines; see GitHub link above)
+           console.log("Discord's invite dialog didn't open, so sharing a link instead:", kV)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L897-L1157` → after: `L263-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L263-L264) · [Before (L897-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/213.js#L897-L1157)

```diff
-       _regex(kk, mk, Gk) {
-         return this.refinement((mk => kk.test(mk)), {
-           validation: mk,
-           code: ek.invalid_string,
-           ...Dk.errToObj(Gk)
-         })
-       }
-       _addCheck(kk) {
-         return new Qm({
-           ...this._def,
-           checks: [...this._def.checks, kk]
-         })
-       }
-       email(kk) {
-         return this._addCheck({
-           kind: "email",
- ... (245 more removed lines; see GitHub link above)
+       getLaunchCustomId() {
+         return this.discordSdk.customId
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L1159-L1167` → after: `L266-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L266-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L266-L281) · [Before (L1159-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/213.js#L1159-L1167)

```diff
-       _parse(kk) {
-         this._def.coerce && (kk.data = Number(kk.data));
-         if (this._getType(kk) !== Mk.number) {
-           const mk = this._getOrReturnCtx(kk);
-           return qk(mk, {
-             code: ek.invalid_type,
-             expected: Mk.number,
-             received: mk.parsedType
-           }), Rk
+       getCurrentChannelType() {
+         const {
+           channelId: VV,
+           guildId: GV
+         } = this.getCurrentChannelAndGuild();
+         return null !== GV ? iV.e.GUILD : null !== VV ? iV.e.DM : null
+       }
+       getRequiredScopeForCurrentChannel() {
+         const VV = this.getCurrentChannelType(),
+           GV = [OV.APPLICATION_COMMANDS, OV.IDENTIFY, OV.GUILDS, OV.WRITE_ACTIVITIES];
+         switch (VV) {
+           case iV.e.DM:
+           case iV.e.GUILD:
+             return [...GV];
+           default:
+             throw new Error(`Unknown Discord channel type: ${VV}`)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L1169-L1203` → after: `L283-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L283-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L283-L288) · [Before (L1169-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/213.js#L1169-L1203)

```diff
-         let mk;
-         const Gk = new Ck;
-         for (const Qk of this._def.checks)
-           if ("int" === Qk.kind) Jk.isInteger(kk.data) || (mk = this._getOrReturnCtx(kk, mk), qk(mk, {
-             code: ek.invalid_type,
-             expected: "integer",
-             received: "float",
-             message: Qk.message
-           }), Gk.kE());
-           else if ("min" === Qk.kind) {
-           (Qk.inclusive ? kk.data < Qk.value : kk.data <= Qk.value) && (mk = this._getOrReturnCtx(kk, mk), qk(mk, {
-             code: ek.too_small,
-             minimum: Qk.value,
-             type: "number",
-             inclusive: Qk.inclusive,
-             exact: !1,
- ... (19 more removed lines; see GitHub link above)
+       }
+       getCurrentChannelAndGuild() {
+         const {
+           channelId: VV,
+           guildId: GV
+         } = this.discordSdk;
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L1205-L1206` → after: `L290-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L290-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L290-L291) · [Before (L1205-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/213.js#L1205-L1206)

```diff
-           status: Gk.value,
-           value: kk.data
+           channelId: null !== VV && void 0 !== VV ? VV : null,
+           guildId: null !== GV && void 0 !== GV ? GV : null
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L1209-L1210` → after: `L294-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L294-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L294-L305) · [Before (L1209-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/213.js#L1209-L1210)

```diff
-       gte(kk, mk) {
-         return this.setLimit("min", kk, !0, Dk.toString(mk))
+       async askDiscordUserForAuthorization() {
+         const VV = this.getRequiredScopeForCurrentChannel(),
+           {
+             code: GV
+           } = await (0, wV.h)("authorize", this.discordSdk.commands.authorize({
+             client_id: IV.d.discordClientID,
+             response_type: "code",
+             state: "",
+             prompt: "none",
+             scope: VV
+           }));
+         return GV
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L1212-L1213` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L307-L308) · [Before (L1212-L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/213.js#L1212-L1213)

```diff
-       gt(kk, mk) {
-         return this.setLimit("min", kk, !1, Dk.toString(mk))
+       getCachedAccessToken() {
+         return this.cachedAccessToken
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L1215-L1216` → after: `L310-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L310-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L310-L311) · [Before (L1215-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/213.js#L1215-L1216)

```diff
-       lte(kk, mk) {
-         return this.setLimit("max", kk, !0, Dk.toString(mk))
+       setCachedAccessToken(VV) {
+         this.cachedAccessToken = VV
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L1218-L1219` → after: `L313-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L313-L314) · [Before (L1218-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/213.js#L1218-L1219)

```diff
-       lt(kk, mk) {
-         return this.setLimit("max", kk, !1, Dk.toString(mk))
+       isAuthenticatedWith(VV) {
+         return this.authenticatedAccessToken === VV
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L1221-L1230` → after: `L316-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L316-L317) · [Before (L1221-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/213.js#L1221-L1230)

```diff
-       setLimit(kk, mk, Gk, Qk) {
-         return new cm({
-           ...this._def,
-           checks: [...this._def.checks, {
-             kind: kk,
-             value: mk,
-             inclusive: Gk,
-             message: Dk.toString(Qk)
-           }]
-         })
+       registerGuild(VV, GV) {
+         this.guildNameCache[VV] = GV
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L1232-L1236` → after: `L319-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L319-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L319-L324) · [Before (L1232-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/213.js#L1232-L1236)

```diff
-       _addCheck(kk) {
-         return new cm({
-           ...this._def,
-           checks: [...this._def.checks, kk]
-         })
+       async authenticate(VV) {
+         await (0, wV.h)("authenticate", this.discordSdk.commands.authenticate({
+           access_token: VV
+         }));
+         const GV = null === this.authenticatedAccessToken;
+         this.authenticatedAccessToken = VV, GV && this.participants.start().then((() => this.sendPresence()))
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L1238-L1242` → after: `L326-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L326-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L326-L334) · [Before (L1238-L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/213.js#L1238-L1242)

```diff
-       int(kk) {
-         return this._addCheck({
-           kind: "int",
-           message: Dk.toString(kk)
-         })
+       async getUserLocale() {
+         try {
+           const {
+             locale: VV
+           } = await (0, wV.h)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
+           return VV
+         } catch (VV) {
+           return console.error("Failed to get user locale from Discord:", VV), null
+         }
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L1244-L1250` → after: `L336-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L336-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L336-L339) · [Before (L1244-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/213.js#L1244-L1250)

```diff
-       positive(kk) {
-         return this._addCheck({
-           kind: "min",
-           value: 0,
-           inclusive: !1,
-           message: Dk.toString(kk)
-         })
+       async getChannelName(VV) {
+         return (0, wV.h)("getChannel", this.discordSdk.commands.getChannel({
+           channel_id: VV
+         })).then((VV => VV.name)).catch((() => "Your Current Discord Chat"))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L1252-L1257` → after: `L341-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L341-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L341-L346) · [Before (L1252-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/213.js#L1252-L1257)

```diff
-       negative(kk) {
-         return this._addCheck({
-           kind: "max",
-           value: 0,
-           inclusive: !1,
-           message: Dk.toString(kk)
+       async getDiscordContextFromChannelId(VV) {
+         const GV = await this.getChannelName(VV);
+         return iV.i.from({
+           type: iV.e.DM,
+           channelId: VV,
+           channelName: GV
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L1260-L1265` → after: `L349-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L349-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L349-L354) · [Before (L1260-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/213.js#L1260-L1265)

```diff
-       nonpositive(kk) {
-         return this._addCheck({
-           kind: "max",
-           value: 0,
-           inclusive: !0,
-           message: Dk.toString(kk)
+       getDiscordContextFromGuildId(VV) {
+         const GV = this.guildNameCache[VV];
+         return (0, lV.E)(GV) ? null : iV.g.from({
+           type: iV.e.GUILD,
+           guildId: VV,
+           guildName: GV
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L1268-L1274` → after: `L357-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L357-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L357-L367) · [Before (L1268-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/213.js#L1268-L1274)

```diff
-       nonnegative(kk) {
-         return this._addCheck({
-           kind: "min",
-           value: 0,
-           inclusive: !0,
-           message: Dk.toString(kk)
-         })
+       async getCurrentDiscordContext() {
+         const {
+           channelId: VV,
+           guildId: GV
+         } = this.getCurrentChannelAndGuild();
+         return null !== GV ? this.getDiscordContextFromGuildId(GV) : null !== VV ? this.getDiscordContextFromChannelId(VV) : null
+       }
+       async openExternalLink(VV) {
+         await (0, wV.h)("openExternalLink", this.discordSdk.commands.openExternalLink({
+           url: VV
+         }))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L1276-L1281` → after: `L369-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L369-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L369-L370) · [Before (L1276-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/213.js#L1276-L1281)

```diff
-       multipleOf(kk, mk) {
-         return this._addCheck({
-           kind: "multipleOf",
-           value: kk,
-           message: Dk.toString(mk)
-         })
+       exit(VV) {
+         console.log("Exiting Discord Activity:", VV), this.discordSdk.close(kV.k.CLOSE_NORMAL, VV)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L1283-L1287` → after: `L372-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L372-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L372-L373) · [Before (L1283-L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/213.js#L1283-L1287)

```diff
-       finite(kk) {
-         return this._addCheck({
-           kind: "finite",
-           message: Dk.toString(kk)
-         })
+       isMobilePlatform() {
+         return this.discordSdk.platform === kV.c.MOBILE
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L1289-L1299` → after: `L375-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L375-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L375-L387) · [Before (L1289-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/213.js#L1289-L1299)

```diff
-       safe(kk) {
-         return this._addCheck({
-           kind: "min",
-           inclusive: !0,
-           value: Number.MIN_SAFE_INTEGER,
-           message: Dk.toString(kk)
-         })._addCheck({
-           kind: "max",
-           inclusive: !0,
-           value: Number.MAX_SAFE_INTEGER,
-           message: Dk.toString(kk)
+       applyDiscordSafeAreaNotch() {
+         const VV = getComputedStyle(document.documentElement),
+           GV = (GV, FV) => {
+             const kV = parseFloat(VV.getPropertyValue(`--discord-safe-area-inset-${GV}`));
+             return isNaN(kV) || 0 === FV ? 0 : kV / FV * 100
+           };
+         yV.e.set({
+           notchSize: {
+             top: GV("top", window.innerHeight),
+             right: Math.max(GV("right", window.innerWidth), 7),
+             bottom: 0,
+             left: GV("left", window.innerWidth)
+           }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/214.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/214.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25)

#### 1. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L4` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L4-L11) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/214.js#L4)

```diff
-   10505: (kk, mk, Gk) => {
+   10517: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => ul,
+       c: () => hF,
+       g: () => wf,
+       k: () => NF
+     });
+     var kV = {};
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L6-L7` → after: `L13-L5253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L13-L5253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L13-L5253) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/214.js#L6-L7)

```diff
-       BloxdMsnAccountSdk: () => jk,
-       MsnSdkAdaptor: () => Xk
+       e: () => rk,
+       j: () => vk,
+       i: () => Wk,
+       k: () => pk,
+       o: () => ck,
+       q: () => di,
+       t: () => Dk,
+       s: () => Ck,
+       u: () => Li,
+       v: () => ii,
+       w: () => Mi,
+       z: () => ak,
+       D: () => Bk,
+       F: () => fi,
+       I: () => Ii,
+       K: () => Xi,
+ ... (5225 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L9-L15` → after: `L5255-L5264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R5255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L5255-L5264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L5255-L5264) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/214.js#L9-L15)

```diff
-     var Qk = Gk(1715),
-       hk = Gk(1403),
-       ck = Gk(6464),
-       xk = Gk(745),
-       Hk = Gk(2277);
-     const Jk = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
-     let dk = null;
+     const ni = IF({
+         code: zG(),
+         message: NG().optional()
+       }),
+       xi = IF({
+         evt: NG().nullable(),
+         nonce: NG().nullable(),
+         data: lF().nullable(),
+         cmd: NG()
+       }).passthrough();
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L17-L21` → after: `L5266-L5425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R5266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L5266-L5425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L5266-L5425) · [Before (L17-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/214.js#L17-L21)

```diff
-     function Zk() {
-       return dk ??= async function() {
-         await (0, hk.d)(Jk, {}, !1);
-         for (let kk = 0; kk < 50 && !window.$msstart; kk++) await (0, xk.L)(100)
-       }(), dk
+     function si(VV) {
+       const GV = xi.parse(VV);
+       return null != GV.evt ? GV.evt === ji ? gi.parse(GV) : function(VV) {
+         const GV = VV.evt;
+         if (!(GV in Ri)) throw new Error(`Unrecognized event type ${VV.evt}`);
+         return oi[GV].payload.parse(VV)
+       }(wi.parse(GV)) : function(VV) {
+         return Object.assign(Object.assign({}, VV), {
+           data: Hi(VV)
+         })
+       }(Pi.passthrough().parse(GV))
+     }
+ 
+     function Ni(VV, GV, FV) {
+       let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
+       const iV = ak.extend({
+ ... (144 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L24-L30` → after: `L5433-L5558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R5433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L5433-L5558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L5433-L5558) · [Before (L24-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/214.js#L24-L30)

```diff
-       constructor() {}
-       static async setup() {
-         if (null !== (0, Hk.d)()) return new jk;
-         try {
-           await Promise.race([Zk(), (0, xk.L)(1e4).then((() => {
-             throw new Error("Not loaded after 10000ms")
-           }))])
+       getTransfer(VV) {
+         var GV;
+         switch (VV.cmd) {
+           case pk.SUBSCRIBE:
+           case pk.UNSUBSCRIBE:
+             return;
+           default:
+             return null !== (GV = VV.transfer) && void 0 !== GV ? GV : void 0
+         }
+       }
+       constructor(VV, GV) {
+         var FV;
+         if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new XV, this.pendingCommands = new Map, this.sendCommand = VV => {
+             var GV;
+             if (null == this.source) throw new Error("Attempting to send message before initialization");
+             const FV = Ul();
+ ... (110 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L32` → after: `L5560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R5560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L5560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L5560) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/214.js#L32)

```diff
-           return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", kk), null
+           return -1
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L34` → after: `L5562-L5578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R5562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L5562-L5578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L5562-L5578) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/214.js#L34)

```diff
-         return window.$msstart ? new jk : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
+         return -1
+       }
+       handshake() {
+         var VV;
+         const GV = {
+             v: 1,
+             encoding: "json",
+             client_id: this.clientId,
+             frame_id: this.frameId
+           },
+           FV = this.parseMajorMobileVersion();
+         (this.platform === hF.DESKTOP || FV >= 250) && (GV.sdk_version = this.sdkVersion), null === (VV = this.source) || void 0 === VV || VV.postMessage([Jl.HANDSHAKE, GV], this.sourceOrigin)
+       }
+       addOnReadyListener() {
+         this.eventBus.once(Ri.READY, (() => {
+           this.overrideConsoleLogging(), this.isReady = !0
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L36-L38` → after: `L5580-L5606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R5580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L5580-L5606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L5580-L5606) · [Before (L36-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/214.js#L36-L38)

```diff
-       async getSignedInUser() {
-         const kk = (0, Hk.d)();
-         if (null !== kk) return kk;
+       overrideConsoleLogging() {
+         if (this.configuration.disableConsoleLogOverride) return;
+         const VV = (VV, GV) => {
+           this.commands.captureLog({
+             level: VV,
+             message: GV
+           })
+         };
+         al.forEach((GV => {
+           ! function(VV, GV, FV) {
+             const kV = VV[GV],
+               iV = VV;
+             kV && (VV[GV] = function() {
+               const VV = [].slice.call(arguments),
+                 lV = "" + VV.join(" ");
+               FV(GV, lV), kV.apply(iV, VV)
+ ... (11 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L40-L42` → after: `L5608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R5608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L5608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L5608) · [Before (L40-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/214.js#L40-L42)

```diff
-           return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, xk.L)(1e4).then((() => {
-             throw new Error("No answer after 10000ms")
-           }))])
+           kV = si(VV)
```
