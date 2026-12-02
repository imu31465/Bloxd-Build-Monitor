# Changed — Bundle Modifications Report (Part 083 / 083)

- **Updated at**: `2026-12-03T00:33 JST`
- **Part**: `83 / 83` (**84** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 082](part-082.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/main.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f · continued)

- **File**: `bundles/preprod.bloxd.io/main.js` (2053 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78)

#### 1970. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28987-L28991` → after: `L28734-L28738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28734-L28738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L28734-L28738) · [Before (L28987-L28991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L28987-L28991)

```diff
-               gV = null === XV ? fV : `${fV}:${XV}`,
-               jV = null === XV ? IV : `${IV}:${XV}`,
-               ZV = (0, pV.b)(gV, 0, tV.$d.length),
-               cV = (0, pV.b)(jV, 0, tV.de.length),
-               bV = `${tV.$d[ZV]}${tV.de[cV]}`;
+               MU = null === oU ? DU : `${DU}:${oU}`,
+               ZU = null === oU ? VU : `${VU}:${oU}`,
+               nU = (0, RU.d)(MU, 0, qU.ce.length),
+               TU = (0, RU.d)(ZU, 0, qU.ee.length),
+               hU = `${qU.ce[nU]}${qU.ee[TU]}`;
```

#### 1971. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28993` → after: `L28740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L28740) · [Before (L28993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L28993)

```diff
-             return `${bV}${(0,pV.b)(`${VV}:${XV}`,0,Math.pow(10,SV))}`
+             return `${hU}${(0,RU.d)(`${UU}:${oU}`,0,Math.pow(10,kU))}`
```

#### 1972. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29009-L29012` → after: `L28756-L28759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28756-L28759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L28756-L28759) · [Before (L29009-L29012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29009-L29012)

```diff
-           tV.$d.forEach((VV => {
-             if (VV.length > 7) throw new Error(`random name adjective ${VV} is too long`)
-           })), tV.de.forEach((VV => {
-             if (VV.length > 7) throw new Error(`random name noun ${VV} is too long`)
+           qU.ce.forEach((UU => {
+             if (UU.length > 7) throw new Error(`random name adjective ${UU} is too long`)
+           })), qU.ee.forEach((UU => {
+             if (UU.length > 7) throw new Error(`random name noun ${UU} is too long`)
```

#### 1973. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29014` → after: `L28761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L28761) · [Before (L29014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29014)

```diff
-         }, , , , , , , , , (VV, XV, PV) => {
+         }, , , , , , , , (UU, oU, yU) => {
```

#### 1974. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29016` → after: `L28763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L28763) · [Before (L29016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29016)

```diff
-             d: () => LV
+             e: () => pU
```

#### 1975. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29018-L29019` → after: `L28765-L28766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28765-L28766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L28765-L28766) · [Before (L29018-L29019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29018-L29019)

```diff
-           var tV = PV(70),
-             pV = PV(1250),
+           var qU = yU(68),
+             RU = yU(1350),
```

#### 1976. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29021-L29024` → after: `L28768-L28771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28768-L28771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L28768-L28771) · [Before (L29021-L29024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29021-L29024)

```diff
-             IV = PV(1439),
-             SV = PV(24),
-             gV = PV(1445),
-             jV = PV(1447);
+             VU = yU(1532),
+             kU = yU(21),
+             MU = yU(1539),
+             ZU = yU(1541);
```

#### 1977. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29041` → after: `L28788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L28788) · [Before (L29041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29041)

```diff
-           var kV = PV(1452);
+           var PU = yU(1548);
```

#### 1978. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29058` → after: `L28805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L28805) · [Before (L29058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29058)

```diff
-             (0, IV.l)("popup", YV, nV ? null : PV),
+             (0, VU.u)("popup", eU, wU ? null : yU),
```

#### 1979. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29093` → after: `L28840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L28840) · [Before (L29093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29093)

```diff
-             } = (0, SV.k)(["isTouchScreen"]), lV = eV && CV;
+             } = (0, kU.q)(["isTouchScreen"]), rU = KU && sU;
```

#### 1980. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29103` → after: `L28850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L28850) · [Before (L29103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29103)

