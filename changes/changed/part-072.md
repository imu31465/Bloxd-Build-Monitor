# Changed — Bundle Modifications Report (Part 072 / 168)

- **Updated at**: `2026-12-09T10:25 JST`
- **Part**: `72 / 168` (**401** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 071](part-071.md) · [Part 073 →](part-073.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/277.js` (i61msn.7a9e44af → pj3onf.6e808522 · continued)

- **File**: `bundles/bloxd.io/chunks/js/277.js` (778 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410)

#### 108. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1619-L1622` → after: `L1619-L1622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1619-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1619-L1622) · [Before (L1619-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1619-L1622)

```diff
-         SP = fP ? `\tlet bloxdSpOrigin = bloxdSpShadowPosition + bloxdSpShadowNormal * 0.25;\n\tlet bloxdSpMarch = bloxdSpShadowMarch(bloxdSpOrigin, bloxdSpLight.xyz, ${JP.renderOffset}, 64, true);\n\tvar bloxdSpLit = bloxdSpMarch.w;\n\tif (bloxdSpLit < 0.0) {\n\t\t// Out of step … [truncated]
-         GP = PP.sunShadow ? `var<private> bloxdSpShadowNormal: vec3f;\nvar<private> bloxdSpShadowEmissive: bool;\nvar<private> bloxdSpShadowFirstPerson: bool;\n${fP?function(){const[PP,JP,RP]=ZA.n;return`fn bloxdSpRayFresh(o: vec3f, d: vec3f, offset: vec3i) -> bool {\n\tif (bloxd … [truncated]
-         lP = PP.airShadow ? `fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\tlet bloxdSpAt = mix(${JP.eyePosition}, bloxdSpShadowPosition, clamp(bloxdSpT, 0.0, 1.0));\n\treturn bloxdSpLight.w * bloxdSpVolumeAt(bloxdSpAt, ${JP.renderOffset} … [truncated]
-       return `${AP}${GP}${lP}`
+         Re = Me ? `\tlet bloxdSpOrigin = bloxdSpShadowPosition + bloxdSpShadowNormal * 0.25;\n\tlet bloxdSpMarch = bloxdSpShadowMarch(bloxdSpOrigin, bloxdSpLight.xyz, ${Qe.renderOffset}, 64, true);\n\tvar bloxdSpLit = bloxdSpMarch.w;\n\tif (bloxdSpLit < 0.0) {\n\t\t// Out of step … [truncated]
+         ne = ee.sunShadow ? `var<private> bloxdSpShadowNormal: vec3f;\nvar<private> bloxdSpShadowEmissive: bool;\nvar<private> bloxdSpShadowFirstPerson: bool;\n${Me?function(){const[ee,Qe,je]=cl.o;return`fn bloxdSpRayFresh(o: vec3f, d: vec3f, offset: vec3i) -> bool {\n\tif (bloxd … [truncated]
+         Ye = ee.airShadow ? `fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\tlet bloxdSpAt = mix(${Qe.eyePosition}, bloxdSpShadowPosition, clamp(bloxdSpT, 0.0, 1.0));\n\treturn bloxdSpLight.w * bloxdSpVolumeAt(bloxdSpAt, ${Qe.renderOffset} … [truncated]
+       return `${le}${ne}${Ye}`
```

#### 109. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1627` → after: `L1627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1627) · [Before (L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1627)

```diff
-       return `u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(${PP.texture}) - 1u)))`
+       return `u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(${ee.texture}) - 1u)))`
```

#### 110. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1630-L1631` → after: `L1630-L1631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1630-L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1630-L1631) · [Before (L1630-L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1630-L1631)

```diff
-         const JP = (PP, JP) => 0 === PP ? `-bloxdSpStep.${JP}` : 1 === PP ? "0.0" : `bloxdSpStep.${JP}`;
-         return `vec2f(${JP(PP%3,"x")}, ${JP(Math.floor(PP/3),"y")})`
+         const Qe = (ee, Qe) => 0 === ee ? `-bloxdSpStep.${Qe}` : 1 === ee ? "0.0" : `bloxdSpStep.${Qe}`;
+         return `vec2f(${Qe(ee%3,"x")}, ${Qe(Math.floor(ee/3),"y")})`
```

#### 111. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1634` → after: `L1634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1634) · [Before (L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1634)

```diff
-     const XA = `fn bloxdSpFlags(bloxdSpWord: u32) -> BloxdFlags {\n\tvar bloxdSpOut: BloxdFlags;\n${OJ.c.map((PP=>{let[JP,RP]=PP;return`\tbloxdSpOut.${JP} = (bloxdSpWord & ${RP}u) != 0u;\n`})).join("")}\treturn bloxdSpOut;\n}\n`;
+     const Ul = `fn bloxdSpFlags(bloxdSpWord: u32) -> BloxdFlags {\n\tvar bloxdSpOut: BloxdFlags;\n${LQ.e.map((ee=>{let[Qe,je]=ee;return`\tbloxdSpOut.${Qe} = (bloxdSpWord & ${je}u) != 0u;\n`})).join("")}\treturn bloxdSpOut;\n}\n`;
```

#### 112. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1637` → after: `L1637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1637) · [Before (L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1637)

```diff
-       return `bloxdSpFlags(${PP})`
+       return `bloxdSpFlags(${ee})`
```

#### 113. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1639` → after: `L1639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1639) · [Before (L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1639)

```diff
-     const NA = `${oJ.g}.eyePosition`;
+     const Jl = `${qQ.l}.eyePosition`;
```

#### 114. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1643` → after: `L1643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1643) · [Before (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1643)

```diff
-       if (sP < 0 || PP.indexOf(JP, sP + 1) >= 0) throw new Error(`Lite's ${fP} program changed at the shader pack ${AP} hook: ${sP<0?"no":"more than one"} anchor (lite/${fP}ShaderPack.ts)`);
+       if (ae < 0 || ee.indexOf(Qe, ae + 1) >= 0) throw new Error(`Lite's ${Me} program changed at the shader pack ${le} hook: ${ae<0?"no":"more than one"} anchor (lite/${Me}ShaderPack.ts)`);
```

#### 115. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1655-L1656` → after: `L1655-L1656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1655-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1655-L1656) · [Before (L1655-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1655-L1656)

```diff
-       group: oJ.e,
-       ...oJ.w
+       group: qQ.f,
+       ...qQ.A
```

#### 116. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1666-L1669` → after: `L1666-L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1666-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1666-L1669) · [Before (L1666-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1666-L1669)

```diff
-         PP.sunShadow && (sP = fP ? `${DA(JP,!0,"lit"===RP)}${AP=JP,`@group(${AP.group}) @binding(${AP.entities}) var<storage, read> bloxdSpShadowEntities: array<u32>;\n@group(${AP.group}) @binding(${AP.entityGrids}) var<storage, read> bloxdSpShadowEntityGrids: array<u32>;\nfn blo … [truncated]
-           const AP = `@group(${PP}) @binding(${JP}) var bloxdSpShadowMask: texture_2d<f32>;\nvar<private> bloxdSpShadowPixel: vec2i;\n`;
-           return RP ? `${AP}var<private> bloxdSpShadowZ: f32;\nvar<private> bloxdSpShadowDz: vec2f;\n${YA}fn bloxdSpMaskEdge() -> f32 {\n\tlet code = bloxdSpNormalCode(bloxdSpShadowNormal);\n\tlet tolerance = abs(bloxdSpShadowDz.x) + abs(bloxdSpShadowDz.y) + 1e-7;\n\tlet m = text … [truncated]
-         }(JP.group, oJ.x, "maskEdge" === RP));
+         ee.sunShadow && (ae = Me ? `${Sl(Qe,!0,"lit"===je)}${le=Qe,`@group(${le.group}) @binding(${le.entities}) var<storage, read> bloxdSpShadowEntities: array<u32>;\n@group(${le.group}) @binding(${le.entityGrids}) var<storage, read> bloxdSpShadowEntityGrids: array<u32>;\nfn blo … [truncated]
+           const le = `@group(${ee}) @binding(${Qe}) var bloxdSpShadowMask: texture_2d<f32>;\nvar<private> bloxdSpShadowPixel: vec2i;\n`;
+           return je ? `${le}var<private> bloxdSpShadowZ: f32;\nvar<private> bloxdSpShadowDz: vec2f;\n${gl}fn bloxdSpMaskEdge() -> f32 {\n\tlet code = bloxdSpNormalCode(bloxdSpShadowNormal);\n\tlet tolerance = abs(bloxdSpShadowDz.x) + abs(bloxdSpShadowDz.y) + 1e-7;\n\tlet m = text … [truncated]
+         }(Qe.group, qQ.C, "maskEdge" === je));
```

#### 117. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1671-L1673` → after: `L1671-L1673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1671-L1673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1671-L1673) · [Before (L1671-L1673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1671-L1673)

```diff
-           shadowDirection: `${oJ.g}.shadowDirection`,
-           renderOffset: `${oJ.g}.renderOffset`,
-           eyePosition: `${oJ.g}.eyePosition`
+           shadowDirection: `${qQ.l}.shadowDirection`,
+           renderOffset: `${qQ.l}.renderOffset`,
+           eyePosition: `${qQ.l}.eyePosition`
```

#### 118. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1675` → after: `L1675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1675) · [Before (L1675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1675)

```diff
-         return `${nA(JP)}${sP}${function(PP){const[JP,RP,AP]=ZA.n;return`@group(${PP.group}) @binding(${PP.volume}) var bloxdSpShadowVolume: texture_3d<f32>;\n@group(${PP.group}) @binding(${PP.sampler}) var bloxdSpShadowVolumeSampler: sampler;\nfn bloxdSpVolumeAt(p: vec3f, offset … [truncated]
+         return `${vl(Qe)}${ae}${function(ee){const[Qe,je,le]=cl.o;return`@group(${ee.group}) @binding(${ee.volume}) var bloxdSpShadowVolume: texture_3d<f32>;\n@group(${ee.group}) @binding(${ee.sampler}) var bloxdSpShadowVolumeSampler: sampler;\nfn bloxdSpVolumeAt(p: vec3f, offset … [truncated]
```

#### 119. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1678` → after: `L1678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1678) · [Before (L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1678)

```diff
-       return `${PP.sunShadow?"fn bloxdShadow() -> f32 {\n\treturn 1.0;\n}\n":""}${PP.airShadow?"fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\treturn 1.0;\n}\nfn bloxdAirShadowSteps(bloxdSpOffset: f32, bloxdSpCount: u32) -> f32 {\n\treturn 1.0;\n}\n":""}`
+       return `${ee.sunShadow?"fn bloxdShadow() -> f32 {\n\treturn 1.0;\n}\n":""}${ee.airShadow?"fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\treturn 1.0;\n}\nfn bloxdAirShadowSteps(bloxdSpOffset: f32, bloxdSpCount: u32) -> f32 {\n\treturn 1.0;\n}\n":""}`
```

#### 120. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1687` → after: `L1687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1687) · [Before (L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1687)

```diff
-       } : null, `\n\tbloxdSpShadowPosition = ${SP};\n${GP?`\tbloxdSpShadowNormal = normalize(${GP.normal});\n\tbloxdSpShadowEmissive = (${GP.flags} & ${OJ.b.emissive}u) != 0u;\n\tbloxdSpShadowFirstPerson = (${GP.flags} & ${OJ.f}u) != 0u;\n`:""}`);
+       } : null, `\n\tbloxdSpShadowPosition = ${Re};\n${ne?`\tbloxdSpShadowNormal = normalize(${ne.normal});\n\tbloxdSpShadowEmissive = (${ne.flags} & ${LQ.c.emissive}u) != 0u;\n\tbloxdSpShadowFirstPerson = (${ne.flags} & ${LQ.g}u) != 0u;\n`:""}`);
```

#### 121. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1689` → after: `L1689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1689) · [Before (L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1689)

```diff
-       return PP.sunShadow && ("mask" === fP || "maskEdge" === fP) ? `${sP}${lP="fragmentInputs.position",wP="maskEdge"===fP,`\n\tbloxdSpShadowPixel = vec2i(${lP}.xy);\n${wP?`\tbloxdSpShadowZ = ${lP}.z;\n\tbloxdSpShadowDz = vec2f(dpdx(${lP}.z), dpdy(${lP}.z));\n`:""}`}` : sP;
+       return ee.sunShadow && ("mask" === Me || "maskEdge" === Me) ? `${ae}${Ye="fragmentInputs.position",re="maskEdge"===Me,`\n\tbloxdSpShadowPixel = vec2i(${Ye}.xy);\n${re?`\tbloxdSpShadowZ = ${Ye}.z;\n\tbloxdSpShadowDz = vec2f(dpdx(${Ye}.z), dpdy(${Ye}.z));\n`:""}`}` : ae;
```

#### 122. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1695` → after: `L1695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1695) · [Before (L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1695)

```diff
-       CA = `@group(${oJ.e}) @binding(${oJ.z}) var<storage, read> ${BA}: array<u32>;\n`;
+       Ol = `@group(${qQ.f}) @binding(${qQ.E}) var<storage, read> ${dl}: array<u32>;\n`;
```

#### 123. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1699` → after: `L1699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1699) · [Before (L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1699)

```diff
-       return `\t${JP} = ${BA}[min(u32(${PP}), arrayLength(&${BA}) - 1u)];\n${arguments.length>1&&void 0!==arguments[1]&&arguments[1]?`\t${JP} |= select(0u, 0x80000000u, (${JP} & 0xffffu) == u32(${PP}) + 1u);\n`:""}`
+       return `\t${Qe} = ${dl}[min(u32(${ee}), arrayLength(&${dl}) - 1u)];\n${arguments.length>1&&void 0!==arguments[1]&&arguments[1]?`\t${Qe} |= select(0u, 0x80000000u, (${Qe} & 0xffffu) == u32(${ee}) + 1u);\n`:""}`
```

#### 124. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1715` → after: `L1715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1715) · [Before (L1715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1715)

```diff
-           } = PP, fP = `textureDimensions(${JP}, bloxdSpLevel)`, sP = RP ? `max(vec2u(vec2f(${fP}) / ${RP}), vec2u(1u))` : fP, SP = RP ? `fn bloxdSpOwnTexel(bloxdSpCellIndex: f32, bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${sP};\n\tlet bloxdSpIndex = u3 … [truncated]
+           } = ee, Me = `textureDimensions(${Qe}, bloxdSpLevel)`, ae = je ? `max(vec2u(vec2f(${Me}) / ${je}), vec2u(1u))` : Me, Re = je ? `fn bloxdSpOwnTexel(bloxdSpCellIndex: f32, bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${ae};\n\tlet bloxdSpIndex = u3 … [truncated]
```

#### 125. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1718` → after: `L1718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1718) · [Before (L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1718)

```diff
-             if (1 === AP.length) GP = `\treturn bloxdSpOwnTexel(${AP[0]}, bloxdSpUv, bloxdSpLevel);\n`;
+             if (1 === le.length) ne = `\treturn bloxdSpOwnTexel(${le[0]}, bloxdSpUv, bloxdSpLevel);\n`;
```

#### 126. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1721-L1722` → after: `L1721-L1722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1721-L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1721-L1722) · [Before (L1721-L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1721-L1722)

```diff
-               GP = `\tvar bloxdSpColour = bloxdSpOwnTexel(${AP[PP]}, bloxdSpUv, bloxdSpLevel);\n\tbloxdSpColour = vec4f(bloxdSpColour.rgb * bloxdSpColour.a, bloxdSpColour.a);\n`;
-               for (let JP = PP - 1; JP >= 0; JP--) GP += `\t{\n\t\tlet bloxdSpLayer = bloxdSpOwnTexel(${AP[JP]}, bloxdSpUv, bloxdSpLevel);\n\t\tbloxdSpColour = vec4f(mix(bloxdSpColour.rgb, bloxdSpLayer.rgb, bloxdSpLayer.a), bloxdSpLayer.a + bloxdSpColour.a * (1.0 - bloxdSpLayer.a … [truncated]
+               ne = `\tvar bloxdSpColour = bloxdSpOwnTexel(${le[ee]}, bloxdSpUv, bloxdSpLevel);\n\tbloxdSpColour = vec4f(bloxdSpColour.rgb * bloxdSpColour.a, bloxdSpColour.a);\n`;
+               for (let Qe = ee - 1; Qe >= 0; Qe--) ne += `\t{\n\t\tlet bloxdSpLayer = bloxdSpOwnTexel(${le[Qe]}, bloxdSpUv, bloxdSpLevel);\n\t\tbloxdSpColour = vec4f(mix(bloxdSpColour.rgb, bloxdSpLayer.rgb, bloxdSpLayer.a), bloxdSpLayer.a + bloxdSpColour.a * (1.0 - bloxdSpLayer.a … [truncated]
```

#### 127. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1726` → after: `L1726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1726) · [Before (L1726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1726)

```diff
-           return `${PP.id?`var<private> ${WA}: u32;\n`:""}${SP}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\tlet bloxdSpLevel = ${mA(PP)};\n\treturn ${sP};\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureI … [truncated]
+           return `${ee.id?`var<private> ${Bl}: u32;\n`:""}${Re}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\tlet bloxdSpLevel = ${zl(ee)};\n\treturn ${ae};\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureI … [truncated]
```

#### 128. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1730-L1731` → after: `L1730-L1731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1730-L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1730-L1731) · [Before (L1730-L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1730-L1731)

```diff
-             const RP = PP > 0 ? `bloxdSpLayer - ${JP.layers*PP}u` : "bloxdSpLayer";
-             return `return textureSampleLevel(textureAtlas${PP}, ${JP.sampler}, bloxdSpTurned, ${RP}, round(bloxdSpMipLevel));`
+             const je = ee > 0 ? `bloxdSpLayer - ${Qe.layers*ee}u` : "bloxdSpLayer";
+             return `return textureSampleLevel(textureAtlas${ee}, ${Qe.sampler}, bloxdSpTurned, ${je}, round(bloxdSpMipLevel));`
```

#### 129. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1734-L1736` → after: `L1734-L1736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1734-L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1734-L1736) · [Before (L1734-L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1734-L1736)

```diff
-         for (let sP = 0; sP < JP.count - 1; sP++) AP += `\tif (bloxdSpLayer < ${JP.layers*(sP+1)}u) {\n\t\t${RP(sP)}\n\t}\n`;
-         const fP = JP.ownLayer ? `var<private> ${WA}: u32;\nvar<private> ${QA}: f32;\n` : "";
-         return `var<private> ${KA}: u32;\n${fP}${CA}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn textureDimensions(textureAtlas0, u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(textureAtlas0) - 1u))));\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdS … [truncated]
+         for (let ae = 0; ae < Qe.count - 1; ae++) le += `\tif (bloxdSpLayer < ${Qe.layers*(ae+1)}u) {\n\t\t${je(ae)}\n\t}\n`;
+         const Me = Qe.ownLayer ? `var<private> ${Bl}: u32;\nvar<private> ${kl}: f32;\n` : "";
+         return `var<private> ${bl}: u32;\n${Me}${Ol}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn textureDimensions(textureAtlas0, u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(textureAtlas0) - 1u))));\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdS … [truncated]
```

#### 130. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1738` → after: `L1738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1738) · [Before (L1738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1738)

```diff
-       return JP.includes("bloxdTexelNeighbourhood") ? `${RP}${PP&&!UA(PP)?function(PP,JP,RP){const AP=OA.map(((PP,JP)=>`\tlet bloxdSpTurned${JP} = bloxdSpTurn(bloxdSpUv + ${PP});\n`)),fP=(JP,RP)=>{const AP=JP>0?`bloxdSpLayer - ${PP.layers*JP}u`:"bloxdSpLayer",fP=OA.map(((fP,sP)=> … [truncated]
+       return Qe.includes("bloxdTexelNeighbourhood") ? `${je}${ee&&!xl(ee)?function(ee,Qe,je){const le=Ll.map(((ee,Qe)=>`\tlet bloxdSpTurned${Qe} = bloxdSpTurn(bloxdSpUv + ${ee});\n`)),Me=(Qe,je)=>{const le=Qe>0?`bloxdSpLayer - ${ee.layers*Qe}u`:"bloxdSpLayer",Me=Ll.map(((Me,ae)=> … [truncated]
```

#### 131. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1783` → after: `L1783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1783) · [Before (L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1783)

```diff
-     n`}(PP,bA(PP),KA):function(){const PP=OA.map((PP=>`\
+     n`}(ee,Vl(ee),bl):function(){const ee=Ll.map((ee=>`\
```

#### 132. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1802` → after: `L1802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1802) · [Before (L1802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1802)

```diff
-   return PP.ownLayer ? `\t// The face's own texture shows the frame its vertex stage worked out\n\tvar bloxdSpLayer = u32(round(${QA}));\n\tif (bloxdSpTextureId != ${WA}) {${JP.split("\n\t").join("\n\t\t")}\t\tbloxdSpLayer = u32(round(bloxdSpFrame));\n\t}\n` : `${JP}\tlet bloxdSp … [truncated]
+   return ee.ownLayer ? `\t// The face's own texture shows the frame its vertex stage worked out\n\tvar bloxdSpLayer = u32(round(${kl}));\n\tif (bloxdSpTextureId != ${Bl}) {${Qe.split("\n\t").join("\n\t\t")}\t\tbloxdSpLayer = u32(round(bloxdSpFrame));\n\t}\n` : `${Qe}\tlet bloxdSp … [truncated]
```

#### 133. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1812` → after: `L1812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1812) · [Before (L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1812)

```diff
-   return PP.vertex ? `\n\t{\n\t\tlet bloxdSpVertexIn = BloxdVertexIn(worldPos.xyz, vertexOutputs.vNormalW, ${JP.vertexLocalPosition}, ${oA(JP.vertexFlags)});\n\t\tlet bloxdSpVertex = ${PP.vertex}(bloxdSpVertexIn);\n\t\tworldPos = vec4f(bloxdSpVertex.position, worldPos.w);\n\t}\n` … [truncated]
+   return ee.vertex ? `\n\t{\n\t\tlet bloxdSpVertexIn = BloxdVertexIn(worldPos.xyz, vertexOutputs.vNormalW, ${Qe.vertexLocalPosition}, ${ql(Qe.vertexFlags)});\n\t\tlet bloxdSpVertex = ${ee.vertex}(bloxdSpVertexIn);\n\t\tworldPos = vec4f(bloxdSpVertex.position, worldPos.w);\n\t}\n` … [truncated]
```

#### 134. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1817` → after: `L1817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1817) · [Before (L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1817)

```diff
-   const sP = (PP, JP) => `\n\tlet bloxdSpTexelUV = ${PP};\n\tlet bloxdSpDdx = dpdx(bloxdSpTexelUV);\n\tlet bloxdSpDdy = dpdy(bloxdSpTexelUV);\n\tlet bloxdSpLod = 0.5 * log2(max(max(dot(bloxdSpDdx, bloxdSpDdx), dot(bloxdSpDdy, bloxdSpDdy)), 1e-10));\n\tlet bloxdSpMipLevel = clamp( … [truncated]
+   const ae = (ee, Qe) => `\n\tlet bloxdSpTexelUV = ${ee};\n\tlet bloxdSpDdx = dpdx(bloxdSpTexelUV);\n\tlet bloxdSpDdy = dpdy(bloxdSpTexelUV);\n\tlet bloxdSpLod = 0.5 * log2(max(max(dot(bloxdSpDdx, bloxdSpDdx), dot(bloxdSpDdy, bloxdSpDdy)), 1e-10));\n\tlet bloxdSpMipLevel = clamp( … [truncated]
```

#### 135. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1820-L1821` → after: `L1820-L1821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1820-L1821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1820-L1821) · [Before (L1820-L1821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1820-L1821)

```diff
-   const lP = AP && UA(AP) ? AP : null,
-     wP = AP && !UA(AP) ? AP : null;
+   const Ye = le && xl(le) ? le : null,
+     re = le && !xl(le) ? le : null;
```

#### 136. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1823` → after: `L1823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1823) · [Before (L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1823)

```diff
-     SP = `${lP.id?`\n\tlet bloxdSpTexture = ${lP.id};\n\t${WA} = bloxdSpTexture & 0xffffu;`:""}\n\tlet bloxdSpUv = ${lP.uv};${sP(function(PP,JP){var RP;return`${null!==(RP=PP.levelUv)&&void 0!==RP?RP:PP.cells?`${JP} / ${PP.cells}`:JP} * vec2f(textureDimensions(${PP.texture}))`}(l … [truncated]
+     Re = `${Ye.id?`\n\tlet bloxdSpTexture = ${Ye.id};\n\t${Bl} = bloxdSpTexture & 0xffffu;`:""}\n\tlet bloxdSpUv = ${Ye.uv};${ae(function(ee,Qe){var je;return`${null!==(je=ee.levelUv)&&void 0!==je?je:ee.cells?`${Qe} / ${ee.cells}`:Qe} * vec2f(textureDimensions(${ee.texture}))`}(Y … [truncated]
```

#### 137. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1825` → after: `L1825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1825) · [Before (L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1825)

```diff
-     SP = `\n\tlet bloxdSpTexture = fragmentInputs.vPackTexture;${wP.ownLayer?`\n\t${KA} = (bloxdSpTexture >> 16u) & 3u;\n\t${WA} = select(0u, bloxdSpTexture & 0xffffu, bloxdSpTexture >= 0x80000000u);\n\t${QA} = ${wP.ownLayer};`:`\n\t${KA} = bloxdSpTexture >> 16u;`}${sP(`fragmentI … [truncated]
+     Re = `\n\tlet bloxdSpTexture = fragmentInputs.vPackTexture;${re.ownLayer?`\n\t${bl} = (bloxdSpTexture >> 16u) & 3u;\n\t${Bl} = select(0u, bloxdSpTexture & 0xffffu, bloxdSpTexture >= 0x80000000u);\n\t${kl} = ${re.ownLayer};`:`\n\t${bl} = bloxdSpTexture >> 16u;`}${ae(`fragmentI … [truncated]
```

#### 138. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1829-L1831` → after: `L1829-L1831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1829-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1829-L1831) · [Before (L1829-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1829-L1831)

```diff
-     jP = "bloxdDefaultSurface" !== PP.surface || IP ? `\n\tbaseColor = vec4f(${gP}, baseColor.a);` : "",
-     vP = VA(PP, JP, RP) ? `\n\t${fP.alphaOut} = bloxdSpSurface.alpha;` : "";
-   return `${SP}\n\tlet bloxdSpSurfaceIn = BloxdSurfaceIn(baseColor.rgb, ${fP.alpha}, ${fP.enchantTier}, ${fP.enchantColour}, ${fP.enchantSpeed}, ${null!==IP&&void 0!==IP?IP:"vec4f(0.0)"}, fragmentInputs.vPositionW, ${fP.normal}, ${fP.localPosition}, ${oA(fP.flags)}, ${GP});\n\tle … [truncated]
+     ie = "bloxdDefaultSurface" !== ee.surface || oe ? `\n\tbaseColor = vec4f(${Ke}, baseColor.a);` : "",
+     Ae = ul(ee, Qe, je) ? `\n\t${Me.alphaOut} = bloxdSpSurface.alpha;` : "";
+   return `${Re}\n\tlet bloxdSpSurfaceIn = BloxdSurfaceIn(baseColor.rgb, ${Me.alpha}, ${Me.enchantTier}, ${Me.enchantColour}, ${Me.enchantSpeed}, ${null!==oe&&void 0!==oe?oe:"vec4f(0.0)"}, fragmentInputs.vPositionW, ${Me.normal}, ${Me.localPosition}, ${ql(Me.flags)}, ${ne});\n\tle … [truncated]
```

#### 139. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1846` → after: `L1846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1846) · [Before (L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1846)

```diff
-   } = AP, jP = [`${aR.j}.rgb`, `${aR.j}.w`, "uniforms.uAmbientLightColour", "uniforms.uSkyLightColour", aR.i], vP = ["vec3f(0.0)", "1.0", "vec3f(1.0)", "vec3f(1.0)", "vec3f(0.0)"];
+   } = le, ie = [`${Fj.i}.rgb`, `${Fj.i}.w`, "uniforms.uAmbientLightColour", "uniforms.uSkyLightColour", Fj.h], Ae = ["vec3f(0.0)", "1.0", "vec3f(1.0)", "vec3f(1.0)", "vec3f(0.0)"];
```

#### 140. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1849` → after: `L1849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1849) · [Before (L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1849)

```diff
-     return null === gP ? PP : `mix(${PP}, ${JP}, ${gP})`
+     return null === Ke ? ee : `mix(${ee}, ${Qe}, ${Ke})`
```

#### 141. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1853` → after: `L1853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1853) · [Before (L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1853)

```diff
-   return `\tvar ${Pf} = BloxdLightIn(vec3f(0.0), ${pP}, ${sP}, ${yP(SP,"vec3f(1.0)")}, ${GP}, ${zP}, ${lP}, ${wP}, fragmentInputs.vPositionW, ${IP}, bloxdSpSurfaceIn.localPosition, bloxdSpSurfaceIn.flags, bloxdSpSurfaceIn.textureId, bloxdSpSurfaceIn.textureRotation, bloxdSpSurfac … [truncated]
+   return `\tvar ${eM} = BloxdLightIn(vec3f(0.0), ${Ne}, ${ae}, ${we(Re,"vec3f(1.0)")}, ${ne}, ${fe}, ${Ye}, ${re}, fragmentInputs.vPositionW, ${oe}, bloxdSpSurfaceIn.localPosition, bloxdSpSurfaceIn.flags, bloxdSpSurfaceIn.textureId, bloxdSpSurfaceIn.textureRotation, bloxdSpSurfac … [truncated]
```

#### 142. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1857` → after: `L1857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1857) · [Before (L1857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1857)

```diff
-   return PP.light ? `\n\t{\n\t\tlet bloxdSpLight = ${PP.light}(bloxdSpSurface, ${Pf});\n\t\tcolor = vec4f(bloxdSpLight.colour, color.a);\n\t}\n` : ""
+   return ee.light ? `\n\t{\n\t\tlet bloxdSpLight = ${ee.light}(bloxdSpSurface, ${eM});\n\t\tcolor = vec4f(bloxdSpLight.colour, color.a);\n\t}\n` : ""
```

#### 143. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1886` → after: `L1886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1886) · [Before (L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1886)

```diff
-   return !(null === (JP = (0, NJ.i)(PP)) || void 0 === JP || !JP.sceneDepth)
+   return !(null === (Qe = (0, JQ.g)(ee)) || void 0 === Qe || !Qe.sceneDepth)
```

#### 144. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1890` → after: `L1890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1890) · [Before (L1890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1890)

```diff
-   const JP = (0, NJ.i)(PP);
+   const Qe = (0, JQ.g)(ee);
```

#### 145. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1899` → after: `L1899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1899) · [Before (L1899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1899)

```diff
-   return (0, NJ.e)(PP.packVariant, PP.liquid ? "liquid" : "terrain")
+   return (0, JQ.d)(ee.packVariant, ee.liquid ? "liquid" : "terrain")
```

#### 146. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1916` → after: `L1916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1916) · [Before (L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1916)

```diff
-   wP && (JP = jf(JP, "\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n … [truncated]
+   re && (Qe = iM(Qe, "\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n … [truncated]
```

#### 147. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1920` → after: `L1920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1920) · [Before (L1920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1920)

```diff
-       width: PP.PRP,
+       width: ee.eje,
```

#### 148. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1922` → after: `L1922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1922) · [Before (L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1922)

```diff
-       frame: PP.animated ? RP : null,
+       frame: ee.animated ? je : null,
```

#### 149. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1925-L1926` → after: `L1925-L1926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1925-L1926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1925-L1926) · [Before (L1925-L1926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1925-L1926)

```diff
-     gP = `${LR(sP.sky,"fragmentInputs.position.xy")}${sP.sceneDepth?"\n\tbloxdSpPixel = vec2i(fragmentInputs.position.xy);\n\tbloxdSpPositionW = fragmentInputs.vPositionW;\n":""}${dA(sP,GP,Sf.normal,Sf.flags,lP)}${uA(SP,sP.strict,sP.program,IP,Sf)}`;
-   gP && (JP = jf(JP, Af, `${Af.slice(0,-1)}${gP}`, "surface"));
+     Ke = `${mj(ae.sky,"fragmentInputs.position.xy")}${ae.sceneDepth?"\n\tbloxdSpPixel = vec2i(fragmentInputs.position.xy);\n\tbloxdSpPositionW = fragmentInputs.vPositionW;\n":""}${sl(ae,ne,RM.normal,RM.flags,Ye)}${Dl(Re,ae.strict,ae.program,oe,RM)}`;
+   Ke && (Qe = iM(Qe, lM, `${lM.slice(0,-1)}${Ke}`, "surface"));
```

#### 150. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1928-L1930` → after: `L1928-L1930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1928-L1930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1928-L1930) · [Before (L1928-L1930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1928-L1930)

```diff
-   jP && (JP = jf(JP, ff, `${Jf(SP,PP.lighting,PP.dirLightCount>0,Sf)}${ff}`, "light input"), JP = jf(JP, sf, `${jP.slice(1)}${sf}`, "light"));
-   const vP = `${sP.sceneDepth?`@group(${oJ.e}) @binding(${oJ.q}) var bloxdSpSceneDepth: texture_2d<f32>;\nvar<private> bloxdSpPixel: vec2i;\nvar<private> bloxdSpPositionW: vec3f;\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind {\n\tlet bloxdSpZ = textureLoad(bloxdSpSceneDepth, bloxd … [truncated]
-   return `${(0,oJ.F)()}${vP}${XA}fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * 0.5)) + bloxdRenderOffset();\n}\n${sP.code}${JP}`
+   ie && (Qe = iM(Qe, MM, `${QM(Re,ee.lighting,ee.dirLightCount>0,RM)}${MM}`, "light input"), Qe = iM(Qe, aM, `${ie.slice(1)}${aM}`, "light"));
+   const Ae = `${ae.sceneDepth?`@group(${qQ.f}) @binding(${qQ.x}) var bloxdSpSceneDepth: texture_2d<f32>;\nvar<private> bloxdSpPixel: vec2i;\nvar<private> bloxdSpPositionW: vec3f;\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind {\n\tlet bloxdSpZ = textureLoad(bloxdSpSceneDepth, bloxd … [truncated]
+   return `${(0,qQ.J)()}${Ae}${Ul}fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * 0.5)) + bloxdRenderOffset();\n}\n${ae.code}${Qe}`
```

#### 151. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1932` → after: `L1932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1932) · [Before (L1932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1932)

```diff
- const yf = DP.d.WGSL;
+ const wM = Se.c.WGSL;
```

#### 152. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1938-L1939` → after: `L1938-L1939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1938-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1938-L1939) · [Before (L1938-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1938-L1939)

```diff
-     UIP: 0,
-     tIP: 4,
+     voe: 0,
+     Soe: 4,
```

#### 153. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1973-L1974` → after: `L1973-L1974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1973-L1974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1973-L1974) · [Before (L1973-L1974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1973-L1974)

```diff
-   Of = `\nfn packedNormal(dir: u32) -> vec4f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\treturn vec4f(select(0.0, s, axis == 0u), select(0.0, s, axis == 1u), select(0.0, s, axis == 2u), 0.0);\n}\nfn packedUv(p: vec3f, dir: u32, corner: u32) -> vec2f {\n\tl … [truncated]
-   rf = `\n@group(1) @binding(2) var<storage, read> quads: array<u32>;\n// A quad's light: its four slots' packed values as u16, two a word, the lower slot in the low half (liteTerrainArena.ts)\n@group(1) @binding(3) var<storage, read> quadLight: array<u32>;\nfn quadSlotLight(quad … [truncated]
+   zM = `\nfn packedNormal(dir: u32) -> vec4f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\treturn vec4f(select(0.0, s, axis == 0u), select(0.0, s, axis == 1u), select(0.0, s, axis == 2u), 0.0);\n}\nfn packedUv(p: vec3f, dir: u32, corner: u32) -> vec2f {\n\tl … [truncated]
+   LM = `\n@group(1) @binding(2) var<storage, read> quads: array<u32>;\n// A quad's light: its four slots' packed values as u16, two a word, the lower slot in the low half (liteTerrainArena.ts)\n@group(1) @binding(3) var<storage, read> quadLight: array<u32>;\nfn quadSlotLight(quad … [truncated]
```

#### 154. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1976` → after: `L1976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1976) · [Before (L1976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1976)

```diff
-   cg: "material.anim.x",
+   IK: "material.anim.x",
```

#### 155. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1979` → after: `L1979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1979) · [Before (L1979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1979)

```diff
-   perTexture: PP => `animDataPerTex[${PP}]`
+   perTexture: ee => `animDataPerTex[${ee}]`
```

#### 156. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1982` → after: `L1982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1982) · [Before (L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1982)

```diff
- function of(PP, JP) {
+ function UM(ee, Qe) {
```

#### 157. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1984` → after: `L1984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1984) · [Before (L1984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1984)

```diff
-   return `\n\tlet atlasIdxIn = ${PP};\n\tlet animTick = ${RP.cg};\n\tlet animTickStride = ${RP.stride};\n\tlet numAnimTextures = ${RP.count};\n\t${(0,TP.g)(DP.d.WGSL,RP.perTexture)}\n\t${JP}animLayer;\n`
+   return `\n\tlet atlasIdxIn = ${ee};\n\tlet animTick = ${je.IK};\n\tlet animTickStride = ${je.stride};\n\tlet numAnimTextures = ${je.count};\n\t${(0,he.f)(Se.c.WGSL,je.perTexture)}\n\t${Qe}animLayer;\n`
```

#### 158. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1989-L1990` → after: `L1989-L1990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1989-L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1989-L1990) · [Before (L1989-L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1989-L1990)

```diff
-     const AP = JP > 0 ? `fragmentInputs.texAtlasIndex - ${PP.atlasLayers.toFixed(1)} * ${JP.toFixed(1)}` : "fragmentInputs.texAtlasIndex";
-     return `${RP?"textureSampleLevel":"textureSample"}(textureAtlas${JP}, atlasSampler, fragmentInputs.vMainUV1, i32(round(${AP}))${RP?", atlasLod":""})`
+     const le = Qe > 0 ? `fragmentInputs.texAtlasIndex - ${ee.atlasLayers.toFixed(1)} * ${Qe.toFixed(1)}` : "fragmentInputs.texAtlasIndex";
+     return `${je?"textureSampleLevel":"textureSample"}(textureAtlas${Qe}, atlasSampler, fragmentInputs.vMainUV1, i32(round(${le}))${je?", atlasLod":""})`
```

#### 159. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1992-L1993` → after: `L1992-L1993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1992-L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1992-L1993) · [Before (L1992-L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1992-L1993)

```diff
-   if (1 === PP.atlasCount) return `baseColor = ${JP(0,!1)};`;
-   let RP = `\n\tlet atlasTexelUV = fragmentInputs.vMainUV1 * ${(0,aR.$)(PP.PRP)};\n\tlet atlasDdx = dpdx(atlasTexelUV);\n\tlet atlasDdy = dpdy(atlasTexelUV);\n\tlet atlasLod = 0.5 * log2(max(max(dot(atlasDdx, atlasDdx), dot(atlasDdy, atlasDdy)), 1e-10));\n`;
+   if (1 === ee.atlasCount) return `baseColor = ${Qe(0,!1)};`;
+   let je = `\n\tlet atlasTexelUV = fragmentInputs.vMainUV1 * ${(0,Fj.sb)(ee.eje)};\n\tlet atlasDdx = dpdx(atlasTexelUV);\n\tlet atlasDdy = dpdy(atlasTexelUV);\n\tlet atlasLod = 0.5 * log2(max(max(dot(atlasDdx, atlasDdx), dot(atlasDdy, atlasDdy)), 1e-10));\n`;
```

#### 160. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1996` → after: `L1996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L1996) · [Before (L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L1996)

```diff
-     RP += `${AP>0?" else ":"\n\t"}if (fragmentInputs.texAtlasIndex < ${(0,aR.$)(fP)}) {\n\t\tbaseColor = ${JP(AP,!0)};\n\t}`
+     je += `${le>0?" else ":"\n\t"}if (fragmentInputs.texAtlasIndex < ${(0,Fj.sb)(Me)}) {\n\t\tbaseColor = ${Qe(le,!0)};\n\t}`
```

#### 161. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2002` → after: `L2002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2002) · [Before (L2002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2002)

```diff
-   return `terrain-${PP.texture}${"atlas"===PP.texture?PP.atlasCount:""}${PP.animated?"-anim":""}${PP.alphaTest?"-test":""}${PP.lighting?"-lit":""}-dir${PP.dirLightCount}${PP.packed?"-packed":""}${zf(PP)?`-sp${PP.packVariant}`:""}${PP.liquid?"-liquid":""}${PP.resting?"-rest":""}`
+   return `terrain-${ee.texture}${"atlas"===ee.texture?ee.atlasCount:""}${ee.animated?"-anim":""}${ee.alphaTest?"-test":""}${ee.lighting?"-lit":""}-dir${ee.dirLightCount}${ee.packed?"-packed":""}${fM(ee)?`-sp${ee.packVariant}`:""}${ee.liquid?"-liquid":""}${ee.resting?"-rest":""}`
```

#### 162. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2014` → after: `L2014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2014) · [Before (L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2014)

```diff
-     if (PP.dirLightCount > 4) throw new Error(`Terrain supports 4 directional lights, not ${PP.dirLightCount}`);
+     if (ee.dirLightCount > 4) throw new Error(`Terrain supports 4 directional lights, not ${ee.dirLightCount}`);
```

#### 163. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2018-L2020` → after: `L2018-L2020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2018-L2020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2018-L2020) · [Before (L2018-L2020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2018-L2020)

```diff
-       PP.animated && (GP += `@group(2) @binding(${SP++}) var<storage, read> animDataPerTex: array<f32>;\n`), GP += `@group(2) @binding(${SP++}) var atlasSampler: sampler;\n`;
-       for (let JP = 0; JP < PP.atlasCount; JP++) GP += `@group(2) @binding(${SP++}) var textureAtlas${JP}: texture_2d_array<f32>;\n`
-     } else "single" === PP.texture && (GP += `@group(2) @binding(${SP++}) var diffuseSamplerSampler: sampler;\n`, GP += `@group(2) @binding(${SP++}) var diffuseSampler: texture_2d<f32>;\n`);
+       ee.animated && (ne += `@group(2) @binding(${Re++}) var<storage, read> animDataPerTex: array<f32>;\n`), ne += `@group(2) @binding(${Re++}) var atlasSampler: sampler;\n`;
+       for (let Qe = 0; Qe < ee.atlasCount; Qe++) ne += `@group(2) @binding(${Re++}) var textureAtlas${Qe}: texture_2d_array<f32>;\n`
+     } else "single" === ee.texture && (ne += `@group(2) @binding(${Re++}) var diffuseSamplerSampler: sampler;\n`, ne += `@group(2) @binding(${Re++}) var diffuseSampler: texture_2d<f32>;\n`);
```

#### 164. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2028` → after: `L2028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2028) · [Before (L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2028)

```diff
-           declarations: `\nstruct PackedVertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@builtin(vertex_index) vertexIndex: u32,\n}\nstruct VertexInputs {\n\tchunkSlot: u32,\n\tposition: vec3f,\n\tnormal: vec4f,\n\tcolor: vec4f,\n\t${RP?"uv: vec2f,":""}\n\t${AP?"tex … [truncated]
+           declarations: `\nstruct PackedVertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@builtin(vertex_index) vertexIndex: u32,\n}\nstruct VertexInputs {\n\tchunkSlot: u32,\n\tposition: vec3f,\n\tnormal: vec4f,\n\tcolor: vec4f,\n\t${je?"uv: vec2f,":""}\n\t${le?"tex … [truncated]
```

#### 165. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2030` → after: `L2030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2030) · [Before (L2030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2030)

```diff
-           decode: `\n\tvar vertexInputs: VertexInputs;\n\tlet part = chunks[packedInputs.chunkSlot];\n\tlet drawn = packedInputs.vertexIndex >> 2u;\n\tlet quad = select(drawn, drawn - part.faceCount, drawn >= part.faceEnd);\n\tlet slot = packedInputs.vertexIndex & 3u;\n\tlet r2 = … [truncated]
+           decode: `\n\tvar vertexInputs: VertexInputs;\n\tlet part = chunks[packedInputs.chunkSlot];\n\tlet drawn = packedInputs.vertexIndex >> 2u;\n\tlet quad = select(drawn, drawn - part.faceCount, drawn >= part.faceEnd);\n\tlet slot = packedInputs.vertexIndex & 3u;\n\tlet r2 = … [truncated]
```

#### 166. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2032` → after: `L2032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2032) · [Before (L2032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2032)

```diff
-           declarations: `\nstruct VertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@location(${JP.position}) position: vec3f,\n\t@location(${JP.normal}) normal: vec4f,\n\t@location(${JP.color}) color: vec4f,\n\t${RP?`@location(${JP.uv}) uv: vec2f,`:""}\n\t${PP.lighti … [truncated]
+           declarations: `\nstruct VertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@location(${Qe.position}) position: vec3f,\n\t@location(${Qe.normal}) normal: vec4f,\n\t@location(${Qe.color}) color: vec4f,\n\t${je?`@location(${Qe.uv}) uv: vec2f,`:""}\n\t${ee.lighti … [truncated]
```

#### 167. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2037` → after: `L2037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2037) · [Before (L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2037)

```diff
-       wP = `\n${nf}\n${Hf}\n${Zf}\n@group(1) @binding(0) var<uniform> uniforms: TerrainFrameUniforms;\n/** Per chunk part, indexed by the draw's first instance (TERRAIN_CHUNK_SLOT_WORDS words). */\nstruct TerrainChunk {\n\t/** Into the render frame. */\n\ttranslation: vec3f,\n\t/ … [truncated]
+       re = `\n${vM}\n${pM}\n${cM}\n@group(1) @binding(0) var<uniform> uniforms: TerrainFrameUniforms;\n/** Per chunk part, indexed by the draw's first instance (TERRAIN_CHUNK_SLOT_WORDS words). */\nstruct TerrainChunk {\n\t/** Into the render frame. */\n\ttranslation: vec3f,\n\t/ … [truncated]
```

#### 168. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2044-L2045` → after: `L2044-L2045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2044-L2045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2044-L2045) · [Before (L2044-L2045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2044-L2045)

```diff
-   const fP = vf(PP, AP, of, JP, RP);
-   return "none" === RP ? fP : `${fP}${function(PP){const JP="none"!==PP.texture&&PP.alphaTest;return`\n@fragment\nfn prepassFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${PP.resting?"":Df}\n\t${PP.alphaTest?`var baseColor = vec4f(1.0);\n\tvar alpha = material.vDi … [truncated]
+   const Me = AM(ee, le, UM, Qe, je);
+   return "none" === je ? Me : `${Me}${function(ee){const Qe="none"!==ee.texture&&ee.alphaTest;return`\n@fragment\nfn prepassFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${ee.resting?"":SM}\n\t${ee.alphaTest?`var baseColor = vec4f(1.0);\n\tvar alpha = material.vDi … [truncated]
```

#### 169. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2091` → after: `L2091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2091) · [Before (L2091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2091)

```diff
-   return `#if defined(${PP}) && ${PP}DIRECTUV == 0\nvarying v${JP}UV: vec2f;\n#endif`
+   return `#if defined(${ee}) && ${ee}DIRECTUV == 0\nvarying v${Qe}UV: vec2f;\n#endif`
```

#### 170. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2095` → after: `L2095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2095) · [Before (L2095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2095)

```diff
-   return `#if defined(${PP}) && ${PP}DIRECTUV == 0\nif (uniforms.v${JP}Infos.x==0.)\n{vertexOutputs.v${JP}UV= (uniforms.${RP}Matrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.v${JP}UV= (uniforms.${RP}Matrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif`
+   return `#if defined(${ee}) && ${ee}DIRECTUV == 0\nif (uniforms.v${Qe}Infos.x==0.)\n{vertexOutputs.v${Qe}UV= (uniforms.${je}Matrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.v${Qe}UV= (uniforms.${je}Matrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif`
```

#### 171. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2099` → after: `L2099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2099) · [Before (L2099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2099)

```diff
-   return `#ifdef ${PP}\n#if ${PP}DIRECTUV == 1\n#define v${JP}UV vMainUV1\n#elif ${PP}DIRECTUV == 2\n#define v${JP}UV vMainUV2\n#else\nvarying v${JP}UV: vec2f;\n#endif\nvar ${RP}SamplerSampler: sampler;\nvar ${RP}Sampler: texture_2d<f32>;\n#endif`
+   return `#ifdef ${ee}\n#if ${ee}DIRECTUV == 1\n#define v${Qe}UV vMainUV1\n#elif ${ee}DIRECTUV == 2\n#define v${Qe}UV vMainUV2\n#else\nvarying v${Qe}UV: vec2f;\n#endif\nvar ${je}SamplerSampler: sampler;\nvar ${je}Sampler: texture_2d<f32>;\n#endif`
```

#### 172. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2118-L2119` → after: `L2118-L2119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2118-L2119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2118-L2119) · [Before (L2118-L2119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2118-L2119)

```diff
-   Rs = `\nattribute position: vec3f;\n#ifdef NORMAL\nattribute normal: vec3f;\n#endif\n#ifdef UV1\nattribute uv: vec2f;\n#endif\n#ifdef UV2\nattribute uv2: vec2f;\n#endif\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${tf}\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif … [truncated]
- const As = `\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor … [truncated]
+   DM = `\nattribute position: vec3f;\n#ifdef NORMAL\nattribute normal: vec3f;\n#endif\n#ifdef UV1\nattribute uv: vec2f;\n#endif\n#ifdef UV2\nattribute uv2: vec2f;\n#endif\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${XM}\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif … [truncated]
+ const ea = `\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor … [truncated]
```

#### 173. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2148` → after: `L2148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2148) · [Before (L2148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2148)

```diff
- n #endif`}(JP))).join("\n")}\naggShadow=aggShadow/numLights;var refractionColor: vec4f= vec4f(0.,0.,0.,1.);\nvar reflectionColor: vec4f= vec4f(0.,0.,0.,1.);\n#ifdef REFLECTION\nvar vReflectionUVW: vec3f=computeReflectionCoords( vec4f(fragmentInputs.vPositionW,1.0),normalW);\n#ifd … [truncated]
+ n #endif`}(Qe))).join("\n")}\naggShadow=aggShadow/numLights;var refractionColor: vec4f= vec4f(0.,0.,0.,1.);\nvar reflectionColor: vec4f= vec4f(0.,0.,0.,1.);\n#ifdef REFLECTION\nvar vReflectionUVW: vec3f=computeReflectionCoords( vec4f(fragmentInputs.vPositionW,1.0),normalW);\n#ifd … [truncated]
```

#### 174. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2151` → after: `L2151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2151) · [Before (L2151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2151)

```diff
-   ss.has(PP) || (ss.add(PP), console.warn(`Lite: no place for plugin code at ${PP} in the standard shader: it is left out`))
+   ja.has(ee) || (ja.add(ee), console.warn(`Lite: no place for plugin code at ${ee} in the standard shader: it is left out`))
```

#### 175. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2159` → after: `L2159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2159) · [Before (L2159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2159)

```diff
-     AP.set(sP, `${null!==(fP=AP.get(sP))&&void 0!==fP?fP:""}${SP}\n`)
+     le.set(ae, `${null!==(Me=le.get(ae))&&void 0!==Me?Me:""}${Re}\n`)
```

#### 176. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2163` → after: `L2163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2163) · [Before (L2163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2163)

```diff
-       const PP = `#define ${sP}`;
+       const ee = `#define ${ae}`;
```

#### 177. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2168` → after: `L2168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2168) · [Before (L2168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2168)

```diff
-       RP = RP.replace(PP, (() => `\n${SP}\n${PP}`));
+       je = je.replace(ee, (() => `\n${Re}\n${ee}`));
```

#### 178. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2178` → after: `L2178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2178) · [Before (L2178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2178)

```diff
-     const AP = new RegExp(PP, JP.includes("g") ? JP : `${JP}g`);
+     const le = new RegExp(ee, Qe.includes("g") ? Qe : `${Qe}g`);
```

#### 179. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2227` → after: `L2227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2227) · [Before (L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2227)

```diff
-   if (!RP) throw new Error(`Lite: unsupported uniform type ${PP}`);
+   if (!je) throw new Error(`Lite: unsupported uniform type ${ee}`);
```

#### 180. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2232` → after: `L2232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2232) · [Before (L2232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2232)

```diff
-   return void 0 === JP && void 0 === RP ? /^(u32|i32|vec\du|vec\di|vec\d<[ui]32>)$/.test(PP.replace(/\s+/g, "")) ? "@interpolate(flat) " : "" : "flat" === JP ? "@interpolate(flat) " : `@interpolate(${null!==JP&&void 0!==JP?JP:"perspective"}, ${null!==RP&&void 0!==RP?RP:"center"}) … [truncated]
+   return void 0 === Qe && void 0 === je ? /^(u32|i32|vec\du|vec\di|vec\d<[ui]32>)$/.test(ee.replace(/\s+/g, "")) ? "@interpolate(flat) " : "" : "flat" === Qe ? "@interpolate(flat) " : `@interpolate(${null!==Qe&&void 0!==Qe?Qe:"perspective"}, ${null!==je&&void 0!==je?je:"center"}) … [truncated]
```

#### 181. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2240` → after: `L2240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2240) · [Before (L2240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2240)

```diff
-     members: [...qf, ...PP.defines.has("OPACITY") ? ef : [], ...PP.defines.has("EMISSIVE") ? df : [], ...PP.pluginUniforms],
+     members: [...CM, ...ee.defines.has("OPACITY") ? yM : [], ...ee.defines.has("EMISSIVE") ? IM : [], ...ee.pluginUniforms],
```

#### 182. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2250-L2251` → after: `L2250-L2251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2250-L2251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2250-L2251) · [Before (L2250-L2251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2250-L2251)

```diff
- const xs = `\nattribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${tf}\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n@vertex\nfn main(inpu … [truncated]
-   Ls = `\nuniform color: vec4f;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n${uf}\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = inpu … [truncated]
+ const Aa = `\nattribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${XM}\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n@vertex\nfn main(inpu … [truncated]
+   wa = `\nuniform color: vec4f;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n${uM}\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = inpu … [truncated]
```

#### 183. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2259` → after: `L2259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2259) · [Before (L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2259)

```diff
-   const sP = [...fP.values()].map(((PP, JP) => `\t@location(${JP}) ${PP.interpolation}${PP.name}: ${PP.type},`)),
+   const ae = [...Me.values()].map(((ee, Qe) => `\t@location(${Qe}) ${ee.interpolation}${ee.name}: ${ee.type},`)),
```

#### 184. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2270` → after: `L2270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2270) · [Before (L2270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2270)

```diff
-     const PP = `${HP.name}Sampler`,
+     const ee = `${pe.name}Sampler`,
```

#### 185. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2279` → after: `L2279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2279) · [Before (L2279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2279)

```diff
-     }), wP.push(`@group(2) @binding(${JP}) var ${HP.name}: ${HP.type};`), wP.push(`@group(2) @binding(${RP}) var ${PP}: sampler;`)
+     }), re.push(`@group(2) @binding(${Qe}) var ${pe.name}: ${pe.type};`), re.push(`@group(2) @binding(${je}) var ${ee}: sampler;`)
```

#### 186. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2282-L2283` → after: `L2282-L2283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2282-L2283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2282-L2283) · [Before (L2282-L2283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2282-L2283)

```diff
-     if (!gP.has(HP.replace(/Sampler$/, ""))) throw new Error(`Lite: sampler ${HP} has no texture`);
-   const jP = [nf, Uf, GP.wgsl, `@group(2) @binding(0) var<uniform> uniforms: ${PP.structName};`, ...wP].join("\n"),
+     if (!Ke.has(pe.replace(/Sampler$/, ""))) throw new Error(`Lite: sampler ${pe} has no texture`);
+   const ie = [vM, OM, ne.wgsl, `@group(2) @binding(0) var<uniform> uniforms: ${ee.structName};`, ...re].join("\n"),
```

#### 187. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2285` → after: `L2285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2285) · [Before (L2285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2285)

```diff
-     yP = ["struct VertexInputs {", "\t@builtin(vertex_index) vertexIndex: u32,", "\t@builtin(instance_index) instanceIndex: u32,", ...RP.attributes.map(((PP, JP) => `\t@location(${JP}) ${PP.name}: ${PP.type},`)), "}", "var<private> vertexInputs: VertexInputs;"].join("\n"),
+     we = ["struct VertexInputs {", "\t@builtin(vertex_index) vertexIndex: u32,", "\t@builtin(instance_index) instanceIndex: u32,", ...je.attributes.map(((ee, Qe) => `\t@location(${Qe}) ${ee.name}: ${ee.type},`)), "}", "var<private> vertexInputs: VertexInputs;"].join("\n"),
```

#### 188. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2287` → after: `L2287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2287) · [Before (L2287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2287)

```diff
-     pP = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...AP.body.includes("fragmentInputs.frontFacing") ? ["\t@builtin(front_facing) frontFacing: bool,"] : [], ...sP, "}", "var<private> fragmentInputs: FragmentInputs;", "struct FragmentOutputs {", "\t@loca … [truncated]
+     Ne = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...le.body.includes("fragmentInputs.frontFacing") ? ["\t@builtin(front_facing) frontFacing: bool,"] : [], ...ae, "}", "var<private> fragmentInputs: FragmentInputs;", "struct FragmentOutputs {", "\t@loca … [truncated]
```

#### 189. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2289` → after: `L2289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2289) · [Before (L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2289)

```diff
-       for (const JP of GP.stridedArrays) PP = PP.replace(new RegExp(`\\b${JP}\\s*\\[(.*?)\\]`, "g"), `${JP}[$1].el`);
+       for (const Qe of ne.stridedArrays) ee = ee.replace(new RegExp(`\\b${Qe}\\s*\\[(.*?)\\]`, "g"), `${Qe}[$1].el`);
```

#### 190. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2293-L2294` → after: `L2293-L2294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2293-L2294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2293-L2294) · [Before (L2293-L2294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2293-L2294)

```diff
-     vertex: `${jP}\n${yP}\n${zP}\n${xP(RP.body)}`,
-     fragment: `diagnostic(off, derivative_uniformity);\n${jP}\n${pP}\n${ps((LP=xP(AP.body),LP.includes("fragmentInputs.position")?LP.replace("fragmentInputs = input;","fragmentInputs = input;\nfragmentInputs.position.y = frame.outputHeight - fragmentInputs.position.y;"):LP))}`,
+     vertex: `${ie}\n${we}\n${fe}\n${Pe(je.body)}`,
+     fragment: `diagnostic(off, derivative_uniformity);\n${ie}\n${Ne}\n${ia((me=Pe(le.body),me.includes("fragmentInputs.position")?me.replace("fragmentInputs = input;","fragmentInputs = input;\nfragmentInputs.position.y = frame.outputHeight - fragmentInputs.position.y;"):me))}`,
```

#### 191. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2317` → after: `L2317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2317) · [Before (L2317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2317)

```diff
-   as = AR("EarthSkyUniforms", [...Ts, Ds("stars")]),
+   va = lj("EarthSkyUniforms", [...pa, ma("stars")]),
```

#### 192. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2330-L2332` → after: `L2330-L2332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2330-L2332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2330-L2332) · [Before (L2330-L2332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2330-L2332)

```diff
-   [Ns, cs, Fs, ks] = ["input.position.x", "input.position.y", `sky.${Os}[0]`, `sky.${Os}[1]`],
-   qs = `dot(${ks}.yzw, vec3f(${Ns}, ${cs}, 1.0))`,
-   es = `${qs} * abs(${qs}) > ${Ns} * (${Fs}.x * ${Ns} + ${Fs}.y * ${cs} + ${Fs}.w) + ${cs} * (${Fs}.z * ${cs} + ${ks}.x) + 1.0`;
+   [La, Ta, Ua, qa] = ["input.position.x", "input.position.y", `sky.${ga}[0]`, `sky.${ga}[1]`],
+   Ja = `dot(${qa}.yzw, vec3f(${La}, ${Ta}, 1.0))`,
+   Wa = `${Ja} * abs(${Ja}) > ${La} * (${Ua}.x * ${La} + ${Ua}.y * ${Ta} + ${Ua}.w) + ${Ta} * (${Ua}.z * ${Ta} + ${qa}.x) + 1.0`;
```

#### 193. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2335` → after: `L2335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2335) · [Before (L2335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2335)

```diff
-   return `${nf}\n${Uf}\n${PP.wgsl}\n@group(2) @binding(0) var<uniform> sky: EarthSkyUniforms;\nstruct EarthSkyVarying {\n\t@builtin(position) position: vec4f,\n\t@location(0) worldPosition: vec3f,\n\t@location(1) fogDistance: vec3f,\n\t@location(2) tint: vec3f,\n}\n`
+   return `${vM}\n${OM}\n${ee.wgsl}\n@group(2) @binding(0) var<uniform> sky: EarthSkyUniforms;\nstruct EarthSkyVarying {\n\t@builtin(position) position: vec4f,\n\t@location(0) worldPosition: vec3f,\n\t@location(1) fogDistance: vec3f,\n\t@location(2) tint: vec3f,\n}\n`
```

#### 194. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2337` → after: `L2337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2337) · [Before (L2337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2337)

```diff
- const Ks = `\n@vertex\nfn main(@builtin(vertex_index) index: u32) -> EarthSkyVarying {\n\tlet corners = array<u32, 36>(${Zs.join(", ")});\n\tlet corner = corners[index];\n\tlet position = vec3f(f32(corner & 1u), f32((corner >> 1u) & 1u), f32(corner >> 2u)) - 0.5;\n\tvar out: Eart … [truncated]
+ const ya = `\n@vertex\nfn main(@builtin(vertex_index) index: u32) -> EarthSkyVarying {\n\tlet corners = array<u32, 36>(${Na.join(", ")});\n\tlet corner = corners[index];\n\tlet position = vec3f(f32(corner & 1u), f32((corner >> 1u) & 1u), f32(corner >> 2u)) - 0.5;\n\tvar out: Eart … [truncated]
```

#### 195. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2341` → after: `L2341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2341) · [Before (L2341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2341)

```diff
-     return `const TONE_${JP}: f32 = ${RP};`
+     return `const TONE_${Qe}: f32 = ${je};`
```

#### 196. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2350` → after: `L2350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2350) · [Before (L2350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2350)

```diff
-   Us = `@group(2) @binding(${Ms.binding}) var earthSkyLut: texture_2d<f32>;\n@group(2) @binding(${Ms.samplerBinding}) var earthSkyLutSampler: sampler;\n`;
+   da = `@group(2) @binding(${ba.binding}) var earthSkyLut: texture_2d<f32>;\n@group(2) @binding(${ba.samplerBinding}) var earthSkyLutSampler: sampler;\n`;
```

#### 197. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2353` → after: `L2353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2353) · [Before (L2353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2353)

```diff
-   return `\t// Preetham's optical length as a rational fit, within 0.05%\n\tlet opticalLength = ${QJ};\n\tlet extinction = exp(-sky.extinctionBeta * opticalLength);\n\tlet cosTheta = ${PP};\n\tlet rCos = cosTheta * 0.5 + 0.5;\n\tlet rPhase = (3.0 / (16.0 * PI)) * (1.0 + rCos * rC … [truncated]
+   return `\t// Preetham's optical length as a rational fit, within 0.05%\n\tlet opticalLength = ${kQ};\n\tlet extinction = exp(-sky.extinctionBeta * opticalLength);\n\tlet cosTheta = ${ee};\n\tlet rCos = cosTheta * 0.5 + 0.5;\n\tlet rPhase = (3.0 / (16.0 * PI)) * (1.0 + rCos * rC … [truncated]
```

#### 198. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2358` → after: `L2358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2358) · [Before (L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2358)

```diff
-   return `${as.wgsl}\n@group(0) @binding(0) var<uniform> sky: EarthSkyUniforms;\n${Bs}\n${Qs}\n${Cs}\n\nfn radiance(uv: vec2f) -> vec3f {\n\tlet cosZenith = uv.y * uv.y;\n${ts("clamp(1.0 - 2.0 * uv.x * uv.x, -0.999999, 0.999999)","0.0")}}\n\n@vertex\nfn vs(@builtin(vertex_index)  … [truncated]
+   return `${va.wgsl}\n@group(0) @binding(0) var<uniform> sky: EarthSkyUniforms;\n${Ia}\n${Ha}\n${sa}\n\nfn radiance(uv: vec2f) -> vec3f {\n\tlet cosZenith = uv.y * uv.y;\n${ka("clamp(1.0 - 2.0 * uv.x * uv.x, -0.999999, 0.999999)","0.0")}}\n\n@vertex\nfn vs(@builtin(vertex_index)  … [truncated]
```

#### 199. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2360-L2361` → after: `L2360-L2361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2360-L2361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2360-L2361) · [Before (L2360-L2361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2360-L2361)

```diff
- const Vs = `@group(2) @binding(${hs.binding}) var earthSkyStarsCube: texture_cube<f32>;\n@group(2) @binding(${hs.samplerBinding}) var earthSkyStarsSampler: sampler;\n\n// The star field's brightness in a direction from the eye, as the stars' box drew it: 0 without stars\nfn earth … [truncated]
-   Es = `override ${Ws}: bool = false;\nvar<private> bloxdSpStarsShown: f32 = 1.0;\nfn bloxdSetCloudCover(bloxdSpCover: f32) {\n\tbloxdSpStarsShown = 1.0 - bloxdSpCover;\n}\n`;
+ const Xa = `@group(2) @binding(${ca.binding}) var earthSkyStarsCube: texture_cube<f32>;\n@group(2) @binding(${ca.samplerBinding}) var earthSkyStarsSampler: sampler;\n\n// The star field's brightness in a direction from the eye, as the stars' box drew it: 0 without stars\nfn earth … [truncated]
+   xa = `override ${Ga}: bool = false;\nvar<private> bloxdSpStarsShown: f32 = 1.0;\nfn bloxdSetCloudCover(bloxdSpCover: f32) {\n\tbloxdSpStarsShown = 1.0 - bloxdSpCover;\n}\n`;
```

#### 200. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2365` → after: `L2365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2365) · [Before (L2365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2365)

```diff
-   return `\n${pJ}\n${JP?Vs:""}${Bs}\n${Us}const SUN_DISC_COS: f32 = 0.999956676946448443553574619906976478926848692873900859324;\n${Qs}\n\nstruct EarthSkyInput {\n\tview: vec3f, zenithView: vec3f, sun: vec3f, up: vec3f,\n\tturbidity: f32, rayleigh: f32, mieStrength: f32, mieFocus … [truncated]
+   return `\n${NQ}\n${Qe?Xa:""}${Ia}\n${da}const SUN_DISC_COS: f32 = 0.999956676946448443553574619906976478926848692873900859324;\n${Ha}\n\nstruct EarthSkyInput {\n\tview: vec3f, zenithView: vec3f, sun: vec3f, up: vec3f,\n\tturbidity: f32, rayleigh: f32, mieStrength: f32, mieFocus … [truncated]
```

#### 201. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2369` → after: `L2369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2369) · [Before (L2369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2369)

```diff
-   return `earthSky-sp${PP}`
+   return `earthSky-sp${ee}`
```

#### 202. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2378` → after: `L2378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2378) · [Before (L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2378)

```diff
-     const PP = ds(as),
+     const ee = Ca(va),
```

#### 203. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2385` → after: `L2385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2385) · [Before (L2385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2385)

```diff
-       material: as,
+       material: va,
```

#### 204. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2389-L2390` → after: `L2389-L2390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2389-L2390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2389-L2390) · [Before (L2389-L2390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2389-L2390)

```diff
-   const AP = (0, NJ.e)(PP, "sky"),
-     fP = RP ? Xs : AP.stars ? ms : Ys,
+   const le = (0, JQ.d)(ee, "sky"),
+     Me = je ? Ba : le.stars ? Fa : Sa,
```

#### 205. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2399` → after: `L2399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2399) · [Before (L2399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2399)

```diff
-     GP = `\tlet skyColour = ${AP.hooks.light}(${SP}).colour;\n`,
+     ne = `\tlet skyColour = ${le.hooks.light}(${Re}).colour;\n`,
```

#### 206. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2407-L2410` → after: `L2407-L2410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2407-L2410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2407-L2410) · [Before (L2407-L2410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2407-L2410)

```diff
-     IP = AP.stars ? Es : "",
-     gP = `${Ws} && sky.${is} != 0.0`,
-     jP = RP ? `(${gP}) || ${es}` : gP,
-     vP = AP.stars ? `select(1.0, clamp(bloxdSpStarsShown, 0.0, 1.0), ${jP})` : "1.0";
+     oe = le.stars ? xa : "",
+     Ke = `${Ga} && sky.${ha} != 0.0`,
+     ie = je ? `(${Ke}) || ${Wa}` : Ke,
+     Ae = le.stars ? `select(1.0, clamp(bloxdSpStarsShown, 0.0, 1.0), ${ie})` : "1.0";
```

#### 207. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2413` → after: `L2413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2413) · [Before (L2413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2413)

```diff
-     fragment: `${(0,oJ.F)()}${lP}${wP}${IP}${AP.code}${sP}${us(GP,null,vP)}`,
+     fragment: `${(0,qQ.J)()}${Ye}${re}${oe}${le.code}${ae}${Ea(ne,null,Ae)}`,
```

#### 208. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2422` → after: `L2422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2422) · [Before (L2422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2422)

```diff
-   const JP = PP ? os : as,
+   const Qe = ee ? za : va,
```

#### 209. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2426` → after: `L2426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2426) · [Before (L2426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2426)

```diff
-     fragment: RP + `${Vs}@fragment\nfn main(input: EarthSkyVarying) -> @location(0) vec4f {\n\treturn vec4f(vec3f(earthSkyStars(input.worldPosition - sky.viewFrom)), ${PP?`select(1.0, 0.0, ${es})`:"1.0"});\n}\n`,
+     fragment: je + `${Xa}@fragment\nfn main(input: EarthSkyVarying) -> @location(0) vec4f {\n\treturn vec4f(vec3f(earthSkyStars(input.worldPosition - sky.viewFrom)), ${ee?`select(1.0, 0.0, ${Wa})`:"1.0"});\n}\n`,
```

#### 210. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2456` → after: `L2456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2456) · [Before (L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2456)

```diff
-     SP && SP !== this.packGroup && (PP.setBindGroup(oJ.e, SP), this.packGroup = SP);
+     Re && Re !== this.packGroup && (ee.setBindGroup(qQ.f, Re), this.packGroup = Re);
```

#### 211. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2467-L2468` → after: `L2467-L2468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2467-L2468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2467-L2468) · [Before (L2467-L2468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2467-L2468)

```diff
-     this.modelMeshes = PP, this.QRP = JP, this.maker = RP, this.warnOnce = AP, this.skyDraws = [], this.opaqueDraws = [], this.transparentDraws = [], this.frontDraws = [], this.warnIfNotDrawn = (PP, JP) => {
-       (JP < -1 || JP > 1) && this.warnOnce(`group:${JP}`, `rendering group ${JP} is not drawn`)
+     this.modelMeshes = ee, this.Ije = Qe, this.maker = je, this.warnOnce = le, this.skyDraws = [], this.opaqueDraws = [], this.transparentDraws = [], this.frontDraws = [], this.warnIfNotDrawn = (ee, Qe) => {
+       (Qe < -1 || Qe > 1) && this.warnOnce(`group:${Qe}`, `rendering group ${Qe} is not drawn`)
```

#### 212. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2475` → after: `L2475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2475) · [Before (L2475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2475)

```diff
-     this.collectGroup(PP, -1, this.skyDraws, this.skyDraws, !0), this.collectGroup(PP, 0, this.opaqueDraws, this.transparentDraws, !1), this.collectGroup(PP, 1, this.frontDraws, this.frontDraws, !0), this.modelMeshes.forEachGroup(this.warnIfNotDrawn), this.QRP.forEachGroup(this.w … [truncated]
+     this.collectGroup(ee, -1, this.skyDraws, this.skyDraws, !0), this.collectGroup(ee, 0, this.opaqueDraws, this.transparentDraws, !1), this.collectGroup(ee, 1, this.frontDraws, this.frontDraws, !0), this.modelMeshes.forEachGroup(this.warnIfNotDrawn), this.Ije.forEachGroup(this.w … [truncated]
```

#### 213. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2479` → after: `L2479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2479) · [Before (L2479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2479)

```diff
-       SP = this.QRP.group(JP),
+       Re = this.Ije.group(Qe),
```

#### 214. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2481` → after: `L2481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2481) · [Before (L2481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2481)

```diff
-     this.collectList(PP, null === sP || void 0 === sP ? void 0 : sP.opaque, GP || null === SP || void 0 === SP ? void 0 : SP.opaque, JP, !1, RP, fP), GP && (this.QRP.drawn += this.maker.bundleDraws(PP, GP, JP)), this.collectList(PP, null === sP || void 0 === sP ? void 0 : sP.alph … [truncated]
+     this.collectList(ee, null === ae || void 0 === ae ? void 0 : ae.opaque, ne || null === Re || void 0 === Re ? void 0 : Re.opaque, Qe, !1, je, Me), ne && (this.Ije.drawn += this.maker.bundleDraws(ee, ne, Qe)), this.collectList(ee, null === ae || void 0 === ae ? void 0 : ae.alph … [truncated]
```

#### 215. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2486` → after: `L2486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2486) · [Before (L2486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2486)

```diff
-     JP && this.maker.pushDraws(PP, JP.units, JP.units.length, AP, fP, sP, JP.rows), RP && (this.QRP.drawn += this.maker.pushDraws(PP, RP, RP.length, AP, fP, sP));
+     Qe && this.maker.pushDraws(ee, Qe.units, Qe.units.length, le, Me, ae, Qe.rows), je && (this.Ije.drawn += this.maker.pushDraws(ee, je, je.length, le, Me, ae));
```

#### 216. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2511` → after: `L2511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2511) · [Before (L2511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2511)

```diff
-   return PP.hasThinInstances ? "thin" : PP.EIP || PP._userInstancedBuffersStorage ? "instanced" : "none"
+   return ee.hasThinInstances ? "thin" : ee.Goe || ee._userInstancedBuffersStorage ? "instanced" : "none"
```

#### 217. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2515` → after: `L2515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2515) · [Before (L2515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2515)

```diff
-   return PP ? (RP._needUVs = !0, PP.optimizeUVAllocation && (0, iP.A)(PP.matrix) ? (RP[`${JP}DIRECTUV`] = PP.uvSet + 1, RP[`MAINUV${PP.uvSet+1}`] = !0) : RP[`${JP}DIRECTUV`] = 0, !0) : (RP[`${JP}DIRECTUV`] = 0, !1)
+   return ee ? (je._needUVs = !0, ee.optimizeUVAllocation && (0, te.I)(ee.matrix) ? (je[`${Qe}DIRECTUV`] = ee.uvSet + 1, je[`MAINUV${ee.uvSet+1}`] = !0) : je[`${Qe}DIRECTUV`] = 0, !0) : (je[`${Qe}DIRECTUV`] = 0, !1)
```

#### 218. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2531` → after: `L2531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2531) · [Before (L2531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2531)

```diff
-   for (const [RP, AP] of PP) JP += !0 === AP ? `${RP};` : `${RP}=${AP};`;
+   for (const [je, le] of ee) Qe += !0 === le ? `${je};` : `${je}=${le};`;
```

#### 219. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2549` → after: `L2549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2549) · [Before (L2549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2549)

```diff
-   return null !== JP && void 0 !== JP && JP.live ? JP : null
+   return null !== Qe && void 0 !== Qe && Qe.live ? Qe : null
```

#### 220. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2554` → after: `L2554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2554) · [Before (L2554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2554)

```diff
-   return null !== (JP = zS(PP)) && void 0 !== JP ? JP : wS
+   return null !== (Qe = KR(ee)) && void 0 !== Qe ? Qe : aR
```

#### 221. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2566` → after: `L2566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2566) · [Before (L2566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2566)

```diff
-       if (!PP) return this.warnOnce("model", `${RP.name} on ${sP.name} is not a model material, so it is not drawn on WebGPU (adoptModelMaterial); further ones are not reported`), null;
+       if (!ee) return this.warnOnce("model", `${je.name} on ${ae.name} is not a model material, so it is not drawn on WebGPU (adoptModelMaterial); further ones are not reported`), null;
```

#### 222. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2598` → after: `L2598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2598) · [Before (L2598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2598)

```diff
-     return 0 === this.modelPackVariant ? null : null !== (JP = (0, aP.z)(PP, hP.g.name)) && void 0 !== JP && JP.active ? "placed" : PP.item ? "item" : PP.lifeform ? "lifeform" : PP.box ? "box" : null
+     return 0 === this.modelPackVariant ? null : null !== (Qe = (0, Fe.w)(ee, Ge.g.name)) && void 0 !== Qe && Qe.active ? "placed" : ee.item ? "item" : ee.lifeform ? "lifeform" : ee.box ? "box" : null
```

#### 223. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2602` → after: `L2602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2602) · [Before (L2602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2602)

```diff
-     return "thin" === JP ? null !== (fP = this.resources.TRP.get(PP)) && void 0 !== fP ? fP : null : "instanced" === JP && null !== (RP = null === (AP = PP._userInstancedBuffersStorage) || void 0 === AP ? void 0 : AP.interleavedKinds) && void 0 !== RP ? RP : null
+     return "thin" === Qe ? null !== (Me = this.resources.vje.get(ee)) && void 0 !== Me ? Me : null : "instanced" === Qe && null !== (je = null === (le = ee._userInstancedBuffersStorage) || void 0 === le ? void 0 : le.interleavedKinds) && void 0 !== je ? je : null
```

#### 224. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2612` → after: `L2612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2612) · [Before (L2612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2612)

```diff
-       for (; AP < this.view.lightCount && (PP[`LIGHT${AP}`] = !0, PP[`LITE_LIGHT${AP}_SLOT`] = AP, AP++, PP._needNormals = !0, AP !== JP););
+       for (; le < this.view.lightCount && (ee[`LIGHT${le}`] = !0, ee[`LITE_LIGHT${le}_SLOT`] = le, le++, ee._needNormals = !0, le !== Qe););
```

#### 225. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2614` → after: `L2614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2614) · [Before (L2614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2614)

```diff
-     for (let fP = AP; fP < 4; fP++) PP[`LIGHT${fP}`] = !1, PP[`LITE_LIGHT${fP}_SLOT`] = void 0
+     for (let Me = le; Me < 4; Me++) ee[`LIGHT${Me}`] = !1, ee[`LITE_LIGHT${Me}_SLOT`] = void 0
```

#### 226. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2624` → after: `L2624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2624) · [Before (L2624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2624)

```diff
-     lP ? (AP._needUVs = !0, AP.DIFFUSE = !0, lP.optimizeUVAllocation && (0, iP.A)(lP.matrix) ? (AP.DIFFUSEDIRECTUV = lP.uvSet + 1, AP[`MAINUV${lP.uvSet+1}`] = !0) : AP.DIFFUSEDIRECTUV = 0, lP.uvSet > 1 && this.warnOnce(`uvset:${RP.name}`, `${RP.name} samples UV set ${lP.uvSet+1}, … [truncated]
+     Ye ? (le._needUVs = !0, le.DIFFUSE = !0, Ye.optimizeUVAllocation && (0, te.I)(Ye.matrix) ? (le.DIFFUSEDIRECTUV = Ye.uvSet + 1, le[`MAINUV${Ye.uvSet+1}`] = !0) : le.DIFFUSEDIRECTUV = 0, Ye.uvSet > 1 && this.warnOnce(`uvset:${je.name}`, `${je.name} samples UV set ${Ye.uvSet+1}, … [truncated]
```

#### 227. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2627` → after: `L2627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2627) · [Before (L2627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2627)

```diff
-     AP.OPACITY = gS(wP, "OPACITY", AP), AP.OPACITYRGB = null !== wP && wP.getAlphaFromRGB, AP.EMISSIVE = gS(IP, "EMISSIVE", AP), (wP && wP.uvSet > 1 || IP && IP.uvSet > 1) && this.warnOnce(`uvset:${RP.name}`, `${RP.name} samples a UV set past 2, which is not supported`);
+     le.OPACITY = nR(re, "OPACITY", le), le.OPACITYRGB = null !== re && re.getAlphaFromRGB, le.EMISSIVE = nR(oe, "EMISSIVE", le), (re && re.uvSet > 1 || oe && oe.uvSet > 1) && this.warnOnce(`uvset:${je.name}`, `${je.name} samples a UV set past 2, which is not supported`);
```

#### 228. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2634` → after: `L2634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2634) · [Before (L2634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2634)

```diff
-     AP.REFLECTION = jP, AP.REFLECTIONMAP_3D = jP, AP.REFLECTIONMAP_SKYBOX = jP, AP.REFLECTIONMAP_OPPOSITEZ = jP && (PP.useRightHandedSystem ? !gP.invertZ : gP.invertZ), AP.ROUGHNESS = jP && RP.roughness > 0, AP.REFLECTIONOVERALPHA = jP && RP.useReflectionOverAlpha, AP.LITE_REFLEC … [truncated]
+     le.REFLECTION = ie, le.REFLECTIONMAP_3D = ie, le.REFLECTIONMAP_SKYBOX = ie, le.REFLECTIONMAP_OPPOSITEZ = ie && (ee.useRightHandedSystem ? !Ke.invertZ : Ke.invertZ), le.ROUGHNESS = ie && je.roughness > 0, le.REFLECTIONOVERALPHA = ie && je.useReflectionOverAlpha, le.LITE_REFLEC … [truncated]
```

#### 229. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2639` → after: `L2639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2639) · [Before (L2639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2639)

```diff
-     AP.ALPHATEST = (0, aP.Y)(RP, vP, yP), AP.ALPHAFROMDIFFUSE = (0, aP.nb)(RP), AP.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== RP.transparencyMode, AP.ALPHABLEND = null === RP.transparencyMode || (0, aP.X)(RP, vP, yP), AP.PREMULTIPLYALPHA = 7 === RP.alphaMode || 8 === RP.alpha … [truncated]
+     le.ALPHATEST = (0, Fe._)(je, Ae, we), le.ALPHAFROMDIFFUSE = (0, Fe.mb)(je), le.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== je.transparencyMode, le.ALPHABLEND = null === je.transparencyMode || (0, Fe.Z)(je, Ae, we), le.PREMULTIPLYALPHA = 7 === je.alphaMode || 8 === je.alpha … [truncated]
```

#### 230. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2661` → after: `L2661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2661) · [Before (L2661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2661)

```diff
-     const ZP = PP.Ky();
+     const ce = ee.Dw();
```

#### 231. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2686` → after: `L2686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2686) · [Before (L2686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2686)

```diff
-       if (yP) HS(null === (fP = (sP = (0, XJ.g)(jP)).getCustomCode) || void 0 === fP ? void 0 : fP.call(sP, vP, "vertex", DP.d.WGSL), RP), HS(null === (SP = (GP = (0, XJ.g)(jP)).getCustomCode) || void 0 === SP ? void 0 : SP.call(GP, vP, "fragment", DP.d.WGSL), AP)
+       if (we) fR(null === (Me = (ae = (0, UQ.g)(ie)).getCustomCode) || void 0 === Me ? void 0 : Me.call(ae, Ae, "vertex", Se.c.WGSL), je), fR(null === (Re = (ne = (0, UQ.g)(ie)).getCustomCode) || void 0 === Re ? void 0 : Re.call(ne, Ae, "fragment", Se.c.WGSL), le)
```

#### 232. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2695-L2696` → after: `L2695-L2696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2695-L2696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2695-L2696) · [Before (L2695-L2696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2695-L2696)

```diff
-       const PP = null === (wP = (IP = (0, XJ.g)(jP)).getUniforms) || void 0 === wP ? void 0 : wP.call(IP, vP, DP.d.WGSL);
-       for (const JP of null !== (gP = null === PP || void 0 === PP ? void 0 : PP.ubo) && void 0 !== gP ? gP : []) {
+       const ee = null === (re = (oe = (0, UQ.g)(ie)).getUniforms) || void 0 === re ? void 0 : re.call(oe, Ae, Se.c.WGSL);
+       for (const Qe of null !== (Ke = null === ee || void 0 === ee ? void 0 : ee.ubo) && void 0 !== Ke ? Ke : []) {
```

#### 233. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2706` → after: `L2706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2706) · [Before (L2706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2706)

```diff
-   }(PP, JP), `${RP}#${PP.codeKey}`
+   }(ee, Qe), `${je}#${ee.codeKey}`
```

#### 234. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2730` → after: `L2730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2730) · [Before (L2730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2730)

```diff
-       SP = null !== (fP = PP.sideOrientation) && void 0 !== fP ? fP : JP.sideOrientation;
+       Re = null !== (Me = ee.sideOrientation) && void 0 !== Me ? Me : Qe.sideOrientation;
```

#### 235. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2741` → after: `L2741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2741) · [Before (L2741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2741)

```diff
-     return AP && AP.alphaMode === lP && AP.depthWrite === wP && AP.depthFunction === jP && AP.cullMode === IP && AP.frontFace === gP && AP.zOffset === vP && AP.zOffsetUnits === yP && AP.colourWrite === zP && AP.topology === sP ? AP : this.stateFor(lP, wP, jP, IP, gP, vP, yP, zP,  … [truncated]
+     return le && le.alphaMode === Ye && le.depthWrite === re && le.depthFunction === ie && le.cullMode === oe && le.frontFace === Ke && le.zOffset === Ae && le.zOffsetUnits === we && le.colourWrite === fe && le.topology === ae ? le : this.stateFor(Ye, re, ie, oe, Ke, Ae, we, fe,  … [truncated]
```

#### 236. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2744` → after: `L2744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2744) · [Before (L2744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2744)

```diff
-     const wP = `${PP}|${JP}|${RP}|${AP}|${fP}|${sP}|${SP}|${GP}|${lP}`;
+     const re = `${ee}|${Qe}|${je}|${le}|${Me}|${ae}|${Re}|${ne}|${Ye}`;
```

#### 237. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2749` → after: `L2749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2749) · [Before (L2749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2749)

```diff
-       PP && !jP && this.warnOnce(`alpha:${PP}`, `alpha mode ${PP} is not supported`), IP = {
+       ee && !ie && this.warnOnce(`alpha:${ee}`, `alpha mode ${ee} is not supported`), oe = {
```

#### 238. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2758` → after: `L2758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2758) · [Before (L2758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2758)

```diff
-         depthCompare: RP && null !== (gP = ZS.get(RP)) && void 0 !== gP ? gP : null,
+         depthCompare: je && null !== (Ke = NR.get(je)) && void 0 !== Ke ? Ke : null,
```

#### 239. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2769` → after: `L2769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2769) · [Before (L2769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2769)

```diff
- var DS = RP(41250);
+ var mR = je(41199);
```

#### 240. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2829` → after: `L2829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2829) · [Before (L2829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2829)

```diff
-   fAP(PP, JP) {
+   Zje(ee, Qe) {
```

#### 241. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2864` → after: `L2864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2864) · [Before (L2864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2864)

```diff
-     AP = DS.j,
+     le = mR.g,
```

#### 242. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2869-L2870` → after: `L2869-L2870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2869-L2870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2869-L2870) · [Before (L2869-L2870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2869-L2870)

```diff
-       sP = SP * DS.d;
-     JP[PP] = fP[sP + AP.vector], JP[PP + 1] = fP[sP + AP.vector + 1], JP[PP + 2] = fP[sP + AP.vector + 2], JP[PP + 3] = fP[sP + AP.kind] === DS.h.directional ? 1 : 0, JP[PP + 4] = fP[sP + AP.diffuse], JP[PP + 5] = fP[sP + AP.diffuse + 1], JP[PP + 6] = fP[sP + AP.diffuse + 2], JP[ … [truncated]
+       ae = Re * mR.b;
+     Qe[ee] = Me[ae + le.vector], Qe[ee + 1] = Me[ae + le.vector + 1], Qe[ee + 2] = Me[ae + le.vector + 2], Qe[ee + 3] = Me[ae + le.kind] === mR.e.directional ? 1 : 0, Qe[ee + 4] = Me[ae + le.diffuse], Qe[ee + 5] = Me[ae + le.diffuse + 1], Qe[ee + 6] = Me[ae + le.diffuse + 2], Qe[ … [truncated]
```

#### 243. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2898` → after: `L2898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2898) · [Before (L2898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2898)

```diff
-     const gP = PP.Ky();
+     const Ke = ee.Dw();
```

#### 244. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2919` → after: `L2919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2919) · [Before (L2919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2919)

```diff
-     fP = PP => 4 === RP ? `${PP}x4` : 2 === RP ? `${PP}x2` : null;
+     Me = ee => 4 === je ? `${ee}x4` : 2 === je ? `${ee}x2` : null;
```

#### 245. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2921` → after: `L2921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2921) · [Before (L2921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2921)

```diff
-     if (5126 === PP.type) return 1 === RP ? "float32" : RP >= 2 && RP <= 4 ? `float32x${RP}` : null;
+     if (5126 === ee.type) return 1 === je ? "float32" : je >= 2 && je <= 4 ? `float32x${je}` : null;
```

#### 246. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2939` → after: `L2939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2939) · [Before (L2939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2939)

```diff
-       return 1 === RP ? `${sP}32` : RP <= 4 ? `${sP}32x${RP}` : null;
+       return 1 === je ? `${ae}32` : je <= 4 ? `${ae}32x${je}` : null;
```

#### 247. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2942` → after: `L2942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2942) · [Before (L2942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2942)

```diff
-       return fP(`${sP}8`);
+       return Me(`${ae}8`);
```

#### 248. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2945` → after: `L2945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2945) · [Before (L2945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2945)

```diff
-       return fP(`${sP}16`)
+       return Me(`${ae}16`)
```

#### 249. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2953` → after: `L2953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2953) · [Before (L2953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2953)

```diff
-   return RP ? Number(RP[1]) / 8 * Number(null !== (JP = RP[2]) && void 0 !== JP ? JP : 1) : 4
+   return je ? Number(je[1]) / 8 * Number(null !== (Qe = je[2]) && void 0 !== Qe ? Qe : 1) : 4
```

#### 250. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2991` → after: `L2991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L2991) · [Before (L2991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L2991)

```diff
-       if (!wP) return this.warnOnce(`format:${JP}:${RP.name}`, `${JP}'s ${RP.name} (type ${GP.type}, size ${GP.getSize()}) has no WebGPU vertex format`), null;
+       if (!re) return this.warnOnce(`format:${Qe}:${je.name}`, `${Qe}'s ${je.name} (type ${ne.type}, size ${ne.getSize()}) has no WebGPU vertex format`), null;
```

#### 251. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3012` → after: `L3012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3012) · [Before (L3012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3012)

```diff
-     if (fP.length > this.limits.maxVertexBuffers) return this.warnOnce(`slots:${JP}`, `${JP} needs ${fP.length} vertex buffers`), null;
+     if (Me.length > this.limits.maxVertexBuffers) return this.warnOnce(`slots:${Qe}`, `${Qe} needs ${Me.length} vertex buffers`), null;
```

#### 252. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3015-L3016` → after: `L3015-L3016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3015-L3016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3015-L3016) · [Before (L3015-L3016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3015-L3016)

```diff
-       GP += `${IP.stride}${"instance"===IP.step?"i":"v"}`;
-       for (const PP of IP.attributes) GP += `,${PP.shaderLocation}:${PP.offset}:${PP.format}`;
+       ne += `${oe.stride}${"instance"===oe.step?"i":"v"}`;
+       for (const ee of oe.attributes) ne += `,${ee.shaderLocation}:${ee.offset}:${ee.format}`;
```

#### 253. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3040` → after: `L3040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3040) · [Before (L3040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3040)

```diff
-       hK: wP,
+       mI: re,
```

#### 254. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3065-L3067` → after: `L3065-L3067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3065-L3067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3065-L3067) · [Before (L3065-L3067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3065-L3067)

```diff
- var XS = RP(40965);
- const oS = new XS.Cy,
-   NS = new XS.Cy,
+ var BR = je(40907);
+ const zR = new BR.Qf,
+   LR = new BR.Qf,
```

#### 255. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3082` → after: `L3082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3082) · [Before (L3082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3082)

```diff
-   const sP = null !== (AP = qS.get(JP)) && void 0 !== AP ? AP : 0;
+   const ae = null !== (le = JR.get(Qe)) && void 0 !== le ? le : 0;
```

#### 256. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3089` → after: `L3089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3089) · [Before (L3089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3089)

```diff
-     oS.set(JP.distance * Math.cos(RP) * Math.cos(PP), JP.distance * Math.sin(-PP), JP.distance * Math.sin(RP) * Math.cos(PP)), XS.Quaternion.FromUnitVectorsToRef(XS.Cy.UpReadOnly, NS.set(JP.up[0], JP.up[1], JP.up[2]), cS), oS.rotateByQuaternionToRef(cS, oS)
+     zR.set(Qe.distance * Math.cos(je) * Math.cos(ee), Qe.distance * Math.sin(-ee), Qe.distance * Math.sin(je) * Math.cos(ee)), BR.Quaternion.FromUnitVectorsToRef(BR.Qf.UpReadOnly, LR.set(Qe.up[0], Qe.up[1], Qe.up[2]), TR), zR.rotateByQuaternionToRef(TR, zR)
```

#### 257. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3100` → after: `L3100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3100) · [Before (L3100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3100)

```diff
-   const fP = JP.csP;
+   const Me = Qe.Fae;
```

#### 258. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3140` → after: `L3140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3140) · [Before (L3140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3140)

```diff
-   } = oJ.u, RP = GPUShaderStage.FRAGMENT;
+   } = qQ.y, je = GPUShaderStage.FRAGMENT;
```

#### 259. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3163` → after: `L3163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3163) · [Before (L3163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3163)

```diff
-   } = oJ.u;
+   } = qQ.y;
```

#### 260. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3172` → after: `L3172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3172) · [Before (L3172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3172)

```diff
- const VS = [...new Set((null !== (QS = bs().match(/\bsky\.\w+/g)) && void 0 !== QS ? QS : []).map((PP => PP.slice(4))))].map((PP => as.slots.get(PP)));
+ const XR = [...new Set((null !== (HR = Oa().match(/\bsky\.\w+/g)) && void 0 !== HR ? HR : []).map((ee => ee.slice(4))))].map((ee => va.slots.get(ee)));
```

#### 261. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3175` → after: `L3175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3175) · [Before (L3175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3175)

```diff
-     this.device = PP, this.handle = {}, this.drawn = new Float32Array(as.floats).fill(Number.NaN), this.target = void 0, this.layout = void 0, this.groups = new WeakMap, this.pipeline = null, this.building = !1, this.pending = null;
+     this.device = ee, this.handle = {}, this.drawn = new Float32Array(va.floats).fill(Number.NaN), this.target = void 0, this.layout = void 0, this.groups = new WeakMap, this.pipeline = null, this.building = !1, this.pending = null;
```

#### 262. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3265-L3266` → after: `L3265-L3266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3265-L3266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3265-L3266) · [Before (L3265-L3266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3265-L3266)

```diff
- var uS = RP(41427),
-   PG = RP(41282);
+ var ER = je(41369),
+   VR = je(41238);
```

#### 263. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3368-L3369` → after: `L3368-L3369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3368-L3369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3368-L3369) · [Before (L3368-L3369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3368-L3369)

```diff
-     this.geometry = (0, PG.n)(function() {
-       const PP = (0, uS.h)({
+     this.geometry = (0, VR.h)(function() {
+       const ee = (0, ER.k)({
```

#### 264. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3413` → after: `L3413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3413) · [Before (L3413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3413)

```diff
-     return sP && lG(this.cone, RP.projectionMatrix, RP.worldMatrix, RP.renderWidth, RP.renderHeight) ? sP : null
+     return ae && an(this.cone, je.projectionMatrix, je.worldMatrix, je.renderWidth, je.renderHeight) ? ae : null
```

#### 265. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3437` → after: `L3437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3437) · [Before (L3437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3437)

```diff
-     for (const GP of PP) GP === fP ? this.list.push(sP, SP) : this.list.push(GP === PP[0] ? JP : GP === RP ? AP : GP);
+     for (const ne of ee) ne === Me ? this.list.push(ae, Re) : this.list.push(ne === ee[0] ? Qe : ne === je ? le : ne);
```

#### 266. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3456` → after: `L3456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3456) · [Before (L3456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3456)

```diff
-         for (let AP = 0; AP < RP.length; AP += 4) RP[AP + 2] > 0 && RP[AP + 3] > 0 && (PP.setScissorRect(RP[AP], RP[AP + 1], RP[AP + 2], RP[AP + 3]), sP[0] = AP < 16 ? lP : GP, SP += JP(sP));
+         for (let le = 0; le < je.length; le += 4) je[le + 2] > 0 && je[le + 3] > 0 && (ee.setScissorRect(je[le], je[le + 1], je[le + 2], je[le + 3]), ae[0] = le < 16 ? Ye : ne, Re += Qe(ae));
```

#### 267. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3480` → after: `L3480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3480) · [Before (L3480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3480)

```diff
-         return !!PP && JR.c.some((JP => {
+         return !!ee && Qj.e.some((Qe => {
```

#### 268. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3482` → after: `L3482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3482) · [Before (L3482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3482)

```diff
-           return !(null === (RP = (0, NJ.i)(PP.defineFor(JP))) || void 0 === RP || !RP.sky)
+           return !(null === (je = (0, JQ.g)(ee.defineFor(Qe))) || void 0 === je || !je.sky)
```

#### 269. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3489` → after: `L3489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3489) · [Before (L3489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3489)

```diff
-     !JP && RP && (GP = this.resources.boundTexture(RP), GP && (sP.updateMatrixFloats("cubeMatrix", RP.matrix), sP.updateFloat("cubeLevel", RP.level), sP.updateFloat("cubeOppositeZ", RP.invertZ ? 1 : 0), sP.updateFloat("cubeLuminance", "cube" === RP.source.kind && RP.source.lumina … [truncated]
+     !Qe && je && (ne = this.resources.boundTexture(je), ne && (ae.updateMatrixFloats("cubeMatrix", je.matrix), ae.updateFloat("cubeLevel", je.level), ae.updateFloat("cubeOppositeZ", je.invertZ ? 1 : 0), ae.updateFloat("cubeLuminance", "cube" === je.source.kind && je.source.lumina … [truncated]
```

#### 270. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3493-L3494` → after: `L3493-L3494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3493-L3494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3493-L3494) · [Before (L3493-L3494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3493-L3494)

```diff
-     const JP = oJ.u,
-       RP = null !== (PP = this.cube) && void 0 !== PP ? PP : this.standInCube();
+     const Qe = qQ.y,
+       je = null !== (ee = this.cube) && void 0 !== ee ? ee : this.standInCube();
```

#### 271. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3540` → after: `L3540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3540) · [Before (L3540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3540)

```diff
- var HG = RP(42807);
+ var mn = je(42746);
```

#### 272. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3553` → after: `L3553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3553) · [Before (L3553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3553)

```diff
-     const RP = oJ.n,
+     const je = qQ.v,
```

#### 273. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3563` → after: `L3563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3563) · [Before (L3563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3563)

```diff
-     }, (0, oJ.I)(), {
+     }, (0, qQ.M)(), {
```

#### 274. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3589` → after: `L3589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3589) · [Before (L3589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3589)

```diff
-       [fP, sP] = "tile" === JP ? ["sky-cells", "r32float"] : ["sky-cell-reach", HG.k.reach.format];
+       [Me, ae] = "tile" === Qe ? ["sky-cells", "r32float"] : ["sky-cell-reach", mn.i.reach.format];
```

#### 275. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3592` → after: `L3592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3592) · [Before (L3592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3592)

```diff
-       size: [HG.k.size, HG.k.size],
+       size: [mn.i.size, mn.i.size],
```

#### 276. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3609` → after: `L3609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3609) · [Before (L3609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3609)

```diff
-   return `${PP.depth?"-depth":""}${PP.sunShadow?"-shadow":""}${PP.shadowMask?"-mask":""}${PP.sky?"-sky":""}${PP.noise?"-noise":""}${PP.cells?"-cells":""}${"reach"===PP.cells?"-reach":""}`
+   return `${ee.depth?"-depth":""}${ee.sunShadow?"-shadow":""}${ee.shadowMask?"-mask":""}${ee.sky?"-sky":""}${ee.noise?"-noise":""}${ee.cells?"-cells":""}${"reach"===ee.cells?"-reach":""}`
```

#### 277. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3614` → after: `L3614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3614) · [Before (L3614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3614)

```diff
-   return `${PP.depth||JP&&PP.shadowMask?"terrain-":""}shader-pack-inputs${WG(PP)}`
+   return `${ee.depth||Qe&&ee.shadowMask?"terrain-":""}shader-pack-inputs${tn(ee)}`
```

#### 278. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3624` → after: `L3624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3624) · [Before (L3624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3624)

```diff
-       binding: oJ.b,
+       binding: qQ.c,
```

#### 279. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3628` → after: `L3628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3628) · [Before (L3628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3628)

```diff
-         minBindingSize: oJ.f
+         minBindingSize: qQ.i
```

#### 280. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3631` → after: `L3631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3631) · [Before (L3631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3631)

```diff
-       binding: oJ.z,
+       binding: qQ.E,
```

#### 281. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3638` → after: `L3638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3638) · [Before (L3638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3638)

```diff
-         binding: oJ.q,
+         binding: qQ.x,
```

#### 282. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3645` → after: `L3645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3645) · [Before (L3645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3645)

```diff
-           JP = oJ.w;
+           Qe = qQ.A;
```

#### 283. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3653` → after: `L3653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3653) · [Before (L3653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3653)

```diff
-           binding: JP.uj,
+           binding: Qe.wA,
```

#### 284. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3691` → after: `L3691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3691) · [Before (L3691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3691)

```diff
-         binding: oJ.x,
+         binding: qQ.C,
```

#### 285. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3698` → after: `L3698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3698) · [Before (L3698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3698)

```diff
-           JP = oJ.u;
+           Qe = qQ.y;
```

#### 286. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3723` → after: `L3723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3723) · [Before (L3723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3723)

```diff
-           binding: oJ.l.texture,
+           binding: qQ.r.texture,
```

#### 287. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3729` → after: `L3729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3729) · [Before (L3729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3729)

```diff
-           binding: oJ.l.sampler,
+           binding: qQ.r.sampler,
```

#### 288. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3738` → after: `L3738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3738) · [Before (L3738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3738)

```diff
-         binding: HG.k.texture,
+         binding: mn.i.texture,
```

#### 289. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3744` → after: `L3744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3744) · [Before (L3744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3744)

```diff
-         binding: HG.k.reach.texture,
+         binding: mn.i.reach.texture,
```

#### 290. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3765` → after: `L3765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3765) · [Before (L3765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3765)

```diff
-   const RP = (0, NJ.i)(PP);
+   const je = (0, JQ.g)(ee);
```

#### 291. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3771` → after: `L3771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3771) · [Before (L3771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3771)

```diff
-   return !(null === (JP = (0, NJ.i)(PP)) || void 0 === JP || !JP.sky)
+   return !(null === (Qe = (0, JQ.g)(ee)) || void 0 === Qe || !Qe.sky)
```

#### 292. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3776` → after: `L3776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3776) · [Before (L3776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3776)

```diff
-   return !(null === (JP = (0, NJ.i)(PP)) || void 0 === JP || !JP.noise)
+   return !(null === (Qe = (0, JQ.g)(ee)) || void 0 === Qe || !Qe.noise)
```

#### 293. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3780` → after: `L3780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3780) · [Before (L3780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3780)

```diff
-   const JP = (0, NJ.i)(PP);
+   const Qe = (0, JQ.g)(ee);
```

#### 294. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3801` → after: `L3801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3801) · [Before (L3801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3801)

```diff
-     this.device = PP, this.sunShadow = RP, this.sky = AP, this.bindGroup = void 0, this.buffer = void 0, this.textures = void 0, this.data = new ArrayBuffer(oJ.f), this.partsBindGroups = [], this.depthView = null, this.maskView = null, this.skyVersion = -1, this.buffer = PP.creat … [truncated]
+     this.device = ee, this.sunShadow = je, this.sky = le, this.bindGroup = void 0, this.buffer = void 0, this.textures = void 0, this.data = new ArrayBuffer(qQ.i), this.partsBindGroups = [], this.depthView = null, this.maskView = null, this.skyVersion = -1, this.buffer = ee.creat … [truncated]
```

#### 295. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3803` → after: `L3803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3803) · [Before (L3803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3803)

```diff
-       size: oJ.f,
+       size: qQ.i,
```

#### 296. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3806` → after: `L3806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3806) · [Before (L3806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3806)

```diff
-     const fP = (0, oJ.C)(JP);
+     const Me = (0, qQ.F)(Qe);
```

#### 297. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3819` → after: `L3819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3819) · [Before (L3819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3819)

```diff
-       binding: oJ.b,
+       binding: qQ.c,
```

#### 298. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3824` → after: `L3824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3824) · [Before (L3824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3824)

```diff
-       binding: oJ.z,
+       binding: qQ.E,
```

#### 299. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3831` → after: `L3831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3831) · [Before (L3831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3831)

```diff
-     (0, oJ.J)(this.data, {
+     (0, qQ.N)(this.data, {
```

#### 300. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3865` → after: `L3865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3865) · [Before (L3865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3865)

```diff
-           binding: oJ.q,
+           binding: qQ.x,
```

#### 301. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3868` → after: `L3868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3868) · [Before (L3868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3868)

```diff
-           binding: oJ.x,
+           binding: qQ.C,
```

#### 302. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3876` → after: `L3876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3876) · [Before (L3876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3876)

```diff
-           binding: oJ.l.texture,
+           binding: qQ.r.texture,
```

#### 303. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3879` → after: `L3879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3879) · [Before (L3879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3879)

```diff
-           binding: oJ.l.sampler,
+           binding: qQ.r.sampler,
```

#### 304. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3884` → after: `L3884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3884) · [Before (L3884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3884)

```diff
-         binding: HG.k.texture,
+         binding: mn.i.texture,
```

#### 305. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3887` → after: `L3887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3887) · [Before (L3887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3887)

```diff
-         binding: HG.k.reach.texture,
+         binding: mn.i.reach.texture,
```

#### 306. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3909` → after: `L3909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3909) · [Before (L3909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3909)

```diff
-     PP.setBindGroup(oJ.e, this.bindGroupFor(JP, RP, AP, fP, sP, SP))
+     ee.setBindGroup(qQ.f, this.bindGroupFor(Qe, je, le, Me, ae, Re))
```

#### 307. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3928` → after: `L3928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3928) · [Before (L3928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3928)

```diff
-     return RP && !RP.failed ? RP : this.plainEarthSky(!1)
+     return je && !je.failed ? je : this.plainEarthSky(!1)
```

#### 308. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3956` → after: `L3956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3956) · [Before (L3956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3956)

```diff
-       }(RP) ? RP : null;
+       }(je) ? je : null;
```

#### 309. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3966` → after: `L3966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3966) · [Before (L3966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3966)

```diff
-         return fP.reflectionTexture.level * JP * fP.alpha * (null !== (RP = null === (AP = PP.unit) || void 0 === AP ? void 0 : AP.owner.visibility) && void 0 !== RP ? RP : 1)
+         return Me.reflectionTexture.level * Qe * Me.alpha * (null !== (je = null === (le = ee.unit) || void 0 === le ? void 0 : le.owner.visibility) && void 0 !== je ? je : 1)
```

#### 310. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3986` → after: `L3986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3986) · [Before (L3986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3986)

```diff
-     lP && (lP.slotOffset = SP.slotOffset = GP.slotOffset, lP.whileCompiling = GP, lP.needs = SP, SP.whileCompiling = JP, SP.needs = lP, this.meshes.lists.skyDraws[0] = SP), this.meshes.lists.skyDraws.unshift(lP || GP), fP && this.pushSkyBodyCover(PP, AP, lP ? SP : null, RP)
+     Ye && (Ye.slotOffset = Re.slotOffset = ne.slotOffset, Ye.whileCompiling = ne, Ye.needs = Re, Re.whileCompiling = Qe, Re.needs = Ye, this.meshes.lists.skyDraws[0] = Re), this.meshes.lists.skyDraws.unshift(Ye || ne), Me && this.pushSkyBodyCover(ee, le, Ye ? Re : null, je)
```

#### 311. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3991` → after: `L3991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3991) · [Before (L3991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3991)

```diff
-       SP = fP.pv(sP, this.meshes.meshSlots.data, this.meshes.view),
+       Re = Me.UA(ae, this.meshes.meshSlots.data, this.meshes.view),
```

#### 312. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L3998` → after: `L3998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R3998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L3998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L3998) · [Before (L3998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L3998)

```diff
-           fP.warm(RP ? sP : [sP[0], sP[2], sP[3]]), this.warmCoverGate(PP, JP, RP)
+           Me.warm(je ? ae : [ae[0], ae[2], ae[3]]), this.warmCoverGate(ee, Qe, je)
```

#### 313. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4036` → after: `L4036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4036) · [Before (L4036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4036)

```diff
-       const JP = this.meshes.programOnce(`${PP.key}-cover`, `${PP.key}-cover`, PP.packParts, "the sky's cover of the sun and moon", (() => JS(this.skyPackVariant, {
+       const Qe = this.meshes.programOnce(`${ee.key}-cover`, `${ee.key}-cover`, ee.packParts, "the sky's cover of the sun and moon", (() => ua(this.skyPackVariant, {
```

#### 314. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4064` → after: `L4064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4064) · [Before (L4064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4064)

```diff
-       SP = sP.frame !== this.meshes.frame && this.meshes.modelUniforms.refreshModelUniforms(PP.unit.owner.YM(), sP, fP, this.meshes.view),
+       Re = ae.frame !== this.meshes.frame && this.meshes.modelUniforms.refreshModelUniforms(ee.unit.owner.yE(), ae, Me, this.meshes.view),
```

#### 315. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4076` → after: `L4076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4076) · [Before (L4076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4076)

```diff
-           key: `${PP.key}|cover-body1`,
+           key: `${ee.key}|cover-body1`,
```

#### 316. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4081` → after: `L4081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4081) · [Before (L4081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4081)

```diff
-           key: `${PP.key}|cover-body2`,
+           key: `${ee.key}|cover-body2`,
```

#### 317. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4087` → after: `L4087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4087) · [Before (L4087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4087)

```diff
-           key: `${PP.key}|cover-night`,
+           key: `${ee.key}|cover-night`,
```

#### 318. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4120` → after: `L4120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4120) · [Before (L4120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4120)

```diff
-         } = PP === this.earthSkyStarsOnly ? AS : pG;
+         } = ee === this.earthSkyStarsOnly ? Da : fn;
```

#### 319. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4123` → after: `L4123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4123) · [Before (L4123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4123)

```diff
-           key: `${lP.key}|stars`,
+           key: `${Ye.key}|stars`,
```

#### 320. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4129` → after: `L4129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4129) · [Before (L4129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4129)

```diff
-         key: `${lP.key}|open`,
+         key: `${Ye.key}|open`,
```

#### 321. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4172` → after: `L4172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4172) · [Before (L4172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4172)

```diff
-       } = HG.k.bindings,
+       } = mn.i.bindings,
```

#### 322. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4182` → after: `L4182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4182) · [Before (L4182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4182)

```diff
-         binding: oJ.b,
+         binding: qQ.c,
```

#### 323. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4188` → after: `L4188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4188) · [Before (L4188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4188)

```diff
-         binding: oJ.l.texture,
+         binding: qQ.r.texture,
```

#### 324. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4194` → after: `L4194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4194) · [Before (L4194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4194)

```diff
-         binding: oJ.l.sampler,
+         binding: qQ.r.sampler,
```

#### 325. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4207` → after: `L4207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4207) · [Before (L4207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4207)

```diff
-         size: oJ.f,
+         size: qQ.i,
```

#### 326. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4229` → after: `L4229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4229) · [Before (L4229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4229)

```diff
-           binding: oJ.b,
+           binding: qQ.c,
```

#### 327. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4234` → after: `L4234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4234) · [Before (L4234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4234)

```diff
-           binding: oJ.l.texture,
+           binding: qQ.r.texture,
```

#### 328. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4237` → after: `L4237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4237) · [Before (L4237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4237)

```diff
-           binding: oJ.l.sampler,
+           binding: qQ.r.sampler,
```

#### 329. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4245` → after: `L4245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4245) · [Before (L4245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4245)

```diff
-     const AP = null !== (JP = null === PP || void 0 === PP ? void 0 : PP.skyCellsCodeId()) && void 0 !== JP ? JP : 0;
+     const le = null !== (Qe = null === ee || void 0 === ee ? void 0 : ee.skyCellsCodeId()) && void 0 !== Qe ? Qe : 0;
```

#### 330. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4274` → after: `L4274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4274) · [Before (L4274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4274)

```diff
-     PP && (SP.setPipeline(PP), SP.setBindGroup(0, RP), SP.setBindGroup(1, AP), SP.setBindGroup(2, AP), SP.setBindGroup(oJ.e, fP), SP.dispatchWorkgroups(HG.k.workgroups, HG.k.workgroups), this.tile = this.codeId);
+     ee && (Re.setPipeline(ee), Re.setBindGroup(0, je), Re.setBindGroup(1, le), Re.setBindGroup(2, le), Re.setBindGroup(qQ.f, Me), Re.dispatchWorkgroups(mn.i.workgroups, mn.i.workgroups), this.tile = this.codeId);
```

#### 331. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4276` → after: `L4276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4276) · [Before (L4276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4276)

```diff
-     GP && (SP.setPipeline(GP), SP.setBindGroup(0, this.reach.group), SP.dispatchWorkgroups(HG.k.reach.workgroups, HG.k.reach.workgroups), this.reached = this.tile), SP.end(), this.device.queue.submit([sP.finish()])
+     ne && (Re.setPipeline(ne), Re.setBindGroup(0, this.reach.group), Re.dispatchWorkgroups(mn.i.reach.workgroups, mn.i.reach.workgroups), this.reached = this.tile), Re.end(), this.device.queue.submit([ae.finish()])
```

#### 332. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4279` → after: `L4279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4279) · [Before (L4279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4279)

```diff
-     const JP = (0, NJ.i)(PP).code,
+     const Qe = (0, JQ.g)(ee).code,
```

#### 333. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4282` → after: `L4282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4282) · [Before (L4282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4282)

```diff
-         code: (0, oJ.F)() + JP + HG.e
+         code: (0, qQ.J)() + Qe + mn.d
```

#### 334. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4284` → after: `L4284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4284) · [Before (L4284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4284)

```diff
-       AP = HG.k.entries.bake;
+       le = mn.i.entries.bake;
```

#### 335. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4286` → after: `L4286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4286) · [Before (L4286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4286)

```diff
-       label: `${dG}-${AP}`,
+       label: `${Hn}-${le}`,
```

#### 336. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4302` → after: `L4302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4302) · [Before (L4302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4302)

```diff
-     } = HG.k.reach, RP = GPUShaderStage.COMPUTE, AP = BG(this.device, [{
+     } = mn.i.reach, je = GPUShaderStage.COMPUTE, le = bn(this.device, [{
```

#### 337. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4313` → after: `L4313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4313) · [Before (L4313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4313)

```diff
-         format: HG.k.reach.format
+         format: mn.i.reach.format
```

#### 338. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4330` → after: `L4330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4330) · [Before (L4330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4330)

```diff
-       label: `${dG}-reach`,
+       label: `${Hn}-reach`,
```

#### 339. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4333` → after: `L4333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4333) · [Before (L4333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4333)

```diff
-       label: `${dG}-reach`,
+       label: `${Hn}-reach`,
```

#### 340. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4337` → after: `L4337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4337) · [Before (L4337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4337)

```diff
-       label: `${dG}-${JP}`,
+       label: `${Hn}-${Qe}`,
```

#### 341. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4346` → after: `L4346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4346) · [Before (L4346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4346)

```diff
-       sP.failed = !0, console.error("Lite: the sky cell reach pass failed to build, so the reach holds 0s, which skips nothing", PP), IJ(this.device, "mesh", `${dG}-reach`, PP)
+       ae.failed = !0, console.error("Lite: the sky cell reach pass failed to build, so the reach holds 0s, which skips nothing", ee), oQ(this.device, "mesh", `${Hn}-reach`, ee)
```

#### 342. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4405` → after: `L4405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4405) · [Before (L4405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4405)

```diff
-   return PP.gpu[iP.c.lite] ??= PP.materials.map(((JP, RP) => ({
+   return ee.gpu[te.g.lite] ??= ee.materials.map(((Qe, je) => ({
```

#### 343. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4414` → after: `L4414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4414) · [Before (L4414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4414)

```diff
-   return null !== (JP = null !== (RP = null === (AP = PP.parts.materials[PP.range]) || void 0 === AP ? void 0 : AP.mirror) && void 0 !== RP ? RP : PP.owner.material) && void 0 !== JP ? JP : null
+   return null !== (Qe = null !== (je = null === (le = ee.parts.materials[ee.range]) || void 0 === le ? void 0 : le.mirror) && void 0 !== je ? je : ee.owner.material) && void 0 !== Qe ? Qe : null
```

#### 344. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4429` → after: `L4429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4429) · [Before (L4429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4429)

```diff
-     return this.model.nodes.dg
+     return this.model.nodes.dK
```

#### 345. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4458` → after: `L4458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4458) · [Before (L4458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4458)

```diff
-       RP && !RP.isBlocked && RP.isEnabled() && !RP.rg.hasAZeroComponent && sP.selects(PP, JP.frustum) && (this.activate(RP, PP), this.selectedCount++)
+       je && !je.isBlocked && je.isEnabled() && !je.JK.hasAZeroComponent && ae.selects(ee, Qe.frustum) && (this.activate(je, ee), this.selectedCount++)
```

#### 346. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4479` → after: `L4479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4479) · [Before (L4479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4479)

```diff
-     if (!PP.jU) {
+     if (!ee.OE) {
```

#### 347. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4481` → after: `L4481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4481) · [Before (L4481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4481)

```diff
-       if (RP.EIP) {
+       if (je.Goe) {
```

#### 348. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4488-L4489` → after: `L4488-L4489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4488-L4489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4488-L4489) · [Before (L4488-L4489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4488-L4489)

```diff
-       AP = RP.uIP;
-     if (AP._getWorldMatrixDeterminant() >= 0 !== RP._getWorldMatrixDeterminant() >= 0) return void this.warnOnce(`mirrored:${AP.name}`, `A mirrored InstancedMesh of ${AP.name} is not drawn yet`);
+       le = je.Foe;
+     if (le._getWorldMatrixDeterminant() >= 0 !== je._getWorldMatrixDeterminant() >= 0) return void this.warnOnce(`mirrored:${le.name}`, `A mirrored InstancedMesh of ${le.name} is not drawn yet`);
```

#### 349. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4547` → after: `L4547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4547) · [Before (L4547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4547)

```diff
-     this.held = new Map, this.enabled = [], this.groups = new Map, this.jg = [], this.warned = new Set, this.selected = 0, this.drawn = 0
+     this.held = new Map, this.enabled = [], this.groups = new Map, this.fK = [], this.warned = new Set, this.selected = 0, this.drawn = 0
```

#### 350. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4554` → after: `L4554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4554) · [Before (L4554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4554)

```diff
-         this.lD(JP, PP)
+         this.sG(Qe, ee)
```

#### 351. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4559` → after: `L4559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4559) · [Before (L4559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4559)

```diff
-     this.held.set(PP, JP), this.lD(JP, PP.isEnabled())
+     this.held.set(ee, Qe), this.sG(Qe, ee.isEnabled())
```

#### 352. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4563` → after: `L4563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4563) · [Before (L4563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4563)

```diff
-     JP && (JP.observer.remove(!0), this.lD(JP, !1), this.held.delete(PP))
+     Qe && (Qe.observer.remove(!0), this.sG(Qe, !1), this.held.delete(ee))
```

#### 353. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4583` → after: `L4583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4583) · [Before (L4583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4583)

```diff
-     for (const JP of this.jg) PP(JP.mesh, "opaque", 0)
+     for (const Qe of this.fK) ee(Qe.mesh, "opaque", 0)
```

#### 354. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4592` → after: `L4592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4592) · [Before (L4592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4592)

```diff
-     if (this.drawn = 0, this.selected = 0, this.jg.length = 0, this.groups.forEach(uG), !PP) return;
+     if (this.drawn = 0, this.selected = 0, this.fK.length = 0, this.groups.forEach(Zn), !ee) return;
```

#### 355. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4597` → after: `L4597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4597) · [Before (L4597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4597)

```diff
-         this.selected++, this.jg.push(fP);
+         this.selected++, this.fK.push(Me);
```

#### 356. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4601` → after: `L4601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4601) · [Before (L4601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4601)

```diff
-       if (sP.isBlocked || sP.rg.hasAZeroComponent) continue;
+       if (ae.isBlocked || ae.JK.hasAZeroComponent) continue;
```

#### 357. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4603-L4604` → after: `L4603-L4604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4603-L4604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4603-L4604) · [Before (L4603-L4604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4603-L4604)

```diff
-       if (sP.EIP) {
-         this.warned.has(sP.name) || (this.warned.add(sP.name), console.warn(`Lite: thin instance base ${sP.name} has InstancedMeshes and is not drawn`));
+       if (ae.Goe) {
+         this.warned.has(ae.name) || (this.warned.add(ae.name), console.warn(`Lite: thin instance base ${ae.name} has InstancedMeshes and is not drawn`));
```

#### 358. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4637` → after: `L4637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4637) · [Before (L4637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4637)

```diff
- var Jl = RP(43861);
+ var eY = je(43808);
```

#### 359. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4645-L4646` → after: `L4645-L4646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4645-L4646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4645-L4646) · [Before (L4645-L4646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4645-L4646)

```diff
-     this.device = PP, this.slots = JP, this.host = RP, this.records = new Map, this.freeSlots = [], this.slotCount = 0, this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1, this.args = new Uint32Array(320), this.argsBuffer = void 0, this.argsDirty = !1, this.main = new R … [truncated]
-       PP.seen !== this.frame && (PP.draw && (PP.draw = null, this.args[5 * PP.slot + 1] = 0, this.argsDirty = !0, this.NK.stale ||= PP.NK), this.frame - PP.seen > 120 && (this.records.delete(PP.unit), this.freeSlots.push(PP.slot), PP.recorded && (this.bundleOf(PP).stale = !0)))
+     this.device = ee, this.slots = Qe, this.host = je, this.records = new Map, this.freeSlots = [], this.slotCount = 0, this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1, this.args = new Uint32Array(320), this.argsBuffer = void 0, this.argsDirty = !1, this.main = new Q … [truncated]
+       ee.seen !== this.frame && (ee.draw && (ee.draw = null, this.args[5 * ee.slot + 1] = 0, this.argsDirty = !0, this.iH.stale ||= ee.iH), this.frame - ee.seen > 120 && (this.records.delete(ee.unit), this.freeSlots.push(ee.slot), ee.recorded && (this.bundleOf(ee).stale = !0)))
```

#### 360. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4649` → after: `L4649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4649) · [Before (L4649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4649)

```diff
-       let AP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (JP = null === (RP = globalThis.navigator) || void 0 === RP ? void 0 : RP.userAgent) && void 0 !== JP ? JP : "";
+       let le = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (Qe = null === (je = globalThis.navigator) || void 0 === je ? void 0 : je.userAgent) && void 0 !== Qe ? Qe : "";
```

#### 361. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4652` → after: `L4652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4652) · [Before (L4652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4652)

```diff
-     }(PP), (0, Jl.H)(this.direct)
+     }(ee), (0, eY.z)(this.direct)
```

#### 362. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4655` → after: `L4655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4655) · [Before (L4655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4655)

```diff
-     this.frame++, this.drawn = 0, this.directThisFrame = this.direct, (0, Jl.H)(this.directThisFrame)
+     this.frame++, this.drawn = 0, this.directThisFrame = this.direct, (0, eY.z)(this.directThisFrame)
```

#### 363. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4662` → after: `L4662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4662) · [Before (L4662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4662)

```diff
-     return PP.NK ? this.NK : this.main
+     return ee.iH ? this.iH : this.main
```

#### 364. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4668` → after: `L4668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4668) · [Before (L4668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4668)

```diff
-     PP.seen = this.frame, PP.NK && null === PP.draw && (this.NK.stale = !0), PP.draw = JP, this.drawn++, RP && this.slots.write(PP.slot, RP, AP) && (this.slotsFrom = Math.min(this.slotsFrom, PP.slot), this.slotsTo = Math.max(this.slotsTo, PP.slot));
+     ee.seen = this.frame, ee.iH && null === ee.draw && (this.iH.stale = !0), ee.draw = Qe, this.drawn++, je && this.slots.write(ee.slot, je, le) && (this.slotsFrom = Math.min(this.slotsFrom, ee.slot), this.slotsTo = Math.max(this.slotsTo, ee.slot));
```

#### 365. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4671` → after: `L4671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4671) · [Before (L4671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4671)

```diff
-     fP[sP] === JP.count && fP[sP + 1] === JP.instances && fP[sP + 2] === JP.first || (fP[sP] = JP.count, fP[sP + 1] = JP.instances, fP[sP + 2] = JP.first, this.argsDirty = !0, this.NK.stale ||= PP.NK)
+     Me[ae] === Qe.count && Me[ae + 1] === Qe.instances && Me[ae + 2] === Qe.first || (Me[ae] = Qe.count, Me[ae + 1] = Qe.instances, Me[ae + 2] = Qe.first, this.argsDirty = !0, this.iH.stale ||= ee.iH)
```

#### 366. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4677` → after: `L4677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4677) · [Before (L4677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4677)

```diff
-     for (const JP of this.records.values()) JP.draw && JP.seen === this.frame && !JP.NK && PP(JP.draw, this.slots.data, JP.slot * Mf / 4)
+     for (const Qe of this.records.values()) Qe.draw && Qe.seen === this.frame && !Qe.iH && ee(Qe.draw, this.slots.data, Qe.slot * kM / 4)
```

#### 367. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4680` → after: `L4680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4680) · [Before (L4680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4680)

```diff
-     this.main.stale ||= this.main.held.has(PP), this.NK.stale ||= this.NK.held.has(PP)
+     this.main.stale ||= this.main.held.has(ee), this.iH.stale ||= this.iH.held.has(ee)
```

#### 368. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4683` → after: `L4683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4683) · [Before (L4683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4683)

```diff
-     this.main.stale = !0, this.NK.stale = !0
+     this.main.stale = !0, this.iH.stale = !0
```

#### 369. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4689-L4690` → after: `L4689-L4690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4689-L4690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4689-L4690) · [Before (L4689-L4690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4689-L4690)

```diff
-     if (!AP) return this.main.bundle = null, this.NK.bundle = null, this.recordedSceneGroup = null, this.encode(PP, JP, RP, "direct"), this.drawn;
-     this.recordedTarget === RP && this.recordedSceneGroup === AP || (this.recordedTarget = RP, this.recordedSceneGroup = AP, this.main.stale = !0, this.NK.stale = !0);
+     if (!le) return this.main.bundle = null, this.iH.bundle = null, this.recordedSceneGroup = null, this.encode(ee, Qe, je, "direct"), this.drawn;
+     this.recordedTarget === je && this.recordedSceneGroup === le || (this.recordedTarget = je, this.recordedSceneGroup = le, this.main.stale = !0, this.iH.stale = !0);
```

#### 370. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4692` → after: `L4692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4692) · [Before (L4692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4692)

```diff
-       sP = this.NK;
+       ae = this.iH;
```

#### 371. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4695-L4696` → after: `L4695-L4696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4695-L4696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4695-L4696) · [Before (L4695-L4696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4695-L4696)

```diff
-     const GP = (0, Jl.l)();
-     return (sP.stale || this.rangedEpoch !== GP) && (this.rangedEpoch = GP, sP.bundle = this.drawsRanged() ? this.record(JP, RP, AP, "NK") : this.noRangedBundle(), SP = !0), SP && (this.bundles = sP.bundle ? [fP.bundle, sP.bundle] : [fP.bundle]), PP.executeBundles(this.bundles),  … [truncated]
+     const ne = (0, eY.i)();
+     return (ae.stale || this.rangedEpoch !== ne) && (this.rangedEpoch = ne, ae.bundle = this.drawsRanged() ? this.record(Qe, je, le, "iH") : this.noRangedBundle(), Re = !0), Re && (this.bundles = ae.bundle ? [Me.bundle, ae.bundle] : [Me.bundle]), ee.executeBundles(this.bundles),  … [truncated]
```

#### 372. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4700` → after: `L4700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4700) · [Before (L4700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4700)

```diff
-       label: "NK" === AP ? "thin-bases-ranged" : "thin-bases",
+       label: "iH" === le ? "thin-bases-ranged" : "thin-bases",
```

#### 373. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4708-L4709` → after: `L4708-L4709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4708-L4709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4708-L4709) · [Before (L4708-L4709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4708-L4709)

```diff
-     for (const PP of this.records.values()) PP.NK && (PP.recorded = !1);
-     return this.NK.held.clear(), this.NK.stale = !1, null
+     for (const ee of this.records.values()) ee.iH && (ee.recorded = !1);
+     return this.iH.held.clear(), this.iH.stale = !1, null
```

#### 374. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4713` → after: `L4713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4713) · [Before (L4713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4713)

```diff
-       if (PP.NK && PP.draw) return !0;
+       if (ee.iH && ee.draw) return !0;
```

#### 375. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4718` → after: `L4718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4718) · [Before (L4718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4718)

```diff
-     for (const lP of this.records.values()) "direct" !== AP && lP.NK !== ("NK" === AP) || (lP.recorded = !1, lP.draw && fP.push(lP));
+     for (const Ye of this.records.values()) "direct" !== le && Ye.iH !== ("iH" === le) || (Ye.recorded = !1, Ye.draw && Me.push(Ye));
```

#### 376. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4720` → after: `L4720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4720) · [Before (L4720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4720)

```diff
-     const sP = "direct" === AP ? null : "NK" === AP ? this.NK : this.main;
+     const ae = "direct" === le ? null : "iH" === le ? this.iH : this.main;
```

#### 377. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4732` → after: `L4732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4732) · [Before (L4732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4732)

```diff
-       if (lP.NK && "indirect" !== AP) {
+       if (Ye.iH && "indirect" !== le) {
```

#### 378. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4734` → after: `L4734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4734) · [Before (L4734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4734)

```diff
-         IP = "direct" === AP && (0, Jl.t)(PP) || (0, Jl.n)(PP) || void 0
+         oe = "direct" === le && (0, eY.o)(ee) || (0, eY.k)(ee) || void 0
```

#### 379. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4759` → after: `L4759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4759) · [Before (L4759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4759)

```diff
-       NK: void 0 !== (0, Jl.n)(PP.owner),
+       iH: void 0 !== (0, eY.k)(ee.owner),
```

#### 380. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4772` → after: `L4772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4772) · [Before (L4772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4772)

```diff
-     if (this.slots.ensure(this.slotCount) && (this.slotsFrom = 0, this.slotsTo = this.slotCount - 1, this.main.stale = !0, this.NK.stale = !0), 5 * this.slotCount > this.args.length) {
+     if (this.slots.ensure(this.slotCount) && (this.slotsFrom = 0, this.slotsTo = this.slotCount - 1, this.main.stale = !0, this.iH.stale = !0), 5 * this.slotCount > this.args.length) {
```

#### 381. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4824-L4825` → after: `L4824-L4825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4824-L4825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4824-L4825) · [Before (L4824-L4825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4824-L4825)

```diff
-     const lP = PP.hK[sP] + (SP ? JP.gpuOffset(SP) : 0);
-     lP !== (null !== (fP = AP) && void 0 !== fP ? fP : PP.offsets)[sP] && (AP ??= PP.offsets.slice(), AP[sP] = lP), PP.ends[sP] = SP ? JP.gpuEnd(SP) : GP.size
+     const Ye = ee.mI[ae] + (Re ? Qe.gpuOffset(Re) : 0);
+     Ye !== (null !== (Me = le) && void 0 !== Me ? Me : ee.offsets)[ae] && (le ??= ee.offsets.slice(), le[ae] = Ye), ee.ends[ae] = Re ? Qe.gpuEnd(Re) : ne.size
```

#### 382. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4837` → after: `L4837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4837) · [Before (L4837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4837)

```diff
-     hK: lP
+     mI: Ye
```

#### 383. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4853-L4854` → after: `L4853-L4854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4853-L4854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4853-L4854) · [Before (L4853-L4854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4853-L4854)

```diff
- var Il = RP(41761),
-   gl = RP(41785);
+ var rY = je(41692),
+   oY = je(41725);
```

#### 384. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4859` → after: `L4859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4859) · [Before (L4859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4859)

```diff
-   pl = `((vertexInputs.aPackedLightLevels >> 16u) | ${OJ.b.placed}u)`,
+   fY = `((vertexInputs.aPackedLightLevels >> 16u) | ${LQ.c.placed}u)`,
```

#### 385. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4861` → after: `L4861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4861) · [Before (L4861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4861)

```diff
-   Ll = `${OJ.b.lifeform}u`;
+   PY = `${LQ.c.lifeform}u`;
```

#### 386. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4904` → after: `L4904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4904) · [Before (L4904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4904)

```diff
-       vertexFlags: `(${xl} & 0xffffu)`,
+       vertexFlags: `(${NY} & 0xffffu)`,
```

#### 387. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4921` → after: `L4921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4921) · [Before (L4921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4921)

```diff
-   return "lifeform" === PP.kind ? Ll : "0u"
+   return "lifeform" === ee.kind ? PY : "0u"
```

#### 388. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4932` → after: `L4932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4932) · [Before (L4932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4932)

```diff
-   return RP && Wl(JP.defines) && "lifeform" === JP.kind && cl(PP, "enchantTier") ? RP : null
+   return je && tY(Qe.defines) && "lifeform" === Qe.kind && JY(ee, "enchantTier") ? je : null
```

#### 389. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4946` → after: `L4946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4946) · [Before (L4946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4946)

```diff
-   return `vec4f(${JP.colour}.rgb * uniforms.vDiffuseInfos.y${AP?" * fragmentInputs.vColor.rgb":""}, ${JP.colour}.a)`
+   return `vec4f(${Qe.colour}.rgb * uniforms.vDiffuseInfos.y${le?" * fragmentInputs.vColor.rgb":""}, ${Qe.colour}.a)`
```

#### 390. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4965` → after: `L4965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4965) · [Before (L4965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4965)

```diff
-     uv: `fragmentInputs.${1===RP.DIFFUSEDIRECTUV?"vMainUV1":2===RP.DIFFUSEDIRECTUV?"vMainUV2":"vDiffuseUV"}`
+     uv: `fragmentInputs.${1===je.DIFFUSEDIRECTUV?"vMainUV1":2===je.DIFFUSEDIRECTUV?"vMainUV2":"vDiffuseUV"}`
```

#### 391. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4972-L4974` → after: `L4972-L4974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4972-L4974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4972-L4974) · [Before (L4972-L4974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4972-L4974)

```diff
-   const sP = DP.d.WGSL,
-     SP = (0, DP.Nb)(sP, "uAnimStatesNum"),
-     GP = (0, DP.lb)(sP, (0, Il.h)(sP), SP),
+   const ae = Se.c.WGSL,
+     Re = (0, Se.pb)(ae, "uAnimStatesNum"),
+     ne = (0, Se.Z)(ae, (0, rY.d)(ae), Re),
```

#### 392. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4978` → after: `L4978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4978) · [Before (L4978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4978)

```diff
-     cells: `vec2f(1.0, ${SP})`,
+     cells: `vec2f(1.0, ${Re})`,
```

#### 393. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4980` → after: `L4980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L4980) · [Before (L4980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L4980)

```diff
-     uv: `vec2f(${lP}.x, ${lP}.y * ${SP} - ${GP})`,
+     uv: `vec2f(${Ye}.x, ${Ye}.y * ${Re} - ${ne})`,
```

#### 394. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5003` → after: `L5003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5003) · [Before (L5003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5003)

```diff
-   if (1 !== fP.length) throw new Error(`A model program for shader packs has ${0===fP.length?"no":"more than one"} ${AP} code before fog (lite/modelShaderPack.ts)`);
+   if (1 !== Me.length) throw new Error(`A model program for shader packs has ${0===Me.length?"no":"more than one"} ${le} code before fog (lite/modelShaderPack.ts)`);
```

#### 395. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5015` → after: `L5015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5015) · [Before (L5015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5015)

```diff
-   JP.atlas && fP.surface && GP.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", MA(zl)]), "item" === sP && GP.push(["CUSTOM_VERTEX_DEFINITIONS", (0, DP.g)(DP.d.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "\nfn bloxd … [truncated]
+   Qe.atlas && Me.surface && ne.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", Xl(wY)]), "item" === ae && ne.push(["CUSTOM_VERTEX_DEFINITIONS", (0, Se.e)(Se.c.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "\nfn bloxd … [truncated]
```

#### 396. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5017` → after: `L5017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5017) · [Before (L5017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5017)

```diff
-   wP && (fP.surface || fP.light) && GP.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${wP.varying}: u32;`], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.${wP.varying} = ${wP.value};`]);
+   re && (Me.surface || Me.light) && ne.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${re.varying}: u32;`], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.${re.varying} = ${re.value};`]);
```

#### 397. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5019` → after: `L5019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5019) · [Before (L5019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5019)

```diff
-   if (Dl(PP, JP, "fragment") && (GP.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackCell: vec3i;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackCell = vec3i(${nl});`]), IP = [...IP, ["CUSTOM_FRAGMENT_MAIN_BEGIN", "bloxdSpCell = vec3f(fragmentInputs.vPackCell);"]]), cl(PP, "lo … [truncated]
+   if (vY(ee, Qe, "fragment") && (ne.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackCell: vec3i;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackCell = vec3i(${cY});`]), oe = [...oe, ["CUSTOM_FRAGMENT_MAIN_BEGIN", "bloxdSpCell = vec3f(fragmentInputs.vPackCell);"]]), JY(ee, "lo … [truncated]
```

#### 398. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5022-L5024` → after: `L5022-L5024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5022-L5024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5022-L5024) · [Before (L5022-L5024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5022-L5024)

```diff
-     RP && GP.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackEnchantTier: u32;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackEnchantTier = u32(${RP});`]);
-     const AP = (0, DP.Bb)(DP.d.WGSL, "color", "mix(color.xyz, bloxdSpSurface.enchantColour.rgb, bloxdSpSurface.enchantColour.a)");
-     IP = [...kl(IP, (0, gl.f)(DP.d.WGSL), AP, "enchantment"), ["CUSTOM_FRAGMENT_DEFINITIONS", (0, gl.c)(Zl)]]
+     je && ne.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackEnchantTier: u32;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackEnchantTier = u32(${je});`]);
+     const le = (0, Se.ib)(Se.c.WGSL, "color", "mix(color.xyz, bloxdSpSurface.enchantColour.rgb, bloxdSpSurface.enchantColour.a)");
+     oe = [...CY(oe, (0, oY.i)(Se.c.WGSL), le, "enchantment"), ["CUSTOM_FRAGMENT_DEFINITIONS", (0, oY.b)(pY)]]
```

#### 399. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5033-L5034` → after: `L5033-L5034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5033-L5034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5033-L5034) · [Before (L5033-L5034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5033-L5034)

```diff
-       engine: (0, aR.L)(DP.d.WGSL),
-       pack: (0, aR.Y)(DP.d.WGSL)
+       engine: (0, Fj.U)(Se.c.WGSL),
+       pack: (0, Fj.kb)(Se.c.WGSL)
```

#### 400. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5037-L5038` → after: `L5037-L5038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5037-L5038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5037-L5038) · [Before (L5037-L5038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5037-L5038)

```diff
-       engine: (0, aR.I)(DP.d.WGSL),
-       pack: (0, aR.S)(DP.d.WGSL)
+       engine: (0, Fj.L)(Se.c.WGSL),
+       pack: (0, Fj.gb)(Se.c.WGSL)
```

#### 401. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5041-L5043` → after: `L5041-L5043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5041-L5043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5041-L5043) · [Before (L5041-L5043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5041-L5043)

```diff
-   if (jP && (IP = kl(IP, jP.engine, jP.pack, `${jP.name} light`), "placed" !== sP && Fl(SP))) {
-     const PP = SP.BLOXD_UNIFORM_ENTITY_LIGHT ? (0, DP.Nb)(DP.d.WGSL, "uEntityLightLevels") : (0, DP.Yb)(DP.d.WGSL, "aLightLevels");
-     GP.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${aR.e}: vec4f;`], ["CUSTOM_VERTEX_MAIN_END", (0, aR.U)(DP.d.WGSL, PP)])
+   if (ie && (oe = CY(oe, ie.engine, ie.pack, `${ie.name} light`), "placed" !== ae && WY(Re))) {
+     const ee = Re.BLOXD_UNIFORM_ENTITY_LIGHT ? (0, Se.pb)(Se.c.WGSL, "uEntityLightLevels") : (0, Se.vb)(Se.c.WGSL, "aLightLevels");
+     ne.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${Fj.b}: vec4f;`], ["CUSTOM_VERTEX_MAIN_END", (0, Fj.ib)(Se.c.WGSL, ee)])
```

#### 402. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5058` → after: `L5058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5058) · [Before (L5058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5058)

```diff
-   return `${RP}${JP}${PP.slice(RP.length)}`
+   return `${je}${Qe}${ee.slice(je.length)}`
```

#### 403. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5072` → after: `L5072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5072) · [Before (L5072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5072)

```diff
-     } = JP, GP = Yl(JP), lP = !!SP.FOG, wP = Wl(SP), IP = null !== (RP = null === GP || void 0 === GP ? void 0 : GP.enchantTier) && void 0 !== RP ? RP : ml(PP, JP) ? "fragmentInputs.vPackEnchantTier" : "0u", gP = "lifeform" === JP.kind && !SP.ALPHAFROMDIFFUSE;
+     } = Qe, ne = FY(Qe), Ye = !!Re.FOG, re = tY(Re), oe = null !== (je = null === ne || void 0 === ne ? void 0 : ne.enchantTier) && void 0 !== je ? je : BY(ee, Qe) ? "fragmentInputs.vPackEnchantTier" : "0u", Ke = "lifeform" === Qe.kind && !Re.ALPHAFROMDIFFUSE;
```

#### 404. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5074` → after: `L5074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5074) · [Before (L5074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5074)

```diff
-       vertexFlags: null !== (AP = null === GP || void 0 === GP ? void 0 : GP.vertexFlags) && void 0 !== AP ? AP : il(JP),
+       vertexFlags: null !== (le = null === ne || void 0 === ne ? void 0 : ne.vertexFlags) && void 0 !== le ? le : gY(Qe),
```

#### 405. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5076` → after: `L5076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5076) · [Before (L5076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5076)

```diff
-       flags: null !== (fP = null === GP || void 0 === GP ? void 0 : GP.flags) && void 0 !== fP ? fP : il(JP),
+       flags: null !== (Me = null === ne || void 0 === ne ? void 0 : ne.flags) && void 0 !== Me ? Me : gY(Qe),
```

#### 406. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5087` → after: `L5087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5087) · [Before (L5087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5087)

```diff
-       enchantColour: wP ? `${Zl}(fragmentInputs.vEnchantRgbAndRotY, fragmentInputs.vPositionAndAnimTick, baseColor.rgb)` : "vec4f(0.0)",
+       enchantColour: re ? `${pY}(fragmentInputs.vEnchantRgbAndRotY, fragmentInputs.vPositionAndAnimTick, baseColor.rgb)` : "vec4f(0.0)",
```

#### 407. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5091` → after: `L5091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5091) · [Before (L5091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5091)

```diff
-       glow: null !== (sP = JP.glow) && void 0 !== sP ? sP : null
+       glow: null !== (ae = Qe.glow) && void 0 !== ae ? ae : null
```

#### 408. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5098` → after: `L5098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5098) · [Before (L5098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5098)

```diff
-     frame: wP ? (JP, RP) => of(JP, RP, function(PP) {
+     frame: re ? (Qe, je) => UM(Qe, je, function(ee) {
```

#### 409. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5101` → after: `L5101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5101) · [Before (L5101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5101)

```diff
-         cg: "frame.animTick",
+         IK: "frame.animTick",
```

#### 410. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5104` → after: `L5104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5104) · [Before (L5104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5104)

```diff
-         perTexture: PP => `uniforms.uAnimDataPerTex[${PP}]${JP}`
+         perTexture: ee => `uniforms.uAnimDataPerTex[${ee}]${Qe}`
```

#### 411. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5108` → after: `L5108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5108) · [Before (L5108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5108)

```diff
-   } : null, jP = "placed" === SP ? "var<private> bloxdSpCell: vec3f;\nfn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\tlet bloxdSpBehind = bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0);\n\tlet bloxdSpInside = all(abs(bloxdSpBehind - bloxd … [truncated]
+   } : null, ie = "placed" === Re ? "var<private> bloxdSpCell: vec3f;\nfn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\tlet bloxdSpBehind = bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0);\n\tlet bloxdSpInside = all(abs(bloxdSpBehind - bloxd … [truncated]
```

#### 412. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5110-L5111` → after: `L5110-L5111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5110-L5111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5110-L5111) · [Before (L5110-L5111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5110-L5111)

```diff
-     const sP = `${eA(JP,RP)}${ZR(JP.sky,AP,JP.stars)}${fP}${tA(PP,JP.code)}`;
-     return `${(0,oJ.F)()}${sP}${XA}${jP}${JP.code}`
+     const ae = `${Hl(Qe,je)}${cj(Qe.sky,le,Qe.stars)}${Me}${El(ee,Qe.code)}`;
+     return `${(0,qQ.J)()}${ae}${Ul}${ie}${Qe.code}`
```

#### 413. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5120-L5121` → after: `L5120-L5121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5120-L5121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5120-L5121) · [Before (L5120-L5121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5120-L5121)

```diff
-     const PP = Dl(JP, RP, "vertex") ? `\tbloxdSpCell = ${nl};\n` : "";
-     zP = el(zP, jl, `${PP}${xP.slice(1)}${jl}`, "vertex")
+     const ee = vY(Qe, je, "vertex") ? `\tbloxdSpCell = ${cY};\n` : "";
+     fe = IY(fe, KY, `${ee}${Pe.slice(1)}${KY}`, "vertex")
```

#### 414. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5123-L5124` → after: `L5123-L5124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5123-L5124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5123-L5124) · [Before (L5123-L5124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5123-L5124)

```diff
-   const LP = `${LR(JP.sky,"input.position.xy")}${dA(JP,sP,function(PP,JP){return JP.TWOSIDEDLIGHTING?PP:`select(-(${PP}), ${PP}, fragmentInputs.frontFacing)`}(lP.normal,GP),lP.flags)}${uA(fP,JP.strict,JP.program,vP,lP)}`;
-   LP && (pP = el(pP, vl, `${LP.slice(1)}${vl}`, "surface")), sP && JP.sunShadow && !GP.TWOSIDEDLIGHTING && (pP = el(pP, dl, `${dl}\t@builtin(front_facing) frontFacing: bool,\n`, "front facing"));
+   const me = `${mj(Qe.sky,"input.position.xy")}${sl(Qe,ae,function(ee,Qe){return Qe.TWOSIDEDLIGHTING?ee:`select(-(${ee}), ${ee}, fragmentInputs.frontFacing)`}(Ye.normal,ne),Ye.flags)}${Dl(Me,Qe.strict,Qe.program,Ae,Ye)}`;
+   me && (Ne = IY(Ne, iY, `${me.slice(1)}${iY}`, "surface")), ae && Qe.sunShadow && !ne.TWOSIDEDLIGHTING && (Ne = IY(Ne, HY, `${HY}\t@builtin(front_facing) frontFacing: bool,\n`, "front facing"));
```

#### 415. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5128` → after: `L5128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5128) · [Before (L5128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5128)

```diff
-     pP = el(pP, yl, `${PP}${HP.slice(1)}${yl}`, "light")
+     Ne = IY(Ne, AY, `${ee}${pe.slice(1)}${AY}`, "light")
```

#### 416. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5130` → after: `L5130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5130) · [Before (L5130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5130)

```diff
-   const ZP = Nl(JP, RP) ? CA : "";
+   const ce = qY(Qe, je) ? Ol : "";
```

#### 417. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5154` → after: `L5154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5154) · [Before (L5154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5154)

```diff
-     this.device = PP, this.resources = JP, this.skyLastRenderable = void 0, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.frontRenderable = void 0, this.QRP = void 0, this.modelMeshes = void 0, this.thinBundle = void 0, this.binder = new fS, this.scene … [truncated]
+     this.device = ee, this.resources = Qe, this.skyLastRenderable = void 0, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.frontRenderable = void 0, this.Ije = void 0, this.modelMeshes = void 0, this.thinBundle = void 0, this.binder = new eR, this.scene … [truncated]
```

#### 418. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5181` → after: `L5181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5181) · [Before (L5181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5181)

```diff
-       pipelineCompiling: (PP, JP) => !PP.program.failed && !1 !== this.pipelines.get(`${PP.pipelineKey}|${JP}`),
+       pipelineCompiling: (ee, Qe) => !ee.program.failed && !1 !== this.pipelines.get(`${ee.pipelineKey}|${Qe}`),
```

#### 419. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5211-L5213` → after: `L5211-L5213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5211-L5213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5211-L5213) · [Before (L5211-L5213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5211-L5213)

```diff
-     this.frame++, this.view = JP, this.drawDefines.view = JP, this.thinBundle.mY(), this.writeFrameUniforms();
-     const GP = null !== (AP = null === SP || void 0 === SP ? void 0 : SP.defineFor("model")) && void 0 !== AP ? AP : 0;
-     this.drawDefines.modelPackVariant = GP, this.earthSkyDraws.skyPackVariant = null !== (fP = null === SP || void 0 === SP ? void 0 : SP.defineFor("sky")) && void 0 !== fP ? fP : 0, !SP || 0 === GP && 0 === this.earthSkyDraws.skyPackVariant || (this.packInputs ??= new kG(this.de … [truncated]
+     this.frame++, this.view = Qe, this.drawDefines.view = Qe, this.thinBundle.eT(), this.writeFrameUniforms();
+     const ne = null !== (le = null === Re || void 0 === Re ? void 0 : Re.defineFor("model")) && void 0 !== le ? le : 0;
+     this.drawDefines.modelPackVariant = ne, this.earthSkyDraws.skyPackVariant = null !== (Me = null === Re || void 0 === Re ? void 0 : Re.defineFor("sky")) && void 0 !== Me ? Me : 0, !Re || 0 === ne && 0 === this.earthSkyDraws.skyPackVariant || (this.packInputs ??= new Cn(this.de … [truncated]
```

#### 420. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5215` → after: `L5215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5215) · [Before (L5215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5215)

```diff
-     this.QRP.select(lP, this.keepSteadyBase), this.modelMeshes.select(lP, JP), this.lists.collect(PP), RP && this.earthSkyDraws.pushEarthSky(RP, PP.iblIntensity), this.thinBundle.Og(), this.uploadMeshSlots()
+     this.Ije.select(Ye, this.keepSteadyBase), this.modelMeshes.select(Ye, Qe), this.lists.collect(ee), je && this.earthSkyDraws.pushEarthSky(je, ee.iblIntensity), this.thinBundle.qK(), this.uploadMeshSlots()
```

#### 421. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5246` → after: `L5246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5246) · [Before (L5246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5246)

```diff
-       fP = this.QRP.base(AP),
+       Me = this.Ije.base(le),
```

#### 422. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5280-L5282` → after: `L5280-L5282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5280-L5282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5280-L5282) · [Before (L5280-L5282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5280-L5282)

```diff
-       lP = AP.forcedInstanceCount || AP.bRP;
-     if (!AP.isVisible || AP.EIP || AP.visibility !== RP.visibility || 0 === (AP.layerMask & JP.layerMask) || AP.material !== RP.material || 0 !== AP.renderingGroupId || AP.hasVertexAlpha || !this.drawDefines.definesHold(GP, fP, GP.instancing) || RP.gpuVersion !== this.resources.g … [truncated]
-     if (SP.frame !== this.frame && this.bindMaterial(SP, this.modelUniforms.refreshModelUniforms(AP.YM(), SP, SP.model, this.view)), !SP.bindable || SP.bindGroup !== RP.bindGroup) return !1;
+       Ye = le.forcedInstanceCount || le.kje;
+     if (!le.isVisible || le.Goe || le.visibility !== je.visibility || 0 === (le.layerMask & Qe.layerMask) || le.material !== je.material || 0 !== le.renderingGroupId || le.hasVertexAlpha || !this.drawDefines.definesHold(ne, Me, ne.instancing) || je.gpuVersion !== this.resources.g … [truncated]
+     if (Re.frame !== this.frame && this.bindMaterial(Re, this.modelUniforms.refreshModelUniforms(le.yE(), Re, Re.model, this.view)), !Re.bindable || Re.bindGroup !== je.bindGroup) return !1;
```

#### 423. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5285` → after: `L5285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5285) · [Before (L5285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5285)

```diff
-     return RP.worldFlag = wP.updateFlag, sP.instances = lP, this.thinBundle.addAgain(RP.record, sP, IP ? wP.m : null, RP.visibility), RP.handedFrame = this.frame, this.QRP.drawn++, !0
+     return je.worldFlag = re.updateFlag, ae.instances = Ye, this.thinBundle.addAgain(je.record, ae, oe ? re.m : null, je.visibility), je.handedFrame = this.frame, this.Ije.drawn++, !0
```

#### 424. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5343` → after: `L5343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5343) · [Before (L5343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5343)

```diff
-         }(sP)) return this.warnOnce(`lines:${SP}`, `A LinesMesh with a ${SP} is not drawn yet (${sP.name})`), null;
+         }(ae)) return this.warnOnce(`lines:${Re}`, `A LinesMesh with a ${Re} is not drawn yet (${ae.name})`), null;
```

#### 425. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5345` → after: `L5345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5345) · [Before (L5345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5345)

```diff
-     } else if ("StandardMaterial" !== SP && "LiteMaterial" !== SP) return this.warnOnce(`class:${SP}`, `${SP} is not drawn yet (${sP.name})`), null;
+     } else if ("StandardMaterial" !== Re && "LiteMaterial" !== Re) return this.warnOnce(`class:${Re}`, `${Re} is not drawn yet (${ae.name})`), null;
```

#### 426. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5360` → after: `L5360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5360) · [Before (L5360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5360)

```diff
-     const xP = this.renderStates.renderState(null !== gP && void 0 !== gP ? gP : sP, fP, AP, yP.state, GP ? "line-list" : "triangle-list"),
+     const Pe = this.renderStates.renderState(null !== Ke && void 0 !== Ke ? Ke : ae, Me, le, we.state, ne ? "line-list" : "triangle-list"),
```

#### 427. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5371` → after: `L5371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5371) · [Before (L5371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5371)

```diff
-     PP.unit = JP, PP.first = JP.parts.Dp[fP], PP.count = JP.parts.Dp[fP + 1]
+     ee.unit = Qe, ee.first = Qe.parts.tN[Me], ee.count = Qe.parts.tN[Me + 1]
```

#### 428. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5374` → after: `L5374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5374) · [Before (L5374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5374)

```diff
-     JP.state !== RP && (JP.state = RP, JP.pipelineKey = `${PP.id}|${JP.layout.key}|${RP.key}`, JP.pipeline = null);
+     Qe.state !== je && (Qe.state = je, Qe.pipelineKey = `${ee.id}|${Qe.layout.key}|${je.key}`, Qe.pipeline = null);
```

#### 429. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5400` → after: `L5400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5400) · [Before (L5400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5400)

```diff
-         return PP.forcedInstanceCount || PP.bRP;
+         return ee.forcedInstanceCount || ee.kje;
```

#### 430. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5413` → after: `L5413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5413) · [Before (L5413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5413)

```diff
-         if (AP.layout === (null !== (fP = null === RP || void 0 === RP ? void 0 : RP.interleavedKinds) && void 0 !== fP ? fP : null)) return AP;
+         if (le.layout === (null !== (Me = null === je || void 0 === je ? void 0 : je.interleavedKinds) && void 0 !== Me ? Me : null)) return le;
```

#### 431. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5425` → after: `L5425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5425) · [Before (L5425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5425)

```diff
-         const fP = (0, aP.z)(PP, TP.h.name),
+         const Me = (0, Fe.w)(ee, he.g.name),
```

#### 432. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5434` → after: `L5434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5434) · [Before (L5434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5434)

```diff
-           const PP = IP ? null === (SP = (GP = (0, XJ.g)(lP)).xy) || void 0 === SP ? void 0 : SP.call(GP, wP) : void 0;
+           const ee = oe ? null === (Re = (ne = (0, UQ.g)(Ye)).Uw) || void 0 === Re ? void 0 : Re.call(ne, re) : void 0;
```

#### 433. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5439` → after: `L5439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5439) · [Before (L5439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5439)

```diff
-           atlas: null !== fP && void 0 !== fP && fP.active ? (0, TP.e)(fP.state) : null,
+           atlas: null !== Me && void 0 !== Me && Me.active ? (0, he.d)(Me.state) : null,
```

#### 434. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5448` → after: `L5448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5448) · [Before (L5448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5448)

```diff
-       const RP = this.modelPackProgram(PP, JP, `${fP}#${sP}#sp${this.drawDefines.modelPackVariant}`, AP, SP);
+       const je = this.modelPackProgram(ee, Qe, `${Me}#${ae}#sp${this.drawDefines.modelPackVariant}`, le, Re);
```

#### 435. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5451` → after: `L5451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5451) · [Before (L5451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5451)

```diff
-     return this.programOnce(fP, "standard", null, `a program for ${PP.name}`, (() => zs({
+     return this.programOnce(Me, "standard", null, `a program for ${ee.name}`, (() => Ka({
```

#### 436. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5460` → after: `L5460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5460) · [Before (L5460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5460)

```diff
-     if (sP || this.unbuildable.has(PP)) return null !== sP && void 0 !== sP ? sP : null;
+     if (ae || this.unbuildable.has(ee)) return null !== ae && void 0 !== ae ? ae : null;
```

#### 437. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5465` → after: `L5465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5465) · [Before (L5465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5465)

```diff
-       return this.unbuildable.add(PP), this.warnOnce(`build:${PP}`, `could not build ${AP}: ${String(GP)}`), null
+       return this.unbuildable.add(ee), this.warnOnce(`build:${ee}`, `could not build ${le}: ${String(ne)}`), null
```

#### 438. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5489` → after: `L5489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5489) · [Before (L5489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5489)

```diff
-     return this.programOnce(RP, `standard-sp${sP}`, SP, `a shader pack program for ${PP.name}, which draws without the pack`, (() => {
+     return this.programOnce(je, `standard-sp${ae}`, Re, `a shader pack program for ${ee.name}, which draws without the pack`, (() => {
```

#### 439. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5491` → after: `L5491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5491) · [Before (L5491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5491)

```diff
-           return (0, NJ.e)(PP, "model")
+           return (0, JQ.d)(ee, "model")
```

#### 440. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5505` → after: `L5505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5505) · [Before (L5505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5505)

```diff
-     return fP || (fP = this.createProgram(`lines#${AP}`, (sP = function(PP) {
+     return Me || (Me = this.createProgram(`lines#${le}`, (ae = function(ee) {
```

#### 441. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5520` → after: `L5520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5520) · [Before (L5520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5520)

```diff
-       sP = `${RP}-${fP}`,
+       ae = `${je}-${Me}`,
```

#### 442. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5550` → after: `L5550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5550) · [Before (L5550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5550)

```diff
-           label: `${sP}-vertex`,
+           label: `${ae}-vertex`,
```

#### 443. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5554` → after: `L5554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5554) · [Before (L5554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5554)

```diff
-           label: `${sP}-fragment`,
+           label: `${ae}-fragment`,
```

#### 444. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5581` → after: `L5581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5581) · [Before (L5581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5581)

```diff
-       PP.PU.addOnce((() => {
+       ee.sE.addOnce((() => {
```

#### 445. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5596-L5597` → after: `L5596-L5597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5596-L5597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5596-L5597) · [Before (L5596-L5597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5596-L5597)

```diff
-     let RP = PP.gpu[iP.c.lite];
-     return (null === (JP = RP) || void 0 === JP ? void 0 : JP.epoch) !== this.resources.epoch && (RP = new Ql(this.resources, this.resources.epoch), PP.gpu[iP.c.lite] = RP), RP
+     let je = ee.gpu[te.g.lite];
+     return (null === (Qe = je) || void 0 === Qe ? void 0 : Qe.epoch) !== this.resources.epoch && (je = new dY(this.resources, this.resources.epoch), ee.gpu[te.g.lite] = je), je
```

#### 446. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5610` → after: `L5610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5610) · [Before (L5610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5610)

```diff
-         label: `${PP.name}-uniforms`,
+         label: `${ee.name}-uniforms`,
```

#### 447. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5645` → after: `L5645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5645) · [Before (L5645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5645)

```diff
-       GP ? RP[2 * SP] === GP.view && RP[2 * SP + 1] === GP.sampler || (RP[2 * SP] = GP.view, RP[2 * SP + 1] = GP.sampler, fP = !0) : (JP || PP.ubo.expected.has(AP[SP].name) || this.warnOnce(`texture:${PP.owner.name}:${AP[SP].name}`, `${PP.owner.name} has no ${AP[SP].name}`), sP = … [truncated]
+       ne ? je[2 * Re] === ne.view && je[2 * Re + 1] === ne.sampler || (je[2 * Re] = ne.view, je[2 * Re + 1] = ne.sampler, Me = !0) : (Qe || ee.ubo.expected.has(le[Re].name) || this.warnOnce(`texture:${ee.owner.name}:${le[Re].name}`, `${ee.owner.name} has no ${le[Re].name}`), ae = … [truncated]
```

#### 448. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5663` → after: `L5663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5663) · [Before (L5663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5663)

```diff
-         label: `${PP.owner.name}-material`,
+         label: `${ee.owner.name}-material`,
```

#### 449. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5681` → after: `L5681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5681) · [Before (L5681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5681)

```diff
-       if (sP = null !== (SP = this.vertexLayouts.resolveInputs(JP, RP, AP, fP)) && void 0 !== SP ? SP : void 0, !sP) return null;
+       if (ae = null !== (Re = this.vertexLayouts.resolveInputs(Qe, je, le, Me)) && void 0 !== Re ? Re : void 0, !ae) return null;
```

#### 450. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5700` → after: `L5700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5700) · [Before (L5700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5700)

```diff
-     return Gl(PP, this.resources, this.zeroBuffer) ? PP : null
+     return RY(ee, this.resources, this.zeroBuffer) ? ee : null
```

#### 451. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5705-L5706` → after: `L5705-L5706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5705-L5706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5705-L5706) · [Before (L5705-L5706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5705-L5706)

```diff
-       const fP = JP.ends[AP.index] - JP.offsets[AP.index] + JP.hK[AP.index];
-       return this.warnOnce(`overrun:${PP}`, `${PP} draws ${RP} instances from a ${fP}-byte buffer (${AP.needed} needed)`), !1
+       const Me = Qe.ends[le.index] - Qe.offsets[le.index] + Qe.mI[le.index];
+       return this.warnOnce(`overrun:${ee}`, `${ee} draws ${je} instances from a ${Me}-byte buffer (${le.needed} needed)`), !1
```

#### 452. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5711` → after: `L5711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5711) · [Before (L5711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5711)

```diff
-     const fP = `${JP._colorFormat}|${JP._depthStencilFormat}|${JP._depthCompare}|${JP._sampleCount}`,
+     const Me = `${Qe._colorFormat}|${Qe._depthStencilFormat}|${Qe._depthCompare}|${Qe._sampleCount}`,
```

#### 453. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5736` → after: `L5736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5736) · [Before (L5736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5736)

```diff
-       const RP = (null !== (GP = JP._depthCompare) && void 0 !== GP ? GP : hJ).startsWith("greater") ? 0 : 1;
+       const je = (null !== (ne = Qe._depthCompare) && void 0 !== ne ? ne : GQ).startsWith("greater") ? 0 : 1;
```

#### 454. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5755` → after: `L5755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5755) · [Before (L5755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5755)

```diff
-     return null !== this.pipelineFor(PP, JP, RP) || PP.program.failed || !1 === this.pipelines.get(`${PP.pipelineKey}|${RP}`)
+     return null !== this.pipelineFor(ee, Qe, je) || ee.program.failed || !1 === this.pipelines.get(`${ee.pipelineKey}|${je}`)
```

#### 455. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5777` → after: `L5777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5777) · [Before (L5777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5777)

```diff
-     return PP.warms && this.pipelineFor(PP.warms, JP, RP), fP ? PP : AP
+     return ee.warms && this.pipelineFor(ee.warms, Qe, je), Me ? ee : le
```

#### 456. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5785` → after: `L5785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5785) · [Before (L5785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5785)

```diff
-     const GP = `${PP.pipelineKey}|${RP}`,
+     const ne = `${ee.pipelineKey}|${je}`,
```

#### 457. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5802` → after: `L5802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5802) · [Before (L5802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5802)

```diff
-       label: `standard-${wP.id}`,
+       label: `standard-${re.id}`,
```

#### 458. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5816` → after: `L5816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5816) · [Before (L5816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5816)

```diff
-         depthCompare: null !== (AP = null !== (fP = gP.depthCompare) && void 0 !== fP ? fP : JP._depthCompare) && void 0 !== AP ? AP : hJ,
+         depthCompare: null !== (le = null !== (Me = Ke.depthCompare) && void 0 !== Me ? Me : Qe._depthCompare) && void 0 !== le ? le : GQ,
```

#### 459. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5845` → after: `L5845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5845) · [Before (L5845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5845)

```diff
-         switch (JP.geometry = sP, JP.skip = SP.noSunShadowVertices, JP.indexed = null !== RP.indexBuffer, JP.first = RP.first, JP.count = RP.count, JP.dg = AP, JP.worldAt = fP, JP.instances = null, JP.instanceCount = 1, JP.thin = !1, IS(SP)) {
+         switch (Qe.geometry = ae, Qe.skip = Re.noSunShadowVertices, Qe.indexed = null !== je.indexBuffer, Qe.first = je.first, Qe.count = je.count, Qe.dK = le, Qe.worldAt = Me, Qe.instances = null, Qe.instanceCount = 1, Qe.thin = !1, RR(Re)) {
```

#### 460. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5883` → after: `L5883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5883) · [Before (L5883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5883)

```diff
-       for (const JP of PP.messages) fP &&= "error" !== JP.type, AP.push(`${sP}:${JP.lineNum}:${JP.linePos} ${JP.type}: ${JP.message}`)
+       for (const Qe of ee.messages) Me &&= "error" !== Qe.type, le.push(`${ae}:${Qe.lineNum}:${Qe.linePos} ${Qe.type}: ${Qe.message}`)
```

#### 461. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5885-L5886` → after: `L5885-L5886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5885-L5886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5885-L5886) · [Before (L5885-L5886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5885-L5886)

```diff
-     if (fP && !PP.packGroup) return this.pipelines.set(JP, !1), console.error(`Lite: pipeline ${JP} failed`, RP), void IJ(this.device, "mesh", PP.kind, RP);
-     PP.failed || (PP.failed = !0, console.error(`Lite: program ${PP.id} failed`, RP, AP.join("\n"), {
+     if (Me && !ee.packGroup) return this.pipelines.set(Qe, !1), console.error(`Lite: pipeline ${Qe} failed`, je), void oQ(this.device, "mesh", ee.kind, je);
+     ee.failed || (ee.failed = !0, console.error(`Lite: program ${ee.id} failed`, je, le.join("\n"), {
```

#### 462. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5895-L5896` → after: `L5895-L5896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5895-L5896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5895-L5896) · [Before (L5895-L5896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5895-L5896)

```diff
-   const AP = null === (JP = PP.sE) || void 0 === JP || null === (RP = JP.aShaderPackItem) || void 0 === RP ? void 0 : RP.x;
-   return void 0 !== AP && 0 !== (AP & OJ.f)
+   const le = null === (Qe = ee.eZ) || void 0 === Qe || null === (je = Qe.aShaderPackItem) || void 0 === je ? void 0 : je.x;
+   return void 0 !== le && 0 !== (le & LQ.g)
```

#### 463. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5898-L5901` → after: `L5898-L5901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5898-L5901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5898-L5901) · [Before (L5898-L5901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5898-L5901)

```diff
- var tl = RP(57742),
-   bl = RP(57744),
-   Vl = RP(57752),
-   El = RP(57707);
+ var xY = je(57523),
+   EY = je(57529),
+   VY = je(57531),
+   uY = je(57488);
```

#### 464. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5908-L5909` → after: `L5908-L5909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5908-L5909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5908-L5909) · [Before (L5908-L5909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5908-L5909)

```diff
-       const AP = (0, El.e)(PP, RP, RP, 6);
-       for (let fP = 0; fP < 6; fP++)(0, El.i)(PP, AP, fP, JP[ul[fP]], {
+       const le = (0, uY.d)(ee, je, je, 6);
+       for (let Me = 0; Me < 6; Me++)(0, uY.e)(ee, le, Me, Qe[ZY[Me]], {
```

#### 465. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5946` → after: `L5946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5946) · [Before (L5946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5946)

```diff
-   for (const JP of null !== PP && void 0 !== PP ? PP : []) null === JP || void 0 === JP || JP.close()
+   for (const Qe of null !== ee && void 0 !== ee ? ee : []) null === Qe || void 0 === Qe || Qe.close()
```

#### 466. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L5987` → after: `L5987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R5987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L5987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L5987) · [Before (L5987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L5987)

```diff
-     if (fP < 0 || PP + JP > RP[fP] + AP[fP]) throw new Error(`RangeAllocator: [${PP}, ${PP+JP}) is not free`);
+     if (Me < 0 || ee + Qe > je[Me] + le[Me]) throw new Error(`RangeAllocator: [${ee}, ${ee+Qe}) is not free`);
```

#### 467. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6017` → after: `L6017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L6017) · [Before (L6017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L6017)

```diff
-     GP && lP ? (AP[SP - 1] += JP + AP[SP], RP.splice(SP, 1), AP.splice(SP, 1)) : GP ? AP[SP - 1] += JP : lP ? (RP[SP] = PP, AP[SP] += JP) : (RP.splice(SP, 0, PP), AP.splice(SP, 0, JP))
+     ne && Ye ? (le[Re - 1] += Qe + le[Re], je.splice(Re, 1), le.splice(Re, 1)) : ne ? le[Re - 1] += Qe : Ye ? (je[Re] = ee, le[Re] += Qe) : (je.splice(Re, 0, ee), le.splice(Re, 0, Qe))
```

#### 468. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6025` → after: `L6025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L6025) · [Before (L6025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L6025)

```diff
-     this.device = PP, this.onReplaced = JP, this.mergeGap = RP, this.gpu = null, this.bytes = void 0, this.words = void 0, this.sourceWords = new WeakMap, this.Dp = void 0, this.dirtyStarts = [], this.dirtyEnds = [], this.order = [], this.replaced = [], this.retired = [], this.fr … [truncated]
+     this.device = ee, this.onReplaced = Qe, this.mergeGap = je, this.gpu = null, this.bytes = void 0, this.words = void 0, this.sourceWords = new WeakMap, this.tN = void 0, this.dirtyStarts = [], this.dirtyEnds = [], this.order = [], this.replaced = [], this.retired = [], this.fr … [truncated]
```

#### 469. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6027` → after: `L6027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L6027) · [Before (L6027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L6027)

```diff
-     this.bytes = new Uint8Array(fP), this.words = new Uint32Array(this.bytes.buffer), this.Dp = new Aw(fP / fw)
+     this.bytes = new Uint8Array(Me), this.words = new Uint32Array(this.bytes.buffer), this.tN = new jr(Me / lr)
```

#### 470. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6040-L6041` → after: `L6040-L6041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6040-L6041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L6040-L6041) · [Before (L6040-L6041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L6040-L6041)

```diff
-     let sP = this.Dp.allocate(fP);
-     sP < 0 && (this.grow(this.Dp.capacity + fP), sP = this.Dp.allocate(fP));
+     let ae = this.tN.allocate(Me);
+     ae < 0 && (this.grow(this.tN.capacity + Me), ae = this.tN.allocate(Me));
```

#### 471. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6047` → after: `L6047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L6047) · [Before (L6047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L6047)

```diff
-     JP > this.Dp.capacity && this.grow(JP)
+     Qe > this.tN.capacity && this.grow(Qe)
```

#### 472. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6099` → after: `L6099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L6099) · [Before (L6099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L6099)

```diff
-     for (let JP = 0; JP < PP.length; JP += 2) this.Dp.free(PP[JP] / fw, PP[JP + 1] / fw);
+     for (let Qe = 0; Qe < ee.length; Qe += 2) this.tN.free(ee[Qe] / lr, ee[Qe + 1] / lr);
```

#### 473. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6113` → after: `L6113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L6113) · [Before (L6113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L6113)

```diff
-     const JP = this.Dp.capacity,
+     const Qe = this.tN.capacity,
```

#### 474. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6118` → after: `L6118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L6118) · [Before (L6118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L6118)

```diff
-     this.gpu = this.createGpu(AP.byteLength), this.bytes = AP, this.words = new Uint32Array(AP.buffer), this.Dp.grow(RP), fP && (this.replaced.push(fP), this.onReplaced(fP)), this.dirtyStarts.length = 0, this.dirtyEnds.length = 0, this.markDirty(0, JP * fw)
+     this.gpu = this.createGpu(le.byteLength), this.bytes = le, this.words = new Uint32Array(le.buffer), this.tN.grow(je), Me && (this.replaced.push(Me), this.onReplaced(Me)), this.dirtyStarts.length = 0, this.dirtyEnds.length = 0, this.markDirty(0, Qe * lr)
```

#### 475. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6208` → after: `L6208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L6208) · [Before (L6208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L6208)

```diff
-     this.engine = PP, this.device = JP, this.buffers = new WeakMap, this.TRP = new WeakMap, this.batchUploads = new WeakMap, this.textures = new Map, this.samplers = new Map, this.handleBindings = new WeakMap, this.atlasSources = new WeakMap, this.atlasRebuilds = new WeakSet, thi … [truncated]
+     this.engine = ee, this.device = Qe, this.buffers = new WeakMap, this.vje = new WeakMap, this.batchUploads = new WeakMap, this.textures = new Map, this.samplers = new Map, this.handleBindings = new WeakMap, this.atlasSources = new WeakMap, this.atlasRebuilds = new WeakSet, thi … [truncated]
```

#### 476. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6227` → after: `L6227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L6227) · [Before (L6227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L6227)

```diff
-     null === (PP = this.arena) || void 0 === PP || PP.Og()
+     null === (ee = this.arena) || void 0 === ee || ee.qK()
```

#### 477. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6306` → after: `L6306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L6306) · [Before (L6306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L6306)

```diff
-         const JP = new Uint8Array(Math.max(null !== (fP = null === SP || void 0 === SP ? void 0 : SP.byteLength) && void 0 !== fP ? fP : 0, RP + AP));
+         const Qe = new Uint8Array(Math.max(null !== (Me = null === Re || void 0 === Re ? void 0 : Re.byteLength) && void 0 !== Me ? Me : 0, je + le));
```

#### 478. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6370` → after: `L6370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L6370) · [Before (L6370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L6370)

```diff
-     const AP = null !== (JP = null === (RP = this.buffers.get(PP)) || void 0 === RP ? void 0 : RP.slot) && void 0 !== JP ? JP : -1;
+     const le = null !== (Qe = null === (je = this.buffers.get(ee)) || void 0 === je ? void 0 : je.slot) && void 0 !== Qe ? Qe : -1;
```

#### 479. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6376` → after: `L6376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L6376) · [Before (L6376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L6376)

```diff
-     return AP ? AP.slot >= 0 ? AP.slot + AP.size : null !== (JP = null === (RP = AP.gpu) || void 0 === RP ? void 0 : RP.size) && void 0 !== JP ? JP : 0 : 0
+     return le ? le.slot >= 0 ? le.slot + le.size : null !== (Qe = null === (je = le.gpu) || void 0 === je ? void 0 : je.size) && void 0 !== Qe ? Qe : 0 : 0
```

#### 480. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6380` → after: `L6380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L6380) · [Before (L6380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L6380)

```diff
-     return null !== (AP = null !== (fP = RP && this.modelInput(RP, JP)) && void 0 !== fP ? fP : null === (sP = null !== (SP = this.TRP.get(PP)) && void 0 !== SP ? SP : this.batchUploads.get(PP)) || void 0 === sP ? void 0 : sP.inputs[JP]) && void 0 !== AP ? AP : null
+     return null !== (le = null !== (Me = je && this.modelInput(je, Qe)) && void 0 !== Me ? Me : null === (ae = null !== (Re = this.vje.get(ee)) && void 0 !== Re ? Re : this.batchUploads.get(ee)) || void 0 === ae ? void 0 : ae.inputs[Qe]) && void 0 !== le ? le : null
```

#### 481. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6396` → after: `L6396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L6396) · [Before (L6396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L6396)

```diff
-     let RP = PP.gpu[iP.c.lite];
+     let je = ee.gpu[te.g.lite];
```

#### 482. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6412` → after: `L6412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L6412) · [Before (L6412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L6412)

```diff
-       }, PP.gpu[iP.c.lite] = RP
+       }, ee.gpu[te.g.lite] = je
```

#### 483. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6446` → after: `L6446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L6446) · [Before (L6446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L6446)

```diff
-         if (6 !== PP.length) throw new Error(`${PP.length} files where six faces were expected`);
+         if (6 !== ee.length) throw new Error(`${ee.length} files where six faces were expected`);
```

#### 484. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6507` → after: `L6507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L6507) · [Before (L6507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L6507)

```diff
-     const fP = (0, tl.b)(this.engine, {
+     const Me = (0, xY.d)(this.engine, {
```

#### 485. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6536` → after: `L6536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L6536) · [Before (L6536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L6536)

```diff
-     return GP && GP.view === sP.view && GP.sampler === SP ? GP : (fP.bound = {
+     return ne && ne.view === ae.view && ne.sampler === Re ? ne : (Me.bound = {
```

#### 486. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6553` → after: `L6553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L6553) · [Before (L6553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L6553)

```diff
-       JP[0].layers === fP && JP[AP] ? sP === this.epoch && this.handleBindings.set(PP, this.handleBindings.get(JP[AP])) : console.error(`Lite: the new device splits the atlas ${EP(RP.urls[0])} into other arrays than its materials read`)
+       Qe[0].layers === Me && Qe[le] ? ae === this.epoch && this.handleBindings.set(ee, this.handleBindings.get(Qe[le])) : console.error(`Lite: the new device splits the atlas ${Ze(je.urls[0])} into other arrays than its materials read`)
```

#### 487. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6555` → after: `L6555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L6555) · [Before (L6555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L6555)

```diff
-       console.error(`Lite: could not build the atlas ${EP(RP.urls[0])} again on a new device`, PP)
+       console.error(`Lite: could not build the atlas ${Ze(je.urls[0])} again on a new device`, ee)
```

#### 488. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6560` → after: `L6560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L6560) · [Before (L6560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L6560)

```diff
-     return null !== (JP = null === (RP = this.heldSlot(PP)) || void 0 === RP ? void 0 : RP.state.decoded) && void 0 !== JP ? JP : null
+     return null !== (Qe = null === (je = this.heldSlot(ee)) || void 0 === je ? void 0 : je.state.decoded) && void 0 !== Qe ? Qe : null
```

#### 489. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6567-L6568` → after: `L6567-L6568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6567-L6568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L6567-L6568) · [Before (L6567-L6568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L6567-L6568)

```diff
-     const JP = PP.gpu[iP.c.lite];
-     return (null === JP || void 0 === JP ? void 0 : JP.epoch) === this.epoch ? JP : void 0
+     const Qe = ee.gpu[te.g.lite];
+     return (null === Qe || void 0 === Qe ? void 0 : Qe.epoch) === this.epoch ? Qe : void 0
```

#### 490. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6579` → after: `L6579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L6579) · [Before (L6579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L6579)

```diff
-       } = iP.d;
+       } = te.h;
```

#### 491. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6600` → after: `L6600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L6600) · [Before (L6600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L6600)

```diff
-     const RP = PP.gpu[iP.c.lite];
+     const je = ee.gpu[te.g.lite];
```

#### 492. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6607` → after: `L6607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L6607) · [Before (L6607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L6607)

```diff
-       return "canvas" === JP.kind ? null : `${JP.kind}|${gw(JP)}|${RP.noMipmap}|${RP.samplingMode}|${RP.invertY}`
+       return "canvas" === Qe.kind ? null : `${Qe.kind}|${or(Qe)}|${je.noMipmap}|${je.samplingMode}|${je.invertY}`
```

#### 493. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6622` → after: `L6622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L6622) · [Before (L6622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L6622)

```diff
-       dynamicSource: null !== (sP = null === RP || void 0 === RP ? void 0 : RP.state.dynamicSource) && void 0 !== sP ? sP : null
+       dynamicSource: null !== (ae = null === je || void 0 === je ? void 0 : je.state.dynamicSource) && void 0 !== ae ? ae : null
```

#### 494. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6638` → after: `L6638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L6638) · [Before (L6638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L6638)

```diff
-     return PP.gpu[iP.c.lite] = lP, lP
+     return ee.gpu[te.g.lite] = Ye, Ye
```

#### 495. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6641` → after: `L6641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L6641) · [Before (L6641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L6641)

```diff
-     const sP = `${PP}|${JP}|${RP}|${AP}|${fP}`;
+     const ae = `${ee}|${Qe}|${je}|${le}|${Me}`;
```

#### 496. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6649` → after: `L6649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L6649) · [Before (L6649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L6649)

```diff
-       SP = (0, tl.b)(this.engine, GP), this.samplers.set(sP, SP)
+       Re = (0, xY.d)(this.engine, ne), this.samplers.set(ae, Re)
```

#### 497. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6665` → after: `L6665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L6665) · [Before (L6665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L6665)

```diff
-     } = this, sP = (0, bl.b)(this.engine, AP, {
+     } = this, ae = (0, EY.d)(this.engine, le, {
```

#### 498. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6679` → after: `L6679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L6679) · [Before (L6679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L6679)

```diff
-       fP === this.epoch && (PP.failed = !0, console.warn(`Lite: could not load texture ${EP(JP)}`, RP), (0, iP.M)(JP, RP))
+       Me === this.epoch && (ee.failed = !0, console.warn(`Lite: could not load texture ${Ze(Qe)}`, je), (0, te.T)(Qe, je))
```

#### 499. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6687` → after: `L6687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L6687) · [Before (L6687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L6687)

```diff
-     const AP = Pw(this.engine, this.device, RP, (0, iP.q)(JP), PP.hasMips);
+     const le = DY(this.engine, this.device, je, (0, te.x)(Qe), ee.hasMips);
```

#### 500. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6711` → after: `L6711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L6711) · [Before (L6711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L6711)

```diff
-     if (RP && AP && 0 !== fP.width && 0 !== fP.height) return fP.width !== AP.width || fP.height !== AP.height ? (this.releaseTexture(JP), JP.dynamic = null, JP.view = null, void this.createDynamic(PP, JP)) : void(0, Vl.h)(this.engine, AP, fP, {
+     if (je && le && 0 !== Me.width && 0 !== Me.height) return Me.width !== le.width || Me.height !== le.height ? (this.releaseTexture(Qe), Qe.dynamic = null, Qe.view = null, void this.createDynamic(ee, Qe)) : void(0, VY.g)(this.engine, le, Me, {
```

#### 501. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6722` → after: `L6722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L6722) · [Before (L6722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L6722)

```diff
- var vw = RP(42790);
+ var ir = je(42736);
```

#### 502. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6726` → after: `L6726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L6726) · [Before (L6726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L6726)

```diff
-   PP._colorAttachment.storeOp = PP._targetSignature._sampleCount > 1 ? JP : "store";
+   ee._colorAttachment.storeOp = ee._targetSignature._sampleCount > 1 ? Qe : "store";
```

#### 503. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6730-L6734` → after: `L6730-L6734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6730-L6734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L6730-L6734) · [Before (L6730-L6734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L6730-L6734)

```diff
- var zw = RP(41688),
-   pw = RP(41192),
-   xw = RP(41243),
-   Lw = RP(41273),
-   Hw = RP(43869);
+ var wr = je(41618),
+   fr = je(41158),
+   Nr = je(41193),
+   Pr = je(41231),
+   mr = je(43812);
```

#### 504. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6743-L6744` → after: `L6743-L6744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6743-L6744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L6743-L6744) · [Before (L6743-L6744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L6743-L6744)

```diff
-   PP.fov = JP.fov, PP.near = JP.near, PP.far = JP.far, PP.renderWidth = RP.renderWidth, PP.renderHeight = RP.renderHeight, (0, Lw.v)(JP.holderRotation, 0, Dw, 0), (0, Lw.e)(Zw, 0, Dw, 0, JP.holderPosition, 0, Tw);
-   const AP = JP.WJP;
+   ee.fov = Qe.fov, ee.near = Qe.near, ee.far = Qe.far, ee.renderWidth = je.renderWidth, ee.renderHeight = je.renderHeight, (0, Pr.r)(Qe.holderRotation, 0, vr, 0), (0, Pr.e)(pr, 0, vr, 0, Qe.holderPosition, 0, Sr);
+   const le = Qe.LQe;
```

#### 505. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6747` → after: `L6747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L6747) · [Before (L6747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L6747)

```diff
-   (0, Lw.j)(AP, hw, nw, fP), (0, Lw.i)(fP, 0, fP), (0, Lw.n)(fP, Tw, 0, fP), (0, Lw.i)(fP, 0, fP);
+   (0, Pr.k)(le, hr, cr, Me), (0, Pr.j)(Me, 0, Me), (0, Pr.n)(Me, Sr, 0, Me), (0, Pr.j)(Me, 0, Me);
```

#### 506. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6749` → after: `L6749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L6749) · [Before (L6749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L6749)

```diff
-   (0, Lw.i)(fP, 0, sP), PP.eye[0] = sP[12], PP.eye[1] = sP[13], PP.eye[2] = sP[14], aw[0] = PP.fov, aw[1] = PP.renderWidth / PP.renderHeight, aw[2] = PP.near, aw[3] = PP.far, (0, Lw.r)(aw, PP.projectionMatrix), (0, Lw.n)(fP, PP.projectionMatrix, 0, PP.viewProjectionMatrix), (0, H … [truncated]
+   (0, Pr.j)(Me, 0, ae), ee.eye[0] = ae[12], ee.eye[1] = ae[13], ee.eye[2] = ae[14], Gr[0] = ee.fov, Gr[1] = ee.renderWidth / ee.renderHeight, Gr[2] = ee.near, Gr[3] = ee.far, (0, Pr.q)(Gr, ee.projectionMatrix), (0, Pr.n)(Me, ee.projectionMatrix, 0, ee.viewProjectionMatrix), (0, m … [truncated]
```

#### 507. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6756` → after: `L6756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L6756) · [Before (L6756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L6756)

```diff
-   }, (() => new zw.b(0, 0, 0, 0))));
+   }, (() => new wr.c(0, 0, 0, 0))));
```

#### 508. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6771` → after: `L6771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/277.js#L6771) · [Before (L6771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/277.js#L6771)

```diff
-   (0, xw.F)(JP, PP.skyLightColour, 0, PP.ambientLightColour, 0), PP.csP.set(JP.csP)
+   (0, Nr.H)(Qe, ee.skyLightColour, 0, ee.ambientLightColour, 0), ee.Fae.set(Qe.Fae)
```
