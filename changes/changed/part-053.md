# Changed — Bundle Modifications Report (Part 053 / 145)

- **Updated at**: `2026-12-18T04:27 JST`
- **Part**: `53 / 145` (**436** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 052](part-052.md) · [Part 054 →](part-054.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/273.js` (kq0h7.48001e13 → a7xjci.ad8fa6df · continued)

- **File**: `bundles/bloxd.io/chunks/js/273.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325)

#### 36. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L290` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/273.js#L290) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/273.js#L290)

```diff
-         tier: `${DO.index}/${DO.count}`
+         tier: `${jU.index}/${jU.count}`
```

#### 37. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L301-L305` → after: `L301-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L301-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/273.js#L301-L305) · [Before (L301-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/273.js#L301-L305)

```diff
-       return null !== DO.unlockedAt || DO.hidden || null === DO.progressLimit ? null : OO(`achievements:progressLimit_${DO.progressLimit}`)
-     }
- 
-     function sO(OO, DO, MO) {
-       const TO = OO(`achievements:rarity_${MO.tier}`);
+       return null !== jU.unlockedAt || jU.hidden || null === jU.progressLimit ? null : UU(`achievements:progressLimit_${jU.progressLimit}`)
+     }
+ 
+     function SU(UU, jU, eU) {
+       const nU = UU(`achievements:rarity_${eU.tier}`);
```

#### 38. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L335` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/273.js#L335) · [Before (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/273.js#L335)

```diff
-       return OO(`achievements:timeLeft_${MO.unit}`, {
+       return UU(`achievements:timeLeft_${eU.unit}`, {
```

#### 39. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L354` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/273.js#L354) · [Before (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/273.js#L354)

```diff
-   41639: (OO, DO, MO) => {
+   42035: (UU, jU, eU) => {
```

#### 40. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L356` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/273.js#L356) · [Before (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/273.js#L356)

```diff
-     (0, MO(1489).e)(TO)
+     (0, eU(1527).e)(nU)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/274.js` (kq0h7.48001e13 → a7xjci.ad8fa6df)

