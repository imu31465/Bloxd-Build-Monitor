# Changed — Bundle Modifications Report (Part 008 / 079)

- **Updated at**: `2026-12-03T00:40 JST`
- **Part**: `8 / 79` (**360** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 007](part-007.md) · [Part 009 →](part-009.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/151.js` (31brog.767ccb17 → rnibpp.06cc369f · continued)

- **File**: `bundles/bloxd.io/chunks/js/151.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b)

#### 5. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L89-L359` → after: `L295-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L295-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/151.js#L295-L305) · [Before (L89-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/151.js#L89-L359)

```diff
-       return (0, cr.jsx)(er.b, {
-         className: "ShaderPackChoices",
-         options: br,
-         value: Lr,
-         onChange: tr,
-         ariaLabel: Cr("settingsMenu:shaderPack")
-       })
-     }
-     var ur = tr(7888),
-       Hr = tr(1746),
-       Er = tr(1735),
-       Yr = tr(26),
-       Fr = tr(1864),
-       ir = tr(120);
- 
-     function nr() {
- ... (255 more removed lines; see GitHub link above)
+       try {
+         const oU = await Promise.all(VU.validationModules.map((oU => async function(UU, oU, yU) {
+           oU.pushErrorScope("validation");
+           const qU = oU.createShaderModule({
+               code: yU.code
+             }),
+             RU = oU.popErrorScope(),
+             {
+               messages: DU
+             } = await qU.getCompilationInfo(),
+             VU = DU.filter((UU => "error" === UU.type)).map((oU => UU.mapValidationMessage(yU, oU))),
```

#### 6. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L361-L379` → after: `L307-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L307-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/151.js#L307-L327) · [Before (L361-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/151.js#L361-L379)