```diff
-                 if (VV.style.setProperty("--visible-top", `${tV}px`), VV.style.setProperty("--visible-height", `${pV}px`), pV !== XV) {
+                 if (UU.style.setProperty("--visible-top", `${qU}px`), UU.style.setProperty("--visible-height", `${RU}px`), RU !== oU) {
```

#### 1981. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29132` → after: `L28879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L28879) · [Before (L29132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29132)

```diff
-                   className: `MiddleScreenPopup AnimFadeInScaleUp SmallTextLight ${LV}`,
+                   className: `MiddleScreenPopup AnimFadeInScaleUp SmallTextLight ${pU}`,
```

#### 1982. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29141-L29143` → after: `L28888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L28888) · [Before (L29141-L29143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29141-L29143)

```diff
-             e: () => SV,
-             g: () => bV,
-             h: () => cV,
+             f: () => kU,
```

#### 1983. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29145-L29146` → after: `L28890-L28893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28890-L28893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L28890-L28893) · [Before (L29145-L29146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29145-L29146)

```diff
-             k: () => pV,
-             l: () => TV
+             m: () => TU,
+             q: () => PU,
+             t: () => RU,
+             u: () => mU
```

#### 1984. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29148` → after: `L28895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L28895) · [Before (L29148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29148)

```diff
-           var tV = PV(70);
+           var qU = yU(68);
```

#### 1985. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29153` → after: `L28900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L28900) · [Before (L29153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29153)

```diff
-               return null === XV ? VV.id : "string" === typeof XV ? XV : XV()
+               return null === oU ? UU.id : "string" === typeof oU ? oU : oU()
```

#### 1986. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29184` → after: `L28931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L28931) · [Before (L29184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29184)

```diff
-             SV.current || (LV++, SV.current = `${VV}-${LV}`);
+             kU.current || (pU++, kU.current = `${UU}-${pU}`);
```

#### 1987. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29205` → after: `L28952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L28952) · [Before (L29205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29205)

```diff
-                   return "function" === typeof VV ? VV() : null !== VV && void 0 !== VV ? VV : PV
+                   return "function" === typeof UU ? UU() : null !== UU && void 0 !== UU ? UU : yU
```

#### 1988. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29211` → after: `L28958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L28958) · [Before (L29211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29211)

```diff
-         }, , , , , , (VV, XV, PV) => {
+         }, , , , , , , (UU, oU, yU) => {
```

#### 1989. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29234-L29238` → after: `L28981-L28985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28981-L28985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L28981-L28985) · [Before (L29234-L29238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29234-L29238)

```diff
-         }, , , , , (VV, XV, PV) => {
-           VV.exports = PV(1455)
-         }, , , (VV, XV, PV) => {
-           PV(82);
-           var tV = PV(70),
+         }, , , , , , , (UU, oU, yU) => {
+           UU.exports = yU(1556)
+         }, , , , , , , , (UU, oU, yU) => {
+           yU(74);
+           var qU = yU(68),
```

#### 1990. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29270` → after: `L29017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29017) · [Before (L29270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29270)

```diff
-         }, , , (VV, XV, PV) => {
+         }, , , , (UU, oU, yU) => {
```

#### 1991. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29273` → after: `L29020-L29021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29020-L29021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29020-L29021) · [Before (L29273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29273)

```diff
-             d: () => TV,
+             e: () => mU,
+             g: () => pU,
```

#### 1992. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29276` → after: `L29024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29024) · [Before (L29276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29276)

```diff
-             l: () => ZV,
+             n: () => CU,
```

#### 1993. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29278-L29279` → after: `L29026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29026) · [Before (L29278-L29279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29278-L29279)

```diff
-             p: () => cV,
-             t: () => jV,
+             r: () => ZU,
```

#### 1994. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29282-L29283` → after: `L29029-L29030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29029-L29030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29029-L29030) · [Before (L29282-L29283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29282-L29283)

```diff
-           var tV = PV(1462),
-             pV = PV(1470);
+           var qU = yU(1567),
+             RU = yU(1569);
```

#### 1995. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29286-L29287` → after: `L29033-L29034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29033-L29034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29033-L29034) · [Before (L29286-L29287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29286-L29287)