- **File**: `bundles/bloxd.io/chunks/js/274.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3)

#### 1. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/274.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/274.js#L4)

```diff
-   38485: (OO, DO, MO) => {
+   38888: (UU, jU, eU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/274.js#L7) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/274.js#L7)

```diff
-       g: () => zO
+       f: () => lU
```

#### 3. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/274.js#L9-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/274.js#L9-L10)

```diff
-     var TO = MO(63),
-       SO = MO(1348),
+     var nU = eU(70),
+       FU = eU(1406),
```

#### 4. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L12-L17` → after: `L12-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L12-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/274.js#L12-L17) · [Before (L12-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/274.js#L12-L17)

```diff
-       IO = MO(38497),
-       uO = MO(4406),
-       kO = MO(38490),
-       aO = MO(1844),
-       QO = MO(3223),
-       LO = MO(1386);
+       pU = eU(38894),
+       KU = eU(4534),
+       TU = eU(38892),
+       wU = eU(1899),
+       qU = eU(3332),
+       uU = eU(1435);
```

#### 5. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/274.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/274.js#L21)

```diff
-       return (0, kO.f)(OO).then((DO => {
+       return (0, TU.h)(UU).then((jU => {
```

#### 6. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/274.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/274.js#L24)

```diff
-           for (const OO of Object.values(DO))(0, QO.g)(OO)
+           for (const UU of Object.values(jU))(0, qU.k)(UU)
```

#### 7. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/274.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/274.js#L38)

```diff
-       const uO = `AchievementArtOutline${SO}${MO?"Silhouette":""}`;
+       const KU = `AchievementArtOutline${FU}${eU?"Silhouette":""}`;
```

#### 8. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/274.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/274.js#L82)

```diff
-           filter: `url(#${uO})`,
+           filter: `url(#${KU})`,
```

#### 9. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L102` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/274.js#L102) · [Before (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/274.js#L102)

```diff
-             if (null === OO || gO.has(OO) || !(0, kO.b)(OO)) return;
+             if (null === UU || AU.has(UU) || !(0, TU.d)(UU)) return;
```

#### 10. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/274.js#L104) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/274.js#L104)

```diff
-             return (0, kO.f)(OO).then((MO => {
+             return (0, TU.h)(UU).then((eU => {
```

#### 11. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/274.js#L112) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/274.js#L112)

```diff
-           }), [OO]), null === OO ? null : (null === MO || void 0 === MO ? void 0 : MO.scope) === OO ? MO.art : null !== (DO = gO.get(OO)) && void 0 !== DO ? DO : null
+           }), [UU]), null === UU ? null : (null === eU || void 0 === eU ? void 0 : eU.scope) === UU ? eU.art : null !== (jU = AU.get(UU)) && void 0 !== jU ? jU : null
```

#### 12. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L117` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/274.js#L117) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/274.js#L117)

```diff
-           return null !== (MO = null === (TO = IO.d.getDefinition((0, uO.g)(OO, DO))) || void 0 === TO ? void 0 : TO.category) && void 0 !== MO ? MO : null
+           return null !== (eU = null === (nU = pU.h.getDefinition((0, KU.f)(UU, jU))) || void 0 === nU ? void 0 : nU.category) && void 0 !== eU ? eU : null
```

#### 13. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L120` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/274.js#L120) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/274.js#L120)

```diff
-         className: HO()("AchievementIcon", pO && `AchievementTile-${pO}`, EO, {
+         className: OU()("AchievementIcon", fU && `AchievementTile-${fU}`, JU, {
```

#### 14. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L135` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/274.js#L135) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/274.js#L135)

```diff
-           children: (0, LO.jsx)(aO.b, {
+           children: (0, uU.jsx)(wU.c, {
```

#### 15. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L142` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/274.js#L142) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/274.js#L142)

```diff
-   38490: (OO, DO, MO) => {
+   38892: (UU, jU, eU) => {
```

#### 16. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L144-L145` → after: `L144-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/274.js#L144-L145) · [Before (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/274.js#L144-L145)

```diff
-       b: () => HO,
-       f: () => IO
+       d: () => OU,
+       h: () => pU
```

#### 17. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L147` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/274.js#L147) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/274.js#L147)

```diff
-     var TO = MO(4412);
+     var nU = eU(4538);
```

#### 18. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L149` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/274.js#L149) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/274.js#L149)

```diff
-       [TO.ab, () => MO.e(356).then((() => MO(44318))).then((OO => OO.default))]
+       [nU.nb, () => eU.e(356).then((() => eU(44618))).then((UU => UU.default))]
```

#### 19. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L157` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/274.js#L157) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/274.js#L157)

```diff
-       return DO ? DO().catch((DO => (console.error(`Failed to load achievement art for ${OO}`, DO), null))) : null
+       return jU ? jU().catch((jU => (console.error(`Failed to load achievement art for ${UU}`, jU), null))) : null
```

#### 20. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L160` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/274.js#L160) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/274.js#L160)

```diff
-   56480: (OO, DO, MO) => {
+   56697: (UU, jU, eU) => {
```

#### 21. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L167-L171` → after: `L167-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L167-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/274.js#L167-L171) · [Before (L167-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/274.js#L167-L171)

```diff
-     var TO = MO(38497),
-       SO = MO(4406),
-       HO = MO(38485),
-       IO = MO(38490),
-       uO = MO(1386);
+     var nU = eU(38894),
+       FU = eU(4534),
+       OU = eU(38888),
+       pU = eU(38892),
+       KU = eU(1435);
```

#### 22. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L175` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/274.js#L175) · [Before (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/274.js#L175)

```diff
-       return null !== (DO = null === (MO = TO.d.getDefinition(OO)) || void 0 === MO ? void 0 : MO.title) && void 0 !== DO ? DO : null
+       return null !== (jU = null === (eU = nU.h.getDefinition(UU)) || void 0 === eU ? void 0 : eU.title) && void 0 !== jU ? jU : null
```

#### 23. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L180-L185` → after: `L180-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L180-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/274.js#L180-L185) · [Before (L180-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/274.js#L180-L185)

```diff
-       return null !== (DO = null === (MO = TO.d.getDefinition(OO)) || void 0 === MO ? void 0 : MO.description) && void 0 !== DO ? DO : null
-     }
- 
-     function QO(OO) {
-       const DO = (0, SO.m)(OO);
-       return null !== DO && void 0 !== TO.d.getDefinition(OO) && (0, IO.b)(DO.scope)
+       return null !== (jU = null === (eU = nU.h.getDefinition(UU)) || void 0 === eU ? void 0 : eU.description) && void 0 !== jU ? jU : null
+     }
+ 
+     function qU(UU) {
+       const jU = (0, FU.h)(UU);
+       return null !== jU && void 0 !== nU.h.getDefinition(UU) && (0, pU.d)(jU.scope)
```

#### 24. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L192-L193` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/274.js#L192-L193) · [Before (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/274.js#L192-L193)

```diff
-       const MO = (0, SO.m)(DO);
-       return MO && TO.d.getDefinition(DO) ? (0, uO.jsx)(HO.c, {
+       const eU = (0, FU.h)(jU);
+       return eU && nU.h.getDefinition(jU) ? (0, KU.jsx)(OU.c, {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/275.js` (kq0h7.48001e13 → a7xjci.ad8fa6df)

- **File**: `bundles/bloxd.io/chunks/js/275.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a)

#### 1. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/275.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/275.js#L4)

```diff
-   38500: (OO, DO, MO) => {
+   38899: (UU, jU, eU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L7-L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/275.js#L8) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/275.js#L7-L8)

```diff
-       h: () => gO,
-       i: () => LO
+       h: () => uU
```

#### 3. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/275.js#L10) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/275.js#L10)

```diff
-     var TO = MO(4412);
+     var nU = eU(4538);
```

#### 4. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L13` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/275.js#L13) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/275.js#L13)

```diff
-       return Number.isInteger(OO) && OO > 0 && OO <= TO.n
+       return Number.isInteger(UU) && UU > 0 && UU <= nU.x
```

#### 5. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L17-L18` → after: `L17-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/275.js#L17-L18) · [Before (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/275.js#L17-L18)

```diff
-       const kO = (0, TO.lb)(DO);
-       return void 0 === DO.reward || HO && SO(DO.reward) || kO.push(`reward must be an integer 1-${TO.n}, in a set with a reward`), (0, TO.gb)(OO) || kO.push(`id must match ${TO.f} and not be a prototype key`), DO.progress && (Object.hasOwn(MO, DO.progress.counter) || kO.push(`pr … [truncated]
+       const TU = (0, nU.yb)(jU);
+       return void 0 === jU.reward || OU && FU(jU.reward) || TU.push(`reward must be an integer 1-${nU.x}, in a set with a reward`), (0, nU.ub)(UU) || TU.push(`id must match ${nU.l} and not be a prototype key`), jU.progress && (Object.hasOwn(eU, jU.progress.counter) || TU.push(`pr … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/275.js#L27) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/275.js#L27)

```diff
-       return void 0 === DO || void 0 !== OO.retiresAt && Date.parse(OO.retiresAt) <= Date.parse(DO) ? OO : {
+       return void 0 === jU || void 0 !== UU.retiresAt && Date.parse(UU.retiresAt) <= Date.parse(jU) ? UU : {
```

#### 7. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/275.js#L34) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/275.js#L34)

```diff
-         const gO = null !== (DO = OO.counters) && void 0 !== DO ? DO : {},
+         const AU = null !== (jU = UU.counters) && void 0 !== jU ? jU : {},
```

#### 8. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L37-L38` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/275.js#L37-L38) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/275.js#L37-L38)

```diff
-               MO = OO.scope === TO.ab;
-             (0, TO.gb)(OO.scope) || DO.push(`scope must match ${TO.f} and not be a prototype key`), MO !== (OO.games === TO.v) ? DO.push(`games is "${TO.v}" exactly for the ${TO.ab} set`) : 0 === OO.games.length && DO.push("games must list at least one analytics id"), Number.isNa … [truncated]
+               eU = UU.scope === nU.nb;
+             (0, nU.ub)(UU.scope) || jU.push(`scope must match ${nU.l} and not be a prototype key`), eU !== (UU.games === nU.D) ? jU.push(`games is "${nU.D}" exactly for the ${nU.nb} set`) : 0 === UU.games.length && jU.push("games must list at least one analytics id"), Number.isNa … [truncated]
```

#### 9. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/275.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/275.js#L44)

```diff
-               (0, TO.gb)(HO) || DO.push(`counter ${HO} must match ${TO.f} and not be a prototype key`);
+               (0, nU.ub)(OU) || jU.push(`counter ${OU} must match ${nU.l} and not be a prototype key`);
```

#### 10. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L54` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/275.js#L54) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/275.js#L54)

```diff
-               QO && !MO && DO.push(`counter ${HO}: only the ${TO.ab} set's counters skip creative (achievementsPlugin)`), "derived" !== SO || MO && TO.z.includes(HO) || DO.push(`counter ${HO}: only the ${TO.ab} set has derived counters, named ${TO.z.join(", ")}`), void 0 === IO | … [truncated]
+               qU && !eU && jU.push(`counter ${OU}: only the ${nU.nb} set's counters skip creative (achievementsPlugin)`), "derived" !== FU || eU && nU.E.includes(OU) || jU.push(`counter ${OU}: only the ${nU.nb} set has derived counters, named ${nU.E.join(", ")}`), void 0 === pU | … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/275.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/275.js#L58)

```diff
-           EO = null !== (MO = OO.reward) && void 0 !== MO ? MO : null,
+           JU = null !== (eU = UU.reward) && void 0 !== eU ? eU : null,
```

#### 12. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L60` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/275.js#L60) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/275.js#L60)

```diff
-             return !DO && TO.q.includes(OO.currency) && TO.e.every((DO => {
+             return !jU && nU.z.includes(UU.currency) && nU.h.every((jU => {
```

#### 13. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L64-L65` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/275.js#L64-L65) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/275.js#L64-L65)

```diff
-           }(EO, OO.scope === TO.ab) ? EO : null;
-         null !== EO && null === PO && zO.push(`reward: only a game set pays one, in a known currency, an integer 1-${TO.n} for each difficulty`);
+           }(JU, UU.scope === nU.nb) ? JU : null;
+         null !== JU && null === WU && lU.push(`reward: only a game set pays one, in a known currency, an integer 1-${nU.x} for each difficulty`);
```

#### 14. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L73` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/275.js#L73) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/275.js#L73)

```diff
-           const DO = `Invalid achievement set "${OO.scope}":\n${zO.join("\n")}`;
+           const jU = `Invalid achievement set "${UU.scope}":\n${lU.join("\n")}`;
```

#### 15. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L79-L81` → after: `L79-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L79-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/275.js#L79-L81) · [Before (L79-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/275.js#L79-L81)

```diff
-           earnIn: null !== (aO = OO.earnIn) && void 0 !== aO ? aO : "publicLobbies",
-           seedVersion: null !== (QO = OO.seedVersion) && void 0 !== QO ? QO : null,
-           killsPerVictim: null !== (LO = OO.killsPerVictim) && void 0 !== LO ? LO : 3,
+           earnIn: null !== (wU = UU.earnIn) && void 0 !== wU ? wU : "publicLobbies",
+           seedVersion: null !== (qU = UU.seedVersion) && void 0 !== qU ? qU : null,
+           killsPerVictim: null !== (uU = UU.killsPerVictim) && void 0 !== uU ? uU : 3,
```

#### 16. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L88-L89` → after: `L88-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/275.js#L88-L89) · [Before (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/275.js#L88-L89)

```diff
-         scope: TO.ab,
-         games: TO.v,
+         scope: nU.nb,
+         games: nU.D,
```

#### 17. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L703` → after: `L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/275.js#L703) · [Before (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/275.js#L703)

```diff
-   38509: (OO, DO, MO) => {
+   38905: (UU, jU, eU) => {
```

#### 18. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L706-L708` → after: `L706-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L706-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/275.js#L706-L708) · [Before (L706-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/275.js#L706-L708)

```diff
-       h: () => IO,
-       i: () => kO,
-       l: () => HO
+       f: () => pU,
+       j: () => TU,
+       k: () => OU
```

#### 19. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L710-L711` → after: `L710-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L710-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/275.js#L710-L711) · [Before (L710-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/275.js#L710-L711)

```diff
-     var TO = MO(2061),
-       SO = MO(4412);
+     var nU = eU(2113),
+       FU = eU(4538);
```

#### 20. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L715` → after: `L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/275.js#L715) · [Before (L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/275.js#L715)

```diff
-         return (0, TO.e)(OO)
+         return (0, nU.f)(UU)
```

#### 21. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L720` → after: `L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/275.js#L720) · [Before (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/275.js#L720)

```diff
-       return HO(DO) ? (0, SO.Y)(OO) : 0
+       return OU(jU) ? (0, FU.gb)(UU) : 0
```

#### 22. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L738` → after: `L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/275.js#L738) · [Before (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/275.js#L738)

```diff
-   38497: (OO, DO, MO) => {
+   38894: (UU, jU, eU) => {
```

#### 23. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L740-L741` → after: `L740-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L740-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/275.js#L740-L741) · [Before (L740-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/275.js#L740-L741)

```diff
-       c: () => uO,
-       d: () => kO
+       e: () => KU,
+       h: () => TU
```

#### 24. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L743-L746` → after: `L743-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L743-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/275.js#L743-L746) · [Before (L743-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/275.js#L743-L746)

```diff
-     var TO = MO(4406),
-       SO = MO(4412),
-       HO = MO(38500),
-       IO = MO(38509);
+     var nU = eU(4534),
+       FU = eU(4538),
+       OU = eU(38899),
+       pU = eU(38905);
```

#### 25. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L750-L751` → after: `L750-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L750-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/275.js#L750-L751) · [Before (L750-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/275.js#L750-L751)

```diff
-         const DO = OO.filter((OO => OO.games === SO.v));
-         if (1 !== DO.length) throw new Error(`Expected one global achievement set, got ${DO.length}`);
+         const jU = UU.filter((UU => UU.games === FU.D));
+         if (1 !== jU.length) throw new Error(`Expected one global achievement set, got ${jU.length}`);
```

#### 26. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L757-L758` → after: `L757-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L757-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/275.js#L757-L758) · [Before (L757-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/275.js#L757-L758)

```diff
-         if (this.setByScope.has(OO.scope) || (0, TO.j)(OO.scope)) throw new Error(`Achievement set scope ${OO.scope} is taken by another set or reads as a custom game's`);
-         if (this.setByScope.set(OO.scope, OO), OO.games !== SO.v)
+         if (this.setByScope.has(UU.scope) || (0, nU.g)(UU.scope)) throw new Error(`Achievement set scope ${UU.scope} is taken by another set or reads as a custom game's`);
+         if (this.setByScope.set(UU.scope, UU), UU.games !== FU.D)
```

#### 27. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L761` → after: `L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/275.js#L761) · [Before (L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/275.js#L761)

```diff
-             const TO = null !== (DO = this.setsByGame.get(MO)) && void 0 !== DO ? DO : [];
+             const nU = null !== (jU = this.setsByGame.get(eU)) && void 0 !== jU ? jU : [];
```

#### 28. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L767` → after: `L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/275.js#L767) · [Before (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/275.js#L767)

```diff
-         return null !== (DO = this.setByScope.get(OO)) && void 0 !== DO ? DO : null
+         return null !== (jU = this.setByScope.get(UU)) && void 0 !== jU ? jU : null
```

#### 29. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L771` → after: `L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/275.js#L771) · [Before (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/275.js#L771)

```diff
-         return null !== (DO = this.setsByGame.get(OO)) && void 0 !== DO ? DO : []
+         return null !== (jU = this.setsByGame.get(UU)) && void 0 !== jU ? jU : []
```

#### 30. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L775` → after: `L775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/275.js#L775) · [Before (L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/275.js#L775)

```diff
-         return null !== (DO = null === (MO = this.getAchievementSetsForGame(OO)[0]) || void 0 === MO ? void 0 : MO.scope) && void 0 !== DO ? DO : OO
+         return null !== (jU = null === (eU = this.getAchievementSetsForGame(UU)[0]) || void 0 === eU ? void 0 : eU.scope) && void 0 !== jU ? jU : UU
```

#### 31. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L778` → after: `L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/275.js#L778) · [Before (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/275.js#L778)

```diff
-         const DO = (0, TO.m)(OO),
+         const jU = (0, nU.h)(UU),
```

#### 32. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L783` → after: `L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/275.js#L783) · [Before (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/275.js#L783)

```diff
-         const DO = (0, TO.m)(OO),
+         const jU = (0, nU.h)(UU),
```

#### 33. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L785` → after: `L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/275.js#L785) · [Before (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/275.js#L785)

```diff
-         return MO ? (0, SO.S)(MO, DO.name) : null
+         return eU ? (0, FU.bb)(eU, jU.name) : null
```

#### 34. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L794` → after: `L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/275.js#L794) · [Before (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/275.js#L794)

```diff
-         const SO = null === (MO = (0, TO.m)(OO)) || void 0 === MO ? void 0 : MO.scope;
+         const FU = null === (eU = (0, nU.h)(UU)) || void 0 === eU ? void 0 : eU.scope;
```

#### 35. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L801` → after: `L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/275.js#L801) · [Before (L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/275.js#L801)

```diff
-     const kO = new uO(HO.e.map((OO => {
+     const TU = new KU(OU.c.map((UU => {
```

#### 36. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L806` → after: `L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/275.js#L806) · [Before (L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/275.js#L806)

```diff
-     })).sort(((OO, DO) => Number(DO.games === SO.v) - Number(OO.games === SO.v) || (OO.scope < DO.scope ? -1 : OO.scope > DO.scope ? 1 : 0))))
+     })).sort(((UU, jU) => Number(jU.games === FU.D) - Number(UU.games === FU.D) || (UU.scope < jU.scope ? -1 : UU.scope > jU.scope ? 1 : 0))))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/276.js` (kq0h7.48001e13 → a7xjci.ad8fa6df)

- **File**: `bundles/bloxd.io/chunks/js/276.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6)

#### 1. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/276.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/276.js#L4)

```diff
-   38511: (OO, DO, MO) => {
+   38913: (UU, jU, eU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8-L14` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/276.js#L8-L14) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/276.js#L8-L14)

```diff
-     MO(7086);
-     var TO = MO(63),
-       SO = MO(1804),
-       HO = MO(4464),
-       IO = MO(7094),
-       uO = MO(6714),
-       kO = MO(1386);
+     eU(7252);
+     var nU = eU(70),
+       FU = eU(1853),
+       OU = eU(4599),
+       pU = eU(7260),
+       KU = eU(6887),
+       TU = eU(1435);
```

#### 3. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/276.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/276.js#L24)

```diff
-             DO.saved = !0, (0, uO.m)(MO), OO()
+             jU.saved = !0, (0, KU.k)(eU), UU()
```

#### 4. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/276.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/276.js#L32)

```diff
-           DO.saved || (0, uO.q)("popup")
+           jU.saved || (0, KU.o)("popup")
```

#### 5. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L43-L44` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/276.js#L43-L44) · [Before (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/276.js#L43-L44)

```diff
-         (0, uO.l)()
-       }), []), (0, kO.jsx)(IO.b, {
+         (0, KU.j)()
+       }), []), (0, TU.jsx)(pU.c, {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/277.js` (kq0h7.48001e13 → a7xjci.ad8fa6df)

- **File**: `bundles/bloxd.io/chunks/js/277.js` (59 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410)

#### 1. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L4)

```diff
-   38514: (OO, DO, MO) => {
+   38927: (UU, jU, eU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L8-L9)

```diff
-     var TO = MO(63),
-       SO = MO(1348),
+     var nU = eU(70),
+       FU = eU(1406),
```

#### 3. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L11-L23` → after: `L11-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L11-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L11-L23) · [Before (L11-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L11-L23)

```diff
-       IO = MO(1489),
-       uO = MO(4733),
-       kO = MO(38521),
-       aO = MO(6974),
-       QO = MO(4203),
-       LO = MO(4968),
-       gO = MO(3208),
-       zO = MO(6029),
-       EO = MO(4688),
-       PO = MO(4575),
-       xO = MO(4571),
-       XO = MO(4584),
-       pO = MO(1386);
+       pU = eU(1527),
+       KU = eU(4880),
+       TU = eU(38931),
+       wU = eU(7146),
+       qU = eU(4297),
+       uU = eU(5134),
+       AU = eU(3321),
+       lU = eU(6209),
+       JU = eU(4828),
+       WU = eU(4710),
+       aU = eU(4702),
+       zU = eU(4714),
+       fU = eU(1435);
```

#### 4. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L29-L30` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L29-L30) · [Before (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L29-L30)

```diff
-         const HO = null !== (MO = null === (TO = (0, PO.f)(xO.premiumCurrencyWalletStore, !1).data) || void 0 === TO ? void 0 : TO.balance) && void 0 !== MO ? MO : null,
-           IO = (0, XO.o)(XO.e, null !== HO && void 0 !== HO ? HO : 0, SO);
+         const OU = null !== (eU = null === (nU = (0, WU.j)(aU.premiumCurrencyWalletStore, !1).data) || void 0 === nU ? void 0 : nU.balance) && void 0 !== eU ? eU : null,
+           pU = (0, zU.n)(zU.e, null !== OU && void 0 !== OU ? OU : 0, FU);
```

#### 5. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L34) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L34)

```diff
-           children: (0, pO.jsx)(QO.j, {
+           children: (0, fU.jsx)(qU.f, {
```

#### 6. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L100` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L100) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L100)

```diff
-         XO.i.addInFlight(XO.e, EO ? PO - gO.current : PO);
+         zU.g.addInFlight(zU.e, JU ? WU - AU.current : WU);
```

#### 7. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L108) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L108)

```diff
-               transform: `translate(${TO}px, ${IO}px) scale(0.6)`,
+               transform: `translate(${nU}px, ${pU}px) scale(0.6)`,
```

#### 8. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L112) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L112)

```diff
-               transform: `translate(${LO}px, ${gO}px) scale(1.15)`,
+               transform: `translate(${uU}px, ${AU}px) scale(1.15)`,
```

#### 9. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L117` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L117) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L117)

```diff
-               transform: `translate(${LO}px, ${gO+4}px) scale(1)`,
+               transform: `translate(${uU}px, ${AU+4}px) scale(1)`,
```

#### 10. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L122` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L122) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L122)

```diff
-               transform: `translate(${QO}px, ${zO}px) scale(0.55)`,
+               transform: `translate(${qU}px, ${lU}px) scale(0.55)`,
```

#### 11. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L131-L132` → after: `L131-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L131-L132) · [Before (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L131-L132)

```diff
-             const TO = EO ? wO : xO;
-             wO -= TO, XO.i.addInFlight(XO.e, -TO), OO.animate([{
+             const nU = JU ? tU : aU;
+             tU -= nU, zU.g.addInFlight(zU.e, -nU), UU.animate([{
```

#### 12. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L147` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L147) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L147)

```diff
-           XO.i.addInFlight(XO.e, -wO)
+           zU.g.addInFlight(zU.e, -tU)
```

#### 13. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L157` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L157) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L157)

```diff
-           children: (0, pO.jsx)(QO.k, {})
+           children: (0, fU.jsx)(qU.h, {})
```

#### 14. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L161` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L161) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L161)

```diff
-     var eO = MO(4683);
+     var oU = eU(4820);
```

#### 15. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L243` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L243) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L243)

```diff
-       } = (0, IO.E)(), [PO, xO] = (0, TO.useState)("load"), [CO, ZO] = (0, TO.useState)(null), [KO, AO] = (0, TO.useState)(!1), [RO] = (0, TO.useState)(uO.c), mO = (0, TO.useRef)(null), FO = (0, TO.useRef)(null), tO = (0, TO.useRef)(PO);
+       } = (0, pU.P)(), [WU, aU] = (0, nU.useState)("load"), [HU, DU] = (0, nU.useState)(null), [RU, cU] = (0, nU.useState)(!1), [NU] = (0, nU.useState)(KU.b), mU = (0, nU.useRef)(null), kU = (0, nU.useRef)(null), sU = (0, nU.useRef)(WU);
```

#### 16. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L245-L246` → after: `L245-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L245-L246) · [Before (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L245-L246)

```diff
-       const oO = null !== (DO = BO[MO.tier]) && void 0 !== DO ? DO : BO[0],
-         vO = gO.b[MO.tier],
+       const bU = null !== (jU = CU[eU.tier]) && void 0 !== jU ? jU : CU[0],
+         MU = AU.e[eU.tier],
```

#### 17. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L249` → after: `L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L249) · [Before (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L249)

```diff
-       (0, zO.c)(bO ? "unseen" : null), (0, TO.useEffect)((() => {
+       (0, lU.g)(vU ? "unseen" : null), (0, nU.useEffect)((() => {
```

#### 18. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L266` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L266) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L266)

```diff
-           for (const OO of XO.i.getLandings(XO.e))
+           for (const UU of zU.g.getLandings(zU.e))
```

#### 19. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L273` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L273) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L273)

```diff
-         const TO = null !== MO && void 0 !== MO ? MO : nO ? OD.current : null,
+         const nU = null !== eU && void 0 !== eU ? eU : dU ? Uj.current : null,
```

#### 20. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L284` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L284) · [Before (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L284)

```diff
-         "fly" === tO.current ? (0, EO.i)(MO) : "show" === tO.current && null !== OO && performance.now() - OO >= NO && TD()
+         "fly" === sU.current ? (0, JU.f)(eU) : "show" === sU.current && null !== UU && performance.now() - UU >= IU && nj()
```

#### 21. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L312` → after: `L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L312) · [Before (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L312)

```diff
-         for (const SO of eO.c) kO.soundManager.preload(SO);
+         for (const FU of oU.d) TU.soundManager.preload(FU);
```

#### 22. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L340` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L340) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L340)

```diff
-             (0, EO.i)(MO)
+             (0, JU.f)(eU)
```

#### 23. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L348` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L348) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L348)

```diff
-       return (0, pO.jsx)(aO.b, {
+       return (0, fU.jsx)(wU.d, {
```

#### 24. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L357` → after: `L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L357) · [Before (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L357)

```diff
-           className: HO()("GemsBought", `GemsBought_${PO}`, `GemsBought_tier${MO.tier}`, {
+           className: OU()("GemsBought", `GemsBought_${WU}`, `GemsBought_tier${eU.tier}`, {
```

#### 25. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L392` → after: `L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L392) · [Before (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L392)

```diff
-                     "--angle": `${MO}deg`,
+                     "--angle": `${eU}deg`,
```

#### 26. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L396` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L396) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L396)

```diff
-                   children: (0, pO.jsx)(QO.k, {})
+                   children: (0, fU.jsx)(qU.h, {})
```

#### 27. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L418` → after: `L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L418) · [Before (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L418)

```diff
-               }), (0, pO.jsx)(QO.k, {}), (0, pO.jsx)("span", {
+               }), (0, fU.jsx)(qU.h, {}), (0, fU.jsx)("span", {
```

#### 28. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L443-L444` → after: `L443-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L443-L444) · [Before (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L443-L444)

```diff
-               endAfterMs: DD ? WO : void 0,
-               takeHeld: () => (0, EO.L)(MO),
+               endAfterMs: jj ? rU : void 0,
+               takeHeld: () => (0, JU.z)(eU),
```

#### 29. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L446` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L446) · [Before (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L446)

```diff
-                 DD ? xO("exit") : (0, EO.i)(MO)
+                 jj ? aU("exit") : (0, JU.f)(eU)
```

#### 30. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L460` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L460) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L460)

```diff
-   38531: (OO, DO, MO) => {
+   38943: (UU, jU, eU) => {
```

#### 31. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L462` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L462) · [Before (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L462)

```diff
-       e: () => SO
+       b: () => FU
```

#### 32. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L464` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L464) · [Before (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L464)

```diff
-     var TO = MO(3320);
+     var nU = eU(3454);
```

#### 33. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L467` → after: `L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L467) · [Before (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L467)

```diff
-       return OO === (0, TO.f)().pW ? (0, TO.f)().wW : OO
+       return UU === (0, nU.h)().WG ? (0, nU.h)().rG : UU
```

#### 34. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L470` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L470) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L470)

```diff
-   38521: (OO, DO, MO) => {
+   38931: (UU, jU, eU) => {
```

#### 35. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L475-L482` → after: `L475-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L475-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L475-L482) · [Before (L475-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L475-L482)

```diff
-     var TO = MO(13260),
-       SO = MO(861),
-       HO = MO(7799),
-       IO = MO(13258),
-       uO = MO(38528),
-       kO = MO(38587),
-       aO = MO(38531),
-       QO = MO(398),
+     var nU = eU(13544),
+       FU = eU(938),
+       OU = eU(8051),
+       pU = eU(13538),
+       KU = eU(38939),
+       TU = eU(38993),
+       wU = eU(38943),
+       qU = eU(486),
```

#### 36. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L484-L494` → after: `L484-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L484-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L484-L494) · [Before (L484-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L484-L494)

```diff
-       gO = MO(3320),
-       zO = MO(38582),
-       EO = MO(18),
-       PO = MO(13),
-       xO = MO(38538),
-       XO = MO(38543),
-       pO = MO(38551),
-       wO = MO(38559),
-       CO = MO(38565),
-       ZO = MO(38572),
-       KO = MO(38579);
+       AU = eU(3454),
+       lU = eU(38984),
+       JU = eU(22),
+       WU = eU(15),
+       aU = eU(38947),
+       zU = eU(38949),
+       fU = eU(38957),
+       tU = eU(38959),
+       HU = eU(38969),
+       DU = eU(38974),
+       RU = eU(38980);
```

#### 37. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L519-L520` → after: `L519-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L519-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L519-L520) · [Before (L519-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L519-L520)

```diff
-         this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new kO.f, this._volumeMultiplier.setMultiplierType("globalVolume", DO), this._howl = (0, uO.countDecodesAs)(new HO.Howl({
-           src: [...(0, TO.x)(OO).src],
+         this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new TU.e, this._volumeMultiplier.setMultiplierType("globalVolume", jU), this._howl = (0, KU.countDecodesAs)(new OU.Howl({
+           src: [...(0, nU.r)(UU).src],
```

#### 38. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L528` → after: `L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L528) · [Before (L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L528)

```diff
-         const DO = this._howl.play(IO.e);
+         const jU = this._howl.play(pU.b);
```

#### 39. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L531` → after: `L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L531) · [Before (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L531)

```diff
-         (0, IO.h)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), DO);
+         (0, pU.c)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), jU);
```

#### 40. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L555` → after: `L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L555) · [Before (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L555)

```diff
-             MO = PO.e.get("soundOnFromAd") ? OO : 0;
+             eU = WU.e.get("soundOnFromAd") ? UU : 0;
```

#### 41. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L557` → after: `L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L557) · [Before (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L557)

```diff
-             return SO && (0, IO.h)(SO, Math.min(1, MO * this._volumeMultiplier.getTotalMultipliedVal()), DO), TO
+             return FU && (0, pU.c)(FU, Math.min(1, eU * this._volumeMultiplier.getTotalMultipliedVal()), jU), nU
```

#### 42. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L588` → after: `L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L588) · [Before (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L588)

```diff
-             return MO && (0, KO.e)(MO, DO, OO), TO
+             return eU && (0, RU.c)(eU, jU, UU), nU
```

#### 43. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L600` → after: `L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L600) · [Before (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L600)

```diff
-         (0, IO.k)(this._howl, (() => {
+         (0, pU.f)(this._howl, (() => {
```

#### 44. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L616` → after: `L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L616) · [Before (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L616)

```diff
-           refDistance: kO = zO.h,
+           refDistance: TU = lU.e,
```

#### 45. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L639` → after: `L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L639) · [Before (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L639)

```diff
-         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new xO.d, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, EO.k.subscribe("appManagerUpdated|soundVolume", (OO => {
+         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new aU.d, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, JU.m.subscribe("appManagerUpdated|soundVolume", (UU => {
```

#### 46. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L646-L648` → after: `L646-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L646-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L646-L648) · [Before (L646-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L646-L648)

```diff
-         let HO, IO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (MO = (0, gO.f)()) || void 0 === MO ? void 0 : MO.wW,
-           uO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : zO.e,
-           kO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : zO.h,
+         let OU, pU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (eU = (0, AU.h)()) || void 0 === eU ? void 0 : eU.rG,
+           KU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : lU.d,
+           TU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : lU.e,
```

#### 47. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L651-L652` → after: `L651-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L651-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L651-L652) · [Before (L651-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L651-L652)

```diff
-         (0, gO.f)() ? HO = !!Array.isArray(IO) || (0, aO.e)(IO) !== (null === (EO = (0, gO.f)()) || void 0 === EO ? void 0 : EO.wW): HO = !1;
-         const PO = (0, TO.o)(OO),
+         (0, AU.h)() ? OU = !!Array.isArray(pU) || (0, wU.b)(pU) !== (null === (JU = (0, AU.h)()) || void 0 === JU ? void 0 : JU.rG): OU = !1;
+         const WU = (0, nU.j)(UU),
```

#### 48. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L658-L660` → after: `L658-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L658-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L658-L660) · [Before (L658-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L658-L660)

```diff
-         const pO = (0, gO.f)(),
-           wO = Array.isArray(IO) ? IO : pO.pU.gC(IO),
-           CO = pO.pU.gC(pO.wW);
+         const fU = (0, AU.h)(),
+           tU = Array.isArray(pU) ? pU : fU.OE.jR(pU),
+           HU = fU.OE.jR(fU.rG);
```

#### 49. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L665-L666` → after: `L665-L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L665-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L665-L666) · [Before (L665-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L665-L666)

```diff
-               group: UO.has(PO) ? null : (0, xO.j)(OO),
-               loudness: (0, xO.g)(DO, LO().KQ(wO, CO), kO),
+               group: LU.has(WU) ? null : (0, aU.h)(UU),
+               loudness: (0, aU.f)(jU, uU().Xq(tU, HU), TU),
```

#### 50. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L670` → after: `L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L670) · [Before (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L670)

```diff
-                 return null !== (OO = null === (DO = KO) || void 0 === DO ? void 0 : DO.getDurationMs()) && void 0 !== OO ? OO : 0
+                 return null !== (UU = null === (jU = RU) || void 0 === jU ? void 0 : jU.getDurationMs()) && void 0 !== UU ? UU : 0
```

#### 51. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L688` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L688) · [Before (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L688)

```diff
-         }), KO.setPosition([wO[0], wO[1] + SO.g.mg * SO.g.playerEyeToHeightRatio, wO[2]]), !QO && (0, ZO.j)() && (0, ZO.f)(PO, OO, wO[0] - CO[0], wO[2] - CO[2]), KO
+         }), RU.setPosition([tU[0], tU[1] + FU.g.Tl * FU.g.playerEyeToHeightRatio, tU[2]]), !qU && (0, DU.m)() && (0, DU.i)(WU, UU, tU[0] - HU[0], tU[2] - HU[2]), RU
```

#### 52. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L691-L692` → after: `L691-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L691-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L691-L692) · [Before (L691-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L691-L692)

```diff
-         const DO = (0, TO.u)(OO) ? [OO] : (0, TO.B)(OO);
-         if (0 === DO.length) throw new Error(`Invalid sound name ${OO} (no sound has it or starts with it)`);
+         const jU = (0, nU.m)(UU) ? [UU] : (0, nU.t)(UU);
+         if (0 === jU.length) throw new Error(`Invalid sound name ${UU} (no sound has it or starts with it)`);
```

#### 53. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L696` → after: `L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L696) · [Before (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L696)

```diff
-         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wO.b;
+         let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tU.e;
```

#### 54. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L700` → after: `L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L700) · [Before (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L700)

```diff
-         (0, pO.e)(MO, {
+         (0, fU.b)(eU, {
```

#### 55. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L702` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L702) · [Before (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L702)

```diff
-           WO: () => TO !== this.idlePreloadGeneration,
+           ZU: () => nU !== this.idlePreloadGeneration,
```

#### 56. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L717` → after: `L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L717) · [Before (L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L717)

```diff
-         for (const IO of null !== (HO = (0, TO.v)(DO)) && void 0 !== HO ? HO : []) {
+         for (const pU of null !== (OU = (0, nU.q)(jU)) && void 0 !== OU ? OU : []) {
```

#### 57. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L724` → after: `L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L724) · [Before (L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L724)

```diff
-         (0, wO.e)(DO);
+         (0, tU.i)(jU);
```

#### 58. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L729` → after: `L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L729) · [Before (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L729)

```diff
-         (0, CO.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+         (0, HU.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
```

#### 59. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L733` → after: `L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/277.js#L733) · [Before (L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/277.js#L733)

```diff
-           for (const [DO, MO] of Object.entries(OO)) !XO.c.has((0, TO.o)(DO)) && MO.loaded() && (MO.unloadOnceIdle(), delete OO[DO])
+           for (const [jU, eU] of Object.entries(UU)) !zU.d.has((0, nU.j)(jU)) && eU.loaded() && (eU.unloadOnceIdle(), delete UU[jU])
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/278.js` (kq0h7.48001e13 → a7xjci.ad8fa6df)

- **File**: `bundles/bloxd.io/chunks/js/278.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0)

#### 1. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/278.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/278.js#L4)

```diff
-   38531: (OO, DO, MO) => {
+   38943: (UU, jU, eU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/278.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/278.js#L6)

```diff
-       e: () => SO
+       b: () => FU
```

#### 3. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/278.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/278.js#L8)

```diff
-     var TO = MO(3320);
+     var nU = eU(3454);
```

#### 4. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/278.js#L11) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/278.js#L11)

```diff
-       return OO === (0, TO.f)().pW ? (0, TO.f)().wW : OO
+       return UU === (0, nU.h)().WG ? (0, nU.h)().rG : UU
```

#### 5. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L14` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/278.js#L14) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/278.js#L14)

```diff
-   38521: (OO, DO, MO) => {
+   38931: (UU, jU, eU) => {
```

#### 6. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L19-L26` → after: `L19-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L19-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/278.js#L19-L26) · [Before (L19-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/278.js#L19-L26)

```diff
-     var TO = MO(13260),
-       SO = MO(861),
-       HO = MO(7799),
-       IO = MO(13258),
-       uO = MO(38528),
-       kO = MO(38587),
-       aO = MO(38531),
-       QO = MO(398),
+     var nU = eU(13544),
+       FU = eU(938),
+       OU = eU(8051),
+       pU = eU(13538),
+       KU = eU(38939),
+       TU = eU(38993),
+       wU = eU(38943),
+       qU = eU(486),
```

#### 7. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L28-L38` → after: `L28-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L28-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/278.js#L28-L38) · [Before (L28-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/278.js#L28-L38)

```diff
-       gO = MO(3320),
-       zO = MO(38582),
-       EO = MO(18),
-       PO = MO(13),
-       xO = MO(38538),
-       XO = MO(38543),
-       pO = MO(38551),
-       wO = MO(38559),
-       CO = MO(38565),
-       ZO = MO(38572),
-       KO = MO(38579);
+       AU = eU(3454),
+       lU = eU(38984),
+       JU = eU(22),
+       WU = eU(15),
+       aU = eU(38947),
+       zU = eU(38949),
+       fU = eU(38957),
+       tU = eU(38959),
+       HU = eU(38969),
+       DU = eU(38974),
+       RU = eU(38980);
```

#### 8. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L63-L64` → after: `L63-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/278.js#L63-L64) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/278.js#L63-L64)

```diff
-         this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new kO.f, this._volumeMultiplier.setMultiplierType("globalVolume", DO), this._howl = (0, uO.countDecodesAs)(new HO.Howl({
-           src: [...(0, TO.x)(OO).src],
+         this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new TU.e, this._volumeMultiplier.setMultiplierType("globalVolume", jU), this._howl = (0, KU.countDecodesAs)(new OU.Howl({
+           src: [...(0, nU.r)(UU).src],
```

#### 9. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L72` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/278.js#L72) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/278.js#L72)

```diff
-         const DO = this._howl.play(IO.e);
+         const jU = this._howl.play(pU.b);
```

#### 10. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/278.js#L75) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/278.js#L75)

```diff
-         (0, IO.h)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), DO);
+         (0, pU.c)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), jU);
```

#### 11. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L99` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/278.js#L99) · [Before (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/278.js#L99)

```diff
-             MO = PO.e.get("soundOnFromAd") ? OO : 0;
+             eU = WU.e.get("soundOnFromAd") ? UU : 0;
```

#### 12. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/278.js#L101) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/278.js#L101)

```diff
-             return SO && (0, IO.h)(SO, Math.min(1, MO * this._volumeMultiplier.getTotalMultipliedVal()), DO), TO
+             return FU && (0, pU.c)(FU, Math.min(1, eU * this._volumeMultiplier.getTotalMultipliedVal()), jU), nU
```

#### 13. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L132` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/278.js#L132) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/278.js#L132)

```diff
-             return MO && (0, KO.e)(MO, DO, OO), TO
+             return eU && (0, RU.c)(eU, jU, UU), nU
```

#### 14. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L144` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/278.js#L144) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/278.js#L144)

```diff
-         (0, IO.k)(this._howl, (() => {
+         (0, pU.f)(this._howl, (() => {
```

#### 15. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L160` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/278.js#L160) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/278.js#L160)

```diff
-           refDistance: kO = zO.h,
+           refDistance: TU = lU.e,
```

#### 16. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L183` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/278.js#L183) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/278.js#L183)

```diff
-         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new xO.d, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, EO.k.subscribe("appManagerUpdated|soundVolume", (OO => {
+         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new aU.d, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, JU.m.subscribe("appManagerUpdated|soundVolume", (UU => {
```

#### 17. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L190-L192` → after: `L190-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L190-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/278.js#L190-L192) · [Before (L190-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/278.js#L190-L192)

```diff
-         let HO, IO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (MO = (0, gO.f)()) || void 0 === MO ? void 0 : MO.wW,
-           uO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : zO.e,
-           kO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : zO.h,
+         let OU, pU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (eU = (0, AU.h)()) || void 0 === eU ? void 0 : eU.rG,
+           KU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : lU.d,
+           TU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : lU.e,
```

#### 18. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L195-L196` → after: `L195-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L195-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/278.js#L195-L196) · [Before (L195-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/278.js#L195-L196)

```diff
-         (0, gO.f)() ? HO = !!Array.isArray(IO) || (0, aO.e)(IO) !== (null === (EO = (0, gO.f)()) || void 0 === EO ? void 0 : EO.wW): HO = !1;
-         const PO = (0, TO.o)(OO),
+         (0, AU.h)() ? OU = !!Array.isArray(pU) || (0, wU.b)(pU) !== (null === (JU = (0, AU.h)()) || void 0 === JU ? void 0 : JU.rG): OU = !1;
+         const WU = (0, nU.j)(UU),
```

#### 19. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L202-L204` → after: `L202-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L202-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/278.js#L202-L204) · [Before (L202-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/278.js#L202-L204)

```diff
-         const pO = (0, gO.f)(),
-           wO = Array.isArray(IO) ? IO : pO.pU.gC(IO),
-           CO = pO.pU.gC(pO.wW);
+         const fU = (0, AU.h)(),
+           tU = Array.isArray(pU) ? pU : fU.OE.jR(pU),
+           HU = fU.OE.jR(fU.rG);
```

#### 20. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L209-L210` → after: `L209-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L209-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/278.js#L209-L210) · [Before (L209-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/278.js#L209-L210)

```diff
-               group: UO.has(PO) ? null : (0, xO.j)(OO),
-               loudness: (0, xO.g)(DO, LO().KQ(wO, CO), kO),
+               group: LU.has(WU) ? null : (0, aU.h)(UU),
+               loudness: (0, aU.f)(jU, uU().Xq(tU, HU), TU),
```

#### 21. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L214` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/278.js#L214) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/278.js#L214)

```diff
-                 return null !== (OO = null === (DO = KO) || void 0 === DO ? void 0 : DO.getDurationMs()) && void 0 !== OO ? OO : 0
+                 return null !== (UU = null === (jU = RU) || void 0 === jU ? void 0 : jU.getDurationMs()) && void 0 !== UU ? UU : 0
```

#### 22. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L232` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/278.js#L232) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/278.js#L232)

```diff
-         }), KO.setPosition([wO[0], wO[1] + SO.g.mg * SO.g.playerEyeToHeightRatio, wO[2]]), !QO && (0, ZO.j)() && (0, ZO.f)(PO, OO, wO[0] - CO[0], wO[2] - CO[2]), KO
+         }), RU.setPosition([tU[0], tU[1] + FU.g.Tl * FU.g.playerEyeToHeightRatio, tU[2]]), !qU && (0, DU.m)() && (0, DU.i)(WU, UU, tU[0] - HU[0], tU[2] - HU[2]), RU
```

#### 23. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L235-L236` → after: `L235-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/278.js#L235-L236) · [Before (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/278.js#L235-L236)

```diff
-         const DO = (0, TO.u)(OO) ? [OO] : (0, TO.B)(OO);
-         if (0 === DO.length) throw new Error(`Invalid sound name ${OO} (no sound has it or starts with it)`);
+         const jU = (0, nU.m)(UU) ? [UU] : (0, nU.t)(UU);
+         if (0 === jU.length) throw new Error(`Invalid sound name ${UU} (no sound has it or starts with it)`);
```

#### 24. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L240` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/278.js#L240) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/278.js#L240)

```diff
-         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wO.b;
+         let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tU.e;
```

#### 25. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L244` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/278.js#L244) · [Before (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/278.js#L244)

```diff
-         (0, pO.e)(MO, {
+         (0, fU.b)(eU, {
```

#### 26. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L246` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/278.js#L246) · [Before (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/278.js#L246)

```diff
-           WO: () => TO !== this.idlePreloadGeneration,
+           ZU: () => nU !== this.idlePreloadGeneration,
```

#### 27. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L261` → after: `L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/278.js#L261) · [Before (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/278.js#L261)

```diff
-         for (const IO of null !== (HO = (0, TO.v)(DO)) && void 0 !== HO ? HO : []) {
+         for (const pU of null !== (OU = (0, nU.q)(jU)) && void 0 !== OU ? OU : []) {
```

#### 28. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L268` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/278.js#L268) · [Before (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/278.js#L268)

```diff
-         (0, wO.e)(DO);
+         (0, tU.i)(jU);
```

#### 29. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L273` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/278.js#L273) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/278.js#L273)

```diff
-         (0, CO.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+         (0, HU.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
```

#### 30. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L277` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/278.js#L277) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/278.js#L277)

```diff
-           for (const [DO, MO] of Object.entries(OO)) !XO.c.has((0, TO.o)(DO)) && MO.loaded() && (MO.unloadOnceIdle(), delete OO[DO])
+           for (const [jU, eU] of Object.entries(UU)) !zU.d.has((0, nU.j)(jU)) && eU.loaded() && (eU.unloadOnceIdle(), delete UU[jU])
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/279.js` (kq0h7.48001e13 → a7xjci.ad8fa6df)

- **File**: `bundles/bloxd.io/chunks/js/279.js` (84 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae)

#### 1. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L4)

```diff
-   41706: (OO, DO, MO) => {
+   42097: (UU, jU, eU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L8-L9)

```diff
-     var TO = MO(63),
-       SO = MO(1348),
+     var nU = eU(70),
+       FU = eU(1406),
```

#### 3. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L11-L23` → after: `L11-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L11-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L11-L23) · [Before (L11-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L11-L23)

```diff
-       IO = MO(1489),
-       uO = MO(13),
-       kO = MO(1960),
-       aO = MO(4811),
-       QO = MO(6974),
-       LO = MO(1940),
-       gO = MO(1844),
-       zO = MO(4203),
-       EO = MO(4798),
-       PO = MO(4189),
-       xO = MO(1410),
-       XO = MO(6029),
-       pO = MO(1386);
+       pU = eU(1527),
+       KU = eU(15),
+       TU = eU(2004),
+       wU = eU(4964),
+       qU = eU(7146),
+       uU = eU(1979),
+       AU = eU(1899),
+       lU = eU(4297),
+       JU = eU(4954),
+       WU = eU(4290),
+       aU = eU(1468),
+       zU = eU(6209),
+       fU = eU(1435);
```

#### 4. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L40` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L40) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L40)

```diff
-         className: HO()("GiftBox", `GiftBoxWrap_${DO}`, MO),
+         className: OU()("GiftBox", `GiftBoxWrap_${jU}`, eU),
```

#### 5. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L95-L97` → after: `L95-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L95-L97) · [Before (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L95-L97)

```diff
-     var ZO = MO(6760),
-       KO = MO(4999),
-       UO = MO(3986);
+     var DU = eU(6924),
+       RU = eU(5182),
+       LU = eU(4090);
```

#### 6. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L101) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L101)

```diff
-       return void 0 !== MO ? (0, UO.g)(MO) : DO.superDays > 0 ? OO("paymentHistory:superRankDays", {
+       return void 0 !== eU ? (0, LU.i)(eU) : jU.superDays > 0 ? UU("paymentHistory:superRankDays", {
```

#### 7. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L116` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L116) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L116)

```diff
-       } = (0, IO.E)(), SO = (0, KO.g)(null !== (DO = OO.message) && void 0 !== DO ? DO : "");
+       } = (0, pU.P)(), FU = (0, RU.h)(null !== (jU = UU.message) && void 0 !== jU ? jU : "");
```

#### 8. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L119) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L119)

```diff
-         tier: null !== (MO = OO.tierLabel) && void 0 !== MO ? MO : ""
+         tier: null !== (eU = UU.tierLabel) && void 0 !== eU ? eU : ""
```

#### 9. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L130` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L130) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L130)

```diff
-       } = (0, IO.E)(), SO = AO(DO);
+       } = (0, pU.P)(), FU = cU(jU);
```

#### 10. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L155` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L155) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L155)

```diff
-         children: `"${MO}"`
+         children: `"${eU}"`
```

#### 11. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L169` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L169) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L169)

```diff
-       } = (0, IO.E)(), {
+       } = (0, pU.P)(), {
```

#### 12. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L171` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L171) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L171)

```diff
-       } = (0, uO.n)(["gameState"]), zO = !MO && DO.items.cosmeticPacks.length > 0 && !(0, uO.g)(QO);
+       } = (0, KU.p)(["gameState"]), lU = !eU && jU.items.cosmeticPacks.length > 0 && !(0, KU.h)(qU);
```

#### 13. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L178` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L178) · [Before (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L178)

```diff
-           children: [(0, pO.jsx)(gO.b, {
+           children: [(0, fU.jsx)(AU.c, {
```

#### 14. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L189` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L189) · [Before (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L189)

```diff
-             }), (0, UO.k)(), HO()
+             }), (0, LU.p)(), OU()
```

#### 15. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L201` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L201) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L201)

```diff
-     var yO = MO(38521);
+     var EU = eU(38931);
```

#### 16. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L330` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L330) · [Before (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L330)

```diff
-             transform: `rotate(${OO}deg) translateX(${.3*OO}px)`,
+             transform: `rotate(${UU}deg) translateX(${.3*UU}px)`,
```

#### 17. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L333` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L333) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L333)

```diff
-             transform: `rotate(${-OO}deg) translateX(${.3*-OO}px)`,
+             transform: `rotate(${-UU}deg) translateX(${.3*-UU}px)`,
```

#### 18. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L358` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L358) · [Before (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L358)

```diff
-             transform: `translate(-50%, -50%) scale(${.7+.5*MO})`,
+             transform: `translate(-50%, -50%) scale(${.7+.5*eU})`,
```

#### 19. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L478` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L478) · [Before (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L478)

```diff
-             transform: `translate(${OO}px, ${-OO}px)`
+             transform: `translate(${UU}px, ${-UU}px)`
```

#### 20. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L480` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L480) · [Before (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L480)

```diff
-             transform: `translate(${.7*-OO}px, ${.5*OO}px)`
+             transform: `translate(${.7*-UU}px, ${.5*UU}px)`
```

#### 21. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L482` → after: `L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L482) · [Before (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L482)

```diff
-             transform: `translate(${.4*OO}px, ${.3*OO}px)`
+             transform: `translate(${.4*UU}px, ${.3*UU}px)`
```

#### 22. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L553` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L553) · [Before (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L553)

```diff
-     var qO = MO(5008);
+     var VU = eU(5188);
```

#### 23. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L640` → after: `L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L640) · [Before (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L640)

```diff
-           const MO = OO % 2 === 0 ? TO : .45 * TO,
+           const eU = UU % 2 === 0 ? nU : .45 * nU,
```

#### 24. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L660` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L660) · [Before (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L660)

```diff
-           DO.font = `${Math.round(.8*MO)}px sans-serif`, DO.textAlign = "center", DO.textBaseline = "middle", DO.fillText(OO, MO / 2, MO / 2 + .05 * MO)
+           jU.font = `${Math.round(.8*eU)}px sans-serif`, jU.textAlign = "center", jU.textBaseline = "middle", jU.fillText(UU, eU / 2, eU / 2 + .05 * eU)
```

#### 25. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L710` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L710) · [Before (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L710)

```diff
-         this.canvas = OO, this.options = DO, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
+         this.canvas = UU, this.options = jU, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
```

#### 26. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L714` → after: `L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L714) · [Before (L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L714)

```diff
-           this.frame = this.particles.length > 0 || MO ? requestAnimationFrame(this.fL) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
+           this.frame = this.particles.length > 0 || eU ? requestAnimationFrame(this.yu) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
```

#### 27. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L734-L735` → after: `L734-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L734-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L734-L735) · [Before (L734-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L734-L735)

```diff
-           Gy: 0,
-           vy: 0,
+           fY: 0,
+           dW: 0,
```

#### 28. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L778-L779` → after: `L778-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L778-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L778-L779) · [Before (L778-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L778-L779)

```diff
-             Gy: Math.cos(MO) * HO,
-             vy: Math.sin(MO) * HO,
+             fY: Math.cos(eU) * OU,
+             dW: Math.sin(eU) * OU,
```

#### 29. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L786` → after: `L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L786) · [Before (L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L786)

```diff
-             floorY: SO.bounce ? TO : 1 / 0
+             floorY: FU.bounce ? nU : 1 / 0
```

#### 30. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L796-L797` → after: `L796-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L796-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L796-L797) · [Before (L796-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L796-L797)

```diff
-             Gy: Math.cos(MO) * TO,
-             vy: Math.sin(MO) * TO,
+             fY: Math.cos(eU) * nU,
+             dW: Math.sin(eU) * nU,
```

#### 31. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L819-L820` → after: `L819-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L819-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L819-L820) · [Before (L819-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L819-L820)

```diff
-           Gy: 60 * (Math.random() - .5),
-           vy: bO([160, 320]),
+           fY: 60 * (Math.random() - .5),
+           dW: vU([160, 320]),
```

#### 32. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L832-L833` → after: `L832-L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L832-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L832-L833) · [Before (L832-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L832-L833)

```diff
-           Gy: 20 * (Math.random() - .5),
-           vy: -bO([30, 70]),
+           fY: 20 * (Math.random() - .5),
+           dW: -vU([30, 70]),
```

#### 33. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L848` → after: `L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L848) · [Before (L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L848)

```diff
-         0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.fL), this.canvas.style.visibility = "visible")
+         0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.yu), this.canvas.style.visibility = "visible")
```

#### 34. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L861` → after: `L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L861) · [Before (L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L861)

```diff
-               TO.Gy *= OO, TO.vy = TO.vy * OO + TO.gravity * DO, TO.x += TO.Gy * DO, TO.y += TO.vy * DO, TO.y > TO.floorY && TO.vy > 0 && (TO.y = TO.floorY, TO.vy *= -.35, TO.Gy *= .6, TO.floorY = 1 / 0)
+               nU.fY *= UU, nU.dW = nU.dW * UU + nU.gravity * jU, nU.x += nU.fY * jU, nU.y += nU.dW * jU, nU.y > nU.floorY && nU.dW > 0 && (nU.y = nU.floorY, nU.dW *= -.35, nU.fY *= .6, nU.floorY = 1 / 0)
```

#### 35. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L872` → after: `L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L872) · [Before (L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L872)

```diff
-               TO = "converge" === DO.motion ? .35 + .65 * MO : Math.min(1, 4 * (1 - MO)),
+               nU = "converge" === jU.motion ? .35 + .65 * eU : Math.min(1, 4 * (1 - eU)),
```

#### 36. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L887-L891` → after: `L887-L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L887-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L887-L891) · [Before (L887-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L887-L891)

```diff
-     var OD = MO(4141),
-       DD = MO(2042),
-       MD = MO(2048),
-       TD = MO(3260);
-     var SD = MO(4733);
+     var Uj = eU(4247),
+       jj = eU(2089),
+       ej = eU(2098),
+       nj = eU(3361);
+     var Fj = eU(4880);
```

#### 37. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L900` → after: `L900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L900) · [Before (L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L900)

```diff
-       } = (0, IO.E)(), {
+       } = (0, pU.P)(), {
```

#### 38. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L902` → after: `L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L902) · [Before (L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L902)

```diff
-       } = (0, xO.d)(), {
+       } = (0, aU.b)(), {
```

#### 39. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L907` → after: `L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L907) · [Before (L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L907)

```diff
-       } = (0, uO.n)(["isTouchScreen"]), sO = function(OO) {
+       } = (0, KU.p)(["isTouchScreen"]), SU = function(UU) {
```

#### 40. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L909-L910` → after: `L909-L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L909-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L909-L910) · [Before (L909-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L909-L910)

```diff
-         const MO = qO.g.find((DO => DO.id === OO));
-         return null !== (DO = null === MO || void 0 === MO ? void 0 : MO.id) && void 0 !== DO ? DO : "classic"
+         const eU = VU.h.find((jU => jU.id === UU));
+         return null !== (jU = null === eU || void 0 === eU ? void 0 : eU.id) && void 0 !== jU ? jU : "classic"
```

#### 41. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L913` → after: `L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L913) · [Before (L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L913)

```diff
-       const YO = `${sO}:t${AO}`,
+       const ZU = `${SU}:t${cU}`,
```

#### 42. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L917` → after: `L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L917) · [Before (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L917)

```diff
-           if ((0, OD.h)(OO) ? TO = "rank" : void 0 === MO && OO.premiumCurrency > 0 && (TO = "gems"), void 0 === MO) return {
+           if ((0, Uj.g)(UU) ? nU = "rank" : void 0 === eU && UU.premiumCurrency > 0 && (nU = "gems"), void 0 === eU) return {
```

#### 43. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L961` → after: `L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L961) · [Before (L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L961)

```diff
-       (0, XO.c)("paused"), (0, TO.useEffect)((() => {
+       (0, zU.g)("paused"), (0, nU.useEffect)((() => {
```

#### 44. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L969` → after: `L969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L969) · [Before (L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L969)

```diff
-         const OO = (0, SD.c)(),
+         const UU = (0, Fj.b)(),
```

#### 45. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1021` → after: `L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L1021) · [Before (L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L1021)

```diff
-           (0, ZO.d)(DO)
+           (0, DU.c)(jU)
```

#### 46. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1027` → after: `L1027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L1027) · [Before (L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L1027)

```diff
-             value: `${YO}:${NO}`
+             value: `${ZU}:${IU}`
```

#### 47. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1036` → after: `L1036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L1036) · [Before (L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L1036)

```diff
-       return (0, pO.jsx)(QO.b, {
+       return (0, fU.jsx)(qU.d, {
```

#### 48. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1038` → after: `L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L1038) · [Before (L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L1038)

```diff
-         close: "done" === NO ? uD : LD ? kD : () => {},
+         close: "done" === IU ? Kj : uj ? Tj : () => {},
```

#### 49. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1044` → after: `L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L1044) · [Before (L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L1044)

```diff
-           className: HO()("GiftOpening", `GiftOpeningTier${AO}`, `GiftOpeningPhase_${NO}`),
+           className: OU()("GiftOpening", `GiftOpeningTier${cU}`, `GiftOpeningPhase_${IU}`),
```

#### 50. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1059` → after: `L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR1059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L1059) · [Before (L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L1059)

```diff
-               children: [(0, pO.jsx)(EO.e, {
+               children: [(0, fU.jsx)(JU.b, {
```

#### 51. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1063` → after: `L1063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR1063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L1063) · [Before (L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L1063)

```diff
-                 turntableFromYaw: QD ? null : aO.e.store.yaw,
+                 turntableFromYaw: qj ? null : wU.b.store.yaw,
```

#### 52. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1076` → after: `L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR1076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L1076) · [Before (L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L1076)

```diff
-                 children: (0, pO.jsx)(PO.e, {
+                 children: (0, fU.jsx)(WU.b, {
```

#### 53. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1081` → after: `L1081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR1081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L1081) · [Before (L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L1081)

```diff
-                 children: "gems" === WO.badge ? (0, pO.jsx)(zO.k, {}) : (0, pO.jsx)(gO.b, {
+                 children: "gems" === rU.badge ? (0, fU.jsx)(lU.h, {}) : (0, fU.jsx)(AU.c, {
```

#### 54. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1132` → after: `L1132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR1132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L1132) · [Before (L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L1132)

```diff
-             children: [MO("giftOpening:skip"), " ", (0, pO.jsx)(gO.b, {
+             children: [eU("giftOpening:skip"), " ", (0, fU.jsx)(AU.c, {
```

#### 55. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1148` → after: `L1148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR1148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L1148) · [Before (L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L1148)

```diff
-   38531: (OO, DO, MO) => {
+   38943: (UU, jU, eU) => {
```

#### 56. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1150` → after: `L1150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR1150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L1150) · [Before (L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L1150)

```diff
-       e: () => SO
+       b: () => FU
```

#### 57. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1152` → after: `L1152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR1152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L1152) · [Before (L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L1152)

```diff
-     var TO = MO(3320);
+     var nU = eU(3454);
```

#### 58. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1155` → after: `L1155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR1155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L1155) · [Before (L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L1155)

```diff
-       return OO === (0, TO.f)().pW ? (0, TO.f)().wW : OO
+       return UU === (0, nU.h)().WG ? (0, nU.h)().rG : UU
```

#### 59. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1158` → after: `L1158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR1158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L1158) · [Before (L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L1158)

```diff
-   38521: (OO, DO, MO) => {
+   38931: (UU, jU, eU) => {
```

#### 60. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1163-L1170` → after: `L1163-L1170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR1163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L1163-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L1163-L1170) · [Before (L1163-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L1163-L1170)

```diff
-     var TO = MO(13260),
-       SO = MO(861),
-       HO = MO(7799),
-       IO = MO(13258),
-       uO = MO(38528),
-       kO = MO(38587),
-       aO = MO(38531),
-       QO = MO(398),
+     var nU = eU(13544),
+       FU = eU(938),
+       OU = eU(8051),
+       pU = eU(13538),
+       KU = eU(38939),
+       TU = eU(38993),
+       wU = eU(38943),
+       qU = eU(486),
```

#### 61. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1172-L1182` → after: `L1172-L1182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR1172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L1172-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L1172-L1182) · [Before (L1172-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L1172-L1182)

```diff
-       gO = MO(3320),
-       zO = MO(38582),
-       EO = MO(18),
-       PO = MO(13),
-       xO = MO(38538),
-       XO = MO(38543),
-       pO = MO(38551),
-       wO = MO(38559),
-       CO = MO(38565),
-       ZO = MO(38572),
-       KO = MO(38579);
+       AU = eU(3454),
+       lU = eU(38984),
+       JU = eU(22),
+       WU = eU(15),
+       aU = eU(38947),
+       zU = eU(38949),
+       fU = eU(38957),
+       tU = eU(38959),
+       HU = eU(38969),
+       DU = eU(38974),
+       RU = eU(38980);
```

#### 62. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1207-L1208` → after: `L1207-L1208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR1207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L1207-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L1207-L1208) · [Before (L1207-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L1207-L1208)

```diff
-         this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new kO.f, this._volumeMultiplier.setMultiplierType("globalVolume", DO), this._howl = (0, uO.countDecodesAs)(new HO.Howl({
-           src: [...(0, TO.x)(OO).src],
+         this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new TU.e, this._volumeMultiplier.setMultiplierType("globalVolume", jU), this._howl = (0, KU.countDecodesAs)(new OU.Howl({
+           src: [...(0, nU.r)(UU).src],
```

#### 63. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1216` → after: `L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR1216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L1216) · [Before (L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L1216)

```diff
-         const DO = this._howl.play(IO.e);
+         const jU = this._howl.play(pU.b);
```

#### 64. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1219` → after: `L1219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR1219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L1219) · [Before (L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L1219)

```diff
-         (0, IO.h)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), DO);
+         (0, pU.c)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), jU);
```

#### 65. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1243` → after: `L1243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR1243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L1243) · [Before (L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L1243)

```diff
-             MO = PO.e.get("soundOnFromAd") ? OO : 0;
+             eU = WU.e.get("soundOnFromAd") ? UU : 0;
```

#### 66. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1245` → after: `L1245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L1245) · [Before (L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L1245)

```diff
-             return SO && (0, IO.h)(SO, Math.min(1, MO * this._volumeMultiplier.getTotalMultipliedVal()), DO), TO
+             return FU && (0, pU.c)(FU, Math.min(1, eU * this._volumeMultiplier.getTotalMultipliedVal()), jU), nU
```

#### 67. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1276` → after: `L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L1276) · [Before (L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L1276)

```diff
-             return MO && (0, KO.e)(MO, DO, OO), TO
+             return eU && (0, RU.c)(eU, jU, UU), nU
```

#### 68. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1288` → after: `L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR1288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L1288) · [Before (L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L1288)

```diff
-         (0, IO.k)(this._howl, (() => {
+         (0, pU.f)(this._howl, (() => {
```

#### 69. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1304` → after: `L1304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR1304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L1304) · [Before (L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L1304)

```diff
-           refDistance: kO = zO.h,
+           refDistance: TU = lU.e,
```

#### 70. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1327` → after: `L1327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR1327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L1327) · [Before (L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L1327)

```diff
-         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new xO.d, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, EO.k.subscribe("appManagerUpdated|soundVolume", (OO => {
+         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new aU.d, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, JU.m.subscribe("appManagerUpdated|soundVolume", (UU => {
```

#### 71. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1334-L1336` → after: `L1334-L1336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR1334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L1334-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L1334-L1336) · [Before (L1334-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L1334-L1336)

```diff
-         let HO, IO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (MO = (0, gO.f)()) || void 0 === MO ? void 0 : MO.wW,
-           uO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : zO.e,
-           kO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : zO.h,
+         let OU, pU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (eU = (0, AU.h)()) || void 0 === eU ? void 0 : eU.rG,
+           KU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : lU.d,
+           TU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : lU.e,
```

#### 72. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1339-L1340` → after: `L1339-L1340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR1339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L1339-L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L1339-L1340) · [Before (L1339-L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L1339-L1340)

```diff
-         (0, gO.f)() ? HO = !!Array.isArray(IO) || (0, aO.e)(IO) !== (null === (EO = (0, gO.f)()) || void 0 === EO ? void 0 : EO.wW): HO = !1;
-         const PO = (0, TO.o)(OO),
+         (0, AU.h)() ? OU = !!Array.isArray(pU) || (0, wU.b)(pU) !== (null === (JU = (0, AU.h)()) || void 0 === JU ? void 0 : JU.rG): OU = !1;
+         const WU = (0, nU.j)(UU),
```

#### 73. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1346-L1348` → after: `L1346-L1348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR1346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L1346-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L1346-L1348) · [Before (L1346-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L1346-L1348)

```diff
-         const pO = (0, gO.f)(),
-           wO = Array.isArray(IO) ? IO : pO.pU.gC(IO),
-           CO = pO.pU.gC(pO.wW);
+         const fU = (0, AU.h)(),
+           tU = Array.isArray(pU) ? pU : fU.OE.jR(pU),
+           HU = fU.OE.jR(fU.rG);
```

#### 74. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1353-L1354` → after: `L1353-L1354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR1353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L1353-L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L1353-L1354) · [Before (L1353-L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L1353-L1354)

```diff
-               group: UO.has(PO) ? null : (0, xO.j)(OO),
-               loudness: (0, xO.g)(DO, LO().KQ(wO, CO), kO),
+               group: LU.has(WU) ? null : (0, aU.h)(UU),
+               loudness: (0, aU.f)(jU, uU().Xq(tU, HU), TU),
```

#### 75. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1358` → after: `L1358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR1358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L1358) · [Before (L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L1358)

```diff
-                 return null !== (OO = null === (DO = KO) || void 0 === DO ? void 0 : DO.getDurationMs()) && void 0 !== OO ? OO : 0
+                 return null !== (UU = null === (jU = RU) || void 0 === jU ? void 0 : jU.getDurationMs()) && void 0 !== UU ? UU : 0
```

#### 76. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1376` → after: `L1376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR1376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L1376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L1376) · [Before (L1376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L1376)

```diff
-         }), KO.setPosition([wO[0], wO[1] + SO.g.mg * SO.g.playerEyeToHeightRatio, wO[2]]), !QO && (0, ZO.j)() && (0, ZO.f)(PO, OO, wO[0] - CO[0], wO[2] - CO[2]), KO
+         }), RU.setPosition([tU[0], tU[1] + FU.g.Tl * FU.g.playerEyeToHeightRatio, tU[2]]), !qU && (0, DU.m)() && (0, DU.i)(WU, UU, tU[0] - HU[0], tU[2] - HU[2]), RU
```

#### 77. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1379-L1380` → after: `L1379-L1380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR1379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L1379-L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L1379-L1380) · [Before (L1379-L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L1379-L1380)

```diff
-         const DO = (0, TO.u)(OO) ? [OO] : (0, TO.B)(OO);
-         if (0 === DO.length) throw new Error(`Invalid sound name ${OO} (no sound has it or starts with it)`);
+         const jU = (0, nU.m)(UU) ? [UU] : (0, nU.t)(UU);
+         if (0 === jU.length) throw new Error(`Invalid sound name ${UU} (no sound has it or starts with it)`);
```

#### 78. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1384` → after: `L1384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR1384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L1384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L1384) · [Before (L1384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L1384)

```diff
-         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wO.b;
+         let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tU.e;
```

#### 79. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1388` → after: `L1388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR1388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L1388) · [Before (L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L1388)

```diff
-         (0, pO.e)(MO, {
+         (0, fU.b)(eU, {
```

#### 80. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1390` → after: `L1390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR1390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L1390) · [Before (L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L1390)

```diff
-           WO: () => TO !== this.idlePreloadGeneration,
+           ZU: () => nU !== this.idlePreloadGeneration,
```

#### 81. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1405` → after: `L1405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR1405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L1405) · [Before (L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L1405)

```diff
-         for (const IO of null !== (HO = (0, TO.v)(DO)) && void 0 !== HO ? HO : []) {
+         for (const pU of null !== (OU = (0, nU.q)(jU)) && void 0 !== OU ? OU : []) {
```

#### 82. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1412` → after: `L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR1412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L1412) · [Before (L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L1412)

```diff
-         (0, wO.e)(DO);
+         (0, tU.i)(jU);
```

#### 83. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1417` → after: `L1417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR1417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L1417) · [Before (L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L1417)

```diff
-         (0, CO.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+         (0, HU.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
```

#### 84. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1421` → after: `L1421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR1421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/279.js#L1421) · [Before (L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/279.js#L1421)

```diff
-           for (const [DO, MO] of Object.entries(OO)) !XO.c.has((0, TO.o)(DO)) && MO.loaded() && (MO.unloadOnceIdle(), delete OO[DO])
+           for (const [jU, eU] of Object.entries(UU)) !zU.d.has((0, nU.j)(jU)) && eU.loaded() && (eU.unloadOnceIdle(), delete UU[jU])
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/280.js` (kq0h7.48001e13 → a7xjci.ad8fa6df)

- **File**: `bundles/bloxd.io/chunks/js/280.js` (110 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db)

#### 1. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L4)

```diff
-   41733: (OO, DO, MO) => {
+   42120: (UU, jU, eU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L9-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L9-L10)

```diff
-     MO(4616), MO(39140), MO(39148);
-     var TO = MO(1348),
+     eU(4745), eU(39565), eU(39567);
+     var nU = eU(1406),
```

#### 3. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L12-L34` → after: `L12-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L12-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L12-L34) · [Before (L12-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L12-L34)

```diff
-       HO = MO(63),
-       IO = MO(1489),
-       uO = MO(1804),
-       kO = MO(38521),
-       aO = MO(4101),
-       QO = MO(1844),
-       LO = MO(3204),
-       gO = MO(1940),
-       zO = (MO(5135), MO(2685)),
-       EO = MO(3936),
-       PO = MO(4780),
-       xO = MO(2918),
-       XO = MO(2048),
-       pO = MO(4925),
-       wO = MO(5034),
-       CO = MO(4203),
- ... (7 more removed lines; see GitHub link above)
+       OU = eU(70),
+       pU = eU(1527),
+       KU = eU(1853),
+       TU = eU(38931),
+       wU = eU(4193),
+       qU = eU(1899),
+       uU = eU(3319),
+       AU = eU(1979),
+       lU = (eU(5305), eU(2776)),
+       JU = eU(4040),
+       WU = eU(4929),
+       aU = eU(3039),
+       zU = eU(2098),
+       fU = eU(5088),
+       tU = eU(5228),
+       HU = eU(4297),
+ ... (7 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L37` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L37) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L37)

```diff
-       return OO(`teamRace:team_${DO}`)
+       return UU(`teamRace:team_${jU}`)
```

#### 5. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L41) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L41)

```diff
-       return `TeamRaceTeam-${OO}`
+       return `TeamRaceTeam-${UU}`
```

#### 6. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L50)

```diff
-       } = (0, IO.E)();
+       } = (0, pU.P)();
```

#### 7. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L53` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L53) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L53)

```diff
-         children: [(0, jO.jsx)(RO.c, {
+         children: [(0, XU.jsx)(NU.d, {
```

#### 8. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L74` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L74) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L74)

```diff
-       } = (0, IO.E)(), [TO, uO] = DO.teams, kO = YO(DO), aO = kO[0], [QO, LO] = (0, HO.useState)(50);
+       } = (0, pU.P)(), [nU, KU] = jU.teams, TU = ZU(jU), wU = TU[0], [qU, uU] = (0, OU.useState)(50);
```

#### 9. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L100` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L100) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L100)

```diff
-                   children: (0, jO.jsx)(RO.c, {
+                   children: (0, XU.jsx)(NU.d, {
```

#### 10. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L131` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L131) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L131)

```diff
-               transform: `scaleX(${QO/100})`
+               transform: `scaleX(${qU/100})`
```

#### 11. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L136) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L136)

```diff
-               transform: `translateX(${QO}%)`
+               transform: `translateX(${qU}%)`
```

#### 12. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L150` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L150) · [Before (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L150)

```diff
-       } = (0, IO.E)();
+       } = (0, pU.P)();
```

#### 13. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L152` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L152) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L152)

```diff
-         const OO = (0, IO.g)(TO.code, "teamRace:raceOver", DO.fixAtMs, {
+         const UU = (0, pU.h)(nU.code, "teamRace:raceOver", jU.fixAtMs, {
```

#### 14. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L165` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L165) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L165)

```diff
-         children: [(0, jO.jsx)(QO.b, {
+         children: [(0, XU.jsx)(qU.c, {
```

#### 15. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L167) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L167)

```diff
-         }), (0, jO.jsx)(sO.f, {
+         }), (0, XU.jsx)(SU.d, {
```

#### 16. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L178` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L178) · [Before (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L178)

```diff
-       return null !== (DO = OO.hyperPack) && void 0 !== DO ? DO : null
+       return null !== (jU = UU.hyperPack) && void 0 !== jU ? jU : null
```

#### 17. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L203` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L203) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L203)

```diff
-         return null !== (SO = null === DO ? null : null === (HO = (0, wO.k)(DO)) || void 0 === HO ? void 0 : HO.cosmetics) && void 0 !== SO ? SO : {
+         return null !== (FU = null === jU ? null : null === (OU = (0, tU.j)(jU)) || void 0 === OU ? void 0 : OU.cosmetics) && void 0 !== FU ? FU : {
```

#### 18. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L210` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L210) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L210)

```diff
-       } = qO(OO, DO), kO = null !== (MO = null === IO ? null : null === (TO = (0, wO.k)(IO)) || void 0 === TO ? void 0 : TO.cosmetics) && void 0 !== MO ? MO : XO.e[NO].cosmetics;
+       } = VU(UU, jU), TU = null !== (eU = null === pU ? null : null === (nU = (0, tU.j)(pU)) || void 0 === nU ? void 0 : nU.cosmetics) && void 0 !== eU ? eU : zU.e[IU].cosmetics;
```

#### 19. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L226` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L226) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L226)

```diff
-       } = (0, IO.E)(), {
+       } = (0, pU.P)(), {
```

#### 20. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L232-L233` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L232-L233) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L232-L233)

```diff
-         return null !== (DO = null !== (MO = null === TO ? null : (0, pO.d)(TO)) && void 0 !== MO ? MO : (0, pO.e)("hands", lO)) && void 0 !== DO ? DO : (0, UO.h)(NO)
-       }(MO) : null !== (DO = null === aO ? null : (0, pO.d)(aO)) && void 0 !== DO ? DO : (0, UO.h)(NO), zO = SO()("TeamRaceArt", HO, {
+         return null !== (jU = null !== (eU = null === nU ? null : (0, fU.d)(nU)) && void 0 !== eU ? eU : (0, fU.g)("hands", GU)) && void 0 !== jU ? jU : (0, LU.k)(IU)
+       }(eU) : null !== (jU = null === wU ? null : (0, fU.d)(wU)) && void 0 !== jU ? jU : (0, LU.k)(IU), lU = FU()("TeamRaceArt", OU, {
```

#### 21. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L248` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L248) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L248)

```diff
-         children: [EO, (0, jO.jsx)(QO.b, {
+         children: [JU, (0, XU.jsx)(qU.c, {
```

#### 22. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L281) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L281)

```diff
-         children: (0, jO.jsx)(KO.e, {
+         children: (0, XU.jsx)(RU.d, {
```

#### 23. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L307-L308` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L307-L308) · [Before (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L307-L308)

```diff
-       } = (0, IO.E)(), LO = (0, HO.useRef)(null);
-       return (0, AO.b)(LO), (0, jO.jsxs)("div", {
+       } = (0, pU.P)(), uU = (0, OU.useRef)(null);
+       return (0, cU.d)(uU), (0, XU.jsxs)("div", {
```

#### 24. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L340` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L340) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L340)

```diff
-             transform: `rotate(${45*DO}deg)`
+             transform: `rotate(${45*jU}deg)`
```

#### 25. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L352` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L352) · [Before (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L352)

```diff
-       } = (0, IO.E)();
+       } = (0, pU.P)();
```

#### 26. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L355` → after: `L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L355) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L355)

```diff
-         children: [(0, jO.jsx)(QO.b, {
+         children: [(0, XU.jsx)(qU.c, {
```

#### 27. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L367` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L367) · [Before (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L367)

```diff
-         return null === DO ? OO("teamRace:skinGloves") : (0, ZO.g)(DO)
+         return null === jU ? UU("teamRace:skinGloves") : (0, DU.i)(jU)
```

#### 28. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L369` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L369) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L369)

```diff
-         return null === DO ? OO("teamRace:skinBoots") : (0, ZO.g)(DO)
+         return null === jU ? UU("teamRace:skinBoots") : (0, DU.i)(jU)
```

#### 29. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L371` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L371) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L371)

```diff
-         return null === DO ? OO("teamRace:fullSkin") : (0, ZO.g)(DO)
+         return null === jU ? UU("teamRace:fullSkin") : (0, DU.i)(jU)
```

#### 30. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L384` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L384) · [Before (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L384)

```diff
-       } = (0, IO.E)(), [HO, uO = ""] = SO(DO, {
+       } = (0, pU.P)(), [OU, KU = ""] = FU(jU, {
```

#### 31. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L389` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L389) · [Before (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L389)

```diff
-         children: [HO, void 0 === MO ? (0, jO.jsx)(CO.k, {}) : (0, jO.jsx)(CO.j, {
+         children: [OU, void 0 === eU ? (0, XU.jsx)(HU.h, {}) : (0, XU.jsx)(HU.f, {
```

#### 32. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L407` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L407) · [Before (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L407)

```diff
-       } = (0, IO.E)(), HO = DO.prizes[MO], uO = eO(SO, MO), kO = null === DO.result && DO.own.team === MO && DO.own.superGems > 0 ? vO(nO(DO, DO.own.place)) : null, aO = [{
+       } = (0, pU.P)(), OU = jU.prizes[eU], KU = oU(FU, eU), TU = null === jU.result && jU.own.team === eU && jU.own.superGems > 0 ? MU(dU(jU, jU.own.place)) : null, wU = [{
```

#### 33. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L427` → after: `L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L427) · [Before (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L427)

```diff
-             children: [(0, jO.jsx)(RO.c, {
+             children: [(0, XU.jsx)(NU.d, {
```

#### 34. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L463` → after: `L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L463) · [Before (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L463)

```diff
-       } = (0, IO.E)(), LO = VO(aO, DO, MO);
+       } = (0, pU.P)(), uU = xU(wU, jU, eU);
```

#### 35. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L466` → after: `L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L466) · [Before (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L466)

```diff
-         className: SO()("TeamRaceTier", `TeamRaceTier-${MO}`, uO, {
+         className: FU()("TeamRaceTier", `TeamRaceTier-${eU}`, KU, {
```

#### 36. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L469` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L469) · [Before (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L469)

```diff
-         "aria-label": `${TO}: ${LO}. ${aO("teamRace:seePrize")}`,
+         "aria-label": `${nU}: ${uU}. ${wU("teamRace:seePrize")}`,
```

#### 37. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L485` → after: `L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L485) · [Before (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L485)

```diff
-         }), (0, jO.jsx)(QO.b, {
+         }), (0, XU.jsx)(qU.c, {
```

#### 38. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L501-L502` → after: `L501-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L501-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L501-L502) · [Before (L501-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L501-L502)

```diff
-       (0, zO.usePurchasesAllowed)(), (0, PO.d)();
-       const SO = null !== (DO = MO.hyperBonus) && void 0 !== DO ? DO : null;
+       (0, lU.usePurchasesAllowed)(), (0, WU.k)();
+       const FU = null !== (jU = eU.hyperBonus) && void 0 !== jU ? jU : null;
```

#### 39. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L509` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L509) · [Before (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L509)

```diff
-       }) : (0, EO.i)() && (0, zO.subscriptionsSold)() ? (0, jO.jsx)(xO.b, {
+       }) : (0, JU.l)() && (0, lU.subscriptionsSold)() ? (0, XU.jsx)(aU.e, {
```

#### 40. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L515` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L515) · [Before (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L515)

```diff
-           TO(), (0, EO.p)(void 0, "teamRaceHyperRank")
+           nU(), (0, JU.u)(void 0, "teamRaceHyperRank")
```

#### 41. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L531` → after: `L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L531) · [Before (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L531)

```diff
-       } = (0, IO.E)();
+       } = (0, pU.P)();
```

#### 42. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L540-L542` → after: `L540-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L540-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L540-L542) · [Before (L540-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L540-L542)

```diff
-     var SD = MO(1951),
-       HD = MO(4848),
-       ID = MO(4987);
+     var Fj = eU(1985),
+       Oj = eU(5005),
+       pj = eU(5158);
```

#### 43. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L553` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L553) · [Before (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L553)

```diff
-       } = (0, IO.E)(), kO = DO.prizes[MO], aO = eO(uO, MO), LO = JO(kO, TO);
+       } = (0, pU.P)(), TU = jU.prizes[eU], wU = oU(KU, eU), uU = QU(TU, nU);
```

#### 44. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L561` → after: `L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L561) · [Before (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L561)

```diff
-           children: [(0, jO.jsx)(KO.e, {
+           children: [(0, XU.jsx)(RU.d, {
```

#### 45. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L576` → after: `L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L576) · [Before (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L576)

```diff
-             children: [(0, jO.jsx)(QO.b, {
+             children: [(0, XU.jsx)(qU.c, {
```

#### 46. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L590` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L590) · [Before (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L590)

```diff
-         }), (0, jO.jsx)(gO.X, {
+         }), (0, XU.jsx)(AU.Z, {
```

#### 47. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L621` → after: `L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L621) · [Before (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L621)

```diff
-       } = (0, IO.E)(), {
+       } = (0, pU.P)(), {
```

#### 48. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L658` → after: `L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L658) · [Before (L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L658)

```diff
-       } = (0, IO.E)(), {
+       } = (0, pU.P)(), {
```

#### 49. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L670` → after: `L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L670) · [Before (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L670)

```diff
-           }, null !== pO && `TeamRaceMedal-${pO}`),
+           }, null !== fU && `TeamRaceMedal-${fU}`),
```

#### 50. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L677` → after: `L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L677) · [Before (L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L677)

```diff
-           children: (0, jO.jsx)(HD.h, {
+           children: (0, XU.jsx)(Oj.f, {
```

#### 51. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L687` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L687) · [Before (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L687)

```diff
-         }), (0, jO.jsx)(CO.j, {
+         }), (0, XU.jsx)(HU.f, {
```

#### 52. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L725` → after: `L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L725) · [Before (L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L725)

```diff
-               children: [(0, jO.jsx)(QO.b, {
+               children: [(0, XU.jsx)(qU.c, {
```

#### 53. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L762` → after: `L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L762) · [Before (L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L762)

```diff
-       } = (0, IO.E)(), {
+       } = (0, pU.P)(), {
```

#### 54. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L788` → after: `L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L788) · [Before (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L788)

```diff
-           children: "error" === uO ? zO("teamRace:leaderboardError") : (0, jO.jsx)(SD.c, {})
+           children: "error" === KU ? lU("teamRace:leaderboardError") : (0, XU.jsx)(Fj.e, {})
```

#### 55. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L811` → after: `L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L811) · [Before (L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L811)

```diff
-             rowRef: OO.isOwn ? ZO : void 0
+             rowRef: UU.isOwn ? DU : void 0
```

#### 56. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L845` → after: `L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L845) · [Before (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L845)

```diff
-       } = (0, IO.E)(), [uO, kO] = (0, HO.useState)(DO.own.team), [aO, QO] = kD(DO, DO.own.team), [LO, gO] = (0, HO.useState)({
+       } = (0, pU.P)(), [KU, TU] = (0, OU.useState)(jU.own.team), [wU, qU] = Tj(jU, jU.own.team), [uU, AU] = (0, OU.useState)({
```

#### 57. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L857` → after: `L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L857) · [Before (L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L857)

```diff
-       return null !== aO ? aO : (0, jO.jsxs)("div", {
+       return null !== wU ? wU : (0, XU.jsxs)("div", {
```

#### 58. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L867` → after: `L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L867) · [Before (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L867)

```diff
-         }), (0, jO.jsx)(ID.c, {
+         }), (0, XU.jsx)(pj.b, {
```

#### 59. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L908-L909` → after: `L908-L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L908-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L908-L909) · [Before (L908-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L908-L909)

```diff
-     var PD = MO(7138),
-       xD = MO(7147);
+     var Wj = eU(7300),
+       aj = eU(7307);
```

#### 60. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L929` → after: `L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L929) · [Before (L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L929)

```diff
-       null !== OO.result ? ((0, PD.f)("result", OO.raceId, DO), CD(OO, OO.result, !0)) : (0, PD.e)("intro", OO.raceId, DO) ? ZD(OO) : ((0, PD.f)("intro", OO.raceId, DO), pD((DO => (0, jO.jsx)(UD, {
+       null !== UU.result ? ((0, Wj.d)("result", UU.raceId, jU), Hj(UU, UU.result, !0)) : (0, Wj.b)("intro", UU.raceId, jU) ? Dj(UU) : ((0, Wj.d)("intro", UU.raceId, jU), fj((jU => (0, XU.jsx)(Lj, {
```

#### 61. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L956` → after: `L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L956) · [Before (L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L956)

```diff
-       const MO = (0, xD.d)(!0, !0),
+       const eU = (0, aj.c)(!0, !0),
```

#### 62. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L972` → after: `L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L972) · [Before (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L972)

```diff
-       } = (0, IO.E)(), uO = DO.own.team, kO = eO(TO, uO), [aO, QO] = kD(DO, uO);
+       } = (0, pU.P)(), KU = jU.own.team, TU = oU(nU, KU), [wU, qU] = Tj(jU, KU);
```

#### 63. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L974` → after: `L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L974) · [Before (L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L974)

```diff
-       const LO = OO => (0, IO.g)(HO.code, "teamRace:dates", OO, {
+       const uU = UU => (0, pU.h)(OU.code, "teamRace:dates", UU, {
```

#### 64. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L990` → after: `L990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L990) · [Before (L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L990)

```diff
-             children: [(0, jO.jsx)(tO, {}), (0, jO.jsx)(RO.c, {
+             children: [(0, XU.jsx)(sU, {}), (0, XU.jsx)(NU.d, {
```

#### 65. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1016` → after: `L1016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1016) · [Before (L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1016)

```diff
-         }), (0, jO.jsx)(gO.m, {
+         }), (0, XU.jsx)(AU.o, {
```

#### 66. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1034-L1035` → after: `L1034-L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1034-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1034-L1035) · [Before (L1034-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1034-L1035)

```diff
-       } = (0, IO.E)();
-       return (0, jO.jsxs)(gO.X, {
+       } = (0, pU.P)();
+       return (0, XU.jsxs)(AU.Z, {
```

#### 67. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1049` → after: `L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1049) · [Before (L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1049)

```diff
-         children: [(0, jO.jsx)(QO.b, {
+         children: [(0, XU.jsx)(qU.c, {
```

#### 68. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1062` → after: `L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1062) · [Before (L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1062)

```diff
-       } = (0, IO.E)(), {
+       } = (0, pU.P)(), {
```

#### 69. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1071` → after: `L1071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1071) · [Before (L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1071)

```diff
-           children: [(0, jO.jsx)(RO.c, {
+           children: [(0, XU.jsx)(NU.d, {
```

#### 70. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1104-L1105` → after: `L1104-L1105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1104-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1104-L1105) · [Before (L1104-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1104-L1105)

```diff
-       } = (0, IO.E)(), SO = function(OO) {
-         const DO = (0, xD.d)(!0);
+       } = (0, pU.P)(), FU = function(UU) {
+         const jU = (0, aj.c)(!0);
```

#### 71. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1108` → after: `L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1108) · [Before (L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1108)

```diff
-       return null !== HO ? HO : (0, jO.jsxs)("div", {
+       return null !== OU ? OU : (0, XU.jsxs)("div", {
```

#### 72. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1132` → after: `L1132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1132) · [Before (L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1132)

```diff
-         }), Date.now() < SO.endsAtMs && (0, jO.jsx)(gO.m, {
+         }), Date.now() < FU.endsAtMs && (0, XU.jsx)(AU.o, {
```

#### 73. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1159` → after: `L1159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1159) · [Before (L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1159)

```diff
-       } = (0, IO.E)(), {
+       } = (0, pU.P)(), {
```

#### 74. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1188` → after: `L1188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1188) · [Before (L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1188)

```diff
-       } = (0, IO.E)(), {
+       } = (0, pU.P)(), {
```

#### 75. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1195-L1196` → after: `L1195-L1196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1195-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1195-L1196) · [Before (L1195-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1195-L1196)

```diff
-       } = DO.own, xO = kO === EO, XO = DO.prizes[EO], pO = eO(uO, EO), wO = vO(null !== LO && void 0 !== LO ? LO : "skin"), CO = VO(uO, XO, wO), ZO = null === LO ? null : "rest" === LO ? XO.restPack : XO.topPack, KO = "rest" === LO && !0 === MO.ownHyperPiece, [UO, sO] = kD(DO, EO … [truncated]
-       return XD(HO && null !== LO), null !== UO ? UO : (0, jO.jsxs)("div", {
+       } = jU.own, aU = TU === JU, zU = jU.prizes[JU], fU = oU(KU, JU), tU = MU(null !== uU && void 0 !== uU ? uU : "skin"), HU = xU(KU, zU, tU), DU = null === uU ? null : "rest" === uU ? zU.restPack : zU.topPack, RU = "rest" === uU && !0 === eU.ownHyperPiece, [LU, SU] = Tj(jU, JU … [truncated]
+       return zj(OU && null !== uU), null !== LU ? LU : (0, XU.jsxs)("div", {
```

#### 76. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1204` → after: `L1204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1204) · [Before (L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1204)

```diff
-             children: [(0, jO.jsx)(QO.b, {
+             children: [(0, XU.jsx)(qU.c, {
```

#### 77. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1210` → after: `L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1210) · [Before (L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1210)

```diff
-             children: [(0, jO.jsx)(RO.c, {
+             children: [(0, XU.jsx)(NU.d, {
```

#### 78. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1273` → after: `L1273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1273) · [Before (L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1273)

```diff
-           }), (0, jO.jsx)(gO.m, {
+           }), (0, XU.jsx)(AU.o, {
```

#### 79. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1277` → after: `L1277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1277) · [Before (L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1277)

```diff
-               value: null !== LO && void 0 !== LO ? LO : void 0
+               value: null !== uU && void 0 !== uU ? uU : void 0
```

#### 80. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1280` → after: `L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1280) · [Before (L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1280)

```diff
-               TO(), null !== ZO && (0, aO.b)("packGranted")
+               nU(), null !== DU && (0, wU.c)("packGranted")
```

#### 81. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1288` → after: `L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1288) · [Before (L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1288)

```diff
-   38531: (OO, DO, MO) => {
+   38943: (UU, jU, eU) => {
```

#### 82. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1290` → after: `L1290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1290) · [Before (L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1290)

```diff
-       e: () => SO
+       b: () => FU
```

#### 83. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1292` → after: `L1292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1292) · [Before (L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1292)

```diff
-     var TO = MO(3320);
+     var nU = eU(3454);
```

#### 84. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1295` → after: `L1295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1295) · [Before (L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1295)

```diff
-       return OO === (0, TO.f)().pW ? (0, TO.f)().wW : OO
+       return UU === (0, nU.h)().WG ? (0, nU.h)().rG : UU
```

#### 85. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1298` → after: `L1298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1298) · [Before (L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1298)

```diff
-   38521: (OO, DO, MO) => {
+   38931: (UU, jU, eU) => {
```

#### 86. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1303-L1310` → after: `L1303-L1310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1303-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1303-L1310) · [Before (L1303-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1303-L1310)

```diff
-     var TO = MO(13260),
-       SO = MO(861),
-       HO = MO(7799),
-       IO = MO(13258),
-       uO = MO(38528),
-       kO = MO(38587),
-       aO = MO(38531),
-       QO = MO(398),
+     var nU = eU(13544),
+       FU = eU(938),
+       OU = eU(8051),
+       pU = eU(13538),
+       KU = eU(38939),
+       TU = eU(38993),
+       wU = eU(38943),
+       qU = eU(486),
```

#### 87. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1312-L1322` → after: `L1312-L1322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1312-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1312-L1322) · [Before (L1312-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1312-L1322)

```diff
-       gO = MO(3320),
-       zO = MO(38582),
-       EO = MO(18),
-       PO = MO(13),
-       xO = MO(38538),
-       XO = MO(38543),
-       pO = MO(38551),
-       wO = MO(38559),
-       CO = MO(38565),
-       ZO = MO(38572),
-       KO = MO(38579);
+       AU = eU(3454),
+       lU = eU(38984),
+       JU = eU(22),
+       WU = eU(15),
+       aU = eU(38947),
+       zU = eU(38949),
+       fU = eU(38957),
+       tU = eU(38959),
+       HU = eU(38969),
+       DU = eU(38974),
+       RU = eU(38980);
```

#### 88. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1347-L1348` → after: `L1347-L1348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1347-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1347-L1348) · [Before (L1347-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1347-L1348)

```diff
-         this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new kO.f, this._volumeMultiplier.setMultiplierType("globalVolume", DO), this._howl = (0, uO.countDecodesAs)(new HO.Howl({
-           src: [...(0, TO.x)(OO).src],
+         this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new TU.e, this._volumeMultiplier.setMultiplierType("globalVolume", jU), this._howl = (0, KU.countDecodesAs)(new OU.Howl({
+           src: [...(0, nU.r)(UU).src],
```

#### 89. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1356` → after: `L1356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1356) · [Before (L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1356)

```diff
-         const DO = this._howl.play(IO.e);
+         const jU = this._howl.play(pU.b);
```

#### 90. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1359` → after: `L1359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1359) · [Before (L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1359)

```diff
-         (0, IO.h)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), DO);
+         (0, pU.c)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), jU);
```

#### 91. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1383` → after: `L1383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1383) · [Before (L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1383)

```diff
-             MO = PO.e.get("soundOnFromAd") ? OO : 0;
+             eU = WU.e.get("soundOnFromAd") ? UU : 0;
```

#### 92. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1385` → after: `L1385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1385) · [Before (L1385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1385)

```diff
-             return SO && (0, IO.h)(SO, Math.min(1, MO * this._volumeMultiplier.getTotalMultipliedVal()), DO), TO
+             return FU && (0, pU.c)(FU, Math.min(1, eU * this._volumeMultiplier.getTotalMultipliedVal()), jU), nU
```

#### 93. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1416` → after: `L1416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1416) · [Before (L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1416)

```diff
-             return MO && (0, KO.e)(MO, DO, OO), TO
+             return eU && (0, RU.c)(eU, jU, UU), nU
```

#### 94. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1428` → after: `L1428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1428) · [Before (L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1428)

```diff
-         (0, IO.k)(this._howl, (() => {
+         (0, pU.f)(this._howl, (() => {
```

#### 95. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1444` → after: `L1444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1444) · [Before (L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1444)

```diff
-           refDistance: kO = zO.h,
+           refDistance: TU = lU.e,
```

#### 96. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1467` → after: `L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1467) · [Before (L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1467)

```diff
-         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new xO.d, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, EO.k.subscribe("appManagerUpdated|soundVolume", (OO => {
+         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new aU.d, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, JU.m.subscribe("appManagerUpdated|soundVolume", (UU => {
```

#### 97. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1474-L1476` → after: `L1474-L1476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1474-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1474-L1476) · [Before (L1474-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1474-L1476)

```diff
-         let HO, IO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (MO = (0, gO.f)()) || void 0 === MO ? void 0 : MO.wW,
-           uO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : zO.e,
-           kO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : zO.h,
+         let OU, pU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (eU = (0, AU.h)()) || void 0 === eU ? void 0 : eU.rG,
+           KU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : lU.d,
+           TU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : lU.e,
```

#### 98. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1479-L1480` → after: `L1479-L1480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1479-L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1479-L1480) · [Before (L1479-L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1479-L1480)

```diff
-         (0, gO.f)() ? HO = !!Array.isArray(IO) || (0, aO.e)(IO) !== (null === (EO = (0, gO.f)()) || void 0 === EO ? void 0 : EO.wW): HO = !1;
-         const PO = (0, TO.o)(OO),
+         (0, AU.h)() ? OU = !!Array.isArray(pU) || (0, wU.b)(pU) !== (null === (JU = (0, AU.h)()) || void 0 === JU ? void 0 : JU.rG): OU = !1;
+         const WU = (0, nU.j)(UU),
```

#### 99. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1486-L1488` → after: `L1486-L1488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1486-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1486-L1488) · [Before (L1486-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1486-L1488)

```diff
-         const pO = (0, gO.f)(),
-           wO = Array.isArray(IO) ? IO : pO.pU.gC(IO),
-           CO = pO.pU.gC(pO.wW);
+         const fU = (0, AU.h)(),
+           tU = Array.isArray(pU) ? pU : fU.OE.jR(pU),
+           HU = fU.OE.jR(fU.rG);
```

#### 100. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1493-L1494` → after: `L1493-L1494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1493-L1494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1493-L1494) · [Before (L1493-L1494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1493-L1494)

```diff
-               group: UO.has(PO) ? null : (0, xO.j)(OO),
-               loudness: (0, xO.g)(DO, LO().KQ(wO, CO), kO),
+               group: LU.has(WU) ? null : (0, aU.h)(UU),
+               loudness: (0, aU.f)(jU, uU().Xq(tU, HU), TU),
```

#### 101. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1498` → after: `L1498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1498) · [Before (L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1498)

```diff
-                 return null !== (OO = null === (DO = KO) || void 0 === DO ? void 0 : DO.getDurationMs()) && void 0 !== OO ? OO : 0
+                 return null !== (UU = null === (jU = RU) || void 0 === jU ? void 0 : jU.getDurationMs()) && void 0 !== UU ? UU : 0
```

#### 102. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1516` → after: `L1516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1516) · [Before (L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1516)

```diff
-         }), KO.setPosition([wO[0], wO[1] + SO.g.mg * SO.g.playerEyeToHeightRatio, wO[2]]), !QO && (0, ZO.j)() && (0, ZO.f)(PO, OO, wO[0] - CO[0], wO[2] - CO[2]), KO
+         }), RU.setPosition([tU[0], tU[1] + FU.g.Tl * FU.g.playerEyeToHeightRatio, tU[2]]), !qU && (0, DU.m)() && (0, DU.i)(WU, UU, tU[0] - HU[0], tU[2] - HU[2]), RU
```

#### 103. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1519-L1520` → after: `L1519-L1520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1519-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1519-L1520) · [Before (L1519-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1519-L1520)

```diff
-         const DO = (0, TO.u)(OO) ? [OO] : (0, TO.B)(OO);
-         if (0 === DO.length) throw new Error(`Invalid sound name ${OO} (no sound has it or starts with it)`);
+         const jU = (0, nU.m)(UU) ? [UU] : (0, nU.t)(UU);
+         if (0 === jU.length) throw new Error(`Invalid sound name ${UU} (no sound has it or starts with it)`);
```

#### 104. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1524` → after: `L1524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1524) · [Before (L1524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1524)

```diff
-         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wO.b;
+         let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tU.e;
```

#### 105. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1528` → after: `L1528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1528) · [Before (L1528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1528)

```diff
-         (0, pO.e)(MO, {
+         (0, fU.b)(eU, {
```

#### 106. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1530` → after: `L1530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1530) · [Before (L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1530)

```diff
-           WO: () => TO !== this.idlePreloadGeneration,
+           ZU: () => nU !== this.idlePreloadGeneration,
```

#### 107. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1545` → after: `L1545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1545) · [Before (L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1545)

```diff
-         for (const IO of null !== (HO = (0, TO.v)(DO)) && void 0 !== HO ? HO : []) {
+         for (const pU of null !== (OU = (0, nU.q)(jU)) && void 0 !== OU ? OU : []) {
```

#### 108. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1552` → after: `L1552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1552) · [Before (L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1552)

```diff
-         (0, wO.e)(DO);
+         (0, tU.i)(jU);
```

#### 109. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1557` → after: `L1557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1557) · [Before (L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1557)

```diff
-         (0, CO.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+         (0, HU.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
```

#### 110. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1561` → after: `L1561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/280.js#L1561) · [Before (L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/280.js#L1561)

```diff
-           for (const [DO, MO] of Object.entries(OO)) !XO.c.has((0, TO.o)(DO)) && MO.loaded() && (MO.unloadOnceIdle(), delete OO[DO])
+           for (const [jU, eU] of Object.entries(UU)) !zU.d.has((0, nU.j)(jU)) && eU.loaded() && (eU.unloadOnceIdle(), delete UU[jU])
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/281.js` (kq0h7.48001e13 → a7xjci.ad8fa6df)

- **File**: `bundles/bloxd.io/chunks/js/281.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696)

#### 1. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/281.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/281.js#L4)

```diff
-   38591: (OO, DO, MO) => {
+   38996: (UU, jU, eU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L155` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/281.js#L155) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/281.js#L155)

```diff
-                 IO = 0 === (MO + 1 & 2) ? this.size - 1 - TO : TO;
+                 pU = 0 === (eU + 1 & 2) ? this.size - 1 - nU : nU;
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/282.js` (kq0h7.48001e13 → a7xjci.ad8fa6df)

- **File**: `bundles/bloxd.io/chunks/js/282.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8)

#### 1. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/282.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/282.js#L4)

```diff
-   38828: (OO, DO, MO) => {
+   39260: (UU, jU, eU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L8-L12` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/282.js#L8-L12) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/282.js#L8-L12)

```diff
-     var TO = MO(5307),
-       SO = MO(1489),
-       HO = MO(5342),
-       IO = MO(1940),
-       uO = MO(1386);
+     var nU = eU(5479),
+       FU = eU(1527),
+       OU = eU(5520),
+       pU = eU(1979),
+       KU = eU(1435);
```

#### 3. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/282.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/282.js#L21)

```diff
-       } = (0, SO.E)(), [aO, QO] = (0, HO.k)(), LO = void 0 !== MO && (0, HO.e)();
+       } = (0, FU.P)(), [wU, qU] = (0, OU.h)(), uU = void 0 !== eU && (0, OU.c)();
```

#### 4. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/282.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/282.js#L30)

```diff
-             LO ? (0, HO.i)(DO, {
+             uU ? (0, OU.d)(jU, {
```

#### 5. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/282.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/282.js#L35)

```diff
-             }) : ((0, TO.l)(DO).catch((OO => {
+             }) : ((0, nU.i)(jU).catch((UU => {
```

#### 6. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L40` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/282.js#L40) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/282.js#L40)

```diff
-           children: aO ? kO("general:copied") : LO ? MO : kO("general:copy")
+           children: wU ? TU("general:copied") : uU ? eU : TU("general:copy")
```

#### 7. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/282.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/282.js#L45)

```diff
-   39209: (OO, DO, MO) => {
+   39649: (UU, jU, eU) => {
```

#### 8. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L49-L58` → after: `L49-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L49-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/282.js#L49-L58) · [Before (L49-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/282.js#L49-L58)

```diff
-     var TO = MO(63),
-       SO = MO(38591),
-       HO = MO(815),
-       IO = MO(348),
-       uO = MO(38828),
-       kO = MO(6029),
-       aO = MO(1609),
-       QO = MO(6053),
-       LO = MO(6055),
-       gO = MO(1386);
+     var nU = eU(70),
+       FU = eU(38996),
+       OU = eU(891),
+       pU = eU(417),
+       KU = eU(39260),
+       TU = eU(6209),
+       wU = eU(1666),
+       qU = eU(6231),
+       uU = eU(6239),
+       AU = eU(1435);
```

#### 9. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L63-L65` → after: `L63-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L63-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/282.js#L63-L65) · [Before (L63-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/282.js#L63-L65)

```diff
-         if ((0, LO.l)(window.location.hostname, (0, QO.r)())) return window.location.href;
-         const OO = (0, QO.v)();
-         return null !== OO ? (0, LO.t)(window.location.href, OO) : void 0
+         if ((0, uU.l)(window.location.hostname, (0, qU.p)())) return window.location.href;
+         const UU = (0, qU.s)();
+         return null !== UU ? (0, uU.u)(window.location.href, UU) : void 0
```

#### 10. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/282.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/282.js#L71)

```diff
-           if ((0, HO.n)(IO.e.localDomain)) return IO.e.localDomain;
+           if ((0, OU.o)(pU.b.localDomain)) return pU.b.localDomain;
```

#### 11. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L73` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/282.js#L73) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/282.js#L73)

```diff
-             const OO = await fetch(HO.d, {
+             const UU = await fetch(OU.e, {
```

#### 12. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/282.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/282.js#L84)

```diff
-           MO && DO((0, LO.n)(window.location.href, OO, (0, QO.r)()))
+           eU && jU((0, uU.n)(window.location.href, UU, (0, qU.p)()))
```

#### 13. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/282.js#L101) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/282.js#L101)

```diff
-       })), [DO]), IO = MO.flatMap(((OO, DO) => OO.map(((OO, MO) => OO ? `M${MO} ${DO}h1v1h-1z` : "")))).join("");
+       })), [jU]), pU = eU.flatMap(((UU, jU) => UU.map(((UU, eU) => UU ? `M${eU} ${jU}h1v1h-1z` : "")))).join("");
```

#### 14. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/282.js#L104) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/282.js#L104)

```diff
-         viewBox: `0 0 ${HO} ${HO}`,
+         viewBox: `0 0 ${OU} ${OU}`,
```

#### 15. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L128` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/282.js#L128) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/282.js#L128)

```diff
-       (0, kO.c)("skipped"), (0, TO.useEffect)((() => ((0, aO.s)(zO, {
+       (0, TU.g)("skipped"), (0, nU.useEffect)((() => ((0, wU.B)(lU, {
```

#### 16. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L131` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/282.js#L131) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/282.js#L131)

```diff
-         (0, aO.p)(zO)
+         (0, wU.z)(lU)
```

#### 17. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L141` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/282.js#L141) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/282.js#L141)

```diff
-                 run: (0, LO.h)(SO.current.run, SO.current.at, OO),
+                 run: (0, uU.k)(FU.current.run, FU.current.at, UU),
```

#### 18. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L143` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/282.js#L143) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/282.js#L143)

```diff
-               }, SO.current.run >= LO.b && ((0, QO.d)(), DO())
+               }, FU.current.run >= uU.d && ((0, qU.d)(), jU())
```

#### 19. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L164` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/282.js#L164) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/282.js#L164)

```diff
-   38591: (OO, DO, MO) => {
+   38996: (UU, jU, eU) => {
```

#### 20. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L315` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/282.js#L315) · [Before (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/282.js#L315)

```diff
-                 IO = 0 === (MO + 1 & 2) ? this.size - 1 - TO : TO;
+                 pU = 0 === (eU + 1 & 2) ? this.size - 1 - nU : nU;
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/283.js` (kq0h7.48001e13 → a7xjci.ad8fa6df)

- **File**: `bundles/bloxd.io/chunks/js/283.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e)

#### 1. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/283.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/283.js#L4)

```diff
-   38593: function(OO) {
+   39005: function(UU) {
```

#### 2. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L201-L202` → after: `L201-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/283.js#L201-L202) · [Before (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/283.js#L201-L202)

```diff
-             zO = uO(aO ? gO : LO);
-           return zO || "attemptBoth" !== HO.inversionAttempts && "invertFirst" !== HO.inversionAttempts || (zO = uO(aO ? LO : gO)), zO
+             lU = KU(wU ? AU : uU);
+           return lU || "attemptBoth" !== OU.inversionAttempts && "invertFirst" !== OU.inversionAttempts || (lU = KU(wU ? uU : AU)), lU
```

#### 3. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L212` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/283.js#L212) · [Before (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/283.js#L212)

```diff
-           return OO < DO ? DO : OO > MO ? MO : OO
+           return UU < jU ? jU : UU > eU ? eU : UU
```

#### 4. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L513` → after: `L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/283.js#L513) · [Before (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/283.js#L513)

```diff
-               for (var PO = gO ? HO - 1 - EO : EO, xO = 0; xO < 2; xO++) {
+               for (var WU = AU ? OU - 1 - JU : JU, aU = 0; aU < 2; aU++) {
```

#### 5. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L545` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/283.js#L545) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/283.js#L545)

```diff
-             return LO <= 3 ? QO : void 0
+             return uU <= 3 ? qU : void 0
```

#### 6. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L563` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/283.js#L563) · [Before (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/283.js#L563)

```diff
-             return IO <= 3 ? QO : null
+             return pU <= 3 ? qU : null
```

#### 7. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L751` → after: `L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/283.js#L751) · [Before (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/283.js#L751)

```diff
-                 TO = OO < MO ? OO : MO,
+                 nU = UU < eU ? UU : eU,
```

#### 8. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9525-L9526` → after: `L9525-L9526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9525-L9526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/283.js#L9525-L9526) · [Before (L9525-L9526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/283.js#L9525-L9526)

```diff
-             var wO = QO ? pO : XO,
-               CO = QO ? XO : pO;
+             var tU = qU ? fU : zU,
+               HU = qU ? zU : fU;
```

#### 9. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9684` → after: `L9684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/283.js#L9684) · [Before (L9684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/283.js#L9684)

```diff
-                       }))).length > 0 ? XO[0].bottom = xO : MO.push({
+                       }))).length > 0 ? zU[0].bottom = aU : eU.push({
```

#### 10. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9698` → after: `L9698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/283.js#L9698) · [Before (L9698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/283.js#L9698)

```diff
-                       }))).length > 0 ? XO[0].bottom = xO : IO.push({
+                       }))).length > 0 ? zU[0].bottom = aU : pU.push({
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/284.js` (kq0h7.48001e13 → a7xjci.ad8fa6df)

- **File**: `bundles/bloxd.io/chunks/js/284.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887)

#### 1. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/284.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/284.js#L4)

```diff
-   38604: (OO, DO, MO) => {
+   39020: (UU, jU, eU) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/285.js` (kq0h7.48001e13 → a7xjci.ad8fa6df)

- **File**: `bundles/bloxd.io/chunks/js/285.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2)

#### 1. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/285.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/285.js#L4)

```diff
-   38608: (OO, DO, MO) => {
+   39029: (UU, jU, eU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L66` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/285.js#L66) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/285.js#L66)

```diff
-       }] = await Promise.all([MO.e(286).then((() => MO(38610))), MO.e(196).then((() => MO(10088)))]);
+       }] = await Promise.all([eU.e(286).then((() => eU(39038))), eU.e(196).then((() => eU(10417)))]);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/286.js` (kq0h7.48001e13 → a7xjci.ad8fa6df)

- **File**: `bundles/bloxd.io/chunks/js/286.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469)

#### 1. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/286.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/286.js#L4)

```diff
-   38610: (OO, DO, MO) => {
+   39038: (UU, jU, eU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/286.js#L31) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/286.js#L31)

```diff
-       if ("" === DO || !Number.isFinite(MO)) throw new Error(`Expected skyTime= as seconds from the start of day or one of ${Object.keys(SO).join(", ")}, got "${OO}"`);
+       if ("" === jU || !Number.isFinite(eU)) throw new Error(`Expected skyTime= as seconds from the start of day or one of ${Object.keys(FU).join(", ")}, got "${UU}"`);
```

#### 3. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L40` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/286.js#L40) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/286.js#L40)

```diff
-       if ("" === DO || !Number.isFinite(MO) || MO <= 0) throw new Error(`Expected skyTimePerFrame= in seconds, above 0, got "${DO}"`);
+       if ("" === jU || !Number.isFinite(eU) || eU <= 0) throw new Error(`Expected skyTimePerFrame= in seconds, above 0, got "${jU}"`);
```

#### 4. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/286.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/286.js#L45)

```diff
-     var uO = MO(5639);
+     var KU = eU(5829);
```

#### 5. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L57-L62` → after: `L57-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L57-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/286.js#L57-L62) · [Before (L57-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/286.js#L57-L62)

```diff
-         XO = null !== PO && void 0 !== PO ? PO : "babylon";
-       if ("babylon" !== XO && "lite" !== XO) throw new Error(`Unknown renderer "${XO}" - use babylon or lite`);
-       const pO = null !== (DO = EO.get("backend")) && void 0 !== DO ? DO : aO(XO) ? "webgpu" : "webgl";
-       if ("webgl" !== pO && "webgpu" !== pO) throw new Error(`Unknown backend "${pO}" - use webgl or webgpu`);
-       if (aO(XO) && "webgpu" !== pO) throw new Error(`renderer=${XO} is WebGPU only: drop backend=${pO} or use backend=webgpu`);
-       if ("babylon" === XO && "webgl" !== pO) throw new Error(`Babylon draws only on WebGL: drop backend=${pO}, or use renderer=lite for WebGPU`);
+         zU = null !== WU && void 0 !== WU ? WU : "babylon";
+       if ("babylon" !== zU && "lite" !== zU) throw new Error(`Unknown renderer "${zU}" - use babylon or lite`);
+       const fU = null !== (jU = JU.get("backend")) && void 0 !== jU ? jU : wU(zU) ? "webgpu" : "webgl";
+       if ("webgl" !== fU && "webgpu" !== fU) throw new Error(`Unknown backend "${fU}" - use webgl or webgpu`);
+       if (wU(zU) && "webgpu" !== fU) throw new Error(`renderer=${zU} is WebGPU only: drop backend=${fU} or use backend=webgpu`);
+       if ("babylon" === zU && "webgl" !== fU) throw new Error(`Babylon draws only on WebGL: drop backend=${fU}, or use renderer=lite for WebGPU`);
```

#### 6. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L66` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/286.js#L66) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/286.js#L66)

```diff
-           if (HO.slice(3) === kO) throw new Error(`ls.${kO} is not allowed: use renderer=babylon|lite`);
+           if (OU.slice(3) === TU) throw new Error(`ls.${TU} is not allowed: use renderer=babylon|lite`);
```

#### 7. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L73` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/286.js#L73) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/286.js#L73)

```diff
-         TO: null !== (MO = EO.get("TO")) && void 0 !== MO ? MO : "smoke",
+         OF: null !== (eU = JU.get("OF")) && void 0 !== eU ? eU : "smoke",
```

#### 8. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L78` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/286.js#L78) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/286.js#L78)

```diff
-         iW: UO(EO.get("aa")),
+         mG: LU(JU.get("aa")),
```

#### 9. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L81` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/286.js#L81) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/286.js#L81)

```diff
-         meshWorkers: null !== (uO = CO(EO.get("meshWorkers"))) && void 0 !== uO ? uO : 1,
+         meshWorkers: null !== (KU = HU(JU.get("meshWorkers"))) && void 0 !== KU ? KU : 1,
```

#### 10. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L86` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/286.js#L86) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/286.js#L86)

```diff
-         Xg: xO(EO),
+         XA: aU(JU),
```

#### 11. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L99` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/286.js#L99) · [Before (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/286.js#L99)

```diff
-       if ("" === OO || !Number.isFinite(DO) || DO <= 0 || DO > 90) throw new Error(`Expected sunDegreesPerFrame= in degrees, above 0 and at most 90, got "${OO}"`);
+       if ("" === UU || !Number.isFinite(jU) || jU <= 0 || jU > 90) throw new Error(`Expected sunDegreesPerFrame= in degrees, above 0 and at most 90, got "${UU}"`);
```

#### 12. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L106` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/286.js#L106) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/286.js#L106)

```diff
-       if ("lite" !== MO) throw new Error(`${DO}= needs renderer=lite: shader packs run on Lite only`);
+       if ("lite" !== eU) throw new Error(`${jU}= needs renderer=lite: shader packs run on Lite only`);
```

#### 13. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/286.js#L108) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/286.js#L108)

```diff
-       if ("" === TO || !Number.isFinite(SO) || SO < 0) throw new Error(`Expected ${DO}= in seconds, 0 or more, got "${TO}"`);
+       if ("" === nU || !Number.isFinite(FU) || FU < 0) throw new Error(`Expected ${jU}= in seconds, 0 or more, got "${nU}"`);
```

#### 14. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L120` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/286.js#L120) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/286.js#L120)

```diff
-       if (null === (0, uO.j)(OO)) throw new Error(`Unknown shaderPackPreset "${OO.get("shaderPackPreset")}" - use ${uO.b.join(", ")}`);
+       if (null === (0, KU.g)(UU)) throw new Error(`Unknown shaderPackPreset "${UU.get("shaderPackPreset")}" - use ${KU.b.join(", ")}`);
```

#### 15. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L122` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/286.js#L122) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/286.js#L122)

```diff
-       if (OO.has("shaderPackUrl") || void 0 !== DO) throw new Error("shaderPackPreset= runs its own pack: drop " + (void 0 === DO ? "shaderPackUrl=" : `variants=${DO.trim()}`))
+       if (UU.has("shaderPackUrl") || void 0 !== jU) throw new Error("shaderPackPreset= runs its own pack: drop " + (void 0 === jU ? "shaderPackUrl=" : `variants=${jU.trim()}`))
```

#### 16. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L127` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/286.js#L127) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/286.js#L127)

```diff
-       return (null !== (DO = OO.get("variants")) && void 0 !== DO ? DO : "").split(",").find((OO => OO.trim().startsWith("liteShaderPack")))
+       return (null !== (jU = UU.get("variants")) && void 0 !== jU ? jU : "").split(",").find((UU => UU.trim().startsWith("liteShaderPack")))
```

#### 17. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L133` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/286.js#L133) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/286.js#L133)

```diff
-         TO = null !== (DO = OO.get("shaderPackMode")) && void 0 !== DO ? DO : "strict";
+         nU = null !== (jU = UU.get("shaderPackMode")) && void 0 !== jU ? jU : "strict";
```

#### 18. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L141` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/286.js#L141) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/286.js#L141)

```diff
-         }(TO)) throw new Error(`Unknown shaderPackMode "${TO}" - use strict or allow`);
+         }(nU)) throw new Error(`Unknown shaderPackMode "${nU}" - use strict or allow`);
```

#### 19. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L143` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/286.js#L143) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/286.js#L143)

```diff
-       if (void 0 !== SO) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${SO.trim()}`);
+       if (void 0 !== FU) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${FU.trim()}`);
```

#### 20. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L156` → after: `L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/286.js#L156) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/286.js#L156)

```diff
-         if ("worldgen" !== OO.qL.type) throw new Error(`worldDistance= needs a worldgen scene (groundTruth): ${OO.name}'s world is ${OO.qL.type}`);
+         if ("worldgen" !== UU.Cu.type) throw new Error(`worldDistance= needs a worldgen scene (groundTruth): ${UU.name}'s world is ${UU.Cu.type}`);
```

#### 21. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L158` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/286.js#L158) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/286.js#L158)

```diff
-         if (DO < TO || DO > SO || MO < HO || MO > uO) throw new Error(`worldDistance=${DO},${MO} is outside the client's clamp (horizontal ${TO}-${SO}, vertical ${HO}-${uO})`)
+         if (jU < nU || jU > FU || eU < OU || eU > KU) throw new Error(`worldDistance=${jU},${eU} is outside the client's clamp (horizontal ${nU}-${FU}, vertical ${OU}-${KU})`)
```

#### 22. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L160` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/286.js#L160) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/286.js#L160)

```diff
-       return "worldgen" !== OO.qL.type || null === DO.worldSeed && null === DO.worldCenter && null === IO ? OO : {
+       return "worldgen" !== UU.Cu.type || null === jU.worldSeed && null === jU.worldCenter && null === pU ? UU : {
```

#### 23. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L162-L167` → after: `L162-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L162-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/286.js#L162-L167) · [Before (L162-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/286.js#L162-L167)

```diff
-         qL: {
-           ...OO.qL,
-           seed: null !== (MO = DO.worldSeed) && void 0 !== MO ? MO : OO.qL.seed,
-           center: null !== (TO = DO.worldCenter) && void 0 !== TO ? TO : OO.qL.center,
-           horizontalDistance: null !== (SO = null === IO || void 0 === IO ? void 0 : IO[0]) && void 0 !== SO ? SO : OO.qL.horizontalDistance,
-           verticalDistance: null !== (HO = null === IO || void 0 === IO ? void 0 : IO[1]) && void 0 !== HO ? HO : OO.qL.verticalDistance
+         Cu: {
+           ...UU.Cu,
+           seed: null !== (eU = jU.worldSeed) && void 0 !== eU ? eU : UU.Cu.seed,
+           center: null !== (nU = jU.worldCenter) && void 0 !== nU ? nU : UU.Cu.center,
+           horizontalDistance: null !== (FU = null === pU || void 0 === pU ? void 0 : pU[0]) && void 0 !== FU ? FU : UU.Cu.horizontalDistance,
+           verticalDistance: null !== (OU = null === pU || void 0 === pU ? void 0 : pU[1]) && void 0 !== OU ? OU : UU.Cu.verticalDistance
```

#### 24. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L175` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/286.js#L175) · [Before (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/286.js#L175)

```diff
-       if (!Number.isInteger(DO) || DO <= 0) throw new Error(`Expected a positive integer, got "${OO}"`);
+       if (!Number.isInteger(jU) || jU <= 0) throw new Error(`Expected a positive integer, got "${UU}"`);
```

#### 25. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L182` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/286.js#L182) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/286.js#L182)

```diff
-       if (3 !== DO.length || DO.some((OO => !Number.isFinite(OO)))) throw new Error(`Expected x,y,z, got "${OO}"`);
+       if (3 !== jU.length || jU.some((UU => !Number.isFinite(UU)))) throw new Error(`Expected x,y,z, got "${UU}"`);
```

#### 26. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L189` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/286.js#L189) · [Before (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/286.js#L189)

```diff
-       if (2 !== DO.length || DO.some((OO => !Number.isInteger(OO) || OO <= 0))) throw new Error(`Expected worldDistance=horizontal,vertical in whole chunks, got "${OO}"`);
+       if (2 !== jU.length || jU.some((UU => !Number.isInteger(UU) || UU <= 0))) throw new Error(`Expected worldDistance=horizontal,vertical in whole chunks, got "${UU}"`);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/287.js` (kq0h7.48001e13 → a7xjci.ad8fa6df)

- **File**: `bundles/bloxd.io/chunks/js/287.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1)

#### 1. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/287.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/287.js#L4)

```diff
-   38622: (OO, DO, MO) => {
+   39056: (UU, jU, eU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L9-L11` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/287.js#L9-L11) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/287.js#L9-L11)

```diff
-     var TO = MO(38625),
-       SO = MO(2386),
-       HO = MO(38634);
+     var nU = eU(39064),
+       FU = eU(2471),
+       OU = eU(39071);
```

#### 3. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/287.js#L15) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/287.js#L15)

```diff
-       IO || (IO = !0, (0, SO.reportClientError)("wasm_load", (0, HO.d)(OO, DO, MO, uO, (0, HO.e)()), "JS-mainStall", !0, TO.CAPPED_COUNTS_VISIT_CAP))
+       pU || (pU = !0, (0, FU.reportClientError)("wasm_load", (0, OU.b)(UU, jU, eU, KU, (0, OU.d)()), "JS-mainStall", !0, nU.CAPPED_COUNTS_VISIT_CAP))
```

#### 4. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L22` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/287.js#L22) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/287.js#L22)

```diff
-   38634: (OO, DO, MO) => {
+   39071: (UU, jU, eU) => {
```

#### 5. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/287.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/287.js#L24-L25)

```diff
-       d: () => IO,
-       e: () => HO
+       b: () => pU,
+       d: () => OU
```

#### 6. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/287.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/287.js#L27-L28)

```diff
-     var TO = MO(901),
-       SO = MO(38638);
+     var nU = eU(977),
+       FU = eU(39077);
```

#### 7. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/287.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/287.js#L32)

```diff
-       return null !== (OO = (0, TO.u)()) && void 0 !== OO ? OO : "unknown"
+       return null !== (UU = (0, nU.y)()) && void 0 !== UU ? UU : "unknown"
```

#### 8. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/287.js#L36-L37) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/287.js#L36-L37)

```diff
-       const IO = null === DO ? "untimed" : `${Math.round(DO)} ms`;
-       return `frames stalled, ${MO}, gpu ${(0,SO.b)(HO)}, blocking ${IO}, drawn ${Math.round(OO)} ms apart, timers ${TO.timers}, timer gap ${Math.round(TO.longestGapMs)} ms`
+       const pU = null === jU ? "untimed" : `${Math.round(jU)} ms`;
+       return `frames stalled, ${eU}, gpu ${(0,FU.b)(OU)}, blocking ${pU}, drawn ${Math.round(UU)} ms apart, timers ${nU.timers}, timer gap ${Math.round(nU.longestGapMs)} ms`
```

#### 9. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L40` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/287.js#L40) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/287.js#L40)

```diff
-   38625: (OO, DO, MO) => {
+   39064: (UU, jU, eU) => {
```

#### 10. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L48` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/287.js#L48) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/287.js#L48)

```diff
-     var TO = MO(2386);
+     var nU = eU(2471);
```

#### 11. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L73` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/287.js#L73) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/287.js#L73)

```diff
-   38638: (OO, DO, MO) => {
+   39077: (UU, jU, eU) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/288.js` (kq0h7.48001e13 → a7xjci.ad8fa6df)

- **File**: `bundles/bloxd.io/chunks/js/288.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1)

#### 1. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/288.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/288.js#L4)

```diff
-   38625: (OO, DO, MO) => {
+   39064: (UU, jU, eU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/288.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/288.js#L12)

```diff
-     var TO = MO(2386);
+     var nU = eU(2471);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/289.js` (kq0h7.48001e13 → a7xjci.ad8fa6df)

- **File**: `bundles/bloxd.io/chunks/js/289.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848)

#### 1. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/289.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/289.js#L4)

```diff
-   38762: (OO, DO, MO) => {
+   39188: (UU, jU, eU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/289.js#L9) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/289.js#L9)

```diff
-     var TO = MO(1624);
+     var nU = eU(1679);
```

#### 3. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/289.js#L11) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/289.js#L11)

```diff
-       tools: MO(38766).c,
+       tools: eU(39196).c,
```

#### 4. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/289.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/289.js#L30)

```diff
-         this.host = null !== OO && void 0 !== OO ? OO : SO
+         this.host = null !== UU && void 0 !== UU ? UU : FU
```

#### 5. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L48` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/289.js#L48) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/289.js#L48)

```diff
-     (0, TO.Z)((() => {
+     (0, nU.S)((() => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/290.js` (kq0h7.48001e13 → a7xjci.ad8fa6df)

- **File**: `bundles/bloxd.io/chunks/js/290.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b)

#### 1. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/290.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/290.js#L4)

```diff
-   38766: (OO, DO, MO) => {
+   39196: (UU, jU, eU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/290.js#L10) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/290.js#L10)

```diff
-   38762: (OO, DO, MO) => {
+   39188: (UU, jU, eU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/290.js#L15) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/290.js#L15)

```diff
-     var TO = MO(1624);
+     var nU = eU(1679);
```

#### 4. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/290.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/290.js#L17)

```diff
-       tools: MO(38766).c,
+       tools: eU(39196).c,
```
