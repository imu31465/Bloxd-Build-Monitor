# Changed — Bundle Modifications Report (Part 077 / 080)

- **Updated at**: `2026-12-17T01:00 JST`
- **Part**: `77 / 80` (**346** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 076](part-076.md) · [Part 078 →](part-078.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (f5x29.8b65fa83 → kqlyxh.90a31328 · continued)

- **File**: `bundles/bloxd.io/main.js` (2220 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 861. `bundles/bloxd.io/main.js` (Changed code · before: `L19098-L19111` → after: `L19233-L19292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19233-L19292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19233-L19292) · [Before (L19098-L19111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19098-L19111)

```diff
-           function jD(DD) {
-             const JD = DD.toLowerCase(),
-               FD = zD(JD),
-               kD = void 0 === FD ? void 0 : tD(FD);
-             if (void 0 !== kD) return kD;
-             for (const [sD, UD, xD] of pD)
-               if (sD.test(JD)) return {
-                 family: UD,
-                 tier: xD
-               };
-             return {
-               family: "other_intel",
-               tier: "unknown"
-             }
+           function YJ(II, JI) {
+             return new OJ({
+               type: "array",
+               element: II,
+               ...yI(JI)
+             })
+           }
+           const RJ = pI("ZodMiniObject", ((II, JI) => {
+             MJ.init(II, JI), WJ.init(II, JI), PI(II, "shape", (() => JI.shape))
+           }));
+ 
+           function QJ(II, JI) {
+             const iI = {
+               type: "object",
+               shape: II ?? {},
+               ...yI(JI)
+ ... (44 more added lines; see GitHub link above)
```

#### 862. `bundles/bloxd.io/main.js` (Changed code · before: `L19114-L19124` → after: `L19298-L19304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19298-L19304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19298-L19304) · [Before (L19114-L19124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19114-L19124)

```diff
-           function tD(DD) {
-             for (const [JD, FD, kD] of xD)
-               if (JD.includes(DD)) return {
-                 family: FD,
-                 tier: kD
-               };
-             for (const [JD, FD, kD] of dD)
-               if (JD.includes(DD.slice(0, 2))) return {
-                 family: FD,
-                 tier: kD
-               }
+           function Ii(II, JI, iI) {
+             return new BJ({
+               type: "union",
+               options: JI,
+               discriminator: II,
+               ...yI(iI)
+             })
```

#### 863. `bundles/bloxd.io/main.js` (Changed code · before: `L19126` → after: `L19306-L19308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19306-L19308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19306-L19308) · [Before (L19126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19126)

```diff
-           let eD = null;
+           const Ji = pI("ZodMiniRecord", ((II, JI) => {
+             eJ.init(II, JI), WJ.init(II, JI)
+           }));
```

#### 864. `bundles/bloxd.io/main.js` (Changed code · before: `L19128-L19135` → after: `L19310-L19316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19310-L19316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19310-L19316) · [Before (L19128-L19135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19128-L19135)

```diff
-           function yD() {
-             var DD;
-             return eD ??= function() {
-               const DD = (0, kD.getOperatingSystem)();
-               if ("windows" !== DD) return rD(DD, (0, kD.getGpuVendor)());
-               const JD = (0, sD.E)();
-               return null === JD ? null : GD(JD)
-             }(), null !== (DD = eD) && void 0 !== DD ? DD : "other"
+           function ii(II, JI, iI) {
+             return new Ji({
+               type: "record",
+               keyType: II,
+               valueType: JI,
+               ...yI(iI)
+             })
```

#### 865. `bundles/bloxd.io/main.js` (Changed code · before: `L19138-L19147` → after: `L19319-L19326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19319-L19326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19319-L19326) · [Before (L19138-L19147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19138-L19147)

```diff
-           function hD(DD) {
-             if (null !== eD) return eD;
-             const JD = (0, kD.getOperatingSystem)(),
-               FD = (0, sD.x)();
-             if ("windows" === JD) {
-               const DD = null === FD ? (0, sD.B)() : FD;
-               return DD ? GD(DD) : null
-             }
-             const UD = DD || (null === FD || void 0 === FD ? void 0 : FD.vendor);
-             return UD ? rD(JD, (0, kD.normaliseGpuVendor)(UD)) : null
+           function ri(II, JI, iI) {
+             const pI = KI(II);
+             return pI._zod.values = void 0, new Ji({
+               type: "record",
+               keyType: pI,
+               valueType: JI,
+               ...yI(iI)
+             })
```

#### 866. `bundles/bloxd.io/main.js` (Changed code · before: `L19151` → after: `L19333-L19338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19333-L19338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19333-L19338) · [Before (L19151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19151)

```diff
-             return UD(DD, JD, (() => "unknown"))
+             const iI = Array.isArray(II) ? Object.fromEntries(II.map((II => [II, II]))) : II;
+             return new mi({
+               type: "enum",
+               entries: iI,
+               ...yI(JI)
+             })
```

#### 867. `bundles/bloxd.io/main.js` (Changed code · before: `L19154-L19155` → after: `L19344-L19349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19344-L19349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19344-L19349) · [Before (L19154-L19155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19154-L19155)

```diff
-           function GD(DD) {
-             return UD("windows", (0, kD.normaliseGpuVendor)(DD.vendor), (() => jD(DD.renderer).tier))
+           function wi(II, JI) {
+             return new gi({
+               type: "literal",
+               values: Array.isArray(II) ? II : [II],
+               ...yI(JI)
+             })
```

#### 868. `bundles/bloxd.io/main.js` (Changed code · before: `L19158-L19160` → after: `L19355-L19359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19355-L19359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19355-L19359) · [Before (L19158-L19160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19158-L19160)

```diff
-           function BD(DD, JD) {
-             const FD = DD * JD / 1e6;
-             return FD < 1 ? "under_1" : FD < 2 ? "1_to_2" : FD < 4 ? "2_to_4" : "4_plus"
+           function ui(II) {
+             return new Mi({
+               type: "transform",
+               transform: II
+             })
```

#### 869. `bundles/bloxd.io/main.js` (Changed code · before: `L19162-L19279` → after: `L19361-L19363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19361-L19363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19361-L19363) · [Before (L19162-L19279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19162-L19279)

```diff
-         }, , , , , , , (DD, JD, FD) => {
-           FD.d(JD, {
-             c: () => bD,
-             e: () => CD,
-             i: () => LD,
-             m: () => BD,
-             o: () => SD,
-             q: () => ID,
-             u: () => ZD,
-             v: () => TD,
-             y: () => nD
-           });
-           var kD = FD(850),
-             sD = FD(105),
-             UD = FD(786),
-             xD = FD(848),
- ... (102 more removed lines; see GitHub link above)
+           const xi = pI("ZodMiniOptional", ((II, JI) => {
+             HJ.init(II, JI), WJ.init(II, JI)
+           }));
```

#### 870. `bundles/bloxd.io/main.js` (Changed code · before: `L19281-L19286` → after: `L19365-L19369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19365-L19369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19365-L19369) · [Before (L19281-L19286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19281-L19286)

```diff
-           function GD(DD, JD) {
-             var FD;
-             return null === (FD = DD.find((DD => {
-               let [FD] = DD;
-               return FD.test(JD)
-             }))) || void 0 === FD ? void 0 : FD[1]
+           function ki(II) {
+             return new xi({
+               type: "optional",
+               innerType: II
+             })
```

#### 871. `bundles/bloxd.io/main.js` (Changed code · before: `L19289-L19323` → after: `L19375-L19379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19375-L19379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19375-L19379) · [Before (L19289-L19323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19289-L19323)

```diff
-           function BD(DD, JD) {
-             var FD, kD;
-             if ((0, xD.g)(JD)) return "unknown";
-             if ((0, xD.h)(JD)) return "other";
-             const UD = JD.toLowerCase().trim();
-             var dD;
-             if (/\b(mali|immortalis)\b/.test(UD)) return null !== (dD = GD(pD, UD)) && void 0 !== dD ? dD : "other_arm";
-             const rD = /\badreno\D*(\d)\d\d/.exec(UD);
-             var BD;
-             if (rD) return null !== (BD = zD[rD[1]]) && void 0 !== BD ? BD : "other_qualcomm";
-             if (/powervr|\bimg\b/.test(UD)) return /rogue|\bg[emt]\d{4}/.test(UD) ? "powervr_rogue" : /[bd]-series|\b[bd]x[met]\b/.test(UD) ? "powervr_b_d" : "other_powervr";
-             if (/xclipse/.test(UD)) return "samsung_xclipse";
-             if (/\bapple\b/.test(UD)) return "apple";
-             const LD = null !== (FD = GD(yD, UD)) && void 0 !== FD ? FD : (0, sD.normaliseGpuVendor)(DD),
-               SD = uD.c.test(UD) ? void 0 : function(DD, JD) {
-                 switch (DD) {
- ... (19 more removed lines; see GitHub link above)
+           function Pi(II) {
+             return new ei({
+               type: "nullable",
+               innerType: II
+             })
```

#### 872. `bundles/bloxd.io/main.js` (Changed code · before: `L19327-L19330` → after: `L19386-L19395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19386-L19395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19386-L19395) · [Before (L19327-L19330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19327-L19330)

```diff
-             var FD, kD, UD;
-             const xD = (0, sD.normaliseGpuVendor)(DD),
-               dD = JD.toLowerCase().replace(/[^a-z0-9]/g, "");
-             return null !== (FD = null !== (kD = null === (UD = rD[xD]) || void 0 === UD ? void 0 : UD[dD]) && void 0 !== kD ? kD : hD[xD]) && void 0 !== FD ? FD : "other"
+             return new Di({
+               type: "default",
+               innerType: II,
+               get defaultValue() {
+                 return "function" === typeof JI ? JI() : qI(II = JI) ? {
+                   ...II
+                 } : Array.isArray(II) ? [...II] : II;
+                 var II
+               }
+             })
```

#### 873. `bundles/bloxd.io/main.js` (Changed code · before: `L19334-L19335` → after: `L19402-L19406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19402-L19406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19402-L19406) · [Before (L19334-L19335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19334-L19335)

```diff
-             const FD = rD[(0, sD.normaliseGpuVendor)(DD)];
-             return void 0 !== FD && Object.values(FD).includes(JD)
+             return new Xi({
+               type: "catch",
+               innerType: II,
+               catchValue: "function" === typeof JI ? JI : () => JI
+             })
```

#### 874. `bundles/bloxd.io/main.js` (Changed code · before: `L19337` → after: `L19408-L19410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19408-L19410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19408-L19410) · [Before (L19337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19337)

```diff
-           const fD = "wasmRendererGlFamily";
+           const qi = pI("ZodMiniPipe", ((II, JI) => {
+             yJ.init(II, JI), WJ.init(II, JI)
+           }));
```

#### 875. `bundles/bloxd.io/main.js` (Changed code · before: `L19340-L19357` → after: `L19413-L19417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19413-L19417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19413-L19417) · [Before (L19340-L19357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19340-L19357)

```diff
-             const FD = BD(DD, JD);
-             dD.h.getItem(fD) !== FD && dD.h.setItem(fD, FD)
-           }
- 
-           function qD() {
-             var DD;
-             const JD = dD.h.getItem(fD);
-             return null !== (DD = kD.s.find((DD => DD === JD && "_unloaded" !== DD))) && void 0 !== DD ? DD : null
-           }
- 
-           function ID() {
-             const DD = (0, UD.q)();
-             return null === DD ? qD() : BD(DD.vendor, DD.renderer)
-           }
-           let cD = null;
- 
- ... (2 more removed lines; see GitHub link above)
+             return new qi({
+               type: "pipe",
+               in: II,
+               out: JI
+             })
```

#### 876. `bundles/bloxd.io/main.js` (Changed code · before: `L19360-L19362` → after: `L19423-L19431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19423-L19431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19423-L19431) · [Before (L19360-L19362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19360-L19362)

```diff
-           function ZD() {
-             var DD;
-             return null !== (DD = cD) && void 0 !== DD ? DD : VD()
+           function yi(II) {
+             return function(II, JI, iI) {
+               return new II({
+                 type: "custom",
+                 check: "custom",
+                 Hx: JI,
+                 ...yI(iI)
+               })
+             }(Ki, II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
```

#### 877. `bundles/bloxd.io/main.js` (Changed code · before: `L19365-L19368` → after: `L19471-L19473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19471-L19473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19471-L19473) · [Before (L19365-L19368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19365-L19368)

```diff
-           function VD() {
-             var DD;
-             const JD = (0, UD.m)();
-             return null !== (DD = bD()) && void 0 !== DD ? DD : null === JD ? null : LD(JD.vendor, JD.architecture)
+           function eI(II, JI) {
+             let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+             return Object.prototype.hasOwnProperty.call(II.capabilities, JI) && II.capabilities[JI] >= iI
```

#### 878. `bundles/bloxd.io/main.js` (Changed code · before: `L19370` → after: `L19475-L19518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19475-L19518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19475-L19518) · [Before (L19370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19370)

```diff
- 
+         }, , , , , , , , (II, JI, iI) => {
+           iI.d(JI, {
+             d: () => EI,
+             g: () => mI,
+             h: () => rI
+           });
+           var pI = iI(880);
+           const rI = pI.I({
+               top: pI.H(),
+               right: pI.H(),
+               bottom: pI.H(),
+               left: pI.H()
+             }),
+             mI = {
+               setOrientation: pI.I({
+                 orientation: pI.q(["portrait", "landscape", "default"])
+ ... (28 more added lines; see GitHub link above)
```

#### 879. `bundles/bloxd.io/main.js` (Changed code · before: `L19372-L19378` → after: `L19520-L19523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19520-L19523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19520-L19523) · [Before (L19372-L19378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19372-L19378)

```diff
-             const DD = (0, UD.q)();
-             if (null !== DD) return BD(DD.vendor, DD.renderer);
-             const JD = (0, UD.m)();
-             if (null === JD) return null;
-             if ("" === JD.architecture || (0, UD.i)()) {
-               const DD = qD();
-               return null !== DD && SD(JD.vendor, DD) ? DD : null
+             try {
+               return window.self !== window.top && window.top.location.origin !== window.location.origin
+             } catch {
+               return !0
```

#### 880. `bundles/bloxd.io/main.js` (Changed code · before: `L19384-L19406` → after: `L19528-L19532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19528-L19532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19528-L19532) · [Before (L19384-L19406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19384-L19406)

```diff
-             var DD, JD;
-             return function(DD, JD) {
-               if (DD) {
-                 const JD = DD.trim(),
-                   FD = uD.c.test(JD),
-                   kD = function(DD) {
-                     var JD, FD, kD;
-                     const sD = /^angle \((.*)\)$/i.exec(DD);
-                     if (!sD) return DD;
-                     const UD = sD[1].split(", "),
-                       xD = null !== (JD = UD[1]) && void 0 !== JD ? JD : UD[0];
-                     return null !== (FD = null === (kD = /^vulkan [\d.]+ \((.*)\)$/i.exec(xD)) || void 0 === kD ? void 0 : kD[1]) && void 0 !== FD ? FD : xD.replace(/^angle metal renderer:\s*/i, "")
-                   }(JD.replace(uD.c, "")).replace(/\s+(direct3d\d*|d3d\d+|opengl|vulkan|metal)\b.*$/i, ""),
-                   sD = (0, uD.f)(kD),
-                   UD = `${void 0===sD?"":`:${sD}`}${FD?":similar":""}`;
-                 return `${kD.replace(/\(0x[0-9a-f]+\)/gi,"").replace(/\((r|tm)\)|[\xae\u2122]/gi,"").toLowerCase().replace(/[^a-z0-9.-]+/g,"_").replace(/^_+|_+$/g,"").slice(0,64-UD.length)}${UD}`
- ... (7 more removed lines; see GitHub link above)
+             try {
+               return window.self !== window.top
+             } catch {
+               return !0
+             }
```

#### 881. `bundles/bloxd.io/main.js` (Changed code · before: `L19410-L19411` → after: `L19535-L19540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19535-L19540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19535-L19540) · [Before (L19410-L19411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19410-L19411)

```diff
-             c: () => GD,
-             f: () => LD,
+             d: () => pI,
+             g: () => rI
+           })
+         }, , , , (II, JI, iI) => {
+           iI.d(JI, {
+             e: () => rI,
```

#### 882. `bundles/bloxd.io/main.js` (Changed code · before: `L19413` → after: `L19542-L19548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19542-L19548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19542-L19548) · [Before (L19413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19413)

```diff
-             h: () => SD
+             k: () => EI,
+             n: () => uI,
+             r: () => xI,
+             t: () => eI,
+             u: () => PI,
+             v: () => wI,
+             y: () => MI
```

#### 883. `bundles/bloxd.io/main.js` (Changed code · before: `L19415-L19430` → after: `L19550-L19554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19550-L19554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19550-L19554) · [Before (L19415-L19430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19415-L19430)

```diff
-           var kD = FD(946),
-             sD = FD(953),
-             UD = FD(916),
-             xD = FD(105),
-             dD = FD(938),
-             uD = FD(951);
-           const pD = "iosMemCut",
-             zD = new Set(Object.values(kD.e).flatMap((DD => DD.filter((DD => {
-               let [JD] = DD;
-               return kD.j.includes(JD)
-             })).flatMap((DD => {
-               let [, JD] = DD;
-               return JD
-             }))))),
-             jD = new uD.c(sD.o, "iosLowMemMsaaFlagOnAt"),
-             tD = "undefined" !== typeof window;
+           var pI = iI(411);
+           const rI = "/__dev/lan-address",
+             mI = "phoneHost",
+             EI = "phoneKey",
+             gI = /^[A-Za-z0-9_-]{16,128}$/;
```

#### 884. `bundles/bloxd.io/main.js` (Changed code · before: `L19432-L19441` → after: `L19556-L19564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19556-L19564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19556-L19564) · [Before (L19432-L19441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19432-L19441)

```diff
-           function eD() {
-             if ("ios" !== (0, xD.getOperatingSystem)()) return !1;
-             const {
-               screenWidth: DD,
-               screenHeight: JD,
-               devicePixelRatio: FD
-             } = (0, dD.g)();
-             return function(DD, JD, FD) {
-               return zD.has((0, kD.l)(DD, JD, FD))
-             }(DD, JD, FD)
+           function wI(II) {
+             var JI, iI, pI, rI;
+             const wI = new URLSearchParams(II),
+               MI = null !== (JI = null === (iI = wI.get(mI)) || void 0 === iI ? void 0 : iI.trim()) && void 0 !== JI ? JI : "",
+               uI = null !== (pI = null === (rI = wI.get(EI)) || void 0 === rI ? void 0 : rI.trim()) && void 0 !== pI ? pI : "";
+             return xI(MI) && gI.test(uI) ? {
+               host: MI,
+               key: uI
+             } : null
```

#### 885. `bundles/bloxd.io/main.js` (Changed code · before: `L19445-L19447` → after: `L19567-L19568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19567-L19568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19567-L19568) · [Before (L19445-L19447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19445-L19447)

```diff
-           function rD() {
-             return tD ? (void 0 === yD && (DD = new URLSearchParams(window.location.search).get(pD), yD = "msaa" === DD || "none" !== DD && null), yD) : null;
-             var DD
+           function MI(II) {
+             return `?${new URLSearchParams({[mI]:II.host,[EI]:II.key}).toString()}`
```

#### 886. `bundles/bloxd.io/main.js` (Changed code · before: `L19450-L19451` → after: `L19571-L19580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19571-L19580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19571-L19580) · [Before (L19450-L19451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19450-L19451)

```diff
-           function GD() {
-             return null !== rD()
+           function uI(II) {
+             const JI = II.toLowerCase();
+             return "localhost" === JI || JI.endsWith(".localhost") || "[::1]" === JI || "::1" === JI || "0.0.0.0" === JI || /^127(\.\d{1,3}){3}$/.test(JI)
+           }
+ 
+           function xI(II) {
+             const JI = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(II);
+             if (null === JI) return !1;
+             const [iI, pI, rI, mI] = JI.slice(1).map(Number);
+             return !(Math.max(iI, pI, rI, mI) > 255) && (10 === iI || 172 === iI && pI >= 16 && pI <= 31 || 192 === iI && 168 === pI)
```

#### 887. `bundles/bloxd.io/main.js` (Changed code · before: `L19455` → after: `L19584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19584) · [Before (L19455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19455)

```diff
-             return void 0 === hD && (hD = eD() && "msaa_off" === UD.e.ios_lowmem_msaa_v1), hD
+             return "undefined" !== typeof window ? window.location.hostname : null
```

#### 888. `bundles/bloxd.io/main.js` (Changed code · before: `L19459-L19460` → after: `L19588-L19590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19588-L19590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19588-L19590) · [Before (L19459-L19460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19459-L19460)

```diff
-             var DD;
-             return !!tD && (null !== (DD = rD()) && void 0 !== DD ? DD : BD() && jD.on())
+             let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pI.c.localDomain,
+               JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kI();
+             return null !== JI && uI(II) && xI(JI) ? JI : II
```

#### 889. `bundles/bloxd.io/main.js` (Changed code · before: `L19464` → after: `L19594-L19598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19594-L19598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19594-L19598) · [Before (L19464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19464)

```diff
-             null === rD() && BD() && jD.read(DD)
+             let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pI.c.localDomain,
+               iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kI();
+             const rI = II.lastIndexOf(":"),
+               mI = rI > II.lastIndexOf("]") ? II.slice(0, rI) : II;
+             return uI(mI) ? `${eI(JI,iI)}${II.slice(mI.length)}` : II
```

#### 890. `bundles/bloxd.io/main.js` (Changed code · before: `L19466` → after: `L19600-L19625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19600-L19625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19600-L19625) · [Before (L19466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19466)

```diff
-         }, , , (DD, JD, FD) => {
+           const DI = String.raw`(?:25[0-5]|2[0-4]\d|1?\d?\d)`;
+           String.raw`(?:10(?:\.${DI}){3}|172\.(?:1[6-9]|2\d|3[01])(?:\.${DI}){2}|192\.168(?:\.${DI}){2})`
+         }, , , , , , (II, JI, iI) => {
+           iI.d(JI, {
+             e: () => wI
+           });
+           var pI = iI(883),
+             rI = iI(874),
+             mI = iI(32),
+             EI = iI(121);
+           const gI = "appCheck";
+           const wI = function() {
+             if (EI.currentUrl.hasSearchParam(gI)) {
+               const II = "1" === EI.currentUrl.getSearchParam(gI);
+               EI.currentUrl.removeSearchParam(gI), II ? mI.k.setItem(gI, "1") : mI.k.removeItem(gI)
+             }
+ ... (10 more added lines; see GitHub link above)
```

#### 891. `bundles/bloxd.io/main.js` (Changed code · before: `L19469` → after: `L19628-L19629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19628-L19629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19628-L19629) · [Before (L19469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19469)

```diff
-             h: () => tD,
+             g: () => MI,
+             j: () => uI,
```

#### 892. `bundles/bloxd.io/main.js` (Changed code · before: `L19471` → after: `L19631-L19633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19631-L19633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19631-L19633) · [Before (L19471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19471)

```diff
-             n: () => jD
+             p: () => PI,
+             r: () => DI,
+             v: () => eI
```

#### 893. `bundles/bloxd.io/main.js` (Changed code · before: `L19473-L19475` → after: `L19635-L19640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19635-L19640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19635-L19640) · [Before (L19473-L19475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19473-L19475)

```diff
-           var kD = FD(923),
-             sD = FD(27),
-             UD = (FD(121), FD(929));
+           var pI = iI(933);
+           const rI = /vmware|svga3d|virtualbox|parallels|hyper-v|qxl|virgl|virtio|red hat|citrix|bochs|qemu|remote display/i,
+             mI = /microsoft basic render|\bwarp\b/i,
+             EI = /llvmpipe|softpipe|swrast|lavapipe|software rasterizer/i,
+             gI = /swiftshader|\bsoftware\b/i,
+             wI = /^(mozilla|webkit|webkit webgl)?$/i;
```

#### 894. `bundles/bloxd.io/main.js` (Changed code · before: `L19478-L19490` → after: `L19643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19643) · [Before (L19478-L19490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19478-L19490)

```diff
-             return function(DD, JD) {
-               const FD = UD.yb[DD].bucketWeights;
-               return (0, kD.d)(FD, JD, DD)
-             }(DD, function(DD) {
-               const JD = `ab_p_${DD}`;
-               let FD = NaN;
-               try {
-                 FD = parseFloat(sD.h.getItem(JD))
-               } catch (kD) {
-                 console.error(`Failed to parse user percentile for "${DD}", defaulting to a random percentile:`, kD)
-               }
-               return (isNaN(FD) || FD < 0 || FD >= 1) && (FD = Math.random()), sD.h.setItem(JD, FD), FD
-             }(DD))
+             return wI.test(II.trim())
```

#### 895. `bundles/bloxd.io/main.js` (Changed code · before: `L19499-L19503` → after: `L19647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19647) · [Before (L19499-L19503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19499-L19503)

```diff
-             const JD = UD.yb[DD].bucketWeights;
-             return Object.entries(JD).some((DD => {
-               let [JD, FD] = DD;
-               return "control" !== JD && FD > 0
-             }))
+             return mI.test(II) || EI.test(II) || gI.test(II)
```

#### 896. `bundles/bloxd.io/main.js` (Changed code · before: `L19508` → after: `L19651-L19653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19651-L19653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19651-L19653) · [Before (L19508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19508)

```diff
-             return `ab_exposed_${DD}`
+             if (null === II) return "no_webgl";
+             const JI = `${II.vendor} ${II.renderer}`;
+             return rI.test(JI) ? "vm" : II.majorPerformanceCaveat && (uI(JI) || MI(II.renderer)) ? "browser_fallback" : mI.test(JI) ? "no_driver" : EI.test(JI) ? "mesa" : gI.test(JI) ? "other_software" : "none"
```

#### 897. `bundles/bloxd.io/main.js` (Changed code · before: `L19512` → after: `L19657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19657) · [Before (L19512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19512)

```diff
-             pD.has(DD) || (pD.add(DD), sD.h.setItem(zD(DD), !0))
+             return "vm" === II || pI.e.includes(II)
```

#### 898. `bundles/bloxd.io/main.js` (Changed code · before: `L19515-L19516` → after: `L19664-L19669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19664-L19669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19664-L19669) · [Before (L19515-L19516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19515-L19516)

```diff
-           function tD(DD) {
-             return pD.has(DD) || !0 === sD.h.getItem(zD(DD))
+           function PI(II, JI) {
+             var iI, pI;
+             const rI = {};
+             (null !== (iI = II.antiAliasing) && void 0 !== iI ? iI : JI.antiAliasing) && JI.antiAliasing && (rI.antiAliasing = II.antiAliasing);
+             const mI = null !== (pI = II.pixelScale) && void 0 !== pI ? pI : JI.pixelScale;
+             return mI < eI.pixelScale && mI === JI.pixelScale && (rI.pixelScale = II.pixelScale), rI
```

#### 899. `bundles/bloxd.io/main.js` (Changed code · before: `L19518` → after: `L19671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19671) · [Before (L19518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19518)

```diff
-         }, , , , , , , (DD, JD, FD) => {
+ 
```

#### 900. `bundles/bloxd.io/main.js` (Changed code · before: `L19520-L19525` → after: `L19673-L19677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19673-L19677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19673-L19677) · [Before (L19520-L19525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19520-L19525)

```diff
-             let kD = 0;
-             for (const UD in DD) kD += DD[UD];
-             let sD = 0;
-             for (const UD in DD)
-               if (sD += DD[UD], DD[UD] > 0 && JD <= sD / kD) return UD;
-             throw new Error(`Failed to determine A/B testing bucket: test key=${FD} user percentile=${JD} bucket weights=${JSON.stringify(DD)}`)
+             const pI = {};
+             var rI, mI;
+             void 0 !== JI.antiAliasing && II.antiAliasing === eI.antiAliasing && (pI.antiAliasing = null !== (rI = JI.antiAliasing) && void 0 !== rI ? rI : iI.antiAliasing);
+             void 0 !== JI.pixelScale && II.pixelScale === eI.pixelScale && (pI.pixelScale = null !== (mI = JI.pixelScale) && void 0 !== mI ? mI : iI.pixelScale);
+             return pI
```

#### 901. `bundles/bloxd.io/main.js` (Changed code · before: `L19528-L19530` → after: `L19681-L19701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19681-L19701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19681-L19701) · [Before (L19528-L19530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19528-L19530)

```diff
-             d: () => kD
-           })
-         }, , , , , , (DD, JD, FD) => {
+             A: () => rI,
+             D: () => EI,
+             H: () => PI,
+             I: () => DI,
+             c: () => kI,
+             d: () => xI,
+             e: () => HI,
+             g: () => wI,
+             i: () => MI,
+             k: () => uI,
+             o: () => pI,
+             s: () => gI,
+             u: () => eI,
+             v: () => LI,
+             w: () => XI
+           });
+ ... (5 more added lines; see GitHub link above)
```

#### 902. `bundles/bloxd.io/main.js` (Changed code · before: `L19532` → after: `L19703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19703) · [Before (L19532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19532)

```diff
-             return DD in iD
+             return rI.includes(II)
```

#### 903. `bundles/bloxd.io/main.js` (Changed code · before: `L19539` → after: `L19736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19736) · [Before (L19539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19539)

```diff
-             I: () => GD,
+             H: () => wI,
```

#### 904. `bundles/bloxd.io/main.js` (Changed code · before: `L19542` → after: `L19739-L19740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19739-L19740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19739-L19740) · [Before (L19542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19542)

```diff
-             O: () => SD,
+             N: () => LI,
+             R: () => XI,
```

#### 905. `bundles/bloxd.io/main.js` (Changed code · before: `L19544-L19545` → after: `L19742-L19795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19742-L19795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19742-L19795) · [Before (L19544-L19545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19544-L19545)

```diff
-             T: () => nD,
-             V: () => qD,
+             b: () => ZI,
+             e: () => eI,
+             g: () => mI,
+             j: () => PI,
+             m: () => uI,
+             q: () => DI,
+             s: () => gI,
+             u: () => qI,
+             x: () => KI
+           });
+           var pI = iI(937),
+             rI = iI(946);
+           const mI = "_unloaded",
+             EI = [...pI.i, "_unloaded"],
+             gI = ["touchOnly", "mouseOnly", "hybrid", "_unloaded"],
+             wI = ["windows", "macos", "linux", "android", "ios", "chrome_os", "other", "_unloaded"],
+ ... (38 more added lines; see GitHub link above)
```

#### 906. `bundles/bloxd.io/main.js` (Changed code · before: `L19548` → after: `L19799-L19801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19799-L19801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19799-L19801) · [Before (L19548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19548)

```diff
-             d: () => UD,
+             bc: () => EI,
+             db: () => xI,
+             dc: () => jI,
```

#### 907. `bundles/bloxd.io/main.js` (Changed code · before: `L19554` → after: `L19805-L19806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19805-L19806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19805-L19806) · [Before (L19554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19554)

```diff
-             ib: () => CD,
+             hb: () => MJ,
+             kb: () => nJ,
```

#### 908. `bundles/bloxd.io/main.js` (Changed code · before: `L19557-L19558` → after: `L19809-L19812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19809-L19812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19809-L19812) · [Before (L19557-L19558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19557-L19558)

```diff
-             ob: () => TD,
-             p: () => zD,
+             o: () => uI,
+             q: () => KJ,
+             qb: () => ZJ,
+             r: () => yJ,
```

#### 909. `bundles/bloxd.io/main.js` (Changed code · before: `L19560-L19563` → after: `L19814-L19818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19814-L19818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19814-L19818) · [Before (L19560-L19563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19560-L19563)

```diff
-             t: () => LD,
-             ub: () => sD,
-             x: () => fD,
-             yb: () => iD
+             tb: () => CJ,
+             v: () => PI,
+             wb: () => cJ,
+             xb: () => xJ,
+             z: () => wI
```

#### 910. `bundles/bloxd.io/main.js` (Changed code · before: `L19565-L19591` → after: `L19820-L19930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19820-L19930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19820-L19930) · [Before (L19565-L19591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19565-L19591)

```diff
-           const sD = "firefox_exempt",
-             UD = "unexposed",
-             xD = "saved_fov",
-             dD = "not_new_device",
-             uD = new Set,
-             pD = "not_ios_lowmem",
-             zD = "not_iphone_lowmem",
-             jD = "not_ios_mid_frames",
-             tD = "not_ios_bloxd_web",
-             eD = "not_ipad_safari_bloxd",
-             yD = "not_party_home",
-             hD = "not_ios15_app",
-             rD = "not_ios_model_workers",
-             GD = "not_ios",
-             BD = "not_old_small_ios",
-             LD = "not_ios_safari",
- ... (11 more removed lines; see GitHub link above)
+           var pI = iI(765),
+             rI = iI(933),
+             mI = iI(952);
+           const EI = {
+               clientArm: "QM",
+               clientChoice: "client_choice",
+               killsDecline: "kills_decline",
+               crazyGamesApp: "crazygames_app",
+               diagRule: "diag_rule",
+               diagArm: "diag_arm",
+               diagClaim: "diag_claim",
+               abBucketsDropped: "ab_buckets_dropped"
+             },
+             gI = ["success", "missing", "invalid", "disabled", "updateRequired", "updating", "other"],
+             wI = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
+             MI = ["mobileAndroid", "mobileIos"],
+ ... (95 more added lines; see GitHub link above)
```

#### 911. `bundles/bloxd.io/main.js` (Changed code · before: `L19593-L19651` → after: `L19932-L19968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19932-L19968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19932-L19968) · [Before (L19593-L19651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19593-L19651)

```diff
-               bedwars_tutorial_v1: {
-                 name: "Bedwars new-player tutorial",
-                 summary: "Whether brand-new Bedwars players are guided through their first game.",
-                 arms: {
-                   off: {
-                     label: "No tutorial (current)",
-                     description: "New players start with no guidance."
-                   },
-                   on: {
-                     label: "Tutorial",
-                     description: "New players are guided to collect coal, then buy wool in the shop."
-                   }
-                 },
-                 bucketWeights: {
-                   off: 50,
-                   on: 50
- ... (43 more removed lines; see GitHub link above)
+               operatingSystem: "DM",
+               platformType: "xM",
+               gpuVendor: "kM",
+               gpuFamily: "hM",
+               softwareRenderer: "jM",
+               iosDeviceClass: "aM",
+               deviceMemory: "SM",
+               screenResolutionBand: "YM",
+               refreshHzBand: "dM",
+               renderBackend: "eM",
+               webgpuFallbackReason: "VM",
+               antiAliasing: "OM",
+               shaderPackActive: "FM",
+               shaderPackShadows: "fM",
+               gpuClass: "qM"
+             },
+ ... (21 more added lines; see GitHub link above)
```

#### 912. `bundles/bloxd.io/main.js` (Changed code · before: `L19653-L19671` → after: `L19970-L20017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19970-L20017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19970-L20017) · [Before (L19653-L19671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19653-L19671)

```diff
-               containment_breach_thumbnail_v1: {
-                 name: "Containment Breach thumbnail",
-                 summary: "Ended 07-22: which picture Containment Breach's game card showed; the red-eyes picture is now everyone's.",
-                 arms: {
-                   redEyes: {
-                     label: "Red eyes",
-                     description: "The thumbnail picture with red eyes."
-                   },
-                   noRedEyes: {
-                     label: "Original picture",
-                     description: "The thumbnail picture it had before, without red eyes."
-                   }
-                 },
-                 bucketWeights: {
-                   redEyes: 50,
-                   noRedEyes: 50
- ... (3 more removed lines; see GitHub link above)
+               knockbackPotionForceAmt: 700 / 30,
+               playerEyeToHeightRatio: .9,
+               crouchingEyeHeightRatio: .75,
+               sittingEyeHeightRatio: .8,
+               Fx: 32,
+               ironChestPasskeyLength: 4,
+               wrongIronChestPasskeyThiefPunishmentDuration: 3e4,
+               defaultChunkHorizAddDistance: 2,
+               defaultChunkVertAddDistance: 2,
+               maxChunkHorizAddDistance: 10,
+               maxChunkVertAddDistance: 3,
+               xe: !0,
+               clientTicksPerSecond: 30,
+               serverTicksPerSecond: 20,
+               saveInterval: 12e4,
+               ke: 6,
+ ... (32 more added lines; see GitHub link above)
```

#### 913. `bundles/bloxd.io/main.js` (Changed code · before: `L19673-L19696` → after: `L20019-L20037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20019-L20037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20019-L20037) · [Before (L19673-L19696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19673-L19696)

```diff
-               skyblock_toll_v1: {
-                 name: "Skyblock hub portal toll",
-                 summary: "Ended 10-30: what brand-new Skyblock players paid to use each gated hub portal; free won and is now everyone's.",
-                 arms: {
-                   toll_5000: {
-                     label: "5,000 coins (old price)",
-                     description: "Each gated hub portal costs 5,000 coins, the old price."
-                   },
-                   toll_250: {
-                     label: "250 coins",
-                     description: "Each gated hub portal costs 250 coins."
-                   },
-                   toll_free: {
-                     label: "Free",
-                     description: "Gated hub portals are free, and the Market visit before them is skipped."
-                   }
- ... (8 more removed lines; see GitHub link above)
+               nonRenameableItems: ["Name Tag", "Book"],
+               ee: 3,
+               maxNumVisibleEntitiesOfSingleType: 100,
+               discordProductionId: rI.i,
+               discordPreprodId: rI.g,
+               googleClientID: "227459723925-s9g283q0q60ja2m18vgsrkaggo5b4i8t.apps.googleusercontent.com",
+               turnstileDisabled: !1 === pI.c.greenlightChecksEnabled,
+               recaptchaDisabled: !1 === pI.c.greenlightChecksEnabled,
+               maxVelocity: 1e3,
+               maxImpulse: 1e3,
+               maxCoord: 4e5,
+               bookshelfBookCount: 6,
+               mailboxBookCount: 10
+             },
+             EI = {
+               serverDisconnected: {
+ ... (3 more added lines; see GitHub link above)
```

#### 914. `bundles/bloxd.io/main.js` (Changed code · before: `L19698-L19716` → after: `L20039-L20042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20039-L20042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20039-L20042) · [Before (L19698-L19716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19698-L19716)

```diff
-               webgl_holdback_v1: {
-                 name: "Some devices kept on WebGL",
-                 summary: "Keeps a share of devices on WebGL by default, to compare frame rates with WebGPU.",
-                 arms: {
-                   lite_default: {
-                     label: "WebGPU (current)",
-                     description: "WebGPU is on by default, the usual setting."
-                   },
-                   webgl_default: {
-                     label: "WebGL",
-                     description: "WebGPU is off by default, so the game draws with WebGL; players can still turn it on."
-                   }
-                 },
-                 bucketWeights: {
-                   lite_default: 95,
-                   webgl_default: 5
- ... (3 more removed lines; see GitHub link above)
+               inactivity: {
+                 code: 4001,
+                 text: "Kicked for inactivity.",
+                 canReconnect: !0
```

#### 915. `bundles/bloxd.io/main.js` (Changed code · before: `L19718-L19741` → after: `L20044-L20047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20044-L20047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20044-L20047) · [Before (L19718-L19741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19718-L19741)

```diff
-               intel_gen9_lite_v1: {
-                 name: "WebGPU on older Intel Windows PCs",
-                 summary: "On Windows PCs with Intel HD or UHD 500-600 series graphics (about 2015 to 2020), which renderer each client defaults to.",
-                 arms: {
-                   lite_default: {
-                     label: "WebGPU on both clients",
-                     description: "The old JS client and the new wasm client both default to WebGPU."
-                   },
-                   wasm_webgpu_default: {
-                     label: "WebGPU on new client (current)",
-                     description: "The new wasm client defaults to WebGPU; the JS client defaults to WebGL."
-                   },
-                   webgl_default: {
-                     label: "WebGL",
-                     description: "Both clients default to WebGL, kept to compare with WebGPU."
-                   }
- ... (8 more removed lines; see GitHub link above)
+               invalidOnjoinArgs: {
+                 code: 4002,
+                 text: "This is a bug in bloxd.\nLeave reason: Invalid onJoin arguments.\n",
+                 canReconnect: !1
```

#### 916. `bundles/bloxd.io/main.js` (Changed code · before: `L19743-L19761` → after: `L20049-L20052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20049-L20052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20049-L20052) · [Before (L19743-L19761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19743-L19761)

```diff
-               gpu_class_webgl_v1: {
-                 name: "WebGPU on GPUs that default to WebGL2",
-                 summary: "On GPUs where the new client defaults to WebGL2, and Windows PCs without full WebGPU, whether some keep WebGPU.",
-                 arms: {
-                   webgpu_default: {
-                     label: "WebGPU",
-                     description: "WebGPU stays the default on these GPUs."
-                   },
-                   webgl_default: {
-                     label: "WebGL2 (current)",
-                     description: "WebGL2 is the default on these GPUs, as it ran faster or failed less there."
-                   }
-                 },
-                 bucketWeights: {
-                   webgpu_default: 10,
-                   webgl_default: 90
- ... (3 more removed lines; see GitHub link above)
+               outdatedVersion: {
+                 code: 4004,
+                 text: "Running outdated client version\nRefresh your page",
+                 canReconnect: !1
```

#### 917. `bundles/bloxd.io/main.js` (Changed code · before: `L19763-L19782` → after: `L20054-L20057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20054-L20057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20054-L20057) · [Before (L19763-L19782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19763-L19782)

```diff
-               gpu_class_webgl_v2_bifrost: {
-                 name: "WebGPU on older Mali Android phones",
-                 summary: "On Android phones with Mali-G31 to G76 graphics, whether a few keep WebGPU as the default instead of WebGL2.",
-                 arms: {
-                   bifrost_webgpu: {
-                     label: "WebGPU",
-                     description: "WebGPU stays the default on these phones."
-                   },
-                   bifrost_webgl2: {
-                     label: "WebGL2 (current)",
-                     description: "WebGL2 is the default on these phones, as their WebGPU froze and loaded slower."
-                   }
-                 },
-                 bucketWeights: {
-                   bifrost_webgpu: 5,
-                   bifrost_webgl2: 95
- ... (4 more removed lines; see GitHub link above)
+               wrongLobbyGame: {
+                 code: 4005,
+                 text: "Invalid lobby game. This is a bug, please report it on discord.",
+                 canReconnect: !1
```

#### 918. `bundles/bloxd.io/main.js` (Changed code · before: `L19784-L19803` → after: `L20059-L20062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20059-L20062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20059-L20062) · [Before (L19784-L19803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19784-L19803)

```diff
-               gpu_class_webgl_v3_adreno6_app: {
-                 name: "WebGL2 on Adreno 6 Android app phones",
-                 summary: "Ended 12-12: Adreno 6xx Android app phones keep WebGPU as the default; WebGL2 was not better and stays as a 5% holdback.",
-                 arms: {
-                   adreno6_webgpu: {
-                     label: "WebGPU (current)",
-                     description: "WebGPU stays the default on these phones."
-                   },
-                   adreno6_webgl2: {
-                     label: "WebGL2",
-                     description: "WebGL2 is the default on these phones."
-                   }
-                 },
-                 bucketWeights: {
-                   adreno6_webgpu: 95,
-                   adreno6_webgl2: 5
- ... (4 more removed lines; see GitHub link above)
+               lobbyDoesntExist: {
+                 code: 4006,
+                 text: "Invalid lobby. This is a bug, please report it on discord.",
+                 canReconnect: !1
```

#### 919. `bundles/bloxd.io/main.js` (Changed code · before: `L19805-L19824` → after: `L20064-L20067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20064-L20067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20064-L20067) · [Before (L19805-L19824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19805-L19824)

```diff
-               gpu_class_webgl_v4_gen11_low: {
-                 name: "WebGPU on Jasper Lake and Elkhart Lake Windows PCs",
-                 summary: "On Windows PCs with Intel Jasper Lake, Elkhart Lake or Lakefield graphics, whether the game defaults to WebGPU or WebGL2.",
-                 arms: {
-                   gen11_low_webgpu: {
-                     label: "WebGPU",
-                     description: "WebGPU is the default on these PCs."
-                   },
-                   gen11_low_webgl2: {
-                     label: "WebGL2",
-                     description: "WebGL2 stays the default on these PCs."
-                   }
-                 },
-                 bucketWeights: {
-                   gen11_low_webgpu: 100,
-                   gen11_low_webgl2: 0
- ... (4 more removed lines; see GitHub link above)
+               invalidOnJoinArgs3: {
+                 code: 4007,
+                 text: "Broken lobby? This is a bug, pls report on discord.",
+                 canReconnect: !1
```

#### 920. `bundles/bloxd.io/main.js` (Changed code · before: `L19826-L19845` → after: `L20069-L20072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20069-L20072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20069-L20072) · [Before (L19826-L19845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19826-L19845)

```diff
-               gpu_class_webgl_v5_n100: {
-                 name: "WebGPU on Intel N100 Windows PCs",
-                 summary: "Rolled back 12-13. On Windows PCs with Intel N100-class graphics (Alder Lake-N, Twin Lake), WebGPU or WebGL2 by default.",
-                 arms: {
-                   n100_webgpu: {
-                     label: "WebGPU",
-                     description: "WebGPU is the default on these PCs."
-                   },
-                   n100_webgl2: {
-                     label: "WebGL2 (current)",
-                     description: "WebGL2 stays the default on these PCs."
-                   }
-                 },
-                 bucketWeights: {
-                   n100_webgpu: 0,
-                   n100_webgl2: 100
- ... (4 more removed lines; see GitHub link above)
+               gameOrPluginKick: {
+                 code: 4008,
+                 text: "",
+                 canReconnect: !1
```

#### 921. `bundles/bloxd.io/main.js` (Changed code · before: `L19847-L19866` → after: `L20074-L20077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20074-L20077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20074-L20077) · [Before (L19847-L19866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19847-L19866)

```diff
-               gpu_class_webgl_v6_cros_intel: {
-                 name: "WebGPU on Intel Chromebooks",
-                 summary: "On Chromebooks with Intel graphics newer than gen 9, whether the game defaults to WebGPU or WebGL2.",
-                 arms: {
-                   cros_intel_webgpu: {
-                     label: "WebGPU",
-                     description: "WebGPU is the default on these Chromebooks."
-                   },
-                   cros_intel_webgl2: {
-                     label: "WebGL2 (current)",
-                     description: "WebGL2 stays the default on these Chromebooks."
-                   }
-                 },
-                 bucketWeights: {
-                   cros_intel_webgpu: 50,
-                   cros_intel_webgl2: 50
- ... (4 more removed lines; see GitHub link above)
+               invalidOnJoinArgs7: {
+                 code: 4009,
+                 text: "Bug in bloxd.\nIssue: Invalid onJoin arguments (7).\n",
+                 canReconnect: !1
```

#### 922. `bundles/bloxd.io/main.js` (Changed code · before: `L19868-L19892` → after: `L20079-L20082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20079-L20082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20079-L20082) · [Before (L19868-L19892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19868-L19892)

```diff
-               vega_igpu_webgpu_v1: {
-                 name: "WebGPU on AMD Ryzen integrated graphics",
-                 summary: "On Windows PCs with AMD Ryzen 4000 or 5000 built-in graphics, whether the game uses WebGPU with one of two hang fixes, or WebGL2.",
-                 arms: {
-                   vega_webgpu_pacing: {
-                     label: "WebGPU, fewer frames queued",
-                     description: "WebGPU is the default, with 2 frames queued, each one watched, and no GPU timing."
-                   },
-                   vega_webgpu_no_indirect: {
-                     label: "WebGPU, no indirect draws",
-                     description: "WebGPU is the default, drawing nothing indirectly."
-                   },
-                   vega_webgl2: {
-                     label: "WebGL2 (current)",
-                     description: "WebGL2 stays the default on these PCs."
-                   }
- ... (9 more removed lines; see GitHub link above)
+               loadDbValsError: {
+                 code: 4010,
+                 text: "Error occured loading database values in onAuth. This is a bug, pls report on discord.",
+                 canReconnect: !0
```

#### 923. `bundles/bloxd.io/main.js` (Changed code · before: `L19894-L19924` → after: `L20084-L20087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20084-L20087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20084-L20087) · [Before (L19894-L19924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19894-L19924)

```diff
-               hotbar_scale_touch_v1: {
-                 name: "Touch hotbar size for new players",
-                 summary: "How big the touch hotbar is by default for new players.",
-                 arms: {
-                   scale_85: {
-                     label: "Smaller",
-                     description: "The touch hotbar is 85% of today's size by default."
-                   },
-                   scale_110: {
-                     label: "Bigger",
-                     description: "The touch hotbar is 110% of today's size by default on landscape phones."
-                   },
-                   scale_120: {
-                     label: "Biggest",
-                     description: "The touch hotbar is 120% of today's size by default on landscape phones."
-                   },
- ... (15 more removed lines; see GitHub link above)
+               noNameError: {
+                 code: 4011,
+                 text: "Account does not have saved name. Try rejoining. If this keeps happening, pls report on discord.",
+                 canReconnect: !0
```

#### 924. `bundles/bloxd.io/main.js` (Changed code · before: `L19926-L19956` → after: `L20089-L20092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20089-L20092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20089-L20092) · [Before (L19926-L19956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19926-L19956)

```diff
-               hotbar_scale_kbm_v1: {
-                 name: "Mouse and keyboard hotbar size for new players",
-                 summary: "How big the hotbar and the bars over it are by default for new mouse and keyboard players.",
-                 arms: {
-                   scale_85: {
-                     label: "Smaller",
-                     description: "The hotbar and its bars are 85% of today's size by default."
-                   },
-                   scale_115: {
-                     label: "Bigger",
-                     description: "The hotbar and its bars are 115% of today's size by default."
-                   },
-                   scale_130: {
-                     label: "Biggest",
-                     description: "The hotbar and its bars are 130% of today's size by default."
-                   },
- ... (15 more removed lines; see GitHub link above)
+               roomDisposedEarlyError: {
+                 code: 4012,
+                 text: "Error: Room was disposed at start of onAuth called. If this happens repeatedly, pls report on discord.",
+                 canReconnect: !0
```

#### 925. `bundles/bloxd.io/main.js` (Changed code · before: `L19958-L19976` → after: `L20094-L20097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20094-L20097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20094-L20097) · [Before (L19958-L19976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19958-L19976)

```diff
-               ios_icon_worker_v1: {
-                 name: "Block icon drawing and iOS crashes",
-                 summary: "On Safari and iOS, whether drawing block icons in a background worker makes the page crash more.",
-                 arms: {
-                   worker: {
-                     label: "Background (current)",
-                     description: "Block icons are drawn in a background worker, as everywhere else."
-                   },
-                   page: {
-                     label: "On the page",
-                     description: "Block icons are drawn on the page itself, as older Safari does."
-                   }
-                 },
-                 bucketWeights: {
-                   worker: 50,
-                   page: 50
- ... (3 more removed lines; see GitHub link above)
+               duplicateLobbyNameError: {
+                 code: 4013,
+                 text: "Error: Server created two rooms with same lobby name. If this happens repeatedly, pls report on discord.",
+                 canReconnect: !0
```

#### 926. `bundles/bloxd.io/main.js` (Changed code · before: `L19978-L19997` → after: `L20099-L20112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20099-L20112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20099-L20112) · [Before (L19978-L19997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19978-L19997)

```diff
-               first_world_setup_v1: {
-                 name: "First My World setup (round 1)",
-                 summary: "Stopped 11-16: whether a player's first My World starts with picking its gamemode and map; too many left before Play.",
-                 arms: {
-                   setup: {
-                     label: "Setup first",
-                     description: "Players pick their world's gamemode and map before it opens."
-                   },
-                   control: {
-                     label: "Straight in",
-                     description: "Players go straight into a Survival world."
-                   }
-                 },
-                 bucketWeights: {
-                   setup: 0,
-                   control: 1
- ... (4 more removed lines; see GitHub link above)
+               idBanned: {
+                 code: 4014,
+                 text: "",
+                 canReconnect: !1
+               },
+               onJoinError: {
+                 code: 4015,
+                 text: "Error during onJoin. This is a bug, pls report on discord.",
+                 canReconnect: !0
+               },
+               serverShuttingDownError: {
+                 code: 4016,
+                 text: "Error: Server is in the middle of the shutdown process. If this happens repeatedly, pls report on discord.",
+                 canReconnect: !1
```

#### 927. `bundles/bloxd.io/main.js` (Changed code · before: `L19999-L20018` → after: `L20114-L20117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20114-L20117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20114-L20117) · [Before (L19999-L20018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19999-L20018)

```diff
-               first_world_setup_v2: {
-                 name: "First My World setup (round 2)",
-                 summary: "Stopped: whether a player's first My World starts with picking its gamemode, map and basic rules.",
-                 arms: {
-                   setup: {
-                     label: "Setup first",
-                     description: "Players pick gamemode, map, day and night, fall damage and guns before the world opens."
-                   },
-                   control: {
-                     label: "Straight in",
-                     description: "Players go straight into a Survival world."
-                   }
-                 },
-                 bucketWeights: {
-                   setup: 0,
-                   control: 1
- ... (4 more removed lines; see GitHub link above)
+               invalidOnjoinArgs4: {
+                 code: 4017,
+                 text: "Bug in bloxd.\nLeave reason: Invalid onJoin arguments.\n",
+                 canReconnect: !1
```

#### 928. `bundles/bloxd.io/main.js` (Changed code · before: `L20020-L20045` → after: `L20119-L20122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20119-L20122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20119-L20122) · [Before (L20020-L20045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L20020-L20045)

```diff
-               first_world_setup_v3: {
-                 name: "First My World popup: Play or options first",
-                 summary: "Whether a player's first My World popup leads with Play, options folded away, or with round 2's options first.",
-                 arms: {
-                   setup: {
-                     label: "Play first",
-                     description: "A popup with one big Play and options behind Customize; closing it starts the world too."
-                   },
-                   v2: {
-                     label: "Options first (round 2)",
-                     description: "Round 2's popup: pick gamemode, map and rules, then Play; closing it makes no world."
-                   },
-                   control: {
-                     label: "Straight in",
-                     description: "Players go straight into a Survival world."
-                   }
- ... (10 more removed lines; see GitHub link above)
+               clientLeftDuringAuth: {
+                 code: 4018,
+                 text: "Client left during onAuth.\nThis is a bug, please report on discord.\n",
+                 canReconnect: !0
```

#### 929. `bundles/bloxd.io/main.js` (Changed code · before: `L20047-L20066` → after: `L20124-L20127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20124-L20127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20124-L20127) · [Before (L20047-L20066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L20047-L20066)

```diff
-               loading_bar_v1: {
-                 name: "Loading screen progress",
-                 summary: "Ended 12-07: how the loading screen shows progress; every player's screen now shows the bar.",
-                 arms: {
-                   ring: {
-                     label: "Logo ring",
-                     description: "A ring around the logo fills as the game loads."
-                   },
-                   bar: {
-                     label: "Progress bar (current)",
-                     description: "A bar fills as the game loads."
-                   }
-                 },
-                 bucketWeights: {
-                   ring: 0,
-                   bar: 1
- ... (4 more removed lines; see GitHub link above)
+               invalidOnJoinArgs5: {
+                 code: 4019,
+                 text: "This is a bug in bloxd.\nIssue: onjoin arguments are invalid.\n",
+                 canReconnect: !1
```

#### 930. `bundles/bloxd.io/main.js` (Changed code · before: `L20068-L20088` → after: `L20129-L20132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20129-L20132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20129-L20132) · [Before (L20068-L20088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L20068-L20088)

```diff
-               world_social_popup_v1: {
-                 name: "World invite popup",
-                 summary: "Ended 12-14: whether a world's invite popup opens by itself as its owner spawns; it now does for every owner.",
-                 arms: {
-                   off: {
-                     label: "Invite icon only",
-                     description: "The popup opens only when the owner taps the invite icon."
-                   },
-                   auto_open: {
-                     label: "Opens by itself (current)",
-                     description: "The popup opens as the owner spawns in their world."
-                   }
-                 },
-                 bucketWeights: {
-                   off: 0,
-                   auto_open: 1
- ... (5 more removed lines; see GitHub link above)
+               VpnIp: {
+                 code: 4020,
+                 text: "Your network's IP is listed as a proxy or VPN.\nIf you use one, turn it off and refresh the page.\n",
+                 canReconnect: !1
```

#### 931. `bundles/bloxd.io/main.js` (Changed code · before: `L20090-L20109` → after: `L20134-L20137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20134-L20137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20134-L20137) · [Before (L20090-L20109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L20090-L20109)

```diff
-               intel_gen78_wasm_v1: {
-                 name: "New client on old Intel GPUs",
-                 summary: "On Intel gen 7-8 graphics (about 2012 to 2015): new wasm client vs old JS client; all now get the new one.",
-                 arms: {
-                   wasm_webgl: {
-                     label: "New client",
-                     description: "The game runs on the new wasm client with WebGL2."
-                   },
-                   js_client: {
-                     label: "Old JS client",
-                     description: "The game runs on the old JS client."
-                   }
-                 },
-                 bucketWeights: {
-                   wasm_webgl: 100,
-                   js_client: 0
- ... (4 more removed lines; see GitHub link above)
+               cannotJoinTwice: {
+                 code: 4022,
+                 text: "Your account is already playing.",
+                 canReconnect: !1
```

#### 932. `bundles/bloxd.io/main.js` (Changed code · before: `L20111-L20135` → after: `L20139-L20142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20139-L20142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20139-L20142) · [Before (L20111-L20135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L20111-L20135)

```diff
-               safari26_lite_v1: {
-                 name: "WebGPU on Safari 26",
-                 summary: "On Safari 26 in the browser (Mac, iPhone; iPads stay on WebGL2), whether the old JS client defaults to WebGPU.",
-                 arms: {
-                   lite_default: {
-                     label: "WebGPU",
-                     description: "WebGPU is the default on Macs and iPhones; iPads keep WebGL2."
-                   },
-                   iphone_lite_default: {
-                     label: "WebGPU on iPhones only",
-                     description: "WebGPU is the default on iPhones only; Macs and iPads get WebGL2."
-                   },
-                   webgl_default: {
-                     label: "WebGL2 (current)",
-                     description: "WebGL2 is the default, the usual setting here."
-                   }
- ... (9 more removed lines; see GitHub link above)
+               banned: {
+                 code: 4023,
+                 text: "",
+                 canReconnect: !1
```

#### 933. `bundles/bloxd.io/main.js` (Changed code · before: `L20137-L20162` → after: `L20144-L20147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20144-L20147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20144-L20147) · [Before (L20137-L20162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L20137-L20162)

```diff
-               onboarding_popup_v1: {
-                 name: "New-player welcome screen",
-                 summary: "Whether a new player's first home page asks for a name and a look.",
-                 arms: {
-                   one_screen: {
-                     label: "Name and look screen",
-                     description: "New players pick a name and a look on one screen."
-                   },
-                   one_screen_signin: {
-                     label: "Name and look with log in",
-                     description: "As the name and look screen, with an optional log in row for guests in the apps."
-                   },
-                   control: {
-                     label: "No screen (current)",
-                     description: "New players land on the home page with nothing shown, as before."
-                   }
- ... (10 more removed lines; see GitHub link above)
+               wrongLobbyVariation: {
+                 code: 4024,
+                 text: "Invalid lobby variation. This is a bug, please report it on discord.",
+                 canReconnect: !1
```

#### 934. `bundles/bloxd.io/main.js` (Changed code · before: `L20164-L20184` → after: `L20149-L20152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20149-L20152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20149-L20152) · [Before (L20164-L20184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L20164-L20184)

```diff
-               ios_lowmem_msaa_v1: {
-                 name: "Antialiasing off on low-memory iOS",
-                 summary: "On iPhones and iPads with 3 GB or less, whether antialiasing off by default cuts crashes (only while switched on).",
-                 arms: {
-                   msaa_off: {
-                     label: "Antialiasing off",
-                     description: "Antialiasing is off by default, to save memory; players can turn it on."
-                   },
-                   control: {
-                     label: "Usual default (current)",
-                     description: "Antialiasing keeps its usual default."
-                   }
-                 },
-                 bucketWeights: {
-                   msaa_off: 50,
-                   control: 50
- ... (5 more removed lines; see GitHub link above)
+               loadProxyTypeError: {
+                 code: 4025,
+                 text: "Error occured loading proxy type in onAuth. This is a bug, pls report on discord.",
+                 canReconnect: !0
```

#### 935. `bundles/bloxd.io/main.js` (Changed code · before: `L20186-L20216` → after: `L20154-L20177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20154-L20177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20154-L20177) · [Before (L20186-L20216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L20186-L20216)

```diff
-               save_prompt_where_v1: {
-                 name: "Where guests are asked to save",
-                 summary: "Where a guest who plays is asked to log in to keep their progress, beyond today's homepage pop-up (not CrazyGames).",
-                 arms: {
-                   in_game: {
-                     label: "Card in the game",
-                     description: "A small corner card at a calm moment after 10 minutes of play."
-                   },
-                   exit_sheet: {
-                     label: "Ask on leaving",
-                     description: "A sheet asks them to save when they press Leave Lobby."
-                   },
-                   hud_chip: {
-                     label: "Save button",
-                     description: "A small Save button in the corner from 5 minutes of play."
-                   },
- ... (15 more removed lines; see GitHub link above)
+               loadRecaptchaError: {
+                 code: 4026,
+                 text: "Error occured loading recaptcha values in onAuth. This is a bug, pls report on discord.",
+                 canReconnect: !1
+               },
+               socialPlayerAttemptJoinError: {
+                 code: 4027,
+                 text: "Error occured during social playerAttemptJoin in onAuth.\nYour account may be playing in another tab or location.\nThis is a bug, pls report on discord.",
+                 canReconnect: !1
+               },
+               socialPlayerAttemptJoinFail: {
+                 code: 4028,
+                 text: "Social playerAttemptJoin failed.\nYour account may be playing in another tab or location.\nThis is a bug, pls report on discord.",
+                 canReconnect: !1
+               },
+               roomDisposedLateError: {
+ ... (8 more added lines; see GitHub link above)
```

#### 936. `bundles/bloxd.io/main.js` (Changed code · before: `L20218-L20238` → after: `L20179-L20182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20179-L20182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20179-L20182) · [Before (L20218-L20238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L20218-L20238)

```diff
-               save_prompt_look_v1: {
-                 name: "Save prompt wording",
-                 summary: "What the save pop-up says to a guest (not CrazyGames).",
-                 arms: {
-                   value: {
-                     label: "Save your progress",
-                     description: "Says how long they played and that guest progress lives only in this browser."
-                   },
-                   classic: {
-                     label: "Log in (current)",
-                     description: 'Today\'s "Log in to keep your progress".'
-                   }
-                 },
-                 bucketWeights: {
-                   value: 1,
-                   classic: 1
- ... (5 more removed lines; see GitHub link above)
+               failedConnectionArgs2: {
+                 code: 4031,
+                 text: "This is a bug in bloxd.\nLeave reason: Failed to fully verify join. Code 2.\nPlease report on discord if this repeatedly happens.",
+                 canReconnect: !0
```

#### 937. `bundles/bloxd.io/main.js` (Changed code · before: `L20240-L20260` → after: `L20184-L20187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20184-L20187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20184-L20187) · [Before (L20240-L20260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L20240-L20260)

```diff
-               app_prompt_ingame_v1: {
-                 name: "Get the app, in the game",
-                 summary: "Phone and tablet browser players on bloxd.io are also asked to get the app inside a game.",
-                 arms: {
-                   in_game: {
-                     label: "Card in the game",
-                     description: "A small corner card at a calm moment after 10 minutes of play."
-                   },
-                   control: {
-                     label: "Homepage only (current)",
-                     description: "Only today's homepage pop-up."
-                   }
-                 },
-                 bucketWeights: {
-                   in_game: 1,
-                   control: 1
- ... (5 more removed lines; see GitHub link above)
+               invalidOnJoinArgs6: {
+                 code: 4032,
+                 text: "Bug in bloxd.\nIssue: Invalid onJoin arguments (6).\n",
+                 canReconnect: !1
```

#### 938. `bundles/bloxd.io/main.js` (Changed code · before: `L20262-L20282` → after: `L20189-L20192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20189-L20192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20189-L20192) · [Before (L20262-L20282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L20262-L20282)

```diff
-               daily_drop_ingame_v1: {
-                 name: "Daily chest ready, in the game",
-                 summary: "Players are told in the game when their Lucky Skin Block is ready.",
-                 arms: {
-                   toast: {
-                     label: "Card in the game",
-                     description: "A card at 3 minutes of play, once per chest, opening the Store over the game."
-                   },
-                   control: {
-                     label: "Homepage only (current)",
-                     description: "Only the homepage pointer and the Store."
-                   }
-                 },
-                 bucketWeights: {
-                   toast: 0,
-                   control: 1
- ... (5 more removed lines; see GitHub link above)
+               invalidOnJoinArgs8: {
+                 code: 4033,
+                 text: "Bug in bloxd.\nIssue: Invalid onJoin arguments (8).\n",
+                 canReconnect: !1
```

#### 939. `bundles/bloxd.io/main.js` (Changed code · before: `L20284-L20304` → after: `L20194-L20197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20194-L20197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20194-L20197) · [Before (L20284-L20304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L20284-L20304)

```diff
-               ios_iphone_lowmem_v1: {
-                 name: "Lighter memory use on iPhones",
-                 summary: "On iPhone Safari, except models known to have 6 GB, whether using less memory cuts crashes.",
-                 arms: {
-                   lighter: {
-                     label: "Lighter memory",
-                     description: "When memory runs high, the game frees stored sounds and sheds load, such as render distance."
-                   },
-                   control: {
-                     label: "Usual memory (current)",
-                     description: "Memory is used as usual."
-                   }
-                 },
-                 bucketWeights: {
-                   lighter: 0,
-                   control: 1
- ... (5 more removed lines; see GitHub link above)
+               invalidOnJoinArgs9: {
+                 code: 4034,
+                 text: "Bloxd is (probably) updating.\nPlease refresh your page and try again in a few minutes.\nIf this keeps happening, please report on discord.",
+                 canReconnect: !1
```

#### 940. `bundles/bloxd.io/main.js` (Changed code · before: `L20306-L20326` → after: `L20199-L20202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20199-L20202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20199-L20202) · [Before (L20306-L20326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L20306-L20326)

```diff
-               ios_mid_frames_v1: {
-                 name: "Extra frames on 120 Hz iPhones and iPads",
-                 summary: "On iPhones and iPads with 120 Hz screens, whether drawing an extra frame between the usual ones makes turning smoother.",
-                 arms: {
-                   mid_frames: {
-                     label: "Extra in-between frames",
-                     description: "Between its usual frames the game draws one more, turning the camera by the latest touch."
-                   },
-                   control: {
-                     label: "Usual frames (current)",
-                     description: "The game draws its frames as usual."
-                   }
-                 },
-                 bucketWeights: {
-                   mid_frames: 10,
-                   control: 90
- ... (5 more removed lines; see GitHub link above)
+               kickedDuringOnAuth: {
+                 code: 4035,
+                 text: "You were kicked before joining the game.\nYour account is likely playing in another tab or location.\nPlease report on discord if this keeps happening.",
+                 canReconnect: !1
```

#### 941. `bundles/bloxd.io/main.js` (Changed code · before: `L20328-L20353` → after: `L20204-L20207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20204-L20207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20204-L20207) · [Before (L20328-L20353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L20328-L20353)

```diff
-               ios_banner_v1: {
-                 name: "Lighter banner ads on iOS",
-                 summary: "On bloxd.io in an iPhone or iPad browser, whether fewer or unloaded banner ads cut crashes.",
-                 arms: {
-                   clear: {
-                     label: "Unload hidden banners",
-                     description: "A banner ad seen for 3 s, then hidden for 30 s, is unloaded instead of kept in the background."
-                   },
-                   nobanner: {
-                     label: "No in-game banners",
-                     description: "No banner ads on the respawn screen, in-game menu or inventory, and hidden ones are unloaded."
-                   },
-                   control: {
-                     label: "Usual banners (current)",
-                     description: "Banner ads show and stay loaded as usual."
-                   }
- ... (10 more removed lines; see GitHub link above)
+               tooManyRoomsInCreation: {
+                 code: 4036,
+                 text: "Lobby creation failed.\nToo many rooms in creation.\nPlease report on discord if this keeps happening.",
+                 canReconnect: !0
```

#### 942. `bundles/bloxd.io/main.js` (Changed code · before: `L20355-L20374` → after: `L20209-L20212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20209-L20212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20209-L20212) · [Before (L20355-L20374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L20355-L20374)

```diff
-               auto_pickup_v1: {
-                 bucketWeights: {
-                   on: 10,
-                   off: 90
-                 },
-                 recordCcuAnalytics: !0,
-                 ccuAnalyticsOtherLabels: ["game_name_with_variation"],
-                 primaryMetric: "day_play_minutes",
-                 name: "Drops fly to your inventory",
-                 summary: "Whether drops from broken blocks and killed mobs flying straight into the inventory keeps players playing longer.",
-                 arms: {
-                   on: {
-                     label: "Auto pickup",
-                     description: "Drops fly to the player and go into the inventory; full inventory leaves them on the ground."
-                   },
-                   off: {
- ... (4 more removed lines; see GitHub link above)
+               pluginOnPlayerAuthFailed: {
+                 code: 4037,
+                 text: "You were kicked before joining the game.\nThis is likely a bug in game-plugin code.\nPlease report on discord if this keeps happening.",
+                 canReconnect: !1
```

#### 943. `bundles/bloxd.io/main.js` (Changed code · before: `L20376-L20395` → after: `L20214-L20217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20214-L20217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20214-L20217) · [Before (L20376-L20395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L20376-L20395)

```diff
-               safari27_lite_v1: {
-                 name: "WebGPU on iPadOS 27",
-                 summary: "On iPads on iPadOS 27 in the browser, whether the old JS client defaults to WebGPU.",
-                 arms: {
-                   lite_default: {
-                     label: "WebGPU",
-                     description: "WebGPU is the default on iPads."
-                   },
-                   webgl_default: {
-                     label: "WebGL2 (current)",
-                     description: "WebGL2 is the default on iPads."
-                   }
-                 },
-                 bucketWeights: {
-                   lite_default: 10,
-                   webgl_default: 90
- ... (4 more removed lines; see GitHub link above)
+               gameOnPlayerAuthFailed: {
+                 code: 4038,
+                 text: "You were kicked before joining the game.\nThis is likely a bug in game code.\nPlease report on discord if this keeps happening.",
+                 canReconnect: !1
```

#### 944. `bundles/bloxd.io/main.js` (Changed code · before: `L20397-L20422` → after: `L20219-L20222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20219-L20222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20219-L20222) · [Before (L20397-L20422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L20397-L20422)

```diff
-               loading_character_v1: {
-                 bucketWeights: {
-                   immediate: 1,
-                   at_ready: 0,
-                   control: 0
-                 },
-                 recordCcuAnalytics: !0,
-                 ccuAnalyticsOtherLabels: ["site_used"],
-                 ccuFromExposure: !0,
-                 primaryMetric: "return_day_1",
-                 name: "Your character on the loading screen",
-                 summary: "Ended 12-03: every player's loading screen shows their character and party from the start.",
-                 arms: {
-                   immediate: {
-                     label: "From the start (current)",
-                     description: "Your character and party stand on the loading screen as soon as it shows."
- ... (10 more removed lines; see GitHub link above)
+               onCreateDbPromisesFail: {
+                 code: 4039,
+                 text: "Lobby creation failed.\nDb promises were rejected.\nPlease report on discord if this keeps happening.",
+                 canReconnect: !0
```

#### 945. `bundles/bloxd.io/main.js` (Changed code · before: `L20424-L20444` → after: `L20224-L20232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20224-L20232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20224-L20232) · [Before (L20424-L20444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L20424-L20444)

```diff
-               enter_prompt_navy_v1: {
-                 name: "Plain prompt after leaving fullscreen",
-                 summary: "In game on Android and desktop browsers, whether a plain prompt after leaving fullscreen keeps players playing.",
-                 arms: {
-                   navy: {
-                     label: "Plain navy",
-                     description: "After leaving fullscreen, the Enter Bloxd prompt is plain navy with the game hidden behind it."
-                   },
-                   control: {
-                     label: "Blurred game (current)",
-                     description: "After leaving fullscreen, the Enter Bloxd prompt shows the blurred game behind it."
-                   }
-                 },
-                 bucketWeights: {
-                   navy: 1,
-                   control: 1
- ... (5 more removed lines; see GitHub link above)
+               onAuthDbPromisesFail: {
+                 code: 4040,
+                 text: "Player auth failed.\nDb promises were rejected.\nPlease report on discord if this keeps happening.",
+                 canReconnect: !0
+               },
+               unknownOnCreateError: {
+                 code: 4041,
+                 text: "Unknown error during onCreate.\nThis is a bug, please report on discord.",
+                 canReconnect: !0
```

#### 946. `bundles/bloxd.io/main.js` (Changed code · before: `L20446-L20466` → after: `L20234-L20237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20234-L20237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20234-L20237) · [Before (L20446-L20466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L20446-L20466)

```diff
-               new_player_games_v1: {
-                 name: "Great First Games row for new players",
-                 summary: "New players on bloxd.io and the apps: does a first-week row of the player-made games new players return to bring more back?",
-                 arms: {
-                   row: {
-                     label: "Great First Games row",
-                     description: "A row below Top Games of player-made games new players come back from most."
-                   },
-                   control: {
-                     label: "No row (current)",
-                     description: "The homepage stays as it is."
-                   }
-                 },
-                 bucketWeights: {
-                   row: 0,
-                   control: 1
- ... (5 more removed lines; see GitHub link above)
+               errorGettingGame: {
+                 code: 4042,
+                 text: "Error getting game.\nThis is a bug, please report on discord.",
+                 canReconnect: !1
```

#### 947. `bundles/bloxd.io/main.js` (Changed code · before: `L20468-L20492` → after: `L20239-L20242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20239-L20242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20239-L20242) · [Before (L20468-L20492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L20468-L20492)

```diff
-               smp2_first_goal_v1: {
-                 name: "SMP first goal",
-                 summary: "For players new to the Bloxd SMP: today's one-step tutorial, a five-step Starter Path card, or the portal first.",
-                 bucketWeights: {
-                   starter_path: 0,
-                   portal_first: 0,
-                   control: 1
-                 },
-                 arms: {
-                   starter_path: {
-                     label: "Starter Path",
-                     description: "A card with five steps, from selling the starter dirt to a first wood pickaxe, then 100 gold."
-                   },
-                   portal_first: {
-                     label: "Portal first",
-                     description: "A card with two steps: jump into the portal, then chop 3 logs."
- ... (9 more removed lines; see GitHub link above)
+               malformedPacket: {
+                 code: 4043,
+                 text: "Malformed packet.\nThis is a bug, please report on discord.",
+                 canReconnect: !1
```

#### 948. `bundles/bloxd.io/main.js` (Changed code · before: `L20494-L20513` → after: `L20244-L20247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20244-L20247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20244-L20247) · [Before (L20494-L20513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L20494-L20513)

```diff
-               smp2_landing_v1: {
-                 name: "SMP safe first landings",
-                 summary: "For players new to the Bloxd SMP: where the portal drops them on their first three trips.",
-                 bucketWeights: {
-                   safe: 0,
-                   control: 1
-                 },
-                 arms: {
-                   safe: {
-                     label: "Safe landings",
-                     description: "The first three portal trips land in a forest at least 150 blocks from any protected base."
-                   },
-                   control: {
-                     label: "Anywhere (current)",
-                     description: "Each trip lands anywhere 100 to 9,999 blocks out."
-                   }
- ... (4 more removed lines; see GitHub link above)
+               failedConnectionArgs3: {
+                 code: 4044,
+                 text: "This is a bug in bloxd.\nLeave reason: Failed to fully verify join. Code 3.\nPlease report on discord if this repeatedly happens.",
+                 canReconnect: !1
```

#### 949. `bundles/bloxd.io/main.js` (Changed code · before: `L20515-L20534` → after: `L20249-L20252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20249-L20252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20249-L20252) · [Before (L20515-L20534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L20515-L20534)

```diff
-               smp2_starter_kit_v1: {
-                 name: "SMP starter kit",
-                 summary: "For players new to the Bloxd SMP: tools and food on their first portal landing.",
-                 bucketWeights: {
-                   kit: 0,
-                   control: 1
-                 },
-                 arms: {
-                   kit: {
-                     label: "Starter kit",
-                     description: "A wood pickaxe, a wood axe and 3 bread on the first landing."
-                   },
-                   control: {
-                     label: "No kit (current)",
-                     description: "Nothing extra."
-                   }
- ... (4 more removed lines; see GitHub link above)
+               invalidOnJoinArgs10: {
+                 code: 4045,
+                 text: "Bug in bloxd.\nIssue: Invalid onJoin arguments (10).\n",
+                 canReconnect: !1
```

#### 950. `bundles/bloxd.io/main.js` (Changed code · before: `L20536-L20555` → after: `L20254-L20257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20254-L20257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20254-L20257) · [Before (L20536-L20555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L20536-L20555)

```diff
-               smp2_return_gift_v1: {
-                 name: "SMP come-back gift",
-                 summary: "For players new to the Bloxd SMP: an Iron Pickaxe promised for coming back the next day.",
-                 bucketWeights: {
-                   tomorrow_gift: 0,
-                   control: 1
-                 },
-                 arms: {
-                   tomorrow_gift: {
-                     label: "Come-back gift",
-                     description: "A minute in, a card promises an Iron Pickaxe; a visit at least 12 hours later gives it."
-                   },
-                   control: {
-                     label: "No gift (current)",
-                     description: "Nothing promised."
-                   }
- ... (4 more removed lines; see GitHub link above)
+               invalidOnJoinArgs11: {
+                 code: 4046,
+                 text: "Bug in bloxd.\nIssue: Invalid onJoin arguments (11).\n",
+                 canReconnect: !1
```

#### 951. `bundles/bloxd.io/main.js` (Changed code · before: `L20557-L20577` → after: `L20259-L20262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20259-L20262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20259-L20262) · [Before (L20557-L20577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L20557-L20577)

```diff
-               ios_model_workers_v1: {
-                 name: "One model worker on the iPad app",
-                 summary: "On iPads without an M chip in the iOS app, whether building 3D models on one worker, not two, cuts crashes.",
-                 arms: {
-                   one: {
-                     label: "One model worker",
-                     description: "3D models build on one background worker, to save memory."
-                   },
-                   control: {
-                     label: "Two model workers (current)",
-                     description: "3D models build on two background workers, as before."
-                   }
-                 },
-                 bucketWeights: {
-                   one: 50,
-                   control: 50
- ... (5 more removed lines; see GitHub link above)
+               invalidOnJoinArgs12: {
+                 code: 4047,
+                 text: "Bug in bloxd.\nIssue: Invalid onJoin arguments (12).\n",
+                 canReconnect: !1
```

#### 952. `bundles/bloxd.io/main.js` (Changed code · before: `L20579-L20599` → after: `L20264-L20267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20264-L20267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20264-L20267) · [Before (L20579-L20599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L20579-L20599)

```diff
-               ios_oldramp_v1: {
-                 name: "First-play ramp on old small iOS",
-                 summary: "Stopped 12-12: whether a first-play ramp on 2-3 GB iOS 16 and older devices cuts crashes; it didn't, so no ramp.",
-                 arms: {
-                   ramp: {
-                     label: "First-play ramp",
-                     description: "After joining, view distance and model loads step up as memory allows."
-                   },
-                   control: {
-                     label: "No ramp (current)",
-                     description: "After joining, everything loads at once, as before."
-                   }
-                 },
-                 bucketWeights: {
-                   ramp: 0,
-                   control: 100
- ... (5 more removed lines; see GitHub link above)
+               failedConnectionArgs4: {
+                 code: 4048,
+                 text: "This is a bug in bloxd.\nLeave reason: Failed to fully verify join. Code 4.\nPlease report on discord if this repeatedly happens.",
+                 canReconnect: !1
```

#### 953. `bundles/bloxd.io/main.js` (Changed code · before: `L20601-L20621` → after: `L20269-L20272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20269-L20272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20269-L20272) · [Before (L20601-L20621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L20601-L20621)

```diff
-               gifting_system_v1: {
-                 name: "Gifting system",
-                 summary: "Gift senders: wraps, messages and gift openings, against today's gifts (accounts, split by the server).",
-                 arms: {
-                   gifting: {
-                     label: "Wraps and messages",
-                     description: "Senders pick wraps and messages, and gifts open with a show."
-                   },
-                   control: {
-                     label: "Today's gifts (current)",
-                     description: "Gifts send and arrive as they do today."
-                   }
-                 },
-                 bucketWeights: {
-                   gifting: 1,
-                   control: 1
- ... (5 more removed lines; see GitHub link above)
+               failedConnectionArgs5: {
+                 code: 4049,
+                 text: "This is a bug in bloxd.\nLeave reason: Failed to fully verify join. Code 5.\nPlease report on discord if this repeatedly happens.",
+                 canReconnect: !1
```

#### 954. `bundles/bloxd.io/main.js` (Changed code · before: `L20623-L20642` → after: `L20274-L20277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20274-L20277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20274-L20277) · [Before (L20623-L20642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L20623-L20642)

```diff
-               post_match_screen_v1: {
-                 name: "Match results screen",
-                 summary: "After a session-mode match, whether players see a results screen or today's text line.",
-                 arms: {
-                   results: {
-                     label: "Results screen",
-                     description: "Victory or Defeat, the winners, every player's stats with Advanced stats, MVP and SVPs, and Play Again."
-                   },
-                   control: {
-                     label: "Text line (current)",
-                     description: 'The usual "team wins" text over the match.'
-                   }
-                 },
-                 bucketWeights: {
-                   results: 1,
-                   control: 1
- ... (4 more removed lines; see GitHub link above)
+               gameOrPluginOnPlayerAuthRejected: {
+                 code: 4050,
+                 text: "",
+                 canReconnect: !1
```

#### 955. `bundles/bloxd.io/main.js` (Changed code · before: `L20644-L20674` → after: `L20279-L20282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20279-L20282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20279-L20282) · [Before (L20644-L20674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L20644-L20674)

```diff
-               cg_first_screen_v1: {
-                 name: "CrazyGames first screen",
-                 summary: "What a new CrazyGames player's first home page shows.",
-                 arms: {
-                   control: {
-                     label: "Current page",
-                     description: "Today's home page."
-                   },
-                   hero_bedwars: {
-                     label: "Big Bedwars card",
-                     description: "A big Play now card for Bedwars above Top Games, until they've started 3 games."
-                   },
-                   hero_factory: {
-                     label: "Big Factory card",
-                     description: "A big Play now card for Build a Factory 2 above Top Games, until 3 games."
-                   },
- ... (15 more removed lines; see GitHub link above)
+               failedDownloadPlayerSchematic: {
+                 code: 4052,
+                 text: "The schematic failed to download. The schematic may have been deleted or there was an error in the download process.\nIf you believe this is a bug, please report on discord.",
+                 canReconnect: !1
```

#### 956. `bundles/bloxd.io/main.js` (Changed code · before: `L20676-L20701` → after: `L20284-L20287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20284-L20287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20284-L20287) · [Before (L20676-L20701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L20676-L20701)

```diff
-               cg_save_progress_v1: {
-                 name: "CrazyGames save your progress",
-                 summary: "Whether CrazyGames guests back from 10+ minutes of play are asked to log in to save their progress.",
-                 arms: {
-                   control: {
-                     label: "Sign-in prompt only (current)",
-                     description: "Only the existing sign-in prompt."
-                   },
-                   home_card: {
-                     label: "Home page card",
-                     description: "A card above Top Games on each return home once they have played 10+ minutes that visit, until closed."
-                   },
-                   popup: {
-                     label: "Popup",
-                     description: "The same ask as a popup, once per device."
-                   }
- ... (10 more removed lines; see GitHub link above)
+               schematicNotPublished: {
+                 code: 4053,
+                 text: "The game you're trying to join isn't available to play.",
+                 canReconnect: !1
```

#### 957. `bundles/bloxd.io/main.js` (Changed code · before: `L20703-L20723` → after: `L20289-L20292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20289-L20292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20289-L20292) · [Before (L20703-L20723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L20703-L20723)

```diff
-               classic_home_v1: {
-                 name: "Old home page for new players",
-                 summary: "Whether new players do better on the home page from before September's redesign.",
-                 arms: {
-                   control: {
-                     label: "Current page",
-                     description: "Today's home page."
-                   },
-                   classic: {
-                     label: "Old home page",
-                     description: "The narrow friends strip, the header with its button row, a second page of Top Games and 8 games per row."
-                   }
-                 },
-                 bucketWeights: {
-                   control: 1,
-                   classic: 0
- ... (5 more removed lines; see GitHub link above)
+               invalidCustomGame: {
+                 code: 4054,
+                 text: "Invalid custom game.\nIf you believe this is a bug, please report on discord.",
+                 canReconnect: !1
```

#### 958. `bundles/bloxd.io/main.js` (Changed code · before: `L20725-L20745` → after: `L20294-L20297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20294-L20297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20294-L20297) · [Before (L20725-L20745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L20725-L20745)

```diff
-               mobile_home_v1: {
-                 name: "Mobile home page",
-                 summary: "Whether phones and tablets do better on a home page laid out for them.",
-                 arms: {
-                   new_home: {
-                     label: "Mobile home page",
-                     description: "A home page, nav bar and page chrome laid out for phones and tablets."
-                   },
-                   control: {
-                     label: "Current page",
-                     description: "Today's home page."
-                   }
-                 },
-                 bucketWeights: {
-                   new_home: 50,
-                   control: 50
- ... (5 more removed lines; see GitHub link above)
+               lobbyIsFull: {
+                 code: 4055,
+                 text: "Lobby is full",
+                 canReconnect: !1
```

#### 959. `bundles/bloxd.io/main.js` (Changed code · before: `L20747-L20768` → after: `L20299-L20302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20299-L20302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20299-L20302) · [Before (L20747-L20768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L20747-L20768)

```diff
-               portrait_fov_v1: {
-                 name: "Wider view when upright",
-                 summary: "Whether upright screens (phones, tablets, tall windows) get a wider default field of view, for players with no view setting saved.",
-                 arms: {
-                   wide: {
-                     label: "Wider view",
-                     description: "Upright screens default to a wider view; sideways play is unchanged."
-                   },
-                   control: {
-                     label: "Current view (current)",
-                     description: "Upright screens keep today's default view setting (120)."
-                   }
-                 },
-                 bucketWeights: {
-                   wide: 1,
-                   control: 1
- ... (6 more removed lines; see GitHub link above)
+               customGameUpdated: {
+                 code: 4056,
+                 text: "This custom game has been updated.",
+                 canReconnect: !0
```

#### 960. `bundles/bloxd.io/main.js` (Changed code · before: `L20770-L20810` → after: `L20304-L20307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20304-L20307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20304-L20307) · [Before (L20770-L20810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L20770-L20810)

```diff
-               interest_picker_v1: {
-                 name: "Ask new players what they like to play",
-                 summary: "New players on bloxd.io and the apps: does asking what they like to play, and showing those games first, bring more back?",
-                 arms: {
-                   strip_reorder: {
-                     label: "Strip, picks first",
-                     description: "A strip above Top Games asks what they like to play; the picked kinds of game move to the front."
-                   },
-                   strip_ask: {
-                     label: "Strip, nothing moves",
-                     description: "The same strip, but the homepage stays as it is: what asking alone does."
-                   },
-                   strip_row: {
-                     label: "Strip, Picked for you row",
-                     description: "The same strip; the picks fill a Picked for you row above Top Games instead."
-                   },
- ... (25 more removed lines; see GitHub link above)
+               customGameNoLongerPlayable: {
+                 code: 4057,
+                 text: "The game has been unpublished and is no longer playable.\nIf you believe this is a bug, please report on discord.",
+                 canReconnect: !1
```

#### 961. `bundles/bloxd.io/main.js` (Changed code · before: `L20812-L20832` → after: `L20309-L20312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20309-L20312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20309-L20312) · [Before (L20812-L20832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L20812-L20832)

```diff
-               rotate_prompt_v1: {
-                 name: "Turn your phone prompt",
-                 summary: "How a game that needs a sideways screen asks a phone held upright to turn.",
-                 arms: {
-                   turn_prompt: {
-                     label: "Turning phone",
-                     description: "A phone turning sideways on a loop, with a button to play upright instead."
-                   },
-                   control: {
-                     label: "Rotate Screen (current)",
-                     description: 'Today\'s rotate icon with "Rotate Screen" text and a Hide button.'
-                   }
-                 },
-                 bucketWeights: {
-                   turn_prompt: 90,
-                   control: 10
- ... (5 more removed lines; see GitHub link above)
+               tooManyRequests: {
+                 code: 4058,
+                 text: "We have received too many requests.\nPlease try rejoining.",
+                 canReconnect: !0
```

#### 962. `bundles/bloxd.io/main.js` (Changed code · before: `L20834-L20853` → after: `L20314-L20317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20314-L20317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20314-L20317) · [Before (L20834-L20853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L20834-L20853)

```diff
-               khr_warm_links_v1: {
-                 name: "Intel Windows WebGL2 shader link pacing",
-                 summary: "Whether compiling shaders one at a time after the world first shows cuts freezes on newer Intel Windows PCs' WebGL2.",
-                 arms: {
-                   capped: {
-                     label: "One at a time",
-                     description: "Shaders compiled after the world first shows go one at a time."
-                   },
-                   control: {
-                     label: "As made",
-                     description: "Shaders compiled after the world first shows all compile as they are made."
-                   }
-                 },
-                 bucketWeights: {
-                   capped: 90,
-                   control: 10
- ... (4 more removed lines; see GitHub link above)
+               lobbyCantBeCreated: {
+                 code: 4059,
+                 text: "Lobby cannot be created. This is a bug, please report it on discord.",
+                 canReconnect: !0
```

#### 963. `bundles/bloxd.io/main.js` (Changed code · before: `L20855-L20874` → after: `L20319-L20322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20319-L20322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20319-L20322) · [Before (L20855-L20874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L20855-L20874)

```diff
-               khr_warm_gate_v1: {
-                 name: "Intel Windows WebGL2 idle shader warm-up",
-                 summary: "Whether compiling warm-up shaders only while the player is idle cuts freezes in play on Intel Windows PCs' WebGL2.",
-                 arms: {
-                   gate_on: {
-                     label: "While idle",
-                     description: "Warm-up shaders after the world first shows compile only while the player is idle."
-                   },
-                   gate_off: {
-                     label: "Any time",
-                     description: "Warm-up shaders after the world first shows compile one at a time, whatever the player does."
-                   }
-                 },
-                 bucketWeights: {
-                   gate_on: 50,
-                   gate_off: 50
- ... (4 more removed lines; see GitHub link above)
+               inactivityCode2: {
+                 code: 4060,
+                 text: "Kicked for inactivity. Code 2",
+                 canReconnect: !1
```

#### 964. `bundles/bloxd.io/main.js` (Changed code · before: `L20876-L20896` → after: `L20324-L20342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20324-L20342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20324-L20342) · [Before (L20876-L20896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L20876-L20896)

```diff
-               firefox_check_on_page_v1: {
-                 name: "Firefox browser check on the page",
-                 summary: "In Firefox, whether running the browser check unseen on the page, not in a hidden popup, asks fewer players to click.",
-                 arms: {
-                   on_page: {
-                     label: "Unseen on the page",
-                     description: "The browser check runs on the page, unseen; its popup shows only if Cloudflare asks for a click."
-                   },
-                   control: {
-                     label: "In the hidden popup (current)",
-                     description: "The browser check runs inside the closed popup, which shows if Cloudflare asks for a click."
-                   }
-                 },
-                 bucketWeights: {
-                   on_page: 0,
-                   control: 1
- ... (5 more removed lines; see GitHub link above)
+               inactivityCode3: {
+                 code: 4061,
+                 text: "Kicked for inactivity. Code 3",
+                 canReconnect: !1
+               },
+               missingIp: {
+                 code: 4062,
+                 text: "This is a bug in bloxd.\nLeave reason: Failed to fully verify join. Code 6.\nPlease report on discord if this repeatedly happens.",
+                 canReconnect: !1
+               },
+               schematicBanned: {
+                 code: 4063,
+                 text: "The game you're trying to join has been banned.",
+                 canReconnect: !1
+               },
+               adminClosedLobby: {
+ ... (3 more added lines; see GitHub link above)
```

#### 965. `bundles/bloxd.io/main.js` (Changed code · before: `L20898-L20923` → after: `L20344-L20347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20344-L20347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20344-L20347) · [Before (L20898-L20923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L20898-L20923)

```diff
-               login_ask_v1: {
-                 name: "Ask guests with 20+ minutes to log in",
-                 summary: "Whether guests with 20+ minutes of account play are asked on the home page to log in, by a banner or a popup (not CrazyGames).",
-                 arms: {
-                   banner: {
-                     label: "Top banner",
-                     description: "A line at the top of the home page with Log in, until closed."
-                   },
-                   popup: {
-                     label: "Popup",
-                     description: "The login popup, titled Save your progress, once per device."
-                   },
-                   control: {
-                     label: "Sign-in prompt only (current)",
-                     description: "Only the existing sign-in prompt."
-                   }
- ... (10 more removed lines; see GitHub link above)
+               unknownOnAuthError: {
+                 code: 4065,
+                 text: "Unknown error during onAuth. This is a bug, please report on discord.",
+                 canReconnect: !0
```

#### 966. `bundles/bloxd.io/main.js` (Changed code · before: `L20925-L20945` → after: `L20349-L20352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20349-L20352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20349-L20352) · [Before (L20925-L20945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L20925-L20945)

```diff
-               ios_jsfloor_v1: {
-                 name: "iOS memory budget counts JS",
-                 summary: "On iOS Safari, whether a memory budget that counts the browser's JavaScript memory cuts crashes.",
-                 arms: {
-                   floor: {
-                     label: "Budget counts JS",
-                     description: "Fewer chunks kept from the start, and memory shed sooner, on lower-memory devices."
-                   },
-                   control: {
-                     label: "Usual budget (current)",
-                     description: "The memory budget as before."
-                   }
-                 },
-                 bucketWeights: {
-                   floor: 50,
-                   control: 50
- ... (5 more removed lines; see GitHub link above)
+               invalidOnJoinArgs2: {
+                 code: 4066,
+                 text: "Bug in bloxd.\nIssue: Invalid onJoin arguments (2).\n",
+                 canReconnect: !1
```

#### 967. `bundles/bloxd.io/main.js` (Changed code · before: `L20947-L20967` → after: `L20354-L20357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20354-L20357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20354-L20357) · [Before (L20947-L20967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L20947-L20967)

```diff
-               android_prejoin_warm_v1: {
-                 name: "Shader warm-up before joining on Android",
-                 summary: "Android Chrome-engine pages on WebGPU: does preparing first-view shaders before joining load games faster? Load time decides.",
-                 arms: {
-                   on: {
-                     label: "Warm-up before join (current)",
-                     description: "The first view's shaders are prepared at home and while joining."
-                   },
-                   off: {
-                     label: "No warm-up",
-                     description: "The first view's shaders are prepared once the game starts drawing it."
-                   }
-                 },
-                 bucketWeights: {
-                   on: 90,
-                   off: 10
- ... (5 more removed lines; see GitHub link above)
+               roomOutOfMemory: {
+                 code: 4067,
+                 text: "Lobby has run out of memory.",
+                 canReconnect: !0
```

#### 968. `bundles/bloxd.io/main.js` (Changed code · before: `L20969-L20993` → after: `L20359-L20361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20359-L20361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20359-L20361) · [Before (L20969-L20993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L20969-L20993)

```diff
-               android_held_frames_v1: {
-                 name: "Frozen frames on Android browsers",
-                 summary: "On Android browsers playing the new client, two ways to stop the picture freezing for seconds while the graphics chip catches up.",
-                 arms: {
-                   flush: {
-                     label: "Send frames on at once",
-                     description: "Each finished frame is sent to the graphics chip straight away."
-                   },
-                   pause_compiles: {
-                     label: "Pause shader prep",
-                     description: "Shaders prepared in the background wait while frames are stuck, and go one at a time."
-                   },
-                   control: {
-                     label: "As before (current)",
-                     description: "Frames and background shader prep as before."
-                   }
- ... (9 more removed lines; see GitHub link above)
+               webSocketRateLimit: {
+                 code: 4068,
+                 text: "We have received too many requests.\nPlease try rejoining."
```

#### 969. `bundles/bloxd.io/main.js` (Changed code · before: `L20995-L21016` → after: `L20363-L20366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20363-L20366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20363-L20366) · [Before (L20995-L21016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L20995-L21016)

```diff
-               shader_pack_preset_v1: {
-                 name: "Shader pack on by default",
-                 summary: "Whether players who can run shader packs and have none get the Low preset by default.",
-                 arms: {
-                   low: {
-                     label: "Low preset",
-                     description: "The Low shader pack preset is on by default, from their first game."
-                   },
-                   control: {
-                     label: "No pack (current)",
-                     description: "No shader pack: Bloxd as it looks today."
-                   }
-                 },
-                 bucketWeights: {
-                   low: 1,
-                   control: 1
- ... (6 more removed lines; see GitHub link above)
+               kickedBeforeJoinFinished: {
+                 code: 4069,
+                 text: "You were kicked from the game.",
+                 canReconnect: !1
```

#### 970. `bundles/bloxd.io/main.js` (Changed code · before: `L21018-L21037` → after: `L20368-L20371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20368-L20371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20368-L20371) · [Before (L21018-L21037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21018-L21037)

```diff
-               containment_breach_tutorial_v1: {
-                 name: "Containment Breach tutorial",
-                 summary: "For players new to Containment Breach: the tutorial first, or straight into a Normal run.",
-                 bucketWeights: {
-                   control: 50,
-                   direct: 50
-                 },
-                 arms: {
-                   control: {
-                     label: "Tutorial (current)",
-                     description: "A first visit starts with the solo tutorial."
-                   },
-                   direct: {
-                     label: "Straight to Normal",
-                     description: "A first visit skips the tutorial and joins a Normal run, with the same starting rewards."
-                   }
- ... (4 more removed lines; see GitHub link above)
+               worldCodeTimeout: {
+                 code: 4070,
+                 text: "This world's custom code has an error and stopped responding.",
+                 canReconnect: !0
```

#### 971. `bundles/bloxd.io/main.js` (Changed code · before: `L21039-L21063` → after: `L20373-L20376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20373-L20376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20373-L20376) · [Before (L21039-L21063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21039-L21063)

```diff
-               ios26_app_webgpu_hold_v1: {
-                 name: "WebGL2 in the iOS app on iOS 26",
-                 summary: "In the iOS app on iOS 26, whether holding it off WebGPU, or pausing shader packs alone, cuts freezes.",
-                 arms: {
-                   webgl_hold: {
-                     label: "WebGL2, packs paused",
-                     description: "The game draws with WebGL2; shader packs and the WebGPU setting are paused on the device."
-                   },
-                   webgpu_packs_paused: {
-                     label: "Packs paused",
-                     description: "Shader packs are paused on the device; the WebGPU setting works as before."
-                   },
-                   control: {
-                     label: "As before (current)",
-                     description: "Shader packs and the WebGPU setting work as before."
-                   }
- ... (9 more removed lines; see GitHub link above)
+               roomWorkerCrashed: {
+                 code: 4071,
+                 text: "This lobby stopped unexpectedly.",
+                 canReconnect: !0
```

#### 972. `bundles/bloxd.io/main.js` (Changed code · before: `L21065-L21085` → after: `L20378-L20381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20378-L20381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20378-L20381) · [Before (L21065-L21085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21065-L21085)

```diff
-               quality_probe_v1: {
-                 name: "Sharper picture on weak phones",
-                 summary: "On phones with weak graphics chips, whether the new client tries a sharper picture again only where it costs almost no frame rate.",
-                 arms: {
-                   step_up: {
-                     label: "Try sharper when cheap",
-                     description: "After a slowdown lowers the picture's sharpness, it goes back up only where that keeps 98% of the frame rate."
-                   },
-                   control: {
-                     label: "As before (current)",
-                     description: "The picture's sharpness steps down and back up as before."
-                   }
-                 },
-                 bucketWeights: {
-                   step_up: 1,
-                   control: 1
- ... (5 more removed lines; see GitHub link above)
+               serverRoomLimitReached: {
+                 code: 4072,
+                 text: "This server has no space for a new lobby. Please try rejoining.",
+                 canReconnect: !0
```

#### 973. `bundles/bloxd.io/main.js` (Changed code · before: `L21087-L21107` → after: `L20383-L20386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20383-L20386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20383-L20386) · [Before (L21087-L21107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21087-L21107)

```diff
-               inventory_character_v1: {
-                 bucketWeights: {
-                   control: 1,
-                   beside: 1
-                 },
-                 recordCcuAnalytics: !0,
-                 ccuAnalyticsOtherLabels: ["site_used"],
-                 ccuFromExposure: !0,
-                 primaryMetric: "visit_play_minutes",
-                 name: "Your character in the inventory",
-                 summary: "Whether showing the player's own character, in their skin and armour, beside the inventory makes them play longer.",
-                 arms: {
-                   control: {
-                     label: "Current inventory",
-                     description: "The inventory as today, with no character."
-                   },
- ... (5 more removed lines; see GitHub link above)
+               serverUpdating: {
+                 code: 4073,
+                 text: "Bloxd is updating.",
+                 canReconnect: !0
```

#### 974. `bundles/bloxd.io/main.js` (Changed code · before: `L21109-L21129` → after: `L20388-L20391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20388-L20391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20388-L20391) · [Before (L21109-L21129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21109-L21129)

```diff
-               pvr_app_pixels_v1: {
-                 name: "Coarser picture in the Android app on PowerVR",
-                 summary: "In the Android app on PowerVR graphics chips, whether drawing slightly bigger pixels stops the app freezing.",
-                 arms: {
-                   coarser: {
-                     label: "Coarser pixels",
-                     description: "The game draws one pixel size coarser than it would, all session."
-                   },
-                   control: {
-                     label: "As before (current)",
-                     description: "The picture's sharpness steps down and back up as before."
-                   }
-                 },
-                 bucketWeights: {
-                   coarser: 0,
-                   control: 1
- ... (5 more removed lines; see GitHub link above)
+               wasmClientNotAllowed: {
+                 code: 4074,
+                 text: "This server can't run this version of Bloxd yet. Please try again later.",
+                 canReconnect: !1
```

#### 975. `bundles/bloxd.io/main.js` (Changed code · before: `L21131-L21151` → after: `L20393-L20396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20393-L20396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20393-L20396) · [Before (L21131-L21151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21131-L21151)

```diff
-               pvr_app_fps_cap_v1: {
-                 name: "30 fps cap in the Android app on PowerVR",
-                 summary: "In the Android app on PowerVR graphics chips, whether capping the game at 30 frames a second stops the app freezing.",
-                 arms: {
-                   cap30: {
-                     label: "30 fps cap",
-                     description: "In a game, the game draws at most 30 frames a second."
-                   },
-                   control: {
-                     label: "No cap (current)",
-                     description: "The game draws as fast as the screen and chip allow."
-                   }
-                 },
-                 bucketWeights: {
-                   cap30: 0,
-                   control: 1
- ... (5 more removed lines; see GitHub link above)
+               missingLobbyVariation: {
+                 code: 4075,
+                 text: "Pick a mode first, e.g. /play/bedwars_solo",
+                 canReconnect: !1
```

#### 976. `bundles/bloxd.io/main.js` (Changed code · before: `L21153-L21173` → after: `L20398-L20401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20398-L20401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20398-L20401) · [Before (L21153-L21173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21153-L21173)

```diff
-               ipad_no970_v1: {
-                 name: "No 970-wide in-game banners on iPad",
-                 summary: "On bloxd.io in iPad Safari, whether in-game banners no wider than 728 px cut crashes.",
-                 arms: {
-                   no970: {
-                     label: "No 970-wide in-game banners",
-                     description: "Respawn, in-game menu and inventory banners use 728x90 instead of 970x250 or 970x90."
-                   },
-                   control: {
-                     label: "Usual banners (current)",
-                     description: "In-game banners take the largest size that fits, as today."
-                   }
-                 },
-                 bucketWeights: {
-                   no970: 0,
-                   control: 1
- ... (5 more removed lines; see GitHub link above)
+               customGameTakenDown: {
+                 code: 4076,
+                 text: "This game was removed by moderators.",
+                 canReconnect: !1
```

#### 977. `bundles/bloxd.io/main.js` (Changed code · before: `L21175-L21194` → after: `L20403-L20406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20403-L20406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20403-L20406) · [Before (L21175-L21194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21175-L21194)

```diff
-               wasm_boot_after_matchmake_v1: {
-                 name: "Boot frames after matchmaking (wasm)",
-                 summary: "On the new client's play page, whether starting the first frames only once matchmaking answers gets players into games sooner.",
-                 arms: {
-                   after_answer: {
-                     label: "After matchmaking",
-                     description: "The first frames start once matchmaking answers, at most 1.5 s later."
-                   },
-                   control: {
-                     label: "At once (current)",
-                     description: "The first frames start as soon as the client boots."
-                   }
-                 },
-                 bucketWeights: {
-                   after_answer: 20,
-                   control: 80
- ... (4 more removed lines; see GitHub link above)
+               accountPendingDeletion: {
+                 code: 4077,
+                 text: "This account is being deleted.\nRefresh the page to restore it.",
+                 canReconnect: !1
```

#### 978. `bundles/bloxd.io/main.js` (Changed code · before: `L21196-L21214` → after: `L20408-L20411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20408-L20411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20408-L20411) · [Before (L21196-L21214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21196-L21214)

```diff
-               cpu_warm_links_v1: {
-                 name: "Shader prep on software-drawn Windows PCs",
-                 summary: "Ended 12-10: Windows PCs drawing the new client without a graphics chip now prepare shaders one at a time, which cut freezes.",
-                 arms: {
-                   capped: {
-                     label: "One at a time (current)",
-                     description: "Shaders prepared after the world first shows go one at a time."
-                   },
-                   uncapped: {
-                     label: "As made",
-                     description: "Shaders prepared after the world first shows all go as they are made."
-                   }
-                 },
-                 bucketWeights: {
-                   capped: 1,
-                   uncapped: 0
- ... (3 more removed lines; see GitHub link above)
+               reviewLobbyEmpty: {
+                 code: 4078,
+                 text: "No one is in this lobby to review.",
+                 canReconnect: !1
```

#### 979. `bundles/bloxd.io/main.js` (Changed code · before: `L21216-L21236` → after: `L20413-L20613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20413-L20613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20413-L20613) · [Before (L21216-L21236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21216-L21236)

```diff
-               ios_old_joincut_v1: {
-                 name: "Lighter join on old iOS",
-                 summary: "On iOS 16 and older iPhones and iPads with little memory, whether a join that holds less at once cuts crashes.",
-                 arms: {
-                   cut: {
-                     label: "Lighter join",
-                     description: "Game code downloads as a larger file the page compiles directly, without a decoding step."
-                   },
-                   control: {
-                     label: "Usual join (current)",
-                     description: "The join loads as before."
-                   }
-                 },
-                 bucketWeights: {
-                   cut: 0,
-                   control: 100
- ... (5 more removed lines; see GitHub link above)
+               discordActivityGuestUnconfirmed: {
+                 code: 4079,
+                 text: "Couldn't confirm you're in this Discord Activity.\nSign in with Discord, or relaunch the Activity.",
+                 canReconnect: !1
+               }
+             };
+ 
+           function gI(II) {
+             return II < EI.serverDisconnected.code
+           }
+           const wI = atob("I0lW"),
+             MI = new Set;
+           for (const uI in EI) {
+             const II = EI[uI].code;
+             if (MI.has(II)) throw new Error(`Duplicate leave code: ${II}`);
+             MI.add(II)
+ ... (185 more added lines; see GitHub link above)
```

#### 980. `bundles/bloxd.io/main.js` (Changed code · before: `L21238-L21258` → after: `L20615-L20617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20615-L20617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20615-L20617) · [Before (L21238-L21258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21238-L21258)

```diff
-               ios15app_tier_v1: {
-                 name: "Lighter iOS 15 app",
-                 summary: "In the iOS app on iOS 15, whether freeing memory players can't see cuts crashes.",
-                 arms: {
-                   tier: {
-                     label: "Lighter",
-                     description: "Model building, a few images and a timing probe hold less memory; the game looks the same."
-                   },
-                   control: {
-                     label: "As before (current)",
-                     description: "Memory use as before."
-                   }
-                 },
-                 bucketWeights: {
-                   tier: 0,
-                   control: 100
- ... (5 more removed lines; see GitHub link above)
+               XI = function(II, JI, iI) {
+                 var pI = String(II);
+                 return !pI || pI.length >= JI ? II : "" + Array(JI + 1 - pI.length).join(iI) + II
```

#### 981. `bundles/bloxd.io/main.js` (Changed code · before: `L21260-L21271` → after: `L20619-L20626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20619-L20626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20619-L20626) · [Before (L21260-L21271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21260-L21271)

```diff
-               store_featured_v1: {
-                 name: "Featured characters in the Store",
-                 summary: "Whether the Store's front page sells more with HyperRank at half width beside featured characters and a mix of characters below.",
-                 arms: {
-                   control: {
-                     label: "Today's Store (current)",
-                     description: "HyperRank across the page, then bundles, then characters dearest first."
-                   },
-                   featured: {
-                     label: "Featured characters",
-                     description: "HyperRank at half width beside a mythic and two legendaries, then bundles, then characters of mixed tiers."
-                   }
+               HI = {
+                 s: XI,
+                 z: function(II) {
+                   var JI = -II.utcOffset(),
+                     iI = Math.abs(JI),
+                     pI = Math.floor(iI / 60),
+                     rI = iI % 60;
+                   return (JI <= 0 ? "+" : "-") + XI(pI, 2, "0") + ":" + XI(rI, 2, "0")
```

#### 982. `bundles/bloxd.io/main.js` (Changed code · before: `L21273-L21275` → after: `L20628-L20634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20628-L20634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20628-L20634) · [Before (L21273-L21275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21273-L21275)

```diff
-                 bucketWeights: {
-                   control: 1,
-                   featured: 1
+                 m: function II(JI, iI) {
+                   if (JI.date() < iI.date()) return -II(iI, JI);
+                   var pI = 12 * (iI.year() - JI.year()) + (iI.month() - JI.month()),
+                     rI = JI.clone().add(pI, MI),
+                     mI = iI - rI < 0,
+                     EI = JI.clone().add(pI + (mI ? -1 : 1), MI);
+                   return +(-(pI + (iI - rI) / (mI ? rI - EI : EI - rI)) || 0)
```

#### 983. `bundles/bloxd.io/main.js` (Changed code · before: `L21277-L21292` → after: `L20636-L20637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20636-L20637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20636-L20637) · [Before (L21277-L21292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21277-L21292)

```diff
-                 recordCcuAnalytics: !1,
-                 ccuFromExposure: !0,
-                 primaryMetric: "visit_play_minutes"
-               },
-               join_wait_prewarm_v1: {
-                 name: "Unseen warm-up while joining (new client)",
-                 summary: "On the new client, whether drawing unseen warm-up looks while a join waits on the network cuts hitches once the world shows.",
-                 arms: {
-                   join_waits: {
-                     label: "In the join's waits",
-                     description: "The warm-up looks draw over the loading screen while the join waits on the network."
-                   },
-                   control: {
-                     label: "After the first view (current)",
-                     description: "The warm-up looks draw in idle moments after the world first shows."
-                   }
+                 a: function(II) {
+                   return II < 0 ? Math.ceil(II) || 0 : Math.floor(II)
```

#### 984. `bundles/bloxd.io/main.js` (Changed code · before: `L21294-L21296` → after: `L20639-L20651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20639-L20651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20639-L20651) · [Before (L21294-L21296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21294-L21296)

```diff
-                 bucketWeights: {
-                   join_waits: 1,
-                   control: 9
+                 p: function(II) {
+                   return {
+                     M: MI,
+                     y: xI,
+                     w: wI,
+                     d: gI,
+                     D: kI,
+                     h: EI,
+                     m: mI,
+                     s: rI,
+                     ms: pI,
+                     Q: uI
+                   } [II] || String(II || "").toLowerCase().replace(/s$/, "")
```

#### 985. `bundles/bloxd.io/main.js` (Changed code · before: `L21298-L21299` → after: `L20653-L20655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20653-L20655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20653-L20655) · [Before (L21298-L21299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21298-L21299)

```diff
-                 recordCcuAnalytics: !1,
-                 primaryMetric: "visit_play_minutes"
+                 u: function(II) {
+                   return void 0 === II
+                 }
```

#### 986. `bundles/bloxd.io/main.js` (Changed code · before: `L21301-L21319` → after: `L20657-L20662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20657-L20662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20657-L20662) · [Before (L21301-L21319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21301-L21319)

```diff
-               prepaint_near_v1: {
-                 name: "In-game UI drawn early (new client)",
-                 summary: "On the new client, whether drawing the hidden in-game UI once behind the loading screen cuts hitches as the world shows.",
-                 arms: {
-                   near: {
-                     label: "Drawn behind loading screen",
-                     description: "The in-game UI draws once, unseen, behind the loading screen before the world shows."
-                   },
-                   control: {
-                     label: "Drawn as it shows (current)",
-                     description: "The in-game UI first draws as the world shows."
-                   }
-                 },
-                 bucketWeights: {
-                   near: 1,
-                   control: 9
- ... (3 more removed lines; see GitHub link above)
+               qI = "en",
+               hI = {};
+             hI[qI] = LI;
+             var ZI = "$isDayjsObject",
+               KI = function(II) {
+                 return II instanceof CI || !(!II || !II[ZI])
```

#### 987. `bundles/bloxd.io/main.js` (Changed code · before: `L21321-L21339` → after: `L20664-L20676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20664-L20676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20664-L20676) · [Before (L21321-L21339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21321-L21339)

```diff
-               wasm_fill_any_cores_v1: {
-                 name: "Game code kept for returning players (new client)",
-                 summary: "On the new client, whether keeping the game's code in the browser cache on every device cuts load work for returning players.",
-                 arms: {
-                   any_cores: {
-                     label: "Kept on every device",
-                     description: "The game's code is kept in the browser cache on any device with a known, non-cellular link."
-                   },
-                   control: {
-                     label: "On 2 cores or fewer (current)",
-                     description: "The game's code is kept in the browser cache only on devices with 2 cores or fewer."
-                   }
-                 },
-                 bucketWeights: {
-                   any_cores: 0,
-                   control: 1
- ... (3 more removed lines; see GitHub link above)
+               yI = function II(JI, iI, pI) {
+                 var rI;
+                 if (!JI) return qI;
+                 if ("string" == typeof JI) {
+                   var mI = JI.toLowerCase();
+                   hI[mI] && (rI = mI), iI && (hI[mI] = iI, rI = mI);
+                   var EI = JI.split("-");
+                   if (!rI && EI.length > 1) return II(EI[0])
+                 } else {
+                   var gI = JI.name;
+                   hI[gI] = JI, rI = gI
+                 }
+                 return !pI && rI && (qI = rI), rI || !pI && qI
```

#### 988. `bundles/bloxd.io/main.js` (Changed code · before: `L21341-L21361` → after: `L20678-L20681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20678-L20681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20678-L20681) · [Before (L21341-L21361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21341-L21361)

```diff
-               portrait_game_row_v1: {
-                 name: "Sideways game rows on upright phones",
-                 summary: "Upright phones: whether each home page custom game section shows its 6 games as a sideways row instead of a 3x2 grid.",
-                 arms: {
-                   row: {
-                     label: "Sideways row",
-                     description: "Each section's 6 games sit in one row; the later ones are reached by scrolling right."
-                   },
-                   control: {
-                     label: "3x2 grid (current)",
-                     description: "Each section shows its 6 games in two lines of three."
-                   }
-                 },
-                 bucketWeights: {
-                   row: 1,
-                   control: 1
- ... (5 more removed lines; see GitHub link above)
+               cI = function(II, JI) {
+                 if (KI(II)) return II.clone();
+                 var iI = "object" == typeof JI ? JI : {};
+                 return iI.date = II, iI.args = arguments, new CI(iI)
```

#### 989. `bundles/bloxd.io/main.js` (Changed code · before: `L21363-L21373` → after: `L20683-L20768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20683-L20768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20683-L20768) · [Before (L21363-L21373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21363-L21373)

```diff
-               strip_defer_app_v1: {
-                 name: "App home page work after the Block Pass art",
-                 summary: "On the apps, whether starting party figures, game preloads and the update popup after the Block Pass art speeds up the home page.",
-                 arms: {
-                   after_strip: {
-                     label: "After the art shows",
-                     description: "The party figures, game preloads and update popup start once the Block Pass art has shown."
-                   },
-                   control: {
-                     label: "As the page loads (current)",
-                     description: "The party figures, game preloads and update popup start as the home page loads."
+               nI = HI;
+             nI.l = yI, nI.i = KI, nI.w = function(II, JI) {
+               return cI(II, {
+                 locale: JI.$L,
+                 utc: JI.$u,
+                 x: JI.$x,
+                 $offset: JI.$offset
+               })
+             };
+             var CI = function() {
+                 function LI(II) {
+                   this.$L = yI(II.locale, null, !0), this.parse(II), this.$x = this.$x || II.x || {}, this[ZI] = !0
+                 }
+                 var XI = LI.prototype;
+                 return XI.parse = function(II) {
+                   this.$d = function(II) {
+ ... (70 more added lines; see GitHub link above)
```

#### 990. `bundles/bloxd.io/main.js` (Changed code · before: `L21375-L21393` → after: `L20770-L20917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20770-L20917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20770-L20917) · [Before (L21375-L21393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21375-L21393)

```diff
-                 },
-                 bucketWeights: {
-                   after_strip: 0,
-                   control: 1
-                 },
-                 recordCcuAnalytics: !1,
-                 primaryMetric: "visit_play_minutes"
-               },
-               inventory_drag_perf_v1: {
-                 name: "Faster inventory dragging",
-                 summary: "On every device, whether redrawing only the inventory slots that change while dragging items makes the inventory lighter.",
-                 arms: {
-                   on: {
-                     label: "Only changed slots",
-                     description: "While dragging, only the slots that change are redrawn; the inventory looks the same."
-                   },
- ... (3 more removed lines; see GitHub link above)
+                 }, XI.endOf = function(II) {
+                   return this.startOf(II, !1)
+                 }, XI.$set = function(II, JI) {
+                   var iI, wI = nI.p(II),
+                     uI = "set" + (this.$u ? "UTC" : ""),
+                     eI = (iI = {}, iI[gI] = uI + "Date", iI[kI] = uI + "Date", iI[MI] = uI + "Month", iI[xI] = uI + "FullYear", iI[EI] = uI + "Hours", iI[mI] = uI + "Minutes", iI[rI] = uI + "Seconds", iI[pI] = uI + "Milliseconds", iI)[wI],
+                     PI = wI === gI ? this.$D + (JI - this.$W) : JI;
+                   if (wI === MI || wI === xI) {
+                     var DI = this.clone().set(kI, 1);
+                     DI.$d[eI](PI), DI.init(), this.$d = DI.set(kI, Math.min(this.$D, DI.daysInMonth())).$d
+                   } else eI && this.$d[eI](PI);
+                   return this.init(), this
+                 }, XI.set = function(II, JI) {
+                   return this.clone().$set(II, JI)
+                 }, XI.get = function(II) {
+                   return this[nI.p(II)]()
+ ... (132 more added lines; see GitHub link above)
```

#### 991. `bundles/bloxd.io/main.js` (Changed code · before: `L21395-L21403` → after: `L20919-L21054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20919-L21054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L20919-L21054) · [Before (L21395-L21403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21395-L21403)

```diff
-                 },
-                 bucketWeights: {
-                   on: 1,
-                   control: 1
-                 },
-                 recordCcuAnalytics: !0,
-                 ccuAnalyticsOtherLabels: ["site_used"],
-                 ccuFromExposure: !0,
-                 primaryMetric: "visit_play_minutes"
+                   return eI ? PI : nI.a(PI)
+                 }, XI.daysInMonth = function() {
+                   return this.endOf(MI).$D
+                 }, XI.$locale = function() {
+                   return hI[this.$L]
+                 }, XI.locale = function(II, JI) {
+                   if (!II) return this.$L;
+                   var iI = this.clone(),
+                     pI = yI(II, JI, !0);
+                   return pI && (iI.$L = pI), iI
+                 }, XI.clone = function() {
+                   return nI.w(this.$d, this)
+                 }, XI.toDate = function() {
+                   return new Date(this.valueOf())
+                 }, XI.toJSON = function() {
+                   return this.isValid() ? this.toISOString() : null
+ ... (120 more added lines; see GitHub link above)
```

#### 992. `bundles/bloxd.io/main.js` (Changed code · before: `L21405-L21420` → after: `L21056-L21078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21056-L21078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L21056-L21078) · [Before (L21405-L21420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21405-L21420)

```diff
-               party_home_v1: {
-                 name: "Party UI before the Play With Friends redesign",
-                 summary: "Whether players make and fill more parties, and play longer, with the Play With Friends party UI or the one before it.",
-                 arms: {
-                   old_party: {
-                     label: "Old party UI",
-                     description: "The Party box (code, Join, Create Party) in the sidebar and Social menu; no party strip or Play With Friends."
-                   },
-                   control: {
-                     label: "Play With Friends (current)",
-                     description: "The party strip, Play With Friends button and popup, and today's Party box."
-                   }
-                 },
-                 bucketWeights: {
-                   old_party: 1,
-                   control: 1
+               JI = {};
+             return function(iI, pI, rI) {
+               var mI, EI = function(II, iI, pI) {
+                   void 0 === pI && (pI = {});
+                   var rI = new Date(II),
+                     mI = function(II, iI) {
+                       void 0 === iI && (iI = {});
+                       var pI = iI.timeZoneName || "short",
+                         rI = II + "|" + pI,
+                         mI = JI[rI];
+                       return mI || (mI = new Intl.DateTimeFormat("en-US", {
+                         hour12: !1,
+                         timeZone: II,
+                         year: "numeric",
+                         month: "2-digit",
+                         day: "2-digit",
+ ... (7 more added lines; see GitHub link above)
```

#### 993. `bundles/bloxd.io/main.js` (Changed code · before: `L21422-L21437` → after: `L21080-L21086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21080-L21086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L21080-L21086) · [Before (L21422-L21437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21422-L21437)

```diff
-                 recordCcuAnalytics: !0,
-                 ccuAnalyticsOtherLabels: ["ld"],
-                 extraLabelValues: [yD],
-                 primaryMetric: "visit_play_minutes"
-               },
-               ios_jsheap_cut_v1: {
-                 name: "Less JS memory on iOS",
-                 summary: "On iPhones and iPads, whether holding less JavaScript in game (no inlined default icons, no kept home page) cuts crashes.",
-                 arms: {
-                   cut: {
-                     label: "Less JS held",
-                     description: "Icons load from one packed file kept outside JS; the home page's game list is freed in game."
-                   },
-                   control: {
-                     label: "Current",
-                     description: "The default pack's inlined icons load 30 s into a game, as before."
+                 gI = function(JI, iI) {
+                   for (var pI = EI(JI, iI), mI = [], gI = 0; gI < pI.length; gI += 1) {
+                     var wI = pI[gI],
+                       MI = wI.type,
+                       uI = wI.value,
+                       xI = II[MI];
+                     xI >= 0 && (mI[xI] = parseInt(uI, 10))
```

#### 994. `bundles/bloxd.io/main.js` (Changed code · before: `L21440-L21459` → after: `L21094-L21109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21094-L21109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L21094-L21109) · [Before (L21440-L21459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21440-L21459)

```diff
-                 bucketWeights: {
-                   cut: 50,
-                   control: 50
-                 },
-                 recordCcuAnalytics: !0,
-                 ccuAnalyticsOtherLabels: ["qu"],
-                 extraLabelValues: [fD],
-                 primaryMetric: "visit_play_minutes"
-               },
-               pause_menu_v1: {
-                 name: "Pause menu",
-                 summary: "Whether a pause menu on Escape, a home page hub and reworked menu pages change how much players play.",
-                 arms: {
-                   pause_menu: {
-                     label: "Pause menu",
-                     description: "Escape opens a pause menu with the menu pages behind it, and the reworked Settings, Store and Social pages."
- ... (4 more removed lines; see GitHub link above)
+                 wI = pI.prototype;
+               wI.tz = function(II, JI) {
+                 void 0 === II && (II = mI);
+                 var iI, pI = this.utcOffset(),
+                   EI = this.toDate(),
+                   gI = EI.toLocaleString("en-US", {
+                     timeZone: II
+                   }),
+                   wI = Math.round((EI - new Date(gI)) / 1e3 / 60),
+                   MI = 15 * -Math.round(EI.getTimezoneOffset() / 15) - wI;
+                 if (Number(MI)) {
+                   if (iI = rI(gI, {
+                       locale: this.$L
+                     }).$set("millisecond", this.$ms).utcOffset(MI, !0), JI) {
+                     var uI = iI.utcOffset();
+                     iI = iI.add(pI - uI, "minute")
```

#### 995. `bundles/bloxd.io/main.js` (Changed code · before: `L21461-L21468` → after: `L21111-L21440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21111-L21440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L21111-L21440) · [Before (L21461-L21468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21461-L21468)

```diff
-                 },
-                 bucketWeights: {
-                   pause_menu: 50,
-                   control: 50
-                 },
-                 recordCcuAnalytics: !0,
-                 ccuAnalyticsOtherLabels: ["ld"],
-                 primaryMetric: "visit_play_minutes"
+                 } else iI = this.utcOffset(0, JI);
+                 return iI.$x.$timezone = II, iI
+               }, wI.offsetName = function(II) {
+                 var JI = this.$x.$timezone || rI.tz.guess(),
+                   iI = EI(this.valueOf(), JI, {
+                     timeZoneName: II
+                   }).find((function(II) {
+                     return "timezonename" === II.type.toLowerCase()
+                   }));
+                 return iI && iI.value
+               };
+               var MI = wI.startOf;
+               wI.startOf = function(II, JI) {
+                 if (!this.$x || !this.$x.$timezone) return MI.call(this, II, JI);
+                 var iI = rI(this.format("YYYY-MM-DD HH:mm:ss:SSS"), {
+                   locale: this.$L
+ ... (314 more added lines; see GitHub link above)
```

#### 996. `bundles/bloxd.io/main.js` (Changed code · before: `L21470-L21490` → after: `L21442-L21447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21442-L21447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L21442-L21447) · [Before (L21470-L21490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21470-L21490)

```diff
-               ios_model_reserve_v1: {
-                 name: "Model worker memory reserve on iOS",
-                 summary: "On iPhones and iPads, whether reserving each 3D model worker's memory at its start, not as it grows, cuts crashes.",
-                 arms: {
-                   reserve: {
-                     label: "Reserve up front",
-                     description: "Each 3D model worker takes its memory once at its start; nothing looks different."
-                   },
-                   control: {
-                     label: "Grow as needed (current)",
-                     description: "Each 3D model worker grows its memory as models build, as before."
-                   }
-                 },
-                 bucketWeights: {
-                   reserve: 50,
-                   control: 50
- ... (5 more removed lines; see GitHub link above)
+               qualcomm: {
+                 adreno4xx: "adreno_3_5",
+                 adreno5xx: "adreno_3_5",
+                 adreno6xx: "adreno_6",
+                 adreno7xx: "adreno_7",
+                 adreno8xx: "adreno_8"
```

#### 997. `bundles/bloxd.io/main.js` (Changed code · before: `L21492-L21511` → after: `L21449-L21452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21449-L21452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L21449-L21452) · [Before (L21492-L21511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21492-L21511)

```diff
-               ios26_webgpu_loss_v1: {
-                 name: "Keep WebGPU after a hidden iOS 26 GPU loss",
-                 summary: "On iOS 26 WebGPU, whether restoring in place after a graphics loss on a hidden page, not reloading on WebGL2, cuts reloads.",
-                 arms: {
-                   fix: {
-                     label: "Restore hidden losses in place",
-                     description: "A graphics loss while the page was hidden restores in place; the game keeps WebGPU."
-                   },
-                   control: {
-                     label: "As before (current)",
-                     description: "A second graphics loss reloads the page onto WebGL2, hidden or not."
-                   }
-                 },
-                 bucketWeights: {
-                   fix: 50,
-                   control: 50
- ... (4 more removed lines; see GitHub link above)
+               powervr: {
+                 rogue: "powervr_rogue",
+                 bseries: "powervr_b_d",
+                 dseries: "powervr_b_d"
```

#### 998. `bundles/bloxd.io/main.js` (Changed code · before: `L21513-L21532` → after: `L21454-L21487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21454-L21487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L21454-L21487) · [Before (L21513-L21532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21513-L21532)

```diff
-               ui_scale_curve_v1: {
-                 name: "In-game UI size on big screens",
-                 summary: "On screens over 576px tall, whether a slightly smaller in-game UI (18px at 1080p, not 19px) changes how much players play.",
-                 arms: {
-                   lower: {
-                     label: "Slightly smaller",
-                     description: "The in-game UI grows less with screen height: 18px at 1080p, about 20px at 1440p, 27px at 4K."
-                   },
-                   control: {
-                     label: "Current size",
-                     description: "The in-game UI is today's size: 19px at 1080p, 21.5px at 1440p, 29.5px at 4K."
-                   }
-                 },
-                 bucketWeights: {
-                   lower: 50,
-                   control: 50
- ... (4 more removed lines; see GitHub link above)
+               intel: {
+                 gen7: "intel_gen7_8",
+                 gen8: "intel_gen7_8",
+                 gen9: "intel_gen9",
+                 gen11: "intel_gen11",
+                 gen12lp: "intel_xe_lp",
+                 xelpg: "intel_xe_lpg_plus",
+                 xe2lpg: "intel_xe_lpg_plus",
+                 xe3lpg: "intel_xe_lpg_plus",
+                 xe3lpgxs: "intel_xe_lpg_plus",
+                 gen12hp: "intel_arc",
+                 xe2hpg: "intel_arc"
+               },
+               nvidia: {
+                 fermi: "nvidia_pre_turing",
+                 kepler: "nvidia_pre_turing",
+ ... (18 more added lines; see GitHub link above)
```

#### 999. `bundles/bloxd.io/main.js` (Changed code · before: `L21535` → after: `L21590-L21618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21590-L21618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L21590-L21618) · [Before (L21535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21535)

```diff
-         }, , , , , , , , , (DD, JD, FD) => {
+             return qI(JI.vendor, JI.architecture)
+           }
+ 
+           function VI() {
+             var II, JI;
+             return function(II, JI) {
+               if (II) {
+                 const JI = II.trim(),
+                   iI = wI.f.test(JI),
+                   pI = function(II) {
+                     var JI, iI, pI;
+                     const rI = /^angle \((.*)\)$/i.exec(II);
+                     if (!rI) return II;
+                     const mI = rI[1].split(", "),
+                       EI = null !== (JI = mI[1]) && void 0 !== JI ? JI : mI[0];
+                     return null !== (iI = null === (pI = /^vulkan [\d.]+ \((.*)\)$/i.exec(EI)) || void 0 === pI ? void 0 : pI[1]) && void 0 !== iI ? iI : EI.replace(/^angle metal renderer:\s*/i, "")
+ ... (13 more added lines; see GitHub link above)
```

#### 1000. `bundles/bloxd.io/main.js` (Changed code · before: `L21538-L21539` → after: `L21622-L21680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21622-L21680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L21622-L21680) · [Before (L21538-L21539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21538-L21539)

```diff
-             f: () => pD,
-             g: () => xD
+             d: () => eI,
+             h: () => hI
+           });
+           var pI = iI(1007),
+             rI = iI(1015),
+             mI = iI(853),
+             EI = iI(114),
+             gI = iI(998),
+             wI = iI(1012);
+           const MI = "iosMemCut",
+             uI = new Set(Object.values(pI.e).flatMap((II => II.filter((II => {
+               let [JI] = II;
+               return pI.j.includes(JI)
+             })).flatMap((II => {
+               let [, JI] = II;
+               return JI
+ ... (43 more added lines; see GitHub link above)
```

#### 1001. `bundles/bloxd.io/main.js` (Changed code · before: `L21541-L21543` → after: `L21682-L21684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21682-L21684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L21682-L21684) · [Before (L21541-L21543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21541-L21543)

```diff
-           var kD = FD(946),
-             sD = FD(105),
-             UD = FD(944);
+           var pI = iI(1007),
+             rI = iI(114),
+             mI = iI(1005);
```

#### 1002. `bundles/bloxd.io/main.js` (Changed code · before: `L21547` → after: `L21688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L21688) · [Before (L21547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21547)

```diff
-               ...(0, UD.n)(),
+               ...(0, mI.l)(),
```

#### 1003. `bundles/bloxd.io/main.js` (Changed code · before: `L21555` → after: `L21696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L21696) · [Before (L21555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21555)

```diff
-             return Math.min(DD.screenWidth, DD.screenHeight) >= kD.h ? DD.hardwareConcurrency >= uD ? "ipad_m" : "ipad" : dD.has((0, kD.l)(DD.screenWidth, DD.screenHeight, DD.devicePixelRatio)) ? "iphone_6gb" : "iphone"
+             return Math.min(II.screenWidth, II.screenHeight) >= pI.h ? II.hardwareConcurrency >= wI ? "ipad_m" : "ipad" : gI.has((0, pI.k)(II.screenWidth, II.screenHeight, II.devicePixelRatio)) ? "iphone_6gb" : "iphone"
```

#### 1004. `bundles/bloxd.io/main.js` (Changed code · before: `L21561` → after: `L21702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L21702) · [Before (L21561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21561)

```diff
-         }, , , , , , (DD, JD, FD) => {
+         }, , , , , , , (II, JI, iI) => {
```

#### 1005. `bundles/bloxd.io/main.js` (Changed code · before: `L21563` → after: `L21704-L21705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21704-L21705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L21704-L21705) · [Before (L21563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21563)

```diff
-             d: () => VD,
+             c: () => NI,
+             g: () => AI,
```

#### 1006. `bundles/bloxd.io/main.js` (Changed code · before: `L21565-L21568` → after: `L21707-L21709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21707-L21709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L21707-L21709) · [Before (L21565-L21568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21565-L21568)

```diff
-             j: () => TD,
-             n: () => UD,
-             r: () => iD,
-             t: () => CD,
+             l: () => mI,
+             m: () => bI,
+             q: () => CI,
```

#### 1007. `bundles/bloxd.io/main.js` (Changed code · before: `L21571-L21572` → after: `L21712-L21713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21712-L21713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L21712-L21713) · [Before (L21571-L21572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21571-L21572)

```diff
-           var kD = FD(105),
-             sD = FD(828);
+           var pI = iI(114),
+             rI = iI(904);
```

#### 1008. `bundles/bloxd.io/main.js` (Changed code · before: `L21589` → after: `L21730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L21730) · [Before (L21589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21589)

```diff
-               topLevel: !(0, sD.e)()
+               topLevel: !(0, rI.g)()
```

#### 1009. `bundles/bloxd.io/main.js` (Changed code · before: `L21638` → after: `L21779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L21779) · [Before (L21638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21638)

```diff
-             return "windows" === DD ? JD > 1 - pD : "macos" !== DD || (zD(JD, 1) || zD(JD, 2))
+             return "windows" === II ? JI > 1 - MI : "macos" !== II || (uI(JI, 1) || uI(JI, 2))
```

#### 1010. `bundles/bloxd.io/main.js` (Changed code · before: `L21663` → after: `L21804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L21804) · [Before (L21663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21663)

```diff
-             const kD = "windows" === FD && DD.outerWidth < DD.availWidth ? yD : 0,
+             const pI = "windows" === iI && II.outerWidth < II.availWidth ? PI : 0,
```

#### 1011. `bundles/bloxd.io/main.js` (Changed code · before: `L21681` → after: `L21822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L21822) · [Before (L21681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21681)

```diff
-             return void 0 === dD || 0 !== uD.length && !uD.includes(dD) ? null !== (sD = null !== (UD = uD.find((DD => 1 === DD || tD(xD / DD)))) && void 0 !== UD ? UD : uD[0]) && void 0 !== sD ? sD : 1 : dD
+             return void 0 === gI || 0 !== wI.length && !wI.includes(gI) ? null !== (rI = null !== (mI = wI.find((II => 1 === II || kI(EI / II)))) && void 0 !== mI ? mI : wI[0]) && void 0 !== rI ? rI : 1 : gI
```

#### 1012. `bundles/bloxd.io/main.js` (Changed code · before: `L21735` → after: `L21876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L21876) · [Before (L21735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21735)

```diff
-             return null !== (DD = VD()) && void 0 !== DD ? DD : JD.devicePixelRatio / GD(JD, xD(), (0, kD.getOperatingSystem)(), (0, kD.isBlink)())
+             return null !== (II = NI()) && void 0 !== II ? II : JI.devicePixelRatio / XI(JI, EI(), (0, pI.getOperatingSystem)(), (0, pI.isBlink)())
```

#### 1013. `bundles/bloxd.io/main.js` (Changed code · before: `L21741` → after: `L21882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L21882) · [Before (L21741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21741)

```diff
-             return void 0 !== JD ? DD.devicePixelRatio / JD : GD(DD, xD(), (0, kD.getOperatingSystem)(), (0, kD.isBlink)())
+             return void 0 !== JI ? II.devicePixelRatio / JI : XI(II, EI(), (0, pI.getOperatingSystem)(), (0, pI.isBlink)())
```

#### 1014. `bundles/bloxd.io/main.js` (Changed code · before: `L21753` → after: `L21894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L21894) · [Before (L21753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21753)

```diff
-             l: () => xD
+             k: () => EI
```

#### 1015. `bundles/bloxd.io/main.js` (Changed code · before: `L21771` → after: `L21912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L21912) · [Before (L21771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21771)

```diff
-             return `${Math.min(DD,JD)}x${Math.max(DD,JD)}@${FD}`
+             return `${Math.min(II,JI)}x${Math.max(II,JI)}@${iI}`
```

#### 1016. `bundles/bloxd.io/main.js` (Changed code · before: `L21775` → after: `L21916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L21916) · [Before (L21775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21775)

```diff
-             c: () => sD
+             d: () => rI
```

#### 1017. `bundles/bloxd.io/main.js` (Changed code · before: `L21777` → after: `L21918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L21918) · [Before (L21777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21777)

```diff
-           var kD = FD(27);
+           var pI = iI(32);
```

#### 1018. `bundles/bloxd.io/main.js` (Changed code · before: `L21784` → after: `L21925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L21925) · [Before (L21784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21784)

```diff
-               return null !== (DD = this.answer) && void 0 !== DD ? DD : this.lastAnswerOn()
+               return null !== (II = this.answer) && void 0 !== II ? II : this.lastAnswerOn()
```

#### 1019. `bundles/bloxd.io/main.js` (Changed code · before: `L21788` → after: `L21929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L21929) · [Before (L21788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21788)

```diff
-                 null !== DD && (this.answer = DD, DD ? kD.h.setItem(this.storageKey, Date.now()) : kD.h.removeItem(this.storageKey))
+                 null !== II && (this.answer = II, II ? pI.g.setItem(this.storageKey, Date.now()) : pI.g.removeItem(this.storageKey))
```

#### 1020. `bundles/bloxd.io/main.js` (Changed code · before: `L21792` → after: `L21933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L21933) · [Before (L21792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21792)

```diff
-               const DD = kD.h.getItem(this.storageKey);
+               const II = pI.g.getItem(this.storageKey);
```

#### 1021. `bundles/bloxd.io/main.js` (Changed code · before: `L21796` → after: `L21937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L21937) · [Before (L21796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21796)

```diff
-         }, , (DD, JD, FD) => {
+         }, , , (II, JI, iI) => {
```

#### 1022. `bundles/bloxd.io/main.js` (Changed code · before: `L21804-L21806` → after: `L21946-L21951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21946-L21951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L21946-L21951) · [Before (L21804-L21806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21804-L21806)

```diff
-             K: () => BD,
-             O: () => dD,
-             S: () => tD,
+             L: () => HI,
+             N: () => PI,
+             P: () => DI,
+             T: () => ZI,
+             X: () => qI,
+             bb: () => eI,
```

#### 1023. `bundles/bloxd.io/main.js` (Changed code · before: `L21808-L21811` → after: `L21953-L21955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21953-L21955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L21953-L21955) · [Before (L21808-L21811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21808-L21811)

```diff
-             e: () => nD,
-             h: () => fD,
-             j: () => qD,
-             m: () => xD,
+             g: () => cI,
+             i: () => yI,
+             l: () => nI,
```

#### 1024. `bundles/bloxd.io/main.js` (Changed code · before: `L21814-L21815` → after: `L21958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L21958) · [Before (L21814-L21815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21814-L21815)

```diff
-             r: () => uD,
-             t: () => pD,
+             s: () => mI,
```

#### 1025. `bundles/bloxd.io/main.js` (Changed code · before: `L21818` → after: `L21961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L21961) · [Before (L21818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21818)

```diff
-             x: () => jD
+             z: () => LI
```

#### 1026. `bundles/bloxd.io/main.js` (Changed code · before: `L21820` → after: `L21963-L21964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21963-L21964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L21963-L21964) · [Before (L21820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21820)

```diff
-           const kD = "ios_lowmem_msaa_v1",
+           const pI = "slot_icon_fill_v1",
+             rI = "ios_lowmem_msaa_v1",
```

#### 1027. `bundles/bloxd.io/main.js` (Changed code · before: `L21841` → after: `L21986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L21986) · [Before (L21841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21841)

```diff
-         }, , , , , , , , , (DD, JD, FD) => {
+         }, , , , (II, JI, iI) => {
```

#### 1028. `bundles/bloxd.io/main.js` (Changed code · before: `L21843` → after: `L21988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L21988) · [Before (L21843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21843)

```diff
-             c: () => sD
+             e: () => rI
```

#### 1029. `bundles/bloxd.io/main.js` (Changed code · before: `L21845` → after: `L21990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L21990) · [Before (L21845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21845)

```diff
-           var kD = FD(969);
+           var pI = iI(1024);
```

#### 1030. `bundles/bloxd.io/main.js` (Changed code · before: `L21848` → after: `L21993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L21993) · [Before (L21848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21848)

```diff
-             return 148 === (0, kD.d)(navigator.userAgent)
+             return 148 === (0, pI.b)(navigator.userAgent)
```

#### 1031. `bundles/bloxd.io/main.js` (Changed code · before: `L21850` → after: `L21995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L21995) · [Before (L21850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21850)

```diff
-         }, , , , , , , (DD, JD, FD) => {
+         }, , , , , (II, JI, iI) => {
```

#### 1032. `bundles/bloxd.io/main.js` (Changed code · before: `L21860-L21861` → after: `L22005-L22006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22005-L22006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22005-L22006) · [Before (L21860-L21861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21860-L21861)

```diff
-             d: () => sD,
-             h: () => kD
+             b: () => rI,
+             e: () => pI
```

#### 1033. `bundles/bloxd.io/main.js` (Changed code · before: `L21863` → after: `L22008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22008) · [Before (L21863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21863)

```diff
-         }, , , , , , , , (DD, JD, FD) => {
+         }, , , , , (II, JI, iI) => {
```

#### 1034. `bundles/bloxd.io/main.js` (Changed code · before: `L21866-L21868` → after: `L22011-L22013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22011-L22013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22011-L22013) · [Before (L21866-L21868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21866-L21868)

```diff
-             f: () => yD,
-             i: () => hD,
-             l: () => BD
+             d: () => PI,
+             g: () => DI,
+             i: () => HI
```

#### 1035. `bundles/bloxd.io/main.js` (Changed code · before: `L21870-L21872` → after: `L22015-L22017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22015-L22017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22015-L22017) · [Before (L21870-L21872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21870-L21872)

```diff
-           var kD = FD(864),
-             sD = FD(105),
-             UD = FD(27);
+           var pI = iI(952),
+             rI = iI(114),
+             mI = iI(32);
```

#### 1036. `bundles/bloxd.io/main.js` (Changed code · before: `L21876` → after: `L22021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22021) · [Before (L21876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21876)

```diff
-             pD = `const kept = []\ntry {\n\twhile (kept.length < ${kD.o}) {\n\t\tkept.push(new WebAssembly.Memory({ initial: 1 }))\n\t}\n} catch {}\npostMessage(kept.length)\nclose()`;
+             MI = `const kept = []\ntry {\n\twhile (kept.length < ${pI.y}) {\n\t\tkept.push(new WebAssembly.Memory({ initial: 1 }))\n\t}\n} catch {}\npostMessage(kept.length)\nclose()`;
```

#### 1037. `bundles/bloxd.io/main.js` (Changed code · before: `L21896` → after: `L22041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22041) · [Before (L21896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21896)

```diff
-                   jD = null, DD.terminate(), URL.revokeObjectURL(FD), tD = kD, kD > 0 && (eD = rD(), UD.h.setItem(uD, [kD, ...eD].slice(0, 2))), JD()
+                   xI = null, II.terminate(), URL.revokeObjectURL(iI), kI = pI, pI > 0 && (eI = LI(), mI.g.setItem(wI, [pI, ...eI].slice(0, 2))), JI()
```

#### 1038. `bundles/bloxd.io/main.js` (Changed code · before: `L21899` → after: `L22044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22044) · [Before (L21899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21899)

```diff
-                   null === (JD = jD) || void 0 === JD || JD("number" === typeof DD.data ? Math.min(DD.data, kD.o) : 0)
+                   null === (JI = xI) || void 0 === JI || JI("number" === typeof II.data ? Math.min(II.data, pI.y) : 0)
```

#### 1039. `bundles/bloxd.io/main.js` (Changed code · before: `L21913` → after: `L22058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22058) · [Before (L21913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21913)

```diff
-             const DD = UD.h.getItem(uD);
+             const II = mI.g.getItem(wI);
```

#### 1040. `bundles/bloxd.io/main.js` (Changed code · before: `L21929` → after: `L22074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22074) · [Before (L21929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21929)

```diff
-         }, , , , , (DD, JD, FD) => {
+         }, , , , (II, JI, iI) => {
```

#### 1041. `bundles/bloxd.io/main.js` (Changed code · before: `L21934` → after: `L22079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22079) · [Before (L21934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21934)

```diff
-           var kD = FD(27);
+           var pI = iI(32);
```

#### 1042. `bundles/bloxd.io/main.js` (Changed code · before: `L21938` → after: `L22083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22083) · [Before (L21938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21938)

```diff
-             return null === kD.h.getItem(sD) || null === kD.h.getItem("pixelScale")
+             return null === pI.g.getItem(rI) || null === pI.g.getItem("pixelScale")
```

#### 1043. `bundles/bloxd.io/main.js` (Changed code · before: `L21940` → after: `L22085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22085) · [Before (L21940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21940)

```diff
-         }, , , , , (DD, JD, FD) => {
+         }, , , , , , , , , (II, JI, iI) => {
```

#### 1044. `bundles/bloxd.io/main.js` (Changed code · before: `L21942-L21943` → after: `L22087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22087) · [Before (L21942-L21943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21942-L21943)

```diff
-             A: () => hD,
-             C: () => ID,
+             B: () => cI,
```

#### 1045. `bundles/bloxd.io/main.js` (Changed code · before: `L21946-L21947` → after: `L22090-L22091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22090-L22091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22090-L22091) · [Before (L21946-L21947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21946-L21947)

```diff
-             I: () => nD,
-             L: () => CD,
+             J: () => KI,
+             M: () => CI,
```

#### 1046. `bundles/bloxd.io/main.js` (Changed code · before: `L21949-L21950` → after: `L22093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22093) · [Before (L21949-L21950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21949-L21950)

```diff
-             P: () => TD,
-             b: () => cD,
+             S: () => VI,
```

#### 1047. `bundles/bloxd.io/main.js` (Changed code · before: `L21953` → after: `L22096-L22098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22096-L22098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22096-L22098) · [Before (L21953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21953)

```diff
-             l: () => YD,
+             i: () => PI,
+             m: () => oI,
+             n: () => yI,
```

#### 1048. `bundles/bloxd.io/main.js` (Changed code · before: `L21958-L21964` → after: `L22103-L22109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22103-L22109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22103-L22109) · [Before (L21958-L21964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21958-L21964)

```diff
-           var kD, sD = FD(414),
-             UD = FD(1001),
-             xD = FD(424),
-             dD = FD(105),
-             uD = FD(992),
-             pD = FD(27),
-             zD = FD(773);
+           var pI, rI = iI(453),
+             mI = iI(1058),
+             EI = iI(468),
+             gI = iI(114),
+             wI = iI(1051),
+             MI = iI(32),
+             uI = iI(828);
```

#### 1049. `bundles/bloxd.io/main.js` (Changed code · before: `L21970` → after: `L22115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22115) · [Before (L21970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21970)

```diff
-             return `${(0,dD.getBrowserName)()} ${String((0,dD.getBrowserVersion)()).split(".")[0]}`
+             return `${(0,gI.getBrowserName)()} ${String((0,gI.getBrowserVersion)()).split(".")[0]}`
```

#### 1050. `bundles/bloxd.io/main.js` (Changed code · before: `L21974` → after: `L22119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22119) · [Before (L21974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21974)

```diff
-             let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pD.h.getItem(sD.tc);
+             let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : MI.g.getItem(rI.Oc);
```

#### 1051. `bundles/bloxd.io/main.js` (Changed code · before: `L21981` → after: `L22126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22126) · [Before (L21981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21981)

```diff
-                 }, pD.h.setItem(sD.tc, JD)), Date.now() - JD.at < UD.g) return JD
+                 }, MI.g.setItem(rI.Oc, JI)), Date.now() - JI.at < mI.g) return JI
```

#### 1052. `bundles/bloxd.io/main.js` (Changed code · before: `L21983` → after: `L22128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22128) · [Before (L21983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21983)

```diff
-             return pD.h.removeItem(sD.tc), GD(["hidden", "visible"]), null
+             return MI.g.removeItem(rI.Oc), XI(["hidden", "visible"]), null
```

#### 1053. `bundles/bloxd.io/main.js` (Changed code · before: `L21988-L21989` → after: `L22133-L22134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22133-L22134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22133-L22134) · [Before (L21988-L21989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21988-L21989)

```diff
-             const sD = null !== (FD = pD.h.getItem(tD)) && void 0 !== FD ? FD : {};
-             pD.h.setItem(tD, {
+             const rI = null !== (iI = MI.g.getItem(kI)) && void 0 !== iI ? iI : {};
+             MI.g.setItem(kI, {
```

#### 1054. `bundles/bloxd.io/main.js` (Changed code · before: `L21991` → after: `L22136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22136) · [Before (L21991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21991)

```diff
-               [DD]: (null !== (kD = sD[DD]) && void 0 !== kD ? kD : 0) + JD
+               [II]: (null !== (pI = rI[II]) && void 0 !== pI ? pI : 0) + JI
```

#### 1055. `bundles/bloxd.io/main.js` (Changed code · before: `L21997` → after: `L22142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22142) · [Before (L21997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L21997)

```diff
-             const FD = null !== (JD = pD.h.getItem(tD)) && void 0 !== JD ? JD : {},
+             const iI = null !== (JI = MI.g.getItem(kI)) && void 0 !== JI ? JI : {},
```

#### 1056. `bundles/bloxd.io/main.js` (Changed code · before: `L22000` → after: `L22145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22145) · [Before (L22000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22000)

```diff
-             return Object.keys(kD).length > 0 && (0 === Object.keys(FD).length ? pD.h.removeItem(tD) : pD.h.setItem(tD, FD)), kD
+             return Object.keys(pI).length > 0 && (0 === Object.keys(iI).length ? MI.g.removeItem(kI) : MI.g.setItem(kI, iI)), pI
```

#### 1057. `bundles/bloxd.io/main.js` (Changed code · before: `L22005` → after: `L22150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22150) · [Before (L22005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22005)

```diff
-             return null !== (JD = DD.holdStep) && void 0 !== JD ? JD : 1
+             return null !== (JI = II.holdStep) && void 0 !== JI ? JI : 1
```

#### 1058. `bundles/bloxd.io/main.js` (Changed code · before: `L22009` → after: `L22154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22154) · [Before (L22009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22009)

```diff
-             return "ios" === (0, dD.getOperatingSystem)() ? JD - DD.at < UD.g : JD - DD.at < UD.i[BD(DD) - 1]
+             return "ios" === (0, gI.getOperatingSystem)() ? JI - II.at < mI.g : JI - II.at < mI.j[HI(II) - 1]
```

#### 1059. `bundles/bloxd.io/main.js` (Changed code · before: `L22011` → after: `L22156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22156) · [Before (L22011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22011)

```diff
-           const SD = pD.h.getItem(sD.tc),
+           const hI = MI.g.getItem(rI.Oc),
```

#### 1060. `bundles/bloxd.io/main.js` (Changed code · before: `L22013` → after: `L22158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22158) · [Before (L22013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22013)

```diff
-             nD = null === fD ? "none" : null !== (kD = fD.firstPage) && void 0 !== kD ? kD : "visible";
+             KI = null === ZI ? "none" : null !== (pI = ZI.firstPage) && void 0 !== pI ? pI : "visible";
```

#### 1061. `bundles/bloxd.io/main.js` (Changed code · before: `L22018` → after: `L22163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22163) · [Before (L22018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22018)

```diff
-             const FD = (0, uD.h)(),
+             const iI = (0, wI.e)(),
```

#### 1062. `bundles/bloxd.io/main.js` (Changed code · before: `L22026` → after: `L22171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22171) · [Before (L22026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22026)

```diff
-             const kD = pD.h.setItem(sD.tc, function(DD, JD, FD) {
+             const pI = MI.g.setItem(rI.Oc, function(II, JI, iI) {
```

#### 1063. `bundles/bloxd.io/main.js` (Changed code · before: `L22030` → after: `L22175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22175) · [Before (L22030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22030)

```diff
-               const pD = null !== DD && FD - DD.at < xD.l ? (null !== (kD = DD.losses) && void 0 !== kD ? kD : 1) + 1 : 1,
+               const MI = null !== II && iI - II.at < EI.i ? (null !== (pI = II.losses) && void 0 !== pI ? pI : 1) + 1 : 1,
```

#### 1064. `bundles/bloxd.io/main.js` (Changed code · before: `L22033` → after: `L22178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22178) · [Before (L22033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22033)

```diff
-                 tD = dD ? UD.i.length : jD ? zD : Math.min(zD + 1, UD.i.length);
+                 kI = gI ? mI.j.length : xI ? uI : Math.min(uI + 1, mI.j.length);
```

#### 1065. `bundles/bloxd.io/main.js` (Changed code · before: `L22037` → after: `L22182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22182) · [Before (L22037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22037)

```diff
-                 firstPage: null === DD ? JD : null !== (sD = DD.firstPage) && void 0 !== sD ? sD : "visible",
+                 firstPage: null === II ? JI : null !== (rI = II.firstPage) && void 0 !== rI ? rI : "visible",
```

#### 1066. `bundles/bloxd.io/main.js` (Changed code · before: `L22074` → after: `L22219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22219) · [Before (L22074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22074)

```diff
-             return `${DD.vendor}/${DD.architecture}`
+             return `${II.vendor}/${II.architecture}`
```

#### 1067. `bundles/bloxd.io/main.js` (Changed code · before: `L22078` → after: `L22223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22223) · [Before (L22078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22078)

```diff
-             const DD = pD.h.getItem(zD.E);
+             const II = MI.g.getItem(uI.R);
```

#### 1068. `bundles/bloxd.io/main.js` (Changed code · before: `L22083` → after: `L22228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22228) · [Before (L22083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22083)

```diff
-             const sD = CD.reloaded(JD, FD) && "visible" === qD((0, uD.j)());
+             const rI = CI.reloaded(JI, iI) && "visible" === yI((0, wI.i)());
```

#### 1069. `bundles/bloxd.io/main.js` (Changed code · before: `L22087` → after: `L22232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22232) · [Before (L22087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22087)

```diff
-               JD.includes(FD) || pD.h.setItem(zD.E, {
+               JI.includes(iI) || MI.g.setItem(uI.R, {
```

#### 1070. `bundles/bloxd.io/main.js` (Changed code · before: `L22104` → after: `L22249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22249) · [Before (L22104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22104)

```diff
-             return null === DD ? null : LD(DD, Date.now()) ? DD : null
+             return null === II ? null : qI(II, Date.now()) ? II : null
```

#### 1071. `bundles/bloxd.io/main.js` (Changed code · before: `L22110` → after: `L22255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22255) · [Before (L22110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22110)

```diff
-             return null !== JD && ("ios" !== (0, dD.getOperatingSystem)() || (null !== (DD = JD.losses) && void 0 !== DD ? DD : 1) > 1)
+             return null !== JI && ("ios" !== (0, gI.getOperatingSystem)() || (null !== (II = JI.losses) && void 0 !== II ? II : 1) > 1)
```

#### 1072. `bundles/bloxd.io/main.js` (Changed code · before: `L22117` → after: `L22262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22262) · [Before (L22117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22117)

```diff
-               return [JD, null !== (FD = DD[JD]) && void 0 !== FD ? FD : null]
+               return [JI, null !== (iI = II[JI]) && void 0 !== iI ? iI : null]
```

#### 1073. `bundles/bloxd.io/main.js` (Changed code · before: `L22128-L22129` → after: `L22273-L22274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22273-L22274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22273-L22274) · [Before (L22128-L22129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22128-L22129)

```diff
-               now: pD.h.getItem(sD.tc),
-               unreported: pD.h.getItem(tD)
+               now: MI.g.getItem(rI.Oc),
+               unreported: MI.g.getItem(kI)
```

#### 1074. `bundles/bloxd.io/main.js` (Changed code · before: `L22132` → after: `L22277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22277) · [Before (L22132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22132)

```diff
-         }, , , , , (DD, JD, FD) => {
+         }, , , , , , , , , (II, JI, iI) => {
```

#### 1075. `bundles/bloxd.io/main.js` (Changed code · before: `L22135-L22137` → after: `L22281-L22282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22281-L22282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22281-L22282) · [Before (L22135-L22137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22135-L22137)

```diff
-             h: () => dD,
-             j: () => pD,
-             l: () => xD
+             i: () => MI,
+             k: () => EI
```

#### 1076. `bundles/bloxd.io/main.js` (Changed code · before: `L22160` → after: `L22305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22305) · [Before (L22160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22160)

```diff
-         }, , , , , , , , , (DD, JD, FD) => {
+         }, , , , , , , (II, JI, iI) => {
```

#### 1077. `bundles/bloxd.io/main.js` (Changed code · before: `L22164-L22165` → after: `L22309-L22310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22309-L22310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22309-L22310) · [Before (L22164-L22165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22164-L22165)

```diff
-             i: () => pD,
-             l: () => jD,
+             j: () => MI,
+             k: () => xI,
```

#### 1078. `bundles/bloxd.io/main.js` (Changed code · before: `L22167` → after: `L22312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22312) · [Before (L22167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22167)

```diff
-             p: () => dD
+             q: () => gI
```

#### 1079. `bundles/bloxd.io/main.js` (Changed code · before: `L22169-L22170` → after: `L22314-L22315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22314-L22315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22314-L22315) · [Before (L22169-L22170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22169-L22170)

```diff
-           var kD = FD(856),
-             sD = FD(424);
+           var pI = iI(939),
+             rI = iI(468);
```

#### 1080. `bundles/bloxd.io/main.js` (Changed code · before: `L22178-L22180` → after: `L22323-L22325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22323-L22325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22323-L22325) · [Before (L22178-L22180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22178-L22180)

```diff
-           const uD = 28 * sD.l,
-             pD = [sD.l, 7 * sD.l, uD];
-           kD.x.filter((DD => "not_ios" !== DD && "_unloaded" !== DD));
+           const wI = 28 * rI.i,
+             MI = [rI.i, 7 * rI.i, wI];
+           pI.u.filter((II => "not_ios" !== II && "_unloaded" !== II));
```

#### 1081. `bundles/bloxd.io/main.js` (Changed code · before: `L22187` → after: `L22332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22332) · [Before (L22187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22187)

```diff
-             return `${DD} ${JD}`
+             return `${II} ${JI}`
```

#### 1082. `bundles/bloxd.io/main.js` (Changed code · before: `L22189` → after: `L22334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22334) · [Before (L22189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22189)

```diff
-         }, , , , , , , , (DD, JD, FD) => {
+         }, , , , , , , (II, JI, iI) => {
```

#### 1083. `bundles/bloxd.io/main.js` (Changed code · before: `L22191-L22192` → after: `L22336-L22337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22336-L22337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22336-L22337) · [Before (L22191-L22192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22191-L22192)

```diff
-             d: () => tD,
-             e: () => jD
+             c: () => kI,
+             g: () => xI
```

#### 1084. `bundles/bloxd.io/main.js` (Changed code · before: `L22194-L22200` → after: `L22339-L22345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22339-L22345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22339-L22345) · [Before (L22194-L22200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22194-L22200)

```diff
-           var kD = FD(132),
-             sD = FD(1001),
-             UD = FD(414),
-             xD = FD(938),
-             dD = FD(27),
-             uD = FD(987),
-             pD = FD(1015);
+           var pI = iI(139),
+             rI = iI(1058),
+             mI = iI(453),
+             EI = iI(998),
+             gI = iI(32),
+             wI = iI(1042),
+             MI = iI(1069);
```

#### 1085. `bundles/bloxd.io/main.js` (Changed code · before: `L22203` → after: `L22348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22348) · [Before (L22203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22203)

```diff
-             const DD = (0, xD.c)();
+             const II = (0, EI.e)();
```

#### 1086. `bundles/bloxd.io/main.js` (Changed code · before: `L22210` → after: `L22355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22355) · [Before (L22210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22210)

```diff
-             const JD = (0, uD.A)();
+             const JI = (0, wI.x)();
```

#### 1087. `bundles/bloxd.io/main.js` (Changed code · before: `L22227-L22229` → after: `L22372-L22374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22372-L22374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22372-L22374) · [Before (L22227-L22229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22227-L22229)

```diff
-             const FD = (0, kD.b)(DD, (0, sD.l)(JD, (0, uD.h)())),
-               xD = (0, uD.A)();
-             return !(void 0 === FD || null !== xD && xD.at >= FD.at) && (null === xD || !0 === xD.causeSent || void 0 === xD.reason && void 0 === xD.message || (0, pD.d)({
+             const iI = (0, pI.b)(II, (0, rI.k)(JI, (0, wI.i)())),
+               EI = (0, wI.x)();
+             return !(void 0 === iI || null !== EI && EI.at >= iI.at) && (null === EI || !0 === EI.causeSent || void 0 === EI.reason && void 0 === EI.message || (0, MI.c)({
```

#### 1088. `bundles/bloxd.io/main.js` (Changed code · before: `L22234` → after: `L22379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22379) · [Before (L22234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22234)

```diff
-             }), dD.h.setItem(UD.tc, FD), !0)
+             }), gI.g.setItem(mI.Oc, iI), !0)
```

#### 1089. `bundles/bloxd.io/main.js` (Changed code · before: `L22236` → after: `L22381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22381) · [Before (L22236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22236)

```diff
-         }, , , , , , (DD, JD, FD) => {
+         }, , , , (II, JI, iI) => {
```

#### 1090. `bundles/bloxd.io/main.js` (Changed code · before: `L22238` → after: `L22383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22383) · [Before (L22238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22238)

```diff
-             d: () => uD,
+             c: () => wI,
```

#### 1091. `bundles/bloxd.io/main.js` (Changed code · before: `L22240-L22241` → after: `L22385-L22386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22385-L22386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22385-L22386) · [Before (L22240-L22241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22240-L22241)

```diff
-             h: () => jD,
-             k: () => tD
+             i: () => xI,
+             j: () => kI
```

#### 1092. `bundles/bloxd.io/main.js` (Changed code · before: `L22243-L22246` → after: `L22388-L22391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22388-L22391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22388-L22391) · [Before (L22243-L22246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22243-L22246)

```diff
-           var kD = FD(414),
-             sD = FD(1001),
-             UD = FD(27),
-             xD = FD(987);
+           var pI = iI(453),
+             rI = iI(1058),
+             mI = iI(32),
+             EI = iI(1042);
```

#### 1093. `bundles/bloxd.io/main.js` (Changed code · before: `L22250-L22251` → after: `L22395-L22396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22395-L22396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22395-L22396) · [Before (L22250-L22251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22250-L22251)

```diff
-             const JD = UD.h.getItem(dD);
-             ("number" !== typeof(null === JD || void 0 === JD ? void 0 : JD.at) || JD.browser !== DD.browser || JD.at <= DD.at) && UD.h.setItem(dD, DD)
+             const JI = mI.g.getItem(gI);
+             ("number" !== typeof(null === JI || void 0 === JI ? void 0 : JI.at) || JI.browser !== II.browser || JI.at <= II.at) && mI.g.setItem(gI, II)
```

#### 1094. `bundles/bloxd.io/main.js` (Changed code · before: `L22257` → after: `L22402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22402) · [Before (L22257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22257)

```diff
-               browser: (0, xD.h)(),
+               browser: (0, EI.i)(),
```

#### 1095. `bundles/bloxd.io/main.js` (Changed code · before: `L22263` → after: `L22408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22408) · [Before (L22263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22263)

```diff
-               return UD.h.getItem(dD)
+               return mI.g.getItem(gI)
```

#### 1096. `bundles/bloxd.io/main.js` (Changed code · before: `L22274` → after: `L22419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22419) · [Before (L22274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22274)

```diff
-             const DD = (0, xD.A)(),
+             const II = (0, EI.x)(),
```

#### 1097. `bundles/bloxd.io/main.js` (Changed code · before: `L22276` → after: `L22421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22421) · [Before (L22276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22276)

```diff
-             null !== JD && UD.h.setItem(kD.tc, {
+             null !== JI && mI.g.setItem(pI.Oc, {
```

#### 1098. `bundles/bloxd.io/main.js` (Changed code · before: `L22281` → after: `L22426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22426) · [Before (L22281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22281)

```diff
-               const DD = UD.h.getItem(dD);
+               const II = mI.g.getItem(gI);
```

#### 1099. `bundles/bloxd.io/main.js` (Changed code · before: `L22283` → after: `L22428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22428) · [Before (L22283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22283)

```diff
-               UD.h.removeItem(dD);
+               mI.g.removeItem(gI);
```

#### 1100. `bundles/bloxd.io/main.js` (Changed code · before: `L22285-L22286` → after: `L22430-L22431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22430-L22431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22430-L22431) · [Before (L22285-L22286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22285-L22286)

```diff
-               if ("object" !== typeof DD || JD.browser !== (0, xD.h)() || "number" !== typeof JD.at) return null;
-               return Date.now() - JD.at < sD.g ? JD : null
+               if ("object" !== typeof II || JI.browser !== (0, EI.i)() || "number" !== typeof JI.at) return null;
+               return Date.now() - JI.at < rI.g ? JI : null
```

#### 1101. `bundles/bloxd.io/main.js` (Changed code · before: `L22302` → after: `L22447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22447) · [Before (L22302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22302)

```diff
-         }, , , , , , (DD, JD, FD) => {
+         }, , , , , , , (II, JI, iI) => {
```

#### 1102. `bundles/bloxd.io/main.js` (Changed code · before: `L22304-L22306` → after: `L22449-L22451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22449-L22451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22449-L22451) · [Before (L22304-L22306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22304-L22306)

```diff
-             c: () => jD,
-             f: () => zD,
-             g: () => tD
+             d: () => xI,
+             h: () => uI,
+             k: () => kI
```

#### 1103. `bundles/bloxd.io/main.js` (Changed code · before: `L22308` → after: `L22453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22453) · [Before (L22308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22308)

```diff
-           var kD = FD(27);
+           var pI = iI(32);
```

#### 1104. `bundles/bloxd.io/main.js` (Changed code · before: `L22327` → after: `L22472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22472) · [Before (L22327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22327)

```diff
-               offReason: null !== FD && void 0 !== FD ? FD : "none"
+               offReason: null !== iI && void 0 !== iI ? iI : "none"
```

#### 1105. `bundles/bloxd.io/main.js` (Changed code · before: `L22329` → after: `L22474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22474) · [Before (L22329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22329)

```diff
-             kD.h.setItem(sD, UD)
+             pI.g.setItem(rI, mI)
```

#### 1106. `bundles/bloxd.io/main.js` (Changed code · before: `L22333` → after: `L22478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22478) · [Before (L22333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22333)

```diff
-             kD.h.removeItem(sD)
+             pI.g.removeItem(rI)
```

#### 1107. `bundles/bloxd.io/main.js` (Changed code · before: `L22338` → after: `L22483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22483) · [Before (L22338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22338)

```diff
-             const FD = kD.h.getItem(sD);
+             const iI = pI.g.getItem(rI);
```

#### 1108. `bundles/bloxd.io/main.js` (Changed code · before: `L22347-L22348` → after: `L22492-L22493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22492-L22493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22492-L22493) · [Before (L22347-L22348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22347-L22348)

```diff
-             const tD = "string" === typeof jD && pD.test(jD) ? jD : "other";
-             return `${function(DD){if(DD<-uD)return"skew";for(const[JD,FD]of dD)if(DD<JD)return FD;return"ge90d"}(JD-xD)}:${zD}:${tD}`
+             const kI = "string" === typeof xI && MI.test(xI) ? xI : "other";
+             return `${function(II){if(II<-wI)return"skew";for(const[JI,iI]of gI)if(II<JI)return iI;return"ge90d"}(JI-EI)}:${uI}:${kI}`
```

#### 1109. `bundles/bloxd.io/main.js` (Changed code · before: `L22350` → after: `L22495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22495) · [Before (L22350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22350)

```diff
-         }, , , , , , , (DD, JD, FD) => {
+         }, , , , , , (II, JI, iI) => {
```

#### 1110. `bundles/bloxd.io/main.js` (Changed code · before: `L22352` → after: `L22497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22497) · [Before (L22352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22352)

```diff
-             d: () => cD,
+             c: () => nI,
```

#### 1111. `bundles/bloxd.io/main.js` (Changed code · before: `L22354` → after: `L22499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22499) · [Before (L22354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22354)

```diff
-             i: () => fD,
+             h: () => ZI,
```

#### 1112. `bundles/bloxd.io/main.js` (Changed code · before: `L22357-L22371` → after: `L22502-L22516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22502-L22516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22502-L22516) · [Before (L22357-L22371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22357-L22371)

```diff
-           var kD = FD(414),
-             sD = FD(929),
-             UD = FD(1033),
-             xD = FD(916),
-             dD = FD(105),
-             uD = FD(1037),
-             pD = FD(1040),
-             zD = FD(1060),
-             jD = FD(1048),
-             tD = FD(27),
-             eD = FD(773),
-             yD = FD(1072),
-             hD = FD(1064);
-           (0, zD.p)((0, pD.l)() ? "guard" : (0, pD.p)() ? "packsOnly" : null);
-           const rD = !0 === tD.h.getItem(hD.e);
+           var pI = iI(453),
+             rI = iI(866),
+             mI = iI(1087),
+             EI = iI(853),
+             gI = iI(114),
+             wI = iI(1089),
+             MI = iI(1098),
+             uI = iI(1114),
+             xI = iI(1102),
+             kI = iI(32),
+             eI = iI(828),
+             PI = iI(1132),
+             DI = iI(1124);
+           (0, uI.j)((0, MI.n)() ? "guard" : (0, MI.q)() ? "packsOnly" : null);
+           const LI = !0 === kI.g.getItem(DI.e);
```

#### 1113. `bundles/bloxd.io/main.js` (Changed code · before: `L22376-L22379` → after: `L22521-L22524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22521-L22524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22521-L22524) · [Before (L22376-L22379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22376-L22379)

```diff
-           const BD = !yD.c && GD(xD.e.webgl_holdback_v1, rD) && !0 !== tD.h.getItem(eD.s),
-             LD = kD.rc && !BD,
-             SD = kD.rc && !LD,
-             fD = GD(xD.e.intel_gen9_lite_v1, rD),
+           const HI = !PI.d && XI(EI.c.webgl_holdback_v1, LI) && !0 !== kI.g.getItem(eI.B),
+             qI = pI.Lc && !HI,
+             hI = pI.Lc && !qI,
+             ZI = XI(EI.c.intel_gen9_lite_v1, LI),
```

#### 1114. `bundles/bloxd.io/main.js` (Changed code · before: `L22386` → after: `L22531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22531) · [Before (L22386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22386)

```diff
-                 if ((0, pD.g)(DD, JD, FD, kD)) return !0;
+                 if ((0, MI.i)(II, JI, iI, pI)) return !0;
```

#### 1115. `bundles/bloxd.io/main.js` (Changed code · before: `L22389-L22390` → after: `L22534-L22535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22534-L22535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22534-L22535) · [Before (L22389-L22390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22389-L22390)

```diff
-                 return !(null !== sD && sD >= uD.e) || sD >= nD
-               }((0, dD.getOperatingSystem)(), navigator.userAgent, (0, pD.u)(), jD.i)
+                 return !(null !== rI && rI >= wI.d) || rI >= KI
+               }((0, gI.getOperatingSystem)(), navigator.userAgent, (0, MI.v)(), xI.k)
```

#### 1116. `bundles/bloxd.io/main.js` (Changed code · before: `L22400-L22401` → after: `L22545-L22546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22545-L22546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22545-L22546) · [Before (L22400-L22401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22400-L22401)

```diff
-               const JD = ID.find((JD => Object.hasOwn(sD.yb[JD].bucketWeights, DD)));
-               return xD.e[null !== JD && void 0 !== JD ? JD : "gpu_class_webgl_v1"]
+               const JI = cI.find((JI => Object.hasOwn(rI.ub[JI].bucketWeights, II)));
+               return EI.c[null !== JI && void 0 !== JI ? JI : "gpu_class_webgl_v1"]
```

#### 1117. `bundles/bloxd.io/main.js` (Changed code · before: `L22411-L22413` → after: `L22556-L22558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22556-L22558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22556-L22558) · [Before (L22411-L22413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22411-L22413)

```diff
-             UD = new RegExp(`^${sD}$`);
-           new RegExp(`^(?:(?:ios_app_)?${sD}|webview|(?:${kD.join("|")})(?:_${sD})?)$`);
-           var xD = FD(112),
+             mI = new RegExp(`^${rI}$`);
+           new RegExp(`^(?:(?:ios_app_)?${rI}|webview|(?:${pI.join("|")})(?:_${rI})?)$`);
+           var EI = iI(117),
```

#### 1118. `bundles/bloxd.io/main.js` (Changed code · before: `L22425` → after: `L22570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22570) · [Before (L22425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22425)

```diff
-               if (UD.test(DD)) return `ios_app_${DD}`;
+               if (mI.test(II)) return `ios_app_${II}`;
```

#### 1119. `bundles/bloxd.io/main.js` (Changed code · before: `L22433-L22434` → after: `L22578-L22579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22578-L22579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22578-L22579) · [Before (L22433-L22434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22433-L22434)

```diff
-               const kD = null !== (FD = null === JD || void 0 === JD ? void 0 : JD.split(".")[0]) && void 0 !== FD ? FD : "";
-               return UD.test(kD) ? `${DD}_${kD}` : DD
+               const pI = null !== (iI = null === JI || void 0 === JI ? void 0 : JI.split(".")[0]) && void 0 !== iI ? iI : "";
+               return mI.test(pI) ? `${II}_${pI}` : II
```

#### 1120. `bundles/bloxd.io/main.js` (Changed code · before: `L22438` → after: `L22583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22583) · [Before (L22438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22438)

```diff
-             return UD.test(sD) ? sD : null
+             return mI.test(rI) ? rI : null
```

#### 1121. `bundles/bloxd.io/main.js` (Changed code · before: `L22447` → after: `L22592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22592) · [Before (L22447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22447)

```diff
-         }, , , , (DD, JD, FD) => {
+         }, , (II, JI, iI) => {
```

#### 1122. `bundles/bloxd.io/main.js` (Changed code · before: `L22453-L22455` → after: `L22598-L22600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22598-L22600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22598-L22600) · [Before (L22453-L22455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22453-L22455)

```diff
-             e: () => sD,
-             f: () => kD,
-             h: () => UD
+             d: () => rI,
+             h: () => pI,
+             i: () => mI
```

#### 1123. `bundles/bloxd.io/main.js` (Changed code · before: `L22461` → after: `L22606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22606) · [Before (L22461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22461)

```diff
-             const xD = null !== (JD = null !== (FD = kD(DD)) && void 0 !== FD ? FD : null === (UD = /\bVersion\/(\d+)/.exec(DD)) || void 0 === UD ? void 0 : UD[1]) && void 0 !== JD ? JD : null,
+             const EI = null !== (JI = null !== (iI = pI(II)) && void 0 !== iI ? iI : null === (mI = /\bVersion\/(\d+)/.exec(II)) || void 0 === mI ? void 0 : mI[1]) && void 0 !== JI ? JI : null,
```

#### 1124. `bundles/bloxd.io/main.js` (Changed code · before: `L22465` → after: `L22610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22610) · [Before (L22465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22465)

```diff
-         }, , , (DD, JD, FD) => {
+         }, , , , , , , , , (II, JI, iI) => {
```

#### 1125. `bundles/bloxd.io/main.js` (Changed code · before: `L22467-L22469` → after: `L22612-L22613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22612-L22613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22612-L22613) · [Before (L22467-L22469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22467-L22469)

```diff
-             e: () => uD,
-             f: () => zD,
-             g: () => pD,
+             d: () => wI,
+             h: () => uI,
```

#### 1126. `bundles/bloxd.io/main.js` (Changed code · before: `L22471-L22472` → after: `L22615-L22616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22615-L22616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22615-L22616) · [Before (L22471-L22472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22471-L22472)

```diff
-             l: () => eD,
-             p: () => hD,
+             j: () => kI,
+             n: () => eI,
```

#### 1127. `bundles/bloxd.io/main.js` (Changed code · before: `L22474` → after: `L22618-L22619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22618-L22619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22618-L22619) · [Before (L22474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22474)

```diff
-             u: () => jD
+             r: () => PI,
+             v: () => xI
```

#### 1128. `bundles/bloxd.io/main.js` (Changed code · before: `L22476-L22479` → after: `L22621-L22624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22621-L22624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22621-L22624) · [Before (L22476-L22479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22476-L22479)

```diff
-           var kD = FD(916),
-             sD = FD(105),
-             UD = FD(1037),
-             xD = FD(1048);
+           var pI = iI(853),
+             rI = iI(114),
+             mI = iI(1089),
+             EI = iI(1102);
```

#### 1129. `bundles/bloxd.io/main.js` (Changed code · before: `L22489` → after: `L22634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22634) · [Before (L22489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22489)

```diff
-             const sD = (0, UD.h)(JD);
+             const rI = (0, mI.i)(JI);
```

#### 1130. `bundles/bloxd.io/main.js` (Changed code · before: `L22507` → after: `L22652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22652) · [Before (L22507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22507)

```diff
-               return tD() && (DD = (0, sD.getOperatingSystem)(), JD = navigator.userAgent, FD = jD(), UD = xD.i, dD = kD.e.ios26_app_webgpu_hold_v1, pD(DD, JD, FD, UD) || "webgl_hold" === dD && zD(DD, FD, UD))
+               return kI() && (II = (0, rI.getOperatingSystem)(), JI = navigator.userAgent, iI = xI(), mI = EI.k, gI = pI.c.ios26_app_webgpu_hold_v1, MI(II, JI, iI, mI) || "webgl_hold" === gI && uI(II, iI, mI))
```

#### 1131. `bundles/bloxd.io/main.js` (Changed code · before: `L22516` → after: `L22661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22661) · [Before (L22516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22516)

```diff
-               return tD() && zD((0, sD.getOperatingSystem)(), jD(), xD.i)
+               return kI() && uI((0, rI.getOperatingSystem)(), xI(), EI.k)
```

#### 1132. `bundles/bloxd.io/main.js` (Changed code · before: `L22523` → after: `L22668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22668) · [Before (L22523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22523)

```diff
-             return "webgpu_packs_paused" === kD.e.ios26_app_webgpu_hold_v1 && yD()
+             return "webgpu_packs_paused" === pI.c.ios26_app_webgpu_hold_v1 && PI()
```

#### 1133. `bundles/bloxd.io/main.js` (Changed code · before: `L22525` → after: `L22670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22670) · [Before (L22525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22525)

```diff
-         }, , , , , , , , (DD, JD, FD) => {
+         }, , , , (II, JI, iI) => {
```

#### 1134. `bundles/bloxd.io/main.js` (Changed code · before: `L22528-L22529` → after: `L22673-L22674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22673-L22674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22673-L22674) · [Before (L22528-L22529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22528-L22529)

```diff
-             g: () => GD,
-             i: () => BD,
+             f: () => yI,
+             j: () => HI,
```

#### 1135. `bundles/bloxd.io/main.js` (Changed code · before: `L22531` → after: `L22676-L22677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22676-L22677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22676-L22677) · [Before (L22531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22531)

```diff
-             l: () => CD
+             m: () => AI,
+             n: () => VI
```

#### 1136. `bundles/bloxd.io/main.js` (Changed code · before: `L22533-L22536` → after: `L22679-L22683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22679-L22683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22679-L22683) · [Before (L22533-L22536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22533-L22536)

```diff
-           var kD = FD(861),
-             sD = FD(1055),
-             UD = FD(105),
-             xD = FD(791),
+           var pI = iI(946),
+             rI = iI(952),
+             mI = iI(1108),
+             EI = iI(114),
+             gI = iI(870),
```

#### 1137. `bundles/bloxd.io/main.js` (Changed code · before: `L22538` → after: `L22685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22685) · [Before (L22538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22538)

```diff
-             uD = FD(27);
+             MI = iI(32);
```

#### 1138. `bundles/bloxd.io/main.js` (Changed code · before: `L22550-L22551` → after: `L22697-L22698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22697-L22698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22697-L22698) · [Before (L22550-L22551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22550-L22551)

```diff
-             } = null !== DD && void 0 !== DD ? DD : {};
-             return "string" === typeof JD && kD.v.test(JD) && Number.isSafeInteger(FD) && FD > 0
+             } = null !== II && void 0 !== II ? II : {};
+             return "string" === typeof JI && pI.z.test(JI) && Number.isSafeInteger(iI) && iI > 0
```

#### 1139. `bundles/bloxd.io/main.js` (Changed code · before: `L22560` → after: `L22707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22707) · [Before (L22560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22560)

```diff
-                 return dD.currentUrl.removeSearchParam(pD), dD.currentUrl.removeSearchParam(zD), (0, UD.isMobileApp)() && hD(DD) ? (uD.l.setItem(tD, DD), DD) : (console.warn("Ignoring a mobile app install the analytics server would reject, or passed outside the apps", DD), null)
+                 return wI.currentUrl.removeSearchParam(uI), wI.currentUrl.removeSearchParam(xI), (0, EI.isMobileApp)() && LI(II) ? (MI.k.setItem(eI, II), II) : (console.warn("Ignoring a mobile app install the analytics server would reject, or passed outside the apps", II), null)
```

#### 1140. `bundles/bloxd.io/main.js` (Changed code · before: `L22562-L22563` → after: `L22709-L22710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22709-L22710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22709-L22710) · [Before (L22562-L22563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22562-L22563)

```diff
-               const DD = uD.l.getItem(tD);
-               return (0, UD.isMobileApp)() && hD(DD) ? DD : null
+               const II = MI.k.getItem(eI);
+               return (0, EI.isMobileApp)() && LI(II) ? II : null
```

#### 1141. `bundles/bloxd.io/main.js` (Changed code · before: `L22568` → after: `L22715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22715) · [Before (L22568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22568)

```diff
-               return dD.currentUrl.removeSearchParam(jD), "mobileIos" === xD.siteUsed && yD.test(DD) ? (uD.l.setItem(eD, DD), DD) : (console.warn("Ignoring an iOS version that isn't one, or passed outside the iOS app", DD), null)
+               return wI.currentUrl.removeSearchParam(kI), "mobileIos" === gI.siteUsed && DI.test(II) ? (MI.k.setItem(PI, II), II) : (console.warn("Ignoring an iOS version that isn't one, or passed outside the iOS app", II), null)
```

#### 1142. `bundles/bloxd.io/main.js` (Changed code · before: `L22570-L22571` → after: `L22717-L22718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22717-L22718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22717-L22718) · [Before (L22570-L22571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22570-L22571)

```diff
-             const DD = uD.l.getItem(eD);
-             return "mobileIos" === xD.siteUsed && "string" === typeof DD && yD.test(DD) ? DD : null
+             const II = MI.k.getItem(PI);
+             return "mobileIos" === gI.siteUsed && "string" === typeof II && DI.test(II) ? II : null
```

#### 1143. `bundles/bloxd.io/main.js` (Changed code · before: `L22578` → after: `L22725-L22754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22725-L22754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22725-L22754) · [Before (L22578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22578)

```diff
-           const SD = ["crash", "killed"],
+           const ZI = "mobileAppDevice";
+ 
+           function KI(II) {
+             const {
+               maker: JI,
+               model: iI,
+               playServices: EI
+             } = null !== II && void 0 !== II ? II : {}, gI = II => "string" === typeof II && rI.h.test(II) ? II : "", wI = {
+               maker: gI(JI),
+               model: gI(iI)
+             };
+             return "string" === typeof EI && (0, mI.h)(pI.Q, EI) && (wI.playServices = EI), "" === wI.maker && "" === wI.model && void 0 === wI.playServices ? null : wI
+           }
+           const yI = XI ? function() {
+               const II = ["deviceMaker", "deviceModel", "playServices"],
+                 [JI, iI, pI] = II.map((II => wI.currentUrl.getSearchParam(II)));
+ ... (14 more added lines; see GitHub link above)
```

#### 1144. `bundles/bloxd.io/main.js` (Changed code · before: `L22588` → after: `L22764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22764) · [Before (L22588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22588)

```diff
-             return null === DD ? null : (0, sD.g)(SD, DD) ? DD : (console.warn("Ignoring an unknown renderer gone reason from the app", DD), null)
+             return null === II ? null : (0, mI.h)(cI, II) ? II : (console.warn("Ignoring an unknown renderer gone reason from the app", II), null)
```

#### 1145. `bundles/bloxd.io/main.js` (Changed code · before: `L22595` → after: `L22771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22771) · [Before (L22595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22595)

```diff
-             return (0, sD.g)(fD, FD) ? {
+             return (0, mI.h)(nI, iI) ? {
```

#### 1146. `bundles/bloxd.io/main.js` (Changed code · before: `L22610` → after: `L22786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22786) · [Before (L22610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22610)

```diff
-         }, , , , , , , (DD, JD, FD) => {
+         }, , , , , , (II, JI, iI) => {
```

#### 1147. `bundles/bloxd.io/main.js` (Changed code · before: `L22614-L22615` → after: `L22789-L22791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22789-L22791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22789-L22791) · [Before (L22614-L22615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22614-L22615)

```diff
-             g: () => UD,
-             i: () => xD
+             e: () => rI,
+             h: () => mI,
+             l: () => EI
```

#### 1148. `bundles/bloxd.io/main.js` (Changed code · before: `L22617` → after: `L22793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22793) · [Before (L22617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22617)

```diff
-           var kD = FD(856);
+           var pI = iI(939);
```

#### 1149. `bundles/bloxd.io/main.js` (Changed code · before: `L22628` → after: `L22804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22804) · [Before (L22628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22628)

```diff
-             return DD.filter((DD => DD !== kD.i))
+             return II.filter((II => II !== pI.g))
```

#### 1150. `bundles/bloxd.io/main.js` (Changed code · before: `L22635` → after: `L22811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22811) · [Before (L22635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22635)

```diff
-               this.errors.push(`${this.where}${DD}`)
+               this.errors.push(`${this.where}${II}`)
```

#### 1151. `bundles/bloxd.io/main.js` (Changed code · before: `L22638` → after: `L22814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22814) · [Before (L22638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22638)

```diff
-               for (const JD of Object.keys(this.fields)) DD.includes(JD) || this.fail(`unknown field ${JSON.stringify(JD)}`)
+               for (const JI of Object.keys(this.fields)) II.includes(JI) || this.fail(`unknown field ${JSON.stringify(JI)}`)
```

#### 1152. `bundles/bloxd.io/main.js` (Changed code · before: `L22645-L22646` → after: `L22821-L22822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22821-L22822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22821-L22822) · [Before (L22645-L22646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22645-L22646)

```diff
-               const sD = null !== (kD = this.fields[DD]) && void 0 !== kD ? kD : FD;
-               return "string" === typeof sD && JD.test(sD) ? sD : (this.fail(`${DD} must be a string matching ${String(JD)}`), "")
+               const rI = null !== (pI = this.fields[II]) && void 0 !== pI ? pI : iI;
+               return "string" === typeof rI && JI.test(rI) ? rI : (this.fail(`${II} must be a string matching ${String(JI)}`), "")
```

#### 1153. `bundles/bloxd.io/main.js` (Changed code · before: `L22650` → after: `L22826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22826) · [Before (L22650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22650)

```diff
-               const UD = null !== (sD = this.fields[DD]) && void 0 !== sD ? sD : kD;
+               const mI = null !== (rI = this.fields[II]) && void 0 !== rI ? rI : pI;
```

#### 1154. `bundles/bloxd.io/main.js` (Changed code · before: `L22653` → after: `L22829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22829) · [Before (L22653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22653)

```diff
-               }(UD, JD, FD) ? UD : (this.fail(`${DD} must be a whole number from ${JD} to ${FD}`), JD)
+               }(mI, JI, iI) ? mI : (this.fail(`${II} must be a whole number from ${JI} to ${iI}`), JI)
```

#### 1155. `bundles/bloxd.io/main.js` (Changed code · before: `L22657` → after: `L22833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22833) · [Before (L22657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22657)

```diff
-               return null === (null !== (kD = this.fields[DD]) && void 0 !== kD ? kD : null) ? null : this.whole(DD, JD, FD)
+               return null === (null !== (pI = this.fields[II]) && void 0 !== pI ? pI : null) ? null : this.whole(II, JI, iI)
```

#### 1156. `bundles/bloxd.io/main.js` (Changed code · before: `L22662` → after: `L22838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22838) · [Before (L22662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22662)

```diff
-               void 0 !== JD && this.fail(`${DD} must be true or false`)
+               void 0 !== JI && this.fail(`${II} must be true or false`)
```

#### 1157. `bundles/bloxd.io/main.js` (Changed code · before: `L22667` → after: `L22843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22843) · [Before (L22667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22667)

```diff
-               return UD(JD, kD) ? kD : ((FD || void 0 !== kD && null !== kD) && this.fail(`${DD} must be one of ${JD.join(", ")}`), null)
+               return mI(JI, pI) ? pI : ((iI || void 0 !== pI && null !== pI) && this.fail(`${II} must be one of ${JI.join(", ")}`), null)
```

#### 1158. `bundles/bloxd.io/main.js` (Changed code · before: `L22676-L22677` → after: `L22852-L22853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22852-L22853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22852-L22853) · [Before (L22676-L22677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22676-L22677)

```diff
-                 const sD = JD instanceof RegExp ? `strings matching ${String(JD)}` : `values from ${JD.join(", ")}`;
-                 this.fail(`${DD} must be a list of ${kD} to ${FD} distinct ${sD}`)
+                 const rI = JI instanceof RegExp ? `strings matching ${String(JI)}` : `values from ${JI.join(", ")}`;
+                 this.fail(`${II} must be a list of ${pI} to ${iI} distinct ${rI}`)
```

#### 1159. `bundles/bloxd.io/main.js` (Changed code · before: `L22693` → after: `L22869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22869) · [Before (L22693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22693)

```diff
-               this.fail(`${DD} must be {min?, max?}, numbers with min no more than max`)
+               this.fail(`${II} must be {min?, max?}, numbers with min no more than max`)
```

#### 1160. `bundles/bloxd.io/main.js` (Changed code · before: `L22698-L22699` → after: `L22874-L22875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22874-L22875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22874-L22875) · [Before (L22698-L22699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22698-L22699)

```diff
-               const kD = null !== (JD = this.fields[DD]) && void 0 !== JD ? JD : FD ? null : {};
-               return sD(kD) || this.fail(`${DD} must be an object`), new dD(sD(kD) ? kD : {}, `${this.where}${DD}.`, this.errors)
+               const pI = null !== (JI = this.fields[II]) && void 0 !== JI ? JI : iI ? null : {};
+               return rI(pI) || this.fail(`${II} must be an object`), new gI(rI(pI) ? pI : {}, `${this.where}${II}.`, this.errors)
```

#### 1161. `bundles/bloxd.io/main.js` (Changed code · before: `L22703` → after: `L22879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22879) · [Before (L22703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22703)

```diff
-               return !Array.isArray(kD) || kD.length < JD || kD.length > FD || !kD.every(sD) ? (this.fail(`${DD} must be a list of ${JD} to ${FD} objects`), []) : kD.map(((JD, FD) => new dD(JD, `${this.where}${DD}[${FD}].`, this.errors)))
+               return !Array.isArray(pI) || pI.length < JI || pI.length > iI || !pI.every(rI) ? (this.fail(`${II} must be a list of ${JI} to ${iI} objects`), []) : pI.map(((JI, iI) => new gI(JI, `${this.where}${II}[${iI}].`, this.errors)))
```

#### 1162. `bundles/bloxd.io/main.js` (Changed code · before: `L22706` → after: `L22882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22882) · [Before (L22706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22706)

```diff
-         }, , , , , (DD, JD, FD) => {
+         }, , , , , , (II, JI, iI) => {
```

#### 1163. `bundles/bloxd.io/main.js` (Changed code · before: `L22708` → after: `L22884-L22885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22884-L22885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22884-L22885) · [Before (L22708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22708)

```diff
-             e: () => GD,
+             d: () => XI,
+             g: () => HI,
```

#### 1164. `bundles/bloxd.io/main.js` (Changed code · before: `L22710-L22711` → after: `L22887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22887) · [Before (L22710-L22711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22710-L22711)

```diff
-             m: () => LD,
-             p: () => rD
+             j: () => LI
```

#### 1165. `bundles/bloxd.io/main.js` (Changed code · before: `L22713-L22717` → after: `L22889-L22893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22889-L22893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22889-L22893) · [Before (L22713-L22717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22713-L22717)

```diff
-           var kD = FD(414),
-             sD = FD(1062),
-             UD = FD(27),
-             xD = FD(1064),
-             dD = FD(1021);
+           var pI = iI(453),
+             rI = iI(1118),
+             mI = iI(32),
+             EI = iI(1124),
+             gI = iI(1076);
```

#### 1166. `bundles/bloxd.io/main.js` (Changed code · before: `L22724` → after: `L22900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22900) · [Before (L22724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22724)

```diff
-             return DD ? (sD = JD, jD.includes(sD) ? JD : FD ? kD ? "bothNoticeDue" : "packNoticeDue" : kD ? "webGpuNoticeDue" : null) : null;
+             return II ? (rI = JI, xI.includes(rI) ? JI : iI ? pI ? "bothNoticeDue" : "packNoticeDue" : pI ? "webGpuNoticeDue" : null) : null;
```

#### 1167. `bundles/bloxd.io/main.js` (Changed code · before: `L22731` → after: `L22907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22907) · [Before (L22731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22731)

```diff
-             return "packsOnly" === DD ? pD : uD
+             return "packsOnly" === II ? MI : wI
```

#### 1168. `bundles/bloxd.io/main.js` (Changed code · before: `L22738-L22741` → after: `L22914-L22917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22914-L22917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22914-L22917) · [Before (L22738-L22741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22738-L22741)

```diff
-                 FD = UD.h.getItem(JD),
-                 uD = "guard" === DD && (!0 === UD.h.getItem(kD.sc) || !0 === UD.h.getItem(xD.e)),
-                 pD = !(!0 === UD.h.getItem(zD)) && !0 === UD.h.getItem(sD.d);
-               eD = tD(null !== DD, FD, pD, uD), null !== eD && eD !== FD && ("guard" === DD && (UD.h.removeItem(kD.sc), (0, dD.c)(), UD.h.removeItem(xD.e)), UD.h.setItem(JD, eD))
+                 iI = mI.g.getItem(JI),
+                 wI = "guard" === II && (!0 === mI.g.getItem(pI.Nc) || !0 === mI.g.getItem(EI.e)),
+                 MI = !(!0 === mI.g.getItem(uI)) && !0 === mI.g.getItem(rI.c);
+               eI = kI(null !== II, iI, MI, wI), null !== eI && eI !== iI && ("guard" === II && (mI.g.removeItem(pI.Nc), (0, gI.d)(), mI.g.removeItem(EI.e)), mI.g.setItem(JI, eI))
```

#### 1169. `bundles/bloxd.io/main.js` (Changed code · before: `L22757` → after: `L22933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22933) · [Before (L22757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22757)

```diff
-             null !== DD && ("webGpu" !== DD && UD.h.setItem(zD, !0), eD = "paused", UD.h.setItem(hD(yD), eD))
+             null !== II && ("webGpu" !== II && mI.g.setItem(uI, !0), eI = "paused", mI.g.setItem(DI(PI), eI))
```

#### 1170. `bundles/bloxd.io/main.js` (Changed code · before: `L22759` → after: `L22935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22935) · [Before (L22759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22759)

```diff
-         }, , (DD, JD, FD) => {
+         }, , , , (II, JI, iI) => {
```

#### 1171. `bundles/bloxd.io/main.js` (Changed code · before: `L22762-L22763` → after: `L22939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22939) · [Before (L22762-L22763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22762-L22763)

```diff
-             f: () => dD,
-             h: () => xD
+             f: () => EI
```

#### 1172. `bundles/bloxd.io/main.js` (Changed code · before: `L22765` → after: `L22941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22941) · [Before (L22765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22765)

```diff
-           var kD = FD(27);
+           var pI = iI(32);
```

#### 1173. `bundles/bloxd.io/main.js` (Changed code · before: `L22770` → after: `L22946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22946) · [Before (L22770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22770)

```diff
-             null === DD ? kD.h.removeItem(sD) : kD.h.setItem(sD, "none" !== DD), "builtIn" === DD ? kD.h.setItem(UD, !0) : kD.h.removeItem(UD)
+             null === II ? pI.g.removeItem(rI) : pI.g.setItem(rI, "none" !== II), "builtIn" === II ? pI.g.setItem(mI, !0) : pI.g.removeItem(mI)
```

#### 1174. `bundles/bloxd.io/main.js` (Changed code · before: `L22774` → after: `L22950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22950) · [Before (L22774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22774)

```diff
-             return !0 === kD.h.getItem(UD)
+             return !0 === pI.g.getItem(mI)
```

#### 1175. `bundles/bloxd.io/main.js` (Changed code · before: `L22776` → after: `L22952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22952) · [Before (L22776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22776)

```diff
-         }, , (DD, JD, FD) => {
+         }, , , , , , (II, JI, iI) => {
```

#### 1176. `bundles/bloxd.io/main.js` (Changed code · before: `L22783` → after: `L22959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22959) · [Before (L22783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22783)

```diff
-             c: () => sD
+             d: () => rI
```

#### 1177. `bundles/bloxd.io/main.js` (Changed code · before: `L22785-L22786` → after: `L22961-L22962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22961-L22962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22961-L22962) · [Before (L22785-L22786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22785-L22786)

```diff
-           var kD = FD(969);
-           const sD = "undefined" !== typeof navigator && (UD = navigator.userAgent, (0, kD.h)(UD));
+           var pI = iI(1024);
+           const rI = "undefined" !== typeof navigator && (mI = navigator.userAgent, (0, pI.e)(mI));
```

#### 1178. `bundles/bloxd.io/main.js` (Changed code · before: `L22788` → after: `L22964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22964) · [Before (L22788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22788)

```diff
-         }, , , , , , , , (DD, JD, FD) => {
+         }, , , , , (II, JI, iI) => {
```

#### 1179. `bundles/bloxd.io/main.js` (Changed code · before: `L22797` → after: `L22973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22973) · [Before (L22797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22797)

```diff
-         }, , (DD, JD, FD) => {
+         }, , , , , , , , (II, JI, iI) => {
```

#### 1180. `bundles/bloxd.io/main.js` (Changed code · before: `L22799-L22801` → after: `L22975-L22977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22975-L22977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22975-L22977) · [Before (L22799-L22801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22799-L22801)

```diff
-             d: () => xD,
-             e: () => kD,
-             i: () => UD,
+             c: () => EI,
+             g: () => pI,
+             j: () => mI,
```

#### 1181. `bundles/bloxd.io/main.js` (Changed code · before: `L22808` → after: `L22984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22984) · [Before (L22808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22808)

```diff
-         }, , , , , , , , (DD, JD, FD) => {
+         }, , , , , , , , , (II, JI, iI) => {
```

#### 1182. `bundles/bloxd.io/main.js` (Changed code · before: `L22810` → after: `L22986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22986) · [Before (L22810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22810)

```diff
-             d: () => UD
+             c: () => mI
```

#### 1183. `bundles/bloxd.io/main.js` (Changed code · before: `L22812-L22813` → after: `L22988-L22989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22988-L22989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22988-L22989) · [Before (L22812-L22813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22812-L22813)

```diff
-           var kD = FD(27),
-             sD = FD(1092);
+           var pI = iI(32),
+             rI = iI(1161);
```

#### 1184. `bundles/bloxd.io/main.js` (Changed code · before: `L22820-L22821` → after: `L22996-L22997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22996-L22997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L22996-L22997) · [Before (L22820-L22821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22820-L22821)

```diff
-                 const DD = kD.h.getItem(this.options.storageKey);
-                 this.options.isCohort(DD) ? this.decided = DD : (this.decided = this.decideAtBoot(), this.final = sD.k.then((DD => {
+                 const II = pI.g.getItem(this.options.storageKey);
+                 this.options.isCohort(II) ? this.decided = II : (this.decided = this.decideAtBoot(), this.final = rI.q.then((II => {
```

#### 1185. `bundles/bloxd.io/main.js` (Changed code · before: `L22831` → after: `L23007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L23007) · [Before (L22831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22831)

```diff
-               const DD = this.options.decide(sD.x),
+               const II = this.options.decide(rI.C),
```

#### 1186. `bundles/bloxd.io/main.js` (Changed code · before: `L22833` → after: `L23009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L23009) · [Before (L22833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22833)

```diff
-               return null === JD || this.storageKeeps(DD) ? DD : JD
+               return null === JI || this.storageKeeps(II) ? II : JI
```

#### 1187. `bundles/bloxd.io/main.js` (Changed code · before: `L22838-L22839` → after: `L23014-L23015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23014-L23015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L23014-L23015) · [Before (L22838-L22839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22838-L22839)

```diff
-                 sD = kD.h.setItem(this.options.storageKey, JD);
-               this.decided = sD || null === FD ? JD : FD
+                 rI = pI.g.setItem(this.options.storageKey, JI);
+               this.decided = rI || null === iI ? JI : iI
```

#### 1188. `bundles/bloxd.io/main.js` (Changed code · before: `L22842-L22843` → after: `L23018-L23019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23018-L23019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L23018-L23019) · [Before (L22842-L22843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22842-L22843)

```diff
-               const JD = kD.h.setItem(this.options.storageKey, DD);
-               return kD.h.removeItem(this.options.storageKey), JD
+               const JI = pI.g.setItem(this.options.storageKey, II);
+               return pI.g.removeItem(this.options.storageKey), JI
```

#### 1189. `bundles/bloxd.io/main.js` (Changed code · before: `L22846` → after: `L23022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L23022) · [Before (L22846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22846)

```diff
-         }, , (DD, JD, FD) => {
+         }, , , , , , , (II, JI, iI) => {
```

#### 1190. `bundles/bloxd.io/main.js` (Changed code · before: `L22849-L22851` → after: `L23025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L23025) · [Before (L22849-L22851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22849-L22851)

```diff
-             h: () => ID,
-             j: () => CD,
-             k: () => HD,
+             i: () => cI,
```

#### 1191. `bundles/bloxd.io/main.js` (Changed code · before: `L22853-L22855` → after: `L23027-L23028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23027-L23028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L23027-L23028) · [Before (L22853-L22855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22853-L22855)

```diff
-             o: () => KD,
-             r: () => ED,
-             t: () => gD,
+             q: () => TI,
+             u: () => FI,
```

#### 1192. `bundles/bloxd.io/main.js` (Changed code · before: `L22857-L22858` → after: `L23030-L23034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23030-L23034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L23030-L23034) · [Before (L22857-L22858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22857-L22858)

```diff
-             B: () => iD,
-             E: () => vD
+             z: () => jI,
+             A: () => aI,
+             C: () => tI,
+             G: () => bI,
+             J: () => OI
```

#### 1193. `bundles/bloxd.io/main.js` (Changed code · before: `L22860-L22865` → after: `L23036-L23041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23036-L23041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L23036-L23041) · [Before (L22860-L22865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22860-L22865)

```diff
-           var kD = FD(1111),
-             sD = FD(1098),
-             UD = FD(798),
-             xD = FD(810),
-             dD = FD(27),
-             uD = FD(1104);
+           var pI = iI(1172),
+             rI = iI(1167),
+             mI = iI(874),
+             EI = iI(883),
+             gI = iI(32),
+             wI = iI(1169);
```

#### 1194. `bundles/bloxd.io/main.js` (Changed code · before: `L22867-L22868` → after: `L23043-L23044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23043-L23044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L23043-L23044) · [Before (L22867-L22868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22867-L22868)

```diff
-           var zD = FD(105),
-             jD = FD(828);
+           var uI = iI(114),
+             xI = iI(904);
```

#### 1195. `bundles/bloxd.io/main.js` (Changed code · before: `L22885` → after: `L23061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L23061) · [Before (L22885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22885)

```diff
-             return (0, dD.s)(JD) ? JD : null
+             return (0, gI.s)(JI) ? JI : null
```

#### 1196. `bundles/bloxd.io/main.js` (Changed code · before: `L22889-L22890` → after: `L23065-L23066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23065-L23066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L23065-L23066) · [Before (L22889-L22890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22889-L22890)

```diff
-             const DD = dD.h.getItem(yD);
-             return "string" === typeof DD ? DD : null
+             const II = gI.g.getItem(PI);
+             return "string" === typeof II ? II : null
```

#### 1197. `bundles/bloxd.io/main.js` (Changed code · before: `L22903` → after: `L23079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L23079) · [Before (L22903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22903)

```diff
-             return null !== (DD = null !== (JD = nD(tD, GD)) && void 0 !== JD ? JD : nD(eD, BD)) && void 0 !== DD ? DD : function() {
+             return null !== (II = null !== (JI = KI(kI, XI)) && void 0 !== JI ? JI : KI(eI, HI)) && void 0 !== II ? II : function() {
```

#### 1198. `bundles/bloxd.io/main.js` (Changed code · before: `L22905` → after: `L23081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L23081) · [Before (L22905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22905)

```diff
-                 JD = dD.h.getItem(GD);
+                 JI = gI.g.getItem(XI);
```

#### 1199. `bundles/bloxd.io/main.js` (Changed code · before: `L22908` → after: `L23084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L23084) · [Before (L22908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22908)

```diff
-                 recoveredGuestId: "string" === typeof JD ? JD : null
+                 recoveredGuestId: "string" === typeof JI ? JI : null
```

#### 1200. `bundles/bloxd.io/main.js` (Changed code · before: `L22915` → after: `L23091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L23091) · [Before (L22915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22915)

```diff
-             return null !== (DD = null === (JD = qD()) || void 0 === JD ? void 0 : JD.token) && void 0 !== DD ? DD : null
+             return null !== (II = null === (JI = yI()) || void 0 === JI ? void 0 : JI.token) && void 0 !== II ? II : null
```

#### 1201. `bundles/bloxd.io/main.js` (Changed code · before: `L22919` → after: `L23095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L23095) · [Before (L22919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22919)

```diff
-             return (0, kD.k)((0, sD.e)(), (0, sD.e)(), (0, sD.e)())
+             return (0, pI.h)((0, rI.e)(), (0, rI.e)(), (0, rI.e)())
```

#### 1202. `bundles/bloxd.io/main.js` (Changed code · before: `L22924` → after: `L23100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L23100) · [Before (L22924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22924)

```diff
-             return null !== (JD = null === (FD = (0, kD.d)(DD)) || void 0 === FD ? void 0 : FD.x) && void 0 !== JD ? JD : null
+             return null !== (JI = null === (iI = (0, pI.d)(II)) || void 0 === iI ? void 0 : iI.x) && void 0 !== JI ? JI : null
```

#### 1203. `bundles/bloxd.io/main.js` (Changed code · before: `L22931` → after: `L23107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L23107) · [Before (L22931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22931)

```diff
-             const FD = null !== (DD = hD) && void 0 !== DD ? DD : cD();
+             const iI = null !== (II = DI) && void 0 !== II ? II : nI();
```

#### 1204. `bundles/bloxd.io/main.js` (Changed code · before: `L22941` → after: `L23117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L23117) · [Before (L22941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22941)

```diff
-             dD.h.setItem(yD, DD.token), null !== DD.recoveredGuestId ? dD.h.setItem(GD, DD.recoveredGuestId) : dD.h.removeItem(GD)
+             gI.g.setItem(PI, II.token), null !== II.recoveredGuestId ? gI.g.setItem(XI, II.recoveredGuestId) : gI.g.removeItem(XI)
```

#### 1205. `bundles/bloxd.io/main.js` (Changed code · before: `L22950` → after: `L23126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L23126) · [Before (L22950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22950)

```diff
-             VD(tD, GD, kD), (0, jD.e)() ? SD(tD) === DD ? function() {
+             NI(kI, XI, pI), (0, xI.g)() ? hI(kI) === II ? function() {
```

#### 1206. `bundles/bloxd.io/main.js` (Changed code · before: `L22953` → after: `L23129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L23129) · [Before (L22953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L22953)

```diff
-               null !== fD() && (dD.h.removeItem(yD), dD.h.removeItem(GD))
+               null !== ZI() && (gI.g.removeItem(PI), gI.g.removeItem(XI))
```