```diff
-             SV = new tV.e,
-             gV = new tV.e;
+             kU = new qU.c,
+             MU = new qU.c;
```

#### 1996. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29291` → after: `L29038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29038) · [Before (L29291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29291)

```diff
-             IV.set(VV, XV), (0, pV.O)().pointerUnlockRequestsChanged(), SV.callEach(XV, "a pointer unlock request listener")
+             VU.set(UU, oU), (0, RU.X)().pointerUnlockRequestsChanged(), kU.callEach(oU, "a pointer unlock request listener")
```

#### 1997. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29299` → after: `L29046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29046) · [Before (L29299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29299)

```diff
-             IV.delete(VV), (0, pV.O)().pointerUnlockRequestsChanged(), gV.callEach(void 0, "a pointer unlock removal listener")
+             VU.delete(UU), (0, RU.X)().pointerUnlockRequestsChanged(), MU.callEach(void 0, "a pointer unlock removal listener")
```

#### 1998. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29328` → after: `L29075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29075) · [Before (L29328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29328)

```diff
-         }, , , , (VV, XV, PV) => {
+         }, , , , , , , (UU, oU, yU) => {
```

#### 1999. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29330` → after: `L29077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29077) · [Before (L29330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29330)

```diff
-             e: () => tV
+             c: () => qU
```

#### 2000. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29351` → after: `L29098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29098) · [Before (L29351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29351)

```diff
-                   console.error(`Error in ${XV}:`, pV)
+                   console.error(`Error in ${oU}:`, RU)
```

#### 2001. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29365` → after: `L29112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29112) · [Before (L29365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29365)

```diff
-         }, , , , , , , , (VV, XV, PV) => {
+         }, , (UU, oU, yU) => {
```

#### 2002. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29367-L29372` → after: `L29114-L29118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29114-L29118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29114-L29118) · [Before (L29367-L29372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29367-L29372)

```diff
-             A: () => OV,
-             B: () => lV,
-             C: () => sV,
-             E: () => uV,
-             H: () => vV,
-             L: () => kV,
+             $: () => xU,
+             D: () => JU,
+             F: () => OU,
+             G: () => rU,
+             K: () => FU,
```

#### 2003. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29374-L29376` → after: `L29120-L29121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29120-L29121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29120-L29121) · [Before (L29374-L29376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29374-L29376)

```diff
-             N: () => LV,
-             O: () => ZV,
-             Q: () => fV,
+             P: () => zU,
+             R: () => PU,
```

#### 2004. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29379` → after: `L29125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29125) · [Before (L29379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29379)

```diff
-             Z: () => IV,
+             _: () => DU,
```

#### 2005. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29385-L29389` → after: `L29134-L29136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29134-L29136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29134-L29136) · [Before (L29385-L29389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29385-L29389)

```diff
-             q: () => EV,
-             s: () => CV,
-             u: () => eV,
-             w: () => UV,
-             y: () => FV
+             r: () => sU,
+             v: () => KU,
+             z: () => lU
```

#### 2006. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29391-L29392` → after: `L29138-L29139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29138-L29139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29138-L29139) · [Before (L29391-L29392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29391-L29392)

```diff
-           var tV = PV(32),
-             pV = PV(1462);
+           var qU = yU(28),
+             RU = yU(1567);
```

#### 2007. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29395` → after: `L29142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29142) · [Before (L29395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29395)

```diff
-             VV.left = XV ? `${XV.rect.left}px` : "0px", VV.top = XV ? `${XV.rect.top}px` : "0px", VV.right = XV ? "auto" : "0px", VV.bottom = XV ? "auto" : "0px", VV.width = XV ? `${XV.bufferSize.width}px` : "", VV.height = XV ? `${XV.bufferSize.height}px` : PV
+             UU.left = oU ? `${oU.rect.left}px` : "0px", UU.top = oU ? `${oU.rect.top}px` : "0px", UU.right = oU ? "auto" : "0px", UU.bottom = oU ? "auto" : "0px", UU.width = oU ? `${oU.bufferSize.width}px` : "", UU.height = oU ? `${oU.bufferSize.height}px` : yU
```

