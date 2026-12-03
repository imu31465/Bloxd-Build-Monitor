# Changed — Bundle Modifications Report (Part 117 / 173)

- **Updated at**: `2026-12-04T02:09 JST`
- **Part**: `117 / 173` (**404** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 116](part-116.md) · [Part 118 →](part-118.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/98.js` (gn1nl.b9ab5dee → 0vgmun.d6cc5321 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/98.js` (4954 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec)

#### 3491. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L26986` → after: `L27082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27082) · [Before (L26986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L26986)

```diff
-       return (0, tU.$)(UU) ? "var finalDiffuse: vec3f=clamp(" : "vec3 finalDiffuse=clamp("
+       return (0, WI.bb)(II) ? "var finalDiffuse: vec3f=clamp(" : "vec3 finalDiffuse=clamp("
```

#### 3492. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L26999` → after: `L27095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27095) · [Before (L26999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L26999)

```diff
-       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n    ${(0,tU.Bb)(UU,"vTerrainLambert","float","mediump")}\n    #endif\n`
+       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n    ${(0,WI.Jb)(II,"vTerrainLambert","float","mediump")}\n    #endif\n`
```

#### 3493. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27003-L27005` → after: `L27099-L27101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27099-L27101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27099-L27101) · [Before (L27003-L27005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27003-L27005)

```diff
-       const FU = (0, tU.Jb)(UU, "vNormalW"),
-         aU = (0, tU.zb)(UU, "uDirLights");
-       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n        ${(0,tU.Jb)(UU,"vTerrainLambert")} = ${uU>0?Array.from({length:uU},((UU,uU)=>`
+       const sI = (0, WI.Pb)(II, "vNormalW"),
+         QI = (0, WI.Fb)(II, "uDirLights");
+       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n        ${(0,WI.Pb)(II,"vTerrainLambert")} = ${RI>0?Array.from({length:RI},((II,RI)=>`
```

#### 3494. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27024-L27027` → after: `L27120-L27123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27120-L27123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27120-L27123) · [Before (L27024-L27027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27024-L27027)

```diff
-       const uU = (0, tU.Jb)(UU, "vTerrainLambert"),
-         FU = `abs(${(0,tU.zb)(UU,"uUnshadedLayers")} - ${(0,tU.o)(UU,"vec4","atlasIdxIn")})`,
-         aU = (0, tU.o)(UU, "vec4", "0.5");
-       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n    #ifdef BLOXD_TERRAIN_UNSHADED\n        ${uU} = 1.0;\n    #else\n    #ifdef BLOXD_PLUGIN_ATLAS_TEXTURE\n        if (${(0,tU.F)(UU,`any(lessThan(${FU}, ${aU}))`,`any(${FU} < ${aU})`)}) {\n            ${uU} = 1.0;\n        }\ … [truncated]
+       const RI = (0, WI.Pb)(II, "vTerrainLambert"),
+         sI = `abs(${(0,WI.Fb)(II,"uUnshadedLayers")} - ${(0,WI.l)(II,"vec4","atlasIdxIn")})`,
+         QI = (0, WI.l)(II, "vec4", "0.5");
+       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n    #ifdef BLOXD_TERRAIN_UNSHADED\n        ${RI} = 1.0;\n    #else\n    #ifdef BLOXD_PLUGIN_ATLAS_TEXTURE\n        if (${(0,WI.L)(II,`any(lessThan(${sI}, ${QI}))`,`any(${sI} < ${QI})`)}) {\n            ${RI} = 1.0;\n        }\ … [truncated]
```

#### 3495. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27031` → after: `L27127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27127) · [Before (L27031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27031)

```diff
-       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n    diffuseBase += ${(0,tU.o)(UU,"vec3",(0,tU.T)(UU,"vTerrainLambert"))};\n    #endif\n`
+       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n    diffuseBase += ${(0,WI.l)(II,"vec3",(0,WI.W)(II,"vTerrainLambert"))};\n    #endif\n`
```

#### 3496. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27036-L27037` → after: `L27132-L27133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27132-L27133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27132-L27133) · [Before (L27036-L27037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27036-L27037)

```diff
-         FU = (0, tU.Bb)(UU, "vLightLevels", "vec4", "mediump");
-       return (0, tU.$)(UU) ? `\n    #ifdef BLOXD_LIGHT_WORD\n    attribute aPackedLightLevels: u32;\n    #endif\n    #ifdef BLOXD_LIGHTING\n    #ifndef BLOXD_LIGHT_WORD\n    ${uU}\n    #endif\n    ${FU}\n    #endif\n` : `\n    #ifdef BLOXD_LIGHTING\n    ${uU}\n    ${FU}\n    #end … [truncated]
+         sI = (0, WI.Jb)(II, "vLightLevels", "vec4", "mediump");
+       return (0, WI.bb)(II) ? `\n    #ifdef BLOXD_LIGHT_WORD\n    attribute aPackedLightLevels: u32;\n    #endif\n    #ifdef BLOXD_LIGHTING\n    #ifndef BLOXD_LIGHT_WORD\n    ${RI}\n    #endif\n    ${sI}\n    #endif\n` : `\n    #ifdef BLOXD_LIGHTING\n    ${RI}\n    ${sI}\n    #en … [truncated]
```

#### 3497. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27043-L27044` → after: `L27139-L27140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27139-L27140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27139-L27140) · [Before (L27043-L27044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27043-L27044)

```diff
-             const aU = 1 === FU ? uU : `floor(${uU} / ${gU(FU)})`;
-             return `${(0,tU.db)(UU,aU,"16.0")} / 15.0`
+             const QI = 1 === sI ? RI : `floor(${RI} / ${TI(sI)})`;
+             return `${(0,WI.db)(II,QI,"16.0")} / 15.0`
```

#### 3498. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27046` → after: `L27142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27142) · [Before (L27046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27046)

```diff
-           return `{\n        ${(0,tU.A)(UU,"vec4","lightLevels",(0,tU.o)(UU,"vec4",FU(1),FU(16),FU(256),`floor(${uU} / 4096.0) / 15.0`))}\n\n        ${(0,tU.A)(UU,"float","maxComponent","max(lightLevels.r, max(lightLevels.g, lightLevels.b))")}\n        ${(0,tU.A)(UU,"vec3","block … [truncated]
+           return `{\n        ${(0,WI.E)(II,"vec4","lightLevels",(0,WI.l)(II,"vec4",sI(1),sI(16),sI(256),`floor(${RI} / 4096.0) / 15.0`))}\n\n        ${(0,WI.E)(II,"float","maxComponent","max(lightLevels.r, max(lightLevels.g, lightLevels.b))")}\n        ${(0,WI.E)(II,"vec3","block … [truncated]
```

#### 3499. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27048-L27049` → after: `L27144-L27145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27144-L27145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27144-L27145) · [Before (L27048-L27049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27048-L27049)

```diff
-         FU = (0, tU.Fb)(UU, "aPackedLightLevels");
-       return (0, tU.$)(UU) ? `\n    #ifdef BLOXD_LIGHTING\n    #ifdef BLOXD_LIGHT_WORD\n    ${uU(`f32(${FU} & 0xffffu)`)}\n    #else\n    ${uU(FU)}\n    #endif\n    #endif\n` : `\n    #ifdef BLOXD_LIGHTING\n    ${uU(FU)}\n    #endif\n`
+         sI = (0, WI.Lb)(II, "aPackedLightLevels");
+       return (0, WI.bb)(II) ? `\n    #ifdef BLOXD_LIGHTING\n    #ifdef BLOXD_LIGHT_WORD\n    ${RI(`f32(${sI} & 0xffffu)`)}\n    #else\n    ${RI(sI)}\n    #endif\n    #endif\n` : `\n    #ifdef BLOXD_LIGHTING\n    ${RI(sI)}\n    #endif\n`
```

#### 3500. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27053` → after: `L27149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27149) · [Before (L27053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27053)

```diff
-       return `\n    #ifdef BLOXD_LIGHTING\n    ${(0,tU.Bb)(UU,"vLightLevels","vec4","mediump")}\n    #endif\n`
+       return `\n    #ifdef BLOXD_LIGHTING\n    ${(0,WI.Jb)(II,"vLightLevels","vec4","mediump")}\n    #endif\n`
```

#### 3501. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27057` → after: `L27153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27153) · [Before (L27057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27057)

```diff
-       return (0, tU.gb)(UU, "color", uU)
+       return (0, WI.eb)(II, "color", RI)
```

#### 3502. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27061` → after: `L27157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27157) · [Before (L27061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27061)

```diff
-       return `\n    #ifdef BLOXD_LIGHTING\n    {\n        ${(0,tU.A)(UU,"vec4","lightLevels",(0,tU.T)(UU,"vLightLevels"))}\n        ${dU(UU,"vec4","lightLevels")}\n        ${(0,tU.A)(UU,"vec3","blockLightContrib",KU(UU,"lightLevels.rgb"))}\n        ${(0,tU.A)(UU,"vec3","skyLightC … [truncated]
+       return `\n    #ifdef BLOXD_LIGHTING\n    {\n        ${(0,WI.E)(II,"vec4","lightLevels",(0,WI.W)(II,"vLightLevels"))}\n        ${OI(II,"vec4","lightLevels")}\n        ${(0,WI.E)(II,"vec3","blockLightContrib",zI(II,"lightLevels.rgb"))}\n        ${(0,WI.E)(II,"vec3","skyLightC … [truncated]
```

#### 3503. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27065` → after: `L27161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27161) · [Before (L27065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27065)

```diff
-       return `\n    #ifdef BLOXD_LIGHTING\n    #ifndef BLOXD_UNLIT\n    {\n        ${(0,tU.A)(UU,"vec3","lightResult",`${(0,tU.T)(UU,"vLightAndOpacity")}.xyz`)}\n        ${qU(UU,"lightResult")}\n        ${ZU(UU,"lightResult")}\n    }\n    #endif\n    #endif\n`
+       return `\n    #ifdef BLOXD_LIGHTING\n    #ifndef BLOXD_UNLIT\n    {\n        ${(0,WI.E)(II,"vec3","lightResult",`${(0,WI.W)(II,"vLightAndOpacity")}.xyz`)}\n        ${EI(II,"lightResult")}\n        ${LI(II,"lightResult")}\n    }\n    #endif\n    #endif\n`
```

#### 3504. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27071` → after: `L27167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27167) · [Before (L27071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27071)

```diff
-       return `\n    #ifdef BLOXD_LIGHTING\n    ${(0,tU.A)(UU,"vec4",rU,(0,tU.T)(UU,"vLightLevels"))}\n    ${dU(UU,"vec4",rU)}\n    ${(0,tU.A)(UU,"vec3",IU,(0,tU.o)(UU,"vec3","0.0"))}\n    {\n        ${(0,tU.A)(UU,"vec3","blockLightContrib",KU(UU,`${rU}.rgb`))}\n        ${(0,tU.A) … [truncated]
+       return `\n    #ifdef BLOXD_LIGHTING\n    ${(0,WI.E)(II,"vec4",iI,(0,WI.W)(II,"vLightLevels"))}\n    ${OI(II,"vec4",iI)}\n    ${(0,WI.E)(II,"vec3",mI,(0,WI.l)(II,"vec3","0.0"))}\n    {\n        ${(0,WI.E)(II,"vec3","blockLightContrib",zI(II,`${iI}.rgb`))}\n        ${(0,WI.E) … [truncated]
```

#### 3505. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27076` → after: `L27172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27172) · [Before (L27076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27076)

```diff
-       return `${(0,tU.A)(UU,"float","maxComponent",`max(${uU}.r, max(${uU}.g, ${uU}.b))`)}\n        ${(0,tU.A)(UU,"vec4","lightLevels",(0,tU.o)(UU,"vec4",oU(UU,`${uU}.rgb`,"maxComponent"),`${uU}.w`))}\n        ${dU(UU,"vec4","lightLevels")}`
+       return `${(0,WI.E)(II,"float","maxComponent",`max(${RI}.r, max(${RI}.g, ${RI}.b))`)}\n        ${(0,WI.E)(II,"vec4","lightLevels",(0,WI.l)(II,"vec4",AI(II,`${RI}.rgb`,"maxComponent"),`${RI}.w`))}\n        ${OI(II,"vec4","lightLevels")}`
```

#### 3506. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27080` → after: `L27176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27176) · [Before (L27080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27080)

```diff
-       return `\n    #ifdef BLOXD_LIGHTING\n    {\n        ${MU(UU,uU)}\n        ${(0,tU.Jb)(UU,BU)} = lightLevels;\n    }\n    #endif\n`
+       return `\n    #ifdef BLOXD_LIGHTING\n    {\n        ${BI(II,RI)}\n        ${(0,WI.Pb)(II,DI)} = lightLevels;\n    }\n    #endif\n`
```

#### 3507. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27084` → after: `L27180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27180) · [Before (L27084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27084)

```diff
-       return `\n    #ifdef BLOXD_LIGHTING\n    #ifndef BLOXD_UNLIT\n    ${(0,tU.A)(UU,"vec4",rU,(0,tU.T)(UU,BU))}\n    ${(0,tU.A)(UU,"vec3",IU,(0,tU.o)(UU,"vec3","0.0"))}\n    {\n        ${(0,tU.A)(UU,"vec3","lightResult",`${(0,tU.T)(UU,"vLightAndOpacity")}.xyz`)}\n        ${CU(U … [truncated]
+       return `\n    #ifdef BLOXD_LIGHTING\n    #ifndef BLOXD_UNLIT\n    ${(0,WI.E)(II,"vec4",iI,(0,WI.W)(II,DI))}\n    ${(0,WI.E)(II,"vec3",mI,(0,WI.l)(II,"vec3","0.0"))}\n    {\n        ${(0,WI.E)(II,"vec3","lightResult",`${(0,WI.W)(II,"vLightAndOpacity")}.xyz`)}\n        ${kI(I … [truncated]
```

#### 3508. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27088` → after: `L27184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27184) · [Before (L27088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27088)

```diff
-       return `\n    #ifndef V_LIGHT_AND_OPACITY\n        #define V_LIGHT_AND_OPACITY\n        ${(0,tU.Bb)(UU,"vLightAndOpacity","vec4","mediump")}\n    #endif\n`
+       return `\n    #ifndef V_LIGHT_AND_OPACITY\n        #define V_LIGHT_AND_OPACITY\n        ${(0,WI.Jb)(II,"vLightAndOpacity","vec4","mediump")}\n    #endif\n`
```

#### 3509. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27094` → after: `L27190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27190) · [Before (L27094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27094)

```diff
-       return `\n    #ifdef V_TINT_AND_OPACITY\n        #define BLOXD_OPACITY ${FU}.a\n    #else\n        ${fU(UU)}\n        #define BLOXD_OPACITY ${tU}.w\n    #endif\n`
+       return `\n    #ifdef V_TINT_AND_OPACITY\n        #define BLOXD_OPACITY ${sI}.a\n    #else\n        ${YI(II)}\n        #define BLOXD_OPACITY ${WI}.w\n    #endif\n`
```

#### 3510. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27098` → after: `L27194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27194) · [Before (L27098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27098)

```diff
-       return `\n    #ifndef V_TINT_AND_OPACITY\n        #define V_TINT_AND_OPACITY\n        ${(0,tU.Bb)(UU,"vTintAndOpacity","vec4","lowp")}\n    #endif\n`
+       return `\n    #ifndef V_TINT_AND_OPACITY\n        #define V_TINT_AND_OPACITY\n        ${(0,WI.Jb)(II,"vTintAndOpacity","vec4","lowp")}\n    #endif\n`
```

#### 3511. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27102-L27103` → after: `L27198-L27199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27198-L27199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27198-L27199) · [Before (L27102-L27103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27102-L27103)

```diff
-       const uU = `\n            ${(0,tU.A)(UU,"vec2","pos",`floor(${(0,tU.db)(UU,"position","4.0")})`)}\n            if (pos.y < 0.5) {\n                     if (pos.x < 0.5) { return  1.0 / 16.0; } \n                else if (pos.x < 1.5) { return  9.0 / 16.0; } \n                … [truncated]
-       return `\n    #ifndef BAYER_DITHER_FN\n        #define BAYER_DITHER_FN\n        ${(0,tU.w)(UU,"float","bayerDither",[{name:"position",type:"vec2"}],uU)}\n    #endif\n`
+       const RI = `\n            ${(0,WI.E)(II,"vec2","pos",`floor(${(0,WI.db)(II,"position","4.0")})`)}\n            if (pos.y < 0.5) {\n                     if (pos.x < 0.5) { return  1.0 / 16.0; } \n                else if (pos.x < 1.5) { return  9.0 / 16.0; } \n                … [truncated]
+       return `\n    #ifndef BAYER_DITHER_FN\n        #define BAYER_DITHER_FN\n        ${(0,WI.x)(II,"float","bayerDither",[{name:"position",type:"vec2"}],RI)}\n    #endif\n`
```

#### 3512. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27106` → after: `L27202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27202) · [Before (L27106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27106)

```diff
-   40664: (UU, uU, FU) => {
+   40504: (II, RI, sI) => {
```

#### 3513. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27108-L27110` → after: `L27204-L27205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27204-L27205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27204-L27205) · [Before (L27108-L27110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27108-L27110)

```diff
-       B: () => WU,
-       C: () => iU,
-       F: () => sU,
+       A: () => xI,
+       D: () => SI,
```

#### 3514. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27112-L27113` → after: `L27207-L27208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27207-L27208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27207-L27208) · [Before (L27112-L27113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27112-L27113)

```diff
-       h: () => aU,
-       l: () => bU,
+       f: () => QI,
+       i: () => wI,
```

#### 3515. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27121` → after: `L27217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27217) · [Before (L27121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27121)

```diff
-     var tU = FU(40667);
+     var WI = sI(40510);
```

#### 3516. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27140` → after: `L27236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27236) · [Before (L27140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27140)

```diff
-         const uU = UU.useUbo ? UU : UU.currentEffect;
+         const RI = II.useUbo ? II : II.currentEffect;
```

#### 3517. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27171` → after: `L27267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27267) · [Before (L27171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27171)

```diff
-         uU < 0 ? console.warn(`Terrain unshades 4 atlas layers at most: layer ${UU}'s faces stay shaded`) : (this.values[uU] = UU, this.version++)
+         RI < 0 ? console.warn(`Terrain unshades 4 atlas layers at most: layer ${II}'s faces stay shaded`) : (this.values[RI] = II, this.version++)
```

#### 3518. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27193` → after: `L27289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27289) · [Before (L27193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27193)

```diff
-       for (let FU = 0; FU < UU.lightCount * tU.d; FU += tU.d) uU += UU.lights[FU + tU.l.kind] === tU.h.directional ? 1 : 0;
+       for (let sI = 0; sI < II.lightCount * WI.d; sI += WI.d) RI += II.lights[sI + WI.i.kind] === WI.e.directional ? 1 : 0;
```

#### 3519. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27201` → after: `L27297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27297) · [Before (L27201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27201)

```diff
-       } = UU, gU = tU.l;
+       } = II, TI = WI.i;
```

#### 3520. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27204` → after: `L27300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27300) · [Before (L27204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27204)

```diff
-         if (aU[nU + gU.kind] !== tU.h.directional) continue;
+         if (QI[gI + TI.kind] !== WI.e.directional) continue;
```

#### 3521. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27209` → after: `L27305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27305) · [Before (L27209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27209)

```diff
-           AU = dU > 0 ? -1 / dU : 0;
+           lI = OI > 0 ? -1 / OI : 0;
```

#### 3522. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27224` → after: `L27320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27320) · [Before (L27224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27224)

```diff
-         this.Io = UU, this.dedup = new gU
+         this.dA = II, this.dedup = new TI
```

#### 3523. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27227` → after: `L27323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27323) · [Before (L27227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27227)

```diff
-         this.Io.te && this.dedup.shouldWrite(UU) && function(UU, uU) {
+         this.dA.Dq && this.dedup.shouldWrite(II) && function(II, RI) {
```

#### 3524. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27230` → after: `L27326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27326) · [Before (L27230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27230)

```diff
-         }(UU, this.Io)
+         }(II, this.dA)
```

#### 3525. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27237` → after: `L27333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27333) · [Before (L27237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27237)

```diff
-       return uU || (uU = new pU(new Float32Array(17)), qU.set(UU, uU)), uU.due() && (iU(UU, uU.values), uU.values[16] = UU.te ? 1 : 0, uU.settle()), uU.version
+       return RI || (RI = new eI(new Float32Array(17)), EI.set(II, RI)), RI.due() && (xI(II, RI.values), RI.values[16] = II.Dq ? 1 : 0, RI.settle()), RI.version
```

#### 3526. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27242` → after: `L27338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27338) · [Before (L27242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27242)

```diff
-       uU[0] = UU.ZdU[0], uU[1] = UU.ZdU[1], uU[2] = UU.ZdU[2], uU[3] = UU.RAU, uU[4] = UU.jdU[0], uU[5] = UU.jdU[1], uU[6] = UU.jdU[2], uU[7] = UU.BAU, sU(UU, uU, 8, uU, 12)
+       RI[0] = II.ZOI[0], RI[1] = II.ZOI[1], RI[2] = II.ZOI[2], RI[3] = II.BlI, RI[4] = II.LOI[0], RI[5] = II.LOI[1], RI[6] = II.LOI[2], RI[7] = II.VlI, SI(II, RI, 8, RI, 12)
```

#### 3527. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27247-L27248` → after: `L27343-L27344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27343-L27344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27343-L27344) · [Before (L27247-L27248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27247-L27248)

```diff
-       const nU = null !== (gU = UU.skyLightColourOverride) && void 0 !== gU ? gU : UU.skyLightColour,
-         NU = null !== (pU = UU.ambientLightColourOverride) && void 0 !== pU ? pU : UU.ambientLightColour,
+       const gI = null !== (TI = II.skyLightColourOverride) && void 0 !== TI ? TI : II.skyLightColour,
+         MI = null !== (eI = II.ambientLightColourOverride) && void 0 !== eI ? eI : II.ambientLightColour,
```

#### 3528. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27256` → after: `L27352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27352) · [Before (L27256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27256)

```diff
-   40523: (UU, uU, FU) => {
+   40371: (II, RI, sI) => {
```

#### 3529. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27259` → after: `L27355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27355) · [Before (L27259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27259)

```diff
-         [`BLOXD_PLUGIN_${UU}`]: !0
+         [`BLOXD_PLUGIN_${II}`]: !0
```

#### 3530. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27263` → after: `L27359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27359) · [Before (L27263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27263)

```diff
-       c: () => tU
+       e: () => WI
```

#### 3531. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27266` → after: `L27362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27362) · [Before (L27266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27266)

```diff
-   40632: (UU, uU, FU) => {
+   40465: (II, RI, sI) => {
```

#### 3532. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27268` → after: `L27364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27364) · [Before (L27268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27268)

```diff
-       c: () => NU
+       d: () => MI
```

#### 3533. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27270` → after: `L27366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27366) · [Before (L27270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27270)

```diff
-     var tU = FU(40530);
+     var WI = sI(40378);
```

#### 3534. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27293` → after: `L27389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27389) · [Before (L27293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27293)

```diff
-           if (void 0 === uU) throw new Error(`Cannot size uniform of type "${UU}" - add it to UNIFORM_COMPONENTS`);
+           if (void 0 === RI) throw new Error(`Cannot size uniform of type "${II}" - add it to UNIFORM_COMPONENTS`);
```

#### 3535. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27296-L27297` → after: `L27392-L27393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27392-L27393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27392-L27393) · [Before (L27296-L27297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27296-L27297)

```diff
-         if (UU.arraySize && FU > 4 && 16 !== FU) throw new Error(`Uniform "${UU.name}" cannot be an array of "${UU.type}"`);
-         const nU = (0, tU.$)(uU) ? function(UU) {
+         if (II.arraySize && sI > 4 && 16 !== sI) throw new Error(`Uniform "${II.name}" cannot be an array of "${II.type}"`);
+         const gI = (0, WI.bb)(RI) ? function(II) {
```

#### 3536. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27299` → after: `L27395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27395) · [Before (L27299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27299)

```diff
-           if (!gU.has(uU)) throw new Error(`Uniform type "${UU}" has no WGSL form - MaterialPluginManager would emit "${uU}f"`);
+           if (!TI.has(RI)) throw new Error(`Uniform type "${II}" has no WGSL form - MaterialPluginManager would emit "${RI}f"`);
```

#### 3537. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27312` → after: `L27408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27408) · [Before (L27312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27312)

```diff
-       if ((0, tU.$)(FU)) return {
+       if ((0, WI.bb)(sI)) return {
```

#### 3538. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27317-L27318` → after: `L27413-L27414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27413-L27414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27413-L27414) · [Before (L27317-L27318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27317-L27318)

```diff
-           const uU = UU.arraySize ? `[${UU.arraySize}]` : "";
-           return `uniform ${UU.type} ${UU.name}${uU};`
+           const RI = II.arraySize ? `[${II.arraySize}]` : "";
+           return `uniform ${II.type} ${II.name}${RI};`
```

#### 3539. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27323` → after: `L27419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27419) · [Before (L27323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27323)

```diff
-         if (uU) throw new Error(`Fragment uniform "${uU.name}" must not be highp`)
+         if (RI) throw new Error(`Fragment uniform "${RI.name}" must not be highp`)
```

#### 3540. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27338` → after: `L27434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27434) · [Before (L27338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27338)

```diff
-   40584: (UU, uU, FU) => {
+   40432: (II, RI, sI) => {
```

#### 3541. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27341-L27343` → after: `L27438-L27439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27438-L27439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27438-L27439) · [Before (L27341-L27343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27341-L27343)

```diff
-       F: () => yU,
-       I: () => sU,
-       L: () => GU,
+       G: () => HI,
+       J: () => CI,
```

#### 3542. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27346-L27350` → after: `L27442-L27444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27442-L27444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27442-L27444) · [Before (L27346-L27350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27346-L27350)

```diff
-       O: () => zU,
-       S: () => JU,
-       W: () => QU,
-       X: () => EU,
-       d: () => SU,
+       R: () => nI,
+       U: () => FI,
+       V: () => KI,
```

#### 3543. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27354-L27356` → after: `L27450-L27451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27450-L27451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27450-L27451) · [Before (L27354-L27356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27354-L27356)

```diff
-       l: () => ZU,
-       n: () => cU,
-       o: () => xU,
+       k: () => dI,
+       m: () => JI,
```

#### 3544. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27358` → after: `L27453-L27454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27453-L27454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27453-L27454) · [Before (L27358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27358)

```diff
-       s: () => LU,
+       q: () => qI,
+       r: () => zI,
```

#### 3545. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27362-L27373` → after: `L27458-L27469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27458-L27469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27458-L27469) · [Before (L27362-L27373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27362-L27373)

```diff
-     var tU = FU(40512),
-       aU = FU(40392),
-       gU = FU(40546),
-       pU = FU(40591),
-       nU = FU(40563),
-       NU = FU(40577),
-       dU = FU(40574),
-       AU = FU(40570),
-       oU = FU(40597);
- 
-     function WU(UU) {
-       const uU = (0, nU.jb)(UU);
+     var WI = sI(40346),
+       QI = sI(40238),
+       TI = sI(40394),
+       eI = sI(40437),
+       gI = sI(40412),
+       MI = sI(40430),
+       OI = sI(40422),
+       lI = sI(40415),
+       AI = sI(40442);
+ 
+     function cI(II) {
+       const RI = (0, gI.Y)(II);
```

#### 3546. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27375` → after: `L27471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27471) · [Before (L27375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27375)

```diff
-       const FU = new nU.n(UU.name);
+       const sI = new gI.k(II.name);
```

#### 3547. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27381` → after: `L27477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27477) · [Before (L27381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27381)

```diff
-         for (const tU of nU.l) UU[tU] = uU[tU];
+         for (const WI of gI.j) II[WI] = RI[WI];
```

#### 3548. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27384-L27385` → after: `L27480-L27481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27480-L27481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27480-L27481) · [Before (L27384-L27385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27384-L27385)

```diff
-         if (FU) throw new Error(`${uU.name} has textures adopt does not take`);
-         (0, nU.ob)(UU, "diffuseTexture", uU.diffuseTexture ? KU(uU.diffuseTexture) : null), (0, nU.ob)(UU, "opacityTexture", uU.opacityTexture ? KU(uU.opacityTexture) : null), (0, nU.ob)(UU, "emissiveTexture", uU.emissiveTexture ? KU(uU.emissiveTexture) : null),
+         if (sI) throw new Error(`${RI.name} has textures adopt does not take`);
+         (0, gI.bb)(II, "diffuseTexture", RI.diffuseTexture ? zI(RI.diffuseTexture) : null), (0, gI.bb)(II, "opacityTexture", RI.opacityTexture ? zI(RI.opacityTexture) : null), (0, gI.bb)(II, "emissiveTexture", RI.emissiveTexture ? zI(RI.emissiveTexture) : null),
```

#### 3549. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27389-L27390` → after: `L27485-L27486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27485-L27486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27485-L27486) · [Before (L27389-L27390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27389-L27390)

```diff
-             const aU = tU.getClassName() === AU.d.className,
-               pU = aU ? AU.d : (0, gU.h)(tU.name),
+             const QI = WI.getClassName() === lI.c.className,
+               eI = QI ? lI.c : (0, TI.i)(WI.name),
```

#### 3550. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27392` → after: `L27488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27488) · [Before (L27392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27392)

```diff
-             if (!pU || aU && nU) throw new Error(`${uU.name}'s plugin ${tU.name} has no model feature`);
+             if (!eI || QI && gI) throw new Error(`${RI.name}'s plugin ${WI.name} has no model feature`);
```

#### 3551. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27407` → after: `L27503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27503) · [Before (L27407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27407)

```diff
-       const tU = (0, NU.ab)(UU);
+       const WI = (0, MI.eb)(II);
```

#### 3552. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27410` → after: `L27506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27506) · [Before (L27410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27410)

```diff
-         gU = null !== (uU = aU.url) && void 0 !== uU ? uU : "",
+         TI = null !== (RI = QI.url) && void 0 !== RI ? RI : "",
```

#### 3553. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27415` → after: `L27511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27511) · [Before (L27415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27415)

```diff
-           data: ArrayBuffer.isView(pU) ? pU : null
+           data: ArrayBuffer.isView(eI) ? eI : null
```

#### 3554. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27420` → after: `L27516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27516) · [Before (L27420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27420)

```diff
-         dU = new NU.m(UU.isCube ? "cube" : UU.is2DArray ? "2d-array" : "2d", nU, {
+         OI = new MI.l(II.isCube ? "cube" : II.is2DArray ? "2d-array" : "2d", gI, {
```

#### 3555. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27425` → after: `L27521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27521) · [Before (L27425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27425)

```diff
-           invertY: null !== (FU = UU.invertY) && void 0 !== FU ? FU : null
+           invertY: null !== (sI = II.invertY) && void 0 !== sI ? sI : null
```

#### 3556. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27433` → after: `L27529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27529) · [Before (L27433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27433)

```diff
-       return null !== (uU = (0, NU.Z)(UU)) && void 0 !== uU ? uU : eU(UU)
+       return null !== (RI = (0, MI.cb)(II)) && void 0 !== RI ? RI : XI(II)
```

#### 3557. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27441` → after: `L27537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27537) · [Before (L27441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27441)

```diff
-       return (0, dU.f)(UU).canvas(UU, uU, FU)
+       return (0, OI.d)(II).canvas(II, RI, sI)
```

#### 3558. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27463` → after: `L27559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27559) · [Before (L27463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27463)

```diff
-       UU.released || ((0, pU.e)(UU.source.canvas), null === (tU = UU.mirror) || void 0 === tU || tU.update(uU, FU), (0, NU.n)(UU, uU, FU))
+       II.released || ((0, eI.g)(II.source.canvas), null === (WI = II.mirror) || void 0 === WI || WI.update(RI, sI), (0, MI.m)(II, RI, sI))
```

#### 3559. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27480-L27481` → after: `L27576-L27577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27576-L27577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27576-L27577) · [Before (L27480-L27481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27480-L27481)

```diff
-       null === FU || void 0 === FU || FU.uL().updateTextureSamplingMode(uU, FU, !1);
-       const tU = (0, NU.ab)(UU);
+       null === sI || void 0 === sI || sI.iJ().updateTextureSamplingMode(RI, sI, !1);
+       const WI = (0, MI.eb)(II);
```

#### 3560. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27491` → after: `L27587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27587) · [Before (L27491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27491)

```diff
-       return uU._cachedTextureMatrix = void 0, uU._rowGenerationMatrix = void 0, uU._cachedUOffset = Number.NaN, uU.vY = () => null, uU.getTextureMatrix().m
+       return RI._cachedTextureMatrix = void 0, RI._rowGenerationMatrix = void 0, RI._cachedUOffset = Number.NaN, RI.rU = () => null, RI.getTextureMatrix().m
```

#### 3561. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27494` → after: `L27590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27590) · [Before (L27494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27494)

```diff
-       hU = [aU.tL.Zero(), aU.tL.Zero(), aU.tL.Zero()];
+       vI = [QI.VJ.Zero(), QI.VJ.Zero(), QI.VJ.Zero()];
```

#### 3562. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27512-L27513` → after: `L27608-L27609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27608-L27609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27608-L27609) · [Before (L27512-L27513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27512-L27513)

```diff
-         ]) aU.tL.TransformCoordinatesFromFloatsToRef(KU * gU - NU * gU, xU * pU - dU * pU, -.5, PU, LU), LU.x += NU * gU + FU, LU.y += dU * pU + tU, LU.z += .5;
-       oU.ddU(AU), WU.ddU(AU), UU.set([oU.x, oU.y, oU.z, 0, WU.x, WU.y, WU.z, 0, AU.x, AU.y, AU.z, 0, 0, 0, 0, 1])
+         ]) QI.VJ.TransformCoordinatesFromFloatsToRef(zI * TI - MI * TI, JI * eI - OI * eI, -.5, pI, qI), qI.x += MI * TI + sI, qI.y += OI * eI + WI, qI.z += .5;
+       AI.MOI(lI), cI.MOI(lI), II.set([AI.x, AI.y, AI.z, 0, cI.x, cI.y, cI.z, 0, lI.x, lI.y, lI.z, 0, 0, 0, 0, 1])
```

#### 3563. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27517` → after: `L27613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27613) · [Before (L27517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27517)

```diff
-       const FU = (0, nU.jb)(UU),
+       const sI = (0, gI.Y)(II),
```

#### 3564. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27521` → after: `L27617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27617) · [Before (L27521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27521)

```diff
-         const UU = (0, NU.K)(tU.matrix);
+         const II = (0, MI.J)(WI.matrix);
```

#### 3565. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27523` → after: `L27619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27619) · [Before (L27523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27523)

```diff
-         if (tU.optimizeUVAllocation = !1, aU && (aU.optimizeUVAllocation = !1), UU)(0, nU.hb)(FU), null === aU || void 0 === aU || null === (gU = aU.vY()) || void 0 === gU || gU.markAllMaterialsAsDirty(1, (UU => UU.hasTexture(aU)))
+         if (WI.optimizeUVAllocation = !1, QI && (QI.optimizeUVAllocation = !1), II)(0, gI.W)(sI), null === QI || void 0 === QI || null === (TI = QI.rU()) || void 0 === TI || TI.markAllMaterialsAsDirty(1, (II => II.hasTexture(QI)))
```

#### 3566. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27531-L27532` → after: `L27627-L27628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27627-L27628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27627-L27628) · [Before (L27531-L27532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27531-L27532)

```diff
-       (0, nU.F)(UU, uU), uU.EY.addOnce((() => {
-         (0, nU.db)(UU)
+       (0, gI.t)(II, RI), RI.aU.addOnce((() => {
+         (0, gI.U)(II)
```

#### 3567. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27549` → after: `L27645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27645) · [Before (L27549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27549)

```diff
-           UU[uU] = null !== (aU = null === FU || void 0 === FU ? void 0 : FU.mirror) && void 0 !== aU ? aU : null;
+           II[RI] = null !== (QI = null === sI || void 0 === sI ? void 0 : sI.mirror) && void 0 !== QI ? QI : null;
```

#### 3568. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27558` → after: `L27654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27654) · [Before (L27558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27558)

```diff
-         tU = !FU || FU instanceof NU.m ? uU : {
+         WI = !sI || sI instanceof MI.l ? RI : {
```

#### 3569. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27560` → after: `L27656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27656) · [Before (L27560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27560)

```diff
-           diffuseTexture: (0, NU.x)(UU.vY(), FU)
+           diffuseTexture: (0, MI.u)(II.rU(), sI)
```

#### 3570. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27562-L27563` → after: `L27658-L27659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27658-L27659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27658-L27659) · [Before (L27562-L27563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27562-L27563)

```diff
-         aU = (0, nU.jb)(UU);
-       if (aU)(0, nU.sb)(aU, tU);
+         QI = (0, gI.Y)(II);
+       if (QI)(0, gI.db)(QI, WI);
```

#### 3571. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27576` → after: `L27672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27672) · [Before (L27576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27576)

```diff
-       UU.freeze(), (0, nU.mb)(UU, !0)
+       II.freeze(), (0, gI.ab)(II, !0)
```

#### 3572. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27580` → after: `L27676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27676) · [Before (L27580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27580)

```diff
-       UU.unfreeze(), (0, nU.mb)(UU, !1)
+       II.unfreeze(), (0, gI.ab)(II, !1)
```

#### 3573. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27585` → after: `L27681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27681) · [Before (L27585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27585)

```diff
-       const tU = null !== (FU = (0, oU.h)(UU)) && void 0 !== FU ? FU : new oU.e(UU),
+       const WI = null !== (sI = (0, AI.g)(II)) && void 0 !== sI ? sI : new AI.d(II),
```

#### 3574. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27595` → after: `L27691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27691) · [Before (L27595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27595)

```diff
-   40756: (UU, uU, FU) => {
+   40595: (II, RI, sI) => {
```

#### 3575. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27597` → after: `L27693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27693) · [Before (L27597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27597)

```diff
-       return UU instanceof Float32Array ? UU : new Float32Array(UU)
+       return II instanceof Float32Array ? II : new Float32Array(II)
```

#### 3576. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27601` → after: `L27697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27697) · [Before (L27601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27601)

```diff
-       return UU instanceof Uint16Array ? UU : new Uint16Array(UU)
+       return II instanceof Uint16Array ? II : new Uint16Array(II)
```

#### 3577. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27606` → after: `L27702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27702) · [Before (L27606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27606)

```diff
-         Ix: uU
+         kJ: RI
```

#### 3578. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27610` → after: `L27706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27706) · [Before (L27610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27610)

```diff
-         Ix: aU(uU)
+         kJ: QI(RI)
```

#### 3579. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27614` → after: `L27710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27710) · [Before (L27614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27614)

```diff
-       e: () => tU,
+       d: () => WI,
```

#### 3580. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27619` → after: `L27715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27715) · [Before (L27619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27619)

```diff
-   41371: (UU, uU, FU) => {
+   41200: (II, RI, sI) => {
```

#### 3581. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27621-L27622` → after: `L27717-L27718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27717-L27718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27717-L27718) · [Before (L27621-L27622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27621-L27622)

```diff
-       d: () => KU,
-       f: () => xU
+       b: () => zI,
+       d: () => JI
```

#### 3582. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27624-L27628` → after: `L27720-L27724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27720-L27724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27720-L27724) · [Before (L27624-L27628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27624-L27628)

```diff
-     var tU = FU(40392),
-       aU = FU(40687),
-       gU = FU(40692),
-       pU = FU(40504),
-       nU = FU(40713);
+     var WI = sI(40238),
+       QI = sI(40528),
+       TI = sI(40535),
+       eI = sI(40338),
+       gI = sI(40560);
```

#### 3583. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27634` → after: `L27730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27730) · [Before (L27634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27634)

```diff
-       return UU.oe && UU.isEnabled() && !UU.saU
+       return II.uq && II.isEnabled() && !II.xQI
```

#### 3584. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27641-L27642` → after: `L27737-L27738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27737-L27738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27737-L27738) · [Before (L27641-L27642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27641-L27642)

```diff
-       } = UU.model, NU = null === (aU = nU.parts[FU]) || void 0 === aU ? void 0 : aU.geometry, dU = NU && (0, gU.l)(NU), AU = nU.parts[FU].Ie;
-       if (null === NU || void 0 === NU || !NU.live || !dU || (null === (pU = uU.material) || void 0 === pU ? void 0 : pU.fillMode) > 2) throw new Error(`${uU.name} is a handle without live parts in a triangle fill mode, which a pick needs`);
+       } = II.model, MI = null === (QI = gI.parts[sI]) || void 0 === QI ? void 0 : QI.geometry, OI = MI && (0, TI.m)(MI), lI = gI.parts[sI].AX;
+       if (null === MI || void 0 === MI || !MI.live || !OI || (null === (eI = RI.material) || void 0 === eI ? void 0 : eI.fillMode) > 2) throw new Error(`${RI.name} is a handle without live parts in a triangle fill mode, which a pick needs`);
```

#### 3585. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27646` → after: `L27742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27742) · [Before (L27646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27646)

```diff
-         tU.Ie[2 * gU] = AU[4 * gU], tU.Ie[2 * gU + 1] = AU[4 * gU] + AU[4 * gU + 1], tU.boxes.set(null !== (oU = null === (WU = uU.partBoxes) || void 0 === WU ? void 0 : WU.subarray(6 * gU, 6 * gU + 6)) && void 0 !== oU ? oU : [...NU.boundsMin, ...NU.boundsMax], 6 * gU)
+         WI.AX[2 * TI] = lI[4 * TI], WI.AX[2 * TI + 1] = lI[4 * TI] + lI[4 * TI + 1], WI.boxes.set(null !== (AI = null === (cI = RI.partBoxes) || void 0 === cI ? void 0 : cI.subarray(6 * TI, 6 * TI + 6)) && void 0 !== AI ? AI : [...MI.boundsMin, ...MI.boundsMax], 6 * TI)
```

#### 3586. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27652` → after: `L27748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27748) · [Before (L27652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27652)

```diff
-       if (!UU.iL) return UU.de.pickWithRay(uU, oU);
+       if (!II.Qq) return II.Uq.pickWithRay(RI, AI);
```

#### 3587. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27657` → after: `L27753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27753) · [Before (L27657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27657)

```diff
-       (0, gU.e)(uU, dU);
+       (0, TI.c)(RI, OI);
```

#### 3588. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27667` → after: `L27763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27763) · [Before (L27667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27667)

```diff
-         if (!FU.pickable(gU) || !oU(xU) || null === (KU = xU.metadata) || void 0 === KU || !KU[nU.f] || xU.metadata[nU.k]) continue;
+         if (!sI.pickable(TI) || !AI(JI) || null === (zI = JI.metadata) || void 0 === zI || !zI[gI.h] || JI.metadata[gI.j]) continue;
```

#### 3589. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27671` → after: `L27767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27767) · [Before (L27671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27671)

```diff
-           pickedPoint: new tU.tL(AU[0], AU[1], AU[2]),
+           pickedPoint: new WI.VJ(lI[0], lI[1], lI[2]),
```

#### 3590. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27683-L27685` → after: `L27779-L27781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27779-L27781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27779-L27781) · [Before (L27683-L27685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27683-L27685)

```diff
-         NU = tU.tL.TransformCoordinatesFromFloatsToRef(gU, nU, -1, aU, new tU.tL),
-         dU = tU.tL.TransformCoordinatesFromFloatsToRef(gU, nU, 1 - 1e-8, aU, new tU.tL);
-       return new pU.f(NU, dU.ddU(NU).normalize())
+         MI = WI.VJ.TransformCoordinatesFromFloatsToRef(TI, gI, -1, QI, new WI.VJ),
+         OI = WI.VJ.TransformCoordinatesFromFloatsToRef(TI, gI, 1 - 1e-8, QI, new WI.VJ);
+       return new eI.h(MI, OI.MOI(MI).normalize())
```

#### 3591. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27688` → after: `L27784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27784) · [Before (L27688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27688)

```diff
-   40835: (UU, uU, FU) => {
+   40671: (II, RI, sI) => {
```

#### 3592. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27692` → after: `L27788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27788) · [Before (L27692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27692)

```diff
-     var tU = FU(40684);
+     var WI = sI(40521);
```

#### 3593. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27695` → after: `L27791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27791) · [Before (L27695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27695)

```diff
-       (0, tU.q)(UU, uU, FU, aU), gU && UU.Qo.set(gU[0], gU[1], gU[2]), pU && UU.rotation.set(pU[0], pU[1], pU[2])
+       (0, WI.n)(II, RI, sI, QI), TI && II.KA.set(TI[0], TI[1], TI[2]), eI && II.rotation.set(eI[0], eI[1], eI[2])
```

#### 3594. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27698` → after: `L27794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27794) · [Before (L27698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27698)

```diff
-   40837: (UU, uU, FU) => {
+   40673: (II, RI, sI) => {
```

#### 3595. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27700-L27701` → after: `L27796-L27798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27796-L27798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27796-L27798) · [Before (L27700-L27701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27700-L27701)

```diff
-       d: () => dU,
-       h: () => NU,
+       e: () => OI,
+       g: () => MI,
+       i: () => cI,
```

#### 3596. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27703-L27705` → after: `L27800-L27801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27800-L27801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27800-L27801) · [Before (L27703-L27705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27703-L27705)

```diff
-       l: () => oU,
-       m: () => nU,
-       o: () => AU
+       n: () => gI,
+       r: () => lI
```

#### 3597. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27707-L27710` → after: `L27803-L27806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27803-L27806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27803-L27806) · [Before (L27707-L27710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27707-L27710)

```diff
-     var tU = FU(40667),
-       aU = FU(40841),
-       gU = FU(40563);
-     var pU = FU(40584);
+     var WI = sI(40510),
+       QI = sI(40678),
+       TI = sI(40412);
+     var eI = sI(40432);
```

#### 3598. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27714` → after: `L27810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27810) · [Before (L27714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27714)

```diff
-         XW: uU
+         dc: RI
```

#### 3599. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27718-L27720` → after: `L27814-L27816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27814-L27816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27814-L27816) · [Before (L27718-L27720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27718-L27720)

```diff
-         nuU: gU
-       } = UU.model.puU, pU = FU.MUU();
-       tU[0] = pU[0], tU[1] = pU[1], tU[2] = pU[2], 0 !== FU.PUU ? (aU[0] = FU.pitch + FU.je[0] + FU.cameraRotationOffset[0], aU[1] = FU.heading + FU.je[1] + FU.cameraRotationOffset[1], aU[2] = FU.Go + FU.je[2] + FU.cameraRotationOffset[2]) : (aU[0] = FU.pitch + FU.je[0], aU[1] =  … [truncated]
+         eRI: TI
+       } = II.model.TRI, eI = sI.DII();
+       WI[0] = eI[0], WI[1] = eI[1], WI[2] = eI[2], 0 !== sI.SII ? (QI[0] = sI.pitch + sI.OX[0] + sI.cameraRotationOffset[0], QI[1] = sI.heading + sI.OX[1] + sI.cameraRotationOffset[1], QI[2] = sI.XA + sI.OX[2] + sI.cameraRotationOffset[2]) : (QI[0] = sI.pitch + sI.OX[0], QI[1] =  … [truncated]
```

#### 3600. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27729` → after: `L27825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27825) · [Before (L27729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27729)

```diff
-       aU.fogMode = 3, aU.fogStart = uU, aU.fogEnd = FU, aU.fogColour.set(tU), UU.hdU.setBabylonFog(UU, uU, FU, tU)
+       QI.fogMode = 3, QI.fogStart = RI, QI.fogEnd = sI, QI.fogColour.set(WI), II.vOI.setBabylonFog(II, RI, sI, WI)
```

#### 3601. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27737` → after: `L27833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27833) · [Before (L27737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27737)

```diff
-         gU = tU.l;
+         TI = WI.i;
```

#### 3602. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27740` → after: `L27836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27836) · [Before (L27740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27740)

```diff
-         aU.lights[UU + gU.kind] = tU.h.directional, aU.lights[UU + gU.vector] = FU[pU][0], aU.lights[UU + gU.vector + 1] = FU[pU][1], aU.lights[UU + gU.vector + 2] = FU[pU][2], aU.lights.fill(dU[pU], UU + gU.diffuse, UU + gU.specular + 3), aU.lights[UU + gU.range] = Number.MAX_VA … [truncated]
+         QI.lights[II + TI.kind] = WI.e.directional, QI.lights[II + TI.vector] = sI[eI][0], QI.lights[II + TI.vector + 1] = sI[eI][1], QI.lights[II + TI.vector + 2] = sI[eI][2], QI.lights.fill(OI[eI], II + TI.diffuse, II + TI.specular + 3), QI.lights[II + TI.range] = Number.MAX_VA … [truncated]
```

#### 3603. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27746` → after: `L27842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27842) · [Before (L27746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27746)

```diff
-       UU.QAU = uU(UU, "camScreen", (0, aU.j)({
+       II.ClI = RI(II, "camScreen", (0, QI.l)({
```

#### 3604. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27749-L27750` → after: `L27845-L27846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27845-L27846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27845-L27846) · [Before (L27749-L27750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27749-L27750)

```diff
-       })), UU.QAU.FL = !0, UU.QAU.position.set(0, 0, UU.model.puU.near + 1 / 512), UU.QAU.parent = UU.camera, UU.xe(UU.QAU);
-       const FU = (0, gU.v)("camera_screen_mat", UU.de);
+       })), II.ClI.mJ = !0, II.ClI.position.set(0, 0, II.model.TRI.near + 1 / 512), II.ClI.parent = II.camera, II.aq(II.ClI);
+       const sI = (0, TI.p)("camera_screen_mat", II.Uq);
```

#### 3605. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27752` → after: `L27848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27848) · [Before (L27752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27752)

```diff
-       UU.rAU = FU.mirror, (tU = UU.rAU).uniqueId = Number.MAX_SAFE_INTEGER, (0, gU.jb)(tU).uniqueId = Number.MAX_SAFE_INTEGER, (0, gU.sb)(FU, {
+       II.FlI = sI.mirror, (WI = II.FlI).uniqueId = Number.MAX_SAFE_INTEGER, (0, TI.Y)(WI).uniqueId = Number.MAX_SAFE_INTEGER, (0, TI.db)(sI, {
```

#### 3606. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27757` → after: `L27853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27853) · [Before (L27757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27757)

```diff
-       }), UU.QAU.QG(!1), (0, pU.l)(UU.rAU), UU.QAU.material = UU.rAU
+       }), II.ClI.lH(!1), (0, eI.j)(II.FlI), II.ClI.material = II.FlI
```

#### 3607. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27760` → after: `L27856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27856) · [Before (L27760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27760)

```diff
-   40684: (UU, uU, FU) => {
+   40521: (II, RI, sI) => {
```

#### 3608. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27763-L27764` → after: `L27860-L27861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27860-L27861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27860-L27861) · [Before (L27763-L27764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27763-L27764)

```diff
-       g: () => GU,
-       k: () => bU,
+       i: () => wI,
+       j: () => SI,
```

#### 3609. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27767-L27768` → after: `L27864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27864) · [Before (L27767-L27768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27767-L27768)

```diff
-       q: () => qU,
-       s: () => CU
+       r: () => kI
```

#### 3610. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27770-L27774` → after: `L27866-L27870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27866-L27870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27866-L27870) · [Before (L27770-L27774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27770-L27774)

```diff
-     var tU = FU(40392),
-       aU = FU(40676),
-       gU = FU(40701),
-       pU = FU(40687),
-       nU = FU(40711);
+     var WI = sI(40238),
+       QI = sI(40513),
+       TI = sI(40543),
+       eI = sI(40528),
+       gI = sI(40558);
```

#### 3611. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27777` → after: `L27873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27873) · [Before (L27777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27777)

```diff
-         this.holderPosition = new Float64Array(3), this.holderRotation = new Float64Array(3), this.nuU = new Float64Array(3), this.fov = .8, this.near = 1 / 32, this.far = 1e4
+         this.holderPosition = new Float64Array(3), this.holderRotation = new Float64Array(3), this.eRI = new Float64Array(3), this.fov = .8, this.near = 1 / 32, this.far = 1e4
```

#### 3612. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27780-L27783` → after: `L27876-L27879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27876-L27879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27876-L27879) · [Before (L27780-L27783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27780-L27783)

```diff
-     var dU = FU(40667),
-       AU = FU(40704),
-       oU = FU(40563),
-       WU = FU(40577);
+     var OI = sI(40510),
+       lI = sI(40550),
+       AI = sI(40412),
+       cI = sI(40430);
```

#### 3613. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27786` → after: `L27882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27882) · [Before (L27786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27786)

```diff
-         this.view = new dU.o, this.puU = new NU, this.earthSky = null, this.skyCube = null, this.nodes = new gU.i, this.meshes = new pU.n(this.nodes)
+         this.view = new OI.j, this.TRI = new MI, this.earthSky = null, this.skyCube = null, this.nodes = new TI.f, this.meshes = new eI.k(this.nodes)
```

#### 3614. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27793` → after: `L27889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27889) · [Before (L27793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27793)

```diff
-           materials: (0, oU.G)(),
+           materials: (0, AI.x)(),
```

#### 3615. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27795-L27796` → after: `L27891-L27892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27891-L27892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27891-L27892) · [Before (L27795-L27796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27795-L27796)

```diff
-           geometries: (0, AU.q)(),
-           batches: (0, nU.f)(),
+           geometries: (0, lI.j)(),
+           batches: (0, gI.g)(),
```

#### 3616. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27802` → after: `L27898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27898) · [Before (L27802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27802)

```diff
-     var xU = FU(40713);
+     var JI = sI(40560);
```

#### 3617. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27809-L27811` → after: `L27905-L27907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27905-L27907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27905-L27907) · [Before (L27809-L27811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27809-L27811)

```diff
-       7: gU.d.all,
-       2: gU.d.y,
-       135: gU.d.usePosition
+       7: TI.b.all,
+       2: TI.b.y,
+       135: TI.b.usePosition
```

#### 3618. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27820` → after: `L27916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27916) · [Before (L27820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27820)

```diff
-       UU.position.XdU(uU, FU, tU) || UU.position.set(uU, FU, tU)
+       II.position.BOI(RI, sI, WI) || II.position.set(RI, sI, WI)
```

#### 3619. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27838` → after: `L27934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27934) · [Before (L27838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27838)

```diff
-       tU.setListed(uU.row, FU && (0 === (aU.flags[uU.row] & gU.g.mesh) || Number.isNaN(tU.radius[uU.row]))), tU.setFlag(uU.row, pU.c.visible, FU)
+       WI.setListed(RI.row, sI && (0 === (QI.flags[RI.row] & TI.c.mesh) || Number.isNaN(WI.radius[RI.row]))), WI.setFlag(RI.row, eI.d.visible, sI)
```

#### 3620. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27845-L27846` → after: `L27941-L27942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27941-L27942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27941-L27942) · [Before (L27845-L27846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27845-L27846)

```diff
-       } = UU, aU = uU.row, pU = 0 !== (FU.nodes.flags[aU] & gU.g.mesh);
-       FU.meshes.setListed(aU, !1, pU), tU.nodes[aU] = null, pU && FU.meshes.setParts(aU, null), FU.nodes.dispose(aU), uU.metadata && (uU.metadata[xU.G] = void 0)
+       } = II, QI = RI.row, eI = 0 !== (sI.nodes.flags[QI] & TI.c.mesh);
+       sI.meshes.setListed(QI, !1, eI), WI.nodes[QI] = null, eI && sI.meshes.setParts(QI, null), sI.nodes.dispose(QI), RI.metadata && (RI.metadata[JI.A] = void 0)
```

#### 3621. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27852-L27855` → after: `L27948-L27951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27948-L27951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27948-L27951) · [Before (L27852-L27855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27852-L27855)

```diff
-       EgU: UU => UU.model.view,
-       puU: UU => UU.model.puU,
-       mY: aU.f,
-       npU(UU, uU) {
+       rTI: II => II.model.view,
+       TRI: II => II.model.TRI,
+       QG: QI.f,
+       MeI(II, RI) {
```

#### 3622. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27863` → after: `L27959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27959) · [Before (L27863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27863)

```diff
-           if (null !== aU && void 0 !== aU && aU[xU.C] && !uU.parent) {
+           if (null !== QI && void 0 !== QI && QI[JI.z] && !RI.parent) {
```

#### 3623. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27867` → after: `L27963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27963) · [Before (L27867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27867)

```diff
-             aU[xU.G] = gU, FU.setRadius(tU, gU), FU.setFlag(tU, pU.c.textPlane | pU.c.alwaysSelect, !0)
+             QI[JI.A] = TI, sI.setRadius(WI, TI), sI.setFlag(WI, eI.d.textPlane | eI.d.alwaysSelect, !0)
```

#### 3624. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27872` → after: `L27968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27968) · [Before (L27872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27872)

```diff
-       GFU(UU, uU, FU) {
+       psI(II, RI, sI) {
```

#### 3625. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27875` → after: `L27971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27971) · [Before (L27875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27875)

```diff
-       fFU(UU, uU) {
+       UsI(II, RI) {
```

#### 3626. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27884` → after: `L27980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27980) · [Before (L27884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27884)

```diff
-           if (0 !== (tU.flags[pU] & gU.g.mesh) && !(0, xU.B)(UU)) {
+           if (0 !== (WI.flags[eI] & TI.c.mesh) && !(0, JI.x)(II)) {
```

#### 3627. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27892` → after: `L27988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27988) · [Before (L27892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27892)

```diff
-   41226: (UU, uU, FU) => {
+   41081: (II, RI, sI) => {
```

#### 3628. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27894-L27895` → after: `L27990-L27992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27990-L27992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27990-L27992) · [Before (L27894-L27895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27894-L27895)

```diff
-       c: () => oU,
-       e: () => KU,
+       d: () => AI,
+       g: () => zI,
+       h: () => kI,
```

#### 3629. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27897` → after: `L27994-L27995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27994-L27995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27994-L27995) · [Before (L27897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27897)

```diff
-       l: () => WU,
+       j: () => EI,
+       m: () => OI,
```

#### 3630. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27899-L27901` → after: `L27997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27997) · [Before (L27899-L27901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27899-L27901)

```diff
-       q: () => dU,
-       r: () => xU,
-       s: () => AU
+       q: () => lI
```

#### 3631. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27903-L27908` → after: `L27999-L28004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR27999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L27999-L28004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L27999-L28004) · [Before (L27903-L27908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27903-L27908)

```diff
-     var tU = FU(41232),
-       aU = FU(41240),
-       gU = FU(40676),
-       pU = FU(40704),
-       nU = FU(41217),
-       NU = FU(40824);
+     var WI = sI(41089),
+       QI = sI(41092),
+       TI = sI(40513),
+       eI = sI(40550),
+       gI = sI(41078),
+       MI = sI(40654);
```

#### 3632. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27911` → after: `L28007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28007) · [Before (L27911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27911)

```diff
-       return UU.iL ? CU(UU, uU, FU, aU.b) : (0, NU.c)().meshFromArrays(uU, FU, UU.vY())
+       return II.Qq ? kI(II, RI, sI, QI.c) : (0, MI.d)().meshFromArrays(RI, sI, II.rU())
```

#### 3633. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27915` → after: `L28011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28011) · [Before (L27915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27915)

```diff
-       return UU.iL ? dU(UU, uU, FU) : (0, NU.c)().plainMeshFromArrays(uU, FU, UU.vY(), !0)
+       return II.Qq ? OI(II, RI, sI) : (0, MI.d)().plainMeshFromArrays(RI, sI, II.rU(), !0)
```

#### 3634. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27920` → after: `L28016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28016) · [Before (L27920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27920)

```diff
-         const FU = (0, pU.l)(uU);
+         const sI = (0, eI.h)(RI);
```

#### 3635. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27922` → after: `L28018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28018) · [Before (L27922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27922)

```diff
-       } else Object.assign(new((0, NU.c)().VertexData), uU).applyToMesh(UU, !0)
+       } else Object.assign(new((0, MI.d)().VertexData), RI).applyToMesh(II, !0)
```

#### 3636. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27926` → after: `L28022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28022) · [Before (L27926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27926)

```diff
-       return UU.hdU.linesFromArrays(UU, uU, FU)
+       return II.vOI.linesFromArrays(II, RI, sI)
```

#### 3637. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27930` → after: `L28026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28026) · [Before (L27930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27930)

```diff
-       return UU.iL ? new aU.b(UU, uU, UU.vY().getUniqueId(), null, !1, new Int32Array(0)) : new((0, NU.c)().Mesh)(uU, UU.vY())
+       return II.Qq ? new QI.c(II, RI, II.rU().getUniqueId(), null, !1, new Int32Array(0)) : new((0, MI.d)().Mesh)(RI, II.rU())
```

#### 3638. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27934` → after: `L28030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28030) · [Before (L27934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27934)

```diff
-       return UU.iL ? (0, gU.h)(UU, uU) : new((0, NU.c)().TransformNode)(uU, UU.vY())
+       return II.Qq ? (0, TI.g)(II, RI) : new((0, MI.d)().TransformNode)(RI, II.rU())
```

#### 3639. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27959` → after: `L28055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28055) · [Before (L27959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27959)

```diff
-         indices: null !== (uU = UU.WpU()) && void 0 !== uU ? uU : [],
+         indices: null !== (RI = II.ceI()) && void 0 !== RI ? RI : [],
```

#### 3640. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27970` → after: `L28066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28066) · [Before (L27970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27970)

```diff
-       if (!(0, gU.f)(UU[0])) return (0, NU.c)().MirroredGeometry.mergeMeshes(UU, !0, FU, null, !1, uU);
+       if (!(0, TI.f)(II[0])) return (0, MI.d)().MirroredGeometry.mergeMeshes(II, !0, sI, null, !1, RI);
```

#### 3641. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27974` → after: `L28070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28070) · [Before (L27974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27974)

```diff
-         oU = tU.some((UU => UU.JY || UU.sideOrientation !== dU.sideOrientation));
+         AI = WI.some((II => II.PU || II.sideOrientation !== OI.sideOrientation));
```

#### 3642. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27981` → after: `L28077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28077) · [Before (L27981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27981)

```diff
-           return (null !== (FU = null === (tU = UU.material) || void 0 === tU ? void 0 : tU.uniqueId) && void 0 !== FU ? FU : -1) - (null !== (aU = null === (gU = uU.material) || void 0 === gU ? void 0 : gU.uniqueId) && void 0 !== aU ? aU : -1)
+           return (null !== (sI = null === (WI = II.material) || void 0 === WI ? void 0 : WI.uniqueId) && void 0 !== sI ? sI : -1) - (null !== (QI = null === (TI = RI.material) || void 0 === TI ? void 0 : TI.uniqueId) && void 0 !== QI ? QI : -1)
```

#### 3643. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27992-L27994` → after: `L28088-L28090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28088-L28090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28088-L28090) · [Before (L27992-L27994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27992-L27994)

```diff
-           for (let uU = 0; uU < FU.Ie.length; uU += 4) {
-             const [gU, pU] = [aU + FU.Ie[uU], FU.Ie[uU + 1]], nU = KU.length - 4;
-             nU >= 0 && KU[nU + 2] === tU && KU[nU] + KU[nU + 1] === gU ? KU[nU + 1] += pU : KU.push(gU, pU, tU, 0), UU = Math.max(UU, gU + pU)
+           for (let RI = 0; RI < sI.AX.length; RI += 4) {
+             const [TI, eI] = [QI + sI.AX[RI], sI.AX[RI + 1]], gI = zI.length - 4;
+             gI >= 0 && zI[gI + 2] === WI && zI[gI] + zI[gI + 1] === TI ? zI[gI + 1] += eI : zI.push(TI, eI, WI, 0), II = Math.max(II, TI + eI)
```

#### 3644. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27998-L27999` → after: `L28094-L28095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28094-L28095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28094-L28095) · [Before (L27998-L27999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L27998-L27999)

```diff
-       const xU = (0, nU.f)(tU.map((UU => [eU(UU), UU.getWorldMatrix().m]))),
-         LU = `${dU.name}_merged`,
+       const JI = (0, gI.c)(WI.map((II => [XI(II), II.getWorldMatrix().m]))),
+         qI = `${OI.name}_merged`,
```

#### 3645. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28001-L28002` → after: `L28097-L28098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28097-L28098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28097-L28098) · [Before (L28001-L28002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28001-L28002)

```diff
-         vU = Int32Array.from(KU, ((UU, uU) => uU % 4 === 2 ? 0 : uU % 4 === 3 ? qU : UU)),
-         iU = CU(dU.Io, LU, xU, aU.b, uU ? vU : void 0);
+         bI = Int32Array.from(zI, ((II, RI) => RI % 4 === 2 ? 0 : RI % 4 === 3 ? EI : II)),
+         xI = kI(OI.dA, qI, JI, QI.c, RI ? bI : void 0);
```

#### 3646. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28008` → after: `L28104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28104) · [Before (L28008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28008)

```diff
-         const [UU, uU] = (0, pU.r)(KU[aU + 1], ((UU, uU) => xU.positions[3 * xU.indices[KU[aU] + UU] + uU]));
+         const [II, RI] = (0, eI.m)(zI[QI + 1], ((II, RI) => JI.positions[3 * JI.indices[zI[QI] + II] + RI]));
```

#### 3647. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28013-L28014` → after: `L28109-L28110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28109-L28110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28109-L28110) · [Before (L28013-L28014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28013-L28014)

```diff
-         uniqueId: dU.vY().getUniqueId(),
-         BFU: WU,
+         uniqueId: OI.rU().getUniqueId(),
+         tsI: cI,
```

#### 3648. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28022-L28025` → after: `L28118-L28121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28118-L28121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28118-L28121) · [Before (L28022-L28025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28022-L28025)

```diff
-       const nU = (0, pU.l)(FU);
-       (0, pU.m)(nU);
-       const NU = new aU(UU, uU, UU.vY().getUniqueId(), nU, !0, gU);
-       return (0, tU.d)(), NU
+       const gI = (0, eI.h)(sI);
+       (0, eI.i)(gI);
+       const MI = new QI(II, RI, II.rU().getUniqueId(), gI, !0, TI);
+       return (0, WI.e)(), MI
```

#### 3649. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28028` → after: `L28124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28124) · [Before (L28028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28028)

```diff
-   40530: (UU, uU, FU) => {
+   40378: (II, RI, sI) => {
```

#### 3650. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28032-L28036` → after: `L28127-L28128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28127-L28128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28127-L28128) · [Before (L28032-L28036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28032-L28036)

```diff
-       B: () => PU,
-       Bb: () => eU,
-       Cb: () => CU,
-       D: () => SU,
-       F: () => gU,
+       Db: () => wI,
+       E: () => lI,
```

#### 3651. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28038` → after: `L28130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28130) · [Before (L28038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28038)

```diff
-       J: () => QU,
+       G: () => pI,
```

#### 3652. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28041-L28042` → after: `L28137-L28139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28137-L28139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28137-L28139) · [Before (L28041-L28042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28041-L28042)

```diff
-       Q: () => vU,
-       T: () => cU,
+       O: () => CI,
+       Pb: () => rI,
+       S: () => bI,
```

#### 3653. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28046` → after: `L28144-L28145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28144-L28145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28144-L28145) · [Before (L28046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28046)

```diff
-       c: () => tU,
+       cb: () => LI,
+       d: () => WI,
```

#### 3654. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28049-L28050` → after: `L28149-L28150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28149-L28150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28149-L28150) · [Before (L28049-L28050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28049-L28050)

```diff
-       gb: () => RU,
-       i: () => hU,
+       h: () => vI,
+       ib: () => HI,
```

#### 3655. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28055-L28057` → after: `L28156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28156) · [Before (L28055-L28057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28055-L28057)

```diff
-       ob: () => XU,
-       q: () => rU,
-       qb: () => fU,
+       pb: () => YI,
```

#### 3656. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28059-L28061` → after: `L28158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28158) · [Before (L28059-L28061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28059-L28061)

```diff
-       rb: () => BU,
-       tb: () => iU,
-       ub: () => dU,
+       sb: () => DI,
```

#### 3657. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28063-L28065` → after: `L28160-L28161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28160-L28161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28160-L28161) · [Before (L28063-L28065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28063-L28065)

```diff
-       vb: () => bU,
-       w: () => KU,
-       z: () => oU,
+       wb: () => xI,
+       x: () => zI,
```

#### 3658. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28078` → after: `L28174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28174) · [Before (L28078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28078)

```diff
-       return aU(UU) ? FU : uU
+       return QI(II) ? sI : RI
```

#### 3659. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28094` → after: `L28190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28190) · [Before (L28094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28094)

```diff
-       if (!FU) throw new Error(`No WGSL name for shader type "${uU}"`);
+       if (!sI) throw new Error(`No WGSL name for shader type "${RI}"`);
```

#### 3660. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28100` → after: `L28196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28196) · [Before (L28100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28100)

```diff
-       return `${nU(UU,uU)}(${tU.join(", ")})`
+       return `${gI(II,RI)}(${WI.join(", ")})`
```

#### 3661. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28108` → after: `L28204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28204) · [Before (L28108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28108)

```diff
-       return aU(UU) ? `var ${FU}: ${nU(UU,uU)} = ${tU};` : `${xU(UU,gU)}${uU} ${FU} = ${tU};`
+       return QI(II) ? `var ${sI}: ${gI(II,RI)} = ${WI};` : `${JI(II,TI)}${RI} ${sI} = ${WI};`
```

#### 3662. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28112` → after: `L28208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28208) · [Before (L28112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28112)

```diff
-       return aU(UU) ? `var ${FU}: ${nU(UU,uU)};` : `${uU} ${FU};`
+       return QI(II) ? `var ${sI}: ${gI(II,RI)};` : `${RI} ${sI};`
```

#### 3663. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28116` → after: `L28212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28212) · [Before (L28116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28116)

```diff
-       return aU(UU) ? `const ${FU}: ${nU(UU,uU)} = ${tU};` : `const ${uU} ${FU} = ${tU};`
+       return QI(II) ? `const ${sI}: ${gI(II,RI)} = ${WI};` : `const ${RI} ${sI} = ${WI};`
```

#### 3664. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28121` → after: `L28217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28217) · [Before (L28121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28121)

```diff
-         return `fn ${FU}(${tU.map((uU=>`${uU.name}: ${nU(UU,uU.type)}`)).join(", ")}) -> ${nU(UU,uU)} {${gU}}`
+         return `fn ${sI}(${WI.map((RI=>`${RI.name}: ${gI(II,RI.type)}`)).join(", ")}) -> ${gI(II,RI)} {${TI}}`
```

#### 3665. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28123` → after: `L28219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28219) · [Before (L28123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28123)

```diff
-       return `${uU} ${FU}(${tU.map((UU=>`${UU.type} ${UU.name}`)).join(", ")}) {${gU}}`
+       return `${RI} ${sI}(${WI.map((II=>`${II.type} ${II.name}`)).join(", ")}) {${TI}}`
```

#### 3666. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28127` → after: `L28223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28223) · [Before (L28127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28127)

```diff
-       return !uU || aU(UU) ? "" : `${uU} `
+       return !RI || QI(II) ? "" : `${RI} `
```

#### 3667. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28131` → after: `L28227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28227) · [Before (L28131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28131)

```diff
-       return aU(UU) ? `attribute ${uU}: ${nU(UU,FU)};` : `attribute ${xU(UU,tU)}${FU} ${uU};`
+       return QI(II) ? `attribute ${RI}: ${gI(II,sI)};` : `attribute ${JI(II,WI)}${sI} ${RI};`
```

#### 3668. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28135` → after: `L28231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28231) · [Before (L28135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28135)

```diff
-       return aU(UU) ? `varying ${uU}: ${nU(UU,FU)};` : `varying ${xU(UU,tU)}${FU} ${uU};`
+       return QI(II) ? `varying ${RI}: ${gI(II,sI)};` : `varying ${JI(II,WI)}${sI} ${RI};`
```

#### 3669. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28139` → after: `L28235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28235) · [Before (L28139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28139)

```diff
-       return aU(UU) ? `uniform ${uU}: ${nU(UU,FU)};` : `uniform ${FU} ${uU};`
+       return QI(II) ? `uniform ${RI}: ${gI(II,sI)};` : `uniform ${sI} ${RI};`
```

#### 3670. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28147` → after: `L28243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28243) · [Before (L28147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28147)

```diff
-       return aU(UU) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${uU}}` : `void main() {${uU}}`
+       return QI(II) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${RI}}` : `void main() {${RI}}`
```

#### 3671. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28151` → after: `L28247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28247) · [Before (L28151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28151)

```diff
-       return aU(UU) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${uU}}` : `void main() {${uU}}`
+       return QI(II) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${RI}}` : `void main() {${RI}}`
```

#### 3672. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28156` → after: `L28252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28252) · [Before (L28156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28156)

```diff
-         return [`var ${uU}Sampler: sampler;`, `var ${uU}: ${"2dArray"===FU?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
+         return [`var ${RI}Sampler: sampler;`, `var ${RI}: ${"2dArray"===sI?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
```

#### 3673. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28158` → after: `L28254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28254) · [Before (L28158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28158)

```diff
-       return `uniform highp ${"2dArray"===FU?"sampler2DArray":"sampler2D"} ${uU};`
+       return `uniform highp ${"2dArray"===sI?"sampler2DArray":"sampler2D"} ${RI};`
```

#### 3674. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28162` → after: `L28258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28258) · [Before (L28162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28162)

```diff
-       return aU(UU) ? `textureSample(${uU}, ${uU}Sampler, ${FU})` : `texture2D(${uU}, ${FU})`
+       return QI(II) ? `textureSample(${RI}, ${RI}Sampler, ${sI})` : `texture2D(${RI}, ${sI})`
```

#### 3675. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28167` → after: `L28263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28263) · [Before (L28167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28167)

```diff
-         return `${gU?"textureSampleLevel":"textureSample"}(${uU}, ${uU}Sampler, ${FU}, ${dU(UU,`round(${tU})`)}${gU?`, ${gU}`:""})`
+         return `${TI?"textureSampleLevel":"textureSample"}(${RI}, ${RI}Sampler, ${sI}, ${OI(II,`round(${WI})`)}${TI?`, ${TI}`:""})`
```

#### 3676. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28170` → after: `L28266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28266) · [Before (L28170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28170)

```diff
-       return gU ? `textureLod(${uU}, ${pU}, ${gU})` : `texture(${uU}, ${pU})`
+       return TI ? `textureLod(${RI}, ${eI}, ${TI})` : `texture(${RI}, ${eI})`
```

#### 3677. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28186` → after: `L28282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28282) · [Before (L28186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28186)

```diff
-       return aU(UU) ? `vertexInputs.${uU}` : uU
+       return QI(II) ? `vertexInputs.${RI}` : RI
```

#### 3678. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28190` → after: `L28286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28286) · [Before (L28190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28190)

```diff
-       return aU(UU) ? `vertexOutputs.${uU}` : uU
+       return QI(II) ? `vertexOutputs.${RI}` : RI
```

#### 3679. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28194` → after: `L28290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28290) · [Before (L28194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28194)

```diff
-       return aU(UU) ? `fragmentInputs.${uU}` : uU
+       return QI(II) ? `fragmentInputs.${RI}` : RI
```

#### 3680. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28198` → after: `L28294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28294) · [Before (L28198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28198)

```diff
-       return aU(UU) ? `uniforms.${uU}` : uU
+       return QI(II) ? `uniforms.${RI}` : RI
```

#### 3681. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28202` → after: `L28298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28298) · [Before (L28202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28202)

```diff
-       return aU(UU) ? `frame.${uU}` : FU
+       return QI(II) ? `frame.${RI}` : sI
```

#### 3682. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28222` → after: `L28318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28318) · [Before (L28222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28222)

```diff
-       return aU(UU) ? `dpdx(${uU})` : `dFdx(${uU})`
+       return QI(II) ? `dpdx(${RI})` : `dFdx(${RI})`
```

#### 3683. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28226` → after: `L28322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28322) · [Before (L28226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28226)

```diff
-       return aU(UU) ? `dpdy(${uU})` : `dFdy(${uU})`
+       return QI(II) ? `dpdy(${RI})` : `dFdy(${RI})`
```

#### 3684. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28230` → after: `L28326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28326) · [Before (L28230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28230)

```diff
-       return aU(UU) ? `inverseSqrt(${uU})` : `inversesqrt(${uU})`
+       return QI(II) ? `inverseSqrt(${RI})` : `inversesqrt(${RI})`
```

#### 3685. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28234` → after: `L28330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28330) · [Before (L28234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28234)

```diff
-       return aU(UU) ? `select(${tU}, ${FU}, ${uU})` : `((${uU}) ? (${FU}) : (${tU}))`
+       return QI(II) ? `select(${WI}, ${sI}, ${RI})` : `((${RI}) ? (${sI}) : (${WI}))`
```

#### 3686. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28238` → after: `L28334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28334) · [Before (L28238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28238)

```diff
-       return aU(UU) ? `((${uU}) - (${FU}) * floor((${uU}) / (${FU})))` : `mod(${uU}, ${FU})`
+       return QI(II) ? `((${RI}) - (${sI}) * floor((${RI}) / (${sI})))` : `mod(${RI}, ${sI})`
```

#### 3687. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28242` → after: `L28338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28338) · [Before (L28242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28242)

```diff
-       return aU(UU) ? `${uU} = vec4f(${FU}, ${uU}.a);` : `${uU}.rgb = ${FU};`
+       return QI(II) ? `${RI} = vec4f(${sI}, ${RI}.a);` : `${RI}.rgb = ${sI};`
```

#### 3688. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28246` → after: `L28342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28342) · [Before (L28246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28246)

```diff
-       return aU(UU) ? `${uU} = vec4f(${uU}.rgb * (${FU}), ${uU}.a);` : `${uU}.rgb *= ${FU};`
+       return QI(II) ? `${RI} = vec4f(${RI}.rgb * (${sI}), ${RI}.a);` : `${RI}.rgb *= ${sI};`
```

#### 3689. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28250` → after: `L28346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28346) · [Before (L28250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28250)

```diff
-       return aU(UU) ? `${uU} = vec4f(${FU}, ${uU}.w);` : `${uU}.xyz = ${FU};`
+       return QI(II) ? `${RI} = vec4f(${sI}, ${RI}.w);` : `${RI}.xyz = ${sI};`
```

#### 3690. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28253` → after: `L28349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28349) · [Before (L28253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28253)

```diff
-   40766: (UU, uU, FU) => {
+   40606: (II, RI, sI) => {
```

#### 3691. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28255-L28257` → after: `L28351-L28353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28351-L28353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28351-L28353) · [Before (L28255-L28257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28255-L28257)

```diff
-       b: () => gU,
-       f: () => aU,
-       j: () => pU
+       c: () => TI,
+       e: () => QI,
+       h: () => eI
```

#### 3692. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28259` → after: `L28355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28355) · [Before (L28259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28259)

```diff
-     var tU = FU(40742);
+     var WI = sI(40586);
```

#### 3693. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28264` → after: `L28360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28360) · [Before (L28264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28264)

```diff
-       return null !== (uU = UU.vertexCount) && void 0 !== uU ? uU : UU.vertices.byteLength / (0, tU.g)(UU.usesAtlas)
+       return null !== (RI = II.vertexCount) && void 0 !== RI ? RI : II.vertices.byteLength / (0, WI.h)(II.usesAtlas)
```

#### 3694. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28269` → after: `L28365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28365) · [Before (L28269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28269)

```diff
-       return [FU, uU[0], uU[1], uU[2]].map((uU => UU ? (0, tU.h)(uU) : 255))
+       return [sI, RI[0], RI[1], RI[2]].map((RI => II ? (0, WI.j)(RI) : 255))
```

#### 3695. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28272` → after: `L28368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28368) · [Before (L28272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28272)

```diff
-   40764: (UU, uU, FU) => {
+   40602: (II, RI, sI) => {
```

#### 3696. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28274-L28275` → after: `L28370-L28371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28370-L28371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28370-L28371) · [Before (L28274-L28275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28274-L28275)

```diff
-       c: () => NU,
-       d: () => nU
+       b: () => MI,
+       c: () => gI
```

#### 3697. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28287` → after: `L28383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28383) · [Before (L28287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28287)

```diff
-       (null !== (uU = null === (FU = UU.getBuffer()) || void 0 === FU ? void 0 : FU.capacity) && void 0 !== uU ? uU : 0) > 0 && (tU.add(UU), 0 === aU ? pU(UU, null) : gU.add(UU))
+       (null !== (RI = null === (sI = II.getBuffer()) || void 0 === sI ? void 0 : sI.capacity) && void 0 !== RI ? RI : 0) > 0 && (WI.add(II), 0 === QI ? eI(II, null) : TI.add(II))
```

#### 3698. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28296` → after: `L28392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28392) · [Before (L28296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28296)

```diff
-             for (const aU of Object.values(null !== (FU = null === UU || void 0 === UU ? void 0 : UU.getVertexBuffers()) && void 0 !== FU ? FU : {})) {
+             for (const QI of Object.values(null !== (sI = null === II || void 0 === II ? void 0 : II.getVertexBuffers()) && void 0 !== sI ? sI : {})) {
```

#### 3699. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28321` → after: `L28417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28417) · [Before (L28321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28321)

```diff
-   40769: (UU, uU, FU) => {
+   40614: (II, RI, sI) => {
```

#### 3700. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28323` → after: `L28419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28419) · [Before (L28323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28323)

```diff
-       d: () => pU,
+       b: () => eI,
```

#### 3701. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28325` → after: `L28421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28421) · [Before (L28325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28325)

```diff
-       i: () => NU,
+       f: () => MI,
```

#### 3702. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28327-L28329` → after: `L28423-L28425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28423-L28425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28423-L28425) · [Before (L28327-L28329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28327-L28329)

```diff
-       m: () => nU,
-       p: () => aU,
-       t: () => dU
+       n: () => gI,
+       r: () => QI,
+       s: () => OI
```

#### 3703. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28348` → after: `L28444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28444) · [Before (L28348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28348)

```diff
-   40830: (UU, uU, FU) => {
+   40663: (II, RI, sI) => {
```

#### 3704. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28350-L28351` → after: `L28446-L28447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28446-L28447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28446-L28447) · [Before (L28350-L28351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28350-L28351)

```diff
-       c: () => nU,
-       g: () => tU
+       d: () => gI,
+       h: () => WI
```

#### 3705. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28356` → after: `L28452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28452) · [Before (L28356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28356)

```diff
-       for (const aU of null !== (uU = UU._drawWrappers) && void 0 !== uU ? uU : []) {
+       for (const QI of null !== (RI = II._drawWrappers) && void 0 !== RI ? RI : []) {
```

#### 3706. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28363` → after: `L28459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28459) · [Before (L28363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28363)

```diff
-       for (const FU of null !== (uU = UU.LJ) && void 0 !== uU ? uU : []) {
+       for (const sI of null !== (RI = II.HZ) && void 0 !== RI ? RI : []) {
```

#### 3707. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28365` → after: `L28461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28461) · [Before (L28365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28365)

```diff
-         const UU = FU.pL();
+         const II = sI.tJ();
```

#### 3708. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28380` → after: `L28476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28476) · [Before (L28380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28380)

```diff
-           if (uU.uZ()) {
+           if (RI.rC()) {
```

#### 3709. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28395` → after: `L28491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28491) · [Before (L28395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28395)

```diff
-   41141: (UU, uU, FU) => {
+   40982: (II, RI, sI) => {
```

#### 3710. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28397` → after: `L28493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28493) · [Before (L28397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28397)

```diff
-       c: () => KU,
+       d: () => zI,
```

#### 3711. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28399-L28401` → after: `L28495-L28497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28495-L28497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28495-L28497) · [Before (L28399-L28401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28399-L28401)

```diff
-       i: () => iU,
-       m: () => eU,
-       n: () => CU
+       k: () => xI,
+       n: () => XI,
+       p: () => kI
```

#### 3712. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28403-L28412` → after: `L28499-L28508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28499-L28508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28499-L28508) · [Before (L28403-L28412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28403-L28412)

```diff
-     var tU = FU(41143),
-       aU = FU(41146),
-       gU = FU(41151),
-       pU = FU(41154),
-       nU = FU(40664),
-       NU = FU(40563),
-       dU = FU(40577),
-       AU = FU(40811),
-       oU = FU(41163),
-       WU = FU(40584);
+     var WI = sI(40989),
+       QI = sI(40998),
+       TI = sI(41005),
+       eI = sI(41008),
+       gI = sI(40504),
+       MI = sI(40412),
+       OI = sI(40430),
+       lI = sI(40649),
+       AI = sI(41011),
+       cI = sI(40432);
```

#### 3713. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28415` → after: `L28511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28511) · [Before (L28415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28415)

```diff
-         this.XW = UU, this._defaultMat = void 0, this.allMaterials = void 0, this._blockMatIDtoTerrainID = void 0, this._idCounter = void 0, this._terrainIDtoMatObject = void 0, this._texURLtoTerrainID = void 0, this._renderMatToTerrainID = void 0, this._defaultMat = GU(UU, "base … [truncated]
+         this.dc = II, this._defaultMat = void 0, this.allMaterials = void 0, this._blockMatIDtoTerrainID = void 0, this._idCounter = void 0, this._terrainIDtoMatObject = void 0, this._texURLtoTerrainID = void 0, this._renderMatToTerrainID = void 0, this._defaultMat = HI(II, "base … [truncated]
```

#### 3714. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28417` → after: `L28513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28513) · [Before (L28417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28417)

```diff
-       ruU(UU) {
+       FRI(II) {
```

#### 3715. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28419-L28420` → after: `L28515-L28516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28515-L28516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28515-L28516) · [Before (L28419-L28420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28419-L28420)

```diff
-         const uU = this.XW.Co.QL(UU);
-         "atlasLayer" === qU(uU) && (0, nU.y)(this.XW.Io).add(uU.yuU);
+         const RI = this.dc.JA.wq(II);
+         "atlasLayer" === EI(RI) && (0, gI.x)(this.dc.dA).add(RI.KRI);
```

#### 3716. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28422-L28425` → after: `L28518-L28521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28518-L28521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28518-L28521) · [Before (L28422-L28425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28422-L28425)

```diff
-           var FU = UU.XW.Co.QL(uU);
-           if (FU.rL) {
-             var tU = FU.rL;
-             return UU._renderMatToTerrainID.has(tU) || ((0, WU.e)(tU), UU._renderMatToTerrainID.set(tU, UU._idCounter++), vU.add(tU)), UU._renderMatToTerrainID.get(tU)
+           var sI = II.dc.JA.wq(RI);
+           if (sI.Eq) {
+             var WI = sI.Eq;
+             return II._renderMatToTerrainID.has(WI) || ((0, cI.f)(WI), II._renderMatToTerrainID.set(WI, II._idCounter++), bI.add(WI)), II._renderMatToTerrainID.get(WI)
```

#### 3717. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28427-L28429` → after: `L28523-L28525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28523-L28525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28523-L28525) · [Before (L28427-L28429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28427-L28429)

```diff
-           if (FU.suU.length) {
-             var aU = FU.suU[0];
-             return (aU = (0, AU.f)(UU.XW, FU, aU)) in UU._texURLtoTerrainID || (UU._texURLtoTerrainID[aU] = UU._idCounter++), UU._texURLtoTerrainID[aU]
+           if (sI.xRI.length) {
+             var QI = sI.xRI[0];
+             return (QI = (0, lI.d)(II.dc, sI, QI)) in II._texURLtoTerrainID || (II._texURLtoTerrainID[QI] = II._idCounter++), II._texURLtoTerrainID[QI]
```

#### 3718. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28436` → after: `L28532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28532) · [Before (L28436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28436)

```diff
-               XW: FU
+               dc: sI
```

#### 3719. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28438-L28440` → after: `L28534-L28536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28534-L28536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28534-L28536) · [Before (L28438-L28440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28438-L28440)

```diff
-             var gU = FU.Co.QL(uU);
-             if (gU.rL) return gU.rL;
-             if (0 === gU.suU.length) {
+             var TI = sI.JA.wq(RI);
+             if (TI.Eq) return TI.Eq;
+             if (0 === TI.xRI.length) {
```

#### 3720. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28443` → after: `L28539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28539) · [Before (L28443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28443)

```diff
-                 (0, NU.sb)(UU, {
+                 (0, MI.db)(II, {
```

#### 3721. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28450-L28451` → after: `L28546-L28547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28546-L28547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28546-L28547) · [Before (L28450-L28451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28450-L28451)

```diff
-               const uU = gU.suU,
-                 pU = gU.yuU >= 0,
+               const RI = TI.xRI,
+                 eI = TI.KRI >= 0,
```

#### 3722. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28453-L28457` → after: `L28549-L28553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28549-L28553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28549-L28553) · [Before (L28453-L28457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28453-L28457)

```diff
-                 dU = !!gU.PuU,
-                 WU = !nU && !dU && (gU.GuU || pU && uU.some((UU => FU.Co.RuU(UU)))),
-                 KU = uU.map((UU => sU(UU, FU.Io.de, WU))),
-                 xU = nU ? NU.p.opaque : WU ? NU.p.alphaTest : null;
-               (0, NU.sb)(UU, {
+                 OI = !!TI.HRI,
+                 cI = !gI && !OI && (TI.SRI || eI && RI.some((II => sI.JA.tRI(II)))),
+                 zI = RI.map((II => SI(II, sI.dA.Uq, cI))),
+                 JI = gI ? MI.l.opaque : cI ? MI.l.alphaTest : null;
+               (0, MI.db)(II, {
```

#### 3723. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28466` → after: `L28562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28562) · [Before (L28466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28466)

```diff
-                 Xe: LU
+                 JX: qI
```

#### 3724. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28472-L28473` → after: `L28568-L28569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28568-L28569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28568-L28569) · [Before (L28472-L28473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28472-L28473)

```diff
-                   pixels: null !== (eU = gU.cuU) && void 0 !== eU ? eU : null,
-                   layerWidth: null !== (bU = gU.zuU) && void 0 !== bU ? bU : null
+                   pixels: null !== (XI = TI.rRI) && void 0 !== XI ? XI : null,
+                   layerWidth: null !== (wI = TI.dRI) && void 0 !== wI ? wI : null
```

#### 3725. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28475-L28476` → after: `L28571-L28572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28571-L28572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28571-L28572) · [Before (L28475-L28476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28475-L28476)

```diff
-                 (0, NU.t)(UU, aU.j, (0, oU.j)(tU, KU, LU, FU.Io.cL(), !0))
-               } else LU && (0, NU.t)(UU, tU.c, (0, tU.j)(LU[0] + 1, LU[2]))
+                 (0, MI.o)(II, QI.k, (0, AI.j)(WI, zI, qI, sI.dA.Aq(), !0))
+               } else qI && (0, MI.o)(II, WI.d, (0, WI.i)(qI[0] + 1, qI[2]))
```

#### 3726. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28479` → after: `L28575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28575) · [Before (L28479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28479)

```diff
-               return xU(UU) || !UU.rL && UU.suU.length > 0 && !!UU.PuU && !!UU.huU
+               return JI(II) || !II.Eq && II.xRI.length > 0 && !!II.HRI && !!II.pRI
```

#### 3727. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28492` → after: `L28588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28588) · [Before (L28492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28492)

```diff
-         return (0, NU.jb)(this._terrainIDtoMatObject[UU])
+         return (0, MI.Y)(this._terrainIDtoMatObject[II])
```

#### 3728. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28495-L28497` → after: `L28591-L28593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28591-L28593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28591-L28593) · [Before (L28495-L28497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28495-L28497)

```diff
-         const uU = (0, NU.jb)(UU).diffuseTexture;
-         uU.mirror && (uU.mirror.hasAlpha = !0), uU.hasAlpha = !0, (0, WU.S)(UU, {
-           transparencyMode: NU.p.alphaTest,
+         const RI = (0, MI.Y)(II).diffuseTexture;
+         RI.mirror && (RI.mirror.hasAlpha = !0), RI.hasAlpha = !0, (0, cI.R)(II, {
+           transparencyMode: MI.l.alphaTest,
```

#### 3729. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28504` → after: `L28600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28600) · [Before (L28504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28504)

```diff
-       return !UU.rL && 0 === UU.suU.length && UU.alpha > 0 && UU.alpha < 1
+       return !II.Eq && 0 === II.xRI.length && II.alpha > 0 && II.alpha < 1
```

#### 3730. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28514` → after: `L28610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28610) · [Before (L28514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28514)

```diff
-       return UU.EuU ? UU.yuU >= 0 ? "atlasLayer" : "ownMaterial" : null
+       return II.vRI ? II.KRI >= 0 ? "atlasLayer" : "ownMaterial" : null
```

#### 3731. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28527` → after: `L28623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28623) · [Before (L28527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28527)

```diff
-       return (0, dU.x)(uU, {
+       return (0, OI.u)(RI, {
```

#### 3732. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28531` → after: `L28627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28627) · [Before (L28531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28531)

```diff
-         samplingMode: dU.j.nearestNearestMipLinear,
+         samplingMode: OI.k.nearestNearestMipLinear,
```

#### 3733. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28541-L28543` → after: `L28637-L28639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28637-L28639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28637-L28639) · [Before (L28541-L28543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28541-L28543)

```diff
-         Io: aU
-       } = UU, nU = (0, NU.v)(uU, aU.de);
-       (0, NU.sb)(nU, WU.d), null === FU || void 0 === FU || FU(nU);
+         dA: QI
+       } = II, gI = (0, MI.p)(RI, QI.Uq);
+       (0, MI.db)(gI, cI.e), null === sI || void 0 === sI || sI(gI);
```

#### 3734. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28545` → after: `L28641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28641) · [Before (L28545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28545)

```diff
-       return tU && bU.add(dU), (0, NU.t)(nU, pU.f, (0, pU.g)(aU, dU, tU)), (0, gU.g)(nU, (0, AU.b)(UU)), (0, WU.l)(dU), dU
+       return WI && wI.add(OI), (0, MI.o)(gI, eI.f, (0, eI.i)(QI, OI, WI)), (0, TI.h)(gI, (0, lI.c)(II)), (0, cI.j)(OI), OI
```

#### 3735. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28548` → after: `L28644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28644) · [Before (L28548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28548)

```diff
-   40734: (UU, uU, FU) => {
+   40580: (II, RI, sI) => {
```

#### 3736. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28553-L28557` → after: `L28649-L28653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28649-L28653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28649-L28653) · [Before (L28553-L28557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28553-L28557)

```diff
-     var tU = FU(4721),
-       aU = FU(40742),
-       gU = FU(40747),
-       pU = FU(40756),
-       nU = FU(40764);
+     var WI = sI(4627),
+       QI = sI(40586),
+       TI = sI(40588),
+       eI = sI(40595),
+       gI = sI(40602);
```

#### 3737. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28565` → after: `L28661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28661) · [Before (L28565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28565)

```diff
-       const tU = UU.uL(),
+       const WI = II.iJ(),
```

#### 3738. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28578` → after: `L28674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28674) · [Before (L28578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28578)

```diff
-           return FU ? UU._releaseBuffer(FU.buffer) : UU.UL.addOnce((() => {
+           return sI ? II._releaseBuffer(sI.buffer) : II.FJ.addOnce((() => {
```

#### 3739. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28605` → after: `L28701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28701) · [Before (L28605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28605)

```diff
-         this.terrainMatManager = UU, this.babylon = uU, this.Eo = FU, this.releasesCpuCopies = tU
+         this.terrainMatManager = II, this.babylon = RI, this.kA = sI, this.releasesCpuCopies = WI
```

#### 3740. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28611` → after: `L28707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28707) · [Before (L28611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28611)

```diff
-             FU && (0, nU.d)(FU.getWrapperBuffer())
+             sI && (0, gI.c)(sI.getWrapperBuffer())
```

#### 3741. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28617` → after: `L28713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28713) · [Before (L28617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28617)

```diff
-           tL: uU
+           VJ: RI
```

#### 3742. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28619` → after: `L28715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28715) · [Before (L28619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28619)

```diff
-           Eo: FU
+           kA: sI
```

#### 3743. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28628` → after: `L28724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28724) · [Before (L28628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28628)

```diff
-           aL: AU,
+           DJ: lI,
```

#### 3744. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28632-L28633` → after: `L28728-L28729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28728-L28729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28728-L28729) · [Before (L28632-L28633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28632-L28633)

```diff
-         UU.gL || console.warn(`assignMeshData: chunk mesh "${UU.name}" missing doNotSyncBoundingInfo`), UU.name = `chunk_${AU}_${oU}`;
-         const KU = (0, aU.g)(nU),
+         II.BJ || console.warn(`assignMeshData: chunk mesh "${II.name}" missing doNotSyncBoundingInfo`), II.name = `chunk_${lI}_${AI}`;
+         const zI = (0, QI.h)(gI),
```

#### 3745. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28635-L28636` → after: `L28731-L28732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28731-L28732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28731-L28732) · [Before (L28635-L28636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28635-L28636)

```diff
-           LU = uU.Ix ? (0, pU.e)(uU.Ix) : xU > 0 ? function(UU) {
-             return (!dU || dU.length < UU) && (dU = new Float32Array(UU).fill(tU.k)), dU.subarray(0, UU)
+           qI = RI.kJ ? (0, eI.d)(RI.kJ) : JI > 0 ? function(II) {
+             return (!OI || OI.length < II) && (OI = new Float32Array(II).fill(WI.i)), OI.subarray(0, II)
```

#### 3746. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28640` → after: `L28736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28736) · [Before (L28640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28640)

```diff
-         UU.material = null !== eU && void 0 !== eU ? eU : this.terrainMatManager.pL(oU)
+         II.material = null !== XI && void 0 !== XI ? XI : this.terrainMatManager.tJ(AI)
```

#### 3747. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28651` → after: `L28747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28747) · [Before (L28651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28651)

```diff
-             return tU ? tU.getWrapperBuffer() === NU : !FU
+             return WI ? WI.getWrapperBuffer() === MI : !sI
```

#### 3748. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28663` → after: `L28759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28759) · [Before (L28663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28663)

```diff
-           po: NU,
+           TA: MI,
```

#### 3749. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28665` → after: `L28761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28761) · [Before (L28665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28665)

```diff
-         } = this.babylon, oU = UU.uL(), WU = function(UU) {
+         } = this.babylon, AI = II.iJ(), cI = function(II) {
```

#### 3750. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28677` → after: `L28773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28773) · [Before (L28677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28677)

```diff
-           mU: bU,
+           aI: wI,
```

#### 3751. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28682` → after: `L28778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28778) · [Before (L28682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28682)

```diff
-         } = aU.c;
+         } = QI.e;
```

#### 3752. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28687` → after: `L28783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28783) · [Before (L28687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28687)

```diff
-         sU.useBoundingInfoFromGeometry || (sU.useBoundingInfoFromGeometry = !0, sU._boundingInfo = this.newChunkBoundingInfo()), UU.setVerticesBuffer(LU("position", bU, 3, dU.FLOAT, !1), !0, tU), KU(UU, tU, pU.length), UU.nL(), nU && UU.setVerticesData("aPackedLightLevels", eU(nU … [truncated]
+         SI.useBoundingInfoFromGeometry || (SI.useBoundingInfoFromGeometry = !0, SI._boundingInfo = this.newChunkBoundingInfo()), II.setVerticesBuffer(qI("position", wI, 3, OI.FLOAT, !1), !0, WI), zI(II, WI, eI.length), II.fJ(), gI && II.setVerticesData("aPackedLightLevels", XI(gI … [truncated]
```

#### 3753. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28691` → after: `L28787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28787) · [Before (L28691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28691)

```diff
-   40729: (UU, uU, FU) => {
+   40573: (II, RI, sI) => {
```

#### 3754. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28696` → after: `L28790-L28792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28790-L28792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28790-L28792) · [Before (L28696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28696)

```diff
-       f: () => zU
+       h: () => nI,
+       k: () => ZI,
+       o: () => jI
```

#### 3755. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28700` → after: `L28796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28796) · [Before (L28700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28700)

```diff
-         this.NK = new Float64Array(54), this.useSeed = !1, this.seed = null
+         this.Pc = new Float64Array(54), this.useSeed = !1, this.seed = null
```

#### 3756. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28712` → after: `L28808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28808) · [Before (L28712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28712)

```diff
-         NK: UU.NK,
+         Pc: II.Pc,
```

#### 3757. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28719` → after: `L28815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28815) · [Before (L28719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28719)

```diff
-         this.enabled = !0, this.oo = new WeakMap, this.inFlight = new WeakMap
+         this.enabled = !0, this.gA = new WeakMap, this.inFlight = new WeakMap
```

#### 3758. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28722-L28725` → after: `L28818-L28821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28818-L28821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28818-L28821) · [Before (L28722-L28725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28722-L28725)

```diff
-         const tU = this.oo.get(UU);
-         return !!tU && (tU.Ix !== uU ? (this.oo.delete(UU), !1) : this.enabled && function(UU, uU) {
-           const FU = UU.NK,
-             tU = uU.NK;
+         const WI = this.gA.get(II);
+         return !!WI && (WI.kJ !== RI ? (this.gA.delete(II), !1) : this.enabled && function(II, RI) {
+           const sI = II.Pc,
+             WI = RI.Pc;
```

#### 3759. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28738-L28739` → after: `L28834-L28835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28834-L28835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28834-L28835) · [Before (L28738-L28739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28738-L28739)

```diff
-         const FU = this.oo.get(UU);
-         if (FU && FU.Ix === uU) return FU.inputs.seed
+         const sI = this.gA.get(II);
+         if (sI && sI.kJ === RI) return sI.inputs.seed
```

#### 3760. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28750` → after: `L28846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28846) · [Before (L28750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28750)

```diff
-           if (this.inFlight.delete(UU), "clientBfs" === FU) return void this.oo.set(UU, {
+           if (this.inFlight.delete(II), "clientBfs" === sI) return void this.gA.set(II, {
```

#### 3761. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28752` → after: `L28848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28848) · [Before (L28752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28752)

```diff
-             Ix: tU
+             kJ: WI
```

#### 3762. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28754-L28755` → after: `L28850-L28851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28850-L28851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28850-L28851) · [Before (L28754-L28755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28754-L28755)

```diff
-           const uU = this.oo.get(UU);
-           if ("reused" === FU && uU) return void this.oo.set(UU, {
+           const RI = this.gA.get(II);
+           if ("reused" === sI && RI) return void this.gA.set(II, {
```

#### 3763. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28757` → after: `L28853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28853) · [Before (L28757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28757)

```diff
-             Ix: tU
+             kJ: WI
```

#### 3764. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28760` → after: `L28856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28856) · [Before (L28760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28760)

```diff
-         this.oo.delete(UU)
+         this.gA.delete(II)
```

#### 3765. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28763-L28765` → after: `L28859-L28861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28859-L28861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28859-L28861) · [Before (L28763-L28765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28763-L28765)

```diff
-     var pU = FU(4712),
-       nU = FU(4721),
-       NU = FU(40732);
+     var eI = sI(4622),
+       gI = sI(4627),
+       MI = sI(40575);
```

#### 3766. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28778-L28780` → after: `L28874-L28876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28874-L28876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28874-L28876) · [Before (L28778-L28780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28778-L28780)

```diff
-     var AU = FU(40734),
-       oU = FU(40756),
-       WU = FU(40766);
+     var lI = sI(40580),
+       AI = sI(40595),
+       cI = sI(40606);
```

#### 3767. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28784` → after: `L28880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28880) · [Before (L28784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28784)

```diff
-         this.material = null, this.visibility = 1, this.vertexCount = 0, this.metadata = {}, this.LJ = KU, this.Rx = !1
+         this.material = null, this.visibility = 1, this.vertexCount = 0, this.metadata = {}, this.HZ = zI, this.pJ = !1
```

#### 3768. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28787` → after: `L28883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28883) · [Before (L28787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28787)

```diff
-         return this.Rx
+         return this.pJ
```

#### 3769. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28790` → after: `L28886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28886) · [Before (L28790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28790)

```diff
-         this.Rx = !0
+         this.pJ = !0
```

#### 3770. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28793-L28794` → after: `L28889-L28890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28889-L28890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28889-L28890) · [Before (L28793-L28794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28793-L28794)

```diff
-     var LU = FU(40769),
-       eU = FU(40775);
+     var qI = sI(40614),
+       XI = sI(40616);
```

#### 3771. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28868-L28871` → after: `L28964-L28967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28964-L28967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28964-L28967) · [Before (L28868-L28871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28868-L28871)

```diff
-     var qU = FU(40788),
-       CU = FU(40795);
-     var vU = FU(40803),
-       iU = FU(40811);
+     var EI = sI(40627),
+       kI = sI(40634);
+     var bI = sI(40643),
+       xI = sI(40649);
```

#### 3772. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28876` → after: `L28972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28972) · [Before (L28876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28876)

```diff
-         this.budget = UU, this.ld = new Map, this.heldBytes = 0, this.jobs = 0, this.forgotten = [], this.forgetAll = !1
+         this.budget = II, this.GO = new Map, this.heldBytes = 0, this.jobs = 0, this.forgotten = [], this.forgetAll = !1
```

#### 3773. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28892-L28893` → after: `L28988-L28989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28988-L28989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28988-L28989) · [Before (L28892-L28893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28892-L28893)

```diff
-           const oU = NU.bL;
-           let WU = this.ld.get(AU);
+           const AI = MI.hJ;
+           let cI = this.GO.get(lI);
```

#### 3774. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28903` → after: `L28999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR28999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L28999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L28999) · [Before (L28903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28903)

```diff
-           }, this.ld.set(AU, WU)), WU.version = oU, WU.bytes = KU.byteLength, WU.used = tU, this.heldBytes += KU.byteLength, gU.push(AU), pU.push(KU)
+           }, this.GO.set(lI, cI)), cI.version = AI, cI.bytes = zI.byteLength, cI.used = WI, this.heldBytes += zI.byteLength, TI.push(lI), eI.push(zI)
```

#### 3775. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28905` → after: `L29001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29001) · [Before (L28905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28905)

```diff
-         this.heldBytes > this.budget && this.ld.size > sU && this.forgetOldest(tU);
+         this.heldBytes > this.budget && this.GO.size > SI && this.forgetOldest(WI);
```

#### 3776. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28916` → after: `L29012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29012) · [Before (L28916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28916)

```diff
-         const uU = [...this.ld].sort(((UU, uU) => {
+         const RI = [...this.GO].sort(((II, RI) => {
```

#### 3777. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28925` → after: `L29021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29021) · [Before (L28925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28925)

```diff
-           this.ld.delete(FU), this.heldBytes -= tU, this.forgotten.push(FU)
+           this.GO.delete(sI), this.heldBytes -= WI, this.forgotten.push(sI)
```

#### 3778. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28929-L28930` → after: `L29025-L29026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29025-L29026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29025-L29026) · [Before (L28929-L28930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28929-L28930)

```diff
-         const uU = this.ld.get(UU);
-         uU && (this.ld.delete(UU), this.heldBytes -= uU.bytes, this.forgotten.push(UU))
+         const RI = this.GO.get(II);
+         RI && (this.GO.delete(II), this.heldBytes -= RI.bytes, this.forgotten.push(II))
```

#### 3779. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28933` → after: `L29029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29029) · [Before (L28933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28933)

```diff
-         this.ld.clear(), this.heldBytes = 0, this.forgotten = [], this.forgetAll = !0
+         this.GO.clear(), this.heldBytes = 0, this.forgotten = [], this.forgetAll = !0
```

#### 3780. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28936` → after: `L29032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29032) · [Before (L28936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28936)

```diff
-         return this.ld.size
+         return this.GO.size
```

#### 3781. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28945` → after: `L29041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29041) · [Before (L28945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28945)

```diff
-         this.capacity = UU, this.ld = new Map, this.job = 1, this.forgotten = [], this.forgetAll = !1
+         this.capacity = II, this.GO = new Map, this.job = 1, this.forgotten = [], this.forgetAll = !1
```

#### 3782. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28948` → after: `L29044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29044) · [Before (L28948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28948)

```diff
-         const FU = this.ld.get(UU);
+         const sI = this.GO.get(II);
```

#### 3783. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28958-L28960` → after: `L29054-L29056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29054-L29056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29054-L29056) · [Before (L28958-L28960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28958-L28960)

```diff
-           }] of this.ld) {
-           if (this.ld.size <= this.capacity) break;
-           aU !== this.job && (this.ld.delete(tU), this.forgotten.push(tU))
+           }] of this.GO) {
+           if (this.GO.size <= this.capacity) break;
+           QI !== this.job && (this.GO.delete(WI), this.forgotten.push(WI))
```

#### 3784. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28969` → after: `L29065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29065) · [Before (L28969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28969)

```diff
-         uU.job = this.job, this.ld.delete(UU), this.ld.set(UU, uU)
+         RI.job = this.job, this.GO.delete(II), this.GO.set(II, RI)
```

#### 3785. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28972` → after: `L29068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29068) · [Before (L28972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28972)

```diff
-         this.ld.delete(UU) && this.forgotten.push(UU)
+         this.GO.delete(II) && this.forgotten.push(II)
```

#### 3786. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28976` → after: `L29072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29072) · [Before (L28976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28976)

```diff
-         (null === (FU = this.ld.get(UU)) || void 0 === FU ? void 0 : FU.tag) === uU && this.drop(UU)
+         (null === (sI = this.GO.get(II)) || void 0 === sI ? void 0 : sI.tag) === RI && this.drop(II)
```

#### 3787. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28979` → after: `L29075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29075) · [Before (L28979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28979)

```diff
-         this.ld.clear(), this.forgotten = [], this.forgetAll = !0
+         this.GO.clear(), this.forgotten = [], this.forgetAll = !0
```

#### 3788. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L28982` → after: `L29078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29078) · [Before (L28982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L28982)

```diff
-         return this.ld.size
+         return this.GO.size
```

#### 3789. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29028` → after: `L29124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29124) · [Before (L29028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29028)

```diff
-         return null !== (UU = null === (uU = this.busynessTracker) || void 0 === uU ? void 0 : uU.totalInFlightCount) && void 0 !== UU ? UU : 0
+         return null !== (II = null === (RI = this.busynessTracker) || void 0 === RI ? void 0 : RI.totalInFlightCount) && void 0 !== II ? II : 0
```

#### 3790. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29044` → after: `L29140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29140) · [Before (L29044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29044)

```diff
-         this.XW = UU, this.terrainMatManager = uU, this.babylon = FU, this.opts = tU, this.allTerrainMaterials = void 0, this._defaultMaterial = void 0, this.meshBuilder = void 0, this.workers = [], this.busynessTracker = null, this.workersStopped = !1, this.workerScanStartIndex  … [truncated]
+         this.dc = II, this.terrainMatManager = RI, this.babylon = sI, this.opts = WI, this.allTerrainMaterials = void 0, this._defaultMaterial = void 0, this.meshBuilder = void 0, this.workers = [], this.busynessTracker = null, this.workersStopped = !1, this.workerScanStartIndex  … [truncated]
```

#### 3791. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29047` → after: `L29143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29143) · [Before (L29047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29047)

```diff
-             return !(null === (uU = this.currentChunkOf(UU)) || void 0 === uU || !uU.qL)
+             return !(null === (RI = this.currentChunkOf(II)) || void 0 === RI || !RI.Iq)
```

#### 3792. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29060` → after: `L29156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29156) · [Before (L29060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29060)

```diff
-           aL: null,
+           DJ: null,
```

#### 3793. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29062-L29065` → after: `L29158-L29161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29158-L29161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29158-L29161) · [Before (L29062-L29065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29062-L29065)

```diff
-           Bx: !1,
-           jx: !1,
-           gx: null,
-           lx: null
+           xJ: !1,
+           wJ: !1,
+           Nz: null,
+           vJ: null
```

#### 3794. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29069-L29071` → after: `L29165-L29167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29165-L29167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29165-L29167) · [Before (L29069-L29071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29069-L29071)

```diff
-           return (null === (uU = FU) || void 0 === uU ? void 0 : uU.version) !== UU.bL && (FU = {
-             version: UU.bL,
-             runs: this.XW.fo.vL.encode(UU.NK)
+           return (null === (RI = sI) || void 0 === RI ? void 0 : RI.version) !== II.hJ && (sI = {
+             version: II.hJ,
+             runs: this.dc.FA.Wq.encode(II.Pc)
```

#### 3795. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29073` → after: `L29169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29169) · [Before (L29073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29073)

```diff
-         }, this.allTerrainMaterials = uU.allMaterials, this._defaultMaterial = uU._defaultMat, this.Eo = null !== (aU = tU.Eo) && void 0 !== aU ? aU : 32
+         }, this.allTerrainMaterials = RI.allMaterials, this._defaultMaterial = RI._defaultMat, this.kA = null !== (QI = WI.kA) && void 0 !== QI ? QI : 32
```

#### 3796. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29079-L29087` → after: `L29175-L29183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29175-L29183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29175-L29183) · [Before (L29079-L29087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29079-L29087)

```diff
-           Co: aU,
-           Io: gU
-         } = this.XW;
-         this.chunkStandIns = !(null === (UU = gU.iL) || void 0 === UU || !UU.terrain);
-         const pU = aU.BK,
-           nU = gU.sL,
-           NU = gU.Vx === gU.Yx[0],
-           dU = aU.PL,
-           oU = aU.hL,
+           JA: QI,
+           dA: TI
+         } = this.dc;
+         this.chunkStandIns = !(null === (II = TI.Qq) || void 0 === II || !II.terrain);
+         const eI = QI.jz,
+           gI = TI.Tq,
+           MI = TI.LJ === TI.ZJ[0],
+           OI = QI.eq,
+           AI = QI.Mq,
```

#### 3797. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29089-L29093` → after: `L29185-L29189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29185-L29189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29185-L29189) · [Before (L29089-L29093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29089-L29093)

```diff
-           KU = gU.Yx,
-           xU = gU.Vx,
-           eU = aU.EL,
-           bU = aU.yL,
-           qU = this.XW.Zx ? function(UU, uU) {
+           zI = TI.ZJ,
+           JI = TI.LJ,
+           XI = QI.Oq,
+           wI = QI.lq,
+           EI = this.dc.XJ ? function(II, RI) {
```

#### 3798. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29102-L29104` → after: `L29198-L29200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29198-L29200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29198-L29200) · [Before (L29102-L29104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29102-L29104)

```diff
-           }(oU, aU.oL) : null,
-           vU = (gU.iL ? !(null === (uU = gU.iL.terrain) || void 0 === uU || !uU.faceGroups) : gU.cL()) ? this.listFaceGroupTerrainIds(WU) : [],
-           iU = gU.iL ? LU.p : LU.d;
+           }(AI, QI.uJ) : null,
+           bI = (TI.Qq ? !(null === (RI = TI.Qq.terrain) || void 0 === RI || !RI.faceGroups) : TI.Aq()) ? this.listFaceGroupTerrainIds(cI) : [],
+           xI = TI.Qq ? qI.r : qI.b;
```

#### 3799. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29106-L29108` → after: `L29202-L29204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29202-L29204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29202-L29204) · [Before (L29106-L29108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29106-L29108)

```diff
-         (gU.iL ? !(null === (FU = gU.iL.terrain) || void 0 === FU || !FU.visibilityGraph) : gU.cL()) && (sU = this.listVisOccluders(dU, oU, WU), this.visibility = new CU.d(sU, dU, ((UU, uU, FU, tU) => this.settledAirStamp(UU, uU, FU, tU)), this.visAirSource()), this.visibility.bu … [truncated]
-         const GU = gU.iL ? null : gU.engine,
-           PU = !!GU && (null !== (tU = GU.zL) && void 0 !== tU ? tU : 0) >= 2;
+         (TI.Qq ? !(null === (sI = TI.Qq.terrain) || void 0 === sI || !sI.visibilityGraph) : TI.Aq()) && (SI = this.listVisOccluders(OI, AI, cI), this.visibility = new kI.b(SI, OI, ((II, RI, sI, WI) => this.settledAirStamp(II, RI, sI, WI)), this.visAirSource()), this.visibility.bu … [truncated]
+         const HI = TI.Qq ? null : TI.engine,
+           pI = !!HI && (null !== (WI = HI.cq) && void 0 !== WI ? WI : 0) >= 2;
```

#### 3800. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29120` → after: `L29216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29216) · [Before (L29120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29120)

```diff
-         this.meshBuilder = new AU.d(this.terrainMatManager, this.babylon, this.Eo, PU);
+         this.meshBuilder = new lI.d(this.terrainMatManager, this.babylon, this.kA, pI);
```

#### 3801. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29122-L29124` → after: `L29218-L29220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29218-L29220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29218-L29220) · [Before (L29122-L29124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29122-L29124)

```diff
-           JL: hU,
-           SL: EU,
-           ZL: yU
+           zq: vI,
+           Jq: KI,
+           qq: rI
```

#### 3802. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29126` → after: `L29222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29222) · [Before (L29126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29126)

```diff
-           Eo: this.Eo,
+           kA: this.kA,
```

#### 3803. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29133-L29134` → after: `L29229-L29230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29229-L29230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29229-L29230) · [Before (L29133-L29134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29133-L29134)

```diff
-           Yx: KU,
-           Vx: xU,
+           ZJ: zI,
+           LJ: JI,
```

#### 3804. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29155-L29156` → after: `L29251-L29252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29251-L29252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29251-L29252) · [Before (L29155-L29156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29155-L29156)

```diff
-         const uU = null !== (UU = this.opts.meshingWorkerCount) && void 0 !== UU ? UU : 1;
-         this.busynessTracker = new NU.c(uU), this.busynessTracker.markWindowStart(), this.endWorkers();
+         const RI = null !== (II = this.opts.meshingWorkerCount) && void 0 !== II ? II : 1;
+         this.busynessTracker = new MI.e(RI), this.busynessTracker.markWindowStart(), this.endWorkers();
```

#### 3805. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29166` → after: `L29262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29262) · [Before (L29166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29166)

```diff
-         null !== this.busynessTracker && (this.endWorkers(), this.workersStopped || (this.resultQueue.drainAll(), this.lostWorkers.clear(), this.retiredWorkers.clear(), this.workerReplacements.length = 0, this.jobsTowardRefill.length = 0, this.lostCauses.length = 0, this.workerSc … [truncated]
+         null !== this.busynessTracker && (this.endWorkers(), this.workersStopped || (this.resultQueue.drainAll(), this.lostWorkers.clear(), this.retiredWorkers.clear(), this.workerReplacements.length = 0, this.jobsTowardRefill.length = 0, this.lostCauses.length = 0, this.workerSc … [truncated]
```

#### 3806. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29170` → after: `L29266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29266) · [Before (L29170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29170)

```diff
-         for (const FU of new Set(Object.values(UU)))(0, LU.t)(this.terrainMatManager.getModel(FU)) && uU.push(FU);
+         for (const sI of new Set(Object.values(II)))(0, qI.s)(this.terrainMatManager.getModel(sI)) && RI.push(sI);
```

#### 3807. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29183` → after: `L29279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29279) · [Before (L29183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29183)

```diff
-               const UU = this.XW.Co.QL(tU),
+               const II = this.dc.JA.wq(WI),
```

#### 3808. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29186` → after: `L29282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29282) · [Before (L29186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29186)

```diff
-               nU = !!UU && (0, qU.o)(gU, (0, iU.k)(UU), !!UU.rL), aU.set(tU, nU)
+               gI = !!II && (0, EI.o)(TI, (0, xI.m)(II), !!II.Eq), QI.set(WI, gI)
```

#### 3809. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29198-L29199` → after: `L29294-L29295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29294-L29295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29294-L29295) · [Before (L29198-L29199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29198-L29199)

```diff
-         const gU = UU.lx,
-           pU = (null !== (uU = gU.get(-1, 0, 0)) && void 0 !== uU && uU.NK ? 1 : 0) | (null !== (FU = gU.get(0, -1, 0)) && void 0 !== FU && FU.NK ? 2 : 0) | (null !== (tU = gU.get(0, 0, -1)) && void 0 !== tU && tU.NK ? 4 : 0),
+         const TI = II.vJ,
+           eI = (null !== (RI = TI.get(-1, 0, 0)) && void 0 !== RI && RI.Pc ? 1 : 0) | (null !== (sI = TI.get(0, -1, 0)) && void 0 !== sI && sI.Pc ? 2 : 0) | (null !== (WI = TI.get(0, 0, -1)) && void 0 !== WI && WI.Pc ? 4 : 0),
```

#### 3810. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29203-L29205` → after: `L29299-L29301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29299-L29301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29299-L29301) · [Before (L29203-L29205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29203-L29205)

```diff
-           const uU = UU.NK.data;
-           NU = (0, qU.r)(uU, UU.Bx, UU.size, aU.occluders, this.visScratch, UU.gx), this.visKept.set(UU, {
-             voxelVersion: UU.bL,
+           const RI = II.Pc.data;
+           MI = (0, EI.q)(RI, II.xJ, II.size, QI.occluders, this.visScratch, II.Nz), this.visKept.set(II, {
+             voxelVersion: II.hJ,
```

#### 3811. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29213` → after: `L29309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29309) · [Before (L29213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29213)

```diff
-         return uU && uU.voxelVersion === UU.bL ? uU.graphs : void 0
+         return RI && RI.voxelVersion === II.hJ ? RI.graphs : void 0
```

#### 3812. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29220` → after: `L29316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29316) · [Before (L29220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29220)

```diff
-         void 0 === gU ? gU = aU && null !== (pU = aU.graphs) && void 0 !== pU ? pU : null : aU && this.visKept.set(UU, {
+         void 0 === TI ? TI = QI && null !== (eI = QI.graphs) && void 0 !== eI ? eI : null : QI && this.visKept.set(II, {
```

#### 3813. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29224` → after: `L29320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29320) · [Before (L29224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29224)

```diff
-         this.visibility.setChunk(UU.i, UU.j, UU.k, gU, FU, null !== (tU = null === aU || void 0 === aU ? void 0 : aU.stamps) && void 0 !== tU ? tU : cU)
+         this.visibility.setChunk(II.i, II.j, II.k, TI, sI, null !== (WI = null === QI || void 0 === QI ? void 0 : QI.stamps) && void 0 !== WI ? WI : dI)
```

#### 3814. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29227` → after: `L29323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29323) · [Before (L29227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29227)

```diff
-         return this.chunkObjectId(UU) * 2 ** 24 + UU.IL[uU] % 2 ** 24
+         return this.chunkObjectId(II) * 2 ** 24 + II.kq[RI] % 2 ** 24
```

#### 3815. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29235` → after: `L29331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29331) · [Before (L29235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29235)

```diff
-           FU = UU.lx,
+           sI = II.vJ,
```

#### 3816. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29240` → after: `L29336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29336) · [Before (L29240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29240)

```diff
-           uU[3 + aU] = null !== FU && void 0 !== FU && FU.NK ? this.visStamp(FU, aU) : -1
+           RI[3 + QI] = null !== sI && void 0 !== sI && sI.Pc ? this.visStamp(sI, QI) : -1
```

#### 3817. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29247` → after: `L29343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29343) · [Before (L29247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29247)

```diff
-         null !== FU && (UU.Bx || uU) && FU(UU.i, UU.j, UU.k)
+         null !== sI && (II.xJ || RI) && sI(II.i, II.j, II.k)
```

#### 3818. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29250-L29251` → after: `L29346-L29347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29346-L29347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29346-L29347) · [Before (L29250-L29251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29250-L29251)

```diff
-         const aU = this.XW.fo.ML.XL(UU, uU, FU);
-         return !aU || !aU.Bx || aU.kL || aU.xL ? -1 : this.visStamp(aU, tU)
+         const QI = this.dc.FA.Sq.Hq(II, RI, sI);
+         return !QI || !QI.xJ || QI.bq || QI.oJ ? -1 : this.visStamp(QI, WI)
```

#### 3819. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29254` → after: `L29350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29350) · [Before (L29254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29254)

```diff
-         const UU = this.XW.fo.ML;
+         const II = this.dc.FA.Sq;
```

#### 3820. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29257` → after: `L29353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29353) · [Before (L29257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29257)

```diff
-           chunkAt: (uU, FU, tU) => UU.XL(uU, FU, tU),
+           chunkAt: (RI, sI, WI) => II.Hq(RI, sI, WI),
```

#### 3821. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29261` → after: `L29357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29357) · [Before (L29261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29261)

```diff
-             if (!tU.Bx || tU.kL || tU.xL) FU[0] = FU[1] = FU[2] = -1;
+             if (!WI.xJ || WI.bq || WI.oJ) sI[0] = sI[1] = sI[2] = -1;
```

#### 3822. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29263` → after: `L29359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29359) · [Before (L29263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29263)

```diff
-               for (let aU = 0; aU < 3; aU++) FU[aU] = uU * 2 ** 24 + tU.IL[aU] % 2 ** 24
+               for (let QI = 0; QI < 3; QI++) sI[QI] = RI * 2 ** 24 + WI.kq[QI] % 2 ** 24
```

#### 3823. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29288` → after: `L29384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29384) · [Before (L29288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29288)

```diff
-           null === (tU = this.meshProbe) || void 0 === tU || tU.received(aU), this.busynessTracker.onJobCompleted(UU), this.jobsInFlight[UU].delete(aU.meshJobId), this._meshJobsDone++, this.queueBudget.jobDone(aU.jobMs), this.refillReplacements(UU), !1 === aU.lightOnlyUpdate && ( … [truncated]
+           null === (WI = this.meshProbe) || void 0 === WI || WI.received(QI), this.busynessTracker.onJobCompleted(II), this.jobsInFlight[II].delete(QI.meshJobId), this._meshJobsDone++, this.queueBudget.jobDone(QI.jobMs), this.refillReplacements(II), !1 === QI.lightOnlyUpdate && ( … [truncated]
```

#### 3824. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29304` → after: `L29400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29400) · [Before (L29304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29304)

```diff
-         return ++this.workerScanStartIndex >= FU && (this.workerScanStartIndex = 0), UU >= 0 && UU < FU && tU(UU) === pU ? UU : gU
+         return ++this.workerScanStartIndex >= sI && (this.workerScanStartIndex = 0), II >= 0 && II < sI && WI(II) === eI ? II : TI
```

#### 3825. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29309` → after: `L29405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29405) · [Before (L29309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29309)

```diff
-         console.warn(`Meshing worker ${UU} was lost (${FU}): queueing its ${tU.size} jobs in flight again`);
+         console.warn(`Meshing worker ${II} was lost (${sI}): queueing its ${WI.size} jobs in flight again`);
```

#### 3826. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29312` → after: `L29408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29408) · [Before (L29312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29312)

```diff
-           this.busynessTracker.onJobCancelled(UU), null === (aU = this.meshProbe) || void 0 === aU || aU.failed(gU), pU.xL === gU && this.XW.fo.ML.XL(pU.i, pU.j, pU.k) === pU && (pU.xL = 0, pU.kL = !0, pU.fL = !0, this.XW.fo.BL(pU, !0))
+           this.busynessTracker.onJobCancelled(II), null === (QI = this.meshProbe) || void 0 === QI || QI.failed(TI), eI.oJ === TI && this.dc.FA.Sq.Hq(eI.i, eI.j, eI.k) === eI && (eI.oJ = 0, eI.bq = !0, eI.vq = !0, this.dc.FA.xq(eI, !0))
```

#### 3827. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29323-L29324` → after: `L29419-L29420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29419-L29420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29419-L29420) · [Before (L29323-L29324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29323-L29324)

```diff
-           tU = null !== (uU = this.workerReplacements[UU]) && void 0 !== uU ? uU : 0;
-         if (tU >= 3) this.retireWorker(UU, `3 replacements used: ${FU}`);
+           WI = null !== (RI = this.workerReplacements[II]) && void 0 !== RI ? RI : 0;
+         if (WI >= 3) this.retireWorker(II, `3 replacements used: ${sI}`);
```

#### 3828. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29330` → after: `L29426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29426) · [Before (L29330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29330)

```diff
-             return void this.retireWorker(UU, `no new worker (${aU instanceof Error?aU.message:String(aU)}): ${FU}`)
+             return void this.retireWorker(II, `no new worker (${QI instanceof Error?QI.message:String(QI)}): ${sI}`)
```

#### 3829. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29332` → after: `L29428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29428) · [Before (L29332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29332)

```diff
-           this.lostWorkers.delete(UU), this.XW.lL(`Meshing worker ${UU} replaced (${tU+1} of 3): ${FU}`)
+           this.lostWorkers.delete(II), this.dc.Kq(`Meshing worker ${II} replaced (${WI+1} of 3): ${sI}`)
```

#### 3830. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29338-L29339` → after: `L29434-L29435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29434-L29435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29434-L29435) · [Before (L29338-L29339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29338-L29339)

```diff
-         const FU = (null !== (uU = this.jobsTowardRefill[UU]) && void 0 !== uU ? uU : 0) + 1;
-         FU < 1e3 ? this.jobsTowardRefill[UU] = FU : (this.jobsTowardRefill[UU] = 0, this.workerReplacements[UU]--)
+         const sI = (null !== (RI = this.jobsTowardRefill[II]) && void 0 !== RI ? RI : 0) + 1;
+         sI < 1e3 ? this.jobsTowardRefill[II] = sI : (this.jobsTowardRefill[II] = 0, this.workerReplacements[II]--)
```

#### 3831. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29342` → after: `L29438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29438) · [Before (L29342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29342)

```diff
-         if (this.workers[UU].terminate(), this.retiredWorkers.add(UU), this.XW.lL(`Meshing worker ${UU} is out for good, ${uU}`), this.retiredWorkers.size === this.workers.length) {
+         if (this.workers[II].terminate(), this.retiredWorkers.add(II), this.dc.Kq(`Meshing worker ${II} is out for good, ${RI}`), this.retiredWorkers.size === this.workers.length) {
```

#### 3832. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29348` → after: `L29444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29444) · [Before (L29348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29348)

```diff
-         null !== uU.message && this.XW.lL(`Meshing worker ${UU}: ${uU.message}`);
+         null !== RI.message && this.dc.Kq(`Meshing worker ${II}: ${RI.message}`);
```

#### 3833. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29353` → after: `L29449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29449) · [Before (L29353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29353)

```diff
-           const UU = null !== (tU = uU.message) && void 0 !== tU ? tU : `Wasm light failure: ${FU}`,
+           const II = null !== (WI = RI.message) && void 0 !== WI ? WI : `Wasm light failure: ${sI}`,
```

#### 3834. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29355` → after: `L29451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29451) · [Before (L29355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29355)

```diff
-           this.XW.OL(new Error(UU), {
+           this.dc.rq(new Error(II), {
```

#### 3835. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29358` → after: `L29454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29454) · [Before (L29358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29358)

```diff
-             deviceMemory: String(null !== pU && void 0 !== pU ? pU : "unreported")
+             deviceMemory: String(null !== eI && void 0 !== eI ? eI : "unreported")
```

#### 3836. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29365` → after: `L29461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29461) · [Before (L29365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29365)

```diff
-         uU.lost && this.markLost(UU, null !== (pU = uU.message) && void 0 !== pU ? pU : "no message")
+         RI.lost && this.markLost(II, null !== (eI = RI.message) && void 0 !== eI ? eI : "no message")
```

#### 3837. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29379-L29383` → after: `L29475-L29479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29475-L29479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29475-L29479) · [Before (L29379-L29383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29379-L29383)

```diff
-         this.XW.lL(`Meshing worker ${UU} failed chunk (${aU}, ${gU}, ${nU}): ${dU}`), this.jobEnded(UU, NU), null === (FU = this.meshProbe) || void 0 === FU || FU.failed(NU), AU ? this.lightUnused(aU, gU, nU, NU) : (this.chunkMirrors[UU].reset(), this.lightMirrors[UU].reset()), o … [truncated]
-         const xU = this.XW.fo.ML.XL(aU, gU, nU);
-         if (!xU || xU.xL !== NU) return;
-         xU.xL = 0, xU.kL = !0, xU.fL = !0;
-         const LU = null !== (tU = this.meshFailures.get(xU)) && void 0 !== tU ? tU : {
+         this.dc.Kq(`Meshing worker ${II} failed chunk (${QI}, ${TI}, ${gI}): ${OI}`), this.jobEnded(II, MI), null === (sI = this.meshProbe) || void 0 === sI || sI.failed(MI), lI ? this.lightUnused(QI, TI, gI, MI) : (this.chunkMirrors[II].reset(), this.lightMirrors[II].reset()), A … [truncated]
+         const JI = this.dc.FA.Sq.Hq(QI, TI, gI);
+         if (!JI || JI.oJ !== MI) return;
+         JI.oJ = 0, JI.bq = !0, JI.vq = !0;
+         const qI = null !== (WI = this.meshFailures.get(JI)) && void 0 !== WI ? WI : {
```

#### 3838. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29390-L29392` → after: `L29486-L29488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29486-L29488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29486-L29488) · [Before (L29390-L29392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29390-L29392)

```diff
-           const UU = LU.lostMesher >= 2 ? `lost its worker's mesher ${LU.lostMesher} times` : LU.refused >= 6 ? `was refused memory ${LU.refused} times` : `failed ${LU.failed} times in a row`;
-           this.XW.lL(`Meshing chunk (${aU}, ${gU}, ${nU}) ${UU}, so it is dropped until it reloads: ${dU}`)
-         } else this.meshFailures.set(xU, LU), this.XW.fo.BL(xU, !0)
+           const II = qI.lostMesher >= 2 ? `lost its worker's mesher ${qI.lostMesher} times` : qI.refused >= 6 ? `was refused memory ${qI.refused} times` : `failed ${qI.failed} times in a row`;
+           this.dc.Kq(`Meshing chunk (${QI}, ${TI}, ${gI}) ${II}, so it is dropped until it reloads: ${OI}`)
+         } else this.meshFailures.set(JI, qI), this.dc.FA.xq(JI, !0)
```

#### 3839. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29395` → after: `L29491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29491) · [Before (L29395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29395)

```diff
-         this.droppedChunks.add(UU), UU.kL = !1, UU.fL = !1, this.eL(UU)
+         this.droppedChunks.add(II), II.bq = !1, II.vq = !1, this.yJ(II)
```

#### 3840. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29411-L29412` → after: `L29507-L29508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29507-L29508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29507-L29508) · [Before (L29411-L29412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29411-L29412)

```diff
-           fo: uU
-         } = this.XW, {
+           FA: RI
+         } = this.dc, {
```

#### 3841. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29416-L29417` → after: `L29512-L29513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29512-L29513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29512-L29513) · [Before (L29416-L29417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29416-L29417)

```diff
-         } = UU, gU = uU.ML.XL(FU, tU, aU);
-         return gU && gU.xL === UU.meshJobId ? uU.HL.includes(FU, tU, aU) || uU.mL.includes(FU, tU, aU) ? null : gU : null
+         } = II, TI = RI.Sq.Hq(sI, WI, QI);
+         return TI && TI.oJ === II.meshJobId ? RI.jq.includes(sI, WI, QI) || RI.nq.includes(sI, WI, QI) ? null : TI : null
```

#### 3842. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29420` → after: `L29516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29516) · [Before (L29420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29420)

```diff
-         UU.computedLightData && (0, pU.r)(UU.computedLightData), this.lightUnused(UU.i, UU.j, UU.k, UU.meshJobId)
+         II.computedLightData && (0, eI.v)(II.computedLightData), this.lightUnused(II.i, II.j, II.k, II.meshJobId)
```

#### 3843. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29423` → after: `L29519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29519) · [Before (L29423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29423)

```diff
-         const aU = this.XW.fo.ML.XL(UU, uU, FU);
+         const QI = this.dc.FA.Sq.Hq(II, RI, sI);
```

#### 3844. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29431` → after: `L29527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29527) · [Before (L29431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29431)

```diff
-           if (this.remeshesLostContext && (0, vU.b)(this.XW.Io.engine)) return this.dropResult(UU), uU.xL = 0, void this.chunksToRemeshOnRestore.add(uU);
+           if (this.remeshesLostContext && (0, bI.b)(this.dc.dA.engine)) return this.dropResult(II), RI.oJ = 0, void this.chunksToRemeshOnRestore.add(RI);
```

#### 3845. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29435` → after: `L29531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29531) · [Before (L29435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29435)

```diff
-             this.XW.lL(`Applying the mesh of chunk (${UU.i}, ${UU.j}, ${UU.k}) failed`, FU)
+             this.dc.Kq(`Applying the mesh of chunk (${II.i}, ${II.j}, ${II.k}) failed`, sI)
```

#### 3846. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29444` → after: `L29540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29540) · [Before (L29444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29444)

```diff
-         if (UU.xL = 0, this.meshFailures.delete(UU), UU.wL = !!aU || UU.jx || UU.Bx, !0 === uU.lightOnlyUpdate) this.assignLightOnlyData(UU, uU.lightDataArrays) || (UU.kL = !0, UU.fL = !0);
+         if (II.oJ = 0, this.meshFailures.delete(II), II.Zq = !!QI || II.wJ || II.xJ, !0 === RI.lightOnlyUpdate) this.assignLightOnlyData(II, RI.lightDataArrays) || (II.bq = !0, II.vq = !0);
```

#### 3847. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29447-L29448` → after: `L29543-L29544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29543-L29544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29543-L29544) · [Before (L29447-L29448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29447-L29448)

```diff
-           const FU = this.XW.fo;
-           !FU.YL && uU.vertexDataInfo.length > 0 && (FU.YL = !0, FU.emit("YL")), this.visibility && void 0 !== uU.visNegNeighbours && this.setVisibilityFromWorker(UU, uU.visGraphs, uU.visNegNeighbours)
+           const sI = this.dc.FA;
+           !sI.Lq && RI.vertexDataInfo.length > 0 && (sI.Lq = !0, sI.emit("Lq")), this.visibility && void 0 !== RI.visNegNeighbours && this.setVisibilityFromWorker(II, RI.visGraphs, RI.visNegNeighbours)
```

#### 3848. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29450` → after: `L29546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29546) · [Before (L29450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29450)

```diff
-         if (UU.VL = null !== (FU = uU.faceLayout) && void 0 !== FU ? FU : null, aU && "clientBfs" === uU.lightSource || this.lightUnused(uU.i, uU.j, uU.k, uU.meshJobId), aU) {
+         if (II.Cq = null !== (sI = RI.faceLayout) && void 0 !== sI ? sI : null, QI && "clientBfs" === RI.lightSource || this.lightUnused(RI.i, RI.j, RI.k, RI.meshJobId), QI) {
```

#### 3849. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29456-L29458` → after: `L29552-L29554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29552-L29554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29552-L29554) · [Before (L29456-L29458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29456-L29458)

```diff
-           this.storeAndPropagateLight(UU, aU, uU.xU, "server" === uU.lightSource), this.lightReuse.lightStored(UU, uU.meshJobId, uU.lightSource, aU, uU.lightSeedColumnsRead), uU.lightSeedColumnsRead && (0, pU.v)(uU.lightSeedColumnsRead)
-         } else this.XW.DL.Ue(UU);
-         UU.kL ? this.XW.fo.BL(UU, !0) : UU.qL = !1, this.checkSkySeedAtReply(UU, !UU.kL), this.eL(UU), null === (tU = this.meshProbe) || void 0 === tU || tU.applied(UU, uU.meshJobId)
+           this.storeAndPropagateLight(II, QI, RI.JI, "server" === RI.lightSource), this.lightReuse.lightStored(II, RI.meshJobId, RI.lightSource, QI, RI.lightSeedColumnsRead), RI.lightSeedColumnsRead && (0, eI.y)(RI.lightSeedColumnsRead)
+         } else this.dc.Fq.iq(II);
+         II.bq ? this.dc.FA.xq(II, !0) : II.Iq = !1, this.checkSkySeedAtReply(II, !II.bq), this.yJ(II), null === (WI = this.meshProbe) || void 0 === WI || WI.applied(II, RI.meshJobId)
```

#### 3850. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29461` → after: `L29557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29557) · [Before (L29461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29461)

```diff
-         UU.Fe.length = 0
+         II.Vq.length = 0
```

#### 3851. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29465-L29468` → after: `L29561-L29564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29561-L29564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29561-L29564) · [Before (L29465-L29468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29465-L29468)

```diff
-         const FU = null === (uU = this.XW.Io.iL) || void 0 === uU ? void 0 : uU.terrain;
-         UU.Fe.forEach((UU => {
-           this.XW.emit("removingTerrainMesh", UU), null === FU || void 0 === FU || FU.removeChunkMesh(UU), UU.dispose()
-         })), UU.Fe.length = 0, UU.VL = null
+         const sI = null === (RI = this.dc.dA.Qq) || void 0 === RI ? void 0 : RI.terrain;
+         II.Vq.forEach((II => {
+           this.dc.emit("removingTerrainMesh", II), null === sI || void 0 === sI || sI.removeChunkMesh(II), II.dispose()
+         })), II.Vq.length = 0, II.Cq = null
```

#### 3852. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29482` → after: `L29578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29578) · [Before (L29482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29482)

```diff
-         if (this.lazyInitMeshingObjs(), UU.xL) return !1;
+         if (this.lazyInitMeshingObjs(), II.oJ) return !1;
```

#### 3853. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29485-L29486` → after: `L29581-L29582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29581-L29582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29581-L29582) · [Before (L29485-L29486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29485-L29486)

```diff
-             if (!UU.jx) return !1;
-             const uU = UU.lx,
+             if (!II.wJ) return !1;
+             const RI = II.vJ,
```

#### 3854. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29488` → after: `L29584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29584) · [Before (L29488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29488)

```diff
-             if (FU && !FU.jx) return !1;
+             if (sI && !sI.wJ) return !1;
```

#### 3855. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29490` → after: `L29586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29586) · [Before (L29490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29490)

```diff
-             if (tU && !tU.jx) return !1;
+             if (WI && !WI.wJ) return !1;
```

#### 3856. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29492` → after: `L29588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29588) · [Before (L29492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29492)

```diff
-             if (aU && !aU.jx) return !1;
+             if (QI && !QI.wJ) return !1;
```

#### 3857. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29494-L29495` → after: `L29590-L29591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29590-L29591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29590-L29591) · [Before (L29494-L29495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29494-L29495)

```diff
-           }(UU)) return this.meshFailures.delete(UU), this.assignMeshDataToChunk(UU, []), this.setVisibilityOnThisThread(UU), UU.wL = !0, this.XW.DL.Ue(UU), this.checkHeldSkySeedReaders(UU), !0;
-         const aU = this.XW.Io.te;
+           }(II)) return this.meshFailures.delete(II), this.assignMeshDataToChunk(II, []), this.setVisibilityOnThisThread(II), II.Zq = !0, this.dc.Fq.iq(II), this.checkHeldSkySeedReaders(II), !0;
+         const QI = this.dc.dA.Dq;
```

#### 3858. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29498` → after: `L29594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29594) · [Before (L29498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29498)

```diff
-         aU && (gU = this.XW.fo.Ox(UU.i, UU.k), NU = (0, nU.F)(UU.Bx, UU.j, gU));
+         QI && (TI = this.dc.FA.KJ(II.i, II.k), MI = (0, gI.F)(II.xJ, II.j, TI));
```

#### 3859. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29501` → after: `L29597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29597) · [Before (L29501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29501)

```diff
-         this.providedLightEligible(UU, gU) && UU.ae && UU.Ix && (dU = UU.Ix, AU = UU.Mx);
+         this.providedLightEligible(II, TI) && II.Bq && II.kJ && (OI = II.kJ, lI = II.SJ);
```

#### 3860. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29505` → after: `L29601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29601) · [Before (L29505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29505)

```diff
-         !aU || NU || UU.jx || dU || (KU = (0, pU.l)(UU, nU.l), oU = function(UU, uU, FU, aU) {
+         !QI || MI || II.wJ || OI || (zI = (0, eI.m)(II, gI.m), AI = function(II, RI, sI, QI) {
```

#### 3861. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29507` → after: `L29603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29603) · [Before (L29507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29507)

```diff
-             pU = gU.NK;
+             eI = TI.Pc;
```

#### 3862. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29513` → after: `L29609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29609) · [Before (L29513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29513)

```diff
-                 !gU || gU.Bx && 0 !== (tU | FU | aU) ? (pU[nU] = -1, pU[nU + 1] = -1) : (pU[nU] = uU(gU), pU[nU + 1] = gU.bL)
+                 !TI || TI.xJ && 0 !== (WI | sI | QI) ? (eI[gI] = -1, eI[gI + 1] = -1) : (eI[gI] = RI(TI), eI[gI + 1] = TI.hJ)
```

#### 3863. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29516` → after: `L29612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29612) · [Before (L29516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29516)

```diff
-         }(UU.lx, this.chunkObjectIdOf, (0, nU.M)(UU.j, gU), KU), this.lightReuse.canReuse(UU, UU.Ix, oU) && (dU = UU.Ix, AU = UU.Mx, WU = !0, (0, pU.v)(KU), KU = null));
+         }(II.vJ, this.chunkObjectIdOf, (0, gI.N)(II.j, TI), zI), this.lightReuse.canReuse(II, II.kJ, AI) && (OI = II.kJ, lI = II.SJ, cI = !0, (0, eI.y)(zI), zI = null));
```

#### 3864. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29518` → after: `L29614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29614) · [Before (L29518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29518)

```diff
-           LU = null === dU && UU.pe;
+           qI = null === OI && II.tq;
```

#### 3865. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29520-L29521` → after: `L29616-L29617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29616-L29617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29616-L29617) · [Before (L29520-L29521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29520-L29521)

```diff
-             if (!UU.Bx) return !1;
-             const uU = UU.lx,
+             if (!II.xJ) return !1;
+             const RI = II.vJ,
```

#### 3866. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29525` → after: `L29621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29621) · [Before (L29525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29525)

```diff
-             if (aU && !aU.Bx && 0 !== aU.gx[FU - 1]) return !1;
+             if (QI && !QI.xJ && 0 !== QI.Nz[sI - 1]) return !1;
```

#### 3867. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29527` → after: `L29623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29623) · [Before (L29527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29527)

```diff
-             if (gU && !gU.Bx && BU(gU.NK.data, (FU - 1) * tU, 1, tU)) return !1;
+             if (TI && !TI.xJ && DI(TI.Pc.data, (sI - 1) * WI, 1, WI)) return !1;
```

#### 3868. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29529` → after: `L29625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29625) · [Before (L29529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29529)

```diff
-             if (pU && !pU.Bx && BU(pU.NK.data, FU - 1, FU, tU)) return !1;
+             if (eI && !eI.xJ && DI(eI.Pc.data, sI - 1, sI, WI)) return !1;
```

#### 3869. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29531-L29532` → after: `L29627-L29628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29627-L29628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29627-L29628) · [Before (L29531-L29532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29531-L29532)

```diff
-           }(UU)) return this.meshFailures.delete(UU), this.assignMeshDataToChunk(UU, []), this.setVisibilityOnThisThread(UU), UU.wL = !0, UU.VL = null, this.XW.DL.Ue(UU), this.checkHeldSkySeedReaders(UU), !0;
-         const eU = this.getLeastLoadedWorkerIndex(null !== (uU = this.stateWorkerOf.get(UU)) && void 0 !== uU ? uU : -1),
+           }(II)) return this.meshFailures.delete(II), this.assignMeshDataToChunk(II, []), this.setVisibilityOnThisThread(II), II.Zq = !0, II.Cq = null, this.dc.Fq.iq(II), this.checkHeldSkySeedReaders(II), !0;
+         const XI = this.getLeastLoadedWorkerIndex(null !== (RI = this.stateWorkerOf.get(II)) && void 0 !== RI ? RI : -1),
```

#### 3870. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29538` → after: `L29634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29634) · [Before (L29538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29538)

```diff
-             aL: iU,
+             DJ: xI,
```

#### 3871. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29540-L29542` → after: `L29636-L29638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29636-L29638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29636-L29638) · [Before (L29540-L29542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29540-L29542)

```diff
-             Bx: GU,
-             jx: PU,
-             gx: hU
+             xJ: HI,
+             wJ: pI,
+             Nz: vI
```

#### 3872. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29544` → after: `L29640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29640) · [Before (L29544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29544)

```diff
-         this.tempChunk.i = qU, this.tempChunk.j = CU, this.tempChunk.k = vU, this.tempChunk.aL = iU, this.tempChunk.size = sU, this.tempChunk.Bx = GU, this.tempChunk.jx = PU, this.tempChunk.gx = hU, this.tempChunk.lx = null;
+         this.tempChunk.i = EI, this.tempChunk.j = kI, this.tempChunk.k = bI, this.tempChunk.DJ = xI, this.tempChunk.size = SI, this.tempChunk.xJ = HI, this.tempChunk.wJ = pI, this.tempChunk.Nz = vI, this.tempChunk.vJ = null;
```

#### 3873. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29554-L29556` → after: `L29650-L29652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29650-L29652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29650-L29652) · [Before (L29554-L29556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29554-L29556)

```diff
-               FU = (0, pU.h)(UU, this.XW.fo, (UU => {
-                 const FU = this.lightTags.get(UU.Ix);
-                 return uU.holds(this.chunkObjectId(UU), FU) ? FU : 0
+               sI = (0, eI.j)(II, this.dc.FA, (II => {
+                 const sI = this.lightTags.get(II.kJ);
+                 return RI.holds(this.chunkObjectId(II), sI) ? sI : 0
```

#### 3874. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29565-L29566` → after: `L29661-L29662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29661-L29662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29661-L29662) · [Before (L29565-L29566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29565-L29566)

```diff
-         let ZU = UU.VL;
-         const jU = aU && !UU.fL && UU.wL && UU.Fe.length > 0 && !!ZU;
+         let LI = II.Cq;
+         const CI = QI && !II.vq && II.Zq && II.Vq.length > 0 && !!LI;
```

#### 3875. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29568` → after: `L29664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29664) · [Before (L29568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29568)

```diff
-           for (const FU of uU) UU.push(FU.is.buffer), UU.push(FU.js.buffer), UU.push(FU.ks.buffer), UU.push(FU.wids.buffer), UU.push(FU.hts.buffer), UU.push(FU.Lg.buffer), UU.push(FU.diagonals.buffer)
+           for (const sI of RI) II.push(sI.is.buffer), II.push(sI.js.buffer), II.push(sI.ks.buffer), II.push(sI.wids.buffer), II.push(sI.hts.buffer), II.push(sI.HT.buffer), II.push(sI.diagonals.buffer)
```

#### 3876. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29572` → after: `L29668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29668) · [Before (L29572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29572)

```diff
-         if (UU.xL = QU, this.jobsInFlight[eU].set(QU, UU), oU && this.lightReuse.dispatched(UU, QU, oU), this.visibility) {
+         if (II.oJ = FI, this.jobsInFlight[XI].set(FI, II), AI && this.lightReuse.dispatched(II, FI, AI), this.visibility) {
```

#### 3877. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29576` → after: `L29672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29672) · [Before (L29576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29576)

```diff
-             voxelVersion: UU.bL,
+             voxelVersion: II.hJ,
```

#### 3878. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29612` → after: `L29708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29708) · [Before (L29612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29612)

```diff
-             type: "WL",
+             type: "NJ",
```

#### 3879. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29616` → after: `L29712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29712) · [Before (L29616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29616)

```diff
-           return this.XW.lL(`Meshing worker ${eU} postMessage failed`, RU), UU.xL = 0, this.jobEnded(eU, QU), this.chunkMirrors[eU].reset(), this.lightMirrors[eU].reset(), (0, pU.n)(SU), JU && (0, pU.v)(JU), UU.kL = !0, this.XW.fo.BL(UU, !0), !1
+           return this.dc.Kq(`Meshing worker ${XI} postMessage failed`, fI), II.oJ = 0, this.jobEnded(XI, FI), this.chunkMirrors[XI].reset(), this.lightMirrors[XI].reset(), (0, eI.p)(ZI), nI && (0, eI.y)(nI), II.bq = !0, this.dc.FA.xq(II, !0), !1
```

#### 3880. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29618` → after: `L29714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29714) · [Before (L29618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29618)

```diff
-         return jU && (UU.VL = null), null === (FU = this.meshProbe) || void 0 === FU || FU.sent(UU, QU, this.busynessTracker.inFlightCounts[eU] - 1, this.workerInFlightCount, this.jobCapacity()), !0
+         return CI && (II.Cq = null), null === (sI = this.meshProbe) || void 0 === sI || sI.sent(II, FI, this.busynessTracker.inFlightCounts[XI] - 1, this.workerInFlightCount, this.jobCapacity()), !0
```

#### 3881. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29624` → after: `L29720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29720) · [Before (L29624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29624)

```diff
-           const [uU, aU, pU] = yU(gU), nU = UU.lx.get(uU, aU, pU);
+           const [RI, QI, eI] = rI(TI), gI = II.vJ.get(RI, QI, eI);
```

#### 3882. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29637` → after: `L29733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29733) · [Before (L29637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29637)

```diff
-         const dU = aU ? this.lightTags.get(UU.Ix) : void 0;
+         const OI = QI ? this.lightTags.get(II.kJ) : void 0;
```

#### 3883. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29645` → after: `L29741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29741) · [Before (L29645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29645)

```diff
-         } = pU.dispatched(tU ? nU : -1, FU);
+         } = eI.dispatched(WI ? gI : -1, sI);
```

#### 3884. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29656-L29658` → after: `L29752-L29754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29752-L29754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29752-L29754) · [Before (L29656-L29658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29656-L29658)

```diff
-         const tU = !UU.ne && this.XW.Io.Ne() ? performance.now() : 0;
-         UU.ne = !0;
-         const aU = null === (FU = this.XW.Io.iL) || void 0 === FU ? void 0 : FU.terrain;
+         const WI = !II.fq && this.dc.dA.Yq() ? performance.now() : 0;
+         II.fq = !0;
+         const QI = null === (sI = this.dc.dA.Qq) || void 0 === sI ? void 0 : sI.terrain;
```

#### 3885. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29660` → after: `L29756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29756) · [Before (L29660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29660)

```diff
-         const gU = UU.Fe;
+         const TI = II.Vq;
```

#### 3886. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29664` → after: `L29760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29760) · [Before (L29664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29664)

```diff
-           FU && (nU = new this.babylon.Mesh("TEMP_CHUNK_NAME", this.XW.Io.de), nU.gL = !0, nU._updateBoundingInfo = ZU, nU._refreshBoundingInfo = ZU, gU.push(nU)), this.meshBuilder.assignMeshData(nU, uU[pU]), aU || (0, eU.k)(nU, uU[pU].faceGroups), FU || this.XW.Io.Ae(nU), null = … [truncated]
+           sI && (gI = new this.babylon.Mesh("TEMP_CHUNK_NAME", this.dc.dA.Uq), gI.BJ = !0, gI._updateBoundingInfo = LI, gI._refreshBoundingInfo = LI, TI.push(gI)), this.meshBuilder.assignMeshData(gI, RI[eI]), QI || (0, XI.h)(gI, RI[eI].faceGroups), sI || this.dc.dA.Gq(gI), null = … [truncated]
```

#### 3887. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29668` → after: `L29764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29764) · [Before (L29668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29668)

```diff
-           this.XW.emit("removingTerrainMesh", UU), null === aU || void 0 === aU || aU.removeChunkMesh(UU), UU.dispose()
+           this.dc.emit("removingTerrainMesh", II), null === QI || void 0 === QI || QI.removeChunkMesh(II), II.dispose()
```

#### 3888. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29672` → after: `L29768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29768) · [Before (L29672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29672)

```diff
-         const aU = UU.Fe;
+         const QI = II.Vq;
```

#### 3889. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29676-L29677` → after: `L29772-L29773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29772-L29773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29772-L29773) · [Before (L29676-L29677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29676-L29677)

```diff
-             NU = nU ? new xU : aU[gU];
-           nU && aU.push(NU), NU.vertexCount = (0, WU.f)(pU);
+             MI = gI ? new JI : QI[TI];
+           gI && QI.push(MI), MI.vertexCount = (0, cI.e)(eI);
```

#### 3890. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29679` → after: `L29775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29775) · [Before (L29679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29679)

```diff
-           NU.material = null !== dU && void 0 !== dU ? dU : this.terrainMatManager.pL(pU.terrainID), FU.setChunkMesh(NU, (0, oU.h)(pU), UU.pos), nU && (NU.metadata[JU] = UU.i, NU.metadata[SU] = UU.k, NU.metadata[zU] = !0, tU && this.XW.Io.Le(NU, tU), this.XW.emit("addingTerrainMe … [truncated]
+           MI.material = null !== OI && void 0 !== OI ? OI : this.terrainMatManager.tJ(eI.terrainID), sI.setChunkMesh(MI, (0, AI.h)(eI), II.pos), gI && (MI.metadata[nI] = II.i, MI.metadata[ZI] = II.k, MI.metadata[jI] = !0, WI && this.dc.dA.oq(MI, WI), this.dc.emit("addingTerrainMe … [truncated]
```

#### 3891. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29683` → after: `L29779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29779) · [Before (L29683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29683)

```diff
-           this.XW.emit("removingTerrainMesh", UU), FU.removeChunkMesh(UU), UU.dispose()
+           this.dc.emit("removingTerrainMesh", II), sI.removeChunkMesh(II), II.dispose()
```

#### 3892. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29687-L29688` → after: `L29783-L29784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29783-L29784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29783-L29784) · [Before (L29687-L29688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29687-L29688)

```diff
-         const FU = UU.Fe;
-         if (uU.length !== FU.length) return console.warn(`Light-only update submesh count mismatch: ${uU.length} light arrays vs ${FU.length} meshes`), !1;
+         const sI = II.Vq;
+         if (RI.length !== sI.length) return console.warn(`Light-only update submesh count mismatch: ${RI.length} light arrays vs ${sI.length} meshes`), !1;
```

#### 3893. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29693` → after: `L29789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29789) · [Before (L29693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29693)

```diff
-           if (NU.length !== dU) return console.warn(`Light-only update vertex count mismatch on submesh ${nU}: ${NU.length} vs ${dU}`), !1;
+           if (MI.length !== OI) return console.warn(`Light-only update vertex count mismatch on submesh ${gI}: ${MI.length} vs ${OI}`), !1;
```

#### 3894. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L29695` → after: `L29791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR29791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L29791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L29791) · [Before (L29695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L29695)

```diff
-           if (UU instanceof xU) NU.length > 0 && (null === (tU = this.XW.Io.iL) || void 0 === tU || null === (aU = tU.terrain) || void 0 === aU || aU.setChunkMeshLight(UU, (0, oU.i)(NU)));
+           if (II instanceof JI) MI.length > 0 && (null === (WI = this.dc.dA.Qq) || void 0 === WI || null === (QI = WI.terrain) || void 0 === QI || QI.setChunkMeshLight(II, (0, AI.i)(MI)));
```