```diff
-           if (rr) return;
-           Jr(Kr);
-           const kr = await sr;
-           if (rr) return;
-           if (Yr(kr), null === tr || null === kr) return;
-           const qr = await (0, yr.withCurrentPreset)(tr, kr),
-             Br = Kr && (0, Sr.shaderPackNeedsCheck)(qr, kr) ? await (0, Rr.c)(qr, kr) : qr;
-           rr || Br === tr || wr((rr => rr === tr ? Br : rr))
-         }().catch((Lr => {
-           console.error("Failed to load the stored shader pack", Lr), rr || pL(er("shaderPack:unexpectedError"))
-         })).finally((() => {
-           rr || (or(!1), Ar(!1))
-         })), () => {
-           rr = !0
-         }
-       }), []);
- ... (3 more removed lines; see GitHub link above)
+           kU && 0 === VU.length && VU.push({
+             file: null,
+             line: 0,
+             message: kU.message,
+             variants: [yU.key]
+           });
+           return VU
+         }(UU, kU, oU))));
+         return MU ? null : ZU(UU, UU.sE(oU.flat()), VU.offInStrict)
+       } catch (nU) {
+         return console.error("Couldn't validate the shader pack on WebGPU.", nU), null
+       } finally {
+         kU.destroy()
+       }
+     }
+     async function MU(UU, oU) {
+ ... (5 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L381-L385` → after: `L329-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L329-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/151.js#L329-L333) · [Before (L381-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/151.js#L381-L385)

```diff
-           checking: Or,
-           webGpuUsable: Fr,
-           changePending: (0, Sr.isShaderPackChangePending)() || (0, mr.c)(),
-           compiler: Hr,
-           t: er
+           ...UU,
+           validation: DU ? RU : {
+             ...RU,
+             fromRecheck: !0
+           }
```

#### 8. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L387-L476` → after: `L335-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L335-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/151.js#L335-L345) · [Before (L387-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/151.js#L387-L476)

```diff
-       return (0, cr.jsxs)("div", {
-         className: "ShaderPackCategory SettingsMenuRightInner",
-         children: [(0, cr.jsx)("div", {
-           className: "ShaderPackIntro",
-           children: er("shaderPack:intro")
-         }), (0, cr.jsx)(fr, {
-           value: kL,
-           onChange: function(rr) {
-             const Lr = xr(vr);
-             rr !== Lr && ("custom" === rr && null === jr || (0, Mr.reportAnalyticsClick)({
-               id: Vr[rr],
-               value: Lr
-             }), "custom" !== rr ? function(rr) {
-               bL(rr, (async () => {
-                 let Lr = Hr,
-                   tr = null;
- ... (74 more removed lines; see GitHub link above)
+       return await (0, qU.replaceShaderPack)(UU, VU, oU) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), VU
+     }
+ 
+     function ZU(UU, oU, yU) {
+       return {
+         headerVersion: (0, qU.pageShaderPackValidationVersion)(UU),
+         ok: 0 === oU.length,
+         errors: oU.slice(0, VU),
+         moreErrors: Math.max(0, oU.length - VU),
+         offInStrict: yU
+       }
```

#### 9. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L479` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/151.js#L348) · [Before (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/151.js#L479)

```diff
-   7840: (rr, Lr, tr) => {
+   8060: (UU, oU, yU) => {
```

#### 10. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L488-L492` → after: `L355-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L355-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/151.js#L355-L357) · [Before (L488-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/151.js#L488-L492)

```diff
-       O: () => Jr,
-       S: () => Cr,
-       V: () => Wr,
-       Z: () => kr,
-       _: () => br,
+       P: () => lU,
+       T: () => TU,
+       X: () => ZU,
```

#### 11. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L497-L736` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/151.js#L361) · [Before (L497-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/151.js#L497-L736)

```diff
-       hb: () => wr,
-       i: () => yr,
-       j: () => Nr,
-       kb: () => Er,
-       m: () => Fr,
-       p: () => qr,
-       r: () => ir,
-       v: () => or,
-       w: () => Br
-     });
-     var pr = tr(7848),
-       sr = tr(160),
-       Kr = tr(5704);
-     const Cr = "/shader-packs",
-       br = `${Cr}/publish`;
- 
- ... (224 more removed lines; see GitHub link above)
+       h: () => PU,
```

#### 12. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L738` → after: `L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/151.js#L363) · [Before (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/151.js#L738)

```diff
-       m: () => wr,
+       l: () => pU,
```

#### 13. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L782` → after: `L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/151.js#L416) · [Before (L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/151.js#L782)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(rr)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(UU)}`
```

#### 14. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L793` → after: `L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/151.js#L427) · [Before (L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/151.js#L793)

```diff
-       return `shaderPacks/${rr}/${Lr}.json`
+       return `shaderPacks/${UU}/${oU}.json`
```

#### 15. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L797` → after: `L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/151.js#L431) · [Before (L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/151.js#L797)

```diff
-       return null === Lr.renderId ? gr(rr, Lr.baselineVersion, tr, pr) : `${rr}/${function(rr,Lr,tr,pr){return`shaderPacks/${rr}/${Lr}/${tr}-${pr}.webp`}(Lr.packId,Lr.renderId,tr,pr)}`
+       return null === oU.renderId ? rU(UU, oU.baselineVersion, yU, qU) : `${UU}/${function(UU,oU,yU,qU){return`shaderPacks/${UU}/${oU}/${yU}-${qU}.webp`}(oU.packId,oU.renderId,yU,qU)}`
```

#### 16. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L801` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/151.js#L435) · [Before (L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/151.js#L801)

```diff
-       return `${rr}/${function(rr,Lr,tr){return`shaderPacks/baseline/${rr}/${Lr}-${tr}.webp`}(Lr,tr,pr)}`
+       return `${UU}/${function(UU,oU,yU){return`shaderPacks/baseline/${UU}/${oU}-${yU}.webp`}(oU,yU,qU)}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/152.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/152.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f)

#### 1. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/152.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/152.js#L2)

```diff
- export const ids = [152, 163];
+ export const ids = [152, 161, 162];
```

#### 2. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/152.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/152.js#L4)

```diff
-   35749: (rr, Lr, tr) => {
+   43874: (UU, oU, yU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/152.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/152.js#L6)

```diff
-       startHarnessShaderPack: () => Nr
+       b: () => TU,
+       installListedShaderPack: () => nU
```

#### 4. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L8-L15` → after: `L9-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L9-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/152.js#L9-L27) · [Before (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/152.js#L8-L15)

```diff
-     var pr = tr(7848),
-       sr = tr(4168),
-       Kr = tr(7927),
-       Cr = tr(7898),
-       br = tr(4163),
-       kr = tr(4158),
-       Sr = tr(4186),
-       Rr = tr(7930);
+     var qU = yU(8060),
+       RU = yU(4466),
+       DU = yU(1449),
+       VU = yU(8114),
+       kU = yU(4459),
+       MU = yU(8150),
+       ZU = yU(8146);
+     async function nU(UU) {
+       const oU = await (0, VU.loadPageShaderPackCompiler)();
+       if (null === oU) return {
+         kind: "failed",
+         reason: "compiler"
+       };
+       const yU = await TU(UU, oU);
+       return "failed" === yU.kind ? yU : await (0, MU.saveShaderPack)(yU.stored, oU) ? ((0, MU.markShaderPackChangePending)(), yU) : {
+         kind: "failed",
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L18-L62` → after: `L52-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L52-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/152.js#L52-L175) · [Before (L18-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/152.js#L18-L62)

```diff
-         stored: tr,
-         info: Nr
-       } = await async function(rr, Lr) {
-         const tr = await async function(rr) {
-           const Lr = await fetch(rr);
-           if (!Lr.ok) throw new Error(`Couldn't fetch the shader pack at ${rr}: HTTP ${Lr.status}`);
-           const tr = await Lr.json();
-           if (!(0, pr.k)(tr)) throw new Error(`The shader pack at ${rr} isn't a shader pack listing source`);
-           return tr
-         }(rr);
-         if (!(0, br.k)(tr.apiVersion)) throw new Error(`The pack is for shader pack API version ${tr.apiVersion}; this build runs version ${br.e}`);
-         const kr = {
-             manifest: {
-               apiVersion: tr.apiVersion,
-               name: tr.name,
-               author: tr.author,
- ... (29 more removed lines; see GitHub link above)
+         apiVersion: VU,
+         keepCircleShadows: nU
+       } = yU;
+       if (!(0, kU.k)(VU)) return {
+         kind: "failed",
+         reason: "apiVersion"
+       };
+       const TU = (0, RU.w)(yU.files);
+       if ("string" === typeof TU) return console.error(`A listed shader pack breaks the pack rules: ${TU}`), {
+         kind: "failed",
+         reason: "invalid"
+       };
+       const hU = await (0, ZU.e)(oU, TU);
+       if (!1 === (null === hU || void 0 === hU ? void 0 : hU.ok)) return {
+         kind: "failed",
+         reason: "errors"
+ ... (108 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L64-L86` → after: `L177-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L177-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/152.js#L177-L178) · [Before (L64-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/152.js#L64-L86)

```diff
-         return {
-           stored: {
-             ...kr,
-             validation: Br
-           },
-           info: Nr
-         }
-       }(rr, Lr), [yr] = Nr.errors;
-       if (yr) {
-         const rr = null === yr.file ? "" : `${yr.file}:${yr.line}: `,
-           Lr = Nr.errors.length > 1 ? ` (${Nr.errors.length-1} more)` : "";
-         return {
-           info: Nr,
-           problem: `The shader pack doesn't compile: ${rr}${yr.message}${Lr}`
-         }
-       }
- ... (7 more removed lines; see GitHub link above)
+       }(UU, oU, PU, mU);
+       return void 0 === CU || (await (0, nU.replaceShaderPack)(UU, CU, mU) ? (null !== CU && CU.files === UU.files || (0, nU.markShaderPackChangePending)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), !0))
```

#### 7. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L89` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/152.js#L181) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/152.js#L89)

```diff
-   7938: (rr, Lr, tr) => {
+   8150: (UU, oU, yU) => {
```

#### 8. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L111-L117` → after: `L203-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L203-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/152.js#L203-L208) · [Before (L111-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/152.js#L111-L117)

```diff
-     var pr = tr(4168),
-       sr = tr(4163),
-       Kr = tr(50),
-       Cr = tr(808),
-       br = tr(4178),
-       kr = tr(4186),
-       Sr = tr(806);
+     var qU = yU(4466),
+       RU = yU(4459),
+       DU = yU(38),
+       VU = yU(880),
+       kU = yU(4477),
+       MU = yU(4486);
```

#### 9. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L125` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/152.js#L216) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/152.js#L125)

```diff
-         files: (0, pr.t)(rr.files),
+         files: (0, qU.A)(UU.files),
```

#### 10. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L149` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/152.js#L240) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/152.js#L149)

```diff
-         return tr && (0, Sr.q)(), tr && void 0 === rr.preset && await Kr.e.removeItem(Nr), tr
+         return yU && void 0 === UU.preset && await DU.h.removeItem(nU), yU
```

#### 11. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L155-L159` → after: `L246-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L246-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/152.js#L246-L247) · [Before (L155-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/152.js#L155-L159)

```diff
-         const tr = await (0, br.h)(!0);
-         if (null !== tr && void 0 === tr.preset && !await Kr.e.setItem(Nr, tr)) return !1;
-         if (null === rr) return await fr(), !0;
-         const pr = await lr(rr, Lr);
-         return pr && (0, Sr.q)(), pr
+         const yU = await (0, kU.c)(!0);
+         return !(null !== yU && void 0 === yU.preset && !await DU.h.setItem(nU, yU)) && (null === UU ? (await aU(), !0) : rU(UU, oU))
```

#### 12. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L166-L167` → after: `L254-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/152.js#L254-L255) · [Before (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/152.js#L166-L167)

```diff
-         const tr = null !== (Lr = await Kr.e.getItem(Nr)) && void 0 !== Lr ? Lr : null;
-         return null !== tr && await lr(tr, rr) ? (await Kr.e.removeItem(Nr), (0, Sr.q)(), tr) : null
+         const yU = null !== (oU = await DU.h.getItem(nU)) && void 0 !== oU ? oU : null;
+         return null !== yU && await rU(yU, UU) ? (await DU.h.removeItem(nU), yU) : null
```

#### 13. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L172` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/152.js#L260) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/152.js#L172)

```diff
-       return null !== (rr = await Kr.e.getItem(Nr)) && void 0 !== rr ? rr : null
+       return null !== (UU = await DU.h.getItem(nU)) && void 0 !== UU ? UU : null
```

#### 14. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L177` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/152.js#L265) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/152.js#L177)

```diff
-         await Kr.e.removeItem(Nr)
+         await DU.h.removeItem(nU)
```

#### 15. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L182` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/152.js#L270) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/152.js#L182)

```diff
-       return er((async () => null === await (0, br.h)(!0) && lr(rr, Lr)))
+       return mU((async () => null === await (0, kU.c)(!0) && rU(UU, oU)))
```

#### 16. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L186` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/152.js#L274) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/152.js#L186)

```diff
-       return er((async () => JSON.stringify(await (0, br.h)()) === JSON.stringify(rr) && (null === Lr ? (await fr(), !0) : lr(Lr, tr))))
+       return mU((async () => JSON.stringify(await (0, kU.c)()) === JSON.stringify(UU) && (null === oU ? (await aU(), !0) : rU(oU, yU))))
```

#### 17. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L189` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/152.js#L277) · [Before (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/152.js#L189)

```diff
-       const tr = await Kr.e.setItem(br.e, rr);
+       const yU = await DU.h.setItem(kU.b, UU);
```

#### 18. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L193` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/152.js#L281) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/152.js#L193)

```diff
-       await Kr.e.removeItem(br.e), Kr.h.removeItem(Cr.d)
+       await DU.h.removeItem(kU.b), DU.k.removeItem(VU.e)
```

#### 19. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L235` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/152.js#L323) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/152.js#L235)

```diff
-       Kr.l.setItem(Rr, performance.timeOrigin)
+       DU.n.setItem(ZU, performance.timeOrigin)
```

#### 20. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L239` → after: `L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/152.js#L327) · [Before (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/152.js#L239)

```diff
-       return Kr.l.getItem(Rr) === performance.timeOrigin
+       return DU.n.getItem(ZU) === performance.timeOrigin
```

#### 21. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L247` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/152.js#L335) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/152.js#L247)

```diff
-       return yr ??= rr.HO((0, kr.shaderPackTextures)()), yr
+       return TU ??= UU.pE((0, MU.shaderPackTextures)()), TU
```

#### 22. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L257` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/152.js#L345) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/152.js#L257)

```diff
-         Wr(await (0, br.h)(!0), rr)
+         zU(await (0, kU.c)(!0), UU)
```

#### 23. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L263` → after: `L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/152.js#L351) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/152.js#L263)

```diff
-         Kr.h.removeItem(Cr.d)
+         DU.k.removeItem(VU.e)
```

#### 24. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L268` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/152.js#L356) · [Before (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/152.js#L268)

```diff
-       Hr(rr, Lr) ? Kr.h.setItem(Cr.d, !0) : Kr.h.removeItem(Cr.d)
+       JU(UU, oU) ? DU.k.setItem(VU.e, !0) : DU.k.removeItem(VU.e)
```

#### 25. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L271` → after: `L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/152.js#L359) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/152.js#L271)

```diff
-   7930: (rr, Lr, tr) => {
+   8146: (UU, oU, yU) => {
```

#### 26. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L273-L274` → after: `L361-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L361-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/152.js#L361-L362) · [Before (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/152.js#L273-L274)

```diff
-       c: () => kr,
-       f: () => br
+       d: () => MU,
+       e: () => kU
```

#### 27. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L276-L278` → after: `L364-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L364-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/152.js#L364-L366) · [Before (L276-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/152.js#L276-L278)

```diff
-     var pr = tr(7938),
-       sr = tr(4186),
-       Kr = tr(129);
+     var qU = yU(8150),
+       RU = yU(4486),
+       DU = yU(128);
```

#### 28. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L282-L283` → after: `L370-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/152.js#L370-L371) · [Before (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/152.js#L282-L283)

```diff
-       let pr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (tr = navigator.gpu) && void 0 !== tr ? tr : null;
-       const Cr = rr.LO(Lr, (0, sr.shaderPackTextures)());
+       let qU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (yU = navigator.gpu) && void 0 !== yU ? yU : null;
+       const VU = UU.TE(oU, (0, RU.shaderPackTextures)());
```

#### 29. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L288` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/152.js#L376) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/152.js#L288)

```diff
-           const Lr = await (0, Kr.F)(rr);
+           const oU = await (0, DU.K)(UU);
```

#### 30. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L319` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/152.js#L407) · [Before (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/152.js#L319)

```diff
-         return kr ? null : Sr(rr, rr.sA(Lr.flat()), Cr.offInStrict)
+         return MU ? null : ZU(UU, UU.sE(oU.flat()), VU.offInStrict)
```

#### 31. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L334` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/152.js#L422) · [Before (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/152.js#L334)

```diff
-           validation: Kr ? sr : {
+           validation: DU ? RU : {
```

#### 32. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L352` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/152.js#L440) · [Before (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/152.js#L352)

```diff
-   7848: (rr, Lr, tr) => {
+   8060: (UU, oU, yU) => {
```

#### 33. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L354` → after: `L442-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L442-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/152.js#L442-L443) · [Before (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/152.js#L354)

```diff
-       C: () => Cr,
+       B: () => kU,
+       E: () => VU,
```

#### 34. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L356-L360` → after: `L445-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L445-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/152.js#L445-L449) · [Before (L356-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/152.js#L356-L360)

```diff
-       J: () => yr,
-       K: () => Rr,
-       O: () => xr,
-       R: () => Nr,
-       V: () => Sr,
+       I: () => hU,
+       M: () => nU,
+       P: () => lU,
+       T: () => TU,
+       X: () => ZU,
```

#### 35. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L362-L363` → after: `L451-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L451-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/152.js#L451-L453) · [Before (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/152.js#L362-L363)

```diff
-       e: () => er,
-       i: () => ar,
+       d: () => wU,
+       g: () => CU,
+       h: () => PU,
```

#### 36. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L365` → after: `L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/152.js#L455) · [Before (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/152.js#L365)

```diff
-       m: () => wr,
+       l: () => pU,
```

#### 37. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L409` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/152.js#L508) · [Before (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/152.js#L409)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(rr)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(UU)}`
```

#### 38. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L420` → after: `L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/152.js#L519) · [Before (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/152.js#L420)

```diff
-       return `shaderPacks/${rr}/${Lr}.json`
+       return `shaderPacks/${UU}/${oU}.json`
```

#### 39. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L424` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/152.js#L523) · [Before (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/152.js#L424)

```diff
-       return null === Lr.renderId ? gr(rr, Lr.baselineVersion, tr, pr) : `${rr}/${function(rr,Lr,tr,pr){return`shaderPacks/${rr}/${Lr}/${tr}-${pr}.webp`}(Lr.packId,Lr.renderId,tr,pr)}`
+       return null === oU.renderId ? rU(UU, oU.baselineVersion, yU, qU) : `${UU}/${function(UU,oU,yU,qU){return`shaderPacks/${UU}/${oU}/${yU}-${qU}.webp`}(oU.packId,oU.renderId,yU,qU)}`
```

#### 40. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L428` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/152.js#L527) · [Before (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/152.js#L428)

```diff
-       return `${rr}/${function(rr,Lr,tr){return`shaderPacks/baseline/${rr}/${Lr}-${tr}.webp`}(Lr,tr,pr)}`
+       return `${UU}/${function(UU,oU,yU){return`shaderPacks/baseline/${UU}/${oU}-${yU}.webp`}(oU,yU,qU)}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/153.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/153.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3)

#### 1. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L2)

```diff
- export const ids = [153, 162, 163];
+ export const ids = [153, 235, 236];
```

#### 2. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L4)

```diff
-   43275: (rr, Lr, tr) => {
+   36426: (UU, oU, yU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L6-L7)

```diff
-       e: () => Nr,
-       installListedShaderPack: () => Rr
+       b: () => DU
```

#### 4. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L9-L25` → after: `L8-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L8-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L8-L25) · [Before (L9-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L9-L25)

```diff
-     var pr = tr(7848),
-       sr = tr(4168),
-       Kr = tr(1330),
-       Cr = tr(7898),
-       br = tr(4163),
-       kr = tr(7938),
-       Sr = tr(7930);
-     async function Rr(rr) {
-       const Lr = await (0, Cr.loadPageShaderPackCompiler)();
-       if (null === Lr) return {
-         kind: "failed",
-         reason: "compiler"
-       };
-       const tr = await Nr(rr, Lr);
-       return "failed" === tr.kind ? tr : await (0, kr.saveShaderPack)(tr.stored, Lr) ? ((0, kr.markShaderPackChangePending)(), tr) : {
-         kind: "failed",
- ... (1 more removed lines; see GitHub link above)
+     var qU = yU(411),
+       RU = yU(36434);
+ 
+     function DU(UU, oU, yU) {
+       const DU = Object.entries(oU).sort(((UU, oU) => oU[1] - UU[1])),
+         VU = (0, qU.Pb)(UU);
+       VU.push(UU ? "\n\n" : "\n");
+       for (const [RU, pU] of DU) {
+         var kU, MU, ZU;
+         const UU = null !== (kU = null === yU || void 0 === yU || null === (MU = yU[RU]) || void 0 === MU ? void 0 : MU.icon) && void 0 !== kU ? kU : `${RU} Enchantment`;
+         VU.push({
+           icon: UU,
+           style: {
+             fontSize: "1.5rem"
+           }
+         }), VU.push({
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L27-L79` → after: `L27-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L27-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L27-L48) · [Before (L27-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L27-L79)

```diff
-     }
-     async function Nr(rr, Lr) {
-       const tr = await async function(rr) {
-         let {
-           packId: Lr,
-           sourceHash: tr
-         } = rr;
-         try {
-           const rr = await fetch(`${Kr.clientSideServerUrls.s3Url}/${(0,pr.O)(Lr,tr)}`, {
-             headers: {
-               Accept: "application/json"
-             }
-           });
-           if (!rr.ok) return console.error(`Failed to download shader pack ${Lr} (${rr.status})`), null;
-           const sr = await rr.json();
-           return "object" !== typeof sr || null === sr ? (console.error(`Shader pack ${Lr}'s source isn't an object`), null) : sr
- ... (37 more removed lines; see GitHub link above)
+       VU.push({
+         str: "\n"
+       });
+       for (const [qU, pU] of DU) {
+         var nU, TU, hU, PU;
+         const UU = null !== (nU = null === yU || void 0 === yU || null === (TU = yU[qU]) || void 0 === TU ? void 0 : TU.icon) && void 0 !== nU ? nU : `${qU} Enchantment`,
+           oU = null !== (hU = null === yU || void 0 === yU || null === (PU = yU[qU]) || void 0 === PU ? void 0 : PU.description) && void 0 !== hU ? hU : (0, RU.m)(qU);
+         VU.push({
+           icon: UU,
+           style: {
+             fontSize: "1.25rem",
+             opacity: .75
+           }
+         }), VU.push({
+           str: oU,
+           style: {
+ ... (6 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L84` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L54) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L84)

```diff
-   54579: (rr, Lr, tr) => {
+   36442: (UU, oU, yU) => {
```

#### 7. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L86` → after: `L56-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L56-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L56-L64) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L86)

```diff
-       followListingUpdates: () => yr
+       b: () => ZU,
+       c: () => KU,
+       e: () => CU,
+       g: () => MU,
+       j: () => wU,
+       m: () => nU,
+       q: () => hU,
+       u: () => mU,
+       x: () => TU
```

#### 8. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L88-L177` → after: `L66-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L66-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L66-L79) · [Before (L88-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L88-L177)

```diff
-     var pr = tr(205),
-       sr = tr(26),
-       Kr = tr(1716),
-       Cr = tr(1244),
-       br = tr(7898),
-       kr = tr(4163),
-       Sr = tr(43275),
-       Rr = tr(7938);
-     const Nr = ["apiVersion", "invalid", "errors"];
-     async function yr(rr, Lr) {
-       const tr = await Cr.userContextManager.getCurrentUserContext(),
-         yr = await Kr.c.getShaderPackVersions(tr, [Lr.packId]),
-         qr = function(rr, Lr, tr) {
-           var pr;
-           if (void 0 === tr || "unlisted" === tr.status) return {
-             kind: "none"
- ... (74 more removed lines; see GitHub link above)
+     var qU = yU(390),
+       RU = yU(734),
+       DU = yU(411),
+       VU = yU(3350),
+       kU = yU(36426);
+ 
+     function MU(UU, oU) {
+       var yU;
+       let {
+         player: qU,
+         chestOrCreative: RU
+       } = UU;
+       var DU;
+       return oU < qU.length ? null !== (DU = qU[oU]) && void 0 !== DU ? DU : null : null !== (yU = RU[oU - qU.length]) && void 0 !== yU ? yU : null
```

#### 9. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L213-L221` → after: `L82-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L82-L84) · [Before (L213-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L213-L221)

```diff
-     function qr(rr, Lr, tr) {
-       return {
-         manifest: rr.manifest,
-         files: (0, pr.t)(rr.files),
-         validation: Lr,
-         ...tr && {
-           listing: tr
-         }
-       }
+     function ZU(UU) {
+       var oU;
+       return null !== (oU = UU.amount) && void 0 !== oU ? oU : 0
```

#### 10. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L225-L228` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L88) · [Before (L225-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L225-L228)

```diff
-       return Object.keys(rr.files).map((Lr => ({
-         path: Lr,
-         source: rr.files[Lr]
-       })))
+       return 0 === UU.button || void 0 === UU.button
```

#### 11. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L233-L234` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L92) · [Before (L233-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L233-L234)

```diff
-       const Lr = ar.then(rr);
-       return ar = Lr.catch((() => {})), Lr
+       return !!UU.shiftKey
```

#### 12. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L237-L241` → after: `L95-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L95-L96) · [Before (L237-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L237-L241)

```diff
-     function Zr(rr, Lr) {
-       return er((async () => {
-         const tr = await lr(rr, Lr);
-         return tr && (0, Sr.q)(), tr && void 0 === rr.preset && await Kr.e.removeItem(Nr), tr
-       }))
+     function hU(UU) {
+       return "touches" in UU || "touch" === UU.pointerType || "pen" === UU.pointerType
```

#### 13. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L245-L251` → after: `L102-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L102-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L102-L104) · [Before (L245-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L245-L251)

```diff
-       return er((async () => {
-         const tr = await (0, br.h)(!0);
-         if (null !== tr && void 0 === tr.preset && !await Kr.e.setItem(Nr, tr)) return !1;
-         if (null === rr) return await fr(), !0;
-         const pr = await lr(rr, Lr);
-         return pr && (0, Sr.q)(), pr
-       }))
+       var yU;
+       const qU = null === (yU = UU[oU]) || void 0 === yU ? void 0 : yU.displayName;
+       return (0, RU.P)(qU) ? "string" !== typeof oU ? "" : (!PU.has(oU) && PU.size < pU && (PU.add(oU), console.warn(`No item called "${oU}", so its hover shows the name as given`)), oU) : qU
```

#### 14. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L254-L255` → after: `L107-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L107-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L107-L117) · [Before (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L254-L255)

```diff
-     function wr(rr) {
-       return er((async () => {
+     function CU(UU, oU, yU) {
+       var MU, ZU, nU, TU, hU, PU, pU, CU, wU, KU, FU, eU, lU, sU;
+       const rU = UU.attributes,
+         aU = null !== (MU = null === (ZU = oU[UU.name]) || void 0 === ZU ? void 0 : ZU.rootName) && void 0 !== MU ? MU : UU.name,
+         OU = null !== (nU = null !== (TU = rU.customDisplayName) && void 0 !== TU ? TU : null === (hU = oU[UU.name]) || void 0 === hU ? void 0 : hU.displayName) && void 0 !== nU ? nU : mU(oU, aU);
+       let JU = OU;
+       const GU = null === (PU = rU.customAttributes) || void 0 === PU ? void 0 : PU.enchantmentTier;
+       GU && (JU = (0, DU.Pb)(OU, {
+         colour: DU.Gb[GU]
+       }));
+       const YU = null !== (pU = null !== (CU = null !== (wU = function(UU, oU) {
```

#### 15. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L257-L259` → after: `L119-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L119-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L119-L324) · [Before (L257-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L257-L259)

```diff
-         const tr = null !== (Lr = await Kr.e.getItem(Nr)) && void 0 !== Lr ? Lr : null;
-         return null !== tr && await lr(tr, rr) ? (await Kr.e.removeItem(Nr), (0, Sr.q)(), tr) : null
-       }))
+         if (void 0 === UU || null !== (yU = oU.customAttributes) && void 0 !== yU && yU.author) return UU;
+         const RU = (0, qU.hc)(UU);
+         return RU.every((UU => "string" === typeof UU)) ? UU : RU.map((UU => "string" === typeof UU ? UU : {
+           icon: UU.icon,
+           style: {
+             fontSize: "1.5em"
+           }
+         }))
+       }(rU.customDescription, rU)) && void 0 !== wU ? wU : null === (KU = oU[UU.name]) || void 0 === KU ? void 0 : KU.description) && void 0 !== CU ? CU : null === (FU = oU[aU]) || void 0 === FU ? void 0 : FU.description) && void 0 !== pU ? pU : "";
+       let QU = YU;
+       if (null !== (eU = rU.customAttributes) && void 0 !== eU && eU.enchantments) QU = (0, kU.b)(YU, rU.customAttributes.enchantments, rU.customAttributes.enchantmentData);
+       else if (yU[aU]) QU = (0, DU.Pb)(YU), QU.push({
+         str: "\n"
+       }), QU.push({
+         str: "Enchantable",
+         style: {
+ ... (190 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L261-L263` → after: `L326-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L326-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L326-L339) · [Before (L261-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L261-L263)

```diff
-     async function xr() {
-       var rr;
-       return null !== (rr = await Kr.e.getItem(Nr)) && void 0 !== rr ? rr : null
+ 
+     function wU(UU, oU, yU, qU) {
+       const RU = MU(UU, yU),
+         DU = MU(UU, qU);
+       if (!RU) return !1;
+       const VU = oU[RU.name].armourReduction,
+         kU = oU[DU.name].armourReduction;
+       if (kU === VU) {
+         var ZU, nU, TU, hU;
+         const UU = null !== (ZU = null === (nU = RU.attributes.customAttributes) || void 0 === nU ? void 0 : nU.enchantmentTier) && void 0 !== ZU ? ZU : "Tier 0",
+           oU = null !== (TU = null === (hU = DU.attributes.customAttributes) || void 0 === hU ? void 0 : hU.enchantmentTier) && void 0 !== TU ? TU : "Tier 0";
+         return parseInt(UU.replace("Tier ", "")) >= parseInt(oU.replace("Tier ", ""))
+       }
+       return VU > kU
```

#### 17. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L266-L269` → after: `L342-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L342-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L342-L352) · [Before (L266-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L266-L269)

```diff
-     function jr() {
-       return er((async () => {
-         await Kr.e.removeItem(Nr)
-       }))
+     function KU(UU) {
+       let oU;
+       if ("number" === typeof UU) {
+         const yU = document.querySelector(`[data-inven-idx="${UU}"]`);
+         if (!yU) return null;
+         oU = yU.getBoundingClientRect()
+       } else oU = UU.getBoundingClientRect();
+       return {
+         x: oU.left + oU.width / 2,
+         y: oU.top + oU.height / 2
+       }
```

#### 18. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L272-L273` → after: `L368-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L368-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L368-L390) · [Before (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L272-L273)

```diff
-     function gr(rr, Lr) {
-       return er((async () => null === await (0, br.h)(!0) && lr(rr, Lr)))
+     function ZU(UU) {
+       let {
+         text: oU
+       } = UU;
+       const {
+         t: yU
+       } = (0, DU.J)(), [qU, ZU] = (0, VU.j)();
+       return (0, MU.jsxs)("div", {
+         className: "CopyTextRow",
+         children: [(0, MU.jsx)("div", {
+           className: "CopyTextRowText",
+           children: oU
+         }), (0, MU.jsx)(kU.e, {
+           className: "CopyTextRowButton",
+           onClick: () => {
+             (0, RU.b)(oU).catch((UU => {
+ ... (7 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L276-L277` → after: `L399-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L399-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L399-L433) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L276-L277)

```diff
-     function cr(rr, Lr, tr) {
-       return er((async () => JSON.stringify(await (0, br.h)()) === JSON.stringify(rr) && (null === Lr ? (await fr(), !0) : lr(Lr, tr))))
+     function CU(UU) {
+       let {
+         show: oU,
+         onClose: yU
+       } = UU;
+       const {
+         requestedGameNameWithVariation: qU,
+         lobbyName: RU,
+         shownLobbyName: DU
+       } = (0, pU.i)("connectedGame"), VU = (0, hU.c)(qU, RU, !1);
+       return PU.featureFlags.canUseInviteLinks && (0, MU.jsx)(TU.e, {
+         className: "InviteLinkBoxBackgroundScreen",
+         show: oU,
+         close: yU,
+         padShowsHud: !0,
+         togglePointerLock: !1,
+ ... (19 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L279-L281` → after: `L435-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L435-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L435-L441) · [Before (L279-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L279-L281)

```diff
-     async function lr(rr, Lr) {
-       const tr = await Kr.e.setItem(br.e, rr);
-       return tr && Wr(rr, Lr), tr
+ 
+     function wU() {
+       var UU;
+       const oU = null !== (UU = KU(PU.featureFlags.canUseInviteLinks)) && void 0 !== UU ? UU : "Loading Link...";
+       return PU.featureFlags.canUseInviteLinks && (0, MU.jsx)(ZU, {
+         text: oU
+       })
```

#### 21. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L283-L284` → after: `L443-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L443-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L443-L456) · [Before (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L283-L284)

```diff
-     async function fr() {
-       await Kr.e.removeItem(br.e), Kr.h.removeItem(Cr.d)
+ 
+     function KU(UU) {
+       const [oU, yU] = (0, qU.useState)(null);
+       return (0, qU.useEffect)((() => {
+         if (!UU) return;
+         let oU = !0;
+         return (0, nU.x)().then((UU => {
+           oU && yU(UU)
+         })).catch((UU => {
+           console.error("Failed to get invite link:", UU)
+         })), () => {
+           oU = !1
+         }
+       }), [UU]), oU
```

#### 22. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L287-L288` → after: `L469-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L469-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L469-L474) · [Before (L287-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L287-L288)

```diff
-     function ur() {
-       return er(fr)
+     function MU(UU) {
+       const oU = Math.floor(UU / 3600),
+         yU = Math.floor(UU % 3600 / 60),
+         qU = Math.floor(UU % 60),
+         RU = `${yU.toString().padStart(2,"0")}:${qU.toString().padStart(2,"0")}`;
+       return oU > 0 ? `${oU}:${RU}` : RU
```

#### 23. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L291-L292` → after: `L512-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L512-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L512-L570) · [Before (L291-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L291-L292)

```diff
-     function Hr(rr, Lr) {
-       return "active" === Er(rr, Lr).kind
+     function MU(UU) {
+       let {
+         tier: oU,
+         state: yU,
+         progress: qU,
+         size: MU = "large"
+       } = UU;
+       const ZU = RU()("SeasonPassTierNode", {
+         SeasonPassTierNodeSmall: "small" === MU,
+         SeasonPassTierNodeLarge: "large" === MU,
+         SeasonPassTierNodeReached: "reached" === yU,
+         SeasonPassTierNodeEarning: "earning" === yU
+       });
+       if ("earning" !== yU || "large" === MU) return (0, DU.jsx)("span", {
+         className: ZU,
+         children: (0, DU.jsx)("span", {
+ ... (43 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L297-L322` → after: `L582-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L582-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L582-L585) · [Before (L297-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L297-L322)

```diff
-       if (null === rr) return {
-         kind: "none",
-         reason: "nothingStored"
-       };
-       if (ir(rr)) return {
-         kind: "none",
-         reason: "otherApiVersion"
-       };
-       if (!1 === (null === (tr = rr.validation) || void 0 === tr ? void 0 : tr.ok) && !rr.validation.fromRecheck) return {
-         kind: "none",
-         reason: "failedWhenLoaded"
-       };
-       if (null === Lr) return {
-         kind: "none",
-         reason: "noCompiler"
-       };
- ... (10 more removed lines; see GitHub link above)
+       const [DU, VU] = (0, qU.useState)(null !== (yU = RU.k.getItem(UU)) && void 0 !== yU ? yU : oU);
+       return [DU, oU => {
+         RU.k.setItem(UU, oU), VU(oU)
+       }]
```

#### 25. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L325-L326` → after: `L601-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L601-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L601-L603) · [Before (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L325-L326)

```diff
-     function Yr() {
-       Kr.l.setItem(Rr, performance.timeOrigin)
+     function nU(UU, oU) {
+       const yU = (0, kU.t)(UU, (UU => (0, VU.e)(oU, UU, (0, qU.e)(UU, null))));
+       JSON.stringify(yU) !== JSON.stringify(ZU) && (ZU = yU, RU.m.MT(MU, yU, !0))
```

#### 26. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L330` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L607) · [Before (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L330)

```diff
-       return Kr.l.getItem(Rr) === performance.timeOrigin
+       return (0, DU.l)(MU, ZU)
```

#### 27. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L334` → after: `L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L637) · [Before (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L334)

```diff
-       return !(0, sr.k)(rr.manifest.apiVersion)
+       return Object.keys(UU).some((oU => !!UU[oU].bedwars))
```

#### 28. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L338` → after: `L641-L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L641-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L641-L662) · [Before (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L338)

```diff
-       return yr ??= rr.HO((0, kr.shaderPackTextures)()), yr
+       const oU = [],
+         yU = [];
+       for (const qU of (0, RU.p)(UU)) {
+         const RU = UU[qU].bedwars;
+         RU ? oU.push({
+           categoryKey: qU,
+           tab: RU.tab
+         }) : yU.push({
+           categoryKey: qU,
+           tab: null
+         })
+       }
+       return [...oU, ...yU]
+     }
+ 
+     function ZU(UU) {
+ ... (6 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L342-L343` → after: `L666-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L666-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L666-L672) · [Before (L342-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L342-L343)

```diff
-       var tr;
-       return (null === (tr = rr.validation) || void 0 === tr ? void 0 : tr.headerVersion) !== nr(Lr)
+       var yU, qU;
+       return null !== (yU = null === (qU = MU(UU).find((UU => UU.tab === oU))) || void 0 === qU ? void 0 : qU.categoryKey) && void 0 !== yU ? yU : null
+     }
+ 
+     function TU(UU, oU) {
+       const yU = UU.bedwars;
+       return null !== yU && void 0 !== yU && yU.lost ? "lost" : !1 === UU.canBuy || null !== yU && void 0 !== yU && yU.tiers && yU.tiers.owned >= yU.tiers.total ? "done" : oU ? "buy" : "short"
```

#### 30. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L347-L348` → after: `L676-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L676-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L676-L678) · [Before (L347-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L347-L348)

```diff
-       return er((async () => {
-         Wr(await (0, br.h)(!0), rr)
+       return (0, RU.p)(UU).filter((oU => {
+         var yU;
+         return !(null !== (yU = UU[oU].bedwars) && void 0 !== yU && yU.board)
```

#### 31. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L352-L355` → after: `L682-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L682-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L682-L713) · [Before (L352-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L352-L355)

```diff
-     function Jr() {
-       return er((async () => {
-         Kr.h.removeItem(Cr.d)
-       }))
+     function PU(UU) {
+       const oU = [];
+       for (const RU of qU)
+         for (const qU in UU) {
+           var yU;
+           const DU = UU[qU].bedwars;
+           (null === DU || void 0 === DU || null === (yU = DU.board) || void 0 === yU ? void 0 : yU.stat) === RU && DU.tiers && oU.push({
+             stat: RU,
+             itemKey: qU,
+             prices: DU.board.prices,
+             owned: DU.tiers.owned
+           })
+         }
+       return oU
+     }
+ 
+ ... (16 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L359` → after: `L717-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L717-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L717-L729) · [Before (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L359)

```diff
-       Hr(rr, Lr) ? Kr.h.setItem(Cr.d, !0) : Kr.h.removeItem(Cr.d)
+       const yU = nU(UU, "quickBuy");
+       return null !== yU && Object.values(UU[yU].items).some(oU)
+     }
+ 
+     function CU(UU, oU) {
+       if (!kU(UU)) return null;
+       const yU = function(UU) {
+         return null !== nU(UU, "quickBuy") ? "quickBuy" : null !== nU(UU, "upgrades") ? "upgrades" : null
+       }(UU);
+       return {
+         opens: yU && nU(UU, yU),
+         goldDot: mU(UU, oU)
+       }
```

#### 33. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L362` → after: `L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L732) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L362)

```diff
-   7930: (rr, Lr, tr) => {
+   36343: (UU, oU, yU) => {
```

#### 34. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L365` → after: `L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L735) · [Before (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L365)

```diff
-       f: () => br
+       e: () => qU
```

#### 35. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L367-L389` → after: `L737-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L737-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L737-L770) · [Before (L367-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L367-L389)

```diff
-     var pr = tr(7938),
-       sr = tr(4186),
-       Kr = tr(129);
-     const Cr = 100;
-     async function br(rr, Lr) {
-       var tr;
-       let pr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (tr = navigator.gpu) && void 0 !== tr ? tr : null;
-       const Cr = rr.LO(Lr, (0, sr.shaderPackTextures)());
-       if (Cr.errors.length > 0) return Sr(rr, Cr.errors, Cr.offInStrict);
-       const br = await async function(rr) {
-         if (!rr) return null;
-         try {
-           const Lr = await (0, Kr.F)(rr);
-           return Lr ? await Lr.requestDevice() : null
-         } catch (Lr) {
-           return console.error("Couldn't get a WebGPU device to validate the shader pack.", Lr), null
- ... (7 more removed lines; see GitHub link above)
+     const qU = "image/jpeg",
+       RU = "jpg"
+   },
+   36347: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => MU,
+       f: () => ZU,
+       g: () => nU
+     });
+     var qU = yU(2046),
+       RU = yU(5050),
+       DU = yU(99),
+       VU = yU(2111),
+       kU = yU(36343);
+ 
+     function MU() {
+ ... (18 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L391-L406` → after: `L772-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L772-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L772-L806) · [Before (L391-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L391-L406)

```diff
-         const Lr = await Promise.all(Cr.validationModules.map((Lr => async function(rr, Lr, tr) {
-           Lr.pushErrorScope("validation");
-           const pr = Lr.createShaderModule({
-               code: tr.code
-             }),
-             sr = Lr.popErrorScope(),
-             {
-               messages: Kr
-             } = await pr.getCompilationInfo(),
-             Cr = Kr.filter((rr => "error" === rr.type)).map((Lr => rr.mapValidationMessage(tr, Lr))),
-             br = await sr;
-           br && 0 === Cr.length && Cr.push({
-             file: null,
-             line: 0,
-             message: br.message,
-             variants: [tr.key]
+         return await navigator.share({
+           files: [UU]
+         }), "shared"
+       } catch (oU) {
+         if (oU instanceof DOMException && "AbortError" === oU.name) return "MD";
+         if (oU instanceof DOMException && "NotAllowedError" === oU.name) return "needsTap";
+         throw oU
+       }
+     }
+   },
+   36330: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => pU,
+       f: () => mU,
+       h: () => CU,
+       l: () => wU
+ ... (19 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L408-L410` → after: `L808-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L808-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L808-L816) · [Before (L408-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L408-L410)

```diff
-           return Cr
-         }(rr, br, Lr))));
-         return kr ? null : Sr(rr, rr.sA(Lr.flat()), Cr.offInStrict)
+           return yU.drawImage(oU, 0, 0, kU, kU),
+             function(UU) {
+               for (let oU = 0; oU < UU.length; oU += 4)
+                 if (UU[oU] > MU || UU[oU + 1] > MU || UU[oU + 2] > MU) return !1;
+               return !0
+             }(yU.getImageData(0, 0, kU, kU).data)
+         } finally {
+           oU.close()
+         }
```

#### 38. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L412-L414` → after: `L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L818) · [Before (L412-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L412-L414)

```diff
-         return console.error("Couldn't validate the shader pack on WebGPU.", Rr), null
-       } finally {
-         br.destroy()
+         return console.warn("Screenshot mode: couldn't check whether a photo is blank", oU), !1
```

#### 39. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L417-L430` → after: `L821-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L821-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L821-L828) · [Before (L417-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L417-L430)

```diff
-     async function kr(rr, Lr) {
-       var tr;
-       if (!(0, pr.shaderPackNeedsCheck)(rr, Lr) || (0, pr.isOtherApiVersion)(rr)) return rr;
-       const sr = await br(Lr, (0, pr.storedShaderPackFiles)(rr));
-       if (!sr) return rr;
-       const Kr = !1 === (null === (tr = rr.validation) || void 0 === tr ? void 0 : tr.ok) && !rr.validation.fromRecheck,
-         Cr = {
-           ...rr,
-           validation: Kr ? sr : {
-             ...sr,
-             fromRecheck: !0
-           }
-         };
-       return await (0, pr.replaceShaderPack)(rr, Cr, Lr) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), Cr
+     var nU = yU(36343);
+     const TU = 8294400,
+       hU = .92,
+       PU = 3;
+     class pU extends Error {
+       constructor(UU) {
+         super(`The photo came out blank ${UU} times`), this.name = "BlankPhotoError"
+       }
```

#### 40. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L433-L439` → after: `L831-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L831-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L831-L914) · [Before (L433-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L433-L439)

```diff
-     function Sr(rr, Lr, tr) {
-       return {
-         headerVersion: (0, pr.pageShaderPackValidationVersion)(rr),
-         ok: 0 === Lr.length,
-         errors: Lr.slice(0, Cr),
-         moreErrors: Math.max(0, Lr.length - Cr),
-         offInStrict: tr
+     function mU() {
+       (0, DU.d)(), qU.e.set({
+         screenshotMode: !0
+       })
+     }
+ 
+     function CU() {
+       qU.e.set({
+         screenshotMode: !1
+       })
+     }
+     async function wU() {
+       const UU = performance.now(),
+         oU = await async function(UU, oU) {
+           let yU = 0;
+           for (; yU < PU;) {
+ ... (68 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L443` → after: `L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L918) · [Before (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L443)

```diff
-   7848: (rr, Lr, tr) => {
+   36451: (UU, oU, yU) => {
```

#### 42. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L445-L452` → after: `L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L920) · [Before (L445-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L445-L452)

```diff
-       C: () => Cr,
-       F: () => pr,
-       J: () => yr,
-       K: () => Rr,
-       O: () => xr,
-       R: () => Nr,
-       V: () => Sr,
-       c: () => Br,
+       d: () => kU,
```

#### 43. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L455-L462` → after: `L923-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L923-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L923-L924) · [Before (L455-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L455-L462)

```diff
-       k: () => qr,
-       m: () => wr,
-       o: () => gr,
-       q: () => kr,
-       u: () => sr,
-       v: () => jr,
-       y: () => Kr,
-       z: () => br
+       l: () => MU,
+       p: () => VU
```

#### 44. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L464-L468` → after: `L926-L1000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L926-L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L926-L1000) · [Before (L464-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L464-L468)

```diff
-     const pr = ["forest", "desert", "water", "night", "cave"];
-     const sr = {
-         full: {
-           width: 3840,
-           height: 2160
+     var qU = yU(734);
+ 
+     function RU(UU, oU) {
+       return !(0, qU.P)(oU) && !(0, qU.P)(UU) && oU in UU
+     }
+ 
+     function DU(UU, oU, yU) {
+       var RU, DU;
+       return (isNaN(yU) || (0, qU.P)(oU.currency) || !(0, qU.P)(UU) && oU.currency in UU && yU <= UU[oU.currency].amount) && (null === (RU = oU.canBuy) || void 0 === RU || RU) && !(null !== (DU = oU.hidden) && void 0 !== DU && DU)
+     }
+ 
+     function VU(UU) {
+       return UU ? Object.keys(UU).sort(((oU, yU) => {
+         var qU, RU, DU, VU;
+         const kU = (null !== (qU = null === (RU = UU[yU]) || void 0 === RU ? void 0 : RU.sortPriority) && void 0 !== qU ? qU : 0) - (null !== (DU = null === (VU = UU[oU]) || void 0 === VU ? void 0 : VU.sortPriority) && void 0 !== DU ? DU : 0);
+         return 0 !== kU ? kU : oU.localeCompare(yU)
+ ... (59 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L470-L472` → after: `L1002-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1002-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L1002-L1003) · [Before (L470-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L470-L472)

```diff
-         large: {
-           width: 1920,
-           height: 1080
+         capturePhoto: async () => {
+           throw new Error("No game is drawing yet")
```

#### 46. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L474-L476` → after: `L1005-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1005-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L1005-L1006) · [Before (L474-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L474-L476)

```diff
-         thumb: {
-           width: 640,
-           height: 360
+         snapshotNextFrame: async () => {
+           throw new Error("No game is drawing yet")
```

#### 47. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L479-L482` → after: `L1034-L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1034-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L1034-L1046) · [Before (L479-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L479-L482)

```diff
-       Kr = ["popular", "updated", "newest"],
-       Cr = 3,
-       br = 32,
-       kr = 300;
+       VU = {
+         ...DU,
+         radius: 33,
+         target: [0, 3.9, 0]
+       },
+       kU = {
+         player: DU,
+         store: VU,
+         showcase: {
+           ...VU,
+           target: [0, 1.9, 0]
+         }
+       };
```

#### 48. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L485` → after: `L1049-L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1049-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L1049-L1051) · [Before (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L485)

```diff
-       return rr.slice(0, Lr).replace(/[\uD800-\uDBFF]$/, "")
+       UU instanceof Promise ? UU.then(oU).catch((UU => {
+         console.error("Couldn't open the preview", UU)
+       })) : oU(UU)
```

#### 49. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L487-L489` → after: `L1053-L1196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1053-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L1053-L1196) · [Before (L487-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L487-L489)

```diff
-     const Rr = 64,
-       Nr = 512,
-       yr = 18e5;
+     class ZU {
+       constructor(UU) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, MU(UU, (UU => {
+           this.closed ? UU.close() : (this.opened = UU, null !== this.size && UU.resize(this.size.width, this.size.height), null !== this.view && UU.show(this.view))
+         }))
+       }
+       show(UU) {
+         var oU;
+         this.view = UU, null === (oU = this.opened) || void 0 === oU || oU.show(UU)
+       }
+       resize(UU, oU) {
+         var yU;
+         this.size = {
+           width: UU,
+           height: oU
+         }, null === (yU = this.opened) || void 0 === yU || yU.resize(UU, oU)
+ ... (128 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L491-L494` → after: `L1198-L1220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1198-L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L1198-L1220) · [Before (L491-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L491-L494)

```diff
-     function qr(rr) {
-       const Lr = rr,
-         tr = null === Lr || void 0 === Lr ? void 0 : Lr.files;
-       return "number" === typeof(null === Lr || void 0 === Lr ? void 0 : Lr.apiVersion) && "string" === typeof Lr.name && (null === Lr.author || "string" === typeof Lr.author) && (void 0 === Lr.keepCircleShadows || "boolean" === typeof Lr.keepCircleShadows) && "object" === typeof … [truncated]
+     function RU() {
+       qU = performance.now()
+     }
+ 
+     function DU() {
+       return qU
+     }
+   },
+   36544: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => hU,
+       e: () => nU,
+       h: () => TU,
+       j: () => ZU,
+       l: () => MU
+     });
+ ... (7 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L500` → after: `L1224-L1229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1224-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L1224-L1229) · [Before (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L500)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(rr)}`
+       const oU = {};
+       for (const yU of VU) {
+         const qU = UU[yU];
+         void 0 !== qU && kU(yU, qU) && (oU[yU] = qU)
+       }
+       return oU
```

#### 52. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L506-L507` → after: `L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L1233) · [Before (L506-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L506-L507)

```diff
-       var Lr;
-       return rr === Zr || null !== (Lr = null === rr || void 0 === rr ? void 0 : rr.startsWith(vr)) && void 0 !== Lr && Lr
+       return 0 === Object.keys(UU).length
```

#### 53. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L511` → after: `L1237-L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1237-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L1237-L1240) · [Before (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L511)

```diff
-       return `shaderPacks/${rr}/${Lr}.json`
+       return Object.entries(UU).every((UU => {
+         let [yU, qU] = UU;
+         return oU[yU] === qU
+       }))
```

#### 54. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L514-L515` → after: `L1243-L1244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1243-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L1243-L1244) · [Before (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L514-L515)

```diff
-     function jr(rr, Lr, tr, pr) {
-       return null === Lr.renderId ? gr(rr, Lr.baselineVersion, tr, pr) : `${rr}/${function(rr,Lr,tr,pr){return`shaderPacks/${rr}/${Lr}/${tr}-${pr}.webp`}(Lr.packId,Lr.renderId,tr,pr)}`
+     function TU(UU, oU) {
+       return nU(UU, oU) && nU(oU, UU)
```

#### 55. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L518-L519` → after: `L1247-L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1247-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/153.js#L1247-L1248) · [Before (L518-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/153.js#L518-L519)

```diff
-     function gr(rr, Lr, tr, pr) {
-       return `${rr}/${function(rr,Lr,tr){return`shaderPacks/baseline/${rr}/${Lr}-${tr}.webp`}(Lr,tr,pr)}`
+     function hU(UU, oU, yU) {
+       return UU.some(((UU, qU) => qU !== yU && !ZU(UU) && TU(UU, oU)))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/154.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/154.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df)

#### 1. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L2)

```diff
- export const ids = [154, 232, 233];
+ export const ids = [154, 162];
```

#### 2. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L4)

```diff
-   35938: (rr, Lr, tr) => {
+   8095: (UU, oU, yU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L8-L70` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L8-L17) · [Before (L8-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L8-L70)

```diff
-     var pr = tr(388),
-       sr = tr(35944);
- 
-     function Kr(rr, Lr, tr) {
-       const Kr = Object.entries(Lr).sort(((rr, Lr) => Lr[1] - rr[1])),
-         Cr = (0, pr.Jb)(rr);
-       Cr.push(rr ? "\n\n" : "\n");
-       for (const [sr, Br] of Kr) {
-         var br, kr, Sr;
-         const rr = null !== (br = null === tr || void 0 === tr || null === (kr = tr[sr]) || void 0 === kr ? void 0 : kr.icon) && void 0 !== br ? br : `${sr} Enchantment`;
-         Cr.push({
-           icon: rr,
-           style: {
-             fontSize: "1.5rem"
-           }
-         }), Cr.push({
- ... (47 more removed lines; see GitHub link above)
+     var qU = yU(6519),
+       RU = yU(1548);
+     const DU = {
+       strict: "shaderPack:variantStrict",
+       nonStrict: "shaderPack:variantNonStrict",
+       terrain: "shaderPack:variantTerrain",
+       liquid: "shaderPack:variantLiquid",
+       model: "shaderPack:variantModel",
+       sky: "shaderPack:variantSky"
+     };
```

#### 4. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L72-L73` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L19) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L72-L73)

```diff
-     function kr(rr, Lr) {
-       var tr;
+     function VU(UU) {
```

#### 5. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L75-L76` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L21-L23) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L75-L76)

```diff
-         player: pr,
-         chestOrCreative: sr
+         diagnostics: oU,
+         more: yU = 0,
+         t: VU
```

#### 6. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L78-L234` → after: `L25-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L25-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L25-L47) · [Before (L78-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L78-L234)

```diff
-       var Kr;
-       return Lr < pr.length ? null !== (Kr = pr[Lr]) && void 0 !== Kr ? Kr : null : null !== (tr = sr[Lr - pr.length]) && void 0 !== tr ? tr : null
-     }
- 
-     function Sr(rr) {
-       var Lr;
-       return null !== (Lr = rr.amount) && void 0 !== Lr ? Lr : 0
-     }
- 
-     function Rr(rr) {
-       return 0 === rr.button || void 0 === rr.button
-     }
- 
-     function Nr(rr) {
-       return !!rr.shiftKey
-     }
- ... (141 more removed lines; see GitHub link above)
+       return (0, RU.jsxs)("ul", {
+         className: "ShaderPackDiagnostics",
+         children: [oU.map(((UU, oU) => {
+           const yU = (0, qU.g)(UU),
+             kU = function(UU, oU) {
+               const yU = (0, qU.d)(null !== UU && void 0 !== UU ? UU : []);
+               if (0 === yU.length) return null;
+               return yU.map((UU => UU.map((UU => oU(DU[UU]))).join(", "))).join("; ")
+             }(UU.variants, VU);
+           return (0, RU.jsxs)("li", {
+             children: [yU && (0, RU.jsx)("span", {
+               className: "ShaderPackDiagnosticLocation",
+               children: yU
+             }), UU.message, kU && (0, RU.jsx)("span", {
+               className: "ShaderPackDiagnosticVariants",
+               children: VU("shaderPack:onlyIn", {
+ ... (7 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L236-L352` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L49-L50) · [Before (L236-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L236-L352)

```diff
-         }
-         if (rr.tameInfo && null !== (ir = rr.tameInfo) && void 0 !== ir && ir.supportsFriendship) {
-           var Tr, Jr;
-           let Lr = null !== (Tr = rr.tameInfo.likedFoods) && void 0 !== Tr ? Tr : [];
-           Yr.push({
-             str: "\n"
-           }), Yr.push({
-             icon: "Pixelated Heart",
-             style: {
-               fontSize: "1.5em",
-               color: Cr.e.feedTextColours[Cr.e.MobFoodType.Superliked]
-             }
-           }), Yr.push({
-             str: " "
-           }), null !== (Jr = rr.petInfo) && void 0 !== Jr && Jr.superlikedFoodKnown ? (Yr.push({
-             icon: rr.petInfo.superlikedFood,
- ... (101 more removed lines; see GitHub link above)
+         })]
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L355` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L53) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L355)

```diff
-   35831: (rr, Lr, tr) => {
+   8102: (UU, oU, yU) => {
```

#### 9. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L357-L359` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L55-L56) · [Before (L357-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L357-L359)

```diff
-       c: () => er,
-       g: () => Zr,
-       k: () => vr
+       b: () => mU,
+       d: () => CU
```

#### 10. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L361-L366` → after: `L58-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L58-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L58-L69) · [Before (L361-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L361-L366)

```diff
-     var pr = tr(72),
-       sr = tr(5427),
-       Kr = tr(1317),
-       Cr = tr(4030),
-       br = tr(1678),
-       kr = tr(1423);
+     var qU = yU(68),
+       RU = yU(1350),
+       DU = yU.n(RU),
+       VU = yU(6440),
+       kU = yU(1812),
+       MU = yU(1721),
+       ZU = yU(1440),
+       nU = yU(8111),
+       TU = yU(5013),
+       hU = yU(6519),
+       PU = yU(6527),
+       pU = yU(1548);
```

#### 11. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L370` → after: `L73-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L73-L75) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L370)

```diff
-         text: Lr
+         busy: oU,
+         disabled: yU,
+         onFiles: qU
```

#### 12. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L374` → after: `L79-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L79-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L79-L90) · [Before (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L374)

```diff
-       } = (0, Kr.z)(), [pr, Sr] = (0, Cr.j)();
+       } = (0, ZU.J)(), {
+         getRootProps: nU,
+         getInputProps: TU,
+         isDragActive: hU,
+         open: mU
+       } = (0, VU.e)({
+         onDrop: qU,
+         noClick: !0,
+         noKeyboard: !0,
+         useFsAccessApi: !1,
+         disabled: yU
+       });
```

#### 13. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L376-L388` → after: `L92-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L92-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L92-L115) · [Before (L376-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L376-L388)

```diff
-         className: "CopyTextRow",
-         children: [(0, kr.jsx)("div", {
-           className: "CopyTextRowText",
-           children: Lr
-         }), (0, kr.jsx)(br.d, {
-           className: "CopyTextRowButton",
-           onClick: () => {
-             (0, sr.c)(Lr).catch((rr => {
-               console.error("Failed to copy text:", rr)
-             })), Sr()
-           },
-           disabled: pr,
-           children: tr(pr ? "general:copied" : "general:copy")
+         ...nU({
+           className: DU()("ShaderPackDropZone", {
+             ActiveDrag: hU,
+             Disabled: yU
+           })
+         }),
+         children: [(0, pU.jsx)("input", {
+           ...TU({
+             webkitdirectory: "true"
+           })
+         }), oU && (0, pU.jsx)(kU.b, {}), !oU && (0, pU.jsxs)(pU.Fragment, {
+           children: [(0, pU.jsx)("div", {
+             className: "ShaderPackDropZoneIcon",
+             children: (0, pU.jsx)(MU.c, {
+               name: "up-from-bracket"
+             })
+ ... (8 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L405-L454` → after: `L122-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L122-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L122-L138) · [Before (L405-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L405-L454)

```diff
-         requestedGameNameWithVariation: pr,
-         lobbyName: sr,
-         shownLobbyName: Kr
-       } = (0, Br.i)("connectedGame"), Cr = (0, yr.e)(pr, sr, !1);
-       return qr.featureFlags.canUseInviteLinks && (0, kr.jsx)(Nr.d, {
-         className: "InviteLinkBoxBackgroundScreen",
-         show: Lr,
-         close: tr,
-         padShowsHud: !0,
-         togglePointerLock: !1,
-         globallyUniqueKey: "InviteLinkBox",
-         doGameplayStartStopOnShow: !0,
-         children: (0, kr.jsxs)("div", {
-           className: "InviteLinkBox AnimFadeInScaleUp",
-           children: [(0, kr.jsx)("div", {
-             className: "InviteLinkBoxHeader SmallTextBold",
- ... (34 more removed lines; see GitHub link above)
+         t: oU
+       } = (0, ZU.J)(), [yU, RU] = (0, qU.useState)(!1), [DU, VU] = (0, qU.useState)(null), kU = (0, qU.useRef)(!1);
+       return {
+         loading: yU,
+         error: DU,
+         setError: VU,
+         onFiles: async function(yU) {
+           if (!kU.current) {
+             kU.current = !0, RU(!0), VU(null);
+             try {
+               await UU(await (0, nU.e)(yU))
+             } catch (qU) {
+               qU instanceof TU.d ? VU((0, hU.j)(oU, qU.translationKey, qU.params)) : (console.error("Failed to load the shader pack", qU), VU(oU("shaderPack:unexpectedError")))
+             } finally {
+               kU.current = !1, RU(!1)
+             }
+ ... (1 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L456` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L140) · [Before (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L456)

```diff
-       }), [rr]), Lr
+       }
```

#### 16. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L459` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L143) · [Before (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L459)

```diff
-   35913: (rr, Lr, tr) => {
+   8111: (UU, oU, yU) => {
```

#### 17. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L461` → after: `L145-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L145-L146) · [Before (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L461)

```diff
-       e: () => Sr
+       e: () => ZU,
+       h: () => nU
```

#### 18. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L463-L474` → after: `L148-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L148-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L148-L172) · [Before (L463-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L463-L474)

```diff
-     var pr = tr(72),
-       sr = tr(1218),
-       Kr = tr.n(sr),
-       Cr = tr(2282),
-       br = tr(1423);
- 
-     function kr(rr) {
-       const Lr = Math.floor(rr / 3600),
-         tr = Math.floor(rr % 3600 / 60),
-         pr = Math.floor(rr % 60),
-         sr = `${tr.toString().padStart(2,"0")}:${pr.toString().padStart(2,"0")}`;
-       return Lr > 0 ? `${Lr}:${sr}` : sr
+     var qU = yU(4466),
+       RU = yU(4459),
+       DU = yU(5013);
+     const VU = 33554432,
+       kU = 1024,
+       MU = 65536;
+     async function ZU(UU) {
+       const oU = (0, DU.o)(UU);
+       if (oU) {
+         if (oU.size > VU) throw new DU.d("shaderPack:loadZipTooBig", {
+           megabytes: String(VU / 1048576)
+         });
+         return async function(UU) {
+           return TU((0, DU.i)(UU, kU).map((oU => ({
+             path: oU.path,
+             read: yU => (0, DU.n)(UU, oU, yU)
+ ... (9 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L476-L523` → after: `L174-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L174-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L174-L200) · [Before (L476-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L476-L523)

```diff
-     const Sr = (0, pr.memo)((function(rr) {
-       let {
-         className: Lr
-       } = rr;
-       const {
-         recording: tr,
-         clipping: pr,
-         seconds: sr
-       } = (0, Cr.i)("replayRecorder");
-       return tr || pr ? (0, br.jsxs)("div", {
-         className: Kr()("RecordingIndicator", {
-           RecordingIndicatorClipping: !tr
-         }, Lr),
-         "data-camera-keeper": "",
-         children: [(0, br.jsx)("span", {
-           className: "RecordingIndicatorDot"
- ... (32 more removed lines; see GitHub link above)
+     async function nU(UU) {
+       return TU(Object.keys(UU).map((oU => {
+         const yU = (new TextEncoder).encode(UU[oU]);
+         return {
+           path: oU,
+           read: async UU => yU.byteLength > UU ? null : yU
+         }
+       })))
+     }
+     async function TU(UU) {
+       const oU = function(UU) {
+           const oU = UU.length > 0 ? UU[0].path.indexOf("/") : -1;
+           if (-1 === oU) return UU;
+           const yU = UU[0].path.slice(0, oU + 1);
+           if (!UU.every((UU => UU.path.startsWith(yU)))) return UU;
+           return UU.map((UU => ({
+ ... (11 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L525-L530` → after: `L202-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L202-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L202-L243) · [Before (L525-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L525-L530)

```diff
-       if ("earning" !== tr || "large" === kr) return (0, Kr.jsx)("span", {
-         className: Sr,
-         children: (0, Kr.jsx)("span", {
-           className: "SeasonPassTierNodeNumber",
-           children: Lr
-         })
+       const ZU = function(UU) {
+           let oU;
+           try {
+             oU = JSON.parse(UU)
+           } catch (ZU) {
+             throw new DU.d("shaderPack:loadManifestNotJson", {
+               error: ZU.message
+             }, {
+               cause: ZU
+             })
+           }
+           if ("object" !== typeof oU || null === oU || Array.isArray(oU)) throw new DU.d("shaderPack:loadManifestNotObject");
+           const {
+             apiVersion: yU,
+             name: qU,
+             author: VU,
+ ... (26 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L532-L570` → after: `L245-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L245-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L245-L264) · [Before (L532-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L532-L570)

```diff
-       const Rr = Math.max(0, Math.min(1, pr));
-       return (0, Kr.jsxs)("span", {
-         className: Sr,
-         role: "progressbar",
-         "aria-valuemin": 0,
-         "aria-valuemax": 100,
-         "aria-valuenow": Math.round(100 * Rr),
-         children: [(0, Kr.jsxs)("svg", {
-           className: "SeasonPassTierNodeRing",
-           viewBox: "0 0 56 56",
-           "aria-hidden": "true",
-           children: [(0, Kr.jsx)("circle", {
-             className: "SeasonPassTierNodeRingEdge",
-             cx: "28",
-             cy: "28",
-             r: "26"
- ... (23 more removed lines; see GitHub link above)
+       const TU = nU.find(((UU, oU) => oU > 0 && UU.path === nU[oU - 1].path));
+       if (TU) throw new DU.d("shaderPack:loadDuplicatePath", {
+         path: TU.path
+       });
+       const PU = [];
+       let pU = qU.f;
+       for (const RU of nU) {
+         const UU = await RU.read(pU);
+         if (null === UU) throw new DU.d("shaderPack:loadSourceTooBig", {
+           kilobytes: String(qU.f / 1024)
+         });
+         pU -= UU.byteLength, PU.push({
+           path: RU.path,
+           source: hU(UU, RU.path)
+         })
+       }
+ ... (4 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L581-L585` → after: `L268-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L268-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L268-L278) · [Before (L581-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L581-L585)

```diff
-       var tr;
-       const [Kr, Cr] = (0, pr.useState)(null !== (tr = sr.h.getItem(rr)) && void 0 !== tr ? tr : Lr);
-       return [Kr, Lr => {
-         sr.h.setItem(rr, Lr), Cr(Lr)
-       }]
+       try {
+         return new TextDecoder("utf-8", {
+           fatal: !0
+         }).decode(UU)
+       } catch (yU) {
+         throw new DU.d("shaderPack:loadNotUtf8", {
+           path: oU
+         }, {
+           cause: yU
+         })
+       }
```

#### 23. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L588-L591` → after: `L281-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L281-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L281-L301) · [Before (L588-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L588-L591)

```diff
-   35970: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => Rr,
-       e: () => Nr
+   8150: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       forgetOwnShaderPack: () => eU,
+       forgetShaderPackActiveHint: () => NU,
+       isOtherApiVersion: () => AU,
+       isShaderPackActive: () => JU,
+       isShaderPackChangePending: () => QU,
+       loadOwnShaderPack: () => FU,
+       markShaderPackChangePending: () => YU,
+       pageShaderPackValidationVersion: () => HU,
+       reconcileStoredShaderPackHint: () => xU,
+       removeShaderPack: () => OU,
+       replaceShaderPack: () => sU,
+       restoreOwnShaderPack: () => KU,
+       saveShaderPack: () => CU,
+       saveShaderPackIfNone: () => lU,
+ ... (5 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L593-L598` → after: `L303-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L303-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L303-L310) · [Before (L593-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L593-L598)

```diff
-     var pr = tr(10199),
-       sr = tr(33),
-       Kr = tr(1669),
-       Cr = tr(35952),
-       br = tr(35967);
-     const kr = "bedwarsShopKey";
+     var qU = yU(4466),
+       RU = yU(4459),
+       DU = yU(38),
+       VU = yU(880),
+       kU = yU(4477),
+       MU = yU(4486);
+     const ZU = "shaderPackChangePending",
+       nU = "shaderPackOwn";
```

#### 25. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L601-L603` → after: `L313-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L313-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L313-L321) · [Before (L601-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L601-L603)

```diff
-     function Rr(rr, Lr) {
-       const tr = (0, br.w)(rr, (rr => (0, Cr.f)(Lr, rr, (0, pr.b)(rr, null))));
-       JSON.stringify(tr) !== JSON.stringify(Sr) && (Sr = tr, sr.l.qN(kr, tr, !0))
+     function hU(UU, oU, yU) {
+       return {
+         manifest: UU.manifest,
+         files: (0, qU.A)(UU.files),
+         validation: oU,
+         ...yU && {
+           listing: yU
+         }
+       }
```

#### 26. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L636-L637` → after: `L325-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L325-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L325-L328) · [Before (L636-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L636-L637)

```diff
-       const Lr = Object.keys(rr);
-       return Lr.length > 0 && Lr.every((Lr => !!rr[Lr].bedwars))
+       return Object.keys(UU.files).map((oU => ({
+         path: oU,
+         source: UU.files[oU]
+       })))
```

#### 27. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L641-L649` → after: `L333-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L333-L334) · [Before (L641-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L641-L649)

```diff
-       const Lr = [];
-       for (const tr of (0, sr.o)(rr)) {
-         const pr = rr[tr].bedwars;
-         pr && Lr.push({
-           categoryKey: tr,
-           tab: pr.tab
-         })
-       }
-       return Lr
+       const oU = pU.then(UU);
+       return pU = oU.catch((() => {})), oU
```

#### 28. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L653-L654` → after: `L338-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L338-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L338-L341) · [Before (L653-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L653-L654)

```diff
-       var tr, pr;
-       return null !== (tr = null === (pr = kr(rr).find((rr => rr.tab === Lr))) || void 0 === pr ? void 0 : pr.categoryKey) && void 0 !== tr ? tr : null
+       return mU((async () => {
+         const yU = await rU(UU, oU);
+         return yU && void 0 === UU.preset && await DU.h.removeItem(nU), yU
+       }))
```

#### 29. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L658-L659` → after: `L345-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L345-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L345-L348) · [Before (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L658-L659)

```diff
-       const tr = rr.bedwars;
-       return null !== tr && void 0 !== tr && tr.lost ? "lost" : !1 === rr.canBuy || null !== tr && void 0 !== tr && tr.tiers && tr.tiers.owned >= tr.tiers.total ? "done" : Lr ? "buy" : "short"
+       return mU((async () => {
+         const yU = await (0, kU.c)(!0);
+         return !(null !== yU && void 0 === yU.preset && !await DU.h.setItem(nU, yU)) && (null === UU ? (await aU(), !0) : rU(UU, oU))
+       }))
```

#### 30. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L663` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L352) · [Before (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L663)

```diff
-       return (0, sr.o)(rr).filter((Lr => {
+       return mU((async () => {
```

#### 31. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L665` → after: `L354-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L354-L355) · [Before (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L665)

```diff
-         return !(null !== (tr = rr[Lr].bedwars) && void 0 !== tr && tr.board)
+         const yU = null !== (oU = await DU.h.getItem(nU)) && void 0 !== oU ? oU : null;
+         return null !== yU && await rU(yU, UU) ? (await DU.h.removeItem(nU), yU) : null
```

#### 32. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L668-L698` → after: `L358-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L358-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L358-L360) · [Before (L668-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L668-L698)

```diff
- 
-     function yr(rr) {
-       const Lr = [];
-       for (const sr of pr)
-         for (const pr in rr) {
-           var tr;
-           const Kr = rr[pr].bedwars;
-           (null === Kr || void 0 === Kr || null === (tr = Kr.board) || void 0 === tr ? void 0 : tr.stat) === sr && Kr.tiers && Lr.push({
-             stat: sr,
-             itemKey: pr,
-             prices: Kr.board.prices,
-             owned: Kr.tiers.owned
-           })
-         }
-       return Lr
-     }
- ... (15 more removed lines; see GitHub link above)
+     async function FU() {
+       var UU;
+       return null !== (UU = await DU.h.getItem(nU)) && void 0 !== UU ? UU : null
```

#### 33. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L701-L703` → after: `L363-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L363-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L363-L366) · [Before (L701-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L701-L703)

```diff
-     function Br(rr, Lr) {
-       const tr = Sr(rr, "quickBuy");
-       return null !== tr && Object.values(rr[tr].items).some(Lr)
+     function eU() {
+       return mU((async () => {
+         await DU.h.removeItem(nU)
+       }))
```

#### 34. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L707-L714` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L370) · [Before (L707-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L707-L714)

```diff
-       if (!br(rr)) return null;
-       const tr = function(rr) {
-         return null !== Sr(rr, "quickBuy") ? "quickBuy" : null !== Sr(rr, "upgrades") ? "upgrades" : null
-       }(rr);
-       return {
-         opens: tr && Sr(rr, tr),
-         goldDot: Br(rr, Lr)
-       }
+       return mU((async () => null === await (0, kU.c)(!0) && rU(UU, oU)))
```

#### 35. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L737-L738` → after: `L373-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L373-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L373-L374) · [Before (L737-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L737-L738)

```diff
-     function kr() {
-       return !(0, Kr.isMobileApp)() || pr.b.supports("photos")
+     function sU(UU, oU, yU) {
+       return mU((async () => JSON.stringify(await (0, kU.c)()) === JSON.stringify(UU) && (null === oU ? (await aU(), !0) : rU(oU, yU))))
```

#### 36. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L740-L753` → after: `L376-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L376-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L376-L378) · [Before (L740-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L740-L753)

```diff
-     async function Sr(rr) {
-       var Lr, tr;
-       if ((0, Kr.isMobileApp)()) {
-         const {
-           saved: Lr
-         } = await pr.b.request("photos.save", {
-           data: await (0, sr.i)(rr),
-           mimeType: br.e
-         });
-         return Lr ? "saved" : "denied"
-       }
-       return (0, Kr.isIOS)() && null !== (Lr = (tr = navigator).canShare) && void 0 !== Lr && Lr.call(tr, {
-         files: [rr]
-       }) ? Rr(rr) : ((0, Cr.b)(rr, rr.name), "saved")
+     async function rU(UU, oU) {
+       const yU = await DU.h.setItem(kU.b, UU);
+       return yU && zU(UU, oU), yU
```

#### 37. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L755-L813` → after: `L380-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L380-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L380-L381) · [Before (L755-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L755-L813)

```diff
-     async function Rr(rr) {
-       try {
-         return await navigator.share({
-           files: [rr]
-         }), "shared"
-       } catch (Lr) {
-         if (Lr instanceof DOMException && "AbortError" === Lr.name) return "Dr";
-         if (Lr instanceof DOMException && "NotAllowedError" === Lr.name) return "needsTap";
-         throw Lr
-       }
-     }
-   },
-   35834: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => Br,
-       i: () => ar,
- ... (43 more removed lines; see GitHub link above)
+     async function aU() {
+       await DU.h.removeItem(kU.b), DU.k.removeItem(VU.e)
```

#### 38. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L817-L819` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L385) · [Before (L817-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L817-L819)

```diff
-       (0, Kr.h)(), pr.d.set({
-         screenshotMode: !0
-       })
+       return mU(aU)
```

#### 39. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L822-L825` → after: `L388-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L388-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L388-L389) · [Before (L822-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L822-L825)

```diff
-     function er() {
-       pr.d.set({
-         screenshotMode: !1
-       })
+     function JU(UU, oU) {
+       return "active" === GU(UU, oU).kind
```

#### 40. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L827-L899` → after: `L391-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L391-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L391-L418) · [Before (L827-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L827-L899)

```diff
-     async function Zr() {
-       const rr = performance.now(),
-         Lr = await async function(rr, Lr) {
-           let tr = 0;
-           for (; tr < qr;) {
-             let sr;
-             try {
-               sr = await rr()
-             } catch (pr) {
-               if (0 === tr) throw pr;
-               return {
-                 outcome: "failed",
-                 error: pr,
-                 blanks: tr
-               }
-             }
- ... (57 more removed lines; see GitHub link above)
+ 
+     function GU(UU, oU) {
+       var yU;
+       if (null === UU) return {
+         kind: "none",
+         reason: "nothingStored"
+       };
+       if (AU(UU)) return {
+         kind: "none",
+         reason: "otherApiVersion"
+       };
+       if (!1 === (null === (yU = UU.validation) || void 0 === yU ? void 0 : yU.ok) && !UU.validation.fromRecheck) return {
+         kind: "none",
+         reason: "failedWhenLoaded"
+       };
+       if (null === oU) return {
+ ... (12 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L913-L914` → after: `L422-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L422-L423) · [Before (L913-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L913-L914)

```diff
-     function sr(rr, Lr) {
-       return !(0, pr.R)(Lr) && !(0, pr.R)(rr) && Lr in rr
+     function YU() {
+       DU.n.setItem(ZU, performance.timeOrigin)
```

#### 42. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L917-L919` → after: `L426-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L426-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L426-L427) · [Before (L917-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L917-L919)

```diff
-     function Kr(rr, Lr, tr) {
-       var sr, Kr;
-       return (isNaN(tr) || (0, pr.R)(Lr.currency) || !(0, pr.R)(rr) && Lr.currency in rr && tr <= rr[Lr.currency].amount) && (null === (sr = Lr.canBuy) || void 0 === sr || sr) && !(null !== (Kr = Lr.hidden) && void 0 !== Kr && Kr)
+     function QU() {
+       return DU.n.getItem(ZU) === performance.timeOrigin
```

#### 43. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L923-L952` → after: `L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L431) · [Before (L923-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L923-L952)

```diff
-       return rr ? Object.keys(rr).sort(((Lr, tr) => {
-         var pr, sr, Kr, Cr;
-         const br = (null !== (pr = null === (sr = rr[tr]) || void 0 === sr ? void 0 : sr.sortPriority) && void 0 !== pr ? pr : 0) - (null !== (Kr = null === (Cr = rr[Lr]) || void 0 === Cr ? void 0 : Cr.sortPriority) && void 0 !== Kr ? Kr : 0);
-         return 0 !== br ? br : Lr.localeCompare(tr)
-       })) : []
-     }
-     const br = 3e3,
-       kr = "openShopOnCategory"
-   },
-   35811: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => pr
-     });
-     const pr = new Set(["chunkBorders"])
-   },
-   35808: (rr, Lr, tr) => {
- ... (14 more removed lines; see GitHub link above)
+       return !(0, RU.k)(UU.manifest.apiVersion)
```

#### 44. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1007-L1011` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L435) · [Before (L1007-L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L1007-L1011)

```diff
-       var Lr;
-       return {
-         ...br.store,
-         yaw: br.store.yaw + (null !== (Lr = pr.b[rr].previewYaw) && void 0 !== Lr ? Lr : 0)
-       }
+       return TU ??= UU.pE((0, MU.shaderPackTextures)()), TU
```

#### 45. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1034-L1155` → after: `L439-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L439-L440) · [Before (L1034-L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L1034-L1155)

```diff
-       rr instanceof Promise ? rr.then(Lr).catch((rr => {
-         console.error("Couldn't open the preview", rr)
-       })) : Lr(rr)
-     }
-     class Sr {
-       constructor(rr) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, kr(rr, (rr => {
-           this.closed ? rr.close() : (this.opened = rr, null !== this.size && rr.resize(this.size.width, this.size.height), null !== this.view && rr.show(this.view))
-         }))
-       }
-       show(rr) {
-         var Lr;
-         this.view = rr, null === (Lr = this.opened) || void 0 === Lr || Lr.show(rr)
-       }
-       resize(rr, Lr) {
-         var tr;
- ... (106 more removed lines; see GitHub link above)
+       var yU;
+       return (null === (yU = UU.validation) || void 0 === yU ? void 0 : yU.headerVersion) !== HU(oU)
```

#### 46. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1157-L1172` → after: `L442-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L442-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L442-L446) · [Before (L1157-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L1157-L1172)

```diff
-     class Kr {
-       constructor() {
-         this.sharesCharacter = !0, this.mobScene = new sr((() => Promise.all([tr.e(89), tr.e(279), tr.e(278), tr.e(303), tr.e(119), tr.e(304), tr.e(93), tr.e(90), tr.e(301), tr.e(91), tr.e(92), tr.e(311), tr.e(305), tr.e(310), tr.e(308), tr.e(300), tr.e(323), tr.e(275), tr.e(291) … [truncated]
-       }
-       openMob(rr) {
-         return this.mobScene.run((Lr => Lr.openMobPreview(rr)))
-       }
-       openPet(rr) {
-         return this.mobScene.run((Lr => Lr.openPetPreview(rr)))
-       }
-       openMobLineup(rr) {
-         return this.mobScene.run((Lr => Lr.openMobLineupPreview(rr)))
-       }
-       openCharacter(rr, Lr) {
-         return this.characterScene.run((tr => tr.openCharacterPreview(rr, Lr)))
-       }
+ 
+     function xU(UU) {
+       return mU((async () => {
+         zU(await (0, kU.c)(!0), UU)
+       }))
```

#### 47. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1184` → after: `L450-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L450-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L450-L452) · [Before (L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L1184)

```diff
-       pr = performance.now()
+       return mU((async () => {
+         DU.k.removeItem(VU.e)
+       }))
```

#### 48. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1187-L1188` → after: `L455-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L455-L456) · [Before (L1187-L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L1187-L1188)

```diff
-     function Kr() {
-       return pr
+     function zU(UU, oU) {
+       JU(UU, oU) ? DU.k.setItem(VU.e, !0) : DU.k.removeItem(VU.e)
```

#### 49. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1191` → after: `L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L459) · [Before (L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L1191)

```diff
-   36044: (rr, Lr, tr) => {
+   8146: (UU, oU, yU) => {
```

#### 50. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1193-L1197` → after: `L461-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L461-L462) · [Before (L1193-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L1193-L1197)

```diff
-       b: () => yr,
-       e: () => Rr,
-       i: () => Nr,
-       k: () => Sr,
-       o: () => kr
+       d: () => MU,
+       e: () => kU
```

#### 51. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1199-L1212` → after: `L464-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L464-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L464-L511) · [Before (L1199-L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L1199-L1212)

```diff
-     var pr = tr(1378),
-       sr = tr(3846),
-       Kr = tr(1781);
-     const Cr = pr.t.filter((rr => !Kr.g.includes(rr)));
- 
-     function br(rr, Lr) {
-       return Cr.includes(rr) && "string" === typeof Lr && (0, sr.f)(rr, Lr)
-     }
- 
-     function kr(rr) {
-       const Lr = {};
-       for (const tr of Cr) {
-         const pr = rr[tr];
-         void 0 !== pr && br(tr, pr) && (Lr[tr] = pr)
+     var qU = yU(8150),
+       RU = yU(4486),
+       DU = yU(128);
+     const VU = 100;
+     async function kU(UU, oU) {
+       var yU;
+       let qU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (yU = navigator.gpu) && void 0 !== yU ? yU : null;
+       const VU = UU.TE(oU, (0, RU.shaderPackTextures)());
+       if (VU.errors.length > 0) return ZU(UU, VU.errors, VU.offInStrict);
+       const kU = await async function(UU) {
+         if (!UU) return null;
+         try {
+           const oU = await (0, DU.K)(UU);
+           return oU ? await oU.requestDevice() : null
+         } catch (oU) {
+           return console.error("Couldn't get a WebGPU device to validate the shader pack.", oU), null
+ ... (32 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1216-L1229` → after: `L514-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L514-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L514-L527) · [Before (L1216-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L1216-L1229)

```diff
- 
-     function Sr(rr) {
-       return 0 === Object.keys(rr).length
-     }
- 
-     function Rr(rr, Lr) {
-       return Object.entries(rr).every((rr => {
-         let [tr, pr] = rr;
-         return Lr[tr] === pr
-       }))
-     }
- 
-     function Nr(rr, Lr) {
-       return Rr(rr, Lr) && Rr(Lr, rr)
+     async function MU(UU, oU) {
+       var yU;
+       if (!(0, qU.shaderPackNeedsCheck)(UU, oU) || (0, qU.isOtherApiVersion)(UU)) return UU;
+       const RU = await kU(oU, (0, qU.storedShaderPackFiles)(UU));
+       if (!RU) return UU;
+       const DU = !1 === (null === (yU = UU.validation) || void 0 === yU ? void 0 : yU.ok) && !UU.validation.fromRecheck,
+         VU = {
+           ...UU,
+           validation: DU ? RU : {
+             ...RU,
+             fromRecheck: !0
+           }
+         };
+       return await (0, qU.replaceShaderPack)(UU, VU, oU) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), VU
```

#### 53. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1233` → after: `L531-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L531-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/154.js#L531-L537) · [Before (L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/154.js#L1233)

```diff
-       return rr.some(((rr, pr) => pr !== tr && !Sr(rr) && Nr(rr, Lr)))
+       return {
+         headerVersion: (0, qU.pageShaderPackValidationVersion)(UU),
+         ok: 0 === oU.length,
+         errors: oU.slice(0, VU),
+         moreErrors: Math.max(0, oU.length - VU),
+         offInStrict: yU
+       }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/155.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/155.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe)

#### 1. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L2)

```diff
- export const ids = [155, 163];
+ export const ids = [155, 156, 162];
```

#### 2. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L4-L6)

```diff
-   7884: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => Cr
+   36212: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       compilePagePack: () => nU,
+       prefetchCompiler: () => MU,
+       reconcileHint: () => ZU
```

#### 3. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L8-L76` → after: `L10-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L10-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L10-L41) · [Before (L8-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L8-L76)

```diff
-     var pr = tr(6299),
-       sr = tr(1423);
-     const Kr = {
-       strict: "shaderPack:variantStrict",
-       nonStrict: "shaderPack:variantNonStrict",
-       terrain: "shaderPack:variantTerrain",
-       liquid: "shaderPack:variantLiquid",
-       model: "shaderPack:variantModel",
-       sky: "shaderPack:variantSky"
-     };
- 
-     function Cr(rr) {
-       let {
-         diagnostics: Lr,
-         more: tr = 0,
-         t: Cr
- ... (53 more removed lines; see GitHub link above)
+     var qU = yU(8114),
+       RU = yU(8150),
+       DU = yU(4486),
+       VU = yU(8146),
+       kU = yU(36215);
+ 
+     function MU() {
+       (0, qU.loadPageShaderPackCompiler)()
+     }
+     async function ZU() {
+       const UU = await (0, qU.loadPageShaderPackCompiler)();
+       await (UU ? (0, RU.reconcileStoredShaderPackHint)(UU) : (0, RU.forgetShaderPackActiveHint)())
+     }
+     async function nU(UU) {
+       const oU = await (0, qU.loadPageShaderPackCompiler)();
+       if (!oU) return {
+ ... (16 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L78-L123` → after: `L43-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L43-L45) · [Before (L78-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L78-L123)

```diff
-         t: sr
-       } = (0, Sr.z)(), {
-         getRootProps: Rr,
-         getInputProps: Nr,
-         isDragActive: yr,
-         open: ar
-       } = (0, Cr.e)({
-         onDrop: pr,
-         noClick: !0,
-         noKeyboard: !0,
-         useFsAccessApi: !1,
-         disabled: tr
-       });
-       return (0, Br.jsxs)("div", {
-         ...Rr({
-           className: Kr()("ShaderPackDropZone", {
- ... (30 more removed lines; see GitHub link above)
+         name: nU,
+         keepCircleShadows: TU
+       } = yU.manifest, hU = (0, kU.isShaderPackPreset)(yU.preset) ? yU.preset : void 0;
```

#### 5. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L125-L137` → after: `L47-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L47-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L47-L53) · [Before (L125-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L125-L137)

```diff
-         loading: tr,
-         error: Kr,
-         setError: Cr,
-         onFiles: async function(tr) {
-           if (!br.current) {
-             br.current = !0, sr(!0), Cr(null);
-             try {
-               await rr(await (0, Rr.c)(tr))
-             } catch (pr) {
-               pr instanceof Nr.b ? Cr((0, yr.i)(Lr, pr.translationKey, pr.params)) : (console.error("Failed to load the shader pack", pr), Cr(Lr("shaderPack:unexpectedError")))
-             } finally {
-               br.current = !1, sr(!1)
-             }
+         status: "active",
+         pack: {
+           name: nU,
+           variants: ZU.variants,
+           keepCircleShadows: !0 === TU,
+           ...hU && {
+             preset: hU
```

#### 6. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L143` → after: `L59-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L59-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L59-L101) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L143)

```diff
-   7892: (rr, Lr, tr) => {
+   36215: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       SHADER_PACK_PRESETS: () => DU,
+       isShaderPackPreset: () => VU,
+       loadShaderPackPreset: () => kU,
+       toStoredPreset: () => MU,
+       withCurrentPreset: () => ZU
+     });
+     var qU = yU(8111),
+       RU = yU(8150);
+     const DU = ["low", "high", "ultra"];
+ 
+     function VU(UU) {
+       return DU.includes(UU)
+     }
+     async function kU(UU) {
+ ... (27 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L145-L146` → after: `L103-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L103-L104) · [Before (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L145-L146)

```diff
-       c: () => Sr,
-       g: () => Rr
+       e: () => ZU,
+       h: () => nU
```

#### 8. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L148-L150` → after: `L106-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L106-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L106-L108) · [Before (L148-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L148-L150)

```diff
-     var pr = tr(4168),
-       sr = tr(4163),
-       Kr = tr(4721);
+     var qU = yU(4466),
+       RU = yU(4459),
+       DU = yU(5013);
```

#### 9. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L155` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L113) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L155)

```diff
-       const Lr = (0, Kr.s)(rr);
+       const oU = (0, DU.o)(UU);
```

#### 10. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L157` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L115) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L157)

```diff
-         if (Lr.size > Cr) throw new Kr.b("shaderPack:loadZipTooBig", {
+         if (oU.size > VU) throw new DU.d("shaderPack:loadZipTooBig", {
```

#### 11. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L163` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L121) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L163)

```diff
-             read: tr => (0, Kr.o)(rr, Lr, tr)
+             read: yU => (0, DU.n)(UU, oU, yU)
```

#### 12. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L168` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L126) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L168)

```diff
-         path: (0, Kr.l)(rr),
+         path: (0, DU.j)(UU),
```

#### 13. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L195-L196` → after: `L153-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L153-L154) · [Before (L195-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L195-L196)

```diff
-       if (0 === tr.length) throw new Kr.b("shaderPack:loadNoManifest");
-       if (tr.length > 1) throw new Kr.b("shaderPack:loadDuplicateManifest");
+       if (0 === yU.length) throw new DU.d("shaderPack:loadNoManifest");
+       if (yU.length > 1) throw new DU.d("shaderPack:loadDuplicateManifest");
```

#### 14. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L199` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L157) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L199)

```diff
-       if (null === br) throw new Kr.b("shaderPack:loadManifestTooBig", {
+       if (null === kU) throw new DU.d("shaderPack:loadManifestTooBig", {
```

#### 15. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L207` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L165) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L207)

```diff
-             throw new Kr.b("shaderPack:loadManifestNotJson", {
+             throw new DU.d("shaderPack:loadManifestNotJson", {
```

#### 16. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L213` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L171) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L213)

```diff
-           if ("object" !== typeof Lr || null === Lr || Array.isArray(Lr)) throw new Kr.b("shaderPack:loadManifestNotObject");
+           if ("object" !== typeof oU || null === oU || Array.isArray(oU)) throw new DU.d("shaderPack:loadManifestNotObject");
```

#### 17. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L221-L222` → after: `L179-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L179-L180) · [Before (L221-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L221-L222)

```diff
-           if (void 0 === tr) throw new Kr.b("shaderPack:loadNoApiVersion", {
-             version: String(sr.e)
+           if (void 0 === yU) throw new DU.d("shaderPack:loadNoApiVersion", {
+             version: String(RU.c)
```

#### 18. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L224` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L182) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L224)

```diff
-           if (!(0, sr.k)(tr)) throw new Kr.b("shaderPack:loadWrongApiVersion", {
+           if (!(0, RU.k)(yU)) throw new DU.d("shaderPack:loadWrongApiVersion", {
```

#### 19. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L226` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L184) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L226)

```diff
-             version: String(sr.e)
+             version: String(RU.c)
```

#### 20. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L228-L231` → after: `L186-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L186-L189) · [Before (L228-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L228-L231)

```diff
-           if ("string" !== typeof pr || "" === pr.trim()) throw new Kr.b("shaderPack:loadNoName");
-           if (void 0 !== Cr && null !== Cr && "string" !== typeof Cr) throw new Kr.b("shaderPack:loadAuthorNotString");
-           if (void 0 !== br && null !== br && "string" !== typeof br) throw new Kr.b("shaderPack:loadDescriptionNotString");
-           if (void 0 !== kr && "boolean" !== typeof kr) throw new Kr.b("shaderPack:loadKeepCircleShadowsNotBoolean");
+           if ("string" !== typeof qU || "" === qU.trim()) throw new DU.d("shaderPack:loadNoName");
+           if (void 0 !== VU && null !== VU && "string" !== typeof VU) throw new DU.d("shaderPack:loadAuthorNotString");
+           if (void 0 !== kU && null !== kU && "string" !== typeof kU) throw new DU.d("shaderPack:loadDescriptionNotString");
+           if (void 0 !== MU && "boolean" !== typeof MU) throw new DU.d("shaderPack:loadKeepCircleShadowsNotBoolean");
```

#### 21. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L235-L236` → after: `L193-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L193-L194) · [Before (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L235-L236)

```diff
-             author: "string" === typeof Cr ? Cr : null,
-             description: "string" === typeof br && "" !== br.trim() ? br : null,
+             author: "string" === typeof VU ? VU : null,
+             description: "string" === typeof kU && "" !== kU.trim() ? kU : null,
```

#### 22. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L240-L243` → after: `L198-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L198-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L198-L201) · [Before (L240-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L240-L243)

```diff
-         Rr = Lr.filter((rr => rr.path.toLowerCase().endsWith(".wgsl"))).sort(((rr, Lr) => (0, pr.k)(rr.path, Lr.path)));
-       if (0 === Rr.length) throw new Kr.b("shaderPack:loadNoWgsl");
-       if (Rr.length > pr.b) throw new Kr.b("shaderPack:loadTooManyWgsl", {
-         count: String(pr.b)
+         nU = oU.filter((UU => UU.path.toLowerCase().endsWith(".wgsl"))).sort(((UU, oU) => (0, qU.p)(UU.path, oU.path)));
+       if (0 === nU.length) throw new DU.d("shaderPack:loadNoWgsl");
+       if (nU.length > qU.c) throw new DU.d("shaderPack:loadTooManyWgsl", {
+         count: String(qU.c)
```

#### 23. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L246` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L204) · [Before (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L246)

```diff
-       if (Nr) throw new Kr.b("shaderPack:loadDuplicatePath", {
+       if (TU) throw new DU.d("shaderPack:loadDuplicatePath", {
```

#### 24. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L253` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L211) · [Before (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L253)

```diff
-         if (null === rr) throw new Kr.b("shaderPack:loadSourceTooBig", {
+         if (null === UU) throw new DU.d("shaderPack:loadSourceTooBig", {
```

#### 25. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L273` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L231) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L273)

```diff
-         throw new Kr.b("shaderPack:loadNotUtf8", {
+         throw new DU.d("shaderPack:loadNotUtf8", {
```

#### 26. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L281` → after: `L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L239) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L281)

```diff
-   7938: (rr, Lr, tr) => {
+   8150: (UU, oU, yU) => {
```

#### 27. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L303-L309` → after: `L261-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L261-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L261-L266) · [Before (L303-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L303-L309)

```diff
-     var pr = tr(4168),
-       sr = tr(4163),
-       Kr = tr(50),
-       Cr = tr(808),
-       br = tr(4178),
-       kr = tr(4186),
-       Sr = tr(806);
+     var qU = yU(4466),
+       RU = yU(4459),
+       DU = yU(38),
+       VU = yU(880),
+       kU = yU(4477),
+       MU = yU(4486);
```

#### 28. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L317` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L274) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L317)

```diff
-         files: (0, pr.t)(rr.files),
+         files: (0, qU.A)(UU.files),
```

#### 29. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L341` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L298) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L341)

```diff
-         return tr && (0, Sr.q)(), tr && void 0 === rr.preset && await Kr.e.removeItem(Nr), tr
+         return yU && void 0 === UU.preset && await DU.h.removeItem(nU), yU
```

#### 30. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L347-L351` → after: `L304-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L304-L305) · [Before (L347-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L347-L351)

```diff
-         const tr = await (0, br.h)(!0);
-         if (null !== tr && void 0 === tr.preset && !await Kr.e.setItem(Nr, tr)) return !1;
-         if (null === rr) return await fr(), !0;
-         const pr = await lr(rr, Lr);
-         return pr && (0, Sr.q)(), pr
+         const yU = await (0, kU.c)(!0);
+         return !(null !== yU && void 0 === yU.preset && !await DU.h.setItem(nU, yU)) && (null === UU ? (await aU(), !0) : rU(UU, oU))
```

#### 31. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L358-L359` → after: `L312-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L312-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L312-L313) · [Before (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L358-L359)

```diff
-         const tr = null !== (Lr = await Kr.e.getItem(Nr)) && void 0 !== Lr ? Lr : null;
-         return null !== tr && await lr(tr, rr) ? (await Kr.e.removeItem(Nr), (0, Sr.q)(), tr) : null
+         const yU = null !== (oU = await DU.h.getItem(nU)) && void 0 !== oU ? oU : null;
+         return null !== yU && await rU(yU, UU) ? (await DU.h.removeItem(nU), yU) : null
```

#### 32. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L364` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L318) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L364)

```diff
-       return null !== (rr = await Kr.e.getItem(Nr)) && void 0 !== rr ? rr : null
+       return null !== (UU = await DU.h.getItem(nU)) && void 0 !== UU ? UU : null
```

#### 33. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L369` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L323) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L369)

```diff
-         await Kr.e.removeItem(Nr)
+         await DU.h.removeItem(nU)
```

#### 34. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L374` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L328) · [Before (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L374)

```diff
-       return er((async () => null === await (0, br.h)(!0) && lr(rr, Lr)))
+       return mU((async () => null === await (0, kU.c)(!0) && rU(UU, oU)))
```

#### 35. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L378` → after: `L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L332) · [Before (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L378)

```diff
-       return er((async () => JSON.stringify(await (0, br.h)()) === JSON.stringify(rr) && (null === Lr ? (await fr(), !0) : lr(Lr, tr))))
+       return mU((async () => JSON.stringify(await (0, kU.c)()) === JSON.stringify(UU) && (null === oU ? (await aU(), !0) : rU(oU, yU))))
```

#### 36. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L381` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L335) · [Before (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L381)

```diff
-       const tr = await Kr.e.setItem(br.e, rr);
+       const yU = await DU.h.setItem(kU.b, UU);
```

#### 37. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L385` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L339) · [Before (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L385)

```diff
-       await Kr.e.removeItem(br.e), Kr.h.removeItem(Cr.d)
+       await DU.h.removeItem(kU.b), DU.k.removeItem(VU.e)
```

#### 38. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L427` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L381) · [Before (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L427)

```diff
-       Kr.l.setItem(Rr, performance.timeOrigin)
+       DU.n.setItem(ZU, performance.timeOrigin)
```

#### 39. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L431` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L385) · [Before (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L431)

```diff
-       return Kr.l.getItem(Rr) === performance.timeOrigin
+       return DU.n.getItem(ZU) === performance.timeOrigin
```

#### 40. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L439` → after: `L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L393) · [Before (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L439)

```diff
-       return yr ??= rr.HO((0, kr.shaderPackTextures)()), yr
+       return TU ??= UU.pE((0, MU.shaderPackTextures)()), TU
```

#### 41. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L449` → after: `L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L403) · [Before (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L449)

```diff
-         Wr(await (0, br.h)(!0), rr)
+         zU(await (0, kU.c)(!0), UU)
```

#### 42. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L455` → after: `L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L409) · [Before (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L455)

```diff
-         Kr.h.removeItem(Cr.d)
+         DU.k.removeItem(VU.e)
```

#### 43. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L460` → after: `L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L414) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L460)

```diff
-       Hr(rr, Lr) ? Kr.h.setItem(Cr.d, !0) : Kr.h.removeItem(Cr.d)
+       JU(UU, oU) ? DU.k.setItem(VU.e, !0) : DU.k.removeItem(VU.e)
```

#### 44. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L463` → after: `L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L417) · [Before (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L463)

```diff
-   7930: (rr, Lr, tr) => {
+   8146: (UU, oU, yU) => {
```

#### 45. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L465-L466` → after: `L419-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L419-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L419-L420) · [Before (L465-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L465-L466)

```diff
-       c: () => kr,
-       f: () => br
+       d: () => MU,
+       e: () => kU
```

#### 46. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L468-L470` → after: `L422-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L422-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L422-L424) · [Before (L468-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L468-L470)

```diff
-     var pr = tr(7938),
-       sr = tr(4186),
-       Kr = tr(129);
+     var qU = yU(8150),
+       RU = yU(4486),
+       DU = yU(128);
```

#### 47. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L474-L475` → after: `L428-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L428-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L428-L429) · [Before (L474-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L474-L475)

```diff
-       let pr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (tr = navigator.gpu) && void 0 !== tr ? tr : null;
-       const Cr = rr.LO(Lr, (0, sr.shaderPackTextures)());
+       let qU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (yU = navigator.gpu) && void 0 !== yU ? yU : null;
+       const VU = UU.TE(oU, (0, RU.shaderPackTextures)());
```

#### 48. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L480` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L434) · [Before (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L480)

```diff
-           const Lr = await (0, Kr.F)(rr);
+           const oU = await (0, DU.K)(UU);
```

#### 49. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L511` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L465) · [Before (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L511)

```diff
-         return kr ? null : Sr(rr, rr.sA(Lr.flat()), Cr.offInStrict)
+         return MU ? null : ZU(UU, UU.sE(oU.flat()), VU.offInStrict)
```

#### 50. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L526` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/155.js#L480) · [Before (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/155.js#L526)

```diff
-           validation: Kr ? sr : {
+           validation: DU ? RU : {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/156.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/156.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4)

#### 1. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/156.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/156.js#L2)

```diff
- export const ids = [156, 157, 163];
+ export const ids = [156, 162];
```

#### 2. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L4-L59` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/156.js#L4) · [Before (L4-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/156.js#L4-L59)

```diff
-   35727: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       compilePagePack: () => Rr,
-       prefetchCompiler: () => kr,
-       reconcileHint: () => Sr
-     });
-     var pr = tr(7898),
-       sr = tr(7938),
-       Kr = tr(4186),
-       Cr = tr(7930),
-       br = tr(35730);
- 
-     function kr() {
-       (0, pr.loadPageShaderPackCompiler)()
-     }
-     async function Sr() {
- ... (40 more removed lines; see GitHub link above)
+   36215: (UU, oU, yU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L67-L68` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/156.js#L12-L13) · [Before (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/156.js#L67-L68)

```diff
-     var pr = tr(7892),
-       sr = tr(7938);
+     var qU = yU(8111),
+       RU = yU(8150);
```

#### 4. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L77-L78` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/156.js#L22-L23) · [Before (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/156.js#L77-L78)

```diff
-       } = await tr.e(227).then((() => tr(35738)));
-       return (0, pr.g)(Lr[rr])
+       } = await yU.e(230).then((() => yU(36219)));
+       return (0, qU.h)(oU[UU])
```

#### 5. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L93` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/156.js#L38) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/156.js#L93)

```diff
-         return console.error(`Failed to load shader pack preset ${rr.preset}`, pr), rr
+         return console.error(`Failed to load shader pack preset ${UU.preset}`, qU), UU
```

#### 6. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L98` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/156.js#L43) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/156.js#L98)

```diff
-       }(rr, tr) ? rr : await (0, sr.replaceShaderPack)(rr, tr, Lr) ? tr : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), rr)
+       }(UU, yU) ? UU : await (0, RU.replaceShaderPack)(UU, yU, oU) ? yU : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), UU)
```

#### 7. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L101` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/156.js#L46) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/156.js#L101)

```diff
-   7892: (rr, Lr, tr) => {
+   8111: (UU, oU, yU) => {
```

#### 8. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L103-L104` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/156.js#L48-L49) · [Before (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/156.js#L103-L104)

```diff
-       c: () => Sr,
-       g: () => Rr
+       e: () => ZU,
+       h: () => nU
```

#### 9. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L106-L108` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/156.js#L51-L53) · [Before (L106-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/156.js#L106-L108)

```diff
-     var pr = tr(4168),
-       sr = tr(4163),
-       Kr = tr(4721);
+     var qU = yU(4466),
+       RU = yU(4459),
+       DU = yU(5013);
```

#### 10. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L113` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/156.js#L58) · [Before (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/156.js#L113)

```diff
-       const Lr = (0, Kr.s)(rr);
+       const oU = (0, DU.o)(UU);
```

#### 11. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L115` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/156.js#L60) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/156.js#L115)

```diff
-         if (Lr.size > Cr) throw new Kr.b("shaderPack:loadZipTooBig", {
+         if (oU.size > VU) throw new DU.d("shaderPack:loadZipTooBig", {
```

#### 12. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L121` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/156.js#L66) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/156.js#L121)

```diff
-             read: tr => (0, Kr.o)(rr, Lr, tr)
+             read: yU => (0, DU.n)(UU, oU, yU)
```

#### 13. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L126` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/156.js#L71) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/156.js#L126)

```diff
-         path: (0, Kr.l)(rr),
+         path: (0, DU.j)(UU),
```

#### 14. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L153-L154` → after: `L98-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L98-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/156.js#L98-L99) · [Before (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/156.js#L153-L154)

```diff
-       if (0 === tr.length) throw new Kr.b("shaderPack:loadNoManifest");
-       if (tr.length > 1) throw new Kr.b("shaderPack:loadDuplicateManifest");
+       if (0 === yU.length) throw new DU.d("shaderPack:loadNoManifest");
+       if (yU.length > 1) throw new DU.d("shaderPack:loadDuplicateManifest");
```

#### 15. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L157` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/156.js#L102) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/156.js#L157)

```diff
-       if (null === br) throw new Kr.b("shaderPack:loadManifestTooBig", {
+       if (null === kU) throw new DU.d("shaderPack:loadManifestTooBig", {
```

#### 16. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L165` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/156.js#L110) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/156.js#L165)

```diff
-             throw new Kr.b("shaderPack:loadManifestNotJson", {
+             throw new DU.d("shaderPack:loadManifestNotJson", {
```

#### 17. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L171` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/156.js#L116) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/156.js#L171)

```diff
-           if ("object" !== typeof Lr || null === Lr || Array.isArray(Lr)) throw new Kr.b("shaderPack:loadManifestNotObject");
+           if ("object" !== typeof oU || null === oU || Array.isArray(oU)) throw new DU.d("shaderPack:loadManifestNotObject");
```

#### 18. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L179-L180` → after: `L124-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L124-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/156.js#L124-L125) · [Before (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/156.js#L179-L180)

```diff
-           if (void 0 === tr) throw new Kr.b("shaderPack:loadNoApiVersion", {
-             version: String(sr.e)
+           if (void 0 === yU) throw new DU.d("shaderPack:loadNoApiVersion", {
+             version: String(RU.c)
```

#### 19. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L182` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/156.js#L127) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/156.js#L182)

```diff
-           if (!(0, sr.k)(tr)) throw new Kr.b("shaderPack:loadWrongApiVersion", {
+           if (!(0, RU.k)(yU)) throw new DU.d("shaderPack:loadWrongApiVersion", {
```

#### 20. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L184` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/156.js#L129) · [Before (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/156.js#L184)

```diff
-             version: String(sr.e)
+             version: String(RU.c)
```

#### 21. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L186-L189` → after: `L131-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/156.js#L131-L134) · [Before (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/156.js#L186-L189)

```diff
-           if ("string" !== typeof pr || "" === pr.trim()) throw new Kr.b("shaderPack:loadNoName");
-           if (void 0 !== Cr && null !== Cr && "string" !== typeof Cr) throw new Kr.b("shaderPack:loadAuthorNotString");
-           if (void 0 !== br && null !== br && "string" !== typeof br) throw new Kr.b("shaderPack:loadDescriptionNotString");
-           if (void 0 !== kr && "boolean" !== typeof kr) throw new Kr.b("shaderPack:loadKeepCircleShadowsNotBoolean");
+           if ("string" !== typeof qU || "" === qU.trim()) throw new DU.d("shaderPack:loadNoName");
+           if (void 0 !== VU && null !== VU && "string" !== typeof VU) throw new DU.d("shaderPack:loadAuthorNotString");
+           if (void 0 !== kU && null !== kU && "string" !== typeof kU) throw new DU.d("shaderPack:loadDescriptionNotString");
+           if (void 0 !== MU && "boolean" !== typeof MU) throw new DU.d("shaderPack:loadKeepCircleShadowsNotBoolean");
```

#### 22. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L193-L194` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/156.js#L138-L139) · [Before (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/156.js#L193-L194)

```diff
-             author: "string" === typeof Cr ? Cr : null,
-             description: "string" === typeof br && "" !== br.trim() ? br : null,
+             author: "string" === typeof VU ? VU : null,
+             description: "string" === typeof kU && "" !== kU.trim() ? kU : null,
```

#### 23. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L198-L201` → after: `L143-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L143-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/156.js#L143-L146) · [Before (L198-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/156.js#L198-L201)

```diff
-         Rr = Lr.filter((rr => rr.path.toLowerCase().endsWith(".wgsl"))).sort(((rr, Lr) => (0, pr.k)(rr.path, Lr.path)));
-       if (0 === Rr.length) throw new Kr.b("shaderPack:loadNoWgsl");
-       if (Rr.length > pr.b) throw new Kr.b("shaderPack:loadTooManyWgsl", {
-         count: String(pr.b)
+         nU = oU.filter((UU => UU.path.toLowerCase().endsWith(".wgsl"))).sort(((UU, oU) => (0, qU.p)(UU.path, oU.path)));
+       if (0 === nU.length) throw new DU.d("shaderPack:loadNoWgsl");
+       if (nU.length > qU.c) throw new DU.d("shaderPack:loadTooManyWgsl", {
+         count: String(qU.c)
```

#### 24. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L204` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/156.js#L149) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/156.js#L204)

```diff
-       if (Nr) throw new Kr.b("shaderPack:loadDuplicatePath", {
+       if (TU) throw new DU.d("shaderPack:loadDuplicatePath", {
```

#### 25. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L211` → after: `L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/156.js#L156) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/156.js#L211)

```diff
-         if (null === rr) throw new Kr.b("shaderPack:loadSourceTooBig", {
+         if (null === UU) throw new DU.d("shaderPack:loadSourceTooBig", {
```

#### 26. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L231` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/156.js#L176) · [Before (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/156.js#L231)

```diff
-         throw new Kr.b("shaderPack:loadNotUtf8", {
+         throw new DU.d("shaderPack:loadNotUtf8", {
```

#### 27. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L239` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/156.js#L184) · [Before (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/156.js#L239)

```diff
-   7938: (rr, Lr, tr) => {
+   8150: (UU, oU, yU) => {
```

#### 28. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L261-L267` → after: `L206-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L206-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/156.js#L206-L211) · [Before (L261-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/156.js#L261-L267)

```diff
-     var pr = tr(4168),
-       sr = tr(4163),
-       Kr = tr(50),
-       Cr = tr(808),
-       br = tr(4178),
-       kr = tr(4186),
-       Sr = tr(806);
+     var qU = yU(4466),
+       RU = yU(4459),
+       DU = yU(38),
+       VU = yU(880),
+       kU = yU(4477),
+       MU = yU(4486);
```

#### 29. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L275` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/156.js#L219) · [Before (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/156.js#L275)

```diff
-         files: (0, pr.t)(rr.files),
+         files: (0, qU.A)(UU.files),
```

#### 30. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L299-L309` → after: `L243-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L243-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/156.js#L243-L250) · [Before (L299-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/156.js#L299-L309)

```diff
-         return tr && (0, Sr.q)(), tr && void 0 === rr.preset && await Kr.e.removeItem(Nr), tr
-       }))
-     }
- 
-     function vr(rr, Lr) {
-       return er((async () => {
-         const tr = await (0, br.h)(!0);
-         if (null !== tr && void 0 === tr.preset && !await Kr.e.setItem(Nr, tr)) return !1;
-         if (null === rr) return await fr(), !0;
-         const pr = await lr(rr, Lr);
-         return pr && (0, Sr.q)(), pr
+         return yU && void 0 === UU.preset && await DU.h.removeItem(nU), yU
+       }))
+     }
+ 
+     function wU(UU, oU) {
+       return mU((async () => {
+         const yU = await (0, kU.c)(!0);
+         return !(null !== yU && void 0 === yU.preset && !await DU.h.setItem(nU, yU)) && (null === UU ? (await aU(), !0) : rU(UU, oU))
```

#### 31. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L316-L317` → after: `L257-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/156.js#L257-L258) · [Before (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/156.js#L316-L317)

```diff
-         const tr = null !== (Lr = await Kr.e.getItem(Nr)) && void 0 !== Lr ? Lr : null;
-         return null !== tr && await lr(tr, rr) ? (await Kr.e.removeItem(Nr), (0, Sr.q)(), tr) : null
+         const yU = null !== (oU = await DU.h.getItem(nU)) && void 0 !== oU ? oU : null;
+         return null !== yU && await rU(yU, UU) ? (await DU.h.removeItem(nU), yU) : null
```

#### 32. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L322-L332` → after: `L263-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L263-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/156.js#L263-L273) · [Before (L322-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/156.js#L322-L332)

```diff
-       return null !== (rr = await Kr.e.getItem(Nr)) && void 0 !== rr ? rr : null
-     }
- 
-     function jr() {
-       return er((async () => {
-         await Kr.e.removeItem(Nr)
-       }))
-     }
- 
-     function gr(rr, Lr) {
-       return er((async () => null === await (0, br.h)(!0) && lr(rr, Lr)))
+       return null !== (UU = await DU.h.getItem(nU)) && void 0 !== UU ? UU : null
+     }
+ 
+     function eU() {
+       return mU((async () => {
+         await DU.h.removeItem(nU)
+       }))
+     }
+ 
+     function lU(UU, oU) {
+       return mU((async () => null === await (0, kU.c)(!0) && rU(UU, oU)))
```

#### 33. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L336` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/156.js#L277) · [Before (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/156.js#L336)

```diff
-       return er((async () => JSON.stringify(await (0, br.h)()) === JSON.stringify(rr) && (null === Lr ? (await fr(), !0) : lr(Lr, tr))))
+       return mU((async () => JSON.stringify(await (0, kU.c)()) === JSON.stringify(UU) && (null === oU ? (await aU(), !0) : rU(oU, yU))))
```

#### 34. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L339` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/156.js#L280) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/156.js#L339)

```diff
-       const tr = await Kr.e.setItem(br.e, rr);
+       const yU = await DU.h.setItem(kU.b, UU);
```

#### 35. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L343` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/156.js#L284) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/156.js#L343)

```diff
-       await Kr.e.removeItem(br.e), Kr.h.removeItem(Cr.d)
+       await DU.h.removeItem(kU.b), DU.k.removeItem(VU.e)
```

#### 36. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L385-L389` → after: `L326-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L326-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/156.js#L326-L330) · [Before (L385-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/156.js#L385-L389)

```diff
-       Kr.l.setItem(Rr, performance.timeOrigin)
-     }
- 
-     function Fr() {
-       return Kr.l.getItem(Rr) === performance.timeOrigin
+       DU.n.setItem(ZU, performance.timeOrigin)
+     }
+ 
+     function QU() {
+       return DU.n.getItem(ZU) === performance.timeOrigin
```

#### 37. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L397` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/156.js#L338) · [Before (L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/156.js#L397)

```diff
-       return yr ??= rr.HO((0, kr.shaderPackTextures)()), yr
+       return TU ??= UU.pE((0, MU.shaderPackTextures)()), TU
```

#### 38. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L407-L499` → after: `L348-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L348-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/156.js#L348-L359) · [Before (L407-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/156.js#L407-L499)

```diff
-         Wr(await (0, br.h)(!0), rr)
-       }))
-     }
- 
-     function Jr() {
-       return er((async () => {
-         Kr.h.removeItem(Cr.d)
-       }))
-     }
- 
-     function Wr(rr, Lr) {
-       Hr(rr, Lr) ? Kr.h.setItem(Cr.d, !0) : Kr.h.removeItem(Cr.d)
-     }
-   },
-   7930: (rr, Lr, tr) => {
-     tr.d(Lr, {
- ... (77 more removed lines; see GitHub link above)
+         zU(await (0, kU.c)(!0), UU)
+       }))
+     }
+ 
+     function NU() {
+       return mU((async () => {
+         DU.k.removeItem(VU.e)
+       }))
+     }
+ 
+     function zU(UU, oU) {
+       JU(UU, oU) ? DU.k.setItem(VU.e, !0) : DU.k.removeItem(VU.e)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/157.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/157.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076)

#### 1. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/157.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/157.js#L2)

```diff
- export const ids = [157, 163];
+ export const ids = [157];
```

#### 2. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/157.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/157.js#L4)

```diff
-   35730: (rr, Lr, tr) => {
+   8114: (UU, oU, yU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/157.js#L6) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/157.js#L6-L10)

```diff
-       SHADER_PACK_PRESETS: () => Kr,
-       isShaderPackPreset: () => Cr,
-       loadShaderPackPreset: () => br,
-       toStoredPreset: () => kr,
-       withCurrentPreset: () => Sr
+       loadPageShaderPackCompiler: () => po
```

#### 4. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12-L17` → after: `L8-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/157.js#L8-L396) · [Before (L12-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/157.js#L12-L17)

```diff
-     var pr = tr(7892),
-       sr = tr(7938);
-     const Kr = ["low", "high", "ultra"];
- 
-     function Cr(rr) {
-       return Kr.includes(rr)
+     var qU = {};
+     yU.r(qU), yU.d(qU, {
+       GVU: () => RU,
+       TE: () => DU,
+       default: () => dU,
+       YVU: () => VU,
+       QVU: () => kU,
+       initSync: () => SU,
+       BT: () => MU,
+       sE: () => ZU,
+       AVU: () => nU,
+       HVU: () => TU,
+       pY: () => hU,
+       bVU: () => PU,
+       pE: () => pU,
+       xVU: () => mU
+ ... (373 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L21-L26` → after: `L406-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L406-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/157.js#L406-L673) · [Before (L21-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/157.js#L21-L26)

```diff
-         PRESET_SOURCES: Lr
-       } = await tr.e(227).then((() => tr(35738)));
-       return (0, pr.g)(Lr[rr])
-     }
- 
-     function kr(rr, Lr, tr) {
+         instance: yU,
+         module: qU
+       } = await async function(UU, oU) {
+         if ("function" === typeof Response && UU instanceof Response) {
+           if (!UU.ok) throw new Error(`failed to fetch Wasm: ${UU.status} ${UU.statusText} fetching '${UU.url}'`);
+           if ("function" === typeof WebAssembly.instantiateStreaming) try {
+             return await WebAssembly.instantiateStreaming(UU, oU)
+           } catch (yU) {
+             if (! function(UU) {
+                 switch (UU) {
+                   case "basic":
+                   case "cors":
+                   case "default":
+                     return !0
+                 }
+                 return !1
+ ... (252 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L28-L43` → after: `L675-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L675-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/157.js#L675-L742) · [Before (L28-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/157.js#L28-L43)

```diff
-         ...(0, sr.toStoredShaderPack)(rr, Lr),
-         preset: tr
-       }
-     }
-     async function Sr(rr, Lr) {
-       if (!Cr(rr.preset)) return rr;
-       let tr;
-       try {
-         tr = kr(await br(rr.preset), null, rr.preset)
-       } catch (pr) {
-         return console.error(`Failed to load shader pack preset ${rr.preset}`, pr), rr
-       }
-       return function(rr, Lr) {
-         const tr = Object.keys(rr.files);
-         return JSON.stringify(rr.manifest) === JSON.stringify(Lr.manifest) && tr.length === Object.keys(Lr.files).length && tr.every((tr => Object.hasOwn(Lr.files, tr) && rr.files[tr] === Lr.files[tr]))
-       }(rr, tr) ? rr : await (0, sr.replaceShaderPack)(rr, tr, Lr) ? tr : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), rr)
+         strict: UU >= oU,
+         program: qU.c[UU % oU]
+       }
+     }
+ 
+     function aU(UU) {
+       return Number(UU.strict) * qU.c.length + qU.c.indexOf(UU.program)
+     }
+ 
+     function OU(UU) {
+       return "" === UU ? [] : UU.split(" ")
+     }
+ 
+     function JU(UU) {
+       if (null === UU) return 0;
+       if (UU === qU.j) return pU;
+ ... (52 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L46` → after: `L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/157.js#L745) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/157.js#L46)

```diff
-   7892: (rr, Lr, tr) => {
+   8139: (UU, oU, yU) => {
```

#### 8. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L49` → after: `L748-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L748-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/157.js#L748-L754) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/157.js#L49)

```diff
-       g: () => Rr
+       f: () => DU,
+       g: () => VU,
+       j: () => RU,
+       k: () => ZU,
+       o: () => nU,
+       q: () => kU,
+       s: () => MU
```

#### 9. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L51-L61` → after: `L756-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L756-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/157.js#L756-L766) · [Before (L51-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/157.js#L51-L61)

```diff
-     var pr = tr(4168),
-       sr = tr(4163),
-       Kr = tr(4721);
-     const Cr = 33554432,
-       br = 1024,
-       kr = 65536;
-     async function Sr(rr) {
-       const Lr = (0, Kr.s)(rr);
-       if (Lr) {
-         if (Lr.size > Cr) throw new Kr.b("shaderPack:loadZipTooBig", {
-           megabytes: String(Cr / 1048576)
+     const qU = ["terrain", "liquid", "model", "sky"],
+       RU = "bloxdSkyLight",
+       DU = "bloxdSky",
+       VU = "bloxdDefaultSkyLight";
+ 
+     function kU() {
+       const UU = [];
+       for (const oU of [!1, !0])
+         for (const yU of qU) UU.push({
+           strict: oU,
+           program: yU
```

#### 10. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L63-L363` → after: `L768-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L768-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/157.js#L768-L780) · [Before (L63-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/157.js#L63-L363)

```diff
-         return async function(rr) {
-           return Nr((0, Kr.i)(rr, br).map((Lr => ({
-             path: Lr.path,
-             read: tr => (0, Kr.o)(rr, Lr, tr)
-           }))))
-         }(new Uint8Array(await Lr.arrayBuffer()))
-       }
-       return Nr(rr.map((rr => ({
-         path: (0, Kr.l)(rr),
-         read: Lr => async function(rr, Lr) {
-           return rr.size > Lr ? null : new Uint8Array(await rr.arrayBuffer())
-         }(rr, Lr)
-       }))))
-     }
-     async function Rr(rr) {
-       return Nr(Object.keys(rr).map((Lr => {
- ... (285 more removed lines; see GitHub link above)
+       return UU
+     }
+ 
+     function MU(UU) {
+       return `${UU.strict?"strict":"allow"}.${UU.program}`
+     }
+ 
+     function ZU(UU) {
+       return !UU.hooks.vertex && !UU.hooks.surface && !UU.hooks.light
+     }
+ 
+     function nU(UU, oU) {
+       return "off" !== oU && (null === UU || UU.some((UU => UU.key.strict === ("strict" === oU) && !ZU(UU))))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/158.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/158.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056)

#### 1. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L4-L6` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/158.js#L4-L11) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/158.js#L4-L6)

```diff
-   7898: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       loadPageShaderPackCompiler: () => BL
+   38636: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => fU,
+       f: () => qo,
+       h: () => WU,
+       j: () => oo,
+       k: () => cU,
+       n: () => iU
```

#### 2. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L8-L24` → after: `L13-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L13-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/158.js#L13-L53) · [Before (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/158.js#L8-L24)

```diff
-     var pr = {};
-     tr.r(pr), tr.d(pr, {
-       PKr: () => sr,
-       LO: () => Kr,
-       default: () => Mr,
-       oKr: () => Cr,
-       OKr: () => br,
-       initSync: () => Xr,
-       IS: () => kr,
-       sA: () => Sr,
-       AKr: () => Rr,
-       dKr: () => Nr,
-       VY: () => yr,
-       IKr: () => qr,
-       HO: () => Br,
-       XKr: () => ar
- ... (1 more removed lines; see GitHub link above)
+     var qU = yU(2814),
+       RU = yU(2829),
+       DU = yU(8121),
+       VU = yU(6163),
+       kU = yU(2820),
+       MU = yU(2817);
+     const ZU = "bloxd-wasmDownloaded",
+       nU = 12;
+ 
+     function TU(UU) {
+       return UU.pathname.slice(UU.pathname.lastIndexOf("/") + 1)
+     }
+ 
+     function hU() {
+       try {
+         if ("undefined" === typeof localStorage) return null;
+ ... (25 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L26-L39` → after: `L55-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L55-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/158.js#L55-L80) · [Before (L26-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/158.js#L26-L39)

```diff
-       static __wrap(rr) {
-         const Lr = Object.create(sr.prototype);
-         return Lr.__wbg_ptr = rr, Zr.register(Lr, Lr.__wbg_ptr, Lr), Lr
-       }
-       __destroy_into_raw() {
-         const rr = this.__wbg_ptr;
-         return this.__wbg_ptr = 0, Zr.unregister(this), rr
-       }
-       free() {
-         const rr = this.__destroy_into_raw();
-         Ar.FzpS(rr, 0)
-       }
-       get MKr() {
-         let rr, Lr;
+       worker = null;
+       failed = !1;
+       constructor() {
+         if (sU()) try {
+           this.worker = OU(), PU(wU, this.worker, ["error", () => {
+             this.failed = !0
+           }])
+         } catch {
+           this.stop()
+         }
+       }
+       take() {
+         const UU = this.worker;
+         if (this.worker = null, null !== UU && this.failed) throw PU(CU, UU, []), new Error("it did not run");
+         return UU
+       }
+ ... (10 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L41-L58` → after: `L82-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L82-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/158.js#L82-L162) · [Before (L41-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/158.js#L41-L58)

```diff
-           const tr = Ar.W1Yk(this.__wbg_ptr);
-           return rr = tr[0], Lr = tr[1], cr(tr[0], tr[1])
-         } finally {
-           Ar.tySo(rr, Lr, 1)
-         }
-       }
-       get features() {
-         const rr = Ar.rKHC(this.__wbg_ptr);
-         var Lr = wr(rr[0], rr[1]);
-         return Ar.tySo(rr[0], 4 * rr[1], 4), Lr
-       }
-       get hooks() {
-         const rr = Ar.rtdV(this.__wbg_ptr);
-         var Lr = xr(rr[0], rr[1]).slice();
-         return Ar.tySo(rr[0], 1 * rr[1], 1), Lr
-       }
- ... (2 more removed lines; see GitHub link above)
+           this.worker = DU?.take() ?? OU()
+         } catch (ZU) {
+           throw lU = !0, new Error(`The zstd decoder's worker did not start: ${(0,kU.d)(ZU)}`)
+         }
+         const VU = this.worker;
+         this.decoded = (0, RU.j)(((oU, RU) => {
+           this.reject = RU;
+           const DU = (UU, oU) => {
+             PU(wU, VU, [UU, oU])
+           };
+           DU("message", (UU => {
+             qU();
+             try {
+               const qU = PU(KU, UU, []);
+               if (!0 === qU) oU();
+               else {
+ ... (65 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L60-L75` → after: `L164-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L164-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/158.js#L164-L213) · [Before (L60-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/158.js#L60-L75)

```diff
-           const Sr = Ar.PYSR(this.__wbg_ptr, rr, Lr, tr, vr(pr), vr(sr));
-           var br = Sr[0],
-             kr = Sr[1];
-           if (Sr[3]) throw br = 0, kr = 0, Dr(Sr[2]);
-           return Kr = br, Cr = kr, cr(br, kr)
-         } finally {
-           Ar.tySo(Kr, Cr, 1)
-         }
-       }
-       get moduleCodes() {
-         const rr = Ar.TraS(this.__wbg_ptr);
-         var Lr = wr(rr[0], rr[1]);
-         return Ar.tySo(rr[0], 4 * rr[1], 4), Lr
-       }
-       get hKr() {
-         let rr, Lr;
+           return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== AU && (0, VU.k)(YU, "Response", !0) && (0, VU.k)(QU, "ReadableStream", !0) && (0, VU.k)(AU.enqueue, "enqueue") && (0, VU.k)(AU.close, "close") && (0, VU.k)(AU.e … [truncated]
+         } catch {
+           return !1
+         }
+       }();
+     async function bU(UU, oU, yU, qU, DU, VU, ZU) {
+       const nU = new GU(oU),
+         {
+           controller: TU,
+           compiled: hU
+         } = function(UU) {
+           try {
+             let UU;
+             const oU = new QU({
+                 __proto__: null,
+                 start(oU) {
+ ... (34 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L77-L141` → after: `L215-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L215-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/158.js#L215-L218) · [Before (L77-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/158.js#L77-L141)

```diff
-           const tr = Ar.vBvh(this.__wbg_ptr);
-           return rr = tr[0], Lr = tr[1], cr(tr[0], tr[1])
-         } finally {
-           Ar.tySo(rr, Lr, 1)
-         }
-       }
-       get reads() {
-         const rr = Ar.Tv8c(this.__wbg_ptr);
-         var Lr = wr(rr[0], rr[1]);
-         return Ar.tySo(rr[0], 4 * rr[1], 4), Lr
-       }
-       get validationModuleCodes() {
-         const rr = Ar.mj54(this.__wbg_ptr);
-         var Lr = wr(rr[0], rr[1]);
-         return Ar.tySo(rr[0], 4 * rr[1], 4), Lr
-       }
- ... (49 more removed lines; see GitHub link above)
+           JU(PU, TU, [new MU.q(nU, wU, qU)])
+         } catch {}
+         wU += qU
+       };
```

#### 7. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L144-L161` → after: `L221-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L221-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/158.js#L221-L358) · [Before (L144-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/158.js#L144-L161)

```diff
-         const Sr = nr(rr, Ar.EVy2),
-           Rr = dr,
-           Nr = ir(Lr, Ar.EVy2),
-           yr = dr,
-           qr = nr(tr, Ar.EVy2),
-           Br = dr,
-           ar = ir(pr, Ar.EVy2),
-           er = dr,
-           Zr = function(rr, Lr) {
-             const tr = Lr(1 * rr.length, 1) >>> 0;
-             return Hr().set(rr, tr / 1), dr = rr.length, tr
-           }(sr, Ar.EVy2),
-           vr = dr,
-           wr = Ar.ItO0(Sr, Rr, Nr, yr, qr, Br, ar, er, Zr, vr);
-         var br = wr[0],
-           kr = wr[1];
- ... (2 more removed lines; see GitHub link above)
+         FU = new aU(UU, oU, KU, qU, ZU)
+       } catch (OU) {
+         throw CU(OU), OU
+       }
+       const lU = UU => {
+         FU.fail(UU), void 0 !== eU && xU(eU)
+       };
+       let sU = !1;
+       yU.addEventListener("abort", (() => {
+         sU && FU.markWorkerFailed(), lU(new Error(`${UU} stalled`))
+       }), {
+         once: !0
+       }), (0, RU.z)(hU, (() => {}), lU);
+       try {
+         let VU;
+         try {
+ ... (122 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L163-L201` → after: `L360-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L360-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/158.js#L360-L363) · [Before (L163-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/158.js#L163-L201)

```diff
-         Ar.tySo(Kr, Cr, 1)
-       }
-     }
- 
-     function Rr() {
-       let rr, Lr;
-       try {
-         const tr = Ar.iYnJ();
-         return rr = tr[0], Lr = tr[1], cr(tr[0], tr[1])
-       } finally {
-         Ar.tySo(rr, Lr, 1)
-       }
-     }
- 
-     function Nr(rr) {
-       let Lr, tr;
- ... (23 more removed lines; see GitHub link above)
+         DU?.stop()
+       }
+       var ZU;
+       return null !== VU ? LU(VU, "cold-worker") : LU(await IU(UU, oU, yU), "cold-wasm")
```

#### 9. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L237-L240` → after: `L369-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L369-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/158.js#L369-L502) · [Before (L237-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/158.js#L237-L240)

```diff
-         bZMf: {
-           __proto__: null,
-           TAhm: function(rr, Lr) {
-             return vr(Error(cr(rr, Lr)))
+         module: UU,
+         path: oU
+       }
+     }
+ 
+     function IU(UU, oU, yU) {
+       return void 0 === tU(UU.name) ? (0, MU.M)(UU.url(), oU, yU) : (0, MU.M)(UU.url(), oU, {
+         ...yU,
+         hideThen: !0,
+         onDownloaded: () => {
+           ! function(UU) {
+             const oU = hU();
+             if (null === oU) return;
+             const yU = TU(UU),
+               qU = oU.filter((UU => UU !== yU));
+             qU.push(yU);
+ ... (118 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L242-L313` → after: `L504-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L504-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/158.js#L504-L523) · [Before (L242-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/158.js#L242-L313)

```diff
-           y0cE: function(rr) {
-             return null === Er(rr)
-           },
-           DcdS: function(rr) {
-             return "string" === typeof Er(rr)
-           },
-           TetD: function(rr, Lr) {
-             const tr = Er(Lr),
-               pr = "string" === typeof tr ? tr : void 0;
-             var sr, Kr = void 0 === (sr = pr) || null === sr ? 0 : function(rr, Lr, tr) {
-                 if (void 0 === tr) {
-                   const tr = Pr.encode(rr),
-                     pr = Lr(tr.length, 1) >>> 0;
-                   return Hr().subarray(pr, pr + tr.length).set(tr), dr = tr.length, pr
-                 }
-                 let pr = rr.length,
- ... (56 more removed lines; see GitHub link above)
+           kU = () => {
+             (0, RU.z)(Ro(UU), (UU => {
+               let {
+                 module: oU,
+                 path: yU
+               } = UU;
+               VU(oU, yU)
+             }), DU)
+           };
+         void 0 === qU ? kU() : (0, RU.z)(qU.compiled, (UU => {
+           VU(UU, "ahead")
+         }), kU)
+       }))
+     }
+     async function qo(UU, oU) {
+       const {
+ ... (4 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L316-L370` → after: `L526-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L526-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/158.js#L526-L533) · [Before (L316-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/158.js#L316-L370)

```diff
- 
-     function xr(rr, Lr) {
-       return rr >>>= 0, Hr().subarray(rr / 1, rr / 1 + Lr)
-     }
-     let jr = null;
- 
-     function gr() {
-       return null !== jr && jr.buffer === Ar.memory.buffer || (jr = new DataView(Ar.memory.buffer)), jr
-     }
- 
-     function cr(rr, Lr) {
-       return function(rr, Lr) {
-         Wr += Lr, Wr >= Jr && (Tr = new TextDecoder("utf-8", {
-           ignoreBOM: !0,
-           fatal: !0
-         }), Tr.decode(), Wr = Lr);
- ... (39 more removed lines; see GitHub link above)
+     async function Ro(UU) {
+       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       return await gU(UU, (0, DU.d)(UU.name), oU)
+     }
+   },
+   8121: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => VU
```

#### 12. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L372-L606` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/158.js#L535) · [Before (L372-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/158.js#L372-L606)

```diff
-     Tr.decode();
-     const Jr = 2146435072;
-     let Wr = 0;
-     const Pr = new TextEncoder;
-     "encodeInto" in Pr || (Pr.encodeInto = function(rr, Lr) {
-       const tr = Pr.encode(rr);
-       return Lr.set(tr), {
-         read: rr.length,
-         written: tr.length
-       }
-     });
-     let or, Or, Ar, dr = 0;
- 
-     function Ir(rr, Lr) {
-       return Or = rr, Ar = rr.exports, or = Lr, jr = null, lr = null, fr = null, ur = null, Ar.HWas(), Ar
-     }
- ... (219 more removed lines; see GitHub link above)
+     var qU = yU(2817);
```

#### 13. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L608-L619` → after: `L537-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L537-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/158.js#L537-L548) · [Before (L608-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/158.js#L608-L619)

```diff
-       bloxd_wasm: () => "7eec61b849b3e3608a92ad2f134f535ca661b6b6f7c410702eb8327cb55d00ab",
-       bloxd_wasm_client: () => "438896046f53e6010ca75893647aaf183980c3be16ca18e37ec1dee89a100d3f",
-       bloxd_wasm_workers: () => "e85e7c87cd2d2abc4105a7d40d706d672ac6445122e02a98e7728bb118b756ec",
-       bloxd_wasm_models: () => "c05c4a11e9c8f1378622e1fa5e8a38f37c5f3cdebcaea05b6597ee4c035fb308",
-       bloxd_wasm_webgpu: () => "6ed04059fc460db364c33b6149923851080049fce628eb76233af392f89cdb8f",
-       bloxd_wasm_webgl: () => "54708c9c614631c5c1602f4d421fcea88237ba57df7e664ce3644b71c18d7cac",
-       bloxd_wasm_webgl1: () => "4265a117e891996e8695f9d077bb35b9c5492e22c6a7c4b42df5d89d01a17228",
-       bloxd_wasm_replay: () => "72935ce39cc195137e17f791b46638466720a8ac6381002fa6e8151aa1beaed0",
-       bloxd_wasm_recorder: () => "af9e9bb64e7af4b0c4793570369c00d088affa6790c320e970be99e3c9bef353",
-       bloxd_wasm_anim: () => "22d00eea6e019556785b43f4aca3f5f18af90ab00b280f0d1d9a4a1492c110f5",
-       bloxd_wasm_textures: () => "7aa2794a84919f195944e7e90040b18c045b046a47d0eddf950545e65ad6d306",
-       bloxd_wasm_shader_pack: () => "c3ecb569ab369e2bbe27569e4a7d5e2243a3e75a488347fba7ab82a926a27f7e"
+       bloxd_wasm: () => "82ebb9bd2bac0b55b10c3e048620639b3bd4469d95f7969eabd3e44ff91de2b3",
+       bloxd_wasm_client: () => "056967e16b10f070abd0079efa0350edf324c5336f7dcf0b26c0882a9b65d460",
+       bloxd_wasm_workers: () => "01e10eb318ab64e9a2b41ff4abd314d87b4ec47bae5418812a3a8a5c72575567",
+       bloxd_wasm_models: () => "6407ed0412f1cbf50b2abd667d2e13c825a004366e8bd4f22b6158aac02815b9",
+       bloxd_wasm_webgpu: () => "0bdc9ac733e80fc97bb5f0047a796a55164f7321fb5f8337424c8a3ab2edc602",
+       bloxd_wasm_webgl: () => "7409625b4f379e5cc17f5136bd39b25190635bd4a798bc8126888ce151b46748",
+       bloxd_wasm_webgl1: () => "103500be8cac0e57c96c18fea2b97822538b70ae0b8c88e543912004e53f915d",
+       bloxd_wasm_replay: () => "dcf096c2c413f1e85cdb4a10fb1b6a7dbd4a4acfc43cf99ba34f372331545639",
+       bloxd_wasm_recorder: () => "10d910446213292b91b2b0c1f8b9aef0320e51412f0e7a7d87e99b3b75a0e0f0",
+       bloxd_wasm_anim: () => "539886d4ec31b905c1e38e4299a8d168d10bac35419bf212bf6a1cdaa7f6f576",
+       bloxd_wasm_textures: () => "2c756176138a9c595927ec5d41fa18edeaaa259f31d9717dc04f6b3a064915e1",
+       bloxd_wasm_shader_pack: () => "3fdad93dc331cb8f1db7b94eedc921067064c7d2afb29dc53c84e3880a1e668c"
```

#### 14. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L621` → after: `L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/158.js#L550) · [Before (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/158.js#L621)

```diff
-     var Kr = tr(5943);
+     var DU = yU(6163);
```

#### 15. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L627` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/158.js#L556) · [Before (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/158.js#L627)

```diff
-         onMismatch: Kr.C
+         onMismatch: DU.D
```

#### 16. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L629-L780` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/158.js#L558) · [Before (L629-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/158.js#L629-L780)

```diff
-       throw new pr.g(`${rr} has no release digest, so this build refuses it`)
-     }
-   },
-   7922: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => Hr,
-       c: () => Er,
-       f: () => lr,
-       i: () => cr
-     });
-     var pr = tr(7927);
-     const sr = 8,
-       Kr = 3,
-       Cr = 1,
-       br = 2,
-       kr = 4,
- ... (136 more removed lines; see GitHub link above)
+       throw new qU.k(`${UU} has no release digest, so this build refuses it`)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/159.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/159.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb)

#### 1. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L4` → after: `L4-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L4-L57) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L4)

```diff
-   38103: (rr, Lr, tr) => {
+   36256: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => kU,
+       g: () => VU
+     });
+     var qU = yU(295),
+       RU = yU(138),
+       DU = yU(36258);
+ 
+     function VU() {
+       var UU, oU, yU;
+       return null !== (UU = (0, qU.m)(null !== (oU = null === (yU = (0, RU.k)()) || void 0 === yU ? void 0 : yU.renderer) && void 0 !== oU ? oU : null, (0, RU.h)())) && void 0 !== UU ? UU : "unknown"
+     }
+ 
+     function kU(UU, oU, yU, qU, RU) {
+       const VU = null === oU ? "untimed" : `${Math.round(oU)} ms`;
+ ... (38 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L10-L11` → after: `L213-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L213-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L213-L218) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L10-L11)

```diff
-       m: () => Vr,
-       p: () => zr
+       k: () => Ko,
+       o: () => ro,
+       r: () => mo,
+       u: () => so,
+       w: () => eo,
+       x: () => Yo
```

#### 3. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L13-L20` → after: `L220-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L220-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L220-L250) · [Before (L13-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L13-L20)

```diff
-     var pr = tr(2622),
-       sr = tr(2636),
-       Kr = tr(7907),
-       Cr = tr(5943),
-       br = tr(2629),
-       kr = tr(2627);
-     const Sr = "bloxd-wasmDownloaded",
-       Rr = 12;
+     var qU = yU(390),
+       RU = yU(286),
+       DU = yU(295),
+       VU = yU(21),
+       kU = yU(4308),
+       MU = yU(811),
+       ZU = yU(5883),
+       nU = yU(4441),
+       TU = yU(4470),
+       hU = yU(99),
+       PU = yU(142),
+       pU = yU(384),
+       mU = yU(38),
+       CU = yU(376),
+       wU = yU(128),
+       KU = yU(757),
+ ... (15 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L23` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L253) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L23)

```diff
-       return rr.pathname.slice(rr.pathname.lastIndexOf("/") + 1)
+       return UU.includes("Web page caused context loss and was blocked")
```

#### 5. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L28-L30` → after: `L263-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L263-L264) · [Before (L28-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L28-L30)

```diff
-         if ("undefined" === typeof localStorage) return null;
-         const rr = JSON.parse(localStorage.getItem(Sr) ?? "[]");
-         return Array.isArray(rr) ? rr.filter((rr => "string" === typeof rr)) : []
+         var yU, qU;
+         null === (yU = UU.getContext("webgl")) || void 0 === yU || null === (qU = yU.getExtension("WEBGL_lose_context")) || void 0 === qU || qU.loseContext()
```

#### 6. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L32` → after: `L266-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L266-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L266-L286) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L32)

```diff
-         return console.warn("Bloxd wasm: the record of downloaded modules could not be read: asking the HTTP cache for none", rr), null
+         return String(RU)
+       }
+       return oU
+     }
+ 
+     function vU(UU) {
+       let oU;
+       try {
+         oU = UU.getContext("webgl", {
+           powerPreference: lU.b
+         })
+       } catch {
+         oU = null
+       }
+       if (null === oU) return null;
+       let yU = null;
+ ... (5 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L35-L42` → after: `L308-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L308-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L308-L310) · [Before (L35-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L35-L42)

```diff
-     const qr = Reflect.apply,
-       Br = "undefined" === typeof Worker ? void 0 : Worker,
-       ar = Br?.prototype.postMessage,
-       er = Br?.prototype.terminate,
-       Zr = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
-       vr = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
-       wr = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
-       xr = function() {
+ 
+     function uU(UU) {
+       return function(UU) {
```

#### 8. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L44` → after: `L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L312) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L44)

```diff
-           return (0, Cr.j)(Br, "Worker", !0) && (0, Cr.j)(ar, "postMessage") && (0, Cr.j)(er, "terminate") && (0, Cr.j)(wr, "buffer") && void 0 !== Zr && void 0 !== vr
+           return UU()
```

#### 9. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L46` → after: `L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L314) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L46)

```diff
-           return !1
+           return null
```

#### 10. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L48-L49` → after: `L316-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L316-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L316-L321) · [Before (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L48-L49)

```diff
-       }();
-     let jr = !1;
+       }((() => {
+         var oU, yU, qU, VU;
+         const kU = null !== (oU = null === (yU = UU.info) || void 0 === yU ? void 0 : yU.vendor) && void 0 !== oU ? oU : "";
+         return "windows" === (0, hU.getOperatingSystem)() && "" !== kU && "intel" !== (0, hU.normaliseGpuVendor)(kU) ? null : ((0, hU.seedGpuVendor)(kU), (0, FU.c)() ? "webgl_default" : dU((0, RU.g)(), (0, DU.h)(kU, null !== (qU = null === (VU = UU.info) || void 0 === VU ? void 0 … [truncated]
+       }))
+     }
```

#### 11. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L52` → after: `L324-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L324-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L324-L400) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L52)

```diff
-       return xr && !jr
+       var UU;
+       return {
+         gpu: null !== (UU = navigator.gpu) && void 0 !== UU ? UU : null,
+         webgl2: QU.e,
+         webgl1: () => function(UU) {
+           let oU, yU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aU.d;
+           try {
+             oU = UU.getContext("webgl")
+           } catch {
+             oU = null
+           }
+           if (null === oU) return [bU];
+           const qU = [];
+           try {
+             for (const RU of yU.extensions) null === oU.getExtension(RU) && qU.push(RU);
+             for (const [RU, DU] of Object.entries(yU.limits)) {
+ ... (61 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L54-L61` → after: `L402-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L402-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L402-L461) · [Before (L54-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L54-L61)

```diff
-     class cr {
-       worker = null;
-       failed = !1;
-       constructor() {
-         if (gr()) try {
-           this.worker = fr(), qr(Zr, this.worker, ["error", () => {
-             this.failed = !0
-           }])
+ 
+     function EU() {
+       let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       if ((0, kU.n)("render") && "webgl1" === (0, kU.k)("renderer")) return "webgl1";
+       const oU = [() => new URLSearchParams(window.location.search).get(nU.d), () => mU.k.getItem(nU.e), () => {
+         const oU = localStorage.getItem(HU);
+         return null !== oU && UU && localStorage.removeItem(HU), "1" === oU ? "webgl2" : null
+       }];
+       for (const yU of oU) {
+         let UU = null;
+         try {
+           UU = cU(yU())
+         } catch {}
+         if (null !== UU) return UU
+       }
+       return null
+ ... (44 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L63` → after: `L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L463) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L63)

```diff
-           this.stop()
+           return VU("adapter_error")
```

#### 14. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L66-L69` → after: `L507-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L507-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L507-L727) · [Before (L66-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L66-L69)

```diff
-       take() {
-         const rr = this.worker;
-         if (this.worker = null, null !== rr && this.failed) throw qr(er, rr, []), new Error("it did not run");
-         return rr
+     }
+ 
+     function Uo(UU, oU) {
+       let {
+         source: yU,
+         asked: qU
+       } = oU;
+       return qU || "default" === yU ? (0, YU.i)(qU, UU.defaultCompatibility) : void 0
+     }
+ 
+     function oo(UU) {
+       const oU = UU.override(),
+         yU = UU.webGpuSetting(),
+         qU = null === oU && !0 !== yU && UU.Jp(),
+         RU = null !== oU || null !== yU || qU ? null : UU.claimed(),
+         DU = null !== oU ? "override" : !0 === yU ? "setting" : qU ? "pack" : !1 === yU ? "setting" : null !== RU ? "claim" : "default",
+ ... (205 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L71-L73` → after: `L729-L3790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L729-L3790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L729-L3790) · [Before (L71-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L71-L73)

```diff
-       stop() {
-         const rr = this.worker;
-         this.worker = null, null !== rr && qr(er, rr, [])
+     }
+ 
+     function Ao(UU) {
+       try {
+         UU.free()
+       } catch {}
+     }
+   },
+   39021: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => qU
+     });
+     const qU = {
+       destroy_stage_0: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAK0lEQVQYlWP8//8/IwMewIRPknQFjIyM/wmaYGdn9w9FE7IjYSagiFHsCwCM7A/Ccc+NjAAAAABJRU5ErkJggg==",
+       destroy_stage_1: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAQklEQVQYlYWPMQ4AIAgDOeO7+v9XWScMOGinpjmgYJt4aKQB/ASqKtwASeuGZxrbAEhyRJxe1JJ1debtRIZt6PfmBqYNG36KBWHbAAAAAElFTkSuQmCC",
+       destroy_stage_2: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAARUlEQVQYlYWPwQnAMAwDdaVr2ftPVfWVIBJC9DI6LMvYRpIAjzn1rMaq9wQAbwnd/SWUJNkmb1eVkx07zPK5PaLTu37xA3+wH3UI6vmHAAAAAElFTkSuQmCC",
+ ... (3046 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L76-L84` → after: `L3793-L3805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR3793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L3793-L3805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L3793-L3805) · [Before (L76-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L76-L84)

```diff
-     class lr {
-       decoded;
-       worker;
-       reject;
-       constructor(rr, Lr, tr, pr, Kr) {
-         try {
-           this.worker = Kr?.take() ?? fr()
-         } catch (Sr) {
-           throw jr = !0, new Error(`The zstd decoder's worker did not start: ${(0,br.g)(Sr)}`)
+ 
+     function MU(UU) {
+       if (!UU.startsWith(DU)) return null;
+       const oU = Number(UU.slice(DU.length));
+       return Number.isInteger(oU) && oU >= 0 ? oU : null
+     }
+     async function ZU() {
+       const UU = await yU.e(257).then((() => yU(36643)));
+       return {
+         atlasSheets: UU.blockAtlasUrls,
+         texture: oU => {
+           var yU, qU, DU;
+           return null !== (yU = null !== (qU = null !== (DU = UU.animatedBlockTextures[oU]) && void 0 !== DU ? DU : UU.rotatedBlockTextures[oU]) && void 0 !== qU ? qU : RU.e[oU]) && void 0 !== yU ? yU : null
```

#### 17. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L113-L123` → after: `L3808-L3822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR3808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L3808-L3822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L3808-L3822) · [Before (L113-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L113-L123)

```diff
-       push(rr) {
-         qr(ar, this.worker, [rr, [qr(wr, rr, [])]])
-       }
-       end() {
-         qr(ar, this.worker, [null])
-       }
-       markWorkerFailed() {
-         jr = !0
-       }
-       fail(rr) {
-         this.reject(rr), this.terminate()
+     }
+     async function nU(UU) {
+       const oU = new AbortController,
+         yU = setTimeout((() => {
+           oU.abort(new DOMException(`${UU} took over ${VU} ms`, "TimeoutError"))
+         }), VU);
+       let qU;
+       try {
+         const yU = await fetch(UU, {
+           signal: oU.signal
+         });
+         if (!yU.ok) throw new kU(UU, yU.status);
+         qU = await yU.blob()
+       } finally {
+         clearTimeout(yU)
```

#### 18. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L125-L126` → after: `L3824-L3831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR3824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L3824-L3831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L3824-L3831) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L125-L126)

```diff
-       terminate() {
-         qr(er, this.worker, [])
+       const RU = await createImageBitmap(qU, {
+         premultiplyAlpha: "none",
+         colorSpaceConversion: "none"
+       });
+       try {
+         return hU(RU)
+       } finally {
+         RU.close()
```

#### 19. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L130-L135` → after: `L3836-L3854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR3836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L3836-L3854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L3836-L3854) · [Before (L130-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L130-L135)

```diff
-     function fr() {
-       if (globalThis.Worker !== Br) throw new Error("Worker is not the one the page loaded with");
-       return new Worker(new URL(tr.p + tr.u(84), tr.b), {
-         name: "wasmZstdDecoder",
-         type: "module"
-       })
+     function hU(UU) {
+       const {
+         width: oU,
+         height: yU
+       } = UU, RU = Math.max(1, Math.min(yU, TU)), DU = (0, qU.f)(oU, RU, {
+         willReadFrequently: !0
+       });
+       if (!DU) throw new Error("no 2D context to read the texture back");
+       DU.globalCompositeOperation = "copy";
+       const VU = new Uint8Array(oU * yU * 4);
+       for (let qU = 0; qU < yU; qU += RU) {
+         const kU = Math.min(RU, yU - qU);
+         DU.drawImage(UU, 0, qU, oU, kU, 0, 0, oU, kU), VU.set(DU.getImageData(0, 0, oU, kU).data, qU * oU * 4)
+       }
+       return {
+         width: oU,
+ ... (3 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L137-L174` → after: `L3856-L3875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR3856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L3856-L3875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L3856-L3875) · [Before (L137-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L137-L174)

```diff
-     const ur = Reflect.apply,
-       Hr = ArrayBuffer,
-       Er = "undefined" === typeof Response ? void 0 : Response,
-       Yr = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
-       Fr = function() {
-         let rr;
-         void 0 !== Yr && new Yr({
-           __proto__: null,
-           start(Lr) {
-             const {
-               enqueue: tr,
-               close: pr,
-               error: sr
-             } = Object.getPrototypeOf(Lr);
-             rr = {
-               enqueue: tr,
- ... (22 more removed lines; see GitHub link above)
+     async function PU(UU, oU) {
+       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nU;
+       const qU = [],
+         RU = await Promise.all(UU.map((async UU => {
+           var RU, VU;
+           const kU = null !== (RU = null === (VU = oU.decoded) || void 0 === VU ? void 0 : VU.call(oU, UU)) && void 0 !== RU ? RU : null,
+             ZU = null === kU ? function(UU, oU) {
+               if (UU.startsWith(DU)) {
+                 var yU;
+                 const qU = MU(UU);
+                 return null === qU ? null : null !== (yU = oU.atlasSheets[qU]) && void 0 !== yU ? yU : null
+               }
+               return oU.texture(UU)
+             }(UU, oU) : null,
+             nU = null !== kU && void 0 !== kU ? kU : null === ZU ? null : yU(ZU);
+           if (null === nU) return qU.push({
+ ... (4 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L176-L191` → after: `L3877-L3878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR3877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L3877-L3878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L3877-L3878) · [Before (L176-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L176-L191)

```diff
-             let rr;
-             const Lr = new Yr({
-                 __proto__: null,
-                 start(Lr) {
-                   rr = Lr
-                 }
-               }, {
-                 __proto__: null
-               }),
-               tr = new Er(Lr, {
-                 __proto__: null,
-                 headers: {
-                   __proto__: null,
-                   "Content-Type": "application/wasm"
-                 }
-               });
+             const oU = await nU;
+             if (oU.pixels.byteLength !== oU.width * oU.height * 4) throw new Error(`decoded ${oU.pixels.byteLength} bytes for ${oU.width}x${oU.height} texels`);
```

#### 22. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L193-L194` → after: `L3880-L3881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR3880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L3880-L3881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L3880-L3881) · [Before (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L193-L194)

```diff
-               controller: rr,
-               compiled: (0, kr.S)((0, kr.x)((0, kr.bb)(tr)))
+               name: UU,
+               texture: oU
```

#### 23. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L197` → after: `L3884-L3888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR3884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L3884-L3888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L3884-L3888) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L197)

```diff
-             throw new Error(`${rr} could not be streamed into a compile: ${(0,br.g)(Lr)}`)
+             return qU.push({
+               name: UU,
+               url: ZU,
+               error: TU
+             }), null
```

#### 24. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L199-L208` → after: `L3890-L3959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR3890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L3890-L3959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L3890-L3959) · [Before (L199-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L199-L208)

```diff
-         }(rr),
-         {
-           enqueue: qr,
-           close: Br,
-           error: ar
-         } = Fr,
-         er = rr => {
-           try {
-             ur(ar, Nr, [rr])
-           } catch {}
+         }))),
+         VU = RU.filter((UU => null !== UU)),
+         kU = new Uint32Array(2 * VU.length);
+       VU.forEach(((UU, oU) => {
+         let {
+           texture: yU
+         } = UU;
+         kU[2 * oU] = yU.width, kU[2 * oU + 1] = yU.height
+       }));
+       return {
+         handOver: {
+           names: VU.map((UU => {
+             let {
+               name: oU
+             } = UU;
+             return oU
+ ... (54 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L210-L223` → after: `L3961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR3961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L3961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L3961) · [Before (L210-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L210-L223)

```diff
-       let Zr = 0;
-       const vr = (tr, pr) => {
-         if (Zr + pr > Lr) throw new Error(`${rr} decoded past its module's ${Lr} bytes`);
-         ur(kr.Y, new kr.j(Rr), [new kr.j(tr), Zr]);
-         try {
-           ur(qr, Nr, [new kr.j(Rr, Zr, pr)])
-         } catch {}
-         Zr += pr
-       };
-       let wr, xr;
-       try {
-         wr = new lr(rr, Lr, vr, pr, Sr)
-       } catch (fr) {
-         throw er(fr), fr
+         return this.restoring = qU, qU.done
```

#### 26. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L225-L235` → after: `L3963-L3991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR3963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L3963-L3991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L3963-L3991) · [Before (L225-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L225-L235)

```diff
-       const jr = rr => {
-         wr.fail(rr), void 0 !== xr && Dr(xr)
-       };
-       let gr = !1;
-       tr.addEventListener("abort", (() => {
-         gr && wr.markWorkerFailed(), jr(new Error(`${rr} stalled`))
-       }), {
-         once: !0
-       }), (0, sr.s)(yr, (() => {}), jr);
-       try {
-         let Cr;
+       async restoreLanded(UU, oU) {
+         const yU = () => this.landed !== UU.mine,
+           {
+             TT: qU
+           } = UU;
+         if (null !== qU) return this.stopped() ? null : this.core.setTerrainTextures(qU.names, qU.textures, qU.sizes);
+         let RU = oU;
+         for (let DU = 0;; DU++) {
+           const oU = this.retryMs.at(DU),
+             qU = {
+               allOrNothingExcept: void 0 === oU ? void 0 : UU.failed
+             },
+             VU = await this.loadAndHandOver(UU.sources, UU.load, RU, yU, qU);
+           if (!1 !== VU || void 0 === oU || this.stopped()) return VU;
+           if (RU = mU, await new Promise((UU => {
+               setTimeout(UU, oU)
+ ... (13 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L237-L239` → after: `L3993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR3993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L3993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L3993) · [Before (L237-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L237-L239)

```diff
-           Cr = await fetch(rr, {
-             signal: tr
-           })
+           kU = await UU(), ZU = await PU(DU, kU, oU.decode)
```

#### 28. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L241` → after: `L3995-L3999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR3995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L3995-L3999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L3995-L3999) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L241)

```diff
-           throw new Error(`Fetching ${rr} failed: ${(0,br.g)(fr)}`)
+           return qU() ? null : (yU({
+             name: null,
+             url: null,
+             error: CU
+           }), !1)
```

#### 29. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L243-L251` → after: `L4001-L4006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4001-L4006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L4001-L4006) · [Before (L243-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L243-L251)

```diff
-         const {
-           ok: Sr,
-           status: Rr,
-           body: Nr
-         } = function(rr, Lr) {
-           try {
-             const {
-               ok: rr,
-               status: tr
+         if (qU() || this.stopped()) return null;
+         for (const MU of ZU.failures) yU(MU);
+         const nU = RU.allOrNothingExcept;
+         if (void 0 !== nU && ZU.failures.some((UU => {
+             let {
+               name: oU
```

#### 30. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L253-L256` → after: `L4008-L4028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4008-L4028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L4008-L4028) · [Before (L253-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L253-L256)

```diff
-             return {
-               ok: rr,
-               status: tr,
-               body: ur(kr.X, Lr, [])
+             return null === oU || !nU.has(oU)
+           })) || !0 === oU.wholeAtlas && ZU.failures.some((UU => {
+             let {
+               name: oU
+             } = UU;
+             return null === oU || null !== MU(oU)
+           }))) return !1;
+         const {
+           handOver: TU
+         } = ZU, hU = function(UU) {
+           return UU.textures.reduce(((UU, oU) => UU + oU.byteLength), 0)
+         }(TU) < this.keepBelow, pU = this.core.setTerrainTextures(TU.names, TU.textures, TU.sizes, hU ? void 0 : () => {
+           !async function(UU, oU) {
+             await oU;
+             for (const {
+                 buffer: qU
+ ... (5 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L258-L277` → after: `L4030-L4040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4030-L4040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L4030-L4040) · [Before (L258-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L258-L277)

```diff
-           } catch {
-             throw new Error(`${rr} came in a response a page script made`)
-           }
-         }(rr, Cr);
-         if (!Sr) throw new Error(`Fetching ${rr} failed: HTTP ${Rr}`);
-         pr();
-         const yr = ur(kr.L, Nr, []);
-         xr = yr;
-         const qr = () => {
-           Dr(yr)
-         };
-         for ((0, sr.s)(wr.decoded, qr, qr);;) {
-           let Lr;
-           try {
-             Lr = await ur(kr.U, yr, [])
-           } catch (fr) {
- ... (4 more removed lines; see GitHub link above)
+           }(TU.textures, kU.heldUntil)
+         });
+         if (pU) {
+           var mU;
+           const UU = new Set(ZU.failures.flatMap((UU => {
+             let {
+               name: oU
+             } = UU;
+             return null === oU ? [] : [oU]
+           })));
+           null === (mU = RU.onTaken) || void 0 === mU || mU.call(RU, hU ? TU : null, UU)
```

#### 32. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L279-L281` → after: `L4042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L4042) · [Before (L279-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L279-L281)

```diff
-         if (gr = !0, wr.end(), await wr.decoded, Kr(), Zr !== Lr) throw new Error(`${rr} ended before its module did`)
-       } catch (fr) {
-         throw er(fr), jr(fr), fr
+         return pU
```

#### 33. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L294-L297` → after: `L4059-L4066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4059-L4066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L4059-L4066) · [Before (L294-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L294-L297)

```diff
-     function Dr(rr) {
-       try {
-         (0, kr.S)(rr.cancel())
-       } catch {}
+     function ZU() {
+       if (kU.g) return;
+       const UU = (0, RU.pageOperatingSystem)();
+       if ("android" !== UU && "windows" !== UU || (0, kU.d)("webgl_default")) return;
+       if ("windows" === UU) return UU => "qualcomm" === (0, RU.normaliseGpuVendor)((0, VU.c)(UU).vendor);
+       const oU = (0, DU.k)(),
+         yU = null === oU ? (0, qU.t)() : (0, qU.i)(oU.vendor, oU.renderer);
+       return null !== yU && MU.has(yU) ? UU => (0, qU.p)((0, VU.c)(UU).vendor, yU) : void 0
```

#### 34. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L303-L312` → after: `L4069-L4070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4069-L4070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L4069-L4070) · [Before (L303-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L303-L312)

```diff
-     function Pr(rr) {
-       return Wr ??= function() {
-         const rr = new Map,
-           Lr = "bloxd_wasm_webgpu:5569701,bloxd_wasm_webgl:5936049,bloxd_wasm_webgl1:5165270,bloxd_wasm_workers:218803,bloxd_wasm_models:478531,bloxd_wasm_client:3903336";
-         for (const tr of Lr?.split(",") ?? []) {
-           const [Lr = "", pr] = tr.split(":"), sr = Number(pr);
-           Number.isInteger(sr) && sr > 0 && rr.set(Lr, sr)
-         }
-         return rr
-       }(), Wr.get(rr)
+     function nU(UU, oU) {
+       return UU ? () => !0 : oU()
```

#### 35. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L314-L319` → after: `L4072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L4072) · [Before (L314-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L314-L319)

```diff
-     async function or(rr, Lr) {
-       let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const pr = Pr(rr.name);
-       if (void 0 === pr) return Or(await Ar(rr, Lr, tr), "cold-wasm");
-       const Kr = ir ? new cr : null;
-       let Cr;
+     async function TU(UU) {
```

#### 36. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L321-L360` → after: `L4074-L4083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4074-L4083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L4074-L4083) · [Before (L321-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L321-L360)

```diff
-         if (Sr = rr.url(), yr()?.includes(Nr(Sr)) && await async function(rr) {
-             const Lr = new AbortController;
-             let tr;
-             const pr = (0, sr.k)((rr => {
-               tr = setTimeout((() => {
-                 Lr.abort(), rr(null)
-               }), Jr)
-             }));
-             try {
-               const tr = fetch(rr.href, {
-                   cache: "only-if-cached",
-                   mode: "same-origin",
-                   signal: Lr.signal
-                 }),
-                 Kr = await (0, sr.q)([tr, pr]);
-               return !!Kr?.ok && ((0, kr.S)(Kr.body.cancel()), !0)
- ... (24 more removed lines; see GitHub link above)
+         const oU = nU(UU, ZU),
+           yU = navigator.gpu;
+         if (void 0 === oU || void 0 === yU) return !1;
+         const qU = await (0, VU.k)(yU, {
+           seed: !1,
+           compatibility: oU
+         });
+         return "string" !== typeof qU && qU.compatibility && !(0, VU.g)(qU.adapter)
+       } catch (oU) {
+         return console.error("WebGPU compatibility-mode adapter request failed.", oU), !1
```

#### 37. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L366-L370` → after: `L4101-L4105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4101-L4105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L4101-L4105) · [Before (L366-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L366-L370)

```diff
-     function Or(rr, Lr) {
-       return {
-         __proto__: null,
-         module: rr,
-         path: Lr
+     function MU() {
+       if (null === kU) try {
+         UU = (0, qU.getBrowserName)(), oU = (0, qU.getBrowserVersion)(), yU = (0, qU.getOperatingSystem)(), RU = (0, qU.getOperatingSystemVersion)(), kU = `${UU.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===oU?"unknown":VU(oU)}-${yU}${void 0===RU?"":`_${VU(RU)}`}`
+       } catch (DU) {
+         console.warn("The user agent couldn't be read for its browser code", DU), kU = "unknown"
```

#### 38. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L374-L392` → after: `L4111-L4153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4111-L4153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L4111-L4153) · [Before (L374-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L374-L392)

```diff
-     function Ar(rr, Lr, tr) {
-       return void 0 === Pr(rr.name) ? (0, kr.A)(rr.url(), Lr, tr) : (0, kr.A)(rr.url(), Lr, {
-         ...tr,
-         hideThen: !0,
-         onDownloaded: () => {
-           ! function(rr) {
-             const Lr = yr();
-             if (null === Lr) return;
-             const tr = Nr(rr),
-               pr = Lr.filter((rr => rr !== tr));
-             pr.push(tr);
-             try {
-               localStorage.setItem(Sr, JSON.stringify(pr.slice(-Rr)))
-             } catch (sr) {
-               console.warn(`Bloxd wasm: ${tr} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`, sr)
-             }
- ... (3 more removed lines; see GitHub link above)
+     function ZU() {
+       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
+       const oU = `WGPU-${MU()}`,
+         qU = (UU, qU) => {
+           const {
+             reason: VU,
+             message: kU
+           } = qU, MU = String(kU);
+           if ((0, RU.v)(VU, MU)) return;
+           const ZU = {
+             pipeline: null !== UU && void 0 !== UU ? UU : "",
+             reason: String(VU),
+             browserMessage: MU
+           };
+           Promise.resolve().then((() => yU(38884))).then((UU => {
+             let {
+ ... (27 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L394-L397` → after: `L4155-L4165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4155-L4165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L4155-L4165) · [Before (L394-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L394-L397)

```diff
-     async function dr(rr, Lr, tr, pr) {
-       if (!ir || !gr()) return null;
-       const sr = rr.url(),
-         Kr = `${sr.href}${Tr}`;
+   },
+   38842: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => kU,
+       e: () => MU
+     });
+     var qU = yU(138);
+     let RU = !1;
+ 
+     function DU() {
+       let UU = null;
```

#### 40. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L399-L401` → after: `L4167-L4174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4167-L4174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L4167-L4174) · [Before (L399-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L399-L401)

```diff
-         return await (0, kr.ab)(Kr, ((rr, sr, Cr) => nr(Kr, Lr, rr, sr, Cr, tr, pr)))
-       } catch (Cr) {
-         return console.warn(`${(0,br.g)(Cr)}: loading ${sr.href} instead`), null
+         return UU = document.createElement("canvas").getContext("webgl2"), null !== UU
+       } catch {
+         return !1
+       } finally {
+         try {
+           var oU, yU;
+           null === (oU = UU) || void 0 === oU || null === (yU = oU.getExtension("WEBGL_lose_context")) || void 0 === yU || yU.loseContext()
+         } catch {}
```

#### 41. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L410-L413` → after: `L4178-L4179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4178-L4179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L4178-L4179) · [Before (L410-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L410-L413)

```diff
-     function Gr(rr) {
-       const Lr = Lr => rr.filter((rr => Mr.get(rr)?.state === Lr)).length,
-         tr = Lr("compiled");
-       return tr > 0 && tr === rr.length ? "compiled" : tr + Lr("compiling") > 0 ? "compiling" : "none"
+     function VU() {
+       "hidden" === document.visibilityState && (RU = !1, document.removeEventListener("visibilitychange", VU))
```

#### 42. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L417` → after: `L4183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L4183) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L417)

```diff
-       return mr ?? Gr([...Mr.keys()])
+       RU || "visible" !== document.visibilityState || !(0, qU.m)() && !DU() || (RU = !0, document.addEventListener("visibilitychange", VU))
```

#### 43. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L420-L421` → after: `L4186-L4187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4186-L4187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L4186-L4187) · [Before (L420-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L420-L421)

```diff
-     function Vr(rr, Lr, tr) {
-       return null === Ir ? Ir = rL(rr, Lr, tr?.memoryMaximumBytes) : rr !== Ir.build ? console.warn(`Bloxd wasm: ${rr.name} was asked for after ${Ir.build.name} started loading, which this thread keeps`) : Lr.name !== Ir.workers.name && console.warn(`Bloxd wasm: ${Lr.name} was as … [truncated]
+     function MU() {
+       return RU || DU()
```

#### 44. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L425-L427` → after: `L4217-L4220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4217-L4220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L4217-L4220) · [Before (L425-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L425-L427)

```diff
-       return null === Ir ? (0, sr.k)((rr => {
-         rr(!1)
-       })) : ((0, pr.db)() && (Ir = rL(Ir.build, Ir.workers, rr ?? Ir.memoryMaximumBytes)), Ir.loaded)
+       if (!UU) return 0;
+       const oU = eU.indexOf(UU);
+       if (oU <= 0) throw new Error(`"${UU}" is not a shader pack hook function`);
+       return oU
```

#### 45. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L430-L459` → after: `L4223-L4227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4223-L4227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L4223-L4227) · [Before (L430-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L430-L459)

```diff
-     function Ur(rr, Lr) {
-       if (null !== Ir) return (0, sr.h)([]);
-       const tr = rr.filter((rr => !Mr.has(rr.name))).map((rr => {
-         const tr = new AbortController,
-           pr = {
-             compiled: Ar(rr, (0, Kr.b)(rr.name), {
-               priority: Lr,
-               Dr: tr.signal,
-               onDownloaded: () => {
-                 pr.downloaded = !0
-               },
-               retries: {
-                 onRetry: () => {
-                   pr.downloaded = !1, null !== Ir && tr.abort()
-                 }
-               }
- ... (14 more removed lines; see GitHub link above)
+     function sU(UU) {
+       if (0 === UU) return null;
+       const oU = eU[UU];
+       if (void 0 === oU) throw new Error(`${UU} is not a shader pack hook function id`);
+       return oU
```

#### 46. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L462-L479` → after: `L4230-L4231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4230-L4231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L4230-L4231) · [Before (L462-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L462-L479)

```diff
-     function rL(rr, Lr, tr) {
-       mr ??= Gr(Lr.name === rr.name ? [rr.name] : [rr.name, Lr.name]);
-       const Kr = (0, pr.J)((async () => {
-         (0, Cr.D)(), hr.clear();
-         const tr = tL(rr),
-           pr = Lr.name === rr.name ? tr : tL(Lr);
-         for (const {
-             cancel: rr
-           }
-           of Mr.values()) rr.abort();
-         Mr.clear(), await (0, sr.h)([tr, pr]);
-         const Kr = await tr,
-           br = await pr;
-         return (0, Cr.D)(), {
-           module: Kr,
-           workerModule: br
- ... (2 more removed lines; see GitHub link above)
+     function rU(UU) {
+       const oU = qU.c.length;
```

#### 47. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L481-L484` → after: `L4233-L4234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4233-L4234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L4233-L4234) · [Before (L481-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L481-L484)

```diff
-         build: rr,
-         workers: Lr,
-         memoryMaximumBytes: tr,
-         loaded: Kr
+         strict: UU >= oU,
+         program: qU.c[UU % oU]
```

#### 48. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L489` → after: `L4239-L4265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4239-L4265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L4239-L4265) · [Before (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L489)

```diff
-       return hr.get(rr)
+       return Number(UU.strict) * qU.c.length + qU.c.indexOf(UU.program)
+     }
+ 
+     function OU(UU) {
+       return "" === UU ? [] : UU.split(" ")
+     }
+ 
+     function JU(UU) {
+       if (null === UU) return 0;
+       if (UU === qU.j) return pU;
+       if (UU === qU.g) return mU;
+       throw new Error(`"${UU}" is not what bloxdSky calls`)
+     }
+ 
+     function GU(UU) {
+       const oU = {
+ ... (11 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L493-L502` → after: `L4269-L4281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4269-L4281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L4269-L4281) · [Before (L493-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L493-L502)

```diff
-       const Lr = performance.now(),
-         tr = Mr.get(rr.name);
-       Mr.delete(rr.name);
-       const pr = !0 === tr?.downloaded ? tr : void 0;
-       return void 0 !== tr && void 0 === pr && tr.cancel.abort(), (0, sr.k)(((tr, Kr) => {
-         const Cr = (pr, sr) => {
-             hr.set(rr.name, {
-               path: sr,
-               ms: performance.now() - Lr
-             }), tr(pr)
+       const {
+         hooks: oU,
+         moduleCodes: yU,
+         reads: RU
+       } = UU;
+       return Array.from(UU.variantFlags, ((UU, TU) => {
+         const hU = TU * DU;
+         return {
+           key: rU(TU),
+           hooks: {
+             vertex: sU(oU[hU]),
+             surface: sU(oU[hU + 1]),
+             light: sU(oU[hU + 2])
```

#### 50. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L504-L515` → after: `L4283-L4299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4283-L4299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L4283-L4299) · [Before (L504-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L504-L515)

```diff
-           br = () => {
-             (0, sr.s)(sL(rr), (rr => {
-               let {
-                 module: Lr,
-                 path: tr
-               } = rr;
-               Cr(Lr, tr)
-             }), Kr)
-           };
-         void 0 === pr ? br() : (0, sr.s)(pr.compiled, (rr => {
-           Cr(rr, "ahead")
-         }), br)
+           moduleCode: yU[TU],
+           sceneDepth: 0 !== (UU & VU),
+           sunShadow: 0 !== (UU & MU),
+           airShadow: 0 !== (UU & ZU),
+           movesVertices: 0 !== (UU & kU),
+           discards: 0 !== (UU & nU),
+           sky: 0 !== (UU & pU) ? qU.j : 0 !== (UU & mU) ? qU.g : null,
+           noise: 0 !== (UU & CU),
+           stars: 0 !== (UU & wU),
+           texel: 0 !== (UU & KU),
+           skyCells: 0 !== (UU & FU),
+           skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(yU[TU]),
+           reads: {
+             vertex: OU(RU[2 * TU]),
+             fragment: OU(RU[2 * TU + 1])
+           }
+ ... (1 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L518-L523` → after: `L4302-L4395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4302-L4395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L4302-L4395) · [Before (L518-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L518-L523)

```diff
-     async function pL(rr, Lr) {
-       const {
-         module: tr
-       } = await sL(rr, {
-         retries: Lr
-       });
+   },
+   38988: (UU, oU, yU) => {
+     yU.d(oU, {
+       B: () => MU,
+       C: () => VU,
+       E: () => FU,
+       F: () => CU,
+       H: () => wU,
+       K: () => KU,
+       b: () => RU,
+       e: () => qU,
+       h: () => mU,
+       j: () => PU,
+       l: () => eU,
+       p: () => nU,
+       r: () => TU,
+ ... (78 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L526-L528` → after: `L4398-L4419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4398-L4419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L4398-L4419) · [Before (L526-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L526-L528)

```diff
-     async function sL(rr) {
-       let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       return await or(rr, (0, Kr.b)(rr.name), Lr)
+ 
+     function KU(UU, oU) {
+       const yU = new DataView(UU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, mU),
+         [qU, RU, DU, VU, kU, MU] = pU;
+       yU.setFloat32(qU.offset, oU.seconds, !0), yU.setUint32(RU.offset, oU.lit ? 1 : 0, !0);
+       for (let ZU = 0; ZU < 3; ZU++) yU.setInt32(DU.offset + 4 * ZU, oU.renderOffset[ZU], !0), yU.setFloat32(VU.offset + 4 * ZU, oU.sunDirection[ZU], !0), yU.setFloat32(kU.offset + 4 * ZU, oU.eyePosition[ZU], !0), yU.setFloat32(MU.offset + 4 * ZU, oU.shadowDirection[ZU], !0)
+     }
+ 
+     function FU(UU) {
+       const oU = new Uint32Array(Math.max(1, UU.length));
+       return UU.forEach(((UU, yU) => {
+         let {
+           id: qU,
+           rotation: RU
+         } = UU;
+         oU[yU] = 65535 & qU | (3 & RU) << 16
+ ... (6 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L531` → after: `L4422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L4422) · [Before (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L531)

```diff
-   7907: (rr, Lr, tr) => {
+   8139: (UU, oU, yU) => {
```

#### 54. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L533` → after: `L4424-L4431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4424-L4431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L4424-L4431) · [Before (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L533)

```diff
-       b: () => Cr
+       c: () => qU,
+       f: () => DU,
+       g: () => VU,
+       j: () => RU,
+       k: () => ZU,
+       o: () => nU,
+       q: () => kU,
+       s: () => MU
```

#### 55. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L535-L550` → after: `L4433-L4446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4433-L4446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L4433-L4446) · [Before (L535-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L535-L550)

```diff
-     var pr = tr(2627);
-     const sr = {
-       bloxd_wasm: () => "7eec61b849b3e3608a92ad2f134f535ca661b6b6f7c410702eb8327cb55d00ab",
-       bloxd_wasm_client: () => "438896046f53e6010ca75893647aaf183980c3be16ca18e37ec1dee89a100d3f",
-       bloxd_wasm_workers: () => "e85e7c87cd2d2abc4105a7d40d706d672ac6445122e02a98e7728bb118b756ec",
-       bloxd_wasm_models: () => "c05c4a11e9c8f1378622e1fa5e8a38f37c5f3cdebcaea05b6597ee4c035fb308",
-       bloxd_wasm_webgpu: () => "6ed04059fc460db364c33b6149923851080049fce628eb76233af392f89cdb8f",
-       bloxd_wasm_webgl: () => "54708c9c614631c5c1602f4d421fcea88237ba57df7e664ce3644b71c18d7cac",
-       bloxd_wasm_webgl1: () => "4265a117e891996e8695f9d077bb35b9c5492e22c6a7c4b42df5d89d01a17228",
-       bloxd_wasm_replay: () => "72935ce39cc195137e17f791b46638466720a8ac6381002fa6e8151aa1beaed0",
-       bloxd_wasm_recorder: () => "af9e9bb64e7af4b0c4793570369c00d088affa6790c320e970be99e3c9bef353",
-       bloxd_wasm_anim: () => "22d00eea6e019556785b43f4aca3f5f18af90ab00b280f0d1d9a4a1492c110f5",
-       bloxd_wasm_textures: () => "7aa2794a84919f195944e7e90040b18c045b046a47d0eddf950545e65ad6d306",
-       bloxd_wasm_shader_pack: () => "c3ecb569ab369e2bbe27569e4a7d5e2243a3e75a488347fba7ab82a926a27f7e"
-     };
-     var Kr = tr(5943);
+     const qU = ["terrain", "liquid", "model", "sky"],
+       RU = "bloxdSkyLight",
+       DU = "bloxdSky",
+       VU = "bloxdDefaultSkyLight";
+ 
+     function kU() {
+       const UU = [];
+       for (const oU of [!1, !0])
+         for (const yU of qU) UU.push({
+           strict: oU,
+           program: yU
+         });
+       return UU
+     }
```

#### 56. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L553-L558` → after: `L4449-L4457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4449-L4457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/159.js#L4449-L4457) · [Before (L553-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/159.js#L553-L558)

```diff
-       const Lr = Object.prototype.hasOwnProperty.call(sr, rr) ? sr[rr]() : void 0;
-       if (void 0 !== Lr) return {
-         sha256: Lr,
-         onMismatch: Kr.C
-       };
-       throw new pr.g(`${rr} has no release digest, so this build refuses it`)
+       return `${UU.strict?"strict":"allow"}.${UU.program}`
+     }
+ 
+     function ZU(UU) {
+       return !UU.hooks.vertex && !UU.hooks.surface && !UU.hooks.light
+     }
+ 
+     function nU(UU, oU) {
+       return "off" !== oU && (null === UU || UU.some((UU => UU.key.strict === ("strict" === oU) && !ZU(UU))))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/160.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/160.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786)

#### 1. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/160.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/160.js#L4)

```diff
-   35771: (rr, Lr, tr) => {
+   8134: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L3772` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/160.js#L7) · [Before (L3772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/160.js#L3772)

```diff
-       g: () => kr,
+       h: () => YU,
```

#### 3. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L3774-L4188` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/160.js#L9) · [Before (L3774-L4188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/160.js#L3774-L4188)

```diff
-       m: () => Rr,
-       q: () => yr
-     });
-     var pr = tr(38138),
-       sr = tr(38479);
-     const Kr = "atlas:",
-       Cr = 3e4;
-     class br extends Error {
-       constructor(rr, Lr) {
-         super(`fetching ${rr} answered HTTP ${Lr}`), this.url = rr, this.status = Lr, this.name = "TerrainTextureFetchError"
-       }
-     }
- 
-     function kr(rr) {
-       if (!rr.startsWith(Kr)) return null;
-       const Lr = Number(rr.slice(Kr.length));
- ... (399 more removed lines; see GitHub link above)
+       m: () => rU
```

#### 4. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4190` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/160.js#L11) · [Before (L4190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/160.js#L4190)

```diff
-     var pr = tr(7927);
+     var qU = yU(8139);
```

#### 5. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4207` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/160.js#L28) · [Before (L4207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/160.js#L4207)

```diff
-       xr = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", pr.k, pr.i];
+       eU = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", qU.j, qU.g];
```

#### 6. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4212` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/160.js#L33) · [Before (L4212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/160.js#L4212)

```diff
-       if (Lr <= 0) throw new Error(`"${rr}" is not a shader pack hook function`);
+       if (oU <= 0) throw new Error(`"${UU}" is not a shader pack hook function`);
```

#### 7. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4219` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/160.js#L40) · [Before (L4219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/160.js#L4219)

```diff
-       if (void 0 === Lr) throw new Error(`${rr} is not a shader pack hook function id`);
+       if (void 0 === oU) throw new Error(`${UU} is not a shader pack hook function id`);
```

#### 8. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4241-L4243` → after: `L62-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L62-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/160.js#L62-L64) · [Before (L4241-L4243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/160.js#L4241-L4243)

```diff
-       if (rr === pr.k) return Br;
-       if (rr === pr.i) return ar;
-       throw new Error(`"${rr}" is not what bloxdSky calls`)
+       if (UU === qU.j) return pU;
+       if (UU === qU.g) return mU;
+       throw new Error(`"${UU}" is not what bloxdSky calls`)
```

#### 9. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4256` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/160.js#L77) · [Before (L4256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/160.js#L4256)

```diff
-         Lr.variantFlags[rr] = (tr.sceneDepth ? Cr : 0) | (tr.movesVertices ? br : 0) | (tr.sunShadow ? kr : 0) | (tr.airShadow ? Sr : 0) | (tr.discards ? Rr : 0) | pr("localPosition", Nr) | pr("enchantSpeed", yr) | pr("enchantTier", qr) | ur(tr.sky) | (tr.noise ? er : 0) | (tr.st … [truncated]
+         oU.variantFlags[UU] = (yU.sceneDepth ? VU : 0) | (yU.movesVertices ? kU : 0) | (yU.sunShadow ? MU : 0) | (yU.airShadow ? ZU : 0) | (yU.discards ? nU : 0) | qU("localPosition", TU) | qU("enchantSpeed", hU) | qU("enchantTier", PU) | JU(yU.sky) | (yU.noise ? CU : 0) | (yU.st … [truncated]
```

#### 10. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4282` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/160.js#L103) · [Before (L4282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/160.js#L4282)

```diff
-           sky: 0 !== (rr & Br) ? pr.k : 0 !== (rr & ar) ? pr.i : null,
+           sky: 0 !== (UU & pU) ? qU.j : 0 !== (UU & mU) ? qU.g : null,
```

#### 11. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4296` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/160.js#L117) · [Before (L4296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/160.js#L4296)

```diff
-   38449: (rr, Lr, tr) => {
+   38988: (UU, oU, yU) => {
```

#### 12. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4298` → after: `L119-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/160.js#L119-L120) · [Before (L4298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/160.js#L4298)

```diff
-       A: () => kr,
+       B: () => MU,
+       C: () => VU,
```

#### 13. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4300` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/160.js#L122) · [Before (L4300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/160.js#L4300)

```diff
-       G: () => wr,
+       F: () => CU,
```

#### 14. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4302-L4305` → after: `L124-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L124-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/160.js#L124-L126) · [Before (L4302-L4305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/160.js#L4302-L4305)

```diff
-       J: () => Zr,
-       L: () => vr,
-       c: () => sr,
-       f: () => pr,
+       K: () => KU,
+       b: () => RU,
+       e: () => qU,
```

#### 15. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4307` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/160.js#L128) · [Before (L4307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/160.js#L4307)

```diff
-       k: () => qr,
+       j: () => PU,
```

#### 16. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4312-L4313` → after: `L132-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L132-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/160.js#L132-L134) · [Before (L4312-L4313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/160.js#L4312-L4313)

```diff
-       s: () => Sr,
-       w: () => br
+       t: () => DU,
+       u: () => ZU,
+       y: () => kU
```

#### 17. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4321` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/160.js#L142) · [Before (L4321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/160.js#L4321)

```diff
-         qq: 4,
+         MP: 4,
```

#### 18. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4376` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/160.js#L197) · [Before (L4376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/160.js#L4376)

```diff
-           return `    ${Lr}: ${tr},\n`
+           return `    ${oU}: ${yU},\n`
```

#### 19. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4378` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/160.js#L199) · [Before (L4378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/160.js#L4378)

```diff
-         Lr = `@group(${pr})`,
+         oU = `@group(${qU})`,
```

#### 20. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4380` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/160.js#L201) · [Before (L4380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/160.js#L4380)

```diff
-       return `struct ${yr} {\n${rr}}\n${Lr} @binding(${sr}) var<uniform> ${qr}: ${yr};\n${Lr} @binding(${tr.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${Lr} @binding(${tr.sampler}) var bloxdNoiseSampler: sampler;\n`
+       return `struct ${hU} {\n${UU}}\n${oU} @binding(${RU}) var<uniform> ${PU}: ${hU};\n${oU} @binding(${yU.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${oU} @binding(${yU.sampler}) var bloxdNoiseSampler: sampler;\n`
```

#### 21. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4415` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/160.js#L236) · [Before (L4415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/160.js#L4415)

```diff
-   7927: (rr, Lr, tr) => {
+   8139: (UU, oU, yU) => {
```

#### 22. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4418-L4419` → after: `L239-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L239-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/160.js#L239-L241) · [Before (L4418-L4419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/160.js#L4418-L4419)

```diff
-       e: () => Kr,
-       i: () => Cr,
+       f: () => DU,
+       g: () => VU,
+       j: () => RU,
```

#### 23. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4442` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/160.js#L263) · [Before (L4442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/160.js#L4442)

```diff
-       return `${rr.strict?"strict":"allow"}.${rr.program}`
+       return `${UU.strict?"strict":"allow"}.${UU.program}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/161.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/161.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907)

#### 1. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/161.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/161.js#L2)

```diff
- export const ids = [161];
+ export const ids = [161, 162];
```

#### 2. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/161.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/161.js#L4)

```diff
-   7922: (rr, Lr, tr) => {
+   43874: (UU, oU, yU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L7-L9` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/161.js#L7) · [Before (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/161.js#L7-L9)

```diff
-       c: () => Er,
-       f: () => lr,
-       i: () => cr
+       installListedShaderPack: () => nU
```

#### 4. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L11-L45` → after: `L9-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L9-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/161.js#L9-L75) · [Before (L11-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/161.js#L11-L45)

```diff
-     var pr = tr(7927);
-     const sr = 8,
-       Kr = 3,
-       Cr = 1,
-       br = 2,
-       kr = 4,
-       Sr = 8,
-       Rr = 16,
-       Nr = 32,
-       yr = 64,
-       qr = 128,
-       Br = 256,
-       ar = 512,
-       er = 1024,
-       Zr = 2048,
-       vr = 16384,
- ... (19 more removed lines; see GitHub link above)
+     var qU = yU(8060),
+       RU = yU(4466),
+       DU = yU(1449),
+       VU = yU(8114),
+       kU = yU(4459),
+       MU = yU(8150),
+       ZU = yU(8146);
+     async function nU(UU) {
+       const oU = await (0, VU.loadPageShaderPackCompiler)();
+       if (null === oU) return {
+         kind: "failed",
+         reason: "compiler"
+       };
+       const yU = await TU(UU, oU);
+       return "failed" === yU.kind ? yU : await (0, MU.saveShaderPack)(yU.stored, oU) ? ((0, MU.markShaderPackChangePending)(), yU) : {
+         kind: "failed",
+ ... (51 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L47-L111` → after: `L77-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L77-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/161.js#L77-L328) · [Before (L47-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/161.js#L47-L111)

```diff
-         strict: rr >= Lr,
-         program: pr.c[rr % Lr]
-       }
-     }
- 
-     function lr(rr) {
-       return Number(rr.strict) * pr.c.length + pr.c.indexOf(rr.program)
-     }
- 
-     function fr(rr) {
-       return "" === rr ? [] : rr.split(" ")
-     }
- 
-     function ur(rr) {
-       if (null === rr) return 0;
-       if (rr === pr.k) return Br;
- ... (49 more removed lines; see GitHub link above)
+         kind: "loaded",
+         stored: (0, MU.toStoredShaderPack)(PU, hU, {
+           packId: UU.packId,
+           sourceHash: UU.sourceHash
+         })
+       }
+     }
+   },
+   8150: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       forgetOwnShaderPack: () => eU,
+       forgetShaderPackActiveHint: () => NU,
+       isOtherApiVersion: () => AU,
+       isShaderPackActive: () => JU,
+       isShaderPackChangePending: () => QU,
+       loadOwnShaderPack: () => FU,
+ ... (236 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L113-L304` → after: `L330-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L330-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/161.js#L330-L342) · [Before (L113-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/161.js#L113-L304)

```diff
-         }
-       }))
-     }
-   },
-   38449: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       A: () => kr,
-       E: () => Cr,
-       G: () => wr,
-       H: () => er,
-       J: () => Zr,
-       L: () => vr,
-       c: () => sr,
-       f: () => pr,
-       h: () => ar,
-       k: () => qr,
- ... (176 more removed lines; see GitHub link above)
+         };
+       return await (0, qU.replaceShaderPack)(UU, VU, oU) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), VU
+     }
+ 
+     function ZU(UU, oU, yU) {
+       return {
+         headerVersion: (0, qU.pageShaderPackValidationVersion)(UU),
+         ok: 0 === oU.length,
+         errors: oU.slice(0, VU),
+         moreErrors: Math.max(0, oU.length - VU),
+         offInStrict: yU
+       }
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/162.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/162.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e)

#### 1. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/162.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/162.js#L2)

```diff
- export const ids = [162, 163];
+ export const ids = [162];
```