#### 2008. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29401` → after: `L29148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29148) · [Before (L29401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29401)

```diff
-             VV.transformOrigin = "0 0", VV.transform = 1 !== PV || 1 !== tV ? `scale(${PV}, ${tV})` : ""
+             UU.transformOrigin = "0 0", UU.transform = 1 !== yU || 1 !== qU ? `scale(${yU}, ${qU})` : ""
```

#### 2009. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29410` → after: `L29157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29157) · [Before (L29410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29410)

```diff
-               SV = VV ? XV : null
+               kU = UU ? oU : null
```

#### 2010. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29422` → after: `L29169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29169) · [Before (L29422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29422)

```diff
-           const cV = new pV.e;
+           const TU = new RU.c;
```

#### 2011. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29439` → after: `L29186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29186) · [Before (L29439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29439)

```diff
-             tV.j.mZ("gamePlayable")
+             qU.m.MT("gamePlayable")
```

#### 2012. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29445` → after: `L29192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29192) · [Before (L29445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29445)

```diff
-             tV.j.mZ(YV)
+             qU.m.MT(eU)
```

#### 2013. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29449` → after: `L29196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29196) · [Before (L29449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29449)

```diff
-             tV.j.mZ("gameJoined")
+             qU.m.MT("gameJoined")
```

#### 2014. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29453` → after: `L29200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29200) · [Before (L29453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29453)

```diff
-             tV.j.mZ("wasmLoadStep", {
+             qU.m.MT("wasmLoadStep", {
```

#### 2015. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29461` → after: `L29208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29208) · [Before (L29461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29461)

```diff
-             tV.j.mZ("gameCodeLoaded", VV)
+             qU.m.MT("gameCodeLoaded", UU)
```

#### 2016. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29465` → after: `L29212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29212) · [Before (L29465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29465)

```diff
-             tV.j.mZ("viewWait", VV)
+             qU.m.MT("viewWait", UU)
```

#### 2017. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29469` → after: `L29216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29216) · [Before (L29469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29469)

```diff
-             tV.j.mZ("joinAdHoldEnded")
+             qU.m.MT("joinAdHoldEnded")
```

#### 2018. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29479` → after: `L29226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29226) · [Before (L29479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29479)

```diff
-               this.watch = XV, this.listeners = new pV.e, this.stop = null, this.label = void 0, this.fire = VV => {
+               this.watch = oU, this.listeners = new RU.c, this.stop = null, this.label = void 0, this.fire = UU => {
```

#### 2019. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29481` → after: `L29228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29228) · [Before (L29481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29481)

```diff
-               }, this.label = `a shell ${VV} listener`
+               }, this.label = `a shell ${UU} listener`
```

#### 2020. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29525` → after: `L29272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29272) · [Before (L29525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29525)

```diff
-         }, , , , , (VV, XV, PV) => {
+         }, , , , (UU, oU, yU) => {
```

#### 2021. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29531` → after: `L29278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29278) · [Before (L29531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29531)

```diff
-             WT: () => xV,
+             jm: () => cU,
```

#### 2022. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29542-L29551` → after: `L29289-L29298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29289-L29298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29289-L29298) · [Before (L29542-L29551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29542-L29551)

```diff
-           var tV = PV(236),
-             pV = PV(676),
-             fV = PV(1353),
-             IV = PV(749),
-             SV = PV(731),
-             gV = PV(146),
-             jV = PV(1483),
-             ZV = PV(717),
-             cV = PV(1489),
-             bV = PV(1493);
+           var qU = yU(241),
+             RU = yU(741),
+             DU = yU(1456),
+             VU = yU(811),
+             kU = yU(801),
+             MU = yU(142),
+             ZU = yU(1579),
+             nU = yU(794),
+             TU = yU(1588),
+             hU = yU(1594);
```

#### 2023. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29565` → after: `L29312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29312) · [Before (L29565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29565)

```diff
-             return sV() && ((0, tV.d)() || VV() < LV)
+             return FU() && ((0, qU.f)() || UU() < pU)
```

#### 2024. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29567-L29568` → after: `L29314-L29315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29314-L29315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29314-L29315) · [Before (L29567-L29568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29567-L29568)

