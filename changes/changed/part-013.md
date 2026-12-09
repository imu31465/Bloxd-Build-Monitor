# Changed — Bundle Modifications Report (Part 013 / 127)

- **Updated at**: `2026-12-10T00:58 JST`
- **Part**: `13 / 127` (**420** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 012](part-012.md) · [Part 014 →](part-014.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/100.js` (pj3onf.6e808522 → 8wx45.6e265ffb · continued)

- **File**: `bundles/bloxd.io/chunks/js/100.js` (4896 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13)

#### 4009. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30768-L30769` → after: `L31258-L31259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31258-L31259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31258-L31259) · [Before (L30768-L30769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30768-L30769)

```diff
-               CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t${(0,Re.e)(Qe,"aAtlasIdx1","float","highp")}\n\t\t\t\t\t${(0,Re.e)(Qe,"aArmourTint","vec4","lowp")}\n\n\t\t\t\t\t${(0,le.ob)(Qe)}\n\t\t\t\t`,
-               CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t${ee}.x = (${ee}.x + ${(0,Re.vb)(Qe,"aAtlasIdx1")}) / ${(0,Re.pb)(Qe,"uArmourAtlasTexNum")};\n\t\t\t\t\t${(0,Re.ib)(Qe,(0,Re.zb)(Qe,"vTintAndOpacity"),`${(0,Re.vb)(Qe,"aArmourTint")}.xyz`)}\n\t\t\t\t`
+               CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t${(0,bt.d)(pt,"aAtlasIdx1","float","highp")}\n\t\t\t\t\t${(0,bt.d)(pt,"aArmourTint","vec4","lowp")}\n\n\t\t\t\t\t${(0,Lt.qb)(pt)}\n\t\t\t\t`,
+               CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t${tt}.x = (${tt}.x + ${(0,bt.Ib)(pt,"aAtlasIdx1")}) / ${(0,bt.xb)(pt,"uArmourAtlasTexNum")};\n\t\t\t\t\t${(0,bt.jb)(pt,(0,bt.Jb)(pt,"vTintAndOpacity"),`${(0,bt.Ib)(pt,"aArmourTint")}.xyz`)}\n\t\t\t\t`
```

#### 4010. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30773-L30774` → after: `L31263-L31264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31263-L31264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31263-L31264) · [Before (L30773-L30774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30773-L30774)

```diff
-             CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t${(0,le.ob)(Qe)}\n\t\t\t\t`,
-             [(0, Re.x)(Qe)]: `\n\t\t\t\t\t${(0,Re.w)(Qe,"vec4","col1",(0,Re.db)(Qe,"diffuseSampler",(0,Re.J)(Qe,"vMainUV1")))}\n\t\t\t\t\tbaseColor = ${(0,Re.k)(Qe,"vec4",`col1.rgb * ${(0,Re.J)(Qe,"vTintAndOpacity")}.xyz`,"col1.a")};\n\t\t\t\t`
+             CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t${(0,Lt.qb)(pt)}\n\t\t\t\t`,
+             [(0, bt.v)(pt)]: `\n\t\t\t\t\t${(0,bt.s)(pt,"vec4","col1",(0,bt.db)(pt,"diffuseSampler",(0,bt.L)(pt,"vMainUV1")))}\n\t\t\t\t\tbaseColor = ${(0,bt.h)(pt,"vec4",`col1.rgb * ${(0,bt.L)(pt,"vTintAndOpacity")}.xyz`,"col1.a")};\n\t\t\t\t`
```

#### 4011. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30777` → after: `L31267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31267) · [Before (L30777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30777)

```diff
-         Uw() {
+         Dr() {
```

#### 4012. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30779-L30781` → after: `L31269-L31271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31269-L31271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31269-L31271) · [Before (L30779-L30781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30779-L30781)

```diff
-             Qe = (0, Re.pb)(ee, "uArmourAtlasTexNum"),
-             je = (0, Re.J)(ee, "vMainUV1"),
-             le = `${je}.x * ${Qe}`;
+             pt = (0, bt.xb)(tt, "uArmourAtlasTexNum"),
+             ht = (0, bt.L)(tt, "vMainUV1"),
+             Lt = `${ht}.x * ${pt}`;
```

#### 4013. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30784-L30786` → after: `L31274-L31276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31274-L31276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31274-L31276) · [Before (L30784-L30786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30784-L30786)

```diff
-               cells: `vec2f(${Qe}, 1.0)`,
-               layers: [`floor(${le})`],
-               uv: `vec2f(fract(${le}), ${je}.y)`,
+               cells: `vec2f(${pt}, 1.0)`,
+               layers: [`floor(${Lt})`],
+               uv: `vec2f(fract(${Lt}), ${ht}.y)`,
```

#### 4014. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30789` → after: `L31279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31279) · [Before (L30789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30789)

```diff
-             enchantTier: `${(0,Re.vb)(ee,"aArmourTint")}.w`
+             enchantTier: `${(0,bt.Ib)(tt,"aArmourTint")}.w`
```

#### 4015. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30793` → after: `L31283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31283) · [Before (L30793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30793)

```diff
-     (0, ne.l)(re)
+     (0, Ut.j)(et)
```

#### 4016. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30795` → after: `L31285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31285) · [Before (L30795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30795)

```diff
-   41696: (ee, Qe, je) => {
+   42024: (tt, pt, ht) => {
```

#### 4017. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30798-L30799` → after: `L31289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31289) · [Before (L30798-L30799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30798-L30799)

```diff
-       f: () => me,
-       g: () => pe
+       e: () => ot
```

#### 4018. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30801-L30806` → after: `L31291-L31296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31291-L31296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31291-L31296) · [Before (L30801-L30806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30801-L30806)

```diff
-     var le = je(41175),
-       Me = je(41061),
-       ae = je(41160),
-       Re = je(41069),
-       ne = je(41158),
-       Ye = je(41077);
+     var Lt = ht(41463),
+       Rt = ht(41340),
+       At = ht(41439),
+       bt = ht(41342),
+       Ut = ht(41432),
+       Gt = ht(41356);
```

#### 4019. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30811` → after: `L31301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31301) · [Before (L30811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30811)

```diff
-       const Qe = (0, Re.k)(ee, "vec3", (0, Re.vb)(ee, "texAtlasIndices")),
+       const pt = (0, bt.h)(tt, "vec3", (0, bt.Ib)(tt, "texAtlasIndices")),
```

#### 4020. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30814-L30815` → after: `L31304-L31305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31304-L31305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31304-L31305) · [Before (L30814-L30815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30814-L30815)

```diff
-           const ae = (0, Re.k)(ee, "vec3", ...le);
-           return (0, Re.k)(ee, "vec3", (0, Re.A)(ee, `equal(${Qe}, ${ae})`, `${Qe} == ${ae}`))
+           const At = (0, bt.h)(tt, "vec3", ...Lt);
+           return (0, bt.h)(tt, "vec3", (0, bt.A)(tt, `equal(${pt}, ${At})`, `${pt} == ${At}`))
```

#### 4021. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30817-L30818` → after: `L31307-L31308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31307-L31308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31307-L31308) · [Before (L30817-L30818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30817-L30818)

```diff
-         le = [`dot(${(0,Re.vb)(ee,"aAtlasIdxFaces012")}, ${je("0.0","1.0","2.0")})`, `dot(${(0,Re.vb)(ee,"aAtlasIdxFaces345")}, ${je("3.0","4.0","5.0")})`].join(" + ");
-       return `\n                    #ifdef BLOXD_PER_FACE_ATLAS_IDX\n                        ${(0,Re.w)(ee,"float","atlasIdxIn",le,"highp")}\n                    #else\n                        ${(0,Re.w)(ee,"float","atlasIdxIn",(0,Re.vb)(ee,"texAtlasIndices"),"highp")}\n          … [truncated]
+         Lt = [`dot(${(0,bt.Ib)(tt,"aAtlasIdxFaces012")}, ${ht("0.0","1.0","2.0")})`, `dot(${(0,bt.Ib)(tt,"aAtlasIdxFaces345")}, ${ht("3.0","4.0","5.0")})`].join(" + ");
+       return `\n                    #ifdef BLOXD_PER_FACE_ATLAS_IDX\n                        ${(0,bt.s)(tt,"float","atlasIdxIn",Lt,"highp")}\n                    #else\n                        ${(0,bt.s)(tt,"float","atlasIdxIn",(0,bt.Ib)(tt,"texAtlasIndices"),"highp")}\n          … [truncated]
```

#### 4022. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30824-L30825` → after: `L31314-L31315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31314-L31315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31314-L31315) · [Before (L30824-L30825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30824-L30825)

```diff
-         layers: null !== (Qe = ee.imagesPerAtlas[0]) && void 0 !== Qe ? Qe : oe,
-         width: null !== (je = ee.atlasTexelWidth) && void 0 !== je ? je : re
+         layers: null !== (pt = tt.imagesPerAtlas[0]) && void 0 !== pt ? pt : kt,
+         width: null !== (ht = tt.atlasTexelWidth) && void 0 !== ht ? ht : et
```

#### 4023. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30834` → after: `L31324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31324) · [Before (L30834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30834)

```diff
-       return ee.useWebGL2 && Qe > 1 && (0, Re.T)(je)
+       return tt.useWebGL2 && pt > 1 && (0, bt.V)(ht)
```

#### 4024. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30840-L30842` → after: `L31330-L31332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31330-L31332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31330-L31332) · [Before (L30840-L30842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30840-L30842)

```diff
-       const Me = (0, le.sb)(null !== (je = ee.atlasTexelWidth) && void 0 !== je ? je : re),
-         ae = (0, Re.J)(Qe, "vDiffuseUV");
-       return `\n                        ${(0,Re.w)(Qe,"vec2","atlasTexelUV",`${ae} * ${Me}`)}\n                        ${(0,Re.w)(Qe,"vec2","atlasDdx",(0,Re.l)(Qe,"atlasTexelUV"))}\n                        ${(0,Re.w)(Qe,"vec2","atlasDdy",(0,Re.o)(Qe,"atlasTexelUV"))}\n            … [truncated]
+       const Rt = (0, Lt.rb)(null !== (ht = tt.atlasTexelWidth) && void 0 !== ht ? ht : et),
+         At = (0, bt.L)(pt, "vDiffuseUV");
+       return `\n                        ${(0,bt.s)(pt,"vec2","atlasTexelUV",`${At} * ${Rt}`)}\n                        ${(0,bt.s)(pt,"vec2","atlasDdx",(0,bt.i)(pt,"atlasTexelUV"))}\n                        ${(0,bt.s)(pt,"vec2","atlasDdy",(0,bt.m)(pt,"atlasTexelUV"))}\n            … [truncated]
```

#### 4025. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30846-L30847` → after: `L31336-L31337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31336-L31337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31336-L31337) · [Before (L30846-L30847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30846-L30847)

```diff
-       const ne = `textureAtlas${je}`,
-         Ye = (0, Re.J)(Qe, "vDiffuseUV"),
+       const Ut = `textureAtlas${ht}`,
+         Gt = (0, bt.L)(pt, "vDiffuseUV"),
```

#### 4026. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30849-L30851` → after: `L31339-L31341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31339-L31341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31339-L31341) · [Before (L30849-L30851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30849-L30851)

```diff
-         oe = je > 0 ? `${ae} - ${le[0].toFixed(1)} * ${je.toFixed(1)}` : ae;
-       if (ee.useWebGL2) return (0, Re.ab)(Qe, ne, Ye, oe, re);
-       const Ke = ee.greedyMeshed ? `vec2(${Ye}.x, (fract(${Ye}.y) + floor(${oe} + 0.5)) / ${le[je].toFixed(1)})` : Me > 1 ? `${Ye} - vec2(0.0, ${je.toFixed(1)})` : Ye;
+         kt = ht > 0 ? `${At} - ${Lt[0].toFixed(1)} * ${ht.toFixed(1)}` : At;
+       if (tt.useWebGL2) return (0, bt.cb)(pt, Ut, Gt, kt, et);
+       const mt = tt.greedyMeshed ? `vec2(${Gt}.x, (fract(${Gt}.y) + floor(${kt} + 0.5)) / ${Lt[ht].toFixed(1)})` : Rt > 1 ? `${Gt} - vec2(0.0, ${ht.toFixed(1)})` : Gt;
```

#### 4027. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30857` → after: `L31347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31347) · [Before (L30857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30857)

```diff
-       return 1 === Me ? `baseColor = ${Ne(ee,Qe,0,le,1,je)};` : le.map(((ae, Re) => `\n                        if (${je} < ${le[0]*(Re+1)-.5}) {\n                            baseColor = ${Ne(ee,Qe,Re,le,Me,je)};\n                        }${Re+1<Me?" else ":""}`)).join("")
+       return 1 === Rt ? `baseColor = ${Kt(tt,pt,0,Lt,1,ht)};` : Lt.map(((At, bt) => `\n                        if (${ht} < ${Lt[0]*(bt+1)-.5}) {\n                            baseColor = ${Kt(tt,pt,bt,Lt,Rt,ht)};\n                        }${bt+1<Rt?" else ":""}`)).join("")
```

#### 4028. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30861` → after: `L31351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31351) · [Before (L30861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30861)

```diff
-       return `\n                    ${(0,Re.w)(ee,"float","animParamIndex","3.0 * min(numAnimTextures, floor(atlasIdxIn))")}\n                    ${(0,Re.w)(ee,"float","animStateMask",Qe((0,Re.lb)(ee,"animParamIndex")))}\n                    ${(0,Re.w)(ee,"float","animTexIndexSta … [truncated]
+       return `\n                    ${(0,bt.s)(tt,"float","animParamIndex","3.0 * min(numAnimTextures, floor(atlasIdxIn))")}\n                    ${(0,bt.s)(tt,"float","animStateMask",pt((0,bt.sb)(tt,"animParamIndex")))}\n                    ${(0,bt.s)(tt,"float","animTexIndexSta … [truncated]
```

#### 4029. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30876` → after: `L31366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31366) · [Before (L30876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30876)

```diff
-         for (let Qe = 0; Qe < this.textureAtlases.length; Qe++) ee.push(`textureAtlas${Qe}`)
+         for (let pt = 0; pt < this.textureAtlases.length; pt++) tt.push(`textureAtlas${pt}`)
```

#### 4030. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30882` → after: `L31372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31372) · [Before (L30882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30882)

```diff
-         return this.animDataPerTex ? (0, ae.d)([{
+         return this.animDataPerTex ? (0, At.b)([{
```

#### 4031. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30898-L30899` → after: `L31388-L31389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31388-L31389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31388-L31389) · [Before (L30898-L30899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30898-L30899)

```diff
-           if (this.textureAtlases[le]) ee.setTexture(`textureAtlas${le}`, this.textureAtlases[le]);
-           else null === (je = ee.expectTexture) || void 0 === je || je.call(ee, `textureAtlas${le}`)
+           if (this.textureAtlases[Lt]) tt.setTexture(`textureAtlas${Lt}`, this.textureAtlases[Lt]);
+           else null === (ht = tt.expectTexture) || void 0 === ht || ht.call(tt, `textureAtlas${Lt}`)
```

#### 4032. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30901` → after: `L31391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31391) · [Before (L30901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30901)

```diff
-         this.animDataPerTex && (this.animData.x = (0, ne.j)(Qe), ee.updateVector3("uAnimData", this.animData))
+         this.animDataPerTex && (this.animData.x = (0, Ut.e)(pt), tt.updateVector3("uAnimData", this.animData))
```

#### 4033. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30910` → after: `L31400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31400) · [Before (L30910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30910)

```diff
-             return null !== (je = this.imagesPerAtlas[Qe]) && void 0 !== je ? je : oe
+             return null !== (ht = this.imagesPerAtlas[pt]) && void 0 !== ht ? ht : kt
```

#### 4034. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30912-L30915` → after: `L31402-L31405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31402-L31405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31402-L31405) · [Before (L30912-L30915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30912-L30915)

```diff
-           Me = je.map(((ee, je) => (0, Re.kb)(Qe, `textureAtlas${je}`, this.useWebGL2 ? "2dArray" : "2d"))).join("\n"),
-           ae = (0, Re.pb)(Qe, "uAnimData"),
-           ne = (0, Re.pb)(Qe, "uAnimDataPerTex"),
-           Ye = (0, Re.g)(Qe),
+           Rt = ht.map(((tt, ht) => (0, bt.ob)(pt, `textureAtlas${ht}`, this.useWebGL2 ? "2dArray" : "2d"))).join("\n"),
+           At = (0, bt.xb)(pt, "uAnimData"),
+           Ut = (0, bt.xb)(pt, "uAnimDataPerTex"),
+           Gt = (0, bt.f)(pt),
```

#### 4035. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30917-L30918` → after: `L31407-L31408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31407-L31408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31407-L31408) · [Before (L30917-L30918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30917-L30918)

```diff
-             const Qe = (0, Re.rb)(ee, "texAtlasIndex", "float", "mediump");
-             return (0, Re.T)(ee) ? Qe : `#ifdef WEBGL2\nflat ${(0,Re.rb)(ee,"texAtlasIndex","float","highp")}\n#else\n${Qe}\n#endif`
+             const pt = (0, bt.Bb)(tt, "texAtlasIndex", "float", "mediump");
+             return (0, bt.V)(tt) ? pt : `#ifdef WEBGL2\nflat ${(0,bt.Bb)(tt,"texAtlasIndex","float","highp")}\n#else\n${pt}\n#endif`
```

#### 4036. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30920` → after: `L31410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31410) · [Before (L30920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30920)

```diff
-           ie = (0, Re.J)(Qe, "texAtlasIndex");
+           Tt = (0, bt.L)(pt, "texAtlasIndex");
```

#### 4037. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30923-L30924` → after: `L31413-L31414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31413-L31414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31413-L31414) · [Before (L30923-L30924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30923-L30924)

```diff
-           CUSTOM_VERTEX_MAIN_BEGIN: Ke(Qe) + (this.animDataPerTex ? `\n                    ${(0,Re.w)(Qe,"float","animTick",(0,Re.M)(Qe,"animTick",`${ae}.x`))}\n                    ${(0,Re.w)(Qe,"float","animTickStride",`${ae}.y`)}\n                    ${(0,Re.w)(Qe,"float","numA … [truncated]
-           CUSTOM_VERTEX_DEFINITIONS: `\n                ${(0,Re.T)(Qe)?"":Me}\n                ${(0,Re.e)(Qe,"texAtlasIndices","float","mediump")}\n                #ifdef BLOXD_PER_FACE_ATLAS_IDX\n                    ${(0,Re.e)(Qe,"aAtlasIdxFaces012","vec3","highp")}\n            … [truncated]
+           CUSTOM_VERTEX_MAIN_BEGIN: mt(pt) + (this.animDataPerTex ? `\n                    ${(0,bt.s)(pt,"float","animTick",(0,bt.N)(pt,"animTick",`${At}.x`))}\n                    ${(0,bt.s)(pt,"float","animTickStride",`${At}.y`)}\n                    ${(0,bt.s)(pt,"float","numA … [truncated]
+           CUSTOM_VERTEX_DEFINITIONS: `\n                ${(0,bt.V)(pt)?"":Rt}\n                ${(0,bt.d)(pt,"texAtlasIndices","float","mediump")}\n                #ifdef BLOXD_PER_FACE_ATLAS_IDX\n                    ${(0,bt.d)(pt,"aAtlasIdxFaces012","vec3","highp")}\n            … [truncated]
```

#### 4038. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30927-L30928` → after: `L31417-L31418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31417-L31418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31417-L31418) · [Before (L30927-L30928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30927-L30928)

```diff
-           [(0, Re.x)(Qe)]: `${fe(this,Qe)}${Pe(this,Qe,ie,le)}`,
-           CUSTOM_FRAGMENT_DEFINITIONS: `\n                ${Me}\n                ${re}\n            `
+           [(0, bt.v)(pt)]: `${ft(this,pt)}${it(this,pt,Tt,Lt)}`,
+           CUSTOM_FRAGMENT_DEFINITIONS: `\n                ${Rt}\n                ${et}\n            `
```

#### 4039. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30932` → after: `L31422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31422) · [Before (L30932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30932)

```diff
-     (0, Ye.l)(pe)
+     (0, Gt.j)(ot)
```

#### 4040. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30934` → after: `L31424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31424) · [Before (L30934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30934)

```diff
-   41725: (ee, Qe, je) => {
+   42044: (tt, pt, ht) => {
```

#### 4041. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30936-L30939` → after: `L31426-L31429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31426-L31429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31426-L31429) · [Before (L30936-L30939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30936-L30939)

```diff
-       b: () => Ne,
-       f: () => Pe,
-       i: () => fe,
-       j: () => Ke
+       d: () => Kt,
+       h: () => it,
+       l: () => ft,
+       m: () => mt
```

#### 4042. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30941-L30946` → after: `L31431-L31436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31431-L31436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31431-L31436) · [Before (L30941-L30946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30941-L30946)

```diff
-     var le = je(41175),
-       Me = je(41061),
-       ae = je(41160),
-       Re = je(41069),
-       ne = je(41077),
-       Ye = je(41072);
+     var Lt = ht(41463),
+       Rt = ht(41340),
+       At = ht(41439),
+       bt = ht(41342),
+       Ut = ht(41356),
+       Gt = ht(41350);
```

#### 4043. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30962` → after: `L31452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31452) · [Before (L30962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30962)

```diff
-       return `${ee}.r > 0.0 || ${ee}.g > 0.0 || ${ee}.b > 0.0`
+       return `${tt}.r > 0.0 || ${tt}.g > 0.0 || ${tt}.b > 0.0`
```

#### 4044. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30966-L30968` → after: `L31456-L31458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31456-L31458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31456-L31458) · [Before (L30966-L30968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30966-L30968)

```diff
-       const Me = (Qe, je) => (0, Re.w)(ee, "float", Qe, je),
-         ae = (Qe, je) => (0, Re.w)(ee, "vec3", Qe, je);
-       return `\n\t\t${ae("localPos",`rotationY(${Qe}.w) * ${je}.xyz`)}\n\t\t${Me("tickVal",`${je}.w / 1000.0`)}\n\t\t${Me("mix1","addLine(localPos, tickVal, 1.1)")}\n\t\t${Me("mix2","addLine(localPos / GOLDEN_RATIO, tickVal / GOLDEN_RATIO, 2.4)")}\n\t\t${Me("totalMix","mix1 * 0.7 … [truncated]
+       const Rt = (pt, ht) => (0, bt.s)(tt, "float", pt, ht),
+         At = (pt, ht) => (0, bt.s)(tt, "vec3", pt, ht);
+       return `\n\t\t${At("localPos",`rotationY(${pt}.w) * ${ht}.xyz`)}\n\t\t${Rt("tickVal",`${ht}.w / 1000.0`)}\n\t\t${Rt("mix1","addLine(localPos, tickVal, 1.1)")}\n\t\t${Rt("mix2","addLine(localPos / GOLDEN_RATIO, tickVal / GOLDEN_RATIO, 2.4)")}\n\t\t${Rt("totalMix","mix1 * 0.7 … [truncated]
```

#### 4045. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30972-L30974` → after: `L31462-L31464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31462-L31464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31462-L31464) · [Before (L30972-L30974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30972-L30974)

```diff
-       const Qe = (0, Re.J)(ee, "vEnchantRgbAndRotY"),
-         je = (0, Re.J)(ee, "vPositionAndAnimTick");
-       return `\n\t\t\n\t\tif (${Ae(Qe)}) {\n\t\t\t${we(ee,Qe,je,"baseColor.xyz")}\n\t\t\t${(0,Re.ib)(ee,"color","mix(color.xyz, newColor, totalMix)")}\n\t\t}\n\t`
+       const pt = (0, bt.L)(tt, "vEnchantRgbAndRotY"),
+         ht = (0, bt.L)(tt, "vPositionAndAnimTick");
+       return `\n\t\t\n\t\tif (${Ot(pt)}) {\n\t\t\t${rt(tt,pt,ht,"baseColor.xyz")}\n\t\t\t${(0,bt.jb)(tt,"color","mix(color.xyz, newColor, totalMix)")}\n\t\t}\n\t`
```

#### 4046. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30978` → after: `L31468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31468) · [Before (L30978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30978)

```diff
-       return `fn ${ee}(rgbAndRotY: vec4f, posAndTick: vec4f, albedo: vec3f) -> vec4f {\n\tif (!(${Ae("rgbAndRotY")})) {\n\t\treturn vec4f(0.0);\n\t}\n\t${we(Re.c.WGSL,"rgbAndRotY","posAndTick","albedo")}\n\treturn vec4f(newColor, totalMix);\n}\n`
+       return `fn ${tt}(rgbAndRotY: vec4f, posAndTick: vec4f, albedo: vec3f) -> vec4f {\n\tif (!(${Ot("rgbAndRotY")})) {\n\t\treturn vec4f(0.0);\n\t}\n\t${rt(bt.c.WGSL,"rgbAndRotY","posAndTick","albedo")}\n\treturn vec4f(newColor, totalMix);\n}\n`
```

#### 4047. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30996` → after: `L31486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31486) · [Before (L30996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30996)

```diff
-         if (!oe.zf()) {
+         if (!kt.Df()) {
```

#### 4048. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31003` → after: `L31493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31493) · [Before (L31003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31003)

```diff
-       getUniforms: ee => (0, Re.T)(ee) ? {} : (0, ae.d)(re, "vertex", ee),
+       getUniforms: tt => (0, bt.V)(tt) ? {} : (0, At.b)(et, "vertex", tt),
```

#### 4049. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31006-L31010` → after: `L31496-L31500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31496-L31500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31496-L31500) · [Before (L31006-L31010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31006-L31010)

```diff
-           const ee = (0, Re.M)(Qe, "timeMs", "uAnimTick"),
-             je = (0, Re.vb)(Qe, "aEnchantmentSpeed"),
-             le = (0, Re.vb)(Qe, "aEnchantmentColour"),
-             Me = (0, Re.zb)(Qe, "vEnchantRgbAndRotY"),
-             ae = (0, Re.zb)(Qe, "vPositionAndAnimTick");
+           const tt = (0, bt.N)(pt, "timeMs", "uAnimTick"),
+             ht = (0, bt.Ib)(pt, "aEnchantmentSpeed"),
+             Lt = (0, bt.Ib)(pt, "aEnchantmentColour"),
+             Rt = (0, bt.Jb)(pt, "vEnchantRgbAndRotY"),
+             At = (0, bt.Jb)(pt, "vPositionAndAnimTick");
```

#### 4050. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31012-L31013` → after: `L31502-L31503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31502-L31503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31502-L31503) · [Before (L31012-L31013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31012-L31013)

```diff
-             CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t${(0,Re.e)(Qe,"aEnchantmentColour","vec3","lowp")}\n\t\t\t\t\t${(0,Re.e)(Qe,"aEnchantmentSpeed","float","lowp")}\n\t\t\t\t\t#ifdef BLOXD_NODE_TRANSFORM\n\t\t\t\t\t\t${(0,Re.e)(Qe,"aPosition","vec3","lowp")}\n\t\t\t\t\t\t${(0,Re. … [truncated]
-             CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t#ifdef BLOXD_NODE_TRANSFORM\n\t\t\t\t\t\t${Me} = ${(0,Re.k)(Qe,"vec4",le,`${(0,Re.vb)(Qe,"aRotation")}.y`)};\n\n\t\t\t\t\t\t\n\t\t\t\t\t\t${(0,Re.ib)(Qe,ae,`worldPos.xyz - ${(0,Re.vb)(Qe,"aPosition")} + ${(0,Re.vb)(Qe,"aOffset")}`) … [truncated]
+             CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t${(0,bt.d)(pt,"aEnchantmentColour","vec3","lowp")}\n\t\t\t\t\t${(0,bt.d)(pt,"aEnchantmentSpeed","float","lowp")}\n\t\t\t\t\t#ifdef BLOXD_NODE_TRANSFORM\n\t\t\t\t\t\t${(0,bt.d)(pt,"aPosition","vec3","lowp")}\n\t\t\t\t\t\t${(0,bt. … [truncated]
+             CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t#ifdef BLOXD_NODE_TRANSFORM\n\t\t\t\t\t\t${Rt} = ${(0,bt.h)(pt,"vec4",Lt,`${(0,bt.Ib)(pt,"aRotation")}.y`)};\n\n\t\t\t\t\t\t\n\t\t\t\t\t\t${(0,bt.jb)(pt,At,`worldPos.xyz - ${(0,bt.Ib)(pt,"aPosition")} + ${(0,bt.Ib)(pt,"aOffset")}`) … [truncated]
```

#### 4051. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31017-L31019` → after: `L31507-L31509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31507-L31509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31507-L31509) · [Before (L31017-L31019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31017-L31019)

```diff
-           const ee = (ee, je) => (0, Re.w)(Qe, "float", ee, je),
-             je = (ee, je) => (0, Re.w)(Qe, "vec3", ee, je),
-             Me = (ee, je) => (0, Re.w)(Qe, "vec4", ee, je);
+           const tt = (tt, ht) => (0, bt.s)(pt, "float", tt, ht),
+             ht = (tt, ht) => (0, bt.s)(pt, "vec3", tt, ht),
+             Rt = (tt, ht) => (0, bt.s)(pt, "vec4", tt, ht);
```

#### 4052. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31021` → after: `L31511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31511) · [Before (L31021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31021)

```diff
-             CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t${(0,Re.rb)(Qe,"vEnchantRgbAndRotY","vec4","lowp")}\n\t\t\t\t\t${(0,Re.rb)(Qe,"vPositionAndAnimTick","vec4","highp")}\n\n\t\t\t\t\t${(0,Re.r)(Qe,"float","GOLDEN_RATIO",(0,le.sb)((1+Math.sqrt(5))/2))}\n\t\t\t\t\t${(0,Re.r)(Qe," … [truncated]
+             CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t${(0,bt.Bb)(pt,"vEnchantRgbAndRotY","vec4","lowp")}\n\t\t\t\t\t${(0,bt.Bb)(pt,"vPositionAndAnimTick","vec4","highp")}\n\n\t\t\t\t\t${(0,bt.n)(pt,"float","GOLDEN_RATIO",(0,Lt.rb)((1+Math.sqrt(5))/2))}\n\t\t\t\t\t${(0,bt.n)(pt," … [truncated]
```

#### 4053. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31026` → after: `L31516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31516) · [Before (L31026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31026)

```diff
-               (0, Re.jb)(Qe, "P.x == 0.0 && P.y == 0.0 && P.z == 0.0", "0.00001", "P.x")
+               (0, bt.kb)(pt, "P.x == 0.0 && P.y == 0.0 && P.z == 0.0", "0.00001", "P.x")
```

#### 4054. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31028` → after: `L31518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31518) · [Before (L31028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31028)

```diff
-               je("Pi", `floor(P + dot(P, ${(0,Re.k)(Qe,"vec3","SKEWFACTOR")}))`)
+               ht("Pi", `floor(P + dot(P, ${(0,bt.h)(pt,"vec3","SKEWFACTOR")}))`)
```

#### 4055. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31031` → after: `L31521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31521) · [Before (L31031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31031)

```diff
-               je("x0", `P - Pi + dot(Pi, ${(0,Re.k)(Qe,"vec3","UNSKEWFACTOR")})`)
+               ht("x0", `P - Pi + dot(Pi, ${(0,bt.h)(pt,"vec3","UNSKEWFACTOR")})`)
```

#### 4056. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31055` → after: `L31545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31545) · [Before (L31055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31055)

```diff
-               Me("v1234_x", (0, Re.k)(Qe, "vec4", "x0.x", "x1.x", "x2.x", "x3.x"))
+               Rt("v1234_x", (0, bt.h)(pt, "vec4", "x0.x", "x1.x", "x2.x", "x3.x"))
```

#### 4057. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31058` → after: `L31548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31548) · [Before (L31058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31058)

```diff
-               Me("v1234_y", (0, Re.k)(Qe, "vec4", "x0.y", "x1.y", "x2.y", "x3.y"))
+               Rt("v1234_y", (0, bt.h)(pt, "vec4", "x0.y", "x1.y", "x2.y", "x3.y"))
```

#### 4058. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31061` → after: `L31551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31551) · [Before (L31061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31061)

```diff
-               Me("v1234_z", (0, Re.k)(Qe, "vec4", "x0.z", "x1.z", "x2.z", "x3.z"))
+               Rt("v1234_z", (0, bt.h)(pt, "vec4", "x0.z", "x1.z", "x2.z", "x3.z"))
```

#### 4059. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31064` → after: `L31554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31554) · [Before (L31064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31064)

```diff
-               je("Pi_inc1", `step(Pi, ${(0,Re.k)(Qe,"vec3","69.0 - 1.5")}) * (Pi + 1.0)`)
+               ht("Pi_inc1", `step(Pi, ${(0,bt.h)(pt,"vec3","69.0 - 1.5")}) * (Pi + 1.0)`)
```

#### 4060. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31067` → after: `L31557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31557) · [Before (L31067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31067)

```diff
-               Me("Pt", `${(0,Re.k)(Qe,"vec4","Pi.xy","Pi_inc1.xy")} + ${(0,Re.k)(Qe,"vec2","50.0","161.0")}.xyxy`)
+               Rt("Pt", `${(0,bt.h)(pt,"vec4","Pi.xy","Pi_inc1.xy")} + ${(0,bt.h)(pt,"vec2","50.0","161.0")}.xyxy`)
```

#### 4061. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31070` → after: `L31560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31560) · [Before (L31070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31070)

```diff
-               Me("V1xy_V2xy", `mix(Pt.xyxy, Pt.zwzw, ${(0,Re.k)(Qe,"vec4","Pi_1.xy","Pi_2.xy")})`)
+               Rt("V1xy_V2xy", `mix(Pt.xyxy, Pt.zwzw, ${(0,bt.h)(pt,"vec4","Pi_1.xy","Pi_2.xy")})`)
```

#### 4062. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31073` → after: `L31563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31563) · [Before (L31073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31073)

```diff
-               (0, Re.k)(Qe, "vec4", "Pt.x", "V1xy_V2xy.xz", "Pt.z")
+               (0, bt.h)(pt, "vec4", "Pt.x", "V1xy_V2xy.xz", "Pt.z")
```

#### 4063. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31075` → after: `L31565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31565) · [Before (L31075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31075)

```diff
-               (0, Re.k)(Qe, "vec4", "Pt.y", "V1xy_V2xy.yw", "Pt.w")
+               (0, bt.h)(pt, "vec4", "Pt.y", "V1xy_V2xy.yw", "Pt.w")
```

#### 4064. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31077` → after: `L31567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31567) · [Before (L31077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31077)

```diff
-               (0, Re.r)(Qe, "vec3", "SOMELARGEFLOATS", (0, Re.k)(Qe, "vec3", "635.298681", "682.357502", "668.926525"))
+               (0, bt.n)(pt, "vec3", "SOMELARGEFLOATS", (0, bt.h)(pt, "vec3", "635.298681", "682.357502", "668.926525"))
```

#### 4065. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31080` → after: `L31570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31570) · [Before (L31080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31080)

```diff
-               (0, Re.r)(Qe, "vec3", "ZINC", (0, Re.k)(Qe, "vec3", "48.500388", "65.294118", "63.934599"))
+               (0, bt.n)(pt, "vec3", "ZINC", (0, bt.h)(pt, "vec3", "48.500388", "65.294118", "63.934599"))
```

#### 4066. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31089` → after: `L31579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31579) · [Before (L31089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31089)

```diff
-               (0, Re.jb)(Qe, "Pi_1.z < 0.5", "lowz_mods", "highz_mods")
+               (0, bt.kb)(pt, "Pi_1.z < 0.5", "lowz_mods", "highz_mods")
```

#### 4067. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31091` → after: `L31581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31581) · [Before (L31091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31091)

```diff
-               (0, Re.jb)(Qe, "Pi_2.z < 0.5", "lowz_mods", "highz_mods")
+               (0, bt.kb)(pt, "Pi_2.z < 0.5", "lowz_mods", "highz_mods")
```

#### 4068. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31093` → after: `L31583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31583) · [Before (L31093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31093)

```diff
-               Me("hash_0", `fract( Pt * ${(0,Re.k)(Qe,"vec4","lowz_mods.x","Pi_1.x","Pi_2.x","highz_mods.x")} ) - 0.49999`)
+               Rt("hash_0", `fract( Pt * ${(0,bt.h)(pt,"vec4","lowz_mods.x","Pi_1.x","Pi_2.x","highz_mods.x")} ) - 0.49999`)
```

#### 4069. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31096` → after: `L31586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31586) · [Before (L31096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31096)

```diff
-               Me("hash_1", `fract( Pt * ${(0,Re.k)(Qe,"vec4","lowz_mods.y","Pi_1.y","Pi_2.y","highz_mods.y")} ) - 0.49999`)
+               Rt("hash_1", `fract( Pt * ${(0,bt.h)(pt,"vec4","lowz_mods.y","Pi_1.y","Pi_2.y","highz_mods.y")} ) - 0.49999`)
```

#### 4070. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31099` → after: `L31589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31589) · [Before (L31099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31099)

```diff
-               Me("hash_2", `fract( Pt * ${(0,Re.k)(Qe,"vec4","lowz_mods.z","Pi_1.z","Pi_2.z","highz_mods.z")} ) - 0.49999`)
+               Rt("hash_2", `fract( Pt * ${(0,bt.h)(pt,"vec4","lowz_mods.z","Pi_1.z","Pi_2.z","highz_mods.z")} ) - 0.49999`)
```

#### 4071. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31102` → after: `L31592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31592) · [Before (L31102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31102)

```diff
-               Me("grad_results", `${(0,Re.P)(Qe,"hash_0 * hash_0 + hash_1 * hash_1 + hash_2 * hash_2")} * ( hash_0 * v1234_x + hash_1 * v1234_y + hash_2 * v1234_z )`)
+               Rt("grad_results", `${(0,bt.R)(pt,"hash_0 * hash_0 + hash_1 * hash_1 + hash_2 * hash_2")} * ( hash_0 * v1234_x + hash_1 * v1234_y + hash_2 * v1234_z )`)
```

#### 4072. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31105` → after: `L31595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31595) · [Before (L31105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31105)

```diff
-               (0, Re.r)(Qe, "float", "FINAL_NORMALIZATION", "37.837227241611314102871574478976")
+               (0, bt.n)(pt, "float", "FINAL_NORMALIZATION", "37.837227241611314102871574478976")
```

#### 4073. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31111-L31112` → after: `L31601-L31602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31601-L31602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31601-L31602) · [Before (L31111-L31112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31111-L31112)

```diff
-               (0, Re.k)(Qe, "vec4", "0.0")
-             });\n\ t\ t\ t\ t\ t\ tkernel_weights = kernel_weights * kernel_weights * kernel_weights;\n\ t\ t\ t\ t\ t\ treturn dot(kernel_weights, grad_results) * FINAL_NORMALIZATION;\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t\n\t\t\t\t\t${(0,Re.s)(Qe,"mat3","rotationY",[{name:"y",type:" … [truncated]
+               (0, bt.h)(pt, "vec4", "0.0")
+             });\n\ t\ t\ t\ t\ t\ tkernel_weights = kernel_weights * kernel_weights * kernel_weights;\n\ t\ t\ t\ t\ t\ treturn dot(kernel_weights, grad_results) * FINAL_NORMALIZATION;\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t\n\t\t\t\t\t${(0,bt.o)(pt,"mat3","rotationY",[{name:"y",type:" … [truncated]
```

#### 4074. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31114-L31115` → after: `L31604-L31605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31604-L31605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31604-L31605) · [Before (L31114-L31115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31114-L31115)

```diff
-               (0, Re.k)(Qe, "mat3", "-cos(y)", "0.0", "-sin(y)", "0.0", "1.0", "0.0", "sin(y)", "0.0", "-cos(y)")
-             };\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t\n\t\t\t\t\t\n\t\t\t\t\t${(0,Re.s)(Qe,"float","pcurve",[{name:"x",type:"float"},{name:"a",type:"float"},{name:"b",type:"float"}],`\
+               (0, bt.h)(pt, "mat3", "-cos(y)", "0.0", "-sin(y)", "0.0", "1.0", "0.0", "sin(y)", "0.0", "-cos(y)")
+             };\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t\n\t\t\t\t\t\n\t\t\t\t\t${(0,bt.o)(pt,"float","pcurve",[{name:"x",type:"float"},{name:"a",type:"float"},{name:"b",type:"float"}],`\
```

#### 4075. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31119` → after: `L31609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31609) · [Before (L31119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31119)

```diff
-             n\ t\ t\ t\ t\ t\ treturn k * pow(x, a) * pow(1.0 - x, b);\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t${(0,Re.s)(Qe,"float","addLine",[{name:"localPos",type:"vec3"},{name:"tickVal",type:"float"},{name:"tiltScale",type:"float"}],`\
+             n\ t\ t\ t\ t\ t\ treturn k * pow(x, a) * pow(1.0 - x, b);\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t${(0,bt.o)(pt,"float","addLine",[{name:"localPos",type:"vec3"},{name:"tickVal",type:"float"},{name:"tiltScale",type:"float"}],`\
```

#### 4076. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31127` → after: `L31617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31617) · [Before (L31127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31127)

```diff
-               ee("intersection", `dot(\n\t\t\t\t\t\t\tlocalPos * ${(0,Re.k)(Qe,"vec3","tiltScale","1.0","tiltScale")},\n\t\t\t\t\t\t\tnormalize(${(0,Re.k)(Qe,"vec3","sin(planeAnim) * PLANE_TILT_AMOUNT","1.0","cos(planeAnim) * PLANE_TILT_AMOUNT")})\n\t\t\t\t\t\t)`)
+               tt("intersection", `dot(\n\t\t\t\t\t\t\tlocalPos * ${(0,bt.h)(pt,"vec3","tiltScale","1.0","tiltScale")},\n\t\t\t\t\t\t\tnormalize(${(0,bt.h)(pt,"vec3","sin(planeAnim) * PLANE_TILT_AMOUNT","1.0","cos(planeAnim) * PLANE_TILT_AMOUNT")})\n\t\t\t\t\t\t)`)
```

#### 4077. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31130` → after: `L31620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31620) · [Before (L31130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31130)

```diff
-               ee("sawtooth", (0, Re.Z)(Qe, "intersection - loopedTickVal", "1.0"))
+               tt("sawtooth", (0, bt.X)(pt, "intersection - loopedTickVal", "1.0"))
```

#### 4078. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31133` → after: `L31623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31623) · [Before (L31133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31133)

```diff
-               je("noisePos", `localPos * 4.0 - ${(0,Re.k)(Qe,"vec3","0.0","tickVal * GOLDEN_RATIO * GOLDEN_RATIO","0.0")}`)
+               ht("noisePos", `localPos * 4.0 - ${(0,bt.h)(pt,"vec3","0.0","tickVal * GOLDEN_RATIO * GOLDEN_RATIO","0.0")}`)
```

#### 4079. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31144` → after: `L31634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31634) · [Before (L31144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31144)

```diff
-             n\ n\ t\ t\ t\ t\ t\ treturn ramp;\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t${(0,Ye.b)(Qe,"enchantment")}\n\t\t\t\t`,
+             n\ n\ t\ t\ t\ t\ t\ treturn ramp;\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t${(0,Gt.c)(pt,"enchantment")}\n\t\t\t\t`,
```

#### 4080. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31151` → after: `L31641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31641) · [Before (L31151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31151)

```diff
-     (0, ne.l)(Pe)
+     (0, Ut.j)(it)
```

#### 4081. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31153` → after: `L31643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31643) · [Before (L31153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31153)

```diff
-   41183: (ee, Qe, je) => {
+   41470: (tt, pt, ht) => {
```

#### 4082. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31155-L31156` → after: `L31645-L31646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31645-L31646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31645-L31646) · [Before (L31155-L31156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31155-L31156)

```diff
-       b: () => Ke,
-       f: () => fe,
+       c: () => mt,
+       g: () => ft,
```

#### 4083. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31158` → after: `L31648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31648) · [Before (L31158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31158)

```diff
-       n: () => ie
+       l: () => Tt
```

#### 4084. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31160-L31167` → after: `L31650-L31657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31650-L31657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31650-L31657) · [Before (L31160-L31167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31160-L31167)

```diff
-     var le = je(41175),
-       Me = je(41186),
-       ae = je(41193),
-       Re = je(41061),
-       ne = je(41160),
-       Ye = je(41069),
-       re = je(41087),
-       oe = je(41077);
+     var Lt = ht(41463),
+       Rt = ht(41478),
+       At = ht(41487),
+       bt = ht(41340),
+       Ut = ht(41439),
+       Gt = ht(41342),
+       et = ht(41376),
+       kt = ht(41356);
```

#### 4085. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31170` → after: `L31660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31660) · [Before (L31170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31170)

```diff
-       const le = (0, re.p)(ee, fe, function(ee, Qe, je, le) {
+       const Lt = (0, et.m)(tt, ft, function(tt, pt, ht, Lt) {
```

#### 4086. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31172-L31173` → after: `L31662-L31663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31662-L31663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31662-L31663) · [Before (L31172-L31173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31172-L31173)

```diff
-           CK: ee,
-           uniformWriter: new ae.h(ee),
+           Wm: tt,
+           uniformWriter: new At.i(tt),
```

#### 4087. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31186` → after: `L31676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31676) · [Before (L31186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31186)

```diff
-       (0, le.Y)(je.x, je.y, je.z, je.w, Qe) && (je.x = Qe[0], je.y = Qe[1], je.z = Qe[2], je.w = Qe[3], ee.uniformLightVersion++)
+       (0, Lt.$)(ht.x, ht.y, ht.z, ht.w, pt) && (ht.x = pt[0], ht.y = pt[1], ht.z = pt[2], ht.w = pt[3], tt.uniformLightVersion++)
```

#### 4088. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31205` → after: `L31695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31695) · [Before (L31205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31205)

```diff
-         (0, Me.e)(ee, this.CK.RN);
+         (0, Rt.c)(tt, this.Wm.pK);
```

#### 4089. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31212` → after: `L31702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31702) · [Before (L31212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31212)

```diff
-         return (0, ne.d)(this.uniformLevels ? [...ae.d, {
+         return (0, Ut.b)(this.uniformLevels ? [...At.g, {
```

#### 4090. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31215` → after: `L31705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31705) · [Before (L31215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31215)

```diff
-         }] : ae.d, "both", ee)
+         }] : At.g, "both", tt)
```

#### 4091. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31221` → after: `L31711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31711) · [Before (L31221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31221)

```diff
-         return (0, ae.q)(this.CK) + this.uniformLightVersion
+         return (0, At.p)(this.Wm) + this.uniformLightVersion
```

#### 4092. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31224` → after: `L31714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31714) · [Before (L31224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31224)

```diff
-         this.CK.RN && !this.uniformLevels && ee.push("aLightLevels")
+         this.Wm.pK && !this.uniformLevels && tt.push("aLightLevels")
```

#### 4093. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31228` → after: `L31718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31718) · [Before (L31228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31228)

```diff
-           const ee = this.uniformLevels ? (0, Ye.pb)(Qe, "uEntityLightLevels") : (0, Ye.vb)(Qe, "aLightLevels");
+           const tt = this.uniformLevels ? (0, Gt.xb)(pt, "uEntityLightLevels") : (0, Gt.Ib)(pt, "aLightLevels");
```

#### 4094. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31230-L31231` → after: `L31720-L31721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31720-L31721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31720-L31721) · [Before (L31230-L31231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31230-L31231)

```diff
-             CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t#ifdef BLOXD_LIGHTING\n\t\t\t\t\t\t${this.uniformLevels?"":(0,Ye.e)(Qe,"aLightLevels","vec4","mediump")}\n\t\t\t\t\t\t${(0,le.Q)(Qe)}\n\t\t\t\t\t#endif\n\t\t\t\t`,
-             CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t#ifdef BLOXD_LIGHTING\n\t\t\t\t\t{\n\t\t\t\t\t\t${(0,le.M)(Qe,ee)}\n\t\t\t\t\t\t${(0,Ye.w)(Qe,"vec3","blockLightContrib",(0,le.m)(Qe,"lightLevels.rgb"))}\n\t\t\t\t\t\t${(0,Ye.w)(Qe,"vec3","skyContrib",`mix(${(0,Ye.pb)(Qe,"uAmbientL … [truncated]
+             CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t#ifdef BLOXD_LIGHTING\n\t\t\t\t\t\t${this.uniformLevels?"":(0,Gt.d)(pt,"aLightLevels","vec4","mediump")}\n\t\t\t\t\t\t${(0,Lt.W)(pt)}\n\t\t\t\t\t#endif\n\t\t\t\t`,
+             CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t#ifdef BLOXD_LIGHTING\n\t\t\t\t\t{\n\t\t\t\t\t\t${(0,Lt.U)(pt,tt)}\n\t\t\t\t\t\t${(0,Gt.s)(pt,"vec3","blockLightContrib",(0,Lt.q)(pt,"lightLevels.rgb"))}\n\t\t\t\t\t\t${(0,Gt.s)(pt,"vec3","skyContrib",`mix(${(0,Gt.xb)(pt,"uAmbientL … [truncated]
```

#### 4095. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31235-L31236` → after: `L31725-L31726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31725-L31726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31725-L31726) · [Before (L31235-L31236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31235-L31236)

```diff
-           CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t#ifdef BLOXD_LIGHTING\n\t\t\t\t\t\t${(0,le.Q)(Qe)}\n\t\t\t\t\t#endif\n\t\t\t\t`,
-           CUSTOM_FRAGMENT_BEFORE_FOG: (0, le.L)(Qe)
+           CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t#ifdef BLOXD_LIGHTING\n\t\t\t\t\t\t${(0,Lt.W)(pt)}\n\t\t\t\t\t#endif\n\t\t\t\t`,
+           CUSTOM_FRAGMENT_BEFORE_FOG: (0, Lt.Q)(pt)
```

#### 4096. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31240` → after: `L31730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31730) · [Before (L31240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31240)

```diff
-     (0, oe.l)(fe)
+     (0, kt.j)(ft)
```

#### 4097. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31242` → after: `L31732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31732) · [Before (L31242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31242)

```diff
-   41077: (ee, Qe, je) => {
+   41356: (tt, pt, ht) => {
```

#### 4098. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31248` → after: `L31738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31738) · [Before (L31248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31248)

```diff
-       d: () => Re,
+       c: () => bt,
```

#### 4099. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31250` → after: `L31740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31740) · [Before (L31250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31250)

```diff
-       g: () => ae,
+       f: () => At,
```

#### 4100. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31252` → after: `L31742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31742) · [Before (L31252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31252)

```diff
-       l: () => Ye
+       j: () => Gt
```

#### 4101. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31285` → after: `L31775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31775) · [Before (L31285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31285)

```diff
-   41072: (ee, Qe, je) => {
+   41350: (tt, pt, ht) => {
```

#### 4102. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31287` → after: `L31777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31777) · [Before (L31287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31287)

```diff
-       b: () => Me
+       c: () => Rt
```

#### 4103. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31289` → after: `L31779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31779) · [Before (L31289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31289)

```diff
-     var le = je(41069);
+     var Lt = ht(41342);
```

#### 4104. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31292` → after: `L31782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31782) · [Before (L31292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31292)

```diff
-       return `\n\t\t${(0,le.s)(ee,"vec3",`${Qe}Rgb2hsv`,[{name:"c",type:"vec3"}],`\
+       return `\n\t\t${(0,Lt.o)(tt,"vec3",`${pt}Rgb2hsv`,[{name:"c",type:"vec3"}],`\
```

#### 4105. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31294` → after: `L31784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31784) · [Before (L31294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31294)

```diff
-         (0, le.w)(ee, "vec4", "K", (0, le.k)(ee, "vec4", "0.0", "-1.0 / 3.0", "2.0 / 3.0", "-1.0"))
+         (0, Lt.s)(tt, "vec4", "K", (0, Lt.h)(tt, "vec4", "0.0", "-1.0 / 3.0", "2.0 / 3.0", "-1.0"))
```

#### 4106. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31297` → after: `L31787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31787) · [Before (L31297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31297)

```diff
-         (0, le.w)(ee, "vec4", "p", `mix(${(0,le.k)(ee,"vec4","c.bg","K.wz")}, ${(0,le.k)(ee,"vec4","c.gb","K.xy")}, step(c.b, c.g))`)
+         (0, Lt.s)(tt, "vec4", "p", `mix(${(0,Lt.h)(tt,"vec4","c.bg","K.wz")}, ${(0,Lt.h)(tt,"vec4","c.gb","K.xy")}, step(c.b, c.g))`)
```

#### 4107. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31300` → after: `L31790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31790) · [Before (L31300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31300)

```diff
-         (0, le.w)(ee, "vec4", "q", `mix(${(0,le.k)(ee,"vec4","p.xyw","c.r")}, ${(0,le.k)(ee,"vec4","c.r","p.yzx")}, step(p.x, c.r))`)
+         (0, Lt.s)(tt, "vec4", "q", `mix(${(0,Lt.h)(tt,"vec4","p.xyw","c.r")}, ${(0,Lt.h)(tt,"vec4","c.r","p.yzx")}, step(p.x, c.r))`)
```

#### 4108. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31303` → after: `L31793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31793) · [Before (L31303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31303)

```diff
-         (0, le.w)(ee, "float", "d", "q.x - min(q.w, q.y)")
+         (0, Lt.s)(tt, "float", "d", "q.x - min(q.w, q.y)")
```

#### 4109. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31306` → after: `L31796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31796) · [Before (L31306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31306)

```diff
-         (0, le.w)(ee, "float", "e", "1.0e-10")
+         (0, Lt.s)(tt, "float", "e", "1.0e-10")
```

#### 4110. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31309` → after: `L31799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31799) · [Before (L31309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31309)

```diff
-         (0, le.k)(ee, "vec3", "abs(q.z + (q.w - q.y) / (6.0 * d + e))", "d / (q.x + e)", "q.x")
+         (0, Lt.h)(tt, "vec3", "abs(q.z + (q.w - q.y) / (6.0 * d + e))", "d / (q.x + e)", "q.x")
```

#### 4111. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31311` → after: `L31801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31801) · [Before (L31311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31311)

```diff
-       n\ t\ t`)}\n\n\t\t${(0,le.s)(ee,"vec3",`${Qe}Hsv2rgb`,[{name:"c",type:"vec3"}],`\
+       n\ t\ t`)}\n\n\t\t${(0,Lt.o)(tt,"vec3",`${pt}Hsv2rgb`,[{name:"c",type:"vec3"}],`\
```

#### 4112. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31313` → after: `L31803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31803) · [Before (L31313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31313)

```diff
-         (0, le.w)(ee, "vec4", "K", (0, le.k)(ee, "vec4", "1.0", "2.0 / 3.0", "1.0 / 3.0", "3.0"))
+         (0, Lt.s)(tt, "vec4", "K", (0, Lt.h)(tt, "vec4", "1.0", "2.0 / 3.0", "1.0 / 3.0", "3.0"))
```

#### 4113. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31316` → after: `L31806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31806) · [Before (L31316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31316)

```diff
-         (0, le.w)(ee, "vec3", "p", "abs(fract(c.xxx + K.xyz) * 6.0 - K.www)")
+         (0, Lt.s)(tt, "vec3", "p", "abs(fract(c.xxx + K.xyz) * 6.0 - K.www)")
```

#### 4114. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31319` → after: `L31809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31809) · [Before (L31319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31319)

```diff
-         (0, le.k)(ee, "vec3", "0.0")
+         (0, Lt.h)(tt, "vec3", "0.0")
```

#### 4115. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31321` → after: `L31811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31811) · [Before (L31321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31321)

```diff
-         (0, le.k)(ee, "vec3", "1.0")
+         (0, Lt.h)(tt, "vec3", "1.0")
```

#### 4116. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31326` → after: `L31816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31816) · [Before (L31326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31326)

```diff
-   41699: (ee, Qe, je) => {
+   42029: (tt, pt, ht) => {
```

#### 4117. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31328-L31330` → after: `L31818-L31820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31818-L31820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31818-L31820) · [Before (L31328-L31330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31328-L31330)

```diff
-       e: () => Ye,
-       f: () => oe,
-       i: () => re
+       b: () => Gt,
+       c: () => kt,
+       d: () => et
```

#### 4118. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31332-L31336` → after: `L31822-L31826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31822-L31826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31822-L31826) · [Before (L31332-L31336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31332-L31336)

```diff
-     var le = je(41175),
-       Me = je(41061),
-       ae = je(41069),
-       Re = je(41087),
-       ne = je(41077);
+     var Lt = ht(41463),
+       Rt = ht(41340),
+       At = ht(41342),
+       bt = ht(41376),
+       Ut = ht(41356);
```

#### 4119. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31351` → after: `L31841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31841) · [Before (L31351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31351)

```diff
-           const je = (0, ae.V)(Qe);
+           const ht = (0, At.W)(pt);
```

#### 4120. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31353-L31354` → after: `L31843-L31844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31843-L31844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31843-L31844) · [Before (L31353-L31354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31353-L31354)

```diff
-             CUSTOM_FRAGMENT_DEFINITIONS: `\n                ${(0,le.q)(Qe)}\n            `,
-             CUSTOM_FRAGMENT_MAIN_BEGIN: `\n                #ifdef ${Ye}\n                if (${je} < 255.0 / 256.0 && ${je} < bayerDither(${(0,ae.G)(Qe)}.xy)) {\n                    discard;\n                }\n                #endif\n            `,
+             CUSTOM_FRAGMENT_DEFINITIONS: `\n                ${(0,Lt.u)(pt)}\n            `,
+             CUSTOM_FRAGMENT_MAIN_BEGIN: `\n                #ifdef ${Gt}\n                if (${ht} < 255.0 / 256.0 && ${ht} < bayerDither(${(0,At.F)(pt)}.xy)) {\n                    discard;\n                }\n                #endif\n            `,
```

#### 4121. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31362-L31365` → after: `L31852-L31855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31852-L31855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31852-L31855) · [Before (L31362-L31365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31362-L31365)

```diff
-         const Qe = (0, Re.Z)(ee, 1, !1),
-           je = (0, Re._)(ee, 1, !1);
-         (0, Re.nb)(ee, {
-           transparencyMode: Qe ? Re.o.alphaBlend : je ? Re.o.alphaTest : Re.o.opaque
+         const pt = (0, bt.P)(tt, 1, !1),
+           ht = (0, bt.S)(tt, 1, !1);
+         (0, bt.fb)(tt, {
+           transparencyMode: pt ? bt.l.alphaBlend : ht ? bt.l.alphaTest : bt.l.opaque
```

#### 4122. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31367` → after: `L31857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31857) · [Before (L31367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31367)

```diff
-       }(0, Re.p)(ee, re, {
+       }(0, bt.m)(tt, et, {
```

#### 4123. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31371` → after: `L31861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31861) · [Before (L31371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31371)

```diff
-     }(0, ne.l)(re)
+     }(0, Ut.j)(et)
```

#### 4124. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31373` → after: `L31863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31863) · [Before (L31373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31373)

```diff
-   41708: (ee, Qe, je) => {
+   42033: (tt, pt, ht) => {
```

#### 4125. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31375` → after: `L31865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31865) · [Before (L31375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31375)

```diff
-       e: () => Pe,
+       c: () => it,
```

#### 4126. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31377-L31379` → after: `L31867-L31869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31867-L31869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31867-L31869) · [Before (L31377-L31379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31377-L31379)

```diff
-       g: () => fe,
-       j: () => Ne,
-       m: () => we
+       i: () => ft,
+       l: () => Kt,
+       o: () => rt
```

#### 4127. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31381-L31388` → after: `L31871-L31878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31871-L31878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31871-L31878) · [Before (L31381-L31388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31381-L31388)

```diff
-     var le = je(41175),
-       Me = je(41186),
-       ae = je(41193),
-       Re = je(41061),
-       ne = je(41160),
-       Ye = je(41069),
-       re = je(41087),
-       oe = je(41077);
+     var Lt = ht(41463),
+       Rt = ht(41478),
+       At = ht(41487),
+       bt = ht(41340),
+       Ut = ht(41439),
+       Gt = ht(41342),
+       et = ht(41376),
+       kt = ht(41356);
```

#### 4128. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31415` → after: `L31905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31905) · [Before (L31415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31415)

```diff
-         (0, Me.e)(ee, this.CK.RN), ee.BLOXD_LIGHT_WORD = Ae.has(je);
+         (0, Rt.c)(tt, this.Wm.pK), tt.BLOXD_LIGHT_WORD = Ot.has(ht);
```

#### 4129. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31417` → after: `L31907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31907) · [Before (L31417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31417)

```diff
-         ae || this.warnedMissingNormals || (this.warnedMissingNormals = !0, console.error(`Material "${this.material.name}" has the terrain directional light but a mesh with no normals; it will render without a directional term. Give the mesh normals.`)), ee.BLOXD_TERRAIN_DIRECTI … [truncated]
+         At || this.warnedMissingNormals || (this.warnedMissingNormals = !0, console.error(`Material "${this.material.name}" has the terrain directional light but a mesh with no normals; it will render without a directional term. Give the mesh normals.`)), tt.BLOXD_TERRAIN_DIRECTI … [truncated]
```

#### 4130. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31420` → after: `L31910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31910) · [Before (L31420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31420)

```diff
-         this.CK.RN && ee.push("aPackedLightLevels")
+         this.Wm.pK && tt.push("aPackedLightLevels")
```

#### 4131. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31423` → after: `L31913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31913) · [Before (L31423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31423)

```diff
-         const Qe = (0, ne.d)(ae.d, "both", ee);
+         const pt = (0, Ut.b)(At.g, "both", tt);
```

#### 4132. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31425-L31426` → after: `L31915-L31916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31915-L31916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31915-L31916) · [Before (L31425-L31426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31425-L31426)

```diff
-         const je = (0, ne.d)([...(0, le.C)(this.dirLightCount), le.l], "vertex", ee);
-         return (0, Ye.T)(ee) ? {
+         const ht = (0, Ut.b)([...(0, Lt.F)(this.dirLightCount), Lt.o], "vertex", tt);
+         return (0, Gt.V)(tt) ? {
```

#### 4133. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31430` → after: `L31920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31920) · [Before (L31430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31430)

```diff
-           vertex: `${Qe.vertex}\n${je.vertex}`,
+           vertex: `${pt.vertex}\n${ht.vertex}`,
```

#### 4134. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31439` → after: `L31929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31929) · [Before (L31439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31439)

```diff
-         return (0, ae.q)(this.CK) + (0, ae.y)(this.CK).version
+         return (0, At.p)(this.Wm) + (0, At.w)(this.Wm).version
```

#### 4135. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31443-L31444` → after: `L31933-L31934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31933-L31934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31933-L31934) · [Before (L31443-L31444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31443-L31444)

```diff
-           CUSTOM_VERTEX_DEFINITIONS: `\n                    ${(0,le.$)(Qe)}\n                    ${(0,le.H)(Qe)}\n                `,
-           CUSTOM_VERTEX_MAIN_END: `\n                    ${(0,le.bb)(Qe)}\n                    ${(0,le.I)(Qe,this.dirLightCount)}\n                    ${(0,le.G)(Qe)}\n                `
+           CUSTOM_VERTEX_DEFINITIONS: `\n                    ${(0,Lt.ab)(pt)}\n                    ${(0,Lt.L)(pt)}\n                `,
+           CUSTOM_VERTEX_MAIN_END: `\n                    ${(0,Lt.bb)(pt)}\n                    ${(0,Lt.O)(pt,this.dirLightCount)}\n                    ${(0,Lt.I)(pt)}\n                `
```

#### 4136. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31446-L31448` → after: `L31936-L31938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31936-L31938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31936-L31938) · [Before (L31446-L31448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31446-L31448)

```diff
-           CUSTOM_FRAGMENT_DEFINITIONS: `\n                    ${(0,le.W)(Qe)}\n                    ${(0,le.H)(Qe)}\n                `,
-           CUSTOM_FRAGMENT_BEFORE_FOG: (0, le.U)(Qe),
-           [(0, le.x)(Qe)]: `\n                    ${(0,le.A)(Qe)}\n                    ${(0,le.t)(Qe)}\n                `
+           CUSTOM_FRAGMENT_DEFINITIONS: `\n                    ${(0,Lt.Z)(pt)}\n                    ${(0,Lt.L)(pt)}\n                `,
+           CUSTOM_FRAGMENT_BEFORE_FOG: (0, Lt.X)(pt),
+           [(0, Lt.A)(pt)]: `\n                    ${(0,Lt.C)(pt)}\n                    ${(0,Lt.x)(pt)}\n                `
```

#### 4137. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31455` → after: `L31945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31945) · [Before (L31455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31455)

```diff
-       const le = (0, ae.C)(ee.model.view);
+       const Lt = (0, At.z)(tt.model.view);
```

#### 4138. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31457-L31460` → after: `L31947-L31950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31947-L31950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31947-L31950) · [Before (L31457-L31460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31457-L31460)

```diff
-         CK: ee,
-         uniformWriter: new ae.h(ee),
-         dirLightWriter: le > 0 ? new ae.b(ee.model.view, le) : null,
-         unshadedLayersWriter: le > 0 ? new ae.i((0, ae.y)(ee)) : null,
+         Wm: tt,
+         uniformWriter: new At.i(tt),
+         dirLightWriter: Lt > 0 ? new At.d(tt.model.view, Lt) : null,
+         unshadedLayersWriter: Lt > 0 ? new At.k((0, At.w)(tt)) : null,
```

#### 4139. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31462` → after: `L31952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31952) · [Before (L31462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31462)

```diff
-         uQe: je,
+         Uht: ht,
```

#### 4140. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31469-L31471` → after: `L31959-L31961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31959-L31961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31959-L31961) · [Before (L31469-L31471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31469-L31471)

```diff
-       const je = (0, re.fb)(ee);
-       (0, re.w)(je, fe.name) || (0, re.p)(je, fe, Ne(Qe, ee)), ee.checkReadyOnlyOnce = !0, (0, re.ib)(ee, !0)
-     }(0, oe.l)(fe)
+       const ht = (0, et.$)(tt);
+       (0, et.r)(ht, ft.name) || (0, et.m)(ht, ft, Kt(pt, tt)), tt.checkReadyOnlyOnce = !0, (0, et.cb)(tt, !0)
+     }(0, kt.j)(ft)
```

#### 4141. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31473` → after: `L31963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31963) · [Before (L31473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31473)

```diff
-   41149: (ee, Qe, je) => {
+   41430: (tt, pt, ht) => {
```

#### 4142. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31475-L31476` → after: `L31965-L31966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31965-L31966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31965-L31966) · [Before (L31475-L31476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31475-L31476)

```diff
-       b: () => Ne,
-       c: () => oe
+       c: () => Kt,
+       d: () => kt
```

#### 4143. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31478-L31482` → after: `L31968-L31972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31968-L31972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31968-L31972) · [Before (L31478-L31482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31478-L31482)

```diff
-     var le = je(41158),
-       Me = je(41061),
-       ae = je(41160),
-       Re = je(41069),
-       ne = je(41077);
+     var Lt = ht(41432),
+       Rt = ht(41340),
+       At = ht(41439),
+       bt = ht(41342),
+       Ut = ht(41356);
```

#### 4144. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31522-L31525` → after: `L32012-L32015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32012-L32015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32012-L32015) · [Before (L31522-L31525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31522-L31525)

```diff
-       const Qe = `floor(${(0,Re.M)(ee,"animTick","uStripTick")} / ${(0,Re.pb)(ee,"uStripTicksPerFrame")})`,
-         je = (0, Re.pb)(ee, "uStripFrames"),
-         le = `(${Qe} - ${je} * floor(${Qe} / ${je}))`;
-       return `clamp(${le} - ${je} * step(${je}, ${le}) + ${je} * step(${le}, -0.5), 0.0, ${je} - 1.0)`
+       const pt = `floor(${(0,bt.N)(tt,"animTick","uStripTick")} / ${(0,bt.xb)(tt,"uStripTicksPerFrame")})`,
+         ht = (0, bt.xb)(tt, "uStripFrames"),
+         Lt = `(${pt} - ${ht} * floor(${pt} / ${ht}))`;
+       return `clamp(${Lt} - ${ht} * step(${ht}, ${Lt}) + ${ht} * step(${Lt}, -0.5), 0.0, ${ht} - 1.0)`
```

#### 4145. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31529` → after: `L32019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32019) · [Before (L31529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31529)

```diff
-       return `clamp(${Qe}, ${(0,Re.k)(ee,"vec2","0.0")}, ${(0,Re.k)(ee,"vec2","1.0 - 1.0 / 2048.0")})`
+       return `clamp(${pt}, ${(0,bt.h)(tt,"vec2","0.0")}, ${(0,bt.h)(tt,"vec2","1.0 - 1.0 / 2048.0")})`
```

#### 4146. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31533` → after: `L32023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32023) · [Before (L31533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31533)

```diff
-       return (0, Re.k)(ee, "vec2", `${Qe}.x / ${(0,Re.pb)(ee,"uStripColumns")}`, `(${Qe}.y + ${je}) / ${(0,Re.pb)(ee,"uStripRows")}`)
+       return (0, bt.h)(tt, "vec2", `${pt}.x / ${(0,bt.xb)(tt,"uStripColumns")}`, `(${pt}.y + ${ht}) / ${(0,bt.xb)(tt,"uStripRows")}`)
```

#### 4147. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31541` → after: `L32031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32031) · [Before (L31541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31541)

```diff
-         getUniforms: ee => (0, ae.d)((0, Re.T)(ee) ? re : Ye, "fragment", ee),
+         getUniforms: tt => (0, At.b)((0, bt.V)(tt) ? et : Gt, "fragment", tt),
```

#### 4148. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31543` → after: `L32033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32033) · [Before (L31543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31543)

```diff
-           ee.updateFloat("uStripTick", (0, le.j)(Qe) % (this.frames * this.ticksPerFrame)), ee.updateFloat("uStripFrames", this.frames), ee.updateFloat("uStripRows", this.rows), ee.updateFloat("uStripColumns", this.columns), ee.updateFloat("uStripTicksPerFrame", this.ticksPerFram … [truncated]
+           tt.updateFloat("uStripTick", (0, Lt.e)(pt) % (this.frames * this.ticksPerFrame)), tt.updateFloat("uStripFrames", this.frames), tt.updateFloat("uStripRows", this.rows), tt.updateFloat("uStripColumns", this.columns), tt.updateFloat("uStripTicksPerFrame", this.ticksPerFram … [truncated]
```

#### 4149. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31550-L31552` → after: `L32040-L32042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32040-L32042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32040-L32042) · [Before (L31550-L31552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31550-L31552)

```diff
-           const je = (0, Re.pb)(Qe, "uStripColumns"),
-             le = we(Qe, Ae(Qe, (0, Re.J)(Qe, "vMainUV1")), "stripFrame"),
-             Me = `(${je} - 1.0) * ${(0,Re.db)(Qe,"diffuseSampler",`stripUv + ${(0,Re.k)(Qe,"vec2",`1.0 / ${je}`,"0.0")}`)}.r`;
+           const ht = (0, bt.xb)(pt, "uStripColumns"),
+             Lt = rt(pt, Ot(pt, (0, bt.L)(pt, "vMainUV1")), "stripFrame"),
+             Rt = `(${ht} - 1.0) * ${(0,bt.db)(pt,"diffuseSampler",`stripUv + ${(0,bt.h)(pt,"vec2",`1.0 / ${ht}`,"0.0")}`)}.r`;
```

#### 4150. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31554-L31555` → after: `L32044-L32045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32044-L32045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32044-L32045) · [Before (L31554-L31555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31554-L31555)

```diff
-             [(0, Re.x)(Qe)]: `\n                ${(0,Re.w)(Qe,"float","stripFrame",ie(Qe))}\n                ${(0,Re.w)(Qe,"vec2","stripUv",le)}\n                baseColor = ${(0,Re.db)(Qe,"diffuseSampler","stripUv")};\n                ${(0,Re.w)(Qe,"float",fe,Me)}\n            ` … [truncated]
-             CUSTOM_FRAGMENT_BEFORE_FOG: `\n                ${(0,Re.gb)(Qe,"color",`mix(color.rgb, baseColor.rgb, ${fe})`)}\n            `
+             [(0, bt.v)(pt)]: `\n                ${(0,bt.s)(pt,"float","stripFrame",Tt(pt))}\n                ${(0,bt.s)(pt,"vec2","stripUv",Lt)}\n                baseColor = ${(0,bt.db)(pt,"diffuseSampler","stripUv")};\n                ${(0,bt.s)(pt,"float",ft,Rt)}\n            ` … [truncated]
+             CUSTOM_FRAGMENT_BEFORE_FOG: `\n                ${(0,bt.fb)(pt,"color",`mix(color.rgb, baseColor.rgb, ${ft})`)}\n            `
```

#### 4151. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31558` → after: `L32048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32048) · [Before (L31558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31558)

```diff
-         Uw() {
+         Dr() {
```

#### 4152. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31560` → after: `L32050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32050) · [Before (L31560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31560)

```diff
-             Qe = (0, Re.pb)(ee, "uStripColumns"),
+             pt = (0, bt.xb)(tt, "uStripColumns"),
```

#### 4153. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31562` → after: `L32052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32052) · [Before (L31562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31562)

```diff
-             le = (0, Re.J)(ee, "vMainUV1");
+             Lt = (0, bt.L)(tt, "vMainUV1");
```

#### 4154. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31565-L31566` → after: `L32055-L32056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32055-L32056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32055-L32056) · [Before (L31565-L31566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31565-L31566)

```diff
-               cells: `vec2f(${Qe}, ${(0,Re.pb)(ee,"uStripRows")})`,
-               layers: [`${je} * ${Qe}`],
+               cells: `vec2f(${pt}, ${(0,bt.xb)(tt,"uStripRows")})`,
+               layers: [`${ht} * ${pt}`],
```

#### 4155. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31568` → after: `L32058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32058) · [Before (L31568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31568)

```diff
-               levelUv: we(ee, le, `(${je})`)
+               levelUv: rt(tt, Lt, `(${ht})`)
```

#### 4156. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31574` → after: `L32064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32064) · [Before (L31574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31574)

```diff
-     (0, ne.l)(Ne)
+     (0, Ut.j)(Kt)
```

#### 4157. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31576` → after: `L32066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32066) · [Before (L31576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31576)

```diff
-   41199: (ee, Qe, je) => {
+   41495: (tt, pt, ht) => {
```

#### 4158. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31580-L31581` → after: `L32071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32071) · [Before (L31580-L31581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31580-L31581)

```diff
-       g: () => Me,
-       k: () => Re
+       i: () => bt
```

#### 4159. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31597` → after: `L32087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32087) · [Before (L31597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31597)

```diff
-         this.matrices = new Float32Array(64), this.worldMatrix = this.matrices.subarray(0, 16), this.viewMatrix = this.matrices.subarray(16, 32), this.projectionMatrix = this.matrices.subarray(32, 48), this.viewProjectionMatrix = this.matrices.subarray(48, 64), this.eye = new Flo … [truncated]
+         this.matrices = new Float32Array(64), this.worldMatrix = this.matrices.subarray(0, 16), this.viewMatrix = this.matrices.subarray(16, 32), this.projectionMatrix = this.matrices.subarray(32, 48), this.viewProjectionMatrix = this.matrices.subarray(48, 64), this.eye = new Flo … [truncated]
```

#### 4160. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31601` → after: `L32091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32091) · [Before (L31601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31601)

```diff
-   41780: (ee, Qe, je) => {
+   42104: (tt, pt, ht) => {
```

#### 4161. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31605` → after: `L32094-L32095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32094-L32095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32094-L32095) · [Before (L31605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31605)

```diff
-       f: () => ie
+       f: () => Ot,
+       j: () => Tt
```

#### 4162. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31607` → after: `L32097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32097) · [Before (L31607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31607)

```diff
-     var le = je(41231);
+     var Lt = ht(41523);
```

#### 4163. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31616` → after: `L32106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32106) · [Before (L31616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31616)

```diff
-           Re = ne && "position" !== Qe && 0 !== Me && 1 !== Me ? 1 / Me : 1;
+           bt = Ut && "position" !== pt && 0 !== Rt && 1 !== Rt ? 1 / Rt : 1;
```

#### 4164. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31692` → after: `L32182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32182) · [Before (L31692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31692)

```diff
-             return null !== (Qe = Ye(je)[ne]) && void 0 !== Qe ? Qe : []
+             return null !== (pt = Gt(ht)[Ut]) && void 0 !== pt ? pt : []
```

#### 4165. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31728` → after: `L32218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32218) · [Before (L31728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31728)

```diff
-   41369: (ee, Qe, je) => {
+   41698: (tt, pt, ht) => {
```

#### 4166. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31807` → after: `L32297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32297) · [Before (L31807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31807)

```diff
-         const [Qe, je, le, Re] = null !== (ie = null === ae || void 0 === ae ? void 0 : ae[ee / 4]) && void 0 !== ie ? ie : [0, 0, 1, 1];
+         const [pt, ht, Lt, bt] = null !== (Tt = null === At || void 0 === At ? void 0 : At[tt / 4]) && void 0 !== Tt ? Tt : [0, 0, 1, 1];
```

#### 4167. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31827-L31830` → after: `L32317-L32320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32317-L32320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32317-L32320) · [Before (L31827-L31830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31827-L31830)

```diff
-       d: () => ae,
-       g: () => le,
-       k: () => Me,
-       n: () => Re
+       e: () => At,
+       h: () => Lt,
+       j: () => Rt,
+       l: () => bt
```

#### 4168. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31833` → after: `L32323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32323) · [Before (L31833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31833)

```diff
-   41222: (ee, Qe, je) => {
+   41517: (tt, pt, ht) => {
```

#### 4169. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31835` → after: `L32325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32325) · [Before (L31835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31835)

```diff
-       e: () => ae,
+       d: () => At,
```

#### 4170. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31838` → after: `L32328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32328) · [Before (L31838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31838)

```diff
-       i: () => re,
+       k: () => et,
```

#### 4171. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31840-L31841` → after: `L32330-L32331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32330-L32331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32330-L32331) · [Before (L31840-L31841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31840-L31841)

```diff
-       m: () => ne,
-       p: () => Re
+       o: () => Ut,
+       q: () => bt
```

#### 4172. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31907` → after: `L32397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32397) · [Before (L31907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31907)

```diff
-       return (ArrayBuffer.isView(je) ? (je.byteOffset + le) % 4 === 0 && Me % 4 === 0 : 12 === Me && le % 4 === 0) ? Qe : null
+       return (ArrayBuffer.isView(ht) ? (ht.byteOffset + Lt) % 4 === 0 && Rt % 4 === 0 : 12 === Rt && Lt % 4 === 0) ? pt : null
```

#### 4173. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31963` → after: `L32453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32453) · [Before (L31963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31963)

```diff
-   41238: (ee, Qe, je) => {
+   41533: (tt, pt, ht) => {
```

#### 4174. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31966-L31969` → after: `L32456-L32457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32456-L32457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32456-L32457) · [Before (L31966-L31969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31966-L31969)

```diff
-       d: () => ae,
-       f: () => Ke,
-       h: () => Ae,
-       i: () => we,
+       g: () => At,
+       j: () => mt,
```

#### 4175. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31971-L31973` → after: `L32459-L32463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32459-L32463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32459-L32463) · [Before (L31971-L31973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31971-L31973)

```diff
-       o: () => ie,
-       r: () => fe,
-       s: () => Re
+       m: () => rt,
+       n: () => Kt,
+       p: () => Tt,
+       q: () => ft,
+       r: () => bt
```

#### 4176. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L31975` → after: `L32465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32465) · [Before (L31975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L31975)

```diff
-     var le = je(41099);
+     var Lt = ht(41388);
```

#### 4177. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32059` → after: `L32549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32549) · [Before (L32059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32059)

```diff
-       ee.live && (ee.live = !1, Me--), ee.released = !0, (0, le.P)(ee.gpu)
+       tt.live && (tt.live = !1, Rt--), tt.released = !0, (0, Lt.L)(tt.gpu)
```

#### 4178. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32066` → after: `L32556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32556) · [Before (L32066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32066)

```diff
-   41092: (ee, Qe, je) => {
+   41378: (tt, pt, ht) => {
```

#### 4179. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32068` → after: `L32558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32558) · [Before (L32068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32068)

```diff
-       b: () => le
+       d: () => Lt
```

#### 4180. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32092` → after: `L32582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32582) · [Before (L32092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32092)

```diff
-   41094: (ee, Qe, je) => {
+   41384: (tt, pt, ht) => {
```

#### 4181. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32094-L32095` → after: `L32584-L32585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32584-L32585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32584-L32585) · [Before (L32094-L32095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32094-L32095)

```diff
-       d: () => ae,
-       e: () => Re
+       b: () => At,
+       d: () => bt
```

#### 4182. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32106` → after: `L32596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32596) · [Before (L32106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32106)

```diff
-       return null !== (Qe = ee && Me.get(ee)) && void 0 !== Qe ? Qe : le
+       return null !== (pt = tt && Rt.get(tt)) && void 0 !== pt ? pt : Lt
```

#### 4183. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32109` → after: `L32599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32599) · [Before (L32109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32109)

```diff
-   41087: (ee, Qe, je) => {
+   41376: (tt, pt, ht) => {
```

#### 4184. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32113-L32115` → after: `L32603-L32604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32603-L32604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32603-L32604) · [Before (L32113-L32115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32113-L32115)

```diff
-       C: () => ie,
-       G: () => Je,
-       I: () => Pe,
+       D: () => ft,
+       H: () => Kt,
```

#### 4185. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32118-L32119` → after: `L32607-L32609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32607-L32609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32607-L32609) · [Before (L32118-L32119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32118-L32119)

```diff
-       R: () => ve,
-       T: () => pe,
+       O: () => qt,
+       P: () => vt,
+       S: () => Zt,
```

#### 4186. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32122-L32124` → after: `L32612-L32614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32612-L32614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32612-L32614) · [Before (L32122-L32124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32122-L32124)

```diff
-       _: () => He,
-       bb: () => we,
-       d: () => ne,
+       c: () => Ut,
+       cb: () => It,
+       db: () => Yt,
```

#### 4187. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32130-L32137` → after: `L32620-L32627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32620-L32627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32620-L32627) · [Before (L32130-L32137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32130-L32137)

```diff
-       lb: () => Se,
-       mb: () => ye,
-       n: () => oe,
-       nb: () => Be,
-       o: () => Re,
-       p: () => Te,
-       s: () => te,
-       w: () => ze
+       k: () => kt,
+       l: () => bt,
+       m: () => dt,
+       q: () => jt,
+       r: () => Xt,
+       v: () => Wt,
+       w: () => Tt,
+       y: () => Pt
```

#### 4188. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32139-L32141` → after: `L32629-L32631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32629-L32631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32629-L32631) · [Before (L32139-L32141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32139-L32141)

```diff
-     var le = je(41092),
-       Me = je(41094),
-       ae = je(41099);
+     var Lt = ht(41378),
+       Rt = ht(41384),
+       At = ht(41388);
```

#### 4189. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32209` → after: `L32699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32699) · [Before (L32209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32209)

```diff
-       le !== je && (je && (0, ae.W)(je), ee[Qe] = je, le && (0, ae.S)(le), ee.version++)
+       Lt !== ht && (ht && (0, At.U)(ht), tt[pt] = ht, Lt && (0, At.M)(Lt), tt.version++)
```

#### 4190. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32217` → after: `L32707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32707) · [Before (L32217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32217)

```diff
-       return void 0 === Qe ? (0, Me.e)() : Qe
+       return void 0 === pt ? (0, Rt.d)() : pt
```

#### 4191. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32223` → after: `L32713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32713) · [Before (L32223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32223)

```diff
-         Re = (0, Me.e)(Qe);
+         bt = (0, Rt.d)(pt);
```

#### 4192. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32225` → after: `L32715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32715) · [Before (L32225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32225)

```diff
-       const ne = null !== (je = null === Re || void 0 === Re ? void 0 : Re.create(ae, Qe)) && void 0 !== je ? je : le.b.defines();
+       const Ut = null !== (ht = null === bt || void 0 === bt ? void 0 : bt.create(At, pt)) && void 0 !== ht ? ht : Lt.d.defines();
```

#### 4193. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32227` → after: `L32717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32717) · [Before (L32227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32227)

```diff
-         feature: le.b,
+         feature: Lt.d,
```

#### 4194. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32239` → after: `L32729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32729) · [Before (L32239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32239)

```diff
-         for (const ee of [Qe.diffuseTexture, Qe.opacityTexture, Qe.emissiveTexture, Qe.reflectionTexture]) ee && ((0, ae.W)(ee), Me.push(ee));
+         for (const tt of [pt.diffuseTexture, pt.opacityTexture, pt.emissiveTexture, pt.reflectionTexture]) tt && ((0, At.U)(tt), Rt.push(tt));
```

#### 4195. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32245` → after: `L32735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32735) · [Before (L32245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32245)

```diff
-           if ("diffuseTexture" === Me || "opacityTexture" === Me || "emissiveTexture" === Me || "reflectionTexture" === Me) Se(ee, Me, null !== (Re = ae) && void 0 !== Re ? Re : null);
+           if ("diffuseTexture" === Rt || "opacityTexture" === Rt || "emissiveTexture" === Rt || "reflectionTexture" === Rt) Yt(tt, Rt, null !== (bt = At) && void 0 !== bt ? bt : null);
```

#### 4196. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32250` → after: `L32740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32740) · [Before (L32250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32250)

```diff
-         for (const ee of Me)(0, ae.S)(ee)
+         for (const tt of Rt)(0, At.M)(tt)
```

#### 4197. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32293` → after: `L32783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32783) · [Before (L32293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32293)

```diff
-       --ee.refs > 0 || (re--, (0, ae.P)(ee.gpu), Se(ee, "diffuseTexture", null), Se(ee, "opacityTexture", null), Se(ee, "emissiveTexture", null), Se(ee, "reflectionTexture", null), ee.mirror && (Ke.delete(ee.mirror), ee.mirror = null))
+       --tt.refs > 0 || (et--, (0, At.L)(tt.gpu), Yt(tt, "diffuseTexture", null), Yt(tt, "opacityTexture", null), Yt(tt, "emissiveTexture", null), Yt(tt, "reflectionTexture", null), tt.mirror && (mt.delete(tt.mirror), tt.mirror = null))
```

#### 4198. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32328` → after: `L32818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32818) · [Before (L32328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32328)

```diff
-   41099: (ee, Qe, je) => {
+   41388: (tt, pt, ht) => {
```

#### 4199. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32331` → after: `L32823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32823) · [Before (L32331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32331)

```diff
-       G: () => Ge,
+       F: () => st,
```

#### 4200. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32333-L32337` → after: `L32825-L32828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32825-L32828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32825-L32828) · [Before (L32333-L32337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32333-L32337)

```diff
-       J: () => Le,
-       N: () => qe,
-       P: () => Ue,
-       S: () => Be,
-       T: () => Se,
+       L: () => Wt,
+       M: () => lt,
+       Q: () => Yt,
+       U: () => jt,
```

#### 4201. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32341-L32342` → after: `L32833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32833) · [Before (L32341-L32342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32341-L32342)

```diff
-       cb: () => Te,
-       fb: () => ce,
+       e: () => Rt,
```

#### 4202. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32347-L32349` → after: `L32838-L32839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32838-L32839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32838-L32839) · [Before (L32347-L32349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32347-L32349)

```diff
-       o: () => ge,
-       q: () => fe,
-       t: () => Ne,
+       n: () => Kt,
+       r: () => rt,
```

#### 4203. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32352` → after: `L32842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32842) · [Before (L32352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32352)

```diff
-       z: () => ne
+       y: () => it
```

#### 4204. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32354` → after: `L32844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32844) · [Before (L32354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32354)

```diff
-     var le = je(41094);
+     var Lt = ht(41384);
```

#### 4205. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32406-L32407` → after: `L32896-L32897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32896-L32897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32896-L32897) · [Before (L32406-L32407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32406-L32407)

```diff
-         wrapU: null !== (je = we.wrapU) && void 0 !== je ? je : re,
-         wrapV: null !== (Me = we.wrapV) && void 0 !== Me ? Me : re,
+         wrapU: null !== (ht = rt.wrapU) && void 0 !== ht ? ht : et,
+         wrapV: null !== (Rt = rt.wrapV) && void 0 !== Rt ? Rt : et,
```

#### 4206. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32411` → after: `L32901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32901) · [Before (L32411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32411)

```diff
-       return Ne.hasAlpha = null !== (ae = we.hasAlpha) && void 0 !== ae && ae, null === (Re = (0, le.e)(ee)) || void 0 === Re || Re.texture(Ne, ee, Qe), Ne
+       return Kt.hasAlpha = null !== (At = rt.hasAlpha) && void 0 !== At && At, null === (bt = (0, Lt.d)(tt)) || void 0 === bt || bt.texture(Kt, tt, pt), Kt
```

#### 4207. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32434` → after: `L32924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32924) · [Before (L32434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32434)

```diff
-       return Ke.matrix[10] = 1, null === (je = (0, le.e)(ee)) || void 0 === je || je.cube(Ke, ee, Qe), Ke
+       return mt.matrix[10] = 1, null === (ht = (0, Lt.d)(tt)) || void 0 === ht || ht.cube(mt, tt, pt), mt
```

#### 4208. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32466` → after: `L32956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32956) · [Before (L32466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32466)

```diff
-       return Qe instanceof Error ? Qe : new Error(ee || "Failed to load texture")
+       return pt instanceof Error ? pt : new Error(tt || "Failed to load texture")
```

#### 4209. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32485` → after: `L32975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R32975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L32975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L32975) · [Before (L32485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32485)

```diff
-       return null !== (Qe = null === (je = he) || void 0 === je ? void 0 : je.loaded(ee)) && void 0 !== Qe ? Qe : null
+       return null !== (pt = null === (ht = Bt) || void 0 === ht ? void 0 : ht.loaded(tt)) && void 0 !== pt ? pt : null
```

#### 4210. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32522` → after: `L33012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33012) · [Before (L32522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32522)

```diff
-   41231: (ee, Qe, je) => {
+   41523: (tt, pt, ht) => {
```

#### 4211. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32729-L32732` → after: `L33219-L33220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33219-L33220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33219-L33220) · [Before (L32729-L32732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32729-L32732)

```diff
-       k: () => Ke,
-       n: () => ne,
-       q: () => ie,
-       r: () => le,
+       m: () => mt,
+       p: () => Ut,
```

#### 4212. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32735` → after: `L33224-L33225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33224-L33225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33224-L33225) · [Before (L32735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32735)

```diff
-       z: () => we
+       w: () => ft,
+       x: () => rt
```

#### 4213. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32738` → after: `L33228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33228) · [Before (L32738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32738)

```diff
-   41218: (ee, Qe, je) => {
+   41515: (tt, pt, ht) => {
```

#### 4214. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32740-L32743` → after: `L33230-L33233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33230-L33233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33230-L33233) · [Before (L32740-L32743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32740-L32743)

```diff
-       e: () => Re,
-       h: () => ne,
-       k: () => Ye,
-       n: () => re
+       c: () => bt,
+       f: () => Ut,
+       i: () => Gt,
+       l: () => et
```

#### 4215. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32745-L32747` → after: `L33235-L33237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33235-L33237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33235-L33237) · [Before (L32745-L32747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32745-L32747)

```diff
-     var le = je(41222),
-       Me = je(41231),
-       ae = je(41233);
+     var Lt = ht(41517),
+       Rt = ht(41523),
+       At = ht(41531);
```

#### 4216. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32757` → after: `L33247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33247) · [Before (L32757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32757)

```diff
-         this.owner = ee, this.geometry = Qe, this.tN = je, this.materials = le, this.gpu = []
+         this.owner = tt, this.geometry = pt, this.CK = ht, this.materials = Lt, this.gpu = []
```

#### 4217. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32762` → after: `L33252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33252) · [Before (L32762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32762)

```diff
-         this.model = void 0, this.position = void 0, this.count = 0, this.tN = new Int32Array(2), this.boxes = new Float64Array(6)
+         this.model = void 0, this.position = void 0, this.count = 0, this.CK = new Int32Array(2), this.boxes = new Float64Array(6)
```

#### 4218. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32765` → after: `L33255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33255) · [Before (L32765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32765)

```diff
-         this.count = ee, this.tN.length < 2 * ee && (this.tN = new Int32Array(2 * ee), this.boxes = new Float64Array(6 * ee))
+         this.count = tt, this.CK.length < 2 * tt && (this.CK = new Int32Array(2 * tt), this.boxes = new Float64Array(6 * tt))
```

#### 4219. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32776` → after: `L33266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33266) · [Before (L32776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32776)

```diff
-         this.flags.length < Re && (this.layer = (0, ae.j)(this.layer, Re), this.flags = (0, ae.j)(this.flags, Re), this.version = (0, ae.j)(this.version, Re), this.radius = (0, ae.j)(this.radius, Re), this.visibility = (0, ae.j)(this.visibility, Re), this.sphere = (0, ae.j)(this. … [truncated]
+         this.flags.length < bt && (this.layer = (0, At.j)(this.layer, bt), this.flags = (0, At.j)(this.flags, bt), this.version = (0, At.j)(this.version, bt), this.radius = (0, At.j)(this.radius, bt), this.visibility = (0, At.j)(this.visibility, bt), this.sphere = (0, At.j)(this. … [truncated]
```

#### 4220. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32813` → after: `L33303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33303) · [Before (L32813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32813)

```diff
-           JK: je,
+           sm: ht,
```

#### 4221. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32815` → after: `L33305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33305) · [Before (L32815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32815)

```diff
-           dK: Me
+           Zm: Rt
```

#### 4222. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32817` → after: `L33307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33307) · [Before (L32817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32817)

```diff
-         if (0 === (this.nodes.flags[ee] & ae.g.mesh) || 0 === le[ee] || je[Ye] * je[Ye + 1] * je[Ye + 2] === 0 || 0 === (ne & Re.isVisible) || !(this.visibility[ee] > 0)) return !1;
+         if (0 === (this.nodes.flags[tt] & At.d.mesh) || 0 === Lt[tt] || ht[Gt] * ht[Gt + 1] * ht[Gt + 2] === 0 || 0 === (Ut & bt.isVisible) || !(this.visibility[tt] > 0)) return !1;
```

#### 4223. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32839` → after: `L33329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33329) · [Before (L32839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32839)

```diff
-           JK: ne,
+           sm: Ut,
```

#### 4224. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32844` → after: `L33334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33334) · [Before (L32844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32844)

```diff
-           if (0 === (re[Re] & ae.g.mesh) || (je[Re] & oe) !== oe || 0 === Ye[Re] || Number.isNaN(le[Re])) continue;
+           if (0 === (et[bt] & At.d.mesh) || (ht[bt] & kt) !== kt || 0 === Gt[bt] || Number.isNaN(Lt[bt])) continue;
```

#### 4225. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32863` → after: `L33353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33353) · [Before (L32863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32863)

```diff
-         const Qe = ae.g.mesh | ae.g.enabled;
+         const pt = At.d.mesh | At.d.enabled;
```

#### 4226. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32873` → after: `L33363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33363) · [Before (L32873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32873)

```diff
-         if (this.nodes.worldNow(ee, ae, Ye), (0, Me.j)(Ye, 0, re), (0, Me.A)(Qe, 0, re, oe, 0), (0, Me.B)(Qe, 3, re, oe, 3), oe[6] = Qe[6], (0, le.p)(oe), !(0, le.m)(oe, this.sphere, 4 * ee) || !(0, le.l)(oe, this.box, 6 * ee)) return -1;
+         if (this.nodes.worldNow(tt, At, Gt), (0, Rt.j)(Gt, 0, et), (0, Rt.A)(pt, 0, et, kt, 0), (0, Rt.B)(pt, 3, et, kt, 3), kt[6] = pt[6], (0, Lt.q)(kt), !(0, Lt.o)(kt, this.sphere, 4 * tt) || !(0, Lt.l)(kt, this.box, 6 * tt)) return -1;
```

#### 4227. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32877` → after: `L33367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33367) · [Before (L32877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32877)

```diff
-           const ee = (0, le.g)(Re.model, Re.position, oe, je, Re.tN[2 * Me], Re.tN[2 * Me + 1]); - 1 !== ee && (-1 === ie || ee < ie) && (ie = ee)
+           const tt = (0, Lt.g)(bt.model, bt.position, kt, ht, bt.CK[2 * Rt], bt.CK[2 * Rt + 1]); - 1 !== tt && (-1 === Tt || tt < Tt) && (Tt = tt)
```

#### 4228. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32890` → after: `L33380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33380) · [Before (L32890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32890)

```diff
-         const le = je ? this.flags[ee] | Qe : this.flags[ee] & ~Qe;
+         const Lt = ht ? this.flags[tt] | pt : this.flags[tt] & ~pt;
```

#### 4229. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32896` → after: `L33386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33386) · [Before (L32896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32896)

```diff
-         for (let je = 0; je < ee.length; je++) 0 !== (ee[je] & ae.g.mesh) && Qe++;
+         for (let ht = 0; ht < tt.length; ht++) 0 !== (tt[ht] & At.d.mesh) && pt++;
```

#### 4230. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32901` → after: `L33391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33391) · [Before (L32901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32901)

```diff
-   41233: (ee, Qe, je) => {
+   41531: (tt, pt, ht) => {
```

#### 4231. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32903-L32905` → after: `L33393-L33395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33393-L33395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33393-L33395) · [Before (L32903-L32905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32903-L32905)

```diff
-       c: () => Me,
-       g: () => ae,
-       h: () => ne,
+       b: () => Rt,
+       d: () => At,
+       f: () => Ut,
```

#### 4232. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32908` → after: `L33398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33398) · [Before (L32908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32908)

```diff
-     var le = je(41231);
+     var Lt = ht(41523);
```

#### 4233. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32926` → after: `L33416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33416) · [Before (L32926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32926)

```diff
-         this.capacity = 0, this.liveCount = 0, this.parent = new Int32Array(0), this.position = new Float64Array(0), this.rotation = new Float64Array(0), this.JK = new Float64Array(0), this.dK = new Float32Array(0), this.flags = new Uint8Array(0), this.billboard = new Uint8Array( … [truncated]
+         this.capacity = 0, this.liveCount = 0, this.parent = new Int32Array(0), this.position = new Float64Array(0), this.rotation = new Float64Array(0), this.sm = new Float64Array(0), this.Zm = new Float32Array(0), this.flags = new Uint8Array(0), this.billboard = new Uint8Array( … [truncated]
```

#### 4234. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32930` → after: `L33420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33420) · [Before (L32930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32930)

```diff
-         return this.freeCount > 0 ? ee = this.free[--this.freeCount] : (this.rows === this.capacity && this.grow(Math.max(16, 2 * this.capacity)), ee = this.rows++), this.parent[ee] = Qe, this.position.fill(0, 3 * ee, 3 * ee + 3), this.rotation.set(Re, 4 * ee), this.JK.fill(1, 3  … [truncated]
+         return this.freeCount > 0 ? tt = this.free[--this.freeCount] : (this.rows === this.capacity && this.grow(Math.max(16, 2 * this.capacity)), tt = this.rows++), this.parent[tt] = pt, this.position.fill(0, 3 * tt, 3 * tt + 3), this.rotation.set(bt, 4 * tt), this.sm.fill(1, 3  … [truncated]
```

#### 4235. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32933` → after: `L33423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33423) · [Before (L32933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32933)

```diff
-         0 !== (this.flags[ee] & ae.live) && (this.flags[ee] = 0, this.sources[ee] = null, this.enabled[ee] = 0, this.sw[this.disposedCount + this.pendingCount++] = ee, this.orderStale = !0, this.liveCount--)
+         0 !== (this.flags[tt] & At.live) && (this.flags[tt] = 0, this.sources[tt] = null, this.enabled[tt] = 0, this.Wr[this.disposedCount + this.pendingCount++] = tt, this.orderStale = !0, this.liveCount--)
```

#### 4236. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32936` → after: `L33426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33426) · [Before (L32936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32936)

```diff
-         this.parent[ee] = Qe, this.Rf[ee] = 1, this.orderStale = !0
+         this.parent[tt] = pt, this.pf[tt] = 1, this.orderStale = !0
```

#### 4237. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32940` → after: `L33430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33430) · [Before (L32940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32940)

```diff
-         this.position[Me] = Qe, this.position[Me + 1] = je, this.position[Me + 2] = le, this.Rf[ee] = 1
+         this.position[Rt] = pt, this.position[Rt + 1] = ht, this.position[Rt + 2] = Lt, this.pf[tt] = 1
```

#### 4238. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32944` → after: `L33434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33434) · [Before (L32944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32944)

```diff
-         this.rotation[ae] = Qe, this.rotation[ae + 1] = je, this.rotation[ae + 2] = le, this.rotation[ae + 3] = Me, this.Rf[ee] = 1
+         this.rotation[At] = pt, this.rotation[At + 1] = ht, this.rotation[At + 2] = Lt, this.rotation[At + 3] = Rt, this.pf[tt] = 1
```

#### 4239. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32948` → after: `L33438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33438) · [Before (L32948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32948)

```diff
-         ae[0] = je, ae[1] = Qe, ae[2] = Me, (0, le.r)(ae, 0, this.rotation, 4 * ee), this.Rf[ee] = 1
+         At[0] = ht, At[1] = pt, At[2] = Rt, (0, Lt.t)(At, 0, this.rotation, 4 * tt), this.pf[tt] = 1
```

#### 4240. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32952` → after: `L33442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33442) · [Before (L32952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32952)

```diff
-         this.JK[Me] = Qe, this.JK[Me + 1] = je, this.JK[Me + 2] = le, this.Rf[ee] = 1
+         this.sm[Rt] = pt, this.sm[Rt + 1] = ht, this.sm[Rt + 2] = Lt, this.pf[tt] = 1
```

#### 4241. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32958` → after: `L33448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33448) · [Before (L32958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32958)

```diff
-         this.billboard[ee] = Qe, this.Rf[ee] = 1
+         this.billboard[tt] = pt, this.pf[tt] = 1
```

#### 4242. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32961` → after: `L33451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33451) · [Before (L32961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32961)

```diff
-         this.setFlag(ee, ae.infiniteDistance, Qe), this.Rf[ee] = 1
+         this.setFlag(tt, At.infiniteDistance, pt), this.pf[tt] = 1
```

#### 4243. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32967` → after: `L33457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33457) · [Before (L32967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32967)

```diff
-         this.sources[ee] = Qe, this.setFlag(ee, ae.copied, null !== Qe), this.Rf[ee] = 1
+         this.sources[tt] = pt, this.setFlag(tt, At.copied, null !== pt), this.pf[tt] = 1
```

#### 4244. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32972-L32973` → after: `L33462-L33463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33462-L33463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33462-L33463) · [Before (L32972-L32973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32972-L32973)

```diff
-         for (let Me = 0; Me < this.disposedCount; Me++) this.free[this.freeCount++] = this.sw[Me];
-         this.sw.copyWithin(0, this.disposedCount, this.disposedCount + this.pendingCount), this.disposedCount = this.pendingCount, this.pendingCount = 0, this.orderStale && this.sortParentsFirst(), this.cameraBillboards(Qe);
+         for (let Rt = 0; Rt < this.disposedCount; Rt++) this.free[this.freeCount++] = this.Wr[Rt];
+         this.Wr.copyWithin(0, this.disposedCount, this.disposedCount + this.pendingCount), this.disposedCount = this.pendingCount, this.pendingCount = 0, this.orderStale && this.sortParentsFirst(), this.cameraBillboards(pt);
```

#### 4245. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32979` → after: `L33469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33469) · [Before (L32979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32979)

```diff
-           Rf: Ye,
+           pf: Gt,
```

#### 4246. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32992` → after: `L33482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33482) · [Before (L32992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32992)

```diff
-           0 === Ye[ee] && !Pe && (Ae < 0 || oe[ee] === re[Ae]) || (Ye[ee] = 0, Ae >= 0 && (oe[ee] = re[Ae]), Ne ? this.out.set(this.sources[ee]) : this.computeWorld(ee, Ae, fe, Qe, this.dK, 16 * Ae), this.storeWorld(ee) && re[ee]++)
+           0 === Gt[tt] && !it && (Ot < 0 || kt[tt] === et[Ot]) || (Gt[tt] = 0, Ot >= 0 && (kt[tt] = et[Ot]), Kt ? this.out.set(this.sources[tt]) : this.computeWorld(tt, Ot, ft, pt, this.Zm, 16 * Ot), this.storeWorld(tt) && et[tt]++)
```

#### 4247. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32996` → after: `L33486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33486) · [Before (L32996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32996)

```diff
-         this.flags[ee] = je ? this.flags[ee] | Qe : this.flags[ee] & ~Qe
+         this.flags[tt] = ht ? this.flags[tt] | pt : this.flags[tt] & ~pt
```

#### 4248. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L32999` → after: `L33489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33489) · [Before (L32999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L32999)

```diff
-         this.capacity = ee, this.parent = Ye(this.parent, ee), this.position = Ye(this.position, 3 * ee), this.rotation = Ye(this.rotation, 4 * ee), this.JK = Ye(this.JK, 3 * ee), this.dK = Ye(this.dK, 16 * ee), this.worldBits = new Uint32Array(this.dK.buffer), this.flags = Ye(th … [truncated]
+         this.capacity = tt, this.parent = Gt(this.parent, tt), this.position = Gt(this.position, 3 * tt), this.rotation = Gt(this.rotation, 4 * tt), this.sm = Gt(this.sm, 3 * tt), this.Zm = Gt(this.Zm, 16 * tt), this.worldBits = new Uint32Array(this.Zm.buffer), this.flags = Gt(th … [truncated]
```

#### 4249. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33005` → after: `L33495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33495) · [Before (L33005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L33005)

```diff
-           Rf: je,
+           pf: ht,
```

#### 4250. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33030` → after: `L33520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33520) · [Before (L33030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L33030)

```diff
-         Qe.set(ee.viewMatrix), Qe[12] = 0, Qe[13] = 0, Qe[14] = 0, (0, le.j)(Qe, 0, je), (0, le.v)(je, this.scale, this.facing, Me), ae[0] = 0, (0, le.h)(Me, ae, 1), ae[2] = 0, (0, le.r)(ae, 0, Me, 0), (0, le.s)(Me, this.billboardY)
+         pt.set(tt.viewMatrix), pt[12] = 0, pt[13] = 0, pt[14] = 0, (0, Lt.j)(pt, 0, ht), (0, Lt.w)(ht, this.scale, this.facing, Rt), At[0] = 0, (0, Lt.h)(Rt, At, 1), At[2] = 0, (0, Lt.t)(At, 0, Rt, 0), (0, Lt.v)(Rt, this.billboardY)
```

#### 4251. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33036` → after: `L33526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33526) · [Before (L33036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L33036)

```diff
-           Rf: Re,
+           pf: bt,
```

#### 4252. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33043` → after: `L33533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33533) · [Before (L33043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L33043)

```diff
-           const Qe = this.dK,
+           const pt = this.Zm,
```

#### 4253. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33050` → after: `L33540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33540) · [Before (L33050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L33050)

```diff
-             0 !== (Me[ee] & ae.copied) ? this.out.set(this.sources[ee]) : this.computeWorld(ee, Re, this.billboard[ee], Qe, oe === re ? this.dK : je, oe === re ? 16 * Re : 0), je.set(this.out)
+             0 !== (Rt[tt] & At.copied) ? this.out.set(this.sources[tt]) : this.computeWorld(tt, bt, this.billboard[tt], pt, kt === et ? this.Zm : ht, kt === et ? 16 * bt : 0), ht.set(this.out)
```

#### 4254. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33063` → after: `L33553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33553) · [Before (L33063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L33063)

```diff
-         }(0, le.e)(this.JK, Ke, this.rotation, 4 * ee, ie, Ae, Qe < 0 ? re : oe), Qe >= 0 && (je === Me.none ? (0, le.n)(oe, ne, Ye, re) : ((0, le.z)(ne, Ye, this.scale, this.inverse, this.parentPart), (0, le.n)(oe, this.parentPart, 0, re))), je === Me.all ? this.turn(this.billbo … [truncated]
+         }(0, Lt.e)(this.sm, mt, this.rotation, 4 * tt, Tt, Ot, pt < 0 ? et : kt), pt >= 0 && (ht === Rt.none ? (0, Lt.p)(kt, Ut, Gt, et) : ((0, Lt.x)(Ut, Gt, this.scale, this.inverse, this.parentPart), (0, Lt.p)(kt, this.parentPart, 0, et))), ht === Rt.all ? this.turn(this.billbo … [truncated]
```

#### 4255. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33070` → after: `L33560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33560) · [Before (L33070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L33070)

```diff
-         Qe[12] = 0, Qe[13] = 0, Qe[14] = 0, (0, le.n)(Qe, ee, 0, Qe), Qe[12] = je, Qe[13] = Me, Qe[14] = ae
+         pt[12] = 0, pt[13] = 0, pt[14] = 0, (0, Lt.p)(pt, tt, 0, pt), pt[12] = ht, pt[13] = Rt, pt[14] = At
```

#### 4256. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33088` → after: `L33578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33578) · [Before (L33088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L33088)

```diff
-         Ke[0] = -Math.atan2(Ye, Math.sqrt(ne * ne + re * re)), Ke[1] = -Math.atan2(re, ne) + Math.PI / 2, (0, le.r)(Ke, 0, this.quaternion, 0), (0, le.s)(this.quaternion, this.facing), this.turn(this.facing)
+         mt[0] = -Math.atan2(Gt, Math.sqrt(Ut * Ut + et * et)), mt[1] = -Math.atan2(et, Ut) + Math.PI / 2, (0, Lt.t)(mt, 0, this.quaternion, 0), (0, Lt.v)(this.quaternion, this.facing), this.turn(this.facing)
```

#### 4257. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33096` → after: `L33586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33586) · [Before (L33096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L33096)

```diff
-           if (Qe[le + Me] !== je[Me]) return this.dK.set(this.out, le), !0;
+           if (pt[Lt + Rt] !== ht[Rt]) return this.Zm.set(this.out, Lt), !0;
```

#### 4258. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33106` → after: `L33596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33596) · [Before (L33106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L33106)

```diff
-   41128: (ee, Qe, je) => {
+   41412: (tt, pt, ht) => {
```

#### 4259. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33108` → after: `L33598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33598) · [Before (L33108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L33108)

```diff
-       b: () => Me,
+       c: () => Rt,
```

#### 4260. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33114` → after: `L33604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33604) · [Before (L33114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L33114)

```diff
-         this.dithering = !1, this.luminance = 1, this.turbidity = 10, this.rayleigh = 2, this.mieCoefficient = .005, this.mieDirectionalG = .8, this.useSunPosition = !1, this.inclination = .49, this.azimuth = .25, this.distance = 500, this.sunPosition = Float64Array.of(0, 100, 0) … [truncated]
+         this.dithering = !1, this.luminance = 1, this.turbidity = 10, this.rayleigh = 2, this.mieCoefficient = .005, this.mieDirectionalG = .8, this.useSunPosition = !1, this.inclination = .49, this.azimuth = .25, this.LO = 500, this.sunPosition = Float64Array.of(0, 100, 0), this … [truncated]
```

#### 4261. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33122` → after: `L33612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33612) · [Before (L33122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L33122)

```diff
-   42075: (ee, Qe, je) => {
+   42410: (tt, pt, ht) => {
```

#### 4262. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33124-L33125` → after: `L33614-L33615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33614-L33615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33614-L33615) · [Before (L33124-L33125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L33124-L33125)

```diff
-       b: () => Ye,
-       f: () => Ke
+       d: () => Gt,
+       e: () => mt
```

#### 4263. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33127-L33130` → after: `L33617-L33620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33617-L33620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33617-L33620) · [Before (L33127-L33130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L33127-L33130)

```diff
-     var le = je(40851),
-       Me = je(767),
-       ae = je(726),
-       Re = je(450);
+     var Lt = ht(41167),
+       Rt = ht(752),
+       At = ht(716),
+       bt = ht(432);
```

#### 4264. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33141` → after: `L33631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33631) · [Before (L33141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L33141)

```diff
-           ...Object.fromEntries(Re.Pc.map((Qe => [`Invisible ${Qe} Light`, {
+           ...Object.fromEntries(bt.Tc.map((pt => [`Invisible ${pt} Light`, {
```

#### 4265. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33143` → after: `L33633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33633) · [Before (L33143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L33143)

```diff
-             altNames: [`${Qe} Light Block`]
+             altNames: [`${pt} Light Block`]
```

#### 4266. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L33151` → after: `L33641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R33641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L33641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L33641) · [Before (L33151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L33151)

```diff
-       Ye = ["Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Dry Grass Block", "Sand", "Red Sand", "Ash", "Clay", "Snow", "Ice", "Maple Log", "Ancient Maple Log", "Maple Wood Planks", "Stone", "Messy Stone", "Smooth Stone", "Diorite", "Smooth Diorite", "Andesite" … [truncated]
+       Gt = ["Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Dry Grass Block", "Sand", "Red Sand", "Ash", "Clay", "Snow", "Ice", "Maple Log", "Ancient Maple Log", "Maple Wood Planks", "Stone", "Messy Stone", "Smooth Stone", "Diorite", "Smooth Diorite", "Andesite" … [truncated]
```

#### 4267. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34458` → after: `L34948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R34948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L34948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L34948) · [Before (L34458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34458)

```diff
-       ...Object.fromEntries(Me.z.map((ee => [ee, {
+       ...Object.fromEntries(Rt.A.map((tt => [tt, {
```

#### 4268. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34499` → after: `L34989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R34989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L34989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L34989) · [Before (L34499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34499)

```diff
-       [(0, Re.jc)("Sheep")]: {
+       [(0, bt.lc)("Sheep")]: {
```

#### 4269. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34502` → after: `L34992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R34992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L34992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L34992) · [Before (L34502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34502)

```diff
-       [(0, Re.jc)("Cow")]: {
+       [(0, bt.lc)("Cow")]: {
```

#### 4270. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34505` → after: `L34995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R34995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L34995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L34995) · [Before (L34505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34505)

```diff
-       [(0, Re.jc)("Pig")]: {
+       [(0, bt.lc)("Pig")]: {
```

#### 4271. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34508` → after: `L34998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R34998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L34998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L34998) · [Before (L34508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34508)

```diff
-       [(0, Re.jc)("Horse")]: {
+       [(0, bt.lc)("Horse")]: {
```

#### 4272. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34511` → after: `L35001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35001) · [Before (L34511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34511)

```diff
-       [(0, Re.jc)("Camel")]: {
+       [(0, bt.lc)("Camel")]: {
```

#### 4273. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34514` → after: `L35004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35004) · [Before (L34514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34514)

```diff
-       [(0, Re.jc)("Wolf")]: {
+       [(0, bt.lc)("Wolf")]: {
```

#### 4274. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34517` → after: `L35007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35007) · [Before (L34517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34517)

```diff
-       [(0, Re.jc)("Deer")]: {
+       [(0, bt.lc)("Deer")]: {
```

#### 4275. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34520` → after: `L35010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35010) · [Before (L34520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34520)

```diff
-       [(0, Re.jc)("Wildcat")]: {
+       [(0, bt.lc)("Wildcat")]: {
```

#### 4276. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34557` → after: `L35047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35047) · [Before (L34557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34557)

```diff
-       return Object.fromEntries(ae.w.map((ee => [(0, Re.kc)(ee), we(ee, [`Mob ${ee} Spawn Egg`])])))
+       return Object.fromEntries(At.t.map((tt => [(0, bt.mc)(tt), rt(tt, [`Mob ${tt} Spawn Egg`])])))
```

#### 4277. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34561` → after: `L35051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35051) · [Before (L34561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34561)

```diff
-       return Object.fromEntries(ae.w.map((ee => [(0, Re.lc)(ee), we(ee, [`${ee} Mob Spawner Block`])])))
+       return Object.fromEntries(At.t.map((tt => [(0, bt.pc)(tt), rt(tt, [`${tt} Mob Spawner Block`])])))
```

#### 4278. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34565` → after: `L35055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35055) · [Before (L34565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34565)

```diff
-       const je = ae.j.includes(ee);
+       const ht = At.e.includes(tt);
```

#### 4279. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34569` → after: `L35059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35059) · [Before (L34569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34569)

```diff
-         isDisabled: je ? re : void 0
+         isDisabled: ht ? et : void 0
```

#### 4280. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34573` → after: `L35063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35063) · [Before (L34573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34573)

```diff
-   41855: (ee, Qe, je) => {
+   42203: (tt, pt, ht) => {
```

#### 4281. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34577-L34578` → after: `L35067-L35068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35067-L35068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35067-L35068) · [Before (L34577-L34578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34577-L34578)

```diff
-       j: () => Pe,
-       l: () => pe
+       g: () => it,
+       j: () => ot
```

#### 4282. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34580-L34581` → after: `L35070-L35071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35070-L35071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35070-L35071) · [Before (L34580-L34581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34580-L34581)

```diff
-     var le = je(718),
-       Me = je(735);
+     var Lt = ht(709),
+       Rt = ht(723);
```

#### 4283. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34667` → after: `L35157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35157) · [Before (L34667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34667)

```diff
-         const Me = null !== (le = null === Qe || void 0 === Qe ? void 0 : Qe.rootName) && void 0 !== le ? le : ee.substring(0, je);
+         const Rt = null !== (Lt = null === pt || void 0 === pt ? void 0 : pt.rootName) && void 0 !== Lt ? Lt : tt.substring(0, ht);
```

#### 4284. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34669-L34670` → after: `L35159-L35160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35159-L35160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35159-L35160) · [Before (L34669-L34670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34669-L34670)

```diff
-           const le = Qe ? Qe.metaStr ? `|${Qe.metaStr}` : "" : ee.substring(je);
-           return `${Re[Me]}${le}`
+           const Lt = pt ? pt.metaStr ? `|${pt.metaStr}` : "" : tt.substring(ht);
+           return `${bt[Rt]}${Lt}`
```

#### 4285. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34684-L34688` → after: `L35174-L35178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35174-L35178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35174-L35178) · [Before (L34684-L34688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34684-L34688)

```diff
-     var Ke = je(40840),
-       ie = je(41861),
-       Ae = je(40605),
-       we = je(862),
-       fe = je(41679);
+     var mt = ht(41157),
+       Tt = ht(42209),
+       Ot = ht(40942),
+       rt = ht(864),
+       ft = ht(42006);
```

#### 4286. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34695` → after: `L35185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35185) · [Before (L34695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34695)

```diff
-       return (0, ie.e)(Ke.m[ee], Qe)
+       return (0, Tt.c)(mt.l[tt], pt)
```

#### 4287. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34699` → after: `L35189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35189) · [Before (L34699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34699)

```diff
-         this.xi = void 0, this.state = void 0, this.numSlots = void 0, this.items = void 0, this._selectedSlotI = 0, this.temporaryClone = null, this.updatesHeld = !1, this.heldUpdate = null, this.xi = ee, this.state = Qe, this.numSlots = je, this.items = new Array(this.numSlots) … [truncated]
+         this.FT = void 0, this.state = void 0, this.numSlots = void 0, this.items = void 0, this._selectedSlotI = 0, this.temporaryClone = null, this.updatesHeld = !1, this.heldUpdate = null, this.FT = tt, this.state = pt, this.numSlots = ht, this.items = new Array(this.numSlots) … [truncated]
```

#### 4288. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34714` → after: `L35204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35204) · [Before (L34714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34714)

```diff
-               name: null !== (le = Ke.m[ee]) && void 0 !== le && le.keepMetaInChest ? ee : this.xi.bloxd.getMetaInfo(ee).rootName,
+               name: null !== (Lt = mt.l[tt]) && void 0 !== Lt && Lt.keepMetaInChest ? tt : this.FT.bloxd.getMetaInfo(tt).rootName,
```

#### 4289. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34719` → after: `L35209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35209) · [Before (L34719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34719)

```diff
-         return (0, Me.x)(je)
+         return (0, Rt.B)(ht)
```

#### 4290. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34725` → after: `L35215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35215) · [Before (L34725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34725)

```diff
-           Me = je ? Ye : re,
+           Rt = ht ? Gt : et,
```

#### 4291. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34734-L34735` → after: `L35224-L35225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35224-L35225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35224-L35225) · [Before (L34734-L34735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34734-L34735)

```diff
-           ee.name = Me(ee.name, null === (Re = this.xi.bloxd.SK.metadatas[ee.name]) || void 0 === Re ? void 0 : Re.meta);
-           if (oe(ee, void 0 !== this.xi.bloxd.SK.metadatas[ee.name] && this.xi.bloxd.getItemTypeObj(ee.name).stackable), !this.checkItem(ee)) {
+           tt.name = Rt(tt.name, null === (bt = this.FT.bloxd.qm.metadatas[tt.name]) || void 0 === bt ? void 0 : bt.meta);
+           if (kt(tt, void 0 !== this.FT.bloxd.qm.metadatas[tt.name] && this.FT.bloxd.getItemTypeObj(tt.name).stackable), !this.checkItem(tt)) {
```

#### 4292. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34747` → after: `L35237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35237) · [Before (L34747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34747)

```diff
-             typeObj: this.xi.bloxd.getItemTypeObj(Qe)
+             typeObj: this.FT.bloxd.getItemTypeObj(pt)
```

#### 4293. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34757` → after: `L35247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35247) · [Before (L34757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34757)

```diff
-           inventory: new me(this.xi, ce(this.state.oV, null), 0),
+           inventory: new qt(this.FT, It(this.state.I5, null), 0),
```

#### 4294. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34760` → after: `L35250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35250) · [Before (L34760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34760)

```diff
-         ee.xi = this.xi, ee.state.oV = this.state.oV, ee.numSlots = this.numSlots, ee._selectedSlotI = this._selectedSlotI, ee.items.length = this.items.length, Qe.length > this.items.length && (Qe.length = this.items.length);
+         tt.FT = this.FT, tt.state.I5 = this.state.I5, tt.numSlots = this.numSlots, tt._selectedSlotI = this._selectedSlotI, tt.items.length = this.items.length, pt.length > this.items.length && (pt.length = this.items.length);
```

#### 4295. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34781-L34782` → after: `L35271-L35272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35271-L35272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35271-L35272) · [Before (L34781-L34782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34781-L34782)

```diff
-           if (ee.typeObj.stackable && (0 === ee.amount || null === ee.amount)) return console.error(new Error(`Stackable object ${ee.name} is being picked up with amount ${ee.amount}. Nothing will be added to inventory.`).stack), je;
-           if (ee.amount < 0) return console.error(new Error(`Found item with amount less than 0 ${ee.name} ${ee.amount}`).stack), je
+           if (tt.typeObj.stackable && (0 === tt.amount || null === tt.amount)) return console.error(new Error(`Stackable object ${tt.name} is being picked up with amount ${tt.amount}. Nothing will be added to inventory.`).stack), ht;
+           if (tt.amount < 0) return console.error(new Error(`Found item with amount less than 0 ${tt.name} ${tt.amount}`).stack), ht
```

#### 4296. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34791-L34793` → after: `L35281-L35283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35281-L35283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35281-L35283) · [Before (L34791-L34793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34791-L34793)

```diff
-             if (Qe && (0, Ae.b)(Qe, ee)) {
-               if (Qe.amount <= 0 || null === Qe.amount) return console.error(new Error(`Found item with different amount type to current item ${ee.name} ${Qe.name} ${ee.amount} ${Qe.amount}`).stack), je;
-               if (Qe.amount + Me <= we.h.maxItemStackSize) return Qe.amount += Me, this.update(!0), {
+             if (pt && (0, Ot.d)(pt, tt)) {
+               if (pt.amount <= 0 || null === pt.amount) return console.error(new Error(`Found item with different amount type to current item ${tt.name} ${pt.name} ${tt.amount} ${pt.amount}`).stack), ht;
+               if (pt.amount + Rt <= rt.e.maxItemStackSize) return pt.amount += Rt, this.update(!0), {
```

#### 4297. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34798-L34799` → after: `L35288-L35289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35288-L35289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35288-L35289) · [Before (L34798-L34799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34798-L34799)

```diff
-               if (Qe.amount < we.h.maxItemStackSize) {
-                 const ee = we.h.maxItemStackSize - Qe.amount;
+               if (pt.amount < rt.e.maxItemStackSize) {
+                 const tt = rt.e.maxItemStackSize - pt.amount;
```

#### 4298. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34807` → after: `L35297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35297) · [Before (L34807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34807)

```diff
-           const le = null === Me ? null : Math.min(Me, we.h.maxItemStackSize);
+           const Lt = null === Rt ? null : Math.min(Rt, rt.e.maxItemStackSize);
```

#### 4299. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34818` → after: `L35308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35308) · [Before (L34818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34818)

```diff
-           Me -= Math.min(Me, we.h.maxItemStackSize)
+           Rt -= Math.min(Rt, rt.e.maxItemStackSize)
```

#### 4300. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34831` → after: `L35321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35321) · [Before (L34831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34831)

```diff
-         return null !== this.items[ee] && (null === this.items[ee].amount ? this.items[ee] = null : (this.items[ee].amount <= 0 && console.error(new Error(`Found item with amount less than or equal to zero ${this.items[ee].name} ${this.items[ee].amount}`)), this.items[ee].amount  … [truncated]
+         return null !== this.items[tt] && (null === this.items[tt].amount ? this.items[tt] = null : (this.items[tt].amount <= 0 && console.error(new Error(`Found item with amount less than or equal to zero ${this.items[tt].name} ${this.items[tt].amount}`)), this.items[tt].amount  … [truncated]
```

#### 4301. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34860` → after: `L35350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35350) · [Before (L34860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34860)

```diff
-           const Me = this.xi.bloxd.getItemTypeObj(Qe);
+           const Rt = this.FT.bloxd.getItemTypeObj(pt);
```

#### 4302. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34900` → after: `L35390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35390) · [Before (L34900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34900)

```diff
-         this.state.selectedItem = this.items[this._selectedSlotI], le && (this.updatesHeld ? this.heldUpdate = this.heldUpdate || ee : null === (Qe = (je = this.state).onInventoryUpdate) || void 0 === Qe || Qe.call(je, ee))
+         this.state.selectedItem = this.items[this._selectedSlotI], Lt && (this.updatesHeld ? this.heldUpdate = this.heldUpdate || tt : null === (pt = (ht = this.state).onInventoryUpdate) || void 0 === pt || pt.call(ht, tt))
```

#### 4303. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34925` → after: `L35415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35415) · [Before (L34925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34925)

```diff
-               console.error(new Error(`Found item ${je.name} with amount ${je.amount}`).stack);
+               console.error(new Error(`Found item ${ht.name} with amount ${ht.amount}`).stack);
```

#### 4304. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34946-L34948` → after: `L35436-L35438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35436-L35438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35436-L35438) · [Before (L34946-L34948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34946-L34948)

```diff
-         if (!this.xi.bloxd.SK.metadatas[ee.name]) return console.warn(new Error(`Checked item with unknown/outdated name ${ee.name}`).stack), !1;
-         const Qe = this.xi.bloxd.getItemTypeObj(ee.name);
-         return Qe.stackable && null === ee.amount ? (console.error(new Error(`Checked stackable item ${ee.name} with null amount`).stack), !1) : Qe.stackable || null === ee.amount ? Qe.stackable && ee.amount <= 0 ? (console.error(new Error(`Checked stackable item ${ee.name} with  … [truncated]
+         if (!this.FT.bloxd.qm.metadatas[tt.name]) return console.warn(new Error(`Checked item with unknown/outdated name ${tt.name}`).stack), !1;
+         const pt = this.FT.bloxd.getItemTypeObj(tt.name);
+         return pt.stackable && null === tt.amount ? (console.error(new Error(`Checked stackable item ${tt.name} with null amount`).stack), !1) : pt.stackable || null === tt.amount ? pt.stackable && tt.amount <= 0 ? (console.error(new Error(`Checked stackable item ${tt.name} with  … [truncated]
```

#### 4305. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34963` → after: `L35453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35453) · [Before (L34963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34963)

```diff
-         oV: ee,
+         I5: tt,
```

#### 4306. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34971` → after: `L35461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35461) · [Before (L34971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34971)

```diff
-   42066: (ee, Qe, je) => {
+   42408: (tt, pt, ht) => {
```

#### 4307. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34973` → after: `L35463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35463) · [Before (L34973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34973)

```diff
-       e: () => oe
+       b: () => kt
```

#### 4308. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34975-L34981` → after: `L35465-L35471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35465-L35471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35465-L35471) · [Before (L34975-L34981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34975-L34981)

```diff
-     var le = je(718),
-       Me = je(862),
-       ae = je(42075),
-       Re = je(735),
-       ne = je(41855),
-       Ye = je(40605),
-       re = je(450);
+     var Lt = ht(709),
+       Rt = ht(864),
+       At = ht(42410),
+       bt = ht(723),
+       Ut = ht(42203),
+       Gt = ht(40942),
+       et = ht(432);
```

#### 4309. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34984` → after: `L35474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35474) · [Before (L34984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34984)

```diff
-         this.callbacks = je, this.xi = void 0, this.playerInventory = void 0, this.Ma = null, this.aa = null, this.Ra = null, this.inCreative = !1, this.chestsWithUpdatesHeld = null, this.xi = ee, this.playerInventory = Qe
+         this.callbacks = ht, this.FT = void 0, this.playerInventory = void 0, this.nt = null, this.vt = null, this.Zt = null, this.inCreative = !1, this.chestsWithUpdatesHeld = null, this.FT = tt, this.playerInventory = pt
```

#### 4310. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34988` → after: `L35478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35478) · [Before (L34988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34988)

```diff
-         this.loadOpenChestFromStr(ee, Me), this.chestOpenedWithExistingInventory(this.Ma, Qe, je, le)
+         this.loadOpenChestFromStr(tt, Rt), this.chestOpenedWithExistingInventory(this.nt, pt, ht, Lt)
```

#### 4311. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34991` → after: `L35481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35481) · [Before (L34991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34991)

```diff
-         this.Ma = ee, this.aa = Qe, this.Ra = je, this.holdChestUpdates()
+         this.nt = tt, this.vt = pt, this.Zt = ht, this.holdChestUpdates()
```

#### 4312. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34994` → after: `L35484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35484) · [Before (L34994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34994)

```diff
-         this.Ma = null, this.aa = null, this.Ra = null
+         this.nt = null, this.vt = null, this.Zt = null
```

#### 4313. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L34997` → after: `L35487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35487) · [Before (L34997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L34997)

```diff
-         this.playerInventory.loadFromString(Me), this.Ma ? this.Ma.loadFromString(ee) : this.chestOpened(ee, Qe, je, null, le)
+         this.playerInventory.loadFromString(Rt), this.nt ? this.nt.loadFromString(tt) : this.chestOpened(tt, pt, ht, null, Lt)
```

#### 4314. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35000` → after: `L35490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35490) · [Before (L35000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35000)

```diff
-         return !(ee >= this.playerInventory.numSlots && !this.Ma && !this.inCreative) && (ee < this.playerInventory.numSlots ? this.playerInventory.removeItem(ee, Qe) : this.Ma ? this.Ma.removeItem(ee - this.playerInventory.numSlots, Qe) : (console.assert(this.inCreative, "Must b … [truncated]
+         return !(tt >= this.playerInventory.numSlots && !this.nt && !this.inCreative) && (tt < this.playerInventory.numSlots ? this.playerInventory.removeItem(tt, pt) : this.nt ? this.nt.removeItem(tt - this.playerInventory.numSlots, pt) : (console.assert(this.inCreative, "Must b … [truncated]
```

#### 4315. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35003` → after: `L35493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35493) · [Before (L35003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35003)

```diff
-         if (!this.Ma && !this.inCreative && (ee >= this.playerInventory.numSlots || Qe >= this.playerInventory.numSlots)) return !1;
+         if (!this.nt && !this.inCreative && (tt >= this.playerInventory.numSlots || pt >= this.playerInventory.numSlots)) return !1;
```

#### 4316. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35008` → after: `L35498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35498) · [Before (L35008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35008)

```diff
-         if (ne && le && (0, re.Jb)(le.name) !== ne || Re && ae && (0, re.Jb)(ae.name) !== Re) return !1;
+         if (Ut && Lt && (0, et.Ib)(Lt.name) !== Ut || bt && At && (0, et.Ib)(At.name) !== bt) return !1;
```

#### 4317. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35010-L35011` → after: `L35500-L35501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35500-L35501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35500-L35501) · [Before (L35010-L35011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35010-L35011)

```diff
-           if ("Name Tag" === le.name && le.attributes.customAttributes.text && null === ae.amount && !Me.h.nonRenameableItems.includes(ae.name)) return this.xi.bloxd.renameItem(ae, le, je), this.setItemAtIdx(ee, ae), this.removeItem(Qe, 1), this.update(), !0;
-           if ("Name Tag" === ae.name && ae.attributes.customAttributes.text && null === le.amount && !Me.h.nonRenameableItems.includes(le.name)) return this.xi.bloxd.renameItem(le, ae, je), this.setItemAtIdx(Qe, le), this.removeItem(ee, 1), this.update(), !0
+           if ("Name Tag" === Lt.name && Lt.attributes.customAttributes.text && null === At.amount && !Rt.e.nonRenameableItems.includes(At.name)) return this.FT.bloxd.renameItem(At, Lt, ht), this.setItemAtIdx(tt, At), this.removeItem(pt, 1), this.update(), !0;
+           if ("Name Tag" === At.name && At.attributes.customAttributes.text && null === Lt.amount && !Rt.e.nonRenameableItems.includes(Lt.name)) return this.FT.bloxd.renameItem(Lt, At, ht), this.setItemAtIdx(pt, Lt), this.removeItem(tt, 1), this.update(), !0
```

#### 4318. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35016` → after: `L35506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35506) · [Before (L35016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35016)

```diff
-         return this.inCreative && !this.Ma && ee >= this.playerInventory.numSlots
+         return this.inCreative && !this.nt && tt >= this.playerInventory.numSlots
```

#### 4319. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35019` → after: `L35509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35509) · [Before (L35019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35019)

```diff
-         if (!this.Ma && !this.inCreative && (ee >= this.playerInventory.numSlots || Qe >= this.playerInventory.numSlots)) return !1;
+         if (!this.nt && !this.inCreative && (tt >= this.playerInventory.numSlots || pt >= this.playerInventory.numSlots)) return !1;
```

#### 4320. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35024` → after: `L35514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35514) · [Before (L35024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35024)

```diff
-         if (ae && (!(0, Ye.b)(le, ae) || ae.amount + je > Me.h.maxItemStackSize)) return !1;
+         if (At && (!(0, Gt.d)(Lt, At) || At.amount + ht > Rt.e.maxItemStackSize)) return !1;
```

#### 4321. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35026` → after: `L35516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35516) · [Before (L35026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35026)

```diff
-         if (le.amount <= 0) return console.error(new Error(`movePosWithAmt found item ${le.name} with amount ${le.amount}`).stack), !1;
+         if (Lt.amount <= 0) return console.error(new Error(`movePosWithAmt found item ${Lt.name} with amount ${Lt.amount}`).stack), !1;
```

#### 4322. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35029` → after: `L35519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35519) · [Before (L35029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35029)

```diff
-         if (Re && (0, re.Jb)(le.name) !== Re) return !1;
+         if (bt && (0, et.Ib)(Lt.name) !== bt) return !1;
```

#### 4323. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35042` → after: `L35532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35532) · [Before (L35042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35042)

```diff
-         if (null !== Re.amount && Re.amount <= 0) return console.error(new Error(`moveItemIntoIdxs found item ${Re.name} with amount ${Re.amount}`).stack), ae;
+         if (null !== bt.amount && bt.amount <= 0) return console.error(new Error(`moveItemIntoIdxs found item ${bt.name} with amount ${bt.amount}`).stack), At;
```

#### 4324. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35050` → after: `L35540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35540) · [Before (L35050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35050)

```diff
-             if (ee && (0, Ye.b)(ee, Re)) {
+             if (tt && (0, Gt.d)(tt, bt)) {
```

#### 4325. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35052` → after: `L35542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35542) · [Before (L35052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35052)

```diff
-                 console.error(new Error(`moveItemIntoIdxs found item ${ee.name} with amount ${ee.amount}`).stack);
+                 console.error(new Error(`moveItemIntoIdxs found item ${tt.name} with amount ${tt.amount}`).stack);
```

#### 4326. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35056` → after: `L35546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35546) · [Before (L35056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35056)

```diff
-               if (ee.amount + oe <= Me.h.maxItemStackSize) return ee.amount += oe, Re.amount -= oe, Re.amount <= 0 && (this.setItemAtIdx(je, null), Re.amount < 0 && !(this.inCreative && !this.Ma && je >= this.playerInventory.numSlots) && console.error(new Error("Moved too much it … [truncated]
+               if (tt.amount + kt <= Rt.e.maxItemStackSize) return tt.amount += kt, bt.amount -= kt, bt.amount <= 0 && (this.setItemAtIdx(ht, null), bt.amount < 0 && !(this.inCreative && !this.nt && ht >= this.playerInventory.numSlots) && console.error(new Error("Moved too much it … [truncated]
```

#### 4327. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35060-L35061` → after: `L35550-L35551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35550-L35551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35550-L35551) · [Before (L35060-L35061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35060-L35061)

```diff
-               if (ee.amount < Me.h.maxItemStackSize) {
-                 const Qe = Me.h.maxItemStackSize - ee.amount;
+               if (tt.amount < Rt.e.maxItemStackSize) {
+                 const pt = Rt.e.maxItemStackSize - tt.amount;
```

#### 4328. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35074` → after: `L35564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35564) · [Before (L35074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35074)

```diff
-           }), Re.amount -= oe, Re.amount <= 0 && (this.setItemAtIdx(je, null), Re.amount < 0 && !(this.inCreative && !this.Ma && je >= this.playerInventory.numSlots) && console.error(new Error(`Moved too much item: tried to move ${oe} ${Re.name} from slot ${je} that had ${ee} ${R … [truncated]
+           }), bt.amount -= kt, bt.amount <= 0 && (this.setItemAtIdx(ht, null), bt.amount < 0 && !(this.inCreative && !this.nt && ht >= this.playerInventory.numSlots) && console.error(new Error(`Moved too much item: tried to move ${kt} ${bt.name} from slot ${ht} that had ${tt} ${b … [truncated]
```

#### 4329. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35079` → after: `L35569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35569) · [Before (L35079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35079)

```diff
-         return this.update(), null === re ? ae : {
+         return this.update(), null === et ? At : {
```

#### 4330. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35085` → after: `L35575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35575) · [Before (L35085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35085)

```diff
-         const je = this.playerInventory.numSlots + (this.Ma ? this.Ma.numSlots : 0);
+         const ht = this.playerInventory.numSlots + (this.nt ? this.nt.numSlots : 0);
```

#### 4331. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35092` → after: `L35582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35582) · [Before (L35092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35092)

```diff
-           if (this.Ma) this.Ma.setItemSlot(ee - this.playerInventory.numSlots, Qe, je, Me);
+           if (this.nt) this.nt.setItemSlot(tt - this.playerInventory.numSlots, pt, ht, Rt);
```

#### 4332. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35096` → after: `L35586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35586) · [Before (L35096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35096)

```diff
-           if ("Air" !== Qe && (0, re.Jb)(Qe) !== le.d[ae]) throw new Error(`Attempting to put invalid item ${Qe} ${je} ${Me} \t\t\t\t\tinto armour inven slot idx ${ee}`);
+           if ("Air" !== pt && (0, et.Ib)(pt) !== Lt.d[At]) throw new Error(`Attempting to put invalid item ${pt} ${ht} ${Rt} \t\t\t\t\tinto armour inven slot idx ${tt}`);
```

#### 4333. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35102-L35103` → after: `L35592-L35593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35592-L35593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35592-L35593) · [Before (L35102-L35103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35102-L35103)

```diff
-         if (Qe && null !== Qe.amount && (Qe.amount < 0 || Qe.amount > Me.h.maxItemStackSize) && (console.error(new Error(`Tried to setItemAtIdx ${ee} with invalid amount ${Qe.amount}. Slot will be set to null instead`).stack), Qe = null), ee >= this.playerInventory.numSlots) {
-           if (this.Ma) this.Ma.items[ee - this.playerInventory.numSlots] = Qe;
+         if (pt && null !== pt.amount && (pt.amount < 0 || pt.amount > Rt.e.maxItemStackSize) && (console.error(new Error(`Tried to setItemAtIdx ${tt} with invalid amount ${pt.amount}. Slot will be set to null instead`).stack), pt = null), tt >= this.playerInventory.numSlots) {
+           if (this.nt) this.nt.items[tt - this.playerInventory.numSlots] = pt;
```

#### 4334. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35108` → after: `L35598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35598) · [Before (L35108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35108)

```diff
-           if (Qe && (0, re.Jb)(Qe.name) !== le.d[Me]) throw new Error(`Attempting to put invalid item ${null===(je=Qe)||void 0===je?void 0:je.name} ${null===(ae=Qe)||void 0===ae?void 0:ae.amount} ${JSON.stringify(null!==(Re=null===(ne=Qe)||void 0===ne?void 0:ne.attributes)&&void  … [truncated]
+           if (pt && (0, et.Ib)(pt.name) !== Lt.d[Rt]) throw new Error(`Attempting to put invalid item ${null===(ht=pt)||void 0===ht?void 0:ht.name} ${null===(At=pt)||void 0===At?void 0:At.amount} ${JSON.stringify(null!==(bt=null===(Ut=pt)||void 0===Ut?void 0:Ut.attributes)&&void  … [truncated]
```

#### 4335. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35114` → after: `L35604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35604) · [Before (L35114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35114)

```diff
-           if (this.Ma) return this.Ma.items[ee - this.playerInventory.numSlots];
+           if (this.nt) return this.nt.items[tt - this.playerInventory.numSlots];
```

#### 4336. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35116-L35118` → after: `L35606-L35608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35606-L35608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35606-L35608) · [Before (L35116-L35118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35116-L35118)

```diff
-             const Qe = ae.b[ee - this.playerInventory.numSlots],
-               je = this.xi.bloxd.getItemTypeObj(Qe);
-             if (!je) throw new Error(`item ${Qe} defined in creativeItems but not elsewhere`);
+             const pt = At.d[tt - this.playerInventory.numSlots],
+               ht = this.FT.bloxd.getItemTypeObj(pt);
+             if (!ht) throw new Error(`item ${pt} defined in creativeItems but not elsewhere`);
```

#### 4337. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35122` → after: `L35612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35612) · [Before (L35122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35122)

```diff
-               attributes: (0, ne.j)(Qe),
+               attributes: (0, Ut.g)(pt),
```

#### 4338. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35126` → after: `L35616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35616) · [Before (L35126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35126)

```diff
-           return this.xi.xf(`Attempting to get item in high idx ${ee} when not in chest or creative`, new Error(`Attempting to get item in high idx ${ee} when not in chest or creative`)), null
+           return this.FT.yf(`Attempting to get item in high idx ${tt} when not in chest or creative`, new Error(`Attempting to get item in high idx ${tt} when not in chest or creative`)), null
```

#### 4339. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35131` → after: `L35621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35621) · [Before (L35131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35131)

```diff
-         const Qe = ee - Re.n + le.d.length;
+         const pt = tt - bt.r + Lt.d.length;
```

#### 4340. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35136` → after: `L35626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35626) · [Before (L35136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35136)

```diff
-         this.playerInventory.update(!0), null === (ee = this.Ma) || void 0 === ee || ee.update(!0)
+         this.playerInventory.update(!0), null === (tt = this.nt) || void 0 === tt || tt.update(!0)
```

#### 4341. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35149` → after: `L35639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35639) · [Before (L35149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35149)

```diff
-         this.Ma && this.chestsWithUpdatesHeld && !this.chestsWithUpdatesHeld.has(this.Ma) && (this.Ma.holdUpdates(), this.chestsWithUpdatesHeld.add(this.Ma))
+         this.nt && this.chestsWithUpdatesHeld && !this.chestsWithUpdatesHeld.has(this.nt) && (this.nt.holdUpdates(), this.chestsWithUpdatesHeld.add(this.nt))
```

#### 4342. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35153-L35157` → after: `L35643-L35647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35643-L35647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35643-L35647) · [Before (L35153-L35157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35153-L35157)

```diff
-           la: this.playerInventory.stringify(),
-           Ma: this.Ma ? this.Ma.stringify() : null,
-           aa: this.aa,
-           Ra: JSON.stringify(this.Ra),
-           na: this.Ma ? this.Ma.numSlots : null
+           Ft: this.playerInventory.stringify(),
+           nt: this.nt ? this.nt.stringify() : null,
+           vt: this.vt,
+           Zt: JSON.stringify(this.Zt),
+           yt: this.nt ? this.nt.numSlots : null
```

#### 4343. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35162-L35166` → after: `L35652-L35656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35652-L35656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35652-L35656) · [Before (L35162-L35166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35162-L35166)

```diff
-           la: Qe,
-           Ma: je,
-           aa: le,
-           Ra: Me,
-           na: ae
+           Ft: pt,
+           nt: ht,
+           vt: Lt,
+           Zt: Rt,
+           yt: At
```

#### 4344. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35168` → after: `L35658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35658) · [Before (L35168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35168)

```diff
-         this.playerInventory.loadFromString(Qe), je ? (this.loadOpenChestFromStr(je, null !== ae && void 0 !== ae ? ae : Re.k), this.aa = le || null, this.Ra = JSON.parse(Me) || null) : (this.Ma = null, this.aa = null, this.Ra = null)
+         this.playerInventory.loadFromString(pt), ht ? (this.loadOpenChestFromStr(ht, null !== At && void 0 !== At ? At : bt.k), this.vt = Lt || null, this.Zt = JSON.parse(Rt) || null) : (this.nt = null, this.vt = null, this.Zt = null)
```

#### 4345. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35172` → after: `L35662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35662) · [Before (L35172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35172)

```diff
-         return this.Ma = (0, ne.l)(this.xi, this.playerInventory.state.oV, (ee => {
+         return this.nt = (0, Ut.j)(this.FT, this.playerInventory.state.I5, (tt => {
```

#### 4346. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35175` → after: `L35665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35665) · [Before (L35175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35175)

```diff
-         }), Qe), this.holdChestUpdates(), this.Ma.loadFromString(ee), this.Ma
+         }), pt), this.holdChestUpdates(), this.nt.loadFromString(tt), this.nt
```

#### 4347. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35179` → after: `L35669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35669) · [Before (L35179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35179)

```diff
-   40609: (ee, Qe, je) => {
+   40945: (tt, pt, ht) => {
```

#### 4348. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35181` → after: `L35671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35671) · [Before (L35181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35181)

```diff
-       d: () => ae
+       c: () => At
```

#### 4349. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35183` → after: `L35673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35673) · [Before (L35183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35183)

```diff
-     var le = je(151);
+     var Lt = ht(131);
```

#### 4350. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35187` → after: `L35677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35677) · [Before (L35187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35187)

```diff
-       return (0, le.c)(Me, ee)
+       return (0, Lt.b)(Rt, tt)
```

#### 4351. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35190` → after: `L35680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35680) · [Before (L35190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35190)

```diff
-   42342: (ee, Qe, je) => {
+   42672: (tt, pt, ht) => {
```

#### 4352. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35192` → after: `L35682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35682) · [Before (L35192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35192)

```diff
-       d: () => Ne,
+       e: () => Kt,
```

#### 4353. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35194-L35198` → after: `L35684-L35688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35684-L35688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35684-L35688) · [Before (L35194-L35198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35194-L35198)

```diff
-       i: () => Ae,
-       j: () => oe,
-       m: () => ie,
-       o: () => Ke,
-       s: () => Re
+       h: () => Ot,
+       l: () => kt,
+       p: () => Tt,
+       t: () => mt,
+       w: () => bt
```

#### 4354. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35200-L35202` → after: `L35690-L35692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35690-L35692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35690-L35692) · [Before (L35200-L35202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35200-L35202)

```diff
-     var le = je(2311),
-       Me = je(5345),
-       ae = je(2913);
+     var Lt = ht(2345),
+       Rt = ht(5584),
+       At = ht(2945);
```

#### 4355. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35205` → after: `L35695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35695) · [Before (L35205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35205)

```diff
-       Ye = (0, le.l)(20),
+       Gt = (0, Lt.f)(20),
```

#### 4356. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35211-L35215` → after: `L35701-L35705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35701-L35705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35701-L35705) · [Before (L35211-L35215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35211-L35215)

```diff
-       oe = (0, le.l)(40),
-       Ke = (0, le.l)(0),
-       ie = (0, le.l)(20),
-       Ae = (0, le.l)(35),
-       we = (0, le.l)(40),
+       kt = (0, Lt.f)(40),
+       mt = (0, Lt.f)(0),
+       Tt = (0, Lt.f)(20),
+       Ot = (0, Lt.f)(35),
+       rt = (0, Lt.f)(40),
```

#### 4357. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35218-L35219` → after: `L35708-L35709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35708-L35709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35708-L35709) · [Before (L35218-L35219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35218-L35219)

```diff
-         numTexturesInAtlas: Me.d,
-         textureOffsets: ae.d,
+         numTexturesInAtlas: Rt.c,
+         textureOffsets: At.b,
```

#### 4358. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35418` → after: `L35908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35908) · [Before (L35418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35418)

```diff
-               softTolerance: (0, le.l)(60),
+               softTolerance: (0, Lt.f)(60),
```

#### 4359. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35434` → after: `L35924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35924) · [Before (L35434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35434)

```diff
-               softTolerance: (0, le.l)(60),
+               softTolerance: (0, Lt.f)(60),
```

#### 4360. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35449` → after: `L35939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R35939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L35939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L35939) · [Before (L35449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35449)

```diff
-               softTolerance: (0, le.l)(60),
+               softTolerance: (0, Lt.f)(60),
```

#### 4361. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35679` → after: `L36169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36169) · [Before (L35679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35679)

```diff
-               softTolerance: (0, le.l)(60),
+               softTolerance: (0, Lt.f)(60),
```

#### 4362. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35754` → after: `L36244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36244) · [Before (L35754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35754)

```diff
-             softTolerance: (0, le.l)(60),
+             softTolerance: (0, Lt.f)(60),
```

#### 4363. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35759` → after: `L36249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36249) · [Before (L35759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35759)

```diff
-             softTolerance: (0, le.l)(60),
+             softTolerance: (0, Lt.f)(60),
```

#### 4364. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35895` → after: `L36385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36385) · [Before (L35895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35895)

```diff
-   42347: (ee, Qe, je) => {
+   42676: (tt, pt, ht) => {
```

#### 4365. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35900-L35901` → after: `L36390-L36391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36390-L36391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36390-L36391) · [Before (L35900-L35901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35900-L35901)

```diff
-     var le = je(862),
-       Me = je(41491);
+     var Lt = ht(864),
+       Rt = ht(41846);
```

#### 4366. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35915-L35916` → after: `L36405-L36406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36405-L36406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36405-L36406) · [Before (L35915-L35916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35915-L35916)

```diff
-         RK: .5,
-         xMe: !1
+         He: .5,
+         JRt: !1
```

#### 4367. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35929-L35930` → after: `L36419-L36420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36419-L36420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36419-L36420) · [Before (L35929-L35930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35929-L35930)

```diff
-         RK: .5,
-         xMe: !1
+         He: .5,
+         JRt: !1
```

#### 4368. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35934-L35935` → after: `L36424-L36425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36424-L36425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36424-L36425) · [Before (L35934-L35935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35934-L35935)

```diff
-           width: le.h.SP,
-           height: le.h.hP
+           width: Lt.e.Bi,
+           height: Lt.e.Di
```

#### 4369. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35938-L35939` → after: `L36428-L36429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36428-L36429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36428-L36429) · [Before (L35938-L35939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35938-L35939)

```diff
-           width: le.h.SP + .4,
-           height: le.h.hP + .6
+           width: Lt.e.Bi + .4,
+           height: Lt.e.Di + .6
```

#### 4370. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35941-L35944` → after: `L36431-L36434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36431-L36434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36431-L36434) · [Before (L35941-L35944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35941-L35944)

```diff
-         eyeHeight: le.h.hP * le.h.playerEyeToHeightRatio,
-         rideHeight: le.h.hP - .3,
-         RK: .5,
-         xMe: !1
+         eyeHeight: Lt.e.Di * Lt.e.playerEyeToHeightRatio,
+         rideHeight: Lt.e.Di - .3,
+         He: .5,
+         JRt: !1
```

#### 4371. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35957-L35958` → after: `L36447-L36448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36447-L36448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36447-L36448) · [Before (L35957-L35958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35957-L35958)

```diff
-         RK: .5,
-         xMe: !1
+         He: .5,
+         JRt: !1
```

#### 4372. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35971-L35972` → after: `L36461-L36462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36461-L36462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36461-L36462) · [Before (L35971-L35972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35971-L35972)

```diff
-         RK: .5,
-         xMe: !1
+         He: .5,
+         JRt: !1
```

#### 4373. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35985-L35986` → after: `L36475-L36476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36475-L36476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36475-L36476) · [Before (L35985-L35986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35985-L35986)

```diff
-         RK: .5,
-         xMe: !1
+         He: .5,
+         JRt: !1
```

#### 4374. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L35999-L36000` → after: `L36489-L36490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36489-L36490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36489-L36490) · [Before (L35999-L36000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L35999-L36000)

```diff
-         RK: .5,
-         xMe: !1
+         He: .5,
+         JRt: !1
```

#### 4375. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36006-L36007` → after: `L36496-L36497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36496-L36497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36496-L36497) · [Before (L36006-L36007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36006-L36007)

```diff
-             width: le.h.SP,
-             height: le.h.hP
+             width: Lt.e.Bi,
+             height: Lt.e.Di
```

#### 4376. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36010-L36011` → after: `L36500-L36501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36500-L36501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36500-L36501) · [Before (L36010-L36011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36010-L36011)

```diff
-             width: le.h.SP + .4,
-             height: le.h.hP + .6
+             width: Lt.e.Bi + .4,
+             height: Lt.e.Di + .6
```

#### 4377. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36013-L36016` → after: `L36503-L36506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36503-L36506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36503-L36506) · [Before (L36013-L36016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36013-L36016)

```diff
-           eyeHeight: le.h.hP * le.h.playerEyeToHeightRatio,
-           rideHeight: le.h.hP - .1,
-           RK: Me.e.RK,
-           xMe: !0
+           eyeHeight: Lt.e.Di * Lt.e.playerEyeToHeightRatio,
+           rideHeight: Lt.e.Di - .1,
+           He: Rt.f.He,
+           JRt: !0
```

#### 4378. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36032-L36033` → after: `L36522-L36523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36522-L36523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36522-L36523) · [Before (L36032-L36033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36032-L36033)

```diff
-           RK: .5,
-           xMe: !1
+           He: .5,
+           JRt: !1
```

#### 4379. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36046-L36047` → after: `L36536-L36537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36536-L36537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36536-L36537) · [Before (L36046-L36047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36046-L36047)

```diff
-           RK: .5,
-           xMe: !1
+           He: .5,
+           JRt: !1
```

#### 4380. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36060-L36061` → after: `L36550-L36551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36550-L36551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36550-L36551) · [Before (L36060-L36061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36060-L36061)

```diff
-           RK: .5,
-           xMe: !1
+           He: .5,
+           JRt: !1
```

#### 4381. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36074-L36075` → after: `L36564-L36565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36564-L36565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36564-L36565) · [Before (L36074-L36075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36074-L36075)

```diff
-           RK: .5,
-           xMe: !1
+           He: .5,
+           JRt: !1
```

#### 4382. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36089-L36090` → after: `L36579-L36580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36579-L36580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36579-L36580) · [Before (L36089-L36090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36089-L36090)

```diff
-           RK: .5,
-           xMe: !1
+           He: .5,
+           JRt: !1
```

#### 4383. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36103-L36104` → after: `L36593-L36594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36593-L36594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36593-L36594) · [Before (L36103-L36104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36103-L36104)

```diff
-           RK: .5,
-           xMe: !1
+           He: .5,
+           JRt: !1
```

#### 4384. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36120-L36121` → after: `L36610-L36611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36610-L36611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36610-L36611) · [Before (L36120-L36121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36120-L36121)

```diff
-             width: le.h.SP,
-             height: le.h.hP
+             width: Lt.e.Bi,
+             height: Lt.e.Di
```

#### 4385. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36124` → after: `L36614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36614) · [Before (L36124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36124)

```diff
-             width: le.h.SP + .4,
+             width: Lt.e.Bi + .4,
```

#### 4386. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36129-L36130` → after: `L36619-L36620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36619-L36620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36619-L36620) · [Before (L36129-L36130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36129-L36130)

```diff
-           RK: .5,
-           xMe: !1
+           He: .5,
+           JRt: !1
```

#### 4387. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36145-L36146` → after: `L36635-L36636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36635-L36636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36635-L36636) · [Before (L36145-L36146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36145-L36146)

```diff
-           RK: .5,
-           xMe: !1
+           He: .5,
+           JRt: !1
```

#### 4388. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36160-L36161` → after: `L36650-L36651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36650-L36651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36650-L36651) · [Before (L36160-L36161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36160-L36161)

```diff
-           RK: .5,
-           xMe: !1
+           He: .5,
+           JRt: !1
```

#### 4389. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36175-L36176` → after: `L36665-L36666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36665-L36666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36665-L36666) · [Before (L36175-L36176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36175-L36176)

```diff
-           RK: .5,
-           xMe: !1
+           He: .5,
+           JRt: !1
```

#### 4390. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36196-L36197` → after: `L36686-L36687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36686-L36687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36686-L36687) · [Before (L36196-L36197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36196-L36197)

```diff
-           RK: .5,
-           xMe: !1
+           He: .5,
+           JRt: !1
```

#### 4391. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36211-L36212` → after: `L36701-L36702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36701-L36702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36701-L36702) · [Before (L36211-L36212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36211-L36212)

```diff
-           RK: .5,
-           xMe: !1
+           He: .5,
+           JRt: !1
```

#### 4392. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36225-L36226` → after: `L36715-L36716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36715-L36716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36715-L36716) · [Before (L36225-L36226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36225-L36226)

```diff
-           RK: .5,
-           xMe: !1
+           He: .5,
+           JRt: !1
```

#### 4393. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36230-L36231` → after: `L36720-L36721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36720-L36721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36720-L36721) · [Before (L36230-L36231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36230-L36231)

```diff
-             width: le.h.SP,
-             height: le.h.hP
+             width: Lt.e.Bi,
+             height: Lt.e.Di
```

#### 4394. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36234-L36235` → after: `L36724-L36725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36724-L36725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36724-L36725) · [Before (L36234-L36235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36234-L36235)

```diff
-             width: le.h.SP + .4,
-             height: le.h.hP + .6
+             width: Lt.e.Bi + .4,
+             height: Lt.e.Di + .6
```

#### 4395. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36237-L36240` → after: `L36727-L36730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36727-L36730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36727-L36730) · [Before (L36237-L36240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36237-L36240)

```diff
-           eyeHeight: le.h.hP * le.h.playerEyeToHeightRatio,
-           rideHeight: le.h.hP - .1,
-           RK: .5,
-           xMe: !1
+           eyeHeight: Lt.e.Di * Lt.e.playerEyeToHeightRatio,
+           rideHeight: Lt.e.Di - .1,
+           He: .5,
+           JRt: !1
```

#### 4396. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36253-L36254` → after: `L36743-L36744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36743-L36744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36743-L36744) · [Before (L36253-L36254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36253-L36254)

```diff
-           RK: .5,
-           xMe: !1
+           He: .5,
+           JRt: !1
```

#### 4397. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36258-L36259` → after: `L36748-L36749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36748-L36749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36748-L36749) · [Before (L36258-L36259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36258-L36259)

```diff
-             width: le.h.SP,
-             height: le.h.hP
+             width: Lt.e.Bi,
+             height: Lt.e.Di
```

#### 4398. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36262-L36263` → after: `L36752-L36753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36752-L36753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36752-L36753) · [Before (L36262-L36263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36262-L36263)

```diff
-             width: le.h.SP + .4,
-             height: le.h.hP + .6
+             width: Lt.e.Bi + .4,
+             height: Lt.e.Di + .6
```

#### 4399. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36265-L36268` → after: `L36755-L36758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36755-L36758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36755-L36758) · [Before (L36265-L36268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36265-L36268)

```diff
-           eyeHeight: le.h.hP * le.h.playerEyeToHeightRatio,
-           rideHeight: le.h.hP - .1,
-           RK: .5,
-           xMe: !1
+           eyeHeight: Lt.e.Di * Lt.e.playerEyeToHeightRatio,
+           rideHeight: Lt.e.Di - .1,
+           He: .5,
+           JRt: !1
```

#### 4400. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36281-L36282` → after: `L36771-L36772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36771-L36772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36771-L36772) · [Before (L36281-L36282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36281-L36282)

```diff
-           RK: .5,
-           xMe: !1
+           He: .5,
+           JRt: !1
```

#### 4401. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36295-L36296` → after: `L36785-L36786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36785-L36786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36785-L36786) · [Before (L36295-L36296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36295-L36296)

```diff
-           RK: .5,
-           xMe: !1
+           He: .5,
+           JRt: !1
```

#### 4402. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36309-L36310` → after: `L36799-L36800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36799-L36800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36799-L36800) · [Before (L36309-L36310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36309-L36310)

```diff
-           RK: .5,
-           xMe: !1
+           He: .5,
+           JRt: !1
```

#### 4403. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36323-L36324` → after: `L36813-L36814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36813-L36814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36813-L36814) · [Before (L36323-L36324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36323-L36324)

```diff
-           RK: .5,
-           xMe: !1
+           He: .5,
+           JRt: !1
```

#### 4404. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36337-L36338` → after: `L36827-L36828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36827-L36828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36827-L36828) · [Before (L36337-L36338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36337-L36338)

```diff
-           RK: .5,
-           xMe: !1
+           He: .5,
+           JRt: !1
```

#### 4405. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36351-L36352` → after: `L36841-L36842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36841-L36842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36841-L36842) · [Before (L36351-L36352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36351-L36352)

```diff
-           RK: .5,
-           xMe: !1
+           He: .5,
+           JRt: !1
```

#### 4406. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36365-L36366` → after: `L36855-L36856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36855-L36856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36855-L36856) · [Before (L36365-L36366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36365-L36366)

```diff
-           RK: .5,
-           xMe: !1
+           He: .5,
+           JRt: !1
```

#### 4407. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36379-L36380` → after: `L36869-L36870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36869-L36870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36869-L36870) · [Before (L36379-L36380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36379-L36380)

```diff
-           RK: .5,
-           xMe: !1
+           He: .5,
+           JRt: !1
```

#### 4408. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36402-L36403` → after: `L36892-L36893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36892-L36893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36892-L36893) · [Before (L36402-L36403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36402-L36403)

```diff
-           RK: .5,
-           xMe: !1
+           He: .5,
+           JRt: !1
```

#### 4409. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36416-L36417` → after: `L36906-L36907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36906-L36907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36906-L36907) · [Before (L36416-L36417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36416-L36417)

```diff
-           RK: .5,
-           xMe: !1
+           He: .5,
+           JRt: !1
```

#### 4410. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36430-L36431` → after: `L36920-L36921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36920-L36921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36920-L36921) · [Before (L36430-L36431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36430-L36431)

```diff
-           RK: .5,
-           xMe: !1
+           He: .5,
+           JRt: !1
```

#### 4411. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36444-L36445` → after: `L36934-L36935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36934-L36935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36934-L36935) · [Before (L36444-L36445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36444-L36445)

```diff
-           RK: .5,
-           xMe: !1
+           He: .5,
+           JRt: !1
```

#### 4412. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36458-L36459` → after: `L36948-L36949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36948-L36949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36948-L36949) · [Before (L36458-L36459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36458-L36459)

```diff
-           RK: .5,
-           xMe: !1
+           He: .5,
+           JRt: !1
```

#### 4413. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36473-L36474` → after: `L36963-L36964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36963-L36964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36963-L36964) · [Before (L36473-L36474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36473-L36474)

```diff
-           RK: .5,
-           xMe: !1
+           He: .5,
+           JRt: !1
```

#### 4414. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36496-L36497` → after: `L36986-L36987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36986-L36987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36986-L36987) · [Before (L36496-L36497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36496-L36497)

```diff
-           RK: .5,
-           xMe: !1
+           He: .5,
+           JRt: !1
```

#### 4415. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36505` → after: `L36995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36995) · [Before (L36505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36505)

```diff
-   40992: (ee, Qe, je) => {
+   41299: (tt, pt, ht) => {
```

#### 4416. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36507` → after: `L36997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R36997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L36997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L36997) · [Before (L36507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36507)

```diff
-       d: () => Me
+       b: () => Rt
```

#### 4417. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36531` → after: `L37021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R37021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L37021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L37021) · [Before (L36531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36531)

```diff
-       return null !== (Qe = Re[ee]) && void 0 !== Qe ? Qe : null
+       return null !== (pt = bt[tt]) && void 0 !== pt ? pt : null
```

#### 4418. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36603` → after: `L37093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R37093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L37093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L37093) · [Before (L36603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36603)

```diff
-   42338: (ee, Qe, je) => {
+   42670: (tt, pt, ht) => {
```

#### 4419. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L36605` → after: `L37095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R37095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L37095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L37095) · [Before (L36605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L36605)

```diff
-       c: () => Me
+       e: () => Rt
```

#### 4420. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L37391` → after: `L37881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R37881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L37881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L37881) · [Before (L37391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L37391)

```diff
-   42005: (ee, Qe, je) => {
+   42340: (tt, pt, ht) => {
```

#### 4421. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L37393` → after: `L37883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R37883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L37883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L37883) · [Before (L37393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L37393)

```diff
-       c: () => le
+       e: () => Lt
```

#### 4422. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L37397` → after: `L37887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R37887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L37887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L37887) · [Before (L37397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L37397)

```diff
-   41508: (ee, Qe, je) => {
+   41862: (tt, pt, ht) => {
```

#### 4423. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L37400-L37401` → after: `L37890-L37891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R37890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L37890-L37891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L37890-L37891) · [Before (L37400-L37401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L37400-L37401)

```diff
-       f: () => Ve,
-       j: () => He
+       g: () => Et,
+       h: () => Zt
```

#### 4424. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L37403-L37407` → after: `L37893-L37897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R37893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L37893-L37897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L37893-L37897) · [Before (L37403-L37407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L37403-L37407)

```diff
-     var le = je(862),
-       Me = je(11649),
-       ae = je(11662),
-       Re = je(41513),
-       ne = je(450);
+     var Lt = ht(864),
+       Rt = ht(11932),
+       At = ht(11959),
+       bt = ht(41868),
+       Ut = ht(432);
```

#### 4425. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L37411` → after: `L37901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R37901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L37901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L37901) · [Before (L37411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L37411)

```diff
-       return (0, Re.f)((le => {
+       return (0, bt.l)((Lt => {
```

#### 4426. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L37414` → after: `L37904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R37904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L37904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L37904) · [Before (L37414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L37414)

```diff
-         return le === ae.qL.k_(ae.TE) ? function(ee, Qe) {
+         return Lt === At.fC.btt(At.LJ) ? function(tt, pt) {
```

#### 4427. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L37418` → after: `L37908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R37908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L37908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L37908) · [Before (L37418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L37418)

```diff
-             if (!ee.mee(Qe[0], Qe[1], Qe[2])) return !0
+             if (!tt.utt(pt[0], pt[1], pt[2])) return !0
```

#### 4428. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L37421` → after: `L37911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R37911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L37911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L37911) · [Before (L37421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L37421)

```diff
-         }(Me, le) : (je[0] = Math.floor((le.yi.base[0] + le.yi.max[0]) / 2), je[1] = Math.floor(le.yi.base[1]), je[2] = Math.floor((le.yi.base[2] + le.yi.max[2]) / 2), Me.NQe(je, je), !Me.mee(je[0], je[1], je[2]))
+         }(Rt, Lt) : (ht[0] = Math.floor((Lt.lT.base[0] + Lt.lT.max[0]) / 2), ht[1] = Math.floor(Lt.lT.base[1]), ht[2] = Math.floor((Lt.lT.base[2] + Lt.lT.max[2]) / 2), Rt.Bpt(ht, ht), !Rt.utt(ht[0], ht[1], ht[2]))
```