```diff
-           const UV = YV() || sV() && (0, IV.l)(),
-             CV = null === IV.p ? 10 : 50,
+           const lU = eU() || FU() && (0, VU.k)(),
+             sU = null === VU.n ? 10 : 50,
```

#### 2025. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29583` → after: `L29330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29330) · [Before (L29583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29583)

```diff
-             const PV = null !== (XV = VV.toLowerCase().split("/")[1]) && void 0 !== XV ? XV : "";
+             const yU = null !== (oU = UU.toLowerCase().split("/")[1]) && void 0 !== oU ? oU : "";
```

#### 2026. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29601` → after: `L29348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29348) · [Before (L29601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29601)

```diff
-                   filename: `app:///wasm/${tV[1]}`,
+                   filename: `app:///wasm/${qU[1]}`,
```

#### 2027. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29607` → after: `L29354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29354) · [Before (L29607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29607)

```diff
-                   filename: `app:///${VV.filename.slice(XV.length).split(/[?#]/)[0]}`
+                   filename: `app:///${UU.filename.slice(oU.length).split(/[?#]/)[0]}`
```

#### 2028. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29632-L29633` → after: `L29379-L29380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29379-L29380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29379-L29380) · [Before (L29632-L29633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29632-L29633)

```diff
-                 const VV = (null !== (XV = null === tV || void 0 === tV ? void 0 : tV.frames) && void 0 !== XV ? XV : []).find((VV => wV.test(VV.filename)));
-                 if (VV && (0, jV.j)(VV.filename)) return null
+                 const UU = (null !== (oU = null === qU || void 0 === qU ? void 0 : qU.frames) && void 0 !== oU ? oU : []).find((UU => CU.test(UU.filename)));
+                 if (UU && (0, ZU.o)(UU.filename)) return null
```

#### 2029. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29655-L29656` → after: `L29402-L29403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29402-L29403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29402-L29403) · [Before (L29655-L29656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29655-L29656)

```diff
-               tV && (PV.longest_script_source_url = (0, bV.q)(tV));
-               pV && (PV.longest_script_invoker = (0, bV.i)(pV, fV));
+               qU && (yU.longest_script_source_url = (0, hU.p)(qU));
+               RU && (yU.longest_script_invoker = (0, hU.j)(RU, DU));
```

#### 2030. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29659` → after: `L29406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29406) · [Before (L29659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29659)

```diff
-               "number" === typeof SV && Object.assign(PV, (0, cV.e)(SV, PV));
+               "number" === typeof kU && Object.assign(yU, (0, TU.c)(kU, yU));
```

#### 2031. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29696-L29697` → after: `L29443-L29444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29443-L29444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29443-L29444) · [Before (L29696-L29697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29696-L29697)

```diff
-             return rV ??= PV.e(40).then((() => PV(8159))).then((VV => VV.initializeFaro({
-               url: (0, gV.isDiscordClient)() ? `https://${fV.d.discordDomain}/jotunn/r` : kV,
+             return YU ??= yU.e(41).then((() => yU(8166))).then((UU => UU.initializeFaro({
+               url: (0, MU.isDiscordClient)() ? `https://${DU.b.discordDomain}/jotunn/r` : PU,
```

#### 2032. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29700-L29702` → after: `L29447-L29449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29447-L29449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29447-L29449) · [Before (L29700-L29702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29700-L29702)

```diff
-                 version: String(pV.c),
-                 release: String(pV.c),
-                 environment: (0, tV.d)() ? "preprod" : "prod"
+                 version: String(RU.d),
+                 release: String(RU.d),
+                 environment: (0, qU.f)() ? "preprod" : "prod"
```

#### 2033. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29746` → after: `L29493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29493) · [Before (L29746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29746)

```diff
-                   fV = null !== (XV = (0, ZV.peekVisitSessionId)()) && void 0 !== XV ? XV : null === pV || void 0 === pV ? void 0 : pV.id;
+                   DU = null !== (oU = (0, nU.peekVisitSessionId)()) && void 0 !== oU ? oU : null === RU || void 0 === RU ? void 0 : RU.id;
```

#### 2034. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29810` → after: `L29557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29557) · [Before (L29810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29810)

```diff
-                   ...(0, SV.c)(),
+                   ...(0, kU.e)(),
```

#### 2035. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29814` → after: `L29561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29561) · [Before (L29814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29814)

```diff
-                   return VV instanceof Error ? VV : new Error("string" === typeof VV ? VV : String(VV))
+                   return UU instanceof Error ? UU : new Error("string" === typeof UU ? UU : String(UU))
```

#### 2036. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29816-L29818` → after: `L29563-L29565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29563-L29565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29563-L29565) · [Before (L29816-L29818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29816-L29818)

```diff
-                 pV = `${tV.name}: ${tV.message}`;
-               if ((0, jV.h)(pV)) return;
-               const fV = `${pV}|${JSON.stringify(PV)}`,
+                 RU = `${qU.name}: ${qU.message}`;
+               if ((0, ZU.l)(RU)) return;
+               const DU = `${RU}|${JSON.stringify(yU)}`,
```

#### 2037. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29835` → after: `L29582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29582) · [Before (L29835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29835)

```diff
-         }, , , , , , , , (VV, XV, PV) => {
+         }, , , , , , (UU, oU, yU) => {
```

#### 2038. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29837-L29838` → after: `L29584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29584) · [Before (L29837-L29838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29837-L29838)

```diff
-             e: () => tV,
-             f: () => pV,
+             d: () => qU,
```

#### 2039. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29840-L29842` → after: `L29586-L29589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29586-L29589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29586-L29589) · [Before (L29840-L29842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29840-L29842)

```diff
-             h: () => ZV,
-             i: () => gV,
-             j: () => IV
+             k: () => ZU,
+             l: () => nU,
+             n: () => MU,
+             o: () => VU
```

#### 2040. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29864` → after: `L29611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29611) · [Before (L29864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29864)

```diff
-         }, , , , , , (VV, XV, PV) => {
+         }, , , , , , , , , (UU, oU, yU) => {
```

#### 2041. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29866` → after: `L29613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29613) · [Before (L29866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29866)

```diff
-             e: () => wV,
+             c: () => CU,
```

#### 2042. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29870-L29871` → after: `L29617-L29618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29617-L29618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29617-L29618) · [Before (L29870-L29871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29870-L29871)

```diff
-           var tV = PV(1483);
-           const pV = [...tV.e, "googletagservices.com", "adservice.google", "imasdk.googleapis.com", "nitropay", "amazon-adsystem.com", "adnxs.com", "pubmatic.com", "rubiconproject.com", "criteo", "casalemedia.com", "openx.net", "adsrvr.org", "page-kit.io", "3lift.com", "sharethr … [truncated]
+           var qU = yU(1579);
+           const RU = [...qU.d, "googletagservices.com", "adservice.google", "imasdk.googleapis.com", "nitropay", "amazon-adsystem.com", "adnxs.com", "pubmatic.com", "rubiconproject.com", "criteo", "casalemedia.com", "openx.net", "adsrvr.org", "page-kit.io", "3lift.com", "sharethr … [truncated]
```

#### 2043. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29886-L29888` → after: `L29633-L29635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29633-L29635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29633-L29635) · [Before (L29886-L29888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29886-L29888)

```diff
-             const jV = `.${gV}`,
-               ZV = VV => jV.includes(`.${VV}`);
-             return pV.some(ZV) || tV.f.some((VV => PV.pathname.includes(VV))) ? "ad" : fV.some(ZV) ? "portal" : IV.some(ZV) ? "analytics" : "other"
+             const ZU = `.${MU}`,
+               nU = UU => ZU.includes(`.${UU}`);
+             return RU.some(nU) || qU.g.some((UU => yU.pathname.includes(UU))) ? "ad" : DU.some(nU) ? "portal" : VU.some(nU) ? "analytics" : "other"
```

#### 2044. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29892` → after: `L29639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29639) · [Before (L29892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29892)

```diff
-             return "finished" === VV ? VV : XV.responseEnd <= PV ? "finished" : "started"
+             return "finished" === UU ? UU : oU.responseEnd <= yU ? "finished" : "started"
```

#### 2045. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29899-L29900` → after: `L29646-L29647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29646-L29647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29646-L29647) · [Before (L29899-L29900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29899-L29900)

```diff
-             const pV = null !== (PV = VV.split(">").pop()) && void 0 !== PV ? PV : "",
-               fV = pV.startsWith("#") ? "" : null !== (tV = pV.split(".")[0]) && void 0 !== tV ? tV : "";
+             const RU = null !== (yU = UU.split(">").pop()) && void 0 !== yU ? yU : "",
+               DU = RU.startsWith("#") ? "" : null !== (qU = RU.split(".")[0]) && void 0 !== qU ? qU : "";
```

#### 2046. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29928` → after: `L29675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29675) · [Before (L29928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29928)

```diff
-               const pV = null !== (PV = null === (tV = performance.getEntriesByType("navigation")[0]) || void 0 === tV ? void 0 : tV.activationStart) && void 0 !== PV ? PV : 0,
+               const RU = null !== (yU = null === (qU = performance.getEntriesByType("navigation")[0]) || void 0 === qU ? void 0 : qU.activationStart) && void 0 !== yU ? yU : 0,
```

#### 2047. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29967` → after: `L29714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29714) · [Before (L29967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29967)

```diff
-         }, , , , (VV, XV, PV) => {
+         }, , , , , , (UU, oU, yU) => {
```

#### 2048. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29969-L29970` → after: `L29716-L29717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29716-L29717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29716-L29717) · [Before (L29969-L29970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29969-L29970)

```diff
-             d: () => tV,
-             g: () => ZV,
+             b: () => qU,
+             e: () => nU,
```

#### 2049. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29972` → after: `L29719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29719) · [Before (L29972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29972)

```diff
-             i: () => gV,
+             j: () => MU,
```

#### 2050. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29974-L29975` → after: `L29721-L29722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29721-L29722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29721-L29722) · [Before (L29974-L29975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L29974-L29975)

```diff
-             m: () => fV,
-             q: () => SV
+             l: () => DU,
+             p: () => kU
```

#### 2051. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30002` → after: `L29749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29749) · [Before (L30002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L30002)

```diff
-             return "data:" === XV.protocol ? "data:" : "blob:" === XV.protocol ? `blob:${XV.origin}` : `${XV.protocol}//${XV.host}${XV.pathname}`.slice(0, PV)
+             return "data:" === oU.protocol ? "data:" : "blob:" === oU.protocol ? `blob:${oU.origin}` : `${oU.protocol}//${oU.host}${oU.pathname}`.slice(0, yU)
```

#### 2052. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30007` → after: `L29754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29754) · [Before (L30007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L30007)

```diff
-             return "classic-script" === XV || "module-script" === XV ? SV(VV, PV) : VV.replace(/(\[src=)(.*)(\][^\]]*)$/, ((VV, XV, PV, tV) => `${XV}${function(VV){let XV;try{XV=new URL(VV)}catch{return""}return""===XV.host?"":`
+             return "classic-script" === oU || "module-script" === oU ? kU(UU, yU) : UU.replace(/(\[src=)(.*)(\][^\]]*)$/, ((UU, oU, yU, qU) => `${oU}${function(UU){let oU;try{oU=new URL(UU)}catch{return""}return""===oU.host?"":`
```

#### 2053. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30010` → after: `L29757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/main.js#L29757) · [Before (L30010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/main.js#L30010)

```diff
-                   } //${XV.host}`}(PV)}${tV}`)).slice(0,PV)}function jV(VV){return VV.slice(0,pV)}class ZV{constructor(VV,XV){this.client=VV,this.send=XV,this.worst=null,this.longFrameCount=0,this.sent=!0,this.windowWorst=null,this.windowLongFrameCount=0}onEntry(VV){this.windowLo … [truncated]
+                   } //${oU.host}`}(yU)}${qU}`)).slice(0,yU)}function ZU(UU){return UU.slice(0,RU)}class nU{constructor(UU,oU){this.client=UU,this.send=oU,this.worst=null,this.longFrameCount=0,this.sent=!0,this.windowWorst=null,this.windowLongFrameCount=0}onEntry(UU){this.windowLo … [truncated]
```
